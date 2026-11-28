export const id = 249;
export const ids = [60, 249];
export const modules = {
  40148: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt,
      f: () => Kt
    });
    const dt = new WeakMap;

    function qt(tt, jt) {
      return dt.set(tt, jt), tt
    }

    function Kt(tt) {
      var jt;
      return null !== (jt = dt.get(tt)) && void 0 !== jt ? jt : null
    }
  },
  40009: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => dt
    });
    class dt {
      constructor(tt, jt, bt) {
        this.kC = tt, this.beforeOpen = jt, this.afterClose = bt, this.open = !1, this.iI = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.iI && (this.open = !0, this.beforeOpen(this), this.emit())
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
        this.open = !1, this.emit(), this.iI = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.iI || (this.snapshot = this.buildSnapshot(), this.kC(this.snapshot))
      }
    }
  },
  40165: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      SkyblockEntityFacing: () => Dt,
      needsSkyblockEntityFacing: () => Wt
    });
    var dt = bt(637),
      qt = bt(2957),
      Kt = bt(40174);

    function Wt(tt, jt) {
      if (tt.metaInfo === dt.b || "Iron Guardian" === tt.type || "Gold Guardian" === tt.type) return !0;
      if ("Pig" === tt.type) return "sitting" === tt.pose;
      if ("Person" !== tt.meshKind || void 0 === tt.meshOpts) return !1;
      let bt = null === jt || void 0 === jt ? void 0 : jt.get(tt.meshOpts);
      if (void 0 === bt) {
        var Kt, Wt;
        const dt = (0, qt.i)(tt);
        bt = !1, "pig_napoleon" === (null === dt || void 0 === dt || null === (Kt = dt.opts.textures) || void 0 === Kt ? void 0 : Kt.head) ? bt = !0 : "npc_pig_head" === (null === dt || void 0 === dt || null === (Wt = dt.opts.textures) || void 0 === Wt ? void 0 : Wt.head) && (bt = "sitting" === dt.opts.pose || "sitting"), jt && (jt.size >= 256 && jt.clear(), jt.set(tt.meshOpts, bt))
      }
      return "sitting" === bt ? "sitting" === tt.pose : bt
    }(0, Kt.e)("skyblock", ((tt, jt) => {
      jt.setFacingTolerance(Wt(tt) ? 0 : null)
    }));
    class Dt {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = tt, this.alsoVisit = jt, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = tt => {
          var jt;
          const bt = this.api.getEntityInfo(tt);
          bt && (Wt(bt, this.meshFacingCache) && (this.api.setFacingTolerance(tt, 0), this.nextFacing.add(tt)), null === (jt = this.alsoVisit) || void 0 === jt || jt.call(this, tt, bt))
        }
      }
      BJ() {
        const {
          api: tt
        } = this, jt = this.nextFacing;
        tt.forEachEntity(this.visit);
        for (const bt of this.facing) jt.has(bt) || tt.setFacingTolerance(bt, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = jt
      }
      dispose() {
        for (const tt of this.facing) this.api.setFacingTolerance(tt, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  39997: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => MD
    });
    const dt = "island";
    var qt = bt(40001);

    function Kt(tt, jt, bt) {
      const Kt = "local" === jt,
        Dt = tt.background,
        Qt = jt => Dt ? (0, qt.c)(jt[0] - tt.mapOrigin[0], jt[2] - tt.mapOrigin[2], Dt.bounds) : [50, 50],
        Ct = (tt.insideDungeon ? [] : tt.landmarks).map((tt => {
          var jt, dt;
          return {
            id: tt.id,
            name: bt(tt.visited && tt.nameKey ? null !== (jt = tt.mapLabelKey) && void 0 !== jt ? jt : tt.nameKey : "skyblockGame:mapUnknown"),
            icon: tt.visited && null !== (dt = tt.icon) && void 0 !== dt ? dt : "unknown",
            visited: tt.visited,
            current: !1,
            position: Qt(tt.position),
            travelKind: "landmark",
            travelId: tt.id
          }
        })),
        Jt = tt.zones.map((jt => {
          var dt;
          return {
            id: jt.id,
            name: bt(jt.visited && jt.nameKey ? jt.nameKey : "skyblockGame:mapUnknown"),
            icon: jt.visited && null !== (dt = jt.icon) && void 0 !== dt ? dt : "unknown",
            visited: jt.visited,
            current: jt.id === tt.zoneId,
            position: jt.position,
            thumbnail: jt.visited ? jt.id : void 0,
            travelKind: "zone",
            travelId: jt.id
          }
        })),
        Vt = tt.insideDungeon || !Dt ? [] : tt.portals.map((tt => {
          var jt;
          return {
            id: tt.id,
            name: bt(null !== (jt = tt.nameKey) && void 0 !== jt ? jt : "skyblockGame:mapUnknown"),
            icon: tt.visited ? "dungeons" === tt.destination ? "portal_orange" : "portal" : "unknown",
            visited: tt.visited,
            current: !1,
            position: Qt(tt.position),
            colour: tt.colour,
            travelKind: "zone",
            travelId: tt.destination
          }
        })),
        pt = Kt ? Ct : Jt,
        It = pt.filter((tt => tt.visited)).length,
        Tt = Dt ? (Dt.bounds.mapMaxX - Dt.bounds.mapMinX) / (Dt.bounds.mapMaxZ - Dt.bounds.mapMinZ) : 2,
        nt = Dt ? JSON.stringify([Dt.bounds, tt.mapOrigin]) : "";
      return {
        local: Kt,
        points: pt,
        portals: Kt ? Vt : [],
        progress: pt.length ? bt("skyblockGame:mapDiscovered", {
          current: String(It),
          total: String(pt.length)
        }) : null,
        percent: pt.length ? 100 * It / pt.length : 0,
        canTravel: [...pt, ...Kt ? Vt : []].some((tt => tt.visited && !tt.current)),
        noLandmarks: Kt && !tt.insideDungeon && 0 === Ct.length,
        background: Dt ? {
          imageKey: Dt.imageKey,
          fallbackImageKey: tt.zoneId,
          geometryKey: nt,
          label: bt(Dt.labelKey),
          colour: Dt.backgroundColour,
          ratio: Tt
        } : null,
        connections: Wt(tt.zones),
        minimap: Dt ? {
          imageKey: Dt.imageKey,
          fallbackImageKey: tt.zoneId,
          geometryKey: nt,
          label: bt(Dt.labelKey),
          colour: Dt.backgroundColour,
          caption: bt(tt.zoneId === dt ? "skyblockGame:zoneIsland" : Dt.labelKey),
          width: (Dt.bounds.mapMaxX - Dt.bounds.mapMinX) / Dt.minimapSpan * 100 + "%",
          height: (Dt.bounds.mapMaxZ - Dt.bounds.mapMinZ) / Dt.minimapSpan * 100 + "%",
          markers: [...Ct, ...Vt]
        } : null
      }
    }

    function Wt(tt) {
      const jt = new Set;
      return tt.flatMap((bt => bt.connections.flatMap((dt => {
        const qt = tt.find((tt => tt.id === dt)),
          Kt = [bt.id, dt].sort().join("|");
        return !qt || jt.has(Kt) ? [] : (jt.add(Kt), [{
          id: `${bt.id}-${dt}`,
          start: bt.position,
          end: qt.position,
          explored: bt.visited && qt.visited
        }])
      }))))
    }
    var Dt = bt(40009);
    class Qt extends Dt.e {}
    const Ct = "skyblockMapView";
    class Jt extends Qt {
      constructor(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(tt, dt, qt), this.requestTravel = jt, this.translate = bt, this.now = Kt, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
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
        }, this.travel = (tt, jt) => {
          if (!this.map || this.pending || this.iI) return;
          const bt = ("zone" === tt ? this.map.zones : this.map.landmarks).find((tt => tt.id === jt));
          if (bt) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in bt && !bt.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (bt.visited)
              if ("zone" === tt && jt === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const bt = ++this.nextRequestId;
                this.pending = {
                  requestId: bt,
                  expiresAt: this.now() + 1e4
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  kind: tt,
                  id: jt,
                  requestId: bt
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
      RJ(tt) {
        var jt;
        if (!this.iI)
          if ("entities" !== tt.kind)
            if ("open" !== tt.kind) {
              var bt, dt;
              if ("snapshot" === tt.kind)(null === (bt = tt.snapshot) || void 0 === bt ? void 0 : bt.zoneId) !== (null === (dt = this.map) || void 0 === dt ? void 0 : dt.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = tt.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === tt.kind) {
                var qt;
                tt.requestId === (null === (qt = this.pending) || void 0 === qt ? void 0 : qt.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (tt.requestId === (null === (jt = this.pending) || void 0 === jt ? void 0 : jt.requestId)) {
                var Kt;
                this.pending = null, this.feedbackKey = null !== (Kt = tt.errorKey) && void 0 !== Kt ? Kt : "", null === tt.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = tt.entities
      }
      BJ() {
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
          presentation: this.map ? Kt(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var Vt = bt(348);
    const pt = 67.5 * Math.PI / 180;

    function It(tt, jt) {
      const bt = Math.abs(tt);
      if (bt > pt || jt.trackHalfWidth <= 0) return null;
      const dt = jt.trackHalfWidth,
        qt = jt.screenHalfWidth / (jt.tanHalfFovX * Math.max(.5, Math.cos(jt.pitch))),
        Kt = Math.min(Math.atan(.6 * dt / qt), .75 * pt),
        Wt = qt * Math.tan(Kt);
      let Dt;
      if (bt <= Kt) Dt = qt * Math.tan(bt);
      else {
        const tt = pt - Kt,
          jt = Math.max(0, qt * tt / (Math.cos(Kt) ** 2 * (dt - Wt)) - 1),
          Qt = (bt - Kt) / tt;
        Dt = Wt + (dt - Wt) * (1 + jt) * Qt / (1 + jt * Qt)
      }
      return 50 + Math.sign(tt) * Dt * 50 / dt
    }
    class Tt {
      constructor(tt, jt) {
        this.map = tt, this.visited = jt, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = jt ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const tt = this.map.getSnapshot().map;
        return !tt || tt.insideDungeon ? [] : tt.landmarks.filter((tt => tt.visited === this.visited)).map((tt => {
          var jt, bt;
          return {
            id: `landmark:${tt.id}`,
            position: tt.position,
            icon: null !== (jt = tt.icon) && void 0 !== jt ? jt : "unknown",
            nameKey: null !== (bt = tt.nameKey) && void 0 !== bt ? bt : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class nt {
      constructor(tt, jt, bt, dt) {
        this.map = tt, this.kind = jt, this.position = bt, this.alive = dt, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = jt, this.range = "enemy" === jt ? 48 : 64, this.limit = 12
      }
      zB(tt) {
        if ("enemy" !== this.kind || this.alive(tt.pb)) return this.position(tt.pb)
      }
      getPoints() {
        const tt = [];
        for (const dt of this.map.getEntities()) {
          if (dt.kind !== this.kind || "enemy" === this.kind && !this.alive(dt.compassEntityId)) continue;
          const qt = this.position(dt.compassEntityId);
          var jt, bt;
          if (qt) tt.push({
            id: `${this.kind}:${dt.compassEntityId}`,
            pb: dt.compassEntityId,
            kind: this.kind,
            icon: null !== (jt = dt.icon) && void 0 !== jt ? jt : dt.npcSkin ? `npc_${dt.npcSkin}` : this.kind,
            displayName: dt.displayName,
            position: qt,
            nameKey: null !== (bt = dt.nameKey) && void 0 !== bt ? bt : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return tt
      }
    }
    class ot {
      constructor(tt) {
        this.map = tt, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const tt = this.map.getSnapshot().map;
        return !tt || tt.insideDungeon ? [] : tt.portals.map((tt => {
          var jt;
          return {
            id: "portal:" + tt.id,
            kind: "portal",
            position: tt.position,
            nameKey: null !== (jt = tt.nameKey) && void 0 !== jt ? jt : "skyblockGame:compassUnvisitedZone",
            icon: tt.visited ? "dungeons" === tt.destination ? "portal_orange" : "portal" : "unknown",
            colour: tt.colour
          }
        }))
      }
    }
    class rt {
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

    function it(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt.position;
      const qt = dt[0] - jt[0],
        Kt = dt[2] - jt[2];
      return {
        ...tt,
        position: dt,
        offset: Vt.e.computeShortestRotation(bt, (0, Vt.Kb)([qt, 0, Kt])),
        distance: Math.hypot(qt, dt[1] - jt[1], Kt)
      }
    }
    let Rt;

    function zt(tt, jt) {
      var bt;
      return (null === (bt = Rt) || void 0 === bt ? void 0 : bt.locale) !== jt && (Rt = {
        locale: jt,
        near: new Intl.NumberFormat(jt, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(jt, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (tt < 10 ? Rt.near : Rt.far).format(tt)
    }
    class lt {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(tt) {
        return this.providers.set(tt.id, tt), this.refreshAt = 0, () => {
          this.providers.get(tt.id) === tt && (this.providers.delete(tt.id), this.refreshAt = 0)
        }
      }
      frame(tt, jt, bt) {
        if (bt >= this.refreshAt) {
          this.refreshAt = bt + 200, this.candidates = [];
          for (const jt of this.providers.values()) {
            if (!jt.enabled) continue;
            const bt = jt.getPoints().map((jt => {
              const bt = jt.position;
              return {
                point: jt,
                distance: Math.hypot(bt[0] - tt[0], bt[1] - tt[1], bt[2] - tt[2])
              }
            })).filter((tt => tt.distance <= jt.range)).sort(((tt, jt) => tt.distance - jt.distance)).slice(0, jt.limit);
            for (const {
                point: tt
              }
              of bt) this.candidates.push({
              provider: jt,
              point: tt
            })
          }
        }
        const dt = [];
        for (const {
            point: qt,
            provider: Kt
          }
          of this.candidates) {
          if (!Kt.enabled) continue;
          const bt = Kt.zB ? Kt.zB(qt) : qt.position;
          if (bt) {
            const Kt = it(qt, tt, jt, bt);
            Math.abs(Kt.offset) <= pt && dt.push(Kt)
          }
        }
        return dt
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var Bt = bt(3406),
      Yt = bt(44);
    const Nt = [{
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
      vt = Nt.length;

    function Ot(tt) {
      return tt >= vt ? 1 : tt + 1
    }
    const St = "skyblockQuests",
      Mt = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      Ht = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function ct(tt) {
      let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const bt = Math.max(0, Math.floor(tt)),
        dt = Math.floor(bt % 1e3 / 100),
        qt = Math.floor(bt / 1e3),
        Kt = qt % 60,
        Wt = Math.floor(qt / 60),
        Dt = Wt % 60,
        Qt = Math.floor(Wt / 60),
        Ct = tt => tt < 10 ? `0${tt}` : String(tt),
        Jt = jt ? `.${dt}` : "";
      return Qt > 0 ? `${Qt}:${Ct(Dt)}:${Ct(Kt)}${Jt}` : `${Dt}:${Ct(Kt)}${Jt}`
    }
    const st = "devquests",
      mt = "none",
      et = {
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
      Ut = "Compressed Messy Stone",
      Gt = {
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
      xt = ["Stone", "Diorite", "Andesite", "Granite"],
      ht = new Set(xt),
      Zt = (Object.keys(Gt), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const Pt = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function ut(tt, jt) {
      const bt = Math.floor(5 * tt / (2 * jt + 1));
      return Math.min(4, Math.max(0, bt))
    }
    var gt = bt(1261);
    var Xt = bt(37764);
    var Et = bt(3398),
      Ft = bt(19),
      yt = bt(10047);
    const Lt = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      kt = 1e3;

    function ft(tt) {
      return Math.max(0, tt)
    }

    function wt(tt) {
      return 1 + .01 * ft(tt)
    }

    function At(tt) {
      return 1 + .005 * ft(tt)
    }

    function tj(tt) {
      return 1 + .005 * ft(tt)
    }

    function jj(tt) {
      return .01 * ft(tt)
    }

    function bj(tt) {
      return 150 / (150 + ft(tt))
    }

    function dj(tt) {
      return 1 + .002 * ft(tt)
    }

    function qj(tt) {
      return Math.round(10 * tt) / 10
    }

    function Kj(tt, jt) {
      switch (tt) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: qj(100 * (At(jt) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: qj(100 * (wt(jt) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: qj(100 * (tj(jt) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: qj(100 * jj(jt))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: qj(100 * (1 - bj(jt)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: qj(100 * (dj(jt) - 1))
          }
      }
    }

    function Wj(tt) {
      return "farming" === tt ? 200 : 100
    }

    function Dj(tt, jt) {
      if (!Number.isSafeInteger(tt) || tt < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const bt = Wj(jt),
        dt = tt => function(tt, jt) {
          return Wj(tt) * jt * (jt + 1) / 2
        }(jt, tt);
      let qt = Math.min(kt, Math.floor((Math.sqrt(8 * tt / bt + 1) - 1) / 2));
      return qt < kt && dt(qt + 1) <= tt ? qt++ : dt(qt) > tt && qt--, {
        totalXp: tt,
        level: qt,
        xpIntoLevel: tt - dt(qt),
        xpForNextLevel: qt === kt ? null : bt * (qt + 1)
      }
    }
    const aj = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function Qj(tt) {
      return aj.has(tt)
    }
    const Cj = new Set(Vt.vb);

    function Jj(tt) {
      return Cj.has(tt)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const Vj = {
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
      pj = {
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
      Ij = {
        ...pj,
        ...Object.fromEntries(Object.entries(Zt).map((tt => {
          let [jt, bt] = tt;
          return [jt, 9 * pj[bt]]
        })))
      },
      Tj = {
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
      nj = {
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
    const oj = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      rj = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function ij(tt) {
      return `rgb(${rj[tt].join(", ")})`
    }

    function Rj(tt, jt, bt) {
      if (!bt) return tt(jt);
      const dt = {};
      for (const [qt, Kt] of Object.entries(bt)) dt[qt] = "string" === typeof Kt ? Kt : tt(Kt.translationKey);
      return tt(jt, dt)
    }
    class zj {
      constructor(tt, jt) {
        this.now = tt, this.getJournal = jt, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.ED = !1, this.onShown = () => {}
      }
      enqueue(tt) {
        const jt = lj(tt);
        if (jt) this.pending.push(tt);
        else {
          const jt = this.pending.findIndex(lj);
          this.pending.splice(-1 === jt ? this.pending.length : jt, 0, tt)
        }
        return (null === this.current || null !== this.followUp && !jt) && (this.advance(), !0)
      }
      setHeld(tt) {
        return this.ED = tt, !tt && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      BJ() {
        const tt = this.getJournal(),
          jt = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === jt ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === jt || void 0 === jt ? void 0 : jt.kind) && tt && tt.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === jt || void 0 === jt ? void 0 : jt.kind)) {
          const tt = this.findFollowUp(this.current);
          if ("step" !== (null === tt || void 0 === tt ? void 0 : tt.kind) || tt.questId !== jt.questId || tt.step.id !== jt.step.id) return this.showFollowUp(tt, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(tt, jt, bt) {
        var dt, qt, Kt, Wt;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, tt, bt);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, tt);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, tt, jt);
        const {
          questCompletionKind: Dt,
          questCompletionNameKey: Qt
        } = this.current, Ct = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, Jt = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, Vt = "step" === (null === (dt = this.followUp) || void 0 === dt ? void 0 : dt.kind) ? this.followUp : null, pt = "explore" === (null === (qt = this.followUp) || void 0 === qt ? void 0 : qt.kind);
        let It;
        return It = pt ? tt("skyblockGame:questExploreTitle") : null !== Vt ? "quest" === Dt ? tt("skyblockGame:questNextQuestTitle", {
          quest: tt(Vt.questNameKey)
        }) : tt("skyblockGame:questNextStepTitle") : tt("started" === Dt ? "skyblockGame:questStartedTitle" : "quest" === Dt ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? Dt : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: It,
          name: pt ? jt("skyblockGame:questExploreName") : null !== Vt ? Rj(jt, Vt.step.nameKey, Vt.step.nameParams) : Rj(jt, Qt, Ct),
          description: pt ? jt("skyblockGame:questExploreDescription") : null === Vt ? null : Rj(jt, Vt.step.descriptionKey, Vt.step.descriptionParams),
          reward: null === this.followUp && Jt > 0 ? jt("skyblockGame:questCoinRewardSuffix", {
            amount: Jt.toLocaleString(bt)
          }) : null,
          iconItem: null !== (Kt = null === Vt || void 0 === Vt ? void 0 : Vt.step.questIconItem) && void 0 !== Kt ? Kt : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== Vt && (null === (Wt = this.getJournal()) || void 0 === Wt ? void 0 : Wt.trackedQuestId) === Vt.questId ? Vt.step.nameKey : null
        }
      }
      getSkillLevelView(tt, jt, bt) {
        let {
          skill: dt,
          beforeLevel: qt,
          level: Kt
        } = tt;
        const Wt = Kj(dt, qt),
          Dt = Kj(dt, Kt);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: jt(`skyblockGame:${dt}`),
          name: jt("skyblockGame:skillLevelUp", {
            to: Kt.toLocaleString(bt)
          }),
          description: Wt.percent === Dt.percent ? null : jt(`${Dt.translationKey}Change`, {
            before: Wt.percent.toLocaleString(bt),
            after: Dt.percent.toLocaleString(bt)
          }),
          reward: null,
          iconItem: oj[dt],
          accent: ij(dt),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(tt, jt) {
        let {
          landmarkNameKey: bt
        } = tt;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: jt("skyblockGame:landmarkDiscovered"),
          name: jt(bt),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(tt, jt, bt) {
        let {
          titleKey: dt,
          textKey: qt,
          params: Kt = {},
          nameKeys: Wt = {},
          iconItem: Dt = null
        } = tt;
        const Qt = {
          ...Kt
        };
        for (const [Ct, Jt] of Object.entries(Wt)) Qt[Ct] = jt(Jt);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: jt(dt),
          name: bt(qt, Qt),
          description: null,
          reward: null,
          iconItem: Dt,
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
      showFollowUp(tt, jt) {
        null === tt || this.ED ? this.advance() : (this.followUp = tt, this.token++, this.shownAt = this.now(), this.expiresAt = null !== jt && void 0 !== jt ? jt : this.shownAt + this.durationMs())
      }
      findFollowUp(tt) {
        var jt;
        const bt = this.getJournal();
        if (!bt || this.hasPendingQuestPopup() || lj(tt)) return null;
        const dt = "started" === tt.questCompletionKind ? bt.active.some((jt => jt.id === tt.questCompletionQuestId)) : "quest" === tt.questCompletionKind ? bt.completed.some((jt => jt.id === tt.questCompletionQuestId)) : [...bt.active, ...bt.completed].some((jt => jt.id === tt.questCompletionQuestId && jt.subquests.some((jt => jt.id === tt.questCompletionStepId && "completed" === jt.status))));
        if (!dt) return null;
        if ("quest" === tt.questCompletionKind && 0 === bt.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const qt = bt.active.find((tt => tt.id === bt.trackedQuestId)),
          Kt = null !== (jt = null === qt || void 0 === qt ? void 0 : qt.subquests.find((tt => "ready" === tt.status))) && void 0 !== jt ? jt : null === qt || void 0 === qt ? void 0 : qt.subquests.find((tt => "active" === tt.status));
        return Kt ? {
          kind: "step",
          questId: qt.id,
          questNameKey: qt.nameKey,
          step: Kt
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((tt => !lj(tt)))
      }
      advance() {
        var tt;
        this.current = this.ED ? null : null !== (tt = this.pending.shift()) && void 0 !== tt ? tt : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function lj(tt) {
      return Bj(tt.questCompletionKind)
    }

    function Bj(tt) {
      return "skillLevel" === tt || "landmark" === tt || "npcNote" === tt
    }
    var Yj = bt(40011),
      Nj = bt(40017),
      vj = bt(39983),
      Oj = bt(2966);
    const Sj = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function Mj(tt) {
      const jt = new Oj.i(tt);
      return {
        radius: 45,
        squareness: 3,
        wobbles: Sj.map((tt => {
          let {
            lobes: bt,
            amount: dt
          } = tt;
          return {
            lobes: bt[Math.floor(jt.next() * bt.length)],
            amount: dt[0] + jt.next() * (dt[1] - dt[0]),
            phase: 2 * jt.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function Hj(tt) {
      let {
        radius: jt,
        squareness: bt,
        wobbles: dt,
        samples: qt
      } = tt;
      const Kt = [];
      for (let Wt = 0; Wt < qt; Wt++) {
        const tt = 2 * Math.PI * Wt / qt,
          Dt = Math.cos(tt),
          Qt = Math.sin(tt),
          Ct = jt * (Math.abs(Dt) ** bt + Math.abs(Qt) ** bt) ** (-1 / bt) * dt.reduce(((jt, bt) => {
            let {
              lobes: dt,
              amount: qt,
              phase: Kt
            } = bt;
            return jt + qt * Math.sin(dt * tt + Kt)
          }), 1);
        Kt.push(`${(50+Ct*Dt).toFixed(2)} ${(50+Ct*Qt).toFixed(2)}`)
      }
      return `M${Kt.join("L")}Z`
    }
    const cj = ".InGameHeaderContainer, .TopRightElementsLeft > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class sj {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.iI = !1, this.mountCompass = tt => {
          var jt;
          if (null === (jt = this.stopLayout) || void 0 === jt || jt.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !tt || this.iI) return;
          const bt = tt.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: tt,
            track: bt,
            label: tt.querySelector(".SkyblockCompassLabel")
          }, bt.replaceChildren();
          for (let qt = 0; qt < 4; qt++) {
            const tt = document.createElement("span");
            tt.className = "SkyblockCompassCardinal", bt.appendChild(tt), this.cardinals.push(tt)
          }
          const dt = (0, vj.d)(cj, [tt], this.layout);
          this.stopLayout = () => {
            dt(), bt.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = tt => {
          this.terrain = this.iI ? null : tt, this.render(this.frame)
        }, this.mountMinimapSearchArea = tt => {
          this.mountSearchArea("minimap", tt)
        }, this.mountMapSearchArea = tt => {
          this.mountSearchArea("map", tt)
        }, this.mountPlayer = tt => {
          this.player = this.iI ? null : tt, this.render(this.frame)
        }, this.mountWaypoint = tt => {
          var jt, bt;
          if (null === (jt = this.stopWaypoint) || void 0 === jt || jt.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !tt || this.iI) return;
          const dt = tt.querySelector(".SkyblockQuestWaypointMarker");
          dt.replaceChildren((0, Nj.d)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: tt,
            marker: dt,
            clip: tt.querySelector(".SkyblockQuestWaypointTextClip"),
            text: tt.querySelector(".SkyblockQuestWaypointText"),
            label: tt.querySelector(".SkyblockQuestWaypointLabel"),
            distance: tt.querySelector(".SkyblockQuestWaypointDistance"),
            hint: tt.querySelector(".SkyblockQuestWaypointHint")
          };
          const qt = () => {
              this.waypointMarkerSize = {
                width: dt.offsetWidth,
                height: dt.offsetHeight
              }, this.waypointInset = {
                x: dt.offsetWidth / 2 + 8,
                top: dt.offsetHeight + 8,
                bottom: 8
              }
            },
            Kt = new ResizeObserver((() => {
              qt(), this.render(this.frame)
            }));
          Kt.observe(dt, {
            box: "border-box"
          });
          const Wt = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", Wt), null === (bt = window.visualViewport) || void 0 === bt || bt.addEventListener("resize", Wt), this.stopWaypoint = () => {
            var tt;
            Kt.disconnect(), window.removeEventListener("resize", Wt), null === (tt = window.visualViewport) || void 0 === tt || tt.removeEventListener("resize", Wt)
          }, Wt(), qt(), this.render(this.frame)
        }, this.mountWaypointOrigin = tt => {
          var jt;
          if (null === (jt = this.stopWaypointOrigin) || void 0 === jt || jt.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = tt && !this.iI ? Number(tt.dataset.notificationToken) : null, tt && !this.iI && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            const jt = {
              nameKey: tt.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = jt;
            const bt = () => {
                const bt = tt.getBoundingClientRect();
                jt.x = (bt.left + bt.width / 2) / window.innerWidth * 100, jt.y = (bt.top + bt.height / 2) / window.innerHeight * 100
              },
              dt = new ResizeObserver(bt);
            dt.observe(tt.parentElement), dt.observe(tt), window.addEventListener("resize", bt), this.stopWaypointOrigin = () => {
              dt.disconnect(), window.removeEventListener("resize", bt)
            }, bt()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const tt = this.compass.root,
            jt = getComputedStyle(tt),
            bt = getComputedStyle(document.documentElement),
            dt = parseFloat(bt.fontSize),
            qt = parseFloat(jt.getPropertyValue("--compass-icon-size")) * dt,
            Kt = "1" === jt.getPropertyValue("--compass-fit-top").trim(),
            Wt = Kt ? 1 : 8,
            Dt = Array.from(document.querySelectorAll(cj), (tt => {
              var jt;
              return (null !== (jt = tt.querySelector(".MiddleTextTop")) && void 0 !== jt ? jt : tt).getBoundingClientRect()
            })).filter((tt => tt.width > 0 && tt.height > 0));
          let Qt = (parseFloat(bt.getPropertyValue("--notchTop")) || 0) + Wt,
            Ct = "";
          if (Kt) {
            const jt = window.innerWidth / 2,
              bt = tt.getBoundingClientRect().height,
              Kt = [Qt, ...Dt.map((tt => Math.max(Qt, tt.bottom + Wt)))].sort(((tt, jt) => tt - jt));
            for (const tt of Kt) {
              let Kt = jt - 8;
              for (const dt of Dt) dt.bottom + Wt <= tt || dt.top >= tt + bt + Wt || (Kt = Math.min(Kt, dt.right <= jt ? jt - dt.right - 8 : dt.left - jt - 8));
              const Jt = 2 * Kt - qt;
              if (Jt >= 16 * dt) {
                Ct = `${Jt}px`, Qt = tt;
                break
              }
            }
          }
          tt.style.maxWidth !== Ct && (tt.style.maxWidth = Ct);
          const Jt = tt.getBoundingClientRect(),
            Vt = this.compassSize.trackHalfWidth;
          if (Jt.width > 0) {
            const tt = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: tt.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * qt / tt.width
          }
          if (!Ct)
            for (const pt of Dt) pt.right > Jt.left - 8 && pt.left < Jt.right + 8 && (Qt = Math.max(Qt, pt.bottom + Wt));
          tt.style.top = `${Qt}px`, this.compassSize.trackHalfWidth !== Vt && this.render(this.frame)
        }
      }
      mountSearchArea(tt, jt) {
        this.searchAreas[tt] = this.iI ? null : jt, this.render(this.frame)
      }
      render(tt) {
        if (this.iI) return;
        if (this.frame = tt, this.compass && (mj(this.compass.root, !tt), tt)) {
          const jt = this.compassSize.trackHalfWidth / 50;
          tt.compass.cardinals.forEach(((tt, bt) => {
            const dt = this.cardinals[bt];
            dt.textContent !== tt.name && (dt.textContent = tt.name), mj(dt, tt.hidden), dt.style.translate = tt.left * jt + "px"
          }));
          const bt = new Set;
          tt.compass.markers.forEach(((dt, qt) => {
            var Kt;
            bt.add(dt.id);
            let Wt = this.markers.get(dt.id);
            Wt || (Wt = document.createElement("span"), Wt.className = "SkyblockCompassMarker", this.markers.set(dt.id, Wt), this.compass.track.appendChild(Wt)), Wt.dataset.icon !== dt.icon && (Wt.dataset.icon = dt.icon, Wt.replaceChildren((0, Nj.d)(dt.icon))), Wt.style.color = null !== (Kt = dt.colour) && void 0 !== Kt ? Kt : "", Wt.style.translate = dt.left * jt + "px", Wt.style.zIndex = String(tt.compass.markers.length - qt), Wt.title !== dt.name && (Wt.title = dt.name)
          }));
          for (const [tt, dt] of this.markers) bt.has(tt) || (dt.remove(), this.markers.delete(tt));
          this.compass.label.textContent !== tt.compass.label && (this.compass.label.textContent = tt.compass.label)
        }
        this.terrain && (mj(this.terrain, !(null !== tt && void 0 !== tt && tt.minimap)), null !== tt && void 0 !== tt && tt.minimap && (this.terrain.style.transform = tt.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", tt.minimap.iconRotation)));
        const jt = null === tt || void 0 === tt ? void 0 : tt.searchArea;
        for (const bt of [this.searchAreas.minimap, this.searchAreas.map])
          if (bt && (mj(bt, !jt), jt)) {
            if (this.searchAreaPath.seed !== jt.shapeSeed && (this.searchAreaPath = {
                seed: jt.shapeSeed,
                d: Hj(Mj(jt.shapeSeed))
              }), bt.dataset.shapeSeed !== jt.shapeSeed) {
              bt.dataset.shapeSeed = jt.shapeSeed;
              for (const tt of bt.querySelectorAll("path")) tt.setAttribute("d", this.searchAreaPath.d)
            }
            bt.style.left = `${jt.left}%`, bt.style.top = `${jt.top}%`, bt.style.width = `${jt.width}%`, bt.style.height = `${jt.height}%`
          } if (this.player && (mj(this.player, !(null !== tt && void 0 !== tt && tt.player) || tt.player.hidden), null !== tt && void 0 !== tt && tt.player && (this.player.style.left = `${tt.player.left}%`, this.player.style.top = `${tt.player.top}%`, this.player.style.setProperty("--map-player-rotation", tt.player.rotation))), this.waypoint) {
          const {
            root: jt,
            marker: bt,
            clip: dt,
            text: qt,
            label: Kt,
            distance: Wt,
            hint: Dt
          } = this.waypoint, Qt = !(null !== tt && void 0 !== tt && tt.waypoint) || null !== tt.waypoint.popupToken && tt.waypoint.popupToken !== this.waypointOriginToken;
          mj(jt, Qt);
          let Ct = 1;
          const Jt = this.waypointLaunch;
          if (!Qt && Jt && tt.waypoint.nameKey === Jt.nameKey) {
            const tt = performance.now();
            Jt.startedAt ??= tt, Ct = Math.min(1, Math.max(0, (tt - Jt.startedAt - 450) / 1e3)), bt.style.opacity = String(Math.min(1, (tt - Jt.startedAt) / 150)), 1 === Ct && (this.waypointLaunch = null)
          } else bt.style.opacity = "", Jt && null !== Jt.startedAt && (this.waypointLaunch = null);
          if (jt.classList.toggle("Launching", Ct < 1), null !== tt && void 0 !== tt && tt.waypoint) {
            const jt = this.waypointInset,
              Qt = "quest_talk" === tt.waypoint.markerIcon ? function(tt, jt, bt) {
                if (!tt.text || null === tt.blockHeight || 0 === tt.nearness) return tt;
                const dt = tt.blockHeight / 100 * bt.height,
                  qt = -tt.nearness * (ej * dt + jt.width / 2),
                  Kt = tt.nearness * (Uj * dt + jt.height / 2);
                return {
                  ...tt,
                  text: {
                    x: tt.text.x + qt / bt.width * 100,
                    y: tt.text.y + Kt / bt.height * 100
                  }
                }
              }(tt.waypoint, this.waypointMarkerSize, this.viewport) : tt.waypoint,
              Vt = (0, Yj.d)(Qt, jt, this.viewport),
              pt = Ct * Ct * (3 - 2 * Ct),
              It = Ct < 1 ? Jt.x + (Vt.x - Jt.x) * pt : Vt.x,
              Tt = Ct < 1 ? Jt.y + (Vt.y - Jt.y) * pt : Vt.y;
            bt.style.translate = `${It}vw ${Tt}vh`, dt.style.clipPath = `inset(${jt.top}px ${jt.x}px ${jt.bottom}px)`, mj(qt, Ct < 1 || !tt.waypoint.text), qt.style.opacity = String(1 - tt.waypoint.nearness), tt.waypoint.text && (qt.style.translate = `${tt.waypoint.text.x}vw ${tt.waypoint.text.y}vh`), Kt.textContent !== tt.waypoint.name && (Kt.textContent = tt.waypoint.name), this.markerIcon !== tt.waypoint.markerIcon && (this.markerIcon = tt.waypoint.markerIcon, bt.replaceChildren((0, Nj.d)(this.markerIcon))), Wt.textContent !== tt.waypoint.distance && (Wt.textContent = tt.waypoint.distance), mj(Dt, null === tt.waypoint.hint), null !== tt.waypoint.hint && Dt.textContent !== tt.waypoint.hint && (Dt.textContent = tt.waypoint.hint)
          }
        }
      }
      dispose() {
        var tt, jt;
        this.mountWaypointOrigin(null), this.render(null), null === (tt = this.stopLayout) || void 0 === tt || tt.call(this), this.stopLayout = null, null === (jt = this.stopWaypoint) || void 0 === jt || jt.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.iI = !0
      }
    }

    function mj(tt, jt) {
      tt.hidden !== jt && (tt.hidden = jt)
    }
    const ej = .55,
      Uj = .6;
    var Gj = bt(40003);
    const xj = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class hj {
      constructor(tt, jt, bt, dt) {
        this.map = tt, this.quests = jt, this.compass = bt, this.display = new sj, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.iI = !1, this.snapshot = null, this.texts = new Map, this.translate = dt
      }
      setTranslator(tt, jt) {
        this.translate = tt, this.locale = jt, this.metresFormat = new Intl.NumberFormat(jt), this.texts.clear()
      }
      translateCached(tt, jt) {
        const bt = void 0 === jt ? tt : `${tt} ${jt}`;
        let dt = this.texts.get(bt);
        return void 0 === dt && (this.texts.size >= 500 && this.texts.clear(), dt = this.translate(tt, void 0 === jt ? void 0 : {
          distance: jt
        }), this.texts.set(bt, dt)), dt
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(tt, jt, bt) {
        if (this.iI) return;
        if (!tt) return this.snapshot = null, void this.display.render(null);
        const dt = this.map.getSnapshot().map,
          Kt = bt.cameraHeading,
          Wt = {
            ...this.display.compassSize,
            tanHalfFovX: bt.tanHalfFovX,
            pitch: bt.cameraPitch
          },
          Dt = [];
        if (dt)
          for (const qt of this.compass.frame(tt, Kt, jt)) {
            const tt = It(qt.offset, Wt);
            null !== tt && Dt.push({
              ...qt,
              left: tt
            })
          }
        const Qt = function(tt, jt) {
            const bt = [],
              dt = tt => "quest" === tt.kind ? tt.distance - 1 : tt.distance,
              qt = [...tt].sort(((tt, jt) => dt(tt) - dt(jt) || tt.id.localeCompare(jt.id)));
            for (const Kt of qt) {
              let tt = !1;
              if ("quest" !== Kt.kind)
                for (const dt of bt)
                  if (Math.abs(dt.left - Kt.left) < jt) {
                    tt = !0;
                    break
                  } tt || bt.push(Kt)
            }
            return bt
          }(Dt, this.display.compassSpacing),
          Ct = function(tt) {
            let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              bt = null;
            for (const dt of tt) Math.abs(dt.offset) <= jt && (!bt || dt.distance < bt.distance || dt.distance === bt.distance && Math.abs(dt.offset) < Math.abs(bt.offset)) && (bt = dt);
            return bt
          }(Qt),
          Jt = tt => {
            var jt;
            return null !== (jt = tt.displayName) && void 0 !== jt ? jt : this.translateCached(tt.nameKey)
          },
          pt = {
            compass: {
              markers: Qt.map((tt => ({
                id: tt.id,
                icon: tt.icon,
                colour: tt.colour,
                name: Jt(tt),
                left: tt.left
              }))),
              cardinals: Gj.b.map((tt => {
                let {
                  name: jt,
                  bearing: bt
                } = tt;
                const dt = It(Vt.e.computeShortestRotation(Kt, bt), Wt);
                return {
                  name: jt,
                  left: null !== dt && void 0 !== dt ? dt : 0,
                  hidden: null === dt
                }
              })),
              label: Ct ? `${Jt(Ct)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",zt(Ct.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== dt && void 0 !== dt && dt.background) {
          const jt = tt[0] - dt.mapOrigin[0],
            bt = tt[2] - dt.mapOrigin[2],
            {
              rotation: Wt,
              transform: Dt
            } = (0, qt.f)(jt, bt, Kt, dt.background.bounds);
          pt.minimap = {
            transform: Dt,
            iconRotation: -Wt + "rad"
          };
          const [Qt, Ct] = (0, qt.c)(jt, bt, dt.background.bounds);
          pt.player = {
            left: Qt,
            top: Ct,
            hidden: Qt < 0 || Ct < 0 || Qt > 100 || Ct > 100,
            rotation: -Wt + "rad"
          }
        }
        const {
          waypoint: Tt
        } = this.quests.getSnapshot();
        if ("search" === (null === Tt || void 0 === Tt ? void 0 : Tt.questMarkerIcon) && null !== dt && void 0 !== dt && dt.background) {
          const {
            bounds: tt
          } = dt.background, [jt, bt] = (0, qt.c)(Tt.position[0] - dt.mapOrigin[0], Tt.position[2] - dt.mapOrigin[2], tt);
          pt.searchArea = {
            left: jt,
            top: bt,
            width: 6400 / (tt.mapMaxX - tt.mapMinX),
            height: 6400 / (tt.mapMaxZ - tt.mapMinZ),
            shapeSeed: Tt.nameKey
          }
        }
        const nt = this.quests.getNotificationSnapshot(),
          ot = "completion" === (null === nt || void 0 === nt ? void 0 : nt.phase) && !Bj(nt.kind);
        if (Tt && !ot) {
          const jt = Math.hypot(...Tt.position.map(((jt, bt) => jt - tt[bt]))),
            dt = Math.round(jt),
            qt = "talk" === Tt.questMarkerIcon ? Math.min(1, Math.max(0, (10 - jt) / 5)) : 0,
            Kt = bt.projectWorldPosToViewport(Tt.position),
            Wt = Kt && bt.projectWorldPosToViewport([Tt.position[0], Tt.position[1] - 1, Tt.position[2]]);
          pt.waypoint = {
            ...bt.projectWorldPosToScreenPos(Tt.position),
            text: Kt,
            nearness: qt * qt * (3 - 2 * qt),
            blockHeight: Kt && Wt ? Wt.y - Kt.y : null,
            name: this.translateCached(Tt.nameKey),
            nameKey: Tt.nameKey,
            markerIcon: Tt.questMarkerIcon ? xj[Tt.questMarkerIcon] : "quest",
            popupToken: (null === nt || void 0 === nt ? void 0 : nt.waypointNameKey) === Tt.nameKey ? nt.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(dt)),
            hint: "search" === Tt.questMarkerIcon && Math.hypot(Tt.position[0] - tt[0], Tt.position[2] - tt[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = pt, this.display.render(pt)
      }
      dispose() {
        this.iI = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const Zj = "skyblockSkillsView";
    class Pj extends Qt {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          bt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt => tt,
          dt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          qt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : tt => tt;
        super(tt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = jt, this.translate = bt, this.locale = dt, this.itemName = qt, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = tt => {
          this.selected = tt, this.emit()
        }
      }
      setTranslator(tt, jt, bt) {
        this.translate = tt, this.locale = jt, this.itemName = bt, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(tt) {
        let jt = this.skillText.get(tt);
        return jt || (jt = {
          label: this.translate(`skyblockGame:${tt}`),
          description: this.translate(`skyblockGame:${tt}Description`)
        }, this.skillText.set(tt, jt)), jt
      }
      sources(tt) {
        if ("mining" === tt || "fishing" === tt) return this.buildSources(tt);
        let jt = this.sourceText.get(tt);
        return jt || (jt = this.buildSources(tt), this.sourceText.set(tt, jt)), jt
      }
      buildSources(tt) {
        const jt = this.translate;
        return "exploration" === tt ? [jt("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), jt("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === tt ? [jt("skyblockGame:logSource", {
          xp: this.number(Vj["Maple Log"])
        })] : "combat" === tt ? [jt("skyblockGame:creatureKillSource"), jt("skyblockGame:noEnvironmentalXp")] : "farming" === tt ? [jt("skyblockGame:cropSource", {
          xp: this.number(Tj["Wheat|FreshlyGrown"])
        }), jt("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), jt("skyblockGame:noYoungCropXp")] : Object.entries("mining" === tt ? Ij : nj).map((tt => {
          let [bt, dt] = tt;
          return jt("skyblockGame:itemXpSource", {
            item: this.itemName(bt),
            xp: this.number(dt)
          })
        }))
      }
      number(tt) {
        return tt.toLocaleString(this.locale)
      }
      benefit(tt, jt) {
        const bt = Kj(tt, jt);
        return this.translate(bt.translationKey, {
          bonus: this.number(bt.percent)
        })
      }
      RJ(tt) {
        if (!this.iI) {
          if ("snapshot" === tt.kind) this.progress = tt.progress, this.pending.clear(), this.recent = null;
          else if ("award" === tt.kind && this.progress) {
            const {
              award: jt
            } = tt;
            this.progress = {
              ...this.progress,
              [jt.skill]: jt.after
            };
            for (const [tt, dt] of this.pending) dt.skill === jt.skill && this.pending.delete(tt);
            const bt = jt.after.level > jt.before.level;
            this.recordGain(jt.skill, jt.amount, bt ? ++this.nextLevelUpToken : null), bt && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: jt.skill,
              beforeLevel: jt.before.level,
              level: jt.after.level
            })
          } else {
            if ("rejectBlock" === tt.kind) return void this.rejectBlock(tt.position);
            if ("open" === tt.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(tt, jt, bt) {
        if (!this.progress || this.iI || bt) return;
        const dt = function(tt, jt) {
          const bt = tt.split("|")[0];
          return "Air" === jt || jt === `Barkless ${tt}` ? Object.hasOwn(Vj, bt) ? {
            skill: "foraging",
            amount: Vj[bt]
          } : "Air" !== jt ? null : Object.hasOwn(Ij, tt) ? {
            skill: "mining",
            amount: Ij[tt]
          } : Qj(tt) ? {
            skill: "farming",
            amount: 10
          } : Jj(tt) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(Tj, tt) ? {
            skill: "farming",
            amount: Tj[tt]
          } : Object.hasOwn(Gt, tt) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(jt, "Air");
        if (!dt) return;
        const qt = tt.join(",");
        if (this.pending.has(qt)) return;
        const Kt = this.predictedProgress(dt.skill).totalXp + dt.amount;
        Number.isSafeInteger(Kt) && (this.pending.set(qt, {
          ...dt,
          expires: this.now() + 2e3
        }), this.recordGain(dt.skill, 0), this.emit())
      }
      rejectBlock(tt) {
        this.pending.delete(tt.join(",")) && this.emit()
      }
      BJ() {
        if (this.iI) return;
        let tt = !1;
        for (const [jt, bt] of this.pending) bt.expires <= this.now() && (this.pending.delete(jt), tt = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, tt = !0), tt && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(tt, jt) {
        var bt, dt;
        let qt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Kt = (null === (bt = this.recent) || void 0 === bt ? void 0 : bt.skill) === tt && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          Wt = (null === (dt = this.recent) || void 0 === dt ? void 0 : dt.skill) === tt && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: tt,
          confirmed: Kt + jt,
          expires: this.now() + 3e3,
          levelUpToken: null !== qt && void 0 !== qt ? qt : Wt
        }
      }
      pendingXp(tt) {
        let jt = 0;
        for (const bt of this.pending.values()) bt.skill === tt && (jt += bt.amount);
        return jt
      }
      predictedProgress(tt) {
        const jt = this.progress[tt],
          bt = this.pendingXp(tt);
        return bt ? Dj(jt.totalXp + bt, tt) : jt
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var tt, jt, bt;
        const dt = this.progress ? Lt.map((tt => {
            const jt = this.predictedProgress(tt);
            return {
              ...this.text(tt),
              icon: oj[tt],
              benefit: this.benefit(tt, jt.level),
              sources: this.sources(tt),
              id: tt,
              selected: tt === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(jt.level)
              }),
              xp: null === jt.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(jt.xpIntoLevel),
                target: this.number(jt.xpForNextLevel)
              }),
              percent: null === jt.xpForNextLevel ? 100 : Math.min(100, jt.xpIntoLevel / jt.xpForNextLevel * 100)
            }
          })) : [],
          qt = dt.find((tt => {
            var jt;
            return tt.id === (null === (jt = this.recent) || void 0 === jt ? void 0 : jt.skill)
          })),
          Kt = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: dt,
          detail: null !== (tt = dt.find((tt => tt.selected))) && void 0 !== tt ? tt : null,
          overallLevel: this.progress ? Lt.reduce(((tt, jt) => tt + this.predictedProgress(jt).level), 0) : null,
          hud: qt && Kt > 0 ? {
            skill: qt,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(Kt)
            }),
            levelUpToken: null !== (jt = null === (bt = this.recent) || void 0 === bt ? void 0 : bt.levelUpToken) && void 0 !== jt ? jt : null,
            colour: ij(qt.id)
          } : null
        }
      }
    }
    const uj = Math.max(1600, 600, 950) + 400,
      gj = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      Xj = "skyblockQuestsView",
      Ej = "skyblockQuestNotificationView";
    class Fj extends Qt {
      constructor(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          Wt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(tt, dt, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = jt, this.translate = bt, this.now = qt, this.locale = Kt, this.publishNotification = Wt, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackAvailableAt = 0, this.waitingForTrack = !1, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var tt, jt;
          this.selected = null !== (tt = null === (jt = this.authoritative) || void 0 === jt ? void 0 : jt.trackedQuestId) && void 0 !== tt ? tt : null, this.show()
        }, this.select = tt => {
          this.selected = tt, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const tt = this.snapshot.detail;
          !this.iI && null !== tt && void 0 !== tt && tt.canTrack && this.now() >= this.trackAvailableAt && (this.trackAvailableAt = this.now() + 2500, this.waitingForTrack = !0, this.requestTracking(tt.id), this.emit())
        }, this.viewDialogue = () => {
          const tt = this.snapshot.detail;
          var jt;
          tt && (null === (jt = this.onViewDialogue) || void 0 === jt || jt.call(this, tt.id))
        }, this.notifications = new zj(qt, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var tt, jt;
        return null !== (tt = null === (jt = this.authoritative) || void 0 === jt ? void 0 : jt.trackedQuestId) && void 0 !== tt ? tt : null
      }
      notify(tt) {
        !this.iI && this.notifications.enqueue(tt) && this.emitNotification()
      }
      setNotificationsHeld(tt) {
        (this.notifications.setHeld(tt) || tt) && this.emitNotification()
      }
      BJ() {
        var tt, jt;
        if (this.iI) return;
        this.notifications.BJ() && this.emitNotification();
        let bt = !1;
        this.trackAvailableAt && this.now() >= this.trackAvailableAt && (this.trackAvailableAt = 0, this.waitingForTrack = !1, bt = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, bt = !0);
        const dt = yj(this.authoritative);
        null !== dt && void 0 !== dt && null !== (tt = dt.questClock) && void 0 !== tt && tt.running && this.clockText(dt) !== (null === (jt = this.snapshot.tracked) || void 0 === jt ? void 0 : jt.clock) && (bt = !0), bt && this.emit()
      }
      setTranslator(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = tt, this.locale = jt, this.emitNotification(), this.emit()
      }
      RJ(tt) {
        if (!this.iI)
          if ("completion" === tt.kind) this.notify(tt.questCompletion);
          else if ("landmark" === tt.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: tt.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === tt.kind) {
          var jt, bt, dt;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: tt.npcNoteTitleKey,
            textKey: tt.npcNoteTextKey,
            params: null !== (jt = tt.npcNoteParams) && void 0 !== jt ? jt : {},
            nameKeys: null !== (bt = tt.npcNoteNameKeys) && void 0 !== bt ? bt : {},
            iconItem: null !== (dt = tt.npcNoteIconItem) && void 0 !== dt ? dt : null
          })
        } else if ("open" === tt.kind) this.show();
        else if ("guidance" === tt.kind) this.waypoint = tt.waypoint, this.compassTarget = tt.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === tt.kind) {
          this.authoritative = tt.snapshot, this.notifications.BJ() && this.emitNotification(), this.receivedAt = this.now(), this.waitingForTrack = !1;
          const jt = this.trackedStepPulse;
          this.updateTrackedStepPulse(tt.snapshot), this.emit(), this.trackedStepPulse > jt && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackAvailableAt = 0, this.waitingForTrack = !1, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.iI || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var tt;
        return null !== (tt = this.translateWithIcons) && void 0 !== tt ? tt : this.translate
      }
      clockText(tt) {
        const jt = tt.questClock;
        if (!jt) return null;
        const bt = jt.elapsedMs + (jt.running ? this.now() - this.receivedAt : 0);
        return void 0 === jt.countdownFromMs ? ct(bt, !1) : ct(1e3 * Math.ceil(Math.max(0, jt.countdownFromMs - bt) / 1e3), !1)
      }
      updateTrackedStepPulse(tt) {
        var jt, bt, dt;
        const qt = yj(tt);
        if (!qt) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const Kt = tt => qt.subquests.filter((jt => tt(jt.status))).map((tt => tt.id)),
          Wt = Kt((tt => "completed" === tt || "skipped" === tt)),
          Dt = Kt((tt => "locked" !== tt)),
          Qt = (null === (jt = this.trackedSteps) || void 0 === jt ? void 0 : jt.questId) === qt.id && qt.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (Qt) {
          const tt = Wt.filter((tt => !Qt.finished.has(tt))),
            jt = Kt((tt => "active" === tt || "ready" === tt)).filter((tt => !Qt.unlocked.has(tt)));
          tt.length > 0 && this.trackedStepPulse++, (tt.length > 0 || jt.length > 0) && (this.trackedChange = {
            finished: new Set(tt),
            unlocked: new Set(jt),
            expiresAt: this.now() + uj
          })
        } else {
          var Ct;
          this.trackedStepPulse = (null === (Ct = this.trackedSteps) || void 0 === Ct ? void 0 : Ct.questId) === qt.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: qt.id,
          progress: qt.progress,
          finished: new Set([...null !== (bt = null === Qt || void 0 === Qt ? void 0 : Qt.finished) && void 0 !== bt ? bt : [], ...Wt]),
          unlocked: new Set([...null !== (dt = null === Qt || void 0 === Qt ? void 0 : Qt.unlocked) && void 0 !== dt ? dt : [], ...Dt])
        }
      }
      entry(tt, jt) {
        var bt, dt;
        const qt = tt.id === (null === (bt = this.authoritative) || void 0 === bt ? void 0 : bt.trackedQuestId),
          Kt = this.now() < this.trackAvailableAt,
          Wt = this.questTextTranslator(),
          Dt = tt.subquests.map((jt => {
            var bt, dt, Kt, Dt, Qt, Ct;
            const Jt = null !== (bt = jt.handInNpcName) && void 0 !== bt ? bt : tt.giverName,
              Vt = this.translate("skyblockGame:progress", {
                current: jt.progress.toLocaleString(this.locale),
                target: jt.target.toLocaleString(this.locale)
              }),
              pt = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: Jt ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [jt.status],
              It = "active" === jt.status || "ready" === jt.status;
            return {
              id: jt.id,
              name: Rj(Wt, jt.nameKey, jt.nameParams),
              description: Rj(Wt, jt.descriptionKey, jt.descriptionParams),
              progress: Vt,
              status: jt.status,
              statusLabel: pt ? this.translate(pt, {
                npc: Jt
              }) : Vt,
              iconItem: It && null !== (dt = jt.questIconItem) && void 0 !== dt ? dt : null,
              barPercent: "active" === jt.status && jt.showsProgressBar ? Math.min(100, 100 * jt.progress / jt.target) : null,
              justFinished: qt && null !== (Kt = null === (Dt = this.trackedChange) || void 0 === Dt ? void 0 : Dt.finished.has(jt.id)) && void 0 !== Kt && Kt,
              justUnlocked: qt && null !== (Qt = null === (Ct = this.trackedChange) || void 0 === Ct ? void 0 : Ct.unlocked.has(jt.id)) && void 0 !== Qt && Qt
            }
          }));
        return {
          id: tt.id,
          name: Rj(Wt, tt.nameKey, tt.nameParams),
          description: Rj(Wt, tt.descriptionKey, tt.descriptionParams),
          progress: jt ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: tt.progress.toLocaleString(this.locale),
            target: tt.target.toLocaleString(this.locale)
          }),
          completed: jt,
          tracked: qt,
          selected: tt.id === this.selected,
          canTrack: !jt && !qt && !Kt,
          trackLabel: this.translate(qt ? "skyblockGame:trackingQuest" : this.waitingForTrack ? "skyblockGame:updating" : Kt ? "skyblockGame:pleaseWait" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== tt.id,
          subquests: Dt,
          focusStep: null !== (dt = Dt.find((tt => null !== tt.barPercent))) && void 0 !== dt ? dt : null,
          clock: this.clockText(tt)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct;
        const Jt = [...null !== (tt = null === (jt = this.authoritative) || void 0 === jt ? void 0 : jt.active) && void 0 !== tt ? tt : [], ...null !== (bt = null === (dt = this.authoritative) || void 0 === dt ? void 0 : dt.completed) && void 0 !== bt ? bt : []];
        var Vt, pt, It, Tt;
        Jt.some((tt => tt.id === this.selected)) || (this.selected = null !== (Vt = null !== (pt = null === (It = this.authoritative) || void 0 === It ? void 0 : It.trackedQuestId) && void 0 !== pt ? pt : null === (Tt = Jt[0]) || void 0 === Tt ? void 0 : Tt.id) && void 0 !== Vt ? Vt : null);
        const nt = null !== (qt = null === (Kt = this.authoritative) || void 0 === Kt ? void 0 : Kt.active.map((tt => this.entry(tt, !1)))) && void 0 !== qt ? qt : [];
        nt.sort(((tt, jt) => Number(jt.tracked) - Number(tt.tracked)));
        const ot = null !== (Wt = null === (Dt = this.authoritative) || void 0 === Dt ? void 0 : Dt.completed.map((tt => this.entry(tt, !0)))) && void 0 !== Wt ? Wt : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: nt,
          completed: ot,
          completedExpanded: this.completedExpanded,
          detail: null !== (Qt = [...nt, ...ot].find((tt => tt.selected))) && void 0 !== Qt ? Qt : null,
          tracked: null !== (Ct = nt.find((tt => tt.tracked))) && void 0 !== Ct ? Ct : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function yj(tt) {
      var jt;
      return null !== (jt = null === tt || void 0 === tt ? void 0 : tt.active.find((jt => jt.id === tt.trackedQuestId))) && void 0 !== jt ? jt : null
    }
    const Lj = "skyblockDungeonsView";
    class kj extends Qt {
      constructor(tt, jt) {
        let bt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          dt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(tt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = jt, this.locale = bt, this.requestEnter = dt, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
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
            jt = null === tt || void 0 === tt ? void 0 : tt.difficulties[this.pageIndex];
          void 0 !== jt && null !== jt.unlockedBoss && (this.close(), this.requestEnter(tt.id, jt.difficulty))
        }
      }
      setTranslator(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = tt, this.locale = jt, this.emit()
      }
      RJ(tt) {
        var jt, bt;
        if (!this.iI) return "open" === tt.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== tt.kind ? "snapshot" === tt.kind && (this.authoritative = tt.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (jt = null === (bt = this.pickerEntry()) || void 0 === bt ? void 0 : bt.difficulties.length) && void 0 !== jt ? jt : 1) - 1)), null === tt.snapshot && this.open ? this.close() : this.emit()) : this.choose(tt.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(tt) {
        var jt;
        const bt = null === (jt = this.authoritative) || void 0 === jt ? void 0 : jt.dungeons.find((jt => jt.id === tt));
        void 0 !== bt ? this.open && this.pickerDungeonId === tt || (this.pickerDungeonId = tt, this.pageIndex = Math.max(0, bt.difficulties.findLastIndex((tt => null !== tt.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${tt}`)
      }
      turnTo(tt) {
        var jt, bt;
        const dt = null !== (jt = null === (bt = this.pickerEntry()) || void 0 === bt ? void 0 : bt.difficulties.length) && void 0 !== jt ? jt : 0;
        tt < 0 || tt >= dt || tt === this.pageIndex || (this.pageIndex = tt, this.emit())
      }
      pickerEntry() {
        var tt, jt;
        return null !== (tt = null === (jt = this.authoritative) || void 0 === jt ? void 0 : jt.dungeons.find((tt => tt.id === this.pickerDungeonId))) && void 0 !== tt ? tt : null
      }
      difficulty(tt) {
        const jt = tt.completions > 0,
          bt = null === tt.bestMs ? null : ct(tt.bestMs);
        return {
          difficulty: tt.difficulty,
          label: this.translate(Mt[tt.difficulty]),
          colour: Ht[tt.difficulty],
          beaten: jt,
          bestTime: bt,
          completions: tt.completions,
          summary: jt ? [null === bt ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: bt
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: tt.completions.toLocaleString(this.locale)
          })].filter((tt => null !== tt)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(tt) {
        const jt = tt.difficulties.map((tt => this.difficulty(tt))),
          bt = jt.filter((tt => tt.beaten)).length;
        return {
          id: tt.id,
          name: this.translate(tt.nameKey),
          selected: tt.id === this.selected,
          beatenSummary: `${bt} / ${jt.length}`,
          difficulties: jt
        }
      }
      picker() {
        const tt = this.pickerEntry();
        if (null === tt || 0 === tt.difficulties.length) return null;
        const jt = tt.difficulties.map(((jt, bt) => {
          var dt, qt, Kt, Wt;
          const Dt = jt.unlockedBoss,
            Qt = null === Dt ? this.lockedHint(tt, bt) : null;
          return {
            ...this.difficulty(jt),
            unlocked: null !== Dt,
            bossName: null === Dt ? null : this.translate(Dt.bossNameKey),
            bossMobType: null !== (dt = null === Dt || void 0 === Dt ? void 0 : Dt.bossMobType) && void 0 !== dt ? dt : null,
            bossMobVariation: null !== (qt = null === Dt || void 0 === Dt ? void 0 : Dt.bossMobVariation) && void 0 !== qt ? qt : null,
            lockedHint: null !== (Kt = null === Qt || void 0 === Qt ? void 0 : Qt.text) && void 0 !== Kt ? Kt : null,
            lockedHintHighlight: null !== (Wt = null === Qt || void 0 === Qt ? void 0 : Qt.highlight) && void 0 !== Wt ? Wt : null,
            current: bt === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(tt.nameKey),
          pages: jt,
          page: jt[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < jt.length - 1
        }
      }
      lockedHint(tt, jt) {
        var bt, dt, qt;
        if (0 === jt && "number" === typeof tt.combatLevelLock) {
          const jt = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: tt.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: jt,
            colour: ij("combat"),
            icon: oj.combat
          })
        }
        const Kt = null !== (bt = null === (dt = this.authoritative) || void 0 === dt ? void 0 : dt.dungeons) && void 0 !== bt ? bt : [],
          Wt = jt > 0 ? tt : null !== (qt = Kt[Kt.indexOf(tt) - 1]) && void 0 !== qt ? qt : null,
          Dt = jt > 0 ? tt.difficulties[jt - 1] : null === Wt || void 0 === Wt ? void 0 : Wt.difficulties[0];
        if (null === Wt || void 0 === Dt) return null;
        const Qt = this.translate(Wt.nameKey);
        if (null === Dt.unlockedBoss) return Wt === tt ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, Dt.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: Qt
        }, Dt.difficulty);
        const Ct = this.translate(Dt.unlockedBoss.bossNameKey);
        return Wt === tt ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: Ct
        }, Dt.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: Ct,
            dungeon: Qt
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(tt, jt, bt) {
        return this.hintHighlighting(tt, jt, "difficulty", {
          name: this.translate(Mt[bt]),
          colour: Ht[bt],
          icon: null
        })
      }
      hintHighlighting(tt, jt, bt, dt) {
        let {
          name: qt,
          colour: Kt,
          icon: Wt
        } = dt;
        const Dt = this.translate(tt, {
          ...jt,
          [bt]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(tt, {
            ...jt,
            [bt]: qt
          }),
          highlight: 2 === Dt.length ? {
            before: Dt[0],
            name: qt,
            after: Dt[1],
            colour: Kt,
            icon: Wt
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var tt, jt, bt;
        const dt = null !== (tt = null === (jt = this.authoritative) || void 0 === jt ? void 0 : jt.dungeons) && void 0 !== tt ? tt : [];
        var qt, Kt;
        dt.some((tt => tt.id === this.selected)) || (this.selected = null !== (qt = null === (Kt = dt[0]) || void 0 === Kt ? void 0 : Kt.id) && void 0 !== qt ? qt : null);
        const Wt = dt.map((tt => this.entry(tt)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: Wt,
          detail: null !== (bt = Wt.find((tt => tt.selected))) && void 0 !== bt ? bt : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const fj = ["mining", "farming", "foraging", "fishing", "combat"],
      wj = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      Aj = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function tb() {
      for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
      return jt.map(((tt, jt) => ({
        amount: tt,
        coins: wj[jt],
        xp: Aj[jt]
      })))
    }
    const jb = tb(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      bb = tb(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      db = tb(50, 100, 250, 500, 1e3, 2500, 5e3),
      qb = tb(25, 50, 100, 250, 500, 1e3),
      Kb = tb(10, 25, 50, 100, 250, 500, 1e3),
      Wb = tb(1, 5, 10, 25, 50);

    function Db(tt, jt) {
      return {
        id: tt,
        category: "fishing",
        item: jt,
        drops: [jt],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Kb
      }
    }
    const ab = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: bb
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: db
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: db
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: qb
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: qb
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: bb
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: jb
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: jb
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: jb
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: db
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: bb
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: bb
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: bb
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: db
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: db
      }, Db("wheatfish", "Wheatfish"), Db("darter", "Darter"), Db("sunset_minnow", "Sunset Minnow"), Db("root_flounder", "Root Flounder"), Db("greenfin_loach", "Greenfin Loach"), Db("red_strongfish", "Red Strongfish"), Db("green_strongfish", "Green Strongfish"), Db("boomerang_fish", "Boomerang Fish"), Db("seahorse", "Seahorse"), Db("spined_stickleback", "Spined Stickleback"), Db("moon_strongfish", "Moon Strongfish"), Db("boulder_bass", "Boulder Bass"), Db("grass_snapper", "Grass Snapper"), Db("crystal_wheatfish", "Crystalized Wheatfish", Wb), Db("moonstone_pupfish", "Moonstone Pupfish", Wb), Db("reedglass_minnow", "Reedglass Minnow"), Db("mangrove_herring", "Mangrove Herring"), Db("mudline_perch", "Mudline Perch"), Db("coastal_mullet", "Coastal Mullet"), Db("reef_sardine", "Reef Sardine"), Db("root_perch", "Root Perch"), Db("driftwood_catfish", "Driftwood Catfish"), Db("aether_minnow", "Aether Minnow"), Db("needlefish", "Tri-Pointed Needlefish"), Db("threadfin_bream", "Threadfin Bream"), Db("mudbelly_tilapia", "Mudbelly Tilapia"), Db("rotslab_eel", "Rotslab Eel"), Db("polarflash_electron", "Polarflash Electron"), Db("mireback_carp", "Mireback Carp"), Db("blackwater_bream", "Blackwater Bream"), Db("stone_grouper", "Stone Grouper"), Db("shadeback_ray", "Shadeback Ray"), Db("glacial_silverfish", "Glacial Silverfish"), Db("hatchetfish", "Hatchetfish"), Db("moonlit_boomerang", "Moonlit Boomerang Fish"), Db("murkborne_ray", "Murkborne Ray"), Db("bamboo_catfish", "Bamboo Catfish"), Db("mossback_arapaima", "Mossback Arapaima"), Db("murk_stingray", "Murk Stingray"), Db("channel_sawfish", "Channel Sawfish"), Db("boned_sturgeon", "Boned Sturgeon"), Db("oarfish", "Oarfish"), Db("snakehead", "Snakehead", Wb), Db("eldertide_leviathan", "Eldertide Leviathan", Wb), Db("pithead", "Pithead"), Db("electric_eel", "Electric Eel"), Db("shadow_darter", "Shadow Darter"), Db("abyss_carp", "Abyss Carp"), Db("nomai_moray", "Nomai Moray"), Db("silver_dragonfish", "Silver Dragonfish"), Db("giant_moray", "Giant Moray"), Db("coelacanth", "Coelacanth", Wb), Db("frost_herring", "Frost Herring"), Db("permafrost_halibut", "Permafrost Halibut"), Db("glacial_lanternfish", "Glacial Lanternfish"), Db("frozen_grenadier", "Frozen Grenadier"), Db("blackfin_icefish", "Blackfin Icefish"), Db("moonfish", "Moonfish"), Db("alpha_strongfish", "Alpha Moon Strongfish"), Db("deep_lanternfish", "Deepwater Lanternfish", Wb), Db("pearlescent_moonfish", "Pearlescent Moonfish", Wb), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: bb
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: qb
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: qb
      }],
      Qb = (new Map(ab.map((tt => [tt.id, tt]))), new Map),
      Cb = new Map;
    for (const HD of ab) {
      for (const [tt, jt] of Object.entries(null !== (Jb = HD.blocks) && void 0 !== Jb ? Jb : {})) {
        var Jb;
        Qb.set(tt, {
          collection: HD,
          amount: jt
        })
      }
      for (const tt of null !== (Vb = HD.drops) && void 0 !== Vb ? Vb : []) {
        var Vb;
        Cb.set(tt, HD)
      }
    }

    function pb(tt, jt) {
      let bt = 0;
      for (; bt < tt.tiers.length && jt >= tt.tiers[bt].amount;) bt++;
      return bt
    }
    const Ib = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function Tb(tt) {
      return Ib[tt - 1]
    }
    const nb = "skyblockCollectionsView";
    class ob extends Qt {
      constructor(tt, jt) {
        let bt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          dt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : tt => tt;
        super(tt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = jt, this.locale = bt, this.itemName = dt, this.counts = null, this.category = "mining", this.selected = ab[0].id, this.snapshot = {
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
      setTranslator(tt, jt, bt) {
        this.translate = tt, this.locale = jt, this.itemName = bt, this.emit()
      }
      RJ(tt) {
        if (!this.iI)
          if ("collOpen" !== tt.kind) {
            (tt.collFull || null === this.counts) && (this.counts = new Map);
            for (const [jt, bt] of tt.collCounts) this.counts.set(jt, bt);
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
        const jt = this.inCategory(this.category).map((tt => this.collectionView(tt))),
          bt = ab.reduce(((tt, jt) => tt + this.tierOf(jt)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: fj.map((tt => this.categoryView(tt))),
          collections: jt,
          detail: null !== (tt = jt.find((tt => tt.selected))) && void 0 !== tt ? tt : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(bt)
          })
        }
      }
      categoryView(tt) {
        const jt = this.inCategory(tt),
          bt = jt.reduce(((tt, jt) => tt + this.tierOf(jt)), 0),
          dt = jt.reduce(((tt, jt) => tt + jt.tiers.length), 0);
        return {
          id: tt,
          label: this.translate(`skyblockGame:${tt}`),
          icon: oj[tt],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(bt),
            target: this.number(dt)
          }),
          selected: tt === this.category
        }
      }
      collectionView(tt) {
        var jt, bt;
        const dt = null !== (jt = this.counts.get(tt.id)) && void 0 !== jt ? jt : 0,
          qt = pb(tt, dt),
          Kt = null !== (bt = tt.tiers[qt]) && void 0 !== bt ? bt : null,
          Wt = 0 === qt ? 0 : tt.tiers[qt - 1].amount;
        return {
          id: tt.id,
          name: this.itemName(tt.item),
          icon: tt.item,
          selected: tt.id === this.selected,
          locked: 0 === dt,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(dt)
          }),
          tier: 0 === qt ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(qt),
          percent: null === Kt ? 100 : Math.min(100, (dt - Wt) / (Kt.amount - Wt) * 100),
          progress: null === Kt ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(dt),
            target: this.number(Kt.amount)
          }),
          nextReward: null === Kt ? null : this.reward(tt, Kt.coins, Kt.xp)
        }
      }
      reward(tt, jt, bt) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(jt),
          xp: this.number(bt),
          skill: this.translate(`skyblockGame:${tt.category}`)
        })
      }
      tierLabel(tt) {
        return this.translate("skyblockGame:collectionTier", {
          tier: Tb(tt)
        })
      }
      tierOf(tt) {
        var jt;
        return pb(tt, null !== (jt = this.counts.get(tt.id)) && void 0 !== jt ? jt : 0)
      }
      inCategory(tt) {
        return ab.filter((jt => jt.category === tt))
      }
      number(tt) {
        return tt.toLocaleString(this.locale)
      }
    }
    const rb = "skyblockPortalTransitView",
      ib = "skyblockPortalArrival";
    class Rb {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.kC = tt, this.storage = jt, this.now = bt, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      RJ(tt) {
        const jt = {
          zoneNameKey: tt.transitZoneNameKey,
          variation: tt.transitZoneVariation,
          colour: tt.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(ib, jt), this.show("departure", jt.zoneNameKey, jt.colour, tt.transitDurationMs, tt.transitDurationMs + 1500, (() => {
          this.storage.removeItem(ib)
        }))
      }
      resumeArrival(tt) {
        const jt = this.storage.getItem(ib);
        this.storage.removeItem(ib), null === jt || jt.variation !== tt || this.now() - jt.departedAt > 3e4 || this.show("arrival", jt.zoneNameKey, jt.colour, 3200, 2e4)
      }
      finishArrival(tt) {
        var jt;
        "arrival" === (null === (jt = this.view) || void 0 === jt ? void 0 : jt.phase) && this.view.token === tt && (this.clearTimer(), this.view = null, this.kC(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(tt, jt, bt, dt, qt, Kt) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: tt,
          zoneNameKey: jt,
          colour: bt,
          durationMs: dt
        }, this.kC(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.kC(null), null === Kt || void 0 === Kt || Kt()
        }), qt)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const zb = "skyblockDailyRewardView",
      lb = "skyblockDailyRewardCoin";
    class Bb {
      constructor(tt, jt, bt, dt) {
        let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          Wt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          Dt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          Qt = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.kC = tt, this.isBusy = jt, this.holdQuestPopups = bt, this.onHeldCoinsChanged = dt, this.onCoinLanded = qt, this.onStarted = Kt, this.onFinished = Wt, this.onItemLanded = Dt, this.now = Qt, this.ED = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var tt, jt;
        return null !== (tt = null === (jt = this.playing) || void 0 === jt ? void 0 : jt.view) && void 0 !== tt ? tt : null
      }
      getHeldCoins() {
        var tt, jt;
        let bt = 0;
        for (const dt of this.ED) bt += dt.coins;
        return bt - (null !== (tt = null === (jt = this.playing) || void 0 === jt ? void 0 : jt.released) && void 0 !== tt ? tt : 0)
      }
      RJ(tt) {
        "dailyRewardClaimed" !== tt.kind ? (this.queue.push(tt), this.BJ()) : this.ED.push({
          coins: tt.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      BJ() {
        const tt = this.now();
        if (null === this.playing) return this.releaseUnshown(tt), void this.startNext(tt);
        const jt = this.playing,
          bt = tt - jt.startedAt,
          dt = jt.view.flyingCoins,
          qt = function(tt, jt) {
            let bt = 0;
            for (; bt < jt && Nb(bt, jt) <= tt;) bt++;
            return bt
          }(bt, dt);
        if (qt !== jt.landed) {
          for (let tt = qt - jt.landed > 2 ? qt - 1 : jt.landed; tt < qt; tt++) this.onCoinLanded(tt, dt);
          jt.landed = qt, jt.released = Math.round(jt.view.coins * qt / dt), this.onHeldCoinsChanged()
        }
        for (; jt.itemsLanded < jt.view.items.length && 2e3 + 160 * jt.itemsLanded + 630 <= bt;) this.onItemLanded(jt.itemsLanded), jt.itemsLanded++;
        bt >= jt.view.durationMs && (this.finish(), this.startNext(tt))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.ED = [], this.kC(null)
      }
      startNext(tt) {
        if (0 === this.queue.length || this.isBusy()) return;
        const jt = this.queue.shift();
        this.token++;
        const bt = {
          token: this.token,
          day: jt.dailyRewardDay,
          coins: jt.dailyRewardCoins,
          items: jt.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: jt.dailyRewardDay === vt ? 24 : 14
        };
        this.playing = {
          view: bt,
          startedAt: tt,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.kC(bt), this.onStarted(bt)
      }
      finish() {
        this.ED.shift(), this.playing = null, this.holdQuestPopups(!1), this.kC(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(tt) {
        if (this.queue.length > 0 || 0 === this.ED.length) return;
        const jt = this.ED.length;
        this.ED = this.ED.filter((jt => tt - jt.receivedAt < 6e4)), this.ED.length !== jt && this.onHeldCoinsChanged()
      }
    }

    function Yb(tt, jt) {
      return 450 + 715 * tt / (jt - 1)
    }

    function Nb(tt, jt) {
      return Yb(tt, jt) + 650
    }
    const vb = "skyblockMailboxView";
    class Ob {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.kC = tt, this.isBusy = jt, this.onStarted = bt, this.now = dt, this.waiting = [], this.playing = null, this.token = 0, this.itemName = tt => tt
      }
      getSnapshot() {
        var tt, jt;
        return null !== (tt = null === (jt = this.playing) || void 0 === jt ? void 0 : jt.view) && void 0 !== tt ? tt : null
      }
      setItemName(tt) {
        this.itemName = tt
      }
      RJ(tt) {
        this.waiting.push(...tt.mailLetters), this.BJ()
      }
      BJ() {
        const tt = this.now();
        null !== this.playing && tt - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.kC(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(tt)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.kC(null)
      }
      start(tt) {
        const jt = this.waiting.slice(0, 3);
        this.token++;
        const bt = {
          token: this.token,
          letters: jt.map((tt => this.toView(tt))),
          more: this.waiting.length - jt.length,
          durationMs: 4500 + 700 * jt.length
        };
        this.waiting = [], this.playing = {
          view: bt,
          startedAt: tt
        }, this.kC(bt), this.onStarted(bt)
      }
      toView(tt) {
        return {
          coins: tt.mailCoins,
          items: tt.mailItems.map((tt => {
            var jt;
            return {
              itemName: tt.mailItemName,
              amount: tt.mailItemAmount,
              label: null !== (jt = tt.mailItemLabel) && void 0 !== jt ? jt : this.itemName(tt.mailItemName)
            }
          })),
          reasonKey: tt.mailReasonKey,
          reasonParams: tt.mailReasonParams
        }
      }
    }
    const Sb = "skyblockQuestGraphView",
      Mb = "skyblockDevQuestJump";

    function Hb(tt) {
      if (0 === tt.length) return "";
      const jt = [`M ${tt[0].x} ${tt[0].y}`];
      for (let dt = 1; dt < tt.length - 1; dt++) {
        const bt = tt[dt + 1];
        jt.push(`Q ${tt[dt].x} ${tt[dt].y} ${(tt[dt].x+bt.x)/2} ${(tt[dt].y+bt.y)/2}`)
      }
      const bt = tt[tt.length - 1];
      return jt.push(`L ${bt.x} ${bt.y}`), jt.join(" ")
    }

    function cb(tt, jt) {
      return tt < jt ? `${tt}|${jt}` : `${jt}|${tt}`
    }
    class sb extends Qt {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          Wt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          Dt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(tt, bt, dt), this.translate = jt, this.requestJump = qt, this.requestArrive = Kt, this.storage = Wt, this.now = Dt, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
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
      RJ(tt) {
        if (!this.iI)
          if ("graph" !== tt.kind) {
            if ("jumping" === tt.kind) {
              const jt = {
                questId: tt.graphQuestId,
                variation: tt.graphVariation,
                completes: tt.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(Mb, jt)
            }
          } else {
            const jt = ++this.graphCount;
            bt.e(141).then((() => bt(7372))).then((bt => {
              let {
                default: dt
              } = bt;
              this.iI || jt !== this.graphCount || (this.layout = function(tt, jt, bt) {
                var dt, qt;
                const Kt = new tt.graphlib.Graph;
                Kt.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), Kt.setDefaultEdgeLabel((() => ({})));
                const Wt = new Set;
                for (const Jt of jt) Wt.add(Jt.graphQuestId), Kt.setNode(Jt.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const Dt = bt.filter((tt => Wt.has(tt.graphFromId) && Wt.has(tt.graphToId) && tt.graphFromId !== tt.graphToId)),
                  Qt = new Map;
                for (const Jt of [...Dt].sort(((tt, jt) => Number("awaits" === tt.graphEdgeKind) - Number("awaits" === jt.graphEdgeKind)))) {
                  const tt = cb(Jt.graphFromId, Jt.graphToId);
                  Qt.has(tt) || (Qt.set(tt, Jt), Kt.setEdge(Jt.graphFromId, Jt.graphToId))
                }
                tt.layout(Kt);
                const Ct = Kt.graph();
                return {
                  width: Math.ceil(null !== (dt = Ct.width) && void 0 !== dt ? dt : 0),
                  height: Math.ceil(null !== (qt = Ct.height) && void 0 !== qt ? qt : 0),
                  nodes: jt.map((tt => {
                    var jt, bt;
                    const dt = Kt.node(tt.graphQuestId);
                    return {
                      node: tt,
                      left: (null !== (jt = dt.x) && void 0 !== jt ? jt : 0) - 95,
                      top: (null !== (bt = dt.y) && void 0 !== bt ? bt : 0) - 26
                    }
                  })),
                  edges: Dt.map((tt => {
                    var jt;
                    const bt = Qt.get(cb(tt.graphFromId, tt.graphToId)),
                      dt = null !== (jt = Kt.edge(bt.graphFromId, bt.graphToId).points) && void 0 !== jt ? jt : [];
                    return {
                      edge: tt,
                      key: `${tt.graphFromId}|${tt.graphToId}|${tt.graphEdgeKind}`,
                      path: Hb(bt.graphFromId === tt.graphFromId ? dt : [...dt].reverse())
                    }
                  })),
                  plans: new Map(jt.map((tt => [tt.graphQuestId, new Set([tt.graphQuestId, ...tt.graphPlanIds])])))
                }
              }(dt, tt.graphNodes, tt.graphEdges), this.show())
            })).catch((tt => {
              console.error("The quest graph could not be laid out", tt)
            }))
          }
      }
      resumeJump(tt) {
        const jt = this.storage.getItem(Mb);
        this.storage.removeItem(Mb), null === jt || jt.variation !== tt || this.now() - jt.departedAt > 6e4 || this.requestArrive(jt.questId, jt.completes)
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
        var tt, jt;
        return null !== (tt = null === this.hoveredId || null === (jt = this.layout) || void 0 === jt ? void 0 : jt.plans.get(this.hoveredId)) && void 0 !== tt ? tt : new Set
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
        const jt = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: tt.width,
          height: tt.height,
          nodes: tt.nodes.map((tt => {
            let {
              node: bt,
              left: dt,
              top: qt
            } = tt;
            return {
              id: bt.graphQuestId,
              name: this.translate(bt.graphNameKey),
              detail: null === bt.graphGiverName ? bt.graphZoneId : `${bt.graphGiverName} \xb7 ${bt.graphZoneId}`,
              state: bt.graphState,
              left: dt,
              top: qt,
              inPlan: jt.has(bt.graphQuestId),
              hovered: bt.graphQuestId === this.hoveredId
            }
          })),
          edges: tt.edges.map((tt => {
            let {
              edge: bt,
              key: dt,
              path: qt
            } = tt;
            return {
              key: dt,
              kind: bt.graphEdgeKind,
              path: qt,
              inPlan: jt.has(bt.graphFromId) && jt.has(bt.graphToId)
            }
          })),
          planning: jt.size > 0
        }
      }
    }
    var mb = bt(38507);
    const eb = 250,
      Ub = 2150,
      Gb = -2.8,
      xb = 2.2,
      hb = -27,
      Zb = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      Pb = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      ub = Math.round(50 + 1e3 * (Pb.delay + Pb.period / 2)),
      gb = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      Xb = Array.from({
        length: 26
      }, ((tt, jt) => {
        const bt = 2.39996 * jt,
          dt = .5 + .618034 * jt % 1 * .23,
          qt = jt % 3 !== 2;
        return {
          rune: qt ? gb[7 * jt % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(bt)*dt).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(bt)*dt).toFixed(3)})`,
            "--spin": 40 * (jt % 5 - 2) + "deg",
            "--size": (qt ? 1 + jt % 4 * .2 : .3 + jt % 2 * .15) + "rem",
            "--duration": `${(1.8+7*jt%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*jt%3).toFixed(2)}s`
          }
        }
      }));

    function Eb(tt, jt) {
      return Array.from({
        length: 30 + 3 * tt + (jt ? 10 : 0)
      }, ((tt, jt) => {
        const bt = jt < 4,
          dt = bt ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          qt = bt ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          Kt = bt ? 2.2 : .6 + Math.random(),
          Wt = bt ? .3 : Math.random() < .5 ? .16 : .24,
          Dt = bt ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": dt,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${qt.toFixed(2)}rem`,
          "--length": `${Kt.toFixed(2)}rem`,
          "--width": `${Wt}rem`,
          "--duration": `${Math.round(Dt)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function Fb(tt) {
      let {
        zeta: jt,
        period: bt
      } = tt;
      const dt = 2 * Math.PI / bt;
      return {
        w: dt,
        decay: jt * dt / Math.sqrt(1 - jt * jt)
      }
    }
    let yb = !1;

    function Lb() {
      if (yb) return;
      yb = !0;
      const tt = document.createElement("style");
      tt.textContent = function() {
        const tt = Fb(Zb),
          jt = Fb(Pb),
          bt = jt => Math.exp(-tt.decay * jt) * Math.sin(tt.w * jt),
          dt = bt(Math.atan(tt.w / tt.decay) / tt.w),
          qt = .25,
          Kt = 2.15,
          Wt = Math.round(215),
          Dt = [];
        for (let Qt = 0; Qt <= Wt; Qt++) {
          const tt = Qt / Wt * Kt;
          let Ct = Math.sin(Math.min(tt, qt) / qt * Math.PI / 2) ** 2,
            Jt = 0,
            Vt = 1,
            pt = 1 - .2 * Ct,
            It = 1;
          if (tt >= qt) {
            const Wt = tt - qt,
              Dt = Math.max(0, Wt - .05);
            Ct = Math.exp(-Dt / .05), Jt = bt(Dt + Zb.lead * (1 - Math.exp(-Dt / Zb.rush))) / dt;
            const Qt = Dt - Pb.delay,
              Tt = Qt <= 0 ? 0 : 1 - Math.exp(-jt.decay * Qt) * (Math.cos(jt.w * Qt) + jt.decay / jt.w * Math.sin(jt.w * Qt)),
              nt = Math.max(0, (tt - 1.77) / (Kt - 1.77));
            Vt = (1 + (Pb.to - 1) * Tt) * (1 + .08 * nt), pt = 1.1 + 1.5 * Math.exp(-Wt / .07) + .3 * Math.exp(-(((1e3 * Wt - ub) / 100) ** 2)) + .8 * nt, It = 1 - nt ** 1.5
          }
          const Tt = .15 * Ct + Gb * Jt,
            nt = -.1 * Ct + xb * Jt,
            ot = 3 * Ct + hb * Jt;
          Dt.push(`${(Qt/Wt*100).toFixed(3)}% { opacity: ${It.toFixed(3)}; transform: translate(${Tt.toFixed(3)}rem, ${nt.toFixed(3)}rem) rotate(${ot.toFixed(2)}deg) scale(${Vt.toFixed(3)}); filter: brightness(${pt.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${Dt.join(" ")} }`
      }(), document.head.append(tt)
    }
    const kb = "skyblockForgeView",
      fb = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class wb extends Qt {
      constructor(tt, jt, bt, dt, qt) {
        super(tt, bt, dt), this.translate = jt, this.requestForge = qt, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.pacing = null, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (tt, jt) => {
          var bt, dt;
          null !== this.forging || (null !== (bt = this.owned[(0, mb.o)(jt, tt)]) && void 0 !== bt ? bt : 0) <= 0 || (this.selected[tt] = this.selected[tt] === jt ? null : jt, this.status = null, null === (dt = this.onPartSelected) || void 0 === dt || dt.call(this), this.emit())
        }, this.forge = tt => {
          var jt, bt;
          const dt = this.selectedParts();
          if (null === dt || this.isPending() || !this.open) return;
          const qt = (0, mb.n)(dt);
          if (null === qt || qt.coalCost > this.coal) return;
          const Kt = this.preview(qt),
            Wt = null !== (jt = null === (bt = this.onForgeStarted) || void 0 === bt ? void 0 : bt.call(this, Kt.tier, Kt.named, tt)) && void 0 !== jt ? jt : () => {};
          if (this.dropArrival(), tt) {
            const tt = {
              id: ++this.forgeId,
              preview: Kt,
              timers: [],
              stopSounds: Wt,
              landed: !1,
              reply: null
            };
            tt.timers.push(setTimeout((() => {
              tt.landed = !0, null !== tt.reply && (this.apply(tt.reply), tt.reply = null, this.emit())
            }), eb), setTimeout((() => {
              this.finishForge(tt)
            }), Ub)), this.forging = tt
          }
          this.awaitingReply = !0, this.pacing = setTimeout((() => {
            this.pacing = null, this.emit()
          }), 2500), this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestForge(dt)
        }, this.snapshot = this.buildSnapshot()
      }
      RJ(tt) {
        var jt;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === tt.forgeMessageKind) return this.dropForge(), this.apply(tt), this.status = null, this.show(), void(null === (jt = this.onOpened) || void 0 === jt || jt.call(this));
        const bt = this.forging;
        if (null !== bt && null !== tt.forgeRefusalKey) this.dropForge();
        else if (null !== bt && !bt.landed) return void(bt.reply = tt);
        this.apply(tt), this.emit()
      }
      apply(tt) {
        if (this.owned = tt.forgeOwnedParts, this.coal = tt.forgeCoalOwned, this.keepSelectionOwned("open" === tt.forgeMessageKind), null !== tt.forgeForgedSwordId) {
          var jt;
          const bt = (0, mb.n)(tt.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (jt = null === bt || void 0 === bt ? void 0 : bt.displayName) && void 0 !== jt ? jt : ""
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
        var jt;
        this.forging = null;
        const bt = this.selectedParts(),
          dt = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: tt.id,
          sameSword: null !== bt && (null === (jt = (0, mb.n)(bt)) || void 0 === jt ? void 0 : jt.displayName) === tt.preview.name,
          timer: dt
        }, this.emit()
      }
      dropForge() {
        const tt = this.forging;
        if (null !== tt) {
          this.forging = null;
          for (const jt of tt.timers) clearTimeout(jt);
          tt.stopSounds(), null !== tt.reply && this.apply(tt.reply)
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
        var tt, jt, bt;
        const dt = this.selectedParts(),
          qt = null === dt ? null : (0, mb.n)(dt),
          Kt = null !== (tt = null === (jt = this.forging) || void 0 === jt ? void 0 : jt.preview) && void 0 !== tt ? tt : null === qt ? null : this.preview(qt);
        return {
          enabled: this.received,
          open: this.open,
          slots: mb.k.map((tt => ({
            kind: tt,
            label: this.translate(fb[tt]),
            parts: this.partsFor(tt)
          }))),
          coalOwned: this.coal,
          preview: Kt,
          unformedSword: mb.i[null !== (bt = this.selected.Blade) && void 0 !== bt ? bt : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((tt => tt > 0)),
          canForge: null !== Kt && !Kt.coalShort && !this.isPending(),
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
        const jt = [];
        for (const dt of mb.f) {
          var bt;
          const qt = (0, mb.o)(dt, tt),
            Kt = null !== (bt = this.owned[qt]) && void 0 !== bt ? bt : 0;
          Kt > 0 && jt.push({
            material: dt,
            itemName: qt,
            owned: Kt,
            selected: this.selected[tt] === dt,
            placeholder: !1
          })
        }
        if (0 === jt.length) {
          const bt = mb.f[0];
          jt.push({
            material: bt,
            itemName: (0, mb.o)(bt, tt),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return jt
      }
      stats(tt) {
        const jt = [{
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
        return tt.reachBonus > 0 && jt.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${tt.reachBonus.toFixed(1)}`,
          better: !0
        }), tt.damageReduction > 0 && jt.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*tt.damageReduction)}%`,
          better: !0
        }), jt
      }
      selectedParts() {
        const {
          Blade: tt,
          Guard: jt,
          Handle: bt
        } = this.selected;
        return null === tt || null === jt || null === bt ? null : {
          blade: tt,
          guard: jt,
          handle: bt
        }
      }
      keepSelectionOwned(tt) {
        for (const bt of mb.k) {
          var jt;
          const dt = this.selected[bt];
          if (null !== dt && (null !== (jt = this.owned[(0, mb.o)(dt, bt)]) && void 0 !== jt ? jt : 0) > 0) continue;
          if (!tt) {
            this.selected[bt] = null;
            continue
          }
          const qt = [...mb.f].reverse().find((tt => {
            var jt;
            return (null !== (jt = this.owned[(0, mb.o)(tt, bt)]) && void 0 !== jt ? jt : 0) > 0
          }));
          this.selected[bt] = null !== qt && void 0 !== qt ? qt : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), null !== this.pacing && (clearTimeout(this.pacing), this.pacing = null), super.dispose()
      }
    }
    const Ab = "skyblockSmugglerView",
      td = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class jd extends Qt {
      constructor(tt, jt, bt, dt, qt) {
        super(tt, bt, dt), this.translate = jt, this.requestBuy = qt, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.pacing = null, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = tt => tt, this.onBought = null, this.buy = tt => {
          const jt = this.deals[tt];
          void 0 !== jt && !this.isPending() && this.open && !this.soldOut.has(tt) && this.canAfford(jt) && (this.awaitingReply = !0, this.pacing = setTimeout((() => {
            this.pacing = null, this.emit()
          }), 2500), this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestBuy(this.day, tt))
        }, this.snapshot = this.buildSnapshot()
      }
      RJ(tt) {
        if (this.received = !0, this.day = tt.smugglerDay, this.deals = tt.smugglerDeals, this.rivets = tt.smugglerRivetsOwned, this.crests = tt.smugglerCrestsOwned, this.soldOut = new Set(tt.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + tt.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === tt.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = tt.smugglerBoughtSlot, null !== tt.smugglerBoughtSlot) {
          var jt, bt;
          const dt = this.deals[tt.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === dt ? "" : this.dealName(dt),
              amount: String(null !== (jt = null === dt || void 0 === dt ? void 0 : dt.smugglerDealAmount) && void 0 !== jt ? jt : 0)
            }
          }, this.boughtCount++, null === (bt = this.onBought) || void 0 === bt || bt.call(this)
        } else null !== tt.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: tt.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(tt, jt, bt) {
        this.translate = tt, void 0 !== bt && (this.itemName = bt), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(tt) {
        if (null !== tt.smugglerDealUniqueName) return tt.smugglerDealUniqueName;
        const jt = td[tt.smugglerDealItem];
        return void 0 === jt ? this.itemName(tt.smugglerDealItem) : this.translate(jt)
      }
      canAfford(tt) {
        return tt.smugglerDealRivets <= this.rivets && tt.smugglerDealCrests <= this.crests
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
          deals: this.deals.map(((tt, jt) => ({
            slot: jt,
            itemName: tt.smugglerDealItem,
            displayName: this.dealName(tt),
            enchantmentTier: tt.smugglerDealEnchantmentTier,
            amount: tt.smugglerDealAmount,
            rivets: tt.smugglerDealRivets,
            crests: tt.smugglerDealCrests,
            soldOut: this.soldOut.has(jt),
            justBought: this.boughtSlot === jt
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
    const bd = "skyblockPassageView",
      dd = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function qd(tt, jt) {
      return tt(dd[jt])
    }

    function Kd(tt, jt, bt, dt) {
      const qt = Math.ceil((bt - dt) / 864e5),
        Kt = qd(tt, jt);
      return qt > 1 ? tt("skyblockGame:passageNextDays", {
        phase: Kt,
        days: String(qt)
      }) : tt("skyblockGame:passageNextSoon", {
        phase: Kt
      })
    }
    class Wd extends Qt {
      constructor(tt, jt, bt, dt) {
        let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(tt, bt, dt), this.translate = jt, this.now = qt, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = tt => tt, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      RJ(tt) {
        this.message = tt, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(tt, jt, bt) {
        this.translate = tt, void 0 !== bt && (this.itemName = bt), this.emit()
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
          phaseName: qd(this.translate, tt.passagePhase),
          visitors: tt.passageVisitors.map((tt => this.describe(tt))),
          resting: this.describe(tt.passageResting),
          nextPhase: tt.passageNextPhase,
          next: Kd(this.translate, tt.passageNextPhase, tt.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    var Dd = bt(40043);
    const Qd = "skyblockKeepersChairView";
    class Cd extends Qt {
      constructor(tt, jt, bt, dt, qt) {
        let Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          Wt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : new Dd.d;
        super(tt, bt, dt), this.translate = jt, this.requestAim = qt, this.now = Kt, this.pacer = Wt, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.unsubscribePacer = void 0, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = tt => tt, this.aim = tt => {
          !this.awaitingReply && this.open && this.atChair && tt !== this.favoured && (null === tt || this.islands.some((jt => jt.keepersChairIslandId === tt && jt.keepersChairIslandRelit))) && this.pacer.tryStart() && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestAim(null !== tt && void 0 !== tt ? tt : "none"))
        }, this.snapshot = this.buildSnapshot(), this.unsubscribePacer = Wt.subscribe((() => {
          this.emit()
        }))
      }
      RJ(tt) {
        var jt, bt;
        this.received = !0;
        const dt = this.favoured,
          qt = this.atChair;
        var Kt;
        return this.islands = tt.keepersChairIslands, this.favoured = tt.keepersChairFavoured, this.passage = null !== (jt = tt.keepersChairPassage) && void 0 !== jt ? jt : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (bt = tt.keepersChairAtChair) || void 0 === bt || bt, "place" === tt.keepersChairMessageKind ? (!qt && this.atChair && "refused" === (null === (Kt = this.status) || void 0 === Kt ? void 0 : Kt.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === tt.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== tt.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: tt.keepersChairRefusalKey,
          island: null
        } : this.favoured !== dt && (this.status = null === this.favoured ? {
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
      setTranslator(tt, jt, bt) {
        this.translate = tt, void 0 !== bt && (this.itemName = bt), this.emit()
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
      islandName(tt) {
        const jt = this.islands.find((jt => jt.keepersChairIslandId === tt));
        return void 0 === jt ? tt : this.translate(jt.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const tt = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          jt = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((tt => {
            const jt = tt.keepersChairFeaturedFish;
            return {
              id: tt.keepersChairIslandId,
              name: this.translate(tt.keepersChairIslandNameKey),
              relit: tt.keepersChairIslandRelit,
              featuredFish: null === jt ? null : {
                itemName: jt,
                displayName: this.itemName(jt)
              },
              favoured: tt.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.isPending(),
          status: null === tt ? null : {
            tone: tt.tone,
            text: this.translate(tt.key, null === tt.island ? void 0 : {
              island: this.islandName(tt.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === jt ? null : {
            phase: jt.keepersChairPassagePhase,
            phaseName: qd(this.translate, jt.keepersChairPassagePhase),
            nextPhase: jt.keepersChairPassageNextPhase,
            next: Kd(this.translate, jt.keepersChairPassageNextPhase, jt.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), this.unsubscribePacer(), super.dispose()
      }
    }
    const Jd = "skyblockReachLogView",
      Vd = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      pd = "Caught Fish",
      Id = [1, 2, 4];

    function Td(tt, jt) {
      return tt.map((tt => ({
        ...tt,
        reachLogPageFish: tt.reachLogPageFish.map((tt => ({
          ...tt,
          reachLogFishFresh: jt(tt)
        })))
      })))
    }
    class nd extends Qt {
      constructor(tt, jt, bt, dt, qt) {
        let Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : new Dd.d;
        super(tt, bt, dt), this.translate = jt, this.requestOpen = qt, this.pacer = Kt, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.unsubscribePacer = void 0, this.itemName = tt => tt, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : this.pacer.tryStart() && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestOpen()))
        }, this.selectPage = tt => {
          this.pages.some((jt => jt.reachLogIslandId === tt)) && (this.selected = tt, this.emit())
        }, this.snapshot = this.buildSnapshot(), this.unsubscribePacer = Kt.subscribe((() => {
          this.emit()
        }))
      }
      RJ(tt) {
        if (this.received = !0, "status" === tt.reachLogMessageKind) return !0 === tt.reachLogNews && this.markNews(), this.serverFresh = tt.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const jt = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== tt.reachLogMessageKind)
          if (this.pageViews = null, this.pages = Td(tt.reachLogPages, (tt => tt.reachLogFishFresh || this.heldFresh.has(tt.reachLogFishItem))), this.letGoShown = tt.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, jt) this.showPages();
          else {
            for (const tt of this.pages)
              for (const jt of tt.reachLogPageFish) jt.reachLogFishFresh && this.heldFresh.add(jt.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(tt, jt, bt) {
        this.translate = tt, this.pageViews = null, void 0 !== bt && (this.itemName = bt), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = Td(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var tt, jt, bt, dt;
        const qt = this.pages.find((tt => tt.reachLogPageFish.some((tt => tt.reachLogFishFresh))));
        if (void 0 !== qt) return qt.reachLogIslandId;
        if (null !== this.selected && this.pages.some((tt => tt.reachLogIslandId === this.selected))) return this.selected;
        return null !== (tt = null !== (jt = null === (bt = this.pages.filter((tt => tt.reachLogIslandAwake)).at(-1)) || void 0 === bt ? void 0 : bt.reachLogIslandId) && void 0 !== jt ? jt : null === (dt = this.pages[0]) || void 0 === dt ? void 0 : dt.reachLogIslandId) && void 0 !== tt ? tt : null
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
        return this.pages.map((tt => {
          var jt;
          return {
            id: tt.reachLogIslandId,
            name: this.translate(tt.reachLogIslandNameKey),
            awake: tt.reachLogIslandAwake,
            gold: tt.reachLogPageGold,
            caught: tt.reachLogPageFish.filter((tt => tt.reachLogFishCaught && !tt.reachLogFishVisitor)).length,
            total: tt.reachLogPageFish.filter((tt => !tt.reachLogFishVisitor)).length,
            fish: tt.reachLogPageFish.map((tt => {
              const jt = tt.reachLogFishBestKg;
              return {
                itemName: tt.reachLogFishItem,
                name: tt.reachLogFishCaught ? this.itemName(tt.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: tt.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / tt.reachLogFishChance))
                }),
                best: tt.reachLogFishCaught ? null === jt ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: jt.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: tt.reachLogFishMarks,
                ribbons: Id.map((jt => 0 !== (tt.reachLogFishRibbons & jt))),
                glimmer: 0 !== (8 & tt.reachLogFishRibbons),
                halo: 0 !== (32 & tt.reachLogFishRibbons),
                fresh: tt.reachLogFishFresh,
                visitor: tt.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (jt = tt.reachLogPageReturner) && void 0 !== jt ? jt : null)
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
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), this.unsubscribePacer(), super.dispose()
      }
    }
    const od = "skyblockLampLightView";
    class rd {
      constructor(tt, jt, bt, dt) {
        this.kC = tt, this.translate = jt, this.requestCommand = bt, this.pacer = dt, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.awaitingTag = null, this.awaitingOff = !1, this.offQueued = !1, this.offTag = null, this.lastTag = 0, this.replyTimeout = null, this.offTimeout = null, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.iI = !1, this.unsubscribePacer = void 0, this.removePriority = void 0, this.getSnapshot = () => this.snapshot, this.setRelease = tt => {
          tt ? this.send("release on") : this.awaitingOff || (this.awaitingOff = !0, this.offQueued = !0, this.sendQueuedOff(), this.emit())
        }, this.buy = tt => {
          this.send(`buy ${tt}`)
        }, this.socket = tt => {
          this.send(`socket ${null!==tt&&void 0!==tt?tt:mt}`)
        }, this.wearTint = tt => {
          this.send(`tint ${null!==tt&&void 0!==tt?tt:mt}`)
        }, this.setSituation = tt => {
          this.situation = tt, this.emit()
        }, this.snapshot = this.buildSnapshot(), this.unsubscribePacer = dt.subscribe((() => {
          this.sendQueuedOff(), this.emit()
        })), this.removePriority = dt.addPriority({
          waiting: () => this.offQueued,
          flush: () => {
            this.sendQueuedOff()
          }
        })
      }
      RJ(tt) {
        if (this.message = tt, null !== tt.lampLightShop && (this.shop = tt.lampLightShop), "open" === tt.lampLightKind && (this.refusalKey = null), "reply" === tt.lampLightKind) {
          var jt;
          const qt = null !== (jt = tt.lampLightReplyTag) && void 0 !== jt ? jt : null,
            Kt = null !== qt && qt === this.offTag;
          var bt, dt;
          if (Kt ? this.settleOff() : null !== qt && qt !== this.awaitingTag || this.settleReply(), this.refusalKey = tt.lampLightRefusalKey, null !== tt.lampLightBought && !Kt) this.sparkle = {
            id: tt.lampLightBought,
            count: (null !== (bt = null === (dt = this.sparkle) || void 0 === dt ? void 0 : dt.count) && void 0 !== bt ? bt : 0) + 1
          }
        }
        tt.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === tt.lampLightKind && (this.lastGained = tt.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(tt) {
        tt !== this.atChair && (this.atChair = tt, tt && (this.refusalKey = null), this.emit())
      }
      setTranslator(tt, jt) {
        this.translate = tt, this.locale = null !== jt && void 0 !== jt ? jt : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.clearReplyTimeout(), this.settleOff(), this.unsubscribePacer(), this.removePriority(), this.message = null, this.shop = null, this.emit(), this.iI = !0
      }
      send(tt) {
        var jt;
        if (null !== this.awaitingTag || "ready" !== (null === (jt = this.message) || void 0 === jt ? void 0 : jt.lampLightStatus) || !this.atChair) return;
        if (this.sendQueuedOff(), this.offQueued || !this.pacer.tryStart()) return;
        const bt = this.nextTag();
        this.awaitingTag = bt, this.replyTimeout = setTimeout((() => {
          this.replyTimeout = null, this.awaitingTag = null, this.emit()
        }), 8e3), this.requestCommand(`lamplight-${tt} ${bt}`), this.emit()
      }
      sendQueuedOff() {
        if (!this.offQueued || !this.pacer.canSendPriority()) return;
        this.offQueued = !1;
        const tt = this.nextTag();
        this.offTag = tt, this.pacer.start(), this.offTimeout = setTimeout((() => {
          this.offTimeout = null, this.awaitingOff = !1, this.offTag = null, this.emit()
        }), 8e3), this.requestCommand(`lamplight-release off ${tt}`)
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
        this.iI || (this.snapshot = this.buildSnapshot(), this.kC(this.snapshot))
      }
      formatLight(tt) {
        return Math.floor(tt).toLocaleString(this.locale)
      }
      formatPercent(tt) {
        const jt = 100 * tt;
        return jt >= 10 ? Math.round(jt).toLocaleString(this.locale) : jt.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(tt, jt) {
        if ("bite" === tt) return this.translate("skyblockGame:lampLightBite", {
          seconds: (jt.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === tt) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(jt.lampLightRareChance)
        });
        if ("notice" === tt) return null === jt.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(jt.lampLightNoticeChance)
        });
        const bt = "meter" === tt ? jt.lampLightMeterCatches : jt.lampLightBloomCatches;
        return null === bt ? null : this.translate("meter" === tt ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(bt))
        })
      }
      oddsLines(tt, jt) {
        const bt = (tt, jt) => {
            var bt;
            return null !== (bt = {
              bite: jt.lampLightBiteMs,
              rare: jt.lampLightRareChance,
              meter: jt.lampLightMeterCatches,
              bloom: jt.lampLightBloomCatches,
              notice: jt.lampLightNoticeChance
            } [tt]) && void 0 !== bt ? bt : 0
          },
          dt = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          qt = [];
        for (const Kt of ["bite", "rare", "meter", "bloom", "notice"]) {
          const Wt = this.formatOdds(Kt, tt),
            Dt = this.formatOdds(Kt, jt);
          if (null === Wt || null === Dt || "bite" !== Kt && "rare" !== Kt && Wt === Dt) continue;
          const Qt = bt(Kt, jt) - bt(Kt, tt),
            Ct = dt[Kt] ? Qt < 0 : Qt > 0;
          qt.push({
            label: Kt,
            before: Wt,
            after: Dt,
            tone: Wt === Dt ? "same" : Ct ? "better" : "worse"
          })
        }
        return qt
      }
      charmView(tt, jt, bt) {
        const dt = tt.lampLightCharmId.charAt(0).toUpperCase() + tt.lampLightCharmId.slice(1),
          qt = "bloom" === this.situation;
        return {
          id: tt.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${dt}`),
          effect: this.translate(`skyblockGame:lampLightCharm${dt}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(tt.lampLightCharmCost)
          }),
          owned: tt.lampLightCharmOwned,
          affordable: bt >= tt.lampLightCharmCost,
          socketed: jt.lampLightSocketed === tt.lampLightCharmId,
          lines: this.oddsLines(qt ? jt.lampLightBareBloom : jt.lampLightBareOpen, qt ? tt.lampLightCharmBloom : tt.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var tt, jt, bt, dt;
        const qt = this.message,
          Kt = "ready" === (null === qt || void 0 === qt ? void 0 : qt.lampLightStatus) ? this.shop : null,
          Wt = null !== (tt = null === qt || void 0 === qt ? void 0 : qt.lampLightBalance) && void 0 !== tt ? tt : 0,
          Dt = this.atChair,
          Qt = "loading" === (null === qt || void 0 === qt ? void 0 : qt.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === qt || void 0 === qt ? void 0 : qt.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          Ct = "ready" !== (null === qt || void 0 === qt ? void 0 : qt.lampLightStatus) || Dt ? null !== (jt = this.refusalKey) && void 0 !== jt ? jt : Qt : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== qt && "locked" !== qt.lampLightStatus,
          status: null !== (bt = null === qt || void 0 === qt ? void 0 : qt.lampLightStatus) && void 0 !== bt ? bt : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(Wt)
          }),
          releasing: null !== (dt = null === qt || void 0 === qt ? void 0 : qt.lampLightReleasing) && void 0 !== dt && dt,
          gained: null === qt || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === qt || void 0 === qt ? void 0 : qt.lampLightStatus) && Dt && !this.isPending(),
          situation: this.situation,
          shop: null === Kt ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: Kt.lampLightOddsRod,
              island: this.translate(Kt.lampLightIslandNameKey)
            }),
            heldRod: null !== Kt.lampLightHeldRod,
            charms: Kt.lampLightCharms.map((tt => this.charmView(tt, Kt, Wt))),
            tints: Kt.lampLightTints.map((tt => {
              const jt = tt.lampLightTintId,
                [bt, dt, qt] = tt.lampLightTintColour;
              return {
                id: jt,
                name: this.translate(`skyblockGame:lampLightTint${jt.charAt(0).toUpperCase()}${jt.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(tt.lampLightTintCost)
                }),
                owned: tt.lampLightTintOwned,
                affordable: Wt >= tt.lampLightTintCost,
                wearing: Kt.lampLightTint === jt,
                colour: `rgb(${bt}, ${dt}, ${qt})`
              }
            })),
            wearingIslandColours: null === Kt.lampLightTint
          },
          notice: null === Ct ? null : this.translate(Ct),
          sparkle: this.sparkle
        }
      }
    }
    const Rd = "skyblockMagmawardView";
    class zd {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.kC = tt, this.now = jt, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = Pt.map((() => 0)), this.wornAt = Pt.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      RJ(tt) {
        var jt, bt;
        const dt = Pt.map(((jt, bt) => !0 === tt.magmawardPiecesWorn[bt]));
        if (!dt.includes(!0)) return this.snapshot = null, void this.kC(null);
        const qt = this.now(),
          Kt = this.snapshot;
        null === Kt && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const Wt = tt.magmawardFuelCarried,
          Dt = !dt.includes(!1);
        let Qt = null !== (jt = null === Kt || void 0 === Kt ? void 0 : Kt.pulse) && void 0 !== jt ? jt : null,
          Ct = null !== (bt = null === Kt || void 0 === Kt ? void 0 : Kt.flare) && void 0 !== bt ? bt : null;
        tt.magmawardFuelBurned ? (Qt = "burn", Ct = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = qt, this.flareAt = qt) : null !== Kt && Wt > Kt.fuel && (Qt = "gain", this.pulseToken++, this.pulseAt = qt), Dt && null !== Kt && !Kt.fullSet && (Ct = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = qt, this.setLitAt = qt);
        const Jt = Pt.map(((tt, jt) => (dt[jt] && null !== Kt && !Kt.pieces[jt].worn && (this.wornTokens[jt]++, this.wornAt[jt] = qt), {
          itemName: tt,
          worn: dt[jt],
          wornToken: this.wornTokens[jt],
          justWorn: dt[jt] && this.isPlaying(this.wornAt[jt], qt)
        })));
        this.snapshot = {
          pieces: Jt,
          wornCount: dt.filter(Boolean).length,
          fullSet: Dt,
          fuel: Wt,
          fuelState: Wt <= 0 ? "empty" : Wt <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, qt) ? Qt : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, qt) ? Ct : null,
          flareToken: this.flareToken,
          setLit: Dt && this.isPlaying(this.setLitAt, qt),
          setLitToken: this.setLitToken
        }, this.kC(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.kC(null)
      }
      isPlaying(tt, jt) {
        return jt - tt < 1200
      }
    }
    const ld = "skyblockGlowtideView";
    class Bd {
      constructor(tt) {
        this.kC = tt, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = tt => {
          this.arrow = tt, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      RJ(tt) {
        this.bloom = tt.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.kC(null))
      }
      afterRender(tt, jt) {
        const bt = this.bloom;
        if (null === bt || null === tt) return;
        const dt = bt.glowtideBloomX - tt[0],
          qt = bt.glowtideBloomZ - tt[2],
          Kt = Math.hypot(dt, qt),
          Wt = this.snapshot,
          Dt = null !== Wt && void 0 !== Wt && Wt.inRange ? 1 : 0,
          Qt = Kt <= 12.5 + Dt && tt[1] - bt.glowtideBloomY <= 10 + Dt;
        !Qt || null !== Wt && void 0 !== Wt && Wt.inRange || this.inRangeToken++;
        const Ct = {
          colour: bt.glowtideBloomColour,
          inRange: Qt,
          distance: Math.round(Kt),
          inRangeToken: this.inRangeToken
        };
        (null === Wt || Ct.colour !== Wt.colour || Ct.inRange !== Wt.inRange || !Qt && Ct.distance !== Wt.distance) && (this.snapshot = Ct, this.kC(Ct));
        const Jt = Vt.e.computeShortestRotation(jt, (0, Vt.Kb)([dt, 0, qt]));
        null === this.arrow || Math.abs(Jt - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${Jt}rad)`, this.arrowTurn = Jt)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.kC(null)
      }
    }
    const Yd = "skyblockGlowMeterView";
    class Nd {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.kC = tt, this.now = jt, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      RJ(tt) {
        const jt = this.now(),
          {
            glowMeterFill: bt,
            glowMeterCapacity: dt
          } = tt,
          qt = bt >= dt,
          Kt = this.snapshot;
        null !== Kt && (qt && !Kt.full && (this.fullToken++, this.fullAt = jt), Kt.full && !qt ? (this.burstToken++, this.burstAt = jt) : bt > Kt.fill && (this.gainToken++, this.gainAt = jt)), this.snapshot = {
          fill: bt,
          EJ: dt,
          ratio: Math.min(1, Math.max(0, bt / dt)),
          full: qt,
          rares: tt.glowMeterRares,
          ready: qt && this.isPlaying(this.fullAt, jt),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, jt),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, jt),
          gainToken: this.gainToken
        }, this.kC(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.kC(null)
      }
      isPlaying(tt, jt) {
        return jt - tt < 2e3
      }
    }
    const vd = "skyblockHushWaitView";
    class Od {
      constructor(tt) {
        this.kC = tt, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      RJ(tt) {
        let {
          hushWaitMs: jt,
          hushWaitTotalMs: bt,
          hushWaitLines: dt
        } = tt;
        if (this.clearTimers(), this.token++, 0 === dt.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (jt <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: dt[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const qt = Math.max(null !== bt && void 0 !== bt ? bt : jt, jt),
          Kt = qt - jt,
          Wt = tt => qt * tt / dt.length,
          Dt = tt => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: qt,
              elapsedMs: Kt,
              line: dt[tt],
              lineIndex: tt
            })
          };
        let Qt = 0;
        for (; Qt + 1 < dt.length && Wt(Qt + 1) <= Kt;) Qt++;
        Dt(Qt);
        for (let Ct = Qt + 1; Ct < dt.length; Ct++) this.later(Wt(Ct) - Kt, (() => {
          Dt(Ct)
        }));
        this.later(jt, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(tt) {
        this.snapshot = tt, this.kC(tt)
      }
      later(tt, jt) {
        this.timers.push(setTimeout(jt, tt))
      }
      clearTimers() {
        for (const tt of this.timers) clearTimeout(tt);
        this.timers = []
      }
    }
    const Sd = "skyblockTideChartsView",
      Md = 36e5,
      Hd = 864e5;

    function cd(tt, jt, bt) {
      const [dt, qt, Kt, Wt] = tt.tideChartArea, Dt = Math.floor(jt), Qt = Math.floor(bt);
      return Dt >= dt && Dt <= Kt && Qt >= qt && Qt <= Wt
    }

    function sd(tt, jt, bt) {
      const [dt, qt, Kt, Wt] = tt.tideChartWater;
      return function(tt, jt, bt, dt, qt, Kt) {
        const Wt = 4 - ut(Math.floor(qt) - (tt - bt), bt);
        return 5 * ut(Math.floor(Kt) - (jt - dt), dt) + Wt
      }(dt, qt, Kt, Wt, jt, bt)
    }

    function md(tt, jt, bt) {
      const dt = tt.tideCharts;
      for (let qt = 0; qt < dt.length; qt++)
        if (cd(dt[qt], jt, bt)) return dt[qt];
      return null
    }

    function ed(tt, jt, bt) {
      const dt = Math.max(0, jt - bt);
      return dt > Hd ? tt("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(dt / Hd))
      }) : dt > Md ? tt("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(dt / Md))
      }) : tt("skyblockGame:tideChartsTurnSoon")
    }
    class Ud extends Qt {
      constructor(tt, jt, bt, dt) {
        let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(tt, bt, dt), this.translate = jt, this.now = qt, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.ap = tt => {
          this.picked = tt, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      RJ(tt) {
        const jt = this.message;
        if (null !== jt)
          for (const dt of tt.tideCharts) {
            var bt;
            const tt = jt.tideCharts.find((tt => tt.tideChartIsland === dt.tideChartIsland)),
              qt = dt.tideChartLit & ~(null !== (bt = null === tt || void 0 === tt ? void 0 : tt.tideChartLit) && void 0 !== bt ? bt : 0);
            void 0 !== tt && 0 !== qt && (this.pulse = {
              island: dt.tideChartIsland,
              cells: qt,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = tt, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(tt, jt) {
        var bt;
        const dt = null === this.message || Number.isNaN(tt) ? null : md(this.message, tt, jt),
          qt = null !== (bt = null === dt || void 0 === dt ? void 0 : dt.tideChartIsland) && void 0 !== bt ? bt : null,
          Kt = null === dt ? -1 : function(tt, jt, bt) {
            const [dt, qt, Kt, Wt] = tt.tideChartWater;
            return function(tt, jt, bt, dt, qt, Kt, Wt) {
              return ((qt - tt) / (bt + Wt)) ** 2 + ((Kt - jt) / (dt + Wt)) ** 2 <= 1
            }(dt, qt, Kt, Wt, jt, bt, 2) ? sd(tt, jt, bt) : -1
          }(dt, tt, jt);
        return (qt !== this.hereIsland || Kt !== this.hereCell) && (this.hereIsland = qt, this.hereCell = Kt, null !== qt && (this.lastIsland = qt), !0)
      }
      afterRender(tt) {
        if (null === this.message) return;
        this.lastX = null === tt ? Number.NaN : tt[0], this.lastZ = null === tt ? Number.NaN : tt[2];
        const jt = this.locate(this.lastX, this.lastZ),
          bt = this.expirePulses();
        (jt || bt || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const tt = this.now();
        return !(!this.open || tt - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = tt, ed(this.translate, this.message.tideChartTurnsInMs, tt - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(tt, jt) {
        const bt = null === this.message ? null : md(this.message, tt, jt);
        if (null === bt) return;
        const dt = sd(bt, tt, jt);
        0 === (bt.tideChartPreBlank & 1 << dt) && (this.cast = {
          island: bt.tideChartIsland,
          cell: dt,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const tt = this.now();
        let jt = !1;
        return 0 !== this.pulse.cells && tt - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, jt = !0), null !== this.cast && tt - this.cast.atMs >= 1500 && (this.cast = null, jt = !0), jt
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
      findChart(tt, jt) {
        var bt;
        return null !== (bt = tt.tideCharts.find((tt => tt.tideChartIsland === jt))) && void 0 !== bt ? bt : null
      }
      describe(tt) {
        var jt, bt, dt;
        const qt = tt.tideChartIsland,
          Kt = [];
        for (let It = 0; It < 25; It++) {
          const jt = 1 << It;
          0 !== (tt.tideChartLit & jt) ? Kt.push("lit") : 0 !== (tt.tideChartClear & jt) ? Kt.push("clear") : 0 !== (tt.tideChartPreBlank & jt) ? Kt.push("shore") : Kt.push("water")
        }
        const Wt = function(tt) {
            let jt = 0;
            for (let bt = tt >>> 0; 0 !== bt; bt &= bt - 1) jt++;
            return jt
          }(tt.tideChartLit),
          Dt = tt.tideChartInkCount,
          Qt = this.translate(tt.tideChartIslandNameKey),
          Ct = this.translate("skyblockGame:tideChartsLit", {
            lit: String(Wt),
            ink: String(Dt)
          }),
          Jt = null === tt.tideChartPictureNameKey ? null : this.translate(tt.tideChartPictureNameKey),
          Vt = this.hereIsland === qt && -1 !== this.hereCell ? this.hereCell : null,
          pt = [`${Qt}: ${Ct}.`];
        if (null !== Jt && pt.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: Jt
          })), null !== Vt) {
          const tt = Math.floor(Vt / 5) + 1,
            jt = Vt % 5 + 1;
          pt.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(tt),
            column: String(jt)
          }))
        }
        return {
          island: qt,
          islandName: Qt,
          cells: Kt,
          hereCell: Vt,
          lit: Wt,
          ink: Dt,
          litText: Ct,
          pictureName: Jt,
          gridLabel: pt.join(" "),
          pulseCells: this.pulse.island === qt ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (jt = this.cast) || void 0 === jt ? void 0 : jt.island) === qt ? this.cast.cell : null,
          castToken: null !== (bt = null === (dt = this.cast) || void 0 === dt ? void 0 : dt.token) && void 0 !== bt ? bt : 0
        }
      }
      buildSnapshot() {
        var tt, jt, bt;
        const dt = this.message;
        if (null === dt || 0 === dt.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const qt = this.findChart(dt, this.hereIsland),
          Kt = null !== (tt = null !== (jt = null !== (bt = this.findChart(dt, this.open ? this.picked : null)) && void 0 !== bt ? bt : qt) && void 0 !== jt ? jt : this.findChart(dt, this.lastIsland)) && void 0 !== tt ? tt : dt.tideCharts[0],
          Wt = null === qt ? null : this.describe(qt);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: Wt,
          card: Kt === qt ? Wt : this.describe(Kt),
          turnsText: ed(this.translate, dt.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(dt.tideChartBookCount)
          }),
          tabs: dt.tideCharts.map((tt => ({
            island: tt.tideChartIsland,
            name: this.translate(tt.tideChartIslandNameKey),
            selected: tt.tideChartIsland === Kt.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const Gd = "skyblockRegularsView",
      xd = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      hd = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function Zd(tt, jt) {
      return "given" === tt ? jt.given : "owed" === tt ? jt.owed : jt.goal
    }
    class Pd extends Qt {
      constructor(tt, jt, bt, dt) {
        super(tt, bt, dt), this.translate = jt, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = tt => tt, this.openIsland = tt => {
          this.selected = tt, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = tt => {
          this.selected = tt, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      RJ(tt) {
        this.message = tt, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const tt = this.openedFromReachLog;
        return this.openedFromReachLog = !1, tt
      }
      setTranslator(tt, jt, bt) {
        this.translate = tt, void 0 !== bt && (this.itemName = bt), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(tt, jt, bt) {
        return {
          text: this.translate(Zd(tt, jt), bt),
          given: "given" === tt
        }
      }
      describeRegular(tt, jt) {
        const bt = this.translate,
          dt = null !== tt.regularKg,
          qt = tt.regularMeetings,
          Kt = dt ? 0 === qt ? bt("skyblockGame:regularsNotMet") : 1 === qt ? bt("skyblockGame:regularsMeetingsOne") : bt("skyblockGame:regularsMeetings", {
            count: qt
          }) : "";
        return {
          id: tt.regularId,
          name: bt(tt.regularNameKey),
          line: bt(tt.regularLineKey),
          itemName: tt.regularFishItem,
          fishName: this.itemName(tt.regularFishItem),
          tagged: dt,
          size: null === tt.regularKg ? bt("skyblockGame:regularsNotTagged") : bt("skyblockGame:regularsSize", {
            kg: tt.regularKg.toFixed(1)
          }),
          meetings: Kt,
          chance: bt("skyblockGame:regularsChance", {
            count: tt.regularOneInCasts
          }),
          resting: tt.regularRestingToday,
          gifts: [{
            text: bt("skyblockGame:regularsGiftFlare"),
            given: qt >= 3
          }, this.describeGift(tt.regularTintGift, xd, {
            tint: bt(tt.regularTintNameKey)
          })],
          history: [...tt.regularHistory].reverse().map((tt => {
            const dt = tt.regularMeetingKg.toFixed(1),
              qt = jt - tt.regularMeetingDay;
            return qt <= 0 ? bt("skyblockGame:regularsToday", {
              kg: dt
            }) : bt("skyblockGame:regularsDaysAgo", {
              days: qt,
              kg: dt
            })
          }))
        }
      }
      describeIsland(tt, jt) {
        return {
          id: tt.regularsIslandId,
          name: this.translate(tt.regularsIslandNameKey),
          charm: this.describeGift(tt.regularsCharmGift, hd, {
            charm: this.translate(tt.regularsCharmNameKey)
          }),
          regulars: tt.regularsList.map((tt => this.describeRegular(tt, jt)))
        }
      }
      buildSnapshot() {
        var tt, jt, bt, dt;
        const qt = this.message;
        if (null === qt) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const Kt = qt.regularsIslands.map((tt => this.describeIsland(tt, qt.regularsToday))),
          Wt = null !== (tt = null !== (jt = null === (bt = Kt.find((tt => tt.id === this.selected))) || void 0 === bt ? void 0 : bt.id) && void 0 !== jt ? jt : null === (dt = Kt[0]) || void 0 === dt ? void 0 : dt.id) && void 0 !== tt ? tt : "";
        return {
          enabled: !0,
          open: this.open,
          selected: Wt,
          islands: Kt
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const ud = "skyblockHiddenWatersView";
    class gd {
      constructor(tt) {
        this.kC = tt, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      RJ(tt) {
        this.snapshot = function(tt) {
          const [jt, bt] = tt.hiddenWatersMapSize, dt = (tt, dt) => ({
            left: 1 - tt / jt,
            top: dt / bt
          }), qt = new Map;
          for (const [Wt, Dt] of tt.hiddenWatersGlimpses) {
            var Kt;
            const tt = null !== (Kt = qt.get(Wt)) && void 0 !== Kt ? Kt : [];
            tt.push(Dt), qt.set(Wt, tt)
          }
          return {
            found: tt.hiddenWatersFound,
            total: tt.hiddenWatersTotal,
            aspect: bt / jt,
            pins: tt.hiddenWatersPins.map((tt => {
              let [jt, bt] = tt;
              return dt(jt, bt)
            })),
            islands: tt.hiddenWatersIslands.map((tt => {
              let [qt, Kt, Wt, Dt] = tt;
              const {
                left: Qt,
                top: Ct
              } = dt(Wt + 1, Kt);
              return {
                left: Qt,
                top: Ct,
                width: (Wt + 1 - qt) / jt,
                height: (Dt + 1 - Kt) / bt
              }
            })),
            glimpses: qt
          }
        }(tt), this.kC(this.snapshot)
      }
    }
    const Xd = "skyblockDialogueView";
    class Ed extends Qt {
      constructor(tt, jt, bt, dt, qt) {
        let Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(tt, bt, dt), this.translate = jt, this.requestDialogue = qt, this.now = Kt, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.requestAvailableAt = 0, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.request(), this.show()
        }, this.showQuest = tt => {
          this.selection = {
            kind: "quest",
            questId: tt
          }, this.request(), this.show()
        }, this.selectCharacter = tt => {
          this.selection = {
            kind: "character",
            npcId: tt
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      RJ(tt) {
        this.received = !0, this.scripts = tt.questDialogueScripts, this.speakers = new Map(tt.questDialogueSpeakers.map((tt => [tt.dialogueSpeakerId, tt]))), this.emit()
      }
      setTranslator(tt) {
        this.translate = tt, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      request() {
        const tt = this.now();
        tt >= this.requestAvailableAt && (this.requestAvailableAt = tt + 3e3, this.requestDialogue())
      }
      buildSnapshot() {
        var tt;
        const jt = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...jt,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const bt = this.selection;
        if ("quest" === bt.kind) {
          const tt = this.scripts.find((tt => tt.dialogueQuestId === bt.questId));
          return {
            ...jt,
            characters: [],
            questFocus: bt.questId,
            conversations: tt ? [this.conversation(tt)] : []
          }
        }
        const dt = [];
        for (let Kt = this.scripts.length - 1; Kt >= 0; Kt--) {
          const tt = this.scripts[Kt].dialogueLines;
          for (let jt = tt.length - 1; jt >= 0; jt--) dt.includes(tt[jt].dialogueSpeakerId) || dt.push(tt[jt].dialogueSpeakerId)
        }
        const qt = null !== bt.npcId && dt.includes(bt.npcId) ? bt.npcId : null !== (tt = dt[0]) && void 0 !== tt ? tt : null;
        return {
          ...jt,
          characters: dt.map((tt => {
            var jt, bt;
            return {
              id: tt,
              styling: null !== (jt = null === (bt = this.speakers.get(tt)) || void 0 === bt ? void 0 : bt.dialogueSpeakerStyling) && void 0 !== jt ? jt : tt,
              selected: tt === qt
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((tt => tt.dialogueLines.some((tt => tt.dialogueSpeakerId === qt)))).map((tt => this.conversation(tt))).reverse()
        }
      }
      conversation(tt) {
        let jt = null;
        return {
          questId: tt.dialogueQuestId,
          questName: this.translate(tt.dialogueQuestNameKey),
          completed: tt.dialogueQuestCompleted,
          lines: tt.dialogueLines.map(((tt, bt) => {
            var dt;
            const qt = tt.dialogueSpeakerId === jt || null === (dt = this.speakers.get(tt.dialogueSpeakerId)) || void 0 === dt ? void 0 : dt.dialogueSpeakerStyling;
            return jt = tt.dialogueSpeakerId, {
              key: bt,
              display: {
                line: {
                  translationKey: tt.dialogueLineKey,
                  params: this.params(tt.dialogueLineParams)
                },
                speakerName: qt,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(tt) {
        if (void 0 !== tt) return Object.fromEntries(Object.entries(tt).map((tt => {
          let [jt, bt] = tt;
          return [jt, "string" === typeof bt ? bt : this.translate(bt.translationKey)]
        })))
      }
    }
    var Fd = bt(628),
      yd = bt(1295),
      Ld = bt(75);
    const kd = "skyblockAutographsView";

    function fd(tt) {
      const jt = Fd.k[tt];
      return {
        label: jt.chatTag.map((tt => tt.str)).join(""),
        icon: jt.icon,
        colour: jt.mainRGB
      }
    }
    class wd extends Qt {
      constructor(tt) {
        let jt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = jt, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      RJ(tt) {
        this.signatures = tt.autographSignatures, tt.autographOpen ? this.show() : this.emit()
      }
      setTranslator(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = jt, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var tt;
        const jt = null !== (tt = this.signatures) && void 0 !== tt ? tt : [],
          bt = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          dt = [...jt].sort(((tt, jt) => Number(null !== jt.autographRank) - Number(null !== tt.autographRank) || jt.autographSignedAtMs - tt.autographSignedAtMs)).map((tt => ({
            key: `${tt.autographSignedAtMs}|${tt.autographSignerName}`,
            name: (0, yd.d)(tt.autographSignerName, !Ld.featureFlags.canSeeRealPlayerNames),
            rank: null === tt.autographRank ? null : fd(tt.autographRank),
            signedOn: bt.format(tt.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: dt,
          total: dt.length,
          rankTotal: dt.filter((tt => null !== tt.rank)).length
        }
      }
    }
    const Ad = "skyblockHudView",
      tq = () => {},
      jq = {
        getItem: () => null,
        setItem: tq,
        removeItem: tq
      };
    class bq {
      constructor(tt) {
        let {
          translate: jt,
          translateWithIcons: bt,
          setMenuOpen: dt = tq,
          dismissMenu: qt = () => {
            dt(!1)
          },
          publishSkills: Kt = tq,
          publishQuests: Wt = tq,
          publishQuestNotification: Dt = tq,
          publishDungeons: Qt = tq,
          publishCollections: Ct = tq,
          publishMap: Vt = tq,
          publishHud: pt = tq,
          publishPortalTransit: It = tq,
          publishDailyReward: Tt = tq,
          publishMailbox: nt = tq,
          publishQuestGraph: ot = tq,
          publishForge: rt = tq,
          publishSmuggler: it = tq,
          publishKeepersChair: Rt = tq,
          publishReachLog: zt = tq,
          publishLampLight: Bt = tq,
          publishMagmaward: Yt = tq,
          publishGlowtide: Nt = tq,
          publishGlowMeter: vt = tq,
          publishHushWait: Ot = tq,
          publishPassage: St = tq,
          publishTideCharts: Mt = tq,
          publishRegulars: Ht = tq,
          publishHiddenWaters: ct = tq,
          publishDialogue: st = tq,
          publishAutographs: mt = tq,
          isLoadingScreenUp: et = () => !1,
          onDailyRewardCoinLanded: Ut = tq,
          onDailyRewardStarted: Gt = tq,
          onDailyRewardFinished: xt = tq,
          onDailyRewardItemLanded: ht = tq,
          onMailboxStarted: Zt = tq,
          journeyStorage: Pt = jq,
          requestTracking: ut = tq,
          requestTravel: gt = tq,
          requestDungeonEnter: Xt = tq,
          requestQuestJump: Et = tq,
          requestQuestArrive: Ft = tq,
          requestForge: yt = tq,
          requestSmuggle: Lt = tq,
          requestKeepersChairAim: kt = tq,
          requestReachLogOpen: ft = tq,
          requestLampLight: wt = tq,
          requestDialogue: At = tq
        } = tt;
        this.navigation = void 0, this.map = void 0, this.compass = new lt, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.commandPacer = new Dd.d, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = tt => tt, this.close = () => {
          for (const tt of this.panels) tt.close()
        }, this.setMenuOpen = dt, this.publishHud = pt, this.portalTransit = new Rb(It, Pt), this.magmaward = new zd(Yt), this.glowtide = new Bd(Nt), this.glowMeter = new Nd(vt), this.hushWait = new Od(Ot), this.dailyReward = new Bb(Tt, (() => et() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (tt => {
          this.quests.setNotificationsHeld(tt)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), Ut, Gt, xt, ht);
        const tj = tt => {
          this.panels.some((tt => tt.isOpen())) || (tt ? qt() : this.setMenuOpen(!1))
        };
        this.skills = new Pj(Kt, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), jt, void 0, void 0, tj), this.quests = new Fj(Wt, ut, jt, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, tj, Dt), this.dungeons = new kj(Qt, jt, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, tj, Xt), this.collections = new ob(Ct, jt, (() => {
          this.beforePanelOpen(this.collections)
        }), tj), this.map = new Jt(Vt, gt, jt, (() => {
          this.beforePanelOpen(this.map)
        }), tj), this.questGraph = new sb(ot, jt, (() => {
          this.beforePanelOpen(this.questGraph)
        }), tj, Et, Ft, Pt), this.forge = new wb(rt, jt, (() => {
          this.beforePanelOpen(this.forge)
        }), tj, yt), this.smuggler = new jd(it, jt, (() => {
          this.beforePanelOpen(this.smuggler)
        }), tj, Lt), this.lampLight = new rd(Bt, jt, wt, this.commandPacer), this.keepersChair = new Cd(Rt, jt, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (tt => {
          this.lampLight.onChairClosed(), tj(tt)
        }), kt, Date.now, this.commandPacer), this.reachLog = new nd(zt, jt, (() => {
          this.beforePanelOpen(this.reachLog)
        }), tj, ft, this.commandPacer), this.passage = new Wd(St, jt, (() => {
          this.beforePanelOpen(this.passage)
        }), tj), this.tideCharts = new Ud(Mt, jt, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), tj), this.regulars = new Pd(Ht, jt, (() => {
          this.beforePanelOpen(this.regulars)
        }), (tt => {
          this.regulars.takeReturnToReachLog() && !tt && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), tj(tt)
        })), this.hiddenWaters = new gd(ct), this.dialogue = new Ed(st, jt, (() => {
          this.beforePanelOpen(this.dialogue)
        }), tj, At), this.autographs = new wd(mt, (() => {
          this.beforePanelOpen(this.autographs)
        }), tj), this.mailbox = new Ob(nt, (() => et() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), Zt), this.quests.translateWithIcons = null !== bt && void 0 !== bt ? bt : null, this.skills.onLevelUp = tt => {
          this.quests.notify(tt)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new hj(this.map, this.quests, this.compass, jt)
      }
      getHudSnapshot() {
        const tt = this.hudSnapshot,
          jt = this.dailyReward.getHeldCoins();
        return null === tt || jt <= 0 || !("hudPurseCoins" in tt) ? tt : {
          ...tt,
          hudPurseCoins: Math.max(0, tt.hudPurseCoins - jt)
        }
      }
      receiveHud(tt) {
        this.hudSnapshot = tt, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(tt) {
        this.setMenuOpen(!0);
        const jt = tt === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = tt;
        for (const bt of this.panels) bt === tt || jt && bt === this.reachLog || bt.close();
        this.openingPanel = null
      }
      setTranslator(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jt => this.resolveItemName(jt, tt);
        this.quests.translateWithIcons = null !== bt && void 0 !== bt ? bt : null, this.navigation.setTranslator(tt, jt), this.lampLight.setTranslator(tt, jt), this.mailbox.setItemName(dt);
        for (const qt of this.panels) qt.setTranslator(tt, jt, dt)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose(), this.commandPacer.dispose();
        for (const tt of this.panels) tt.dispose()
      }
    }
    var dq = bt(1116),
      qq = bt.n(dq),
      Kq = bt(16),
      Wq = bt(38134),
      Dq = bt(4656),
      aq = bt(2051),
      Qq = bt(2037),
      Cq = bt(35485),
      Jq = bt(1204),
      Vq = bt(1539),
      pq = bt(1317);

    function Iq(tt) {
      let {
        controller: jt,
        minimap: bt,
        children: dt
      } = tt;
      const qt = (0, Vq.j)(Ad, jt.getHudSnapshot()),
        [Kt, Wt] = (0, Yt.useState)(jt.skills.getSnapshot().overallLevel);
      (0, Vq.g)(Zj, (tt => {
        Wt(tt.overallLevel)
      }));
      const Dt = (0, Yt.useRef)(null);
      (0, Vq.g)(lb, (tt => {
        ! function(tt, jt) {
          if (null === tt || "function" !== typeof tt.animate) return;
          const bt = jt ? 1.35 : 1.15;
          tt.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${bt})`
          }, {
            transform: "scale(1)"
          }], {
            duration: jt ? 320 : 160,
            easing: "ease-out"
          }), tt.classList.toggle("Receiving", !jt), jt && (tt.classList.remove("Shine"), tt.offsetWidth, tt.classList.add("Shine"))
        }(Dt.current, tt)
      }));
      const {
        t: Qt
      } = (0, Jq.J)(), {
        isTouchScreen: Ct
      } = (0, Kq.m)(["isTouchScreen"]), [Jt, pt] = (0, Yt.useState)(null);
      return (0, Dq.m)(Jt, ".SkyblockRightHud"), null !== qt || bt ? (0, pq.jsx)(Wq.f, {
        placement: "topRight",
        children: (0, pq.jsxs)("div", {
          className: qq()("SkyblockRightHud", {
            TouchScreen: Ct
          }),
          children: [bt, null !== qt && (0, pq.jsxs)("div", {
            ref: pt,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in qt ? (0, pq.jsx)("div", {
              className: "SkyblockHudHelp",
              children: qt.hudHelpText
            }) : (0, pq.jsxs)(pq.Fragment, {
              children: [(0, pq.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, pq.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, pq.jsx)("strong", {
                    style: {
                      color: Vt.M.cyanUiText
                    },
                    children: Qt(qt.hudZoneNameKey)
                  }), null !== Kt && (0, pq.jsx)("span", {
                    style: {
                      color: Vt.M.goldUiText
                    },
                    children: Qt("skyblockGame:level", {
                      level: (0, Cq.g)(Kt)
                    })
                  })]
                }), (0, pq.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: Dt,
                  children: [(0, pq.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, pq.jsx)(aq.d, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, Cq.g)(qt.hudPurseCoins)]
                })]
              }), qt.hudClockText.length > 0 && (0, pq.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, pq.jsx)(Qq.b, {
                  text: qt.hudClockText
                })
              })]
            }), dt, "hudZoneNameKey" in qt && (0, pq.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var Tq = bt(40050);

    function nq(tt) {
      let {
        controller: jt
      } = tt;
      const {
        t: bt
      } = (0, Jq.J)();
      return (0, pq.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: jt.display.mountPlayer,
        title: bt("skyblockGame:mapYouAreHere"),
        children: (0, pq.jsx)(Tq.c, {
          icon: "player"
        })
      })
    }
    const oq = bt(40053),
      rq = Object.fromEntries(oq.keys().map((tt => [tt.replace(/^\.\/(.*)\.png$/, "$1"), oq(tt)])));

    function iq(tt, jt) {
      var bt;
      return null !== (bt = rq[tt]) && void 0 !== bt ? bt : rq[jt]
    }

    function Rq(tt) {
      let {
        imageKey: jt,
        fallbackImageKey: bt,
        geometryKey: dt,
        alt: qt,
        className: Kt
      } = tt;
      const [Wt, Dt] = (0, Yt.useState)((() => function(tt, jt) {
        return [{
          id: 0,
          imageKey: tt,
          geometryKey: jt,
          phase: "shown"
        }]
      }(jt, dt))), Qt = function(tt, jt, bt) {
        const dt = tt[tt.length - 1];
        if (dt.imageKey === jt && dt.geometryKey === bt) return tt;
        const qt = {
          id: dt.id + 1,
          imageKey: jt,
          geometryKey: bt,
          phase: "entering"
        };
        return dt.geometryKey === bt ? [{
          ...dt,
          phase: "leaving"
        }, qt] : [qt]
      }(Wt, jt, dt);
      return Qt !== Wt && Dt(Qt), (0, pq.jsx)(pq.Fragment, {
        children: Qt.map((tt => (0, pq.jsx)("img", {
          className: qq()("SkyblockMapTerrainImage", Kt, {
            Entering: "entering" === tt.phase,
            Leaving: "leaving" === tt.phase
          }),
          src: iq(tt.imageKey, bt),
          alt: "leaving" === tt.phase ? "" : qt,
          onAnimationEnd: () => {
            Dt((jt => function(tt, jt) {
              return tt.flatMap((tt => tt.id !== jt ? [tt] : "leaving" === tt.phase ? [] : [{
                ...tt,
                phase: "shown"
              }]))
            }(jt, tt.id)))
          }
        }, tt.id)))
      })
    }
    var zq = bt(5285),
      lq = bt(1545);

    function Bq(tt) {
      if ("Tab" !== tt.key) return;
      const jt = Array.from(tt.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        bt = jt.indexOf(document.activeElement);
      var dt;
      if (tt.shiftKey && bt <= 0) tt.preventDefault(), null === (dt = jt.at(-1)) || void 0 === dt || dt.focus();
      else if (!tt.shiftKey && (-1 === bt || bt === jt.length - 1)) {
        var qt;
        tt.preventDefault(), null === (qt = jt[0]) || void 0 === qt || qt.focus()
      }
    }

    function Yq() {
      const tt = (0, Yt.useRef)(null);
      return (0, Yt.useCallback)((jt => {
        var bt;
        jt ? (tt.current = document.activeElement, jt.focus()) : null === (bt = tt.current) || void 0 === bt || bt.focus()
      }), [])
    }

    function Nq(tt) {
      let {
        percent: jt,
        label: bt,
        levelUpToken: dt,
        colour: qt
      } = tt;
      return (0, pq.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": bt,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": jt,
        "aria-valuetext": bt,
        children: [(0, pq.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${jt/100})`
          }
        }), null !== dt && void 0 !== dt && (0, pq.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": qt
          }
        }, dt)]
      })
    }

    function vq(tt) {
      let {
        mount: jt
      } = tt;
      return (0, pq.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: jt,
        hidden: !0,
        children: (0, pq.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, pq.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, pq.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function Oq(tt, jt, bt, dt) {
      (0, Yt.useLayoutEffect)((() => {
        const qt = tt.current;
        if (!bt || null === jt || void 0 === jt || !jt.local || !qt) return;
        const Kt = Array.from(qt.querySelectorAll(".SkyblockMapNode")),
          Wt = [...jt.points, ...jt.portals],
          Dt = () => {
            const tt = qt.clientWidth,
              bt = qt.clientHeight,
              Dt = Kt.map(((qt, Kt) => {
                const Dt = Wt[Kt];
                return {
                  id: Dt.id,
                  portal: Kt >= jt.points.length,
                  x: Dt.position[0] * tt / 100,
                  y: Dt.position[1] * bt / 100,
                  width: qt.offsetWidth / dt,
                  height: qt.offsetHeight / dt
                }
              })),
              Qt = new Map(Wt.map(((tt, jt) => [tt.id, Kt[jt]])));
            for (const jt of function(tt, jt, bt) {
                const dt = [],
                  qt = [...tt].sort(((tt, jt) => Number(jt.portal) - Number(tt.portal) || tt.id.localeCompare(jt.id)));
                for (const Kt of qt) {
                  const tt = tt => Math.max(Kt.width / 2, Math.min(jt - Kt.width / 2, tt)),
                    qt = tt => Math.max(Kt.height / 2, Math.min(bt - Kt.height / 2, tt)),
                    Wt = [tt(Kt.x)],
                    Dt = [qt(Kt.y)];
                  for (const jt of dt) Wt.push(tt(jt.x - (jt.width + Kt.width) / 2 - 4), tt(jt.x + (jt.width + Kt.width) / 2 + 4)), Dt.push(qt(jt.y - (jt.height + Kt.height) / 2 - 4), qt(jt.y + (jt.height + Kt.height) / 2 + 4));
                  let Qt = {
                      ...Kt,
                      x: Wt[0],
                      y: Dt[0]
                    },
                    Ct = 1 / 0,
                    Jt = 1 / 0;
                  for (const jt of new Set(Wt))
                    for (const tt of new Set(Dt)) {
                      let bt = 0;
                      for (const Wt of dt) bt += Math.max(0, (Kt.width + Wt.width) / 2 + 4 - Math.abs(jt - Wt.x)) * Math.max(0, (Kt.height + Wt.height) / 2 + 4 - Math.abs(tt - Wt.y));
                      const qt = (jt - Kt.x) ** 2 + (tt - Kt.y) ** 2;
                      (bt < Ct || bt === Ct && qt < Jt) && (Qt = {
                        ...Kt,
                        x: jt,
                        y: tt
                      }, Ct = bt, Jt = qt)
                    }
                  dt.push(Qt)
                }
                return dt
              }(Dt, tt, bt)) {
              const tt = Qt.get(jt.id);
              tt.style.left = `${jt.x}px`, tt.style.top = `${jt.y}px`
            }
          };
        Dt();
        const Qt = new ResizeObserver(Dt);
        Qt.observe(qt);
        for (const tt of Kt) Qt.observe(tt);
        return () => {
          Qt.disconnect()
        }
      }), [tt, jt, bt, dt])
    }
    var Sq = bt(40129),
      Mq = bt(40141);

    function Hq(tt) {
      var jt, bt, dt, qt;
      let {
        controller: Kt,
        navigation: Wt
      } = tt;
      const Dt = (0, Vq.j)(Ct, Kt.getSnapshot()),
        {
          t: Qt
        } = (0, Jq.J)(),
        Jt = Yq(),
        Vt = Dt.presentation,
        pt = (0, Yt.useRef)(null),
        It = (0, Yt.useRef)(null),
        Tt = Boolean(Dt.open && (null === Vt || void 0 === Vt ? void 0 : Vt.local) && Vt.background),
        nt = (0, Sq.e)(pt, Tt, `${Dt.open}|${Dt.tab}|${null===Vt||void 0===Vt||null===(jt=Vt.background)||void 0===jt?void 0:jt.geometryKey}`, null !== (bt = null === Vt || void 0 === Vt || null === (dt = Vt.background) || void 0 === dt ? void 0 : dt.ratio) && void 0 !== bt ? bt : 2);
      if (Oq(It, Vt, Dt.open, nt.view.zoom), !Vt || !Dt.open) return null;
      const ot = Vt.local ? Vt.background : null,
        rt = {
          "--map-ratio": String(null !== (qt = null === ot || void 0 === ot ? void 0 : ot.ratio) && void 0 !== qt ? qt : 2),
          backgroundColor: null === ot || void 0 === ot ? void 0 : ot.colour
        },
        it = {
          "--map-zoom": String(nt.view.zoom),
          transform: `translate(${100*nt.view.x}%, ${100*nt.view.y}%) scale(${nt.view.zoom})`
        };
      return (0, pq.jsx)(zq.b, {
        show: Dt.open,
        close: Kt.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, pq.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: Jt,
          onKeyDown: Bq,
          children: [(0, pq.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, pq.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, pq.jsx)("h2", {
                id: "skyblockMapTitle",
                children: Qt("skyblockGame:map")
              }), Vt.minimap && (0, pq.jsx)("p", {
                children: Vt.minimap.caption
              })]
            }), (0, pq.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((tt => (0, pq.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": tt === Dt.tab ? "true" : void 0,
                className: qq()({
                  Selected: tt === Dt.tab
                }),
                "aria-pressed": tt === Dt.tab,
                onClick: () => {
                  Kt.selectTab(tt)
                },
                children: Qt("local" === tt ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, tt)))
            }), (0, pq.jsx)(lq.n, {
              padIgnore: !0,
              onClick: Kt.dismiss
            })]
          }), (0, pq.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, pq.jsxs)("div", {
              ref: pt,
              className: qq()("SkyblockMapCanvas", {
                Local: Vt.local,
                Overview: !Vt.local,
                Zoomed: nt.view.zoom > 1
              }),
              style: rt,
              children: [(0, pq.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: Tt ? it : void 0,
                children: (0, pq.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: It,
                  children: [ot && (0, pq.jsx)(Rq, {
                    className: "SkyblockMapTerrain",
                    imageKey: ot.imageKey,
                    fallbackImageKey: ot.fallbackImageKey,
                    geometryKey: ot.geometryKey,
                    alt: ot.label
                  }), Vt.local && (0, pq.jsx)(vq, {
                    mount: Wt.display.mountMapSearchArea
                  }), !Vt.local && (0, pq.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: Vt.connections.map((tt => (0, pq.jsx)("line", {
                      className: qq()({
                        Explored: tt.explored
                      }),
                      x1: tt.start[0],
                      y1: tt.start[1],
                      x2: tt.end[0],
                      y2: tt.end[1]
                    }, tt.id)))
                  }), Vt.points.map((tt => {
                    const jt = !Vt.local && tt.thumbnail ? rq[tt.thumbnail] : void 0;
                    return (0, pq.jsxs)("div", {
                      className: qq()("SkyblockMapNode", {
                        Current: tt.current
                      }),
                      style: {
                        left: `${tt.position[0]}%`,
                        top: `${tt.position[1]}%`
                      },
                      children: [(0, pq.jsxs)(lq.f, {
                        className: qq()("SkyblockMapPin", {
                          Unknown: !tt.visited,
                          Current: tt.current
                        }),
                        disabled: Dt.pending,
                        onClick: () => {
                          Kt.travel(tt.travelKind, tt.travelId)
                        },
                        children: [jt && (0, pq.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: jt,
                          alt: ""
                        }), !jt && (0, pq.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, pq.jsx)(Tq.c, {
                            icon: tt.icon
                          })
                        }), (0, pq.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: tt.name
                        })]
                      }), tt.current && (0, pq.jsx)("span", {
                        className: qq()("SkyblockMapHereBadge", {
                          Above: tt.position[1] > 50
                        }),
                        children: Qt("skyblockGame:mapYouAreHere")
                      })]
                    }, tt.id)
                  })), Vt.portals.map((tt => (0, pq.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${tt.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${tt.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, pq.jsxs)(lq.f, {
                      className: "SkyblockMapPin",
                      disabled: Dt.pending,
                      onClick: () => {
                        Kt.travel(tt.travelKind, tt.travelId)
                      },
                      children: [(0, pq.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: tt.colour
                        },
                        "aria-hidden": "true",
                        children: (0, pq.jsx)(Tq.c, {
                          icon: tt.icon
                        })
                      }), (0, pq.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: tt.name
                      })]
                    })
                  }, tt.id))), Vt.local && (0, pq.jsx)(nq, {
                    controller: Wt
                  })]
                })
              }), Tt && (0, pq.jsx)(Mq.e, {
                zoom: nt,
                zoomInLabel: Qt("skyblockGame:mapZoomIn"),
                zoomOutLabel: Qt("skyblockGame:mapZoomOut")
              }), (0, pq.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: Dt.feedback
              })]
            })
          }), (0, pq.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [Vt.progress && (0, pq.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, pq.jsx)("span", {
                children: Vt.progress
              }), (0, pq.jsx)(Nq, {
                percent: Vt.percent,
                label: Vt.progress
              })]
            }), Vt.noLandmarks && (0, pq.jsx)("span", {
              children: Qt("skyblockGame:mapNoLandmarks")
            }), Vt.canTravel && (0, pq.jsx)("span", {
              className: "SkyblockMapHint",
              children: Qt("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function cq(tt) {
      let {
        view: jt,
        controller: bt,
        navigation: dt
      } = tt;
      const {
        t: qt
      } = (0, Jq.J)(), {
        isTouchScreen: Kt
      } = (0, Kq.m)(["isTouchScreen"]);
      return (0, pq.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": qt("skyblockGame:mapLocal"),
        children: [Kt && (0, pq.jsx)(lq.f, {
          className: "SkyblockMinimapOpen",
          onClick: bt.showLocal,
          children: qt("skyblockGame:map")
        }), (0, pq.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: jt.colour
          },
          children: [(0, pq.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: dt.display.mountTerrain,
            style: {
              width: jt.width,
              height: jt.height
            },
            children: [(0, pq.jsx)(Rq, {
              imageKey: jt.imageKey,
              fallbackImageKey: jt.fallbackImageKey,
              geometryKey: jt.geometryKey,
              alt: jt.label
            }), (0, pq.jsx)(vq, {
              mount: dt.display.mountMinimapSearchArea
            }), jt.markers.map((tt => (0, pq.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${tt.position[0]}%`,
                top: `${tt.position[1]}%`,
                color: tt.colour
              },
              title: tt.name,
              children: (0, pq.jsx)(Tq.c, {
                icon: tt.icon
              })
            }, tt.id)))]
          }), (0, pq.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: qt("skyblockGame:mapYouAreHere"),
            children: (0, pq.jsx)(Tq.c, {
              icon: "player"
            })
          })]
        }), (0, pq.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: jt.caption
        })]
      })
    }

    function sq(tt) {
      let {
        controller: jt
      } = tt;
      return (0, pq.jsxs)("div", {
        className: "SkyblockCompass",
        ref: jt.display.mountCompass,
        children: [(0, pq.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, pq.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, pq.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function mq(tt) {
      let {
        controller: jt,
        surface: bt
      } = tt;
      const {
        t: dt
      } = (0, Jq.J)(), qt = (0, Vq.j)(Zj, jt.getSnapshot()), Kt = Yq();
      return qt.enabled ? (0, pq.jsxs)(pq.Fragment, {
        children: ["hud" === bt && (0, pq.jsx)(Wq.f, {
          placement: "statBars",
          children: qt.hud && (0, pq.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": qt.hud.colour
            },
            children: [(0, pq.jsx)(Nq, {
              percent: qt.hud.skill.percent,
              label: qt.hud.skill.xp,
              levelUpToken: qt.hud.levelUpToken,
              colour: qt.hud.colour
            }), (0, pq.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, pq.jsxs)("span", {
                children: [qt.hud.skill.label, " \xb7 ", qt.hud.skill.level]
              }), (0, pq.jsx)("span", {
                children: qt.hud.gain
              })]
            })]
          })
        }), "hud" === bt && (0, pq.jsx)(Wq.f, {
          children: qt.hud && (0, pq.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, pq.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, pq.jsx)("strong", {
                children: qt.hud.skill.label
              }), (0, pq.jsx)("span", {
                children: qt.hud.gain
              })]
            }), (0, pq.jsx)(Nq, {
              percent: qt.hud.skill.percent,
              label: qt.hud.skill.xp,
              levelUpToken: qt.hud.levelUpToken,
              colour: qt.hud.colour
            }), (0, pq.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, pq.jsx)("span", {
                children: qt.hud.skill.level
              }), (0, pq.jsx)("span", {
                children: qt.hud.skill.xp
              })]
            })]
          })
        }), "menu" === bt && (0, pq.jsx)(zq.b, {
          show: qt.open,
          close: jt.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, pq.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: Kt,
            onKeyDown: Bq,
            children: [(0, pq.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, pq.jsxs)("div", {
                children: [(0, pq.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: dt("skyblockGame:skills")
                }), (0, pq.jsx)("p", {
                  children: dt("skyblockGame:skillsIntro")
                })]
              }), (0, pq.jsx)(lq.n, {
                padIgnore: !0,
                onClick: jt.dismiss
              })]
            }), (0, pq.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, pq.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: qt.skills.map((tt => (0, pq.jsxs)(lq.f, {
                  className: qq()("SkyblockSkillCard", {
                    Selected: tt.selected
                  }),
                  ariaPressed: tt.selected,
                  onClick: () => {
                    jt.select(tt.id)
                  },
                  children: [(0, pq.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, pq.jsx)(aq.d, {
                      itemName: tt.icon,
                      amount: 0
                    })
                  }), (0, pq.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, pq.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, pq.jsx)("strong", {
                        children: tt.label
                      }), (0, pq.jsx)("span", {
                        children: tt.level
                      })]
                    }), (0, pq.jsx)(Nq, {
                      percent: tt.percent,
                      label: `${tt.label}: ${tt.xp}`
                    }), (0, pq.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: tt.xp
                    })]
                  })]
                }, tt.id)))
              }), qt.detail && (0, pq.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, pq.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, pq.jsx)(aq.d, {
                    itemName: qt.detail.icon,
                    amount: 0
                  })
                }), (0, pq.jsx)("h3", {
                  children: qt.detail.label
                }), (0, pq.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: qt.detail.level
                }), (0, pq.jsx)("p", {
                  children: qt.detail.description
                }), (0, pq.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, pq.jsx)("strong", {
                    children: dt("skyblockGame:currentBenefit")
                  }), (0, pq.jsx)("span", {
                    children: qt.detail.benefit
                  })]
                }), (0, pq.jsx)(Nq, {
                  percent: qt.detail.percent,
                  label: qt.detail.xp
                }), (0, pq.jsx)("p", {
                  children: qt.detail.xp
                }), (0, pq.jsx)("h4", {
                  children: dt("skyblockGame:earnXp")
                }), (0, pq.jsx)("ul", {
                  children: qt.detail.sources.map((tt => (0, pq.jsx)("li", {
                    children: tt
                  }, tt)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var eq = bt(1473),
      Uq = bt(5626),
      Gq = bt(331);

    function xq(tt) {
      let {
        item: jt
      } = tt;
      return (0, pq.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, pq.jsx)(aq.d, {
          itemName: jt,
          amount: 0
        })
      })
    }

    function hq(tt) {
      let {
        name: jt,
        percent: bt,
        progress: dt
      } = tt;
      return (0, pq.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, pq.jsx)(Nq, {
          percent: bt,
          label: `${(0,Gq.vb)(jt)}: ${dt}`
        }), (0, pq.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: dt
        })]
      })
    }

    function Zq(tt) {
      let {
        subquests: jt,
        showDescriptions: bt = !1
      } = tt;
      return (0, pq.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: jt.map((tt => {
          const jt = bt && "completed" === tt.status,
            dt = (0, pq.jsxs)("li", {
              className: qq()("SkyblockQuestStep", tt.status, {
                JustFinished: tt.justFinished,
                JustUnlocked: tt.justUnlocked
              }),
              tabIndex: jt ? 0 : void 0,
              children: [null !== tt.iconItem && (0, pq.jsx)(xq, {
                item: tt.iconItem
              }), null === tt.iconItem && (0, pq.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === tt.status ? "\u2713" : "skipped" === tt.status ? "\u2212" : "\u25cb"
              }), (0, pq.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, pq.jsx)("strong", {
                  children: (0, pq.jsx)(Uq.e, {
                    text: tt.name
                  })
                }), bt && !jt && (0, pq.jsx)("span", {
                  children: (0, pq.jsx)(Uq.e, {
                    text: tt.description
                  })
                }), null !== tt.barPercent && (0, pq.jsx)(hq, {
                  name: tt.name,
                  percent: tt.barPercent,
                  progress: tt.progress
                }), null === tt.barPercent && !jt && (0, pq.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: tt.statusLabel
                })]
              })]
            }, tt.id);
          return jt ? (0, pq.jsx)(eq.f, {
            delayShow: 200,
            tooltipInner: (0, pq.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, pq.jsx)("span", {
                children: (0, pq.jsx)(Uq.e, {
                  text: tt.description
                })
              }), (0, pq.jsx)("strong", {
                children: tt.statusLabel
              })]
            }),
            children: dt
          }, tt.id) : dt
        }))
      })
    }

    function Pq(tt) {
      let {
        quest: jt,
        select: bt
      } = tt;
      const {
        t: dt
      } = (0, Jq.J)(), qt = jt.focusStep;
      return (0, pq.jsxs)(lq.f, {
        className: qq()("SkyblockQuestCard", {
          Selected: jt.selected,
          Tracked: jt.tracked
        }),
        onClick: () => {
          bt(jt.id)
        },
        children: [(0, pq.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, pq.jsx)("strong", {
            children: (0, pq.jsx)(Uq.e, {
              text: jt.name
            })
          }), jt.tracked && (0, pq.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: dt("skyblockGame:currentQuest")
          })]
        }), qt && (0, pq.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== qt.iconItem && (0, pq.jsx)(xq, {
            item: qt.iconItem
          }), (0, pq.jsx)(hq, {
            name: qt.name,
            percent: qt.barPercent,
            progress: qt.progress
          })]
        }), (0, pq.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: jt.progress
        })]
      })
    }

    function uq(tt) {
      let {
        controller: jt,
        surface: bt
      } = tt;
      const dt = (0, Vq.j)(Xj, jt.getSnapshot()),
        {
          t: qt
        } = (0, Jq.J)(),
        Kt = Yq();
      return dt.enabled ? (0, pq.jsxs)(pq.Fragment, {
        children: ["hud" === bt && (0, pq.jsx)(pq.Fragment, {
          children: dt.tracked && (0, pq.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: gj,
            children: (0, pq.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [dt.trackedStepPulse > 0 && (0, pq.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, dt.trackedStepPulse), (0, pq.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: qt("skyblockGame:currentQuest")
              }), (0, pq.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, pq.jsx)("strong", {
                  children: (0, pq.jsx)(Uq.e, {
                    text: dt.tracked.name
                  })
                }), null !== dt.tracked.clock && (0, pq.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: dt.tracked.clock
                })]
              }), (0, pq.jsx)(Zq, {
                subquests: dt.tracked.subquests
              })]
            })
          })
        }), "menu" === bt && (0, pq.jsx)(zq.b, {
          show: dt.open,
          close: jt.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, pq.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: Kt,
            onKeyDown: Bq,
            children: [(0, pq.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, pq.jsx)("div", {
                children: (0, pq.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: qt("skyblockGame:quests")
                })
              }), (0, pq.jsx)(lq.n, {
                padIgnore: !0,
                onClick: jt.dismiss
              })]
            }), (0, pq.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, pq.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, pq.jsx)("h3", {
                  children: qt("skyblockGame:current")
                }), 0 === dt.active.length && (0, pq.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: qt("skyblockGame:noActiveQuests")
                }), dt.active.map((tt => (0, pq.jsx)(Pq, {
                  quest: tt,
                  select: jt.select
                }, tt.id))), (0, pq.jsx)("h3", {
                  children: (0, pq.jsxs)("button", {
                    type: "button",
                    className: qq()("SkyblockQuestSectionToggle", {
                      Expanded: dt.completedExpanded
                    }),
                    "aria-expanded": dt.completedExpanded,
                    onClick: jt.toggleCompleted,
                    children: [(0, pq.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), qt("skyblockGame:completed"), (0, pq.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: dt.completed.length
                    })]
                  })
                }), dt.completedExpanded && 0 === dt.completed.length && (0, pq.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: qt("skyblockGame:noCompletedQuests")
                }), dt.completedExpanded && dt.completed.map((tt => (0, pq.jsx)(Pq, {
                  quest: tt,
                  select: jt.select
                }, tt.id)))]
              }), dt.detail && (0, pq.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [dt.detail.completed && (0, pq.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: qt("skyblockGame:completedQuest")
                }), (0, pq.jsx)("h3", {
                  children: (0, pq.jsx)(Uq.e, {
                    text: dt.detail.name
                  })
                }), (0, pq.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, pq.jsx)(Uq.e, {
                    text: dt.detail.description
                  })
                }), (0, pq.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [dt.detail.progress, null !== dt.detail.clock && (0, pq.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: dt.detail.clock
                  })]
                }), (0, pq.jsx)(Zq, {
                  subquests: dt.detail.subquests,
                  showDescriptions: !0
                }), dt.detail.tracked && (0, pq.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: dt.detail.trackLabel
                }), !dt.detail.completed && !dt.detail.tracked && (0, pq.jsx)(lq.q, {
                  onClick: jt.trackSelected,
                  disabled: !dt.detail.canTrack,
                  children: dt.detail.trackLabel
                }), dt.detail.canViewDialogue && (0, pq.jsx)(lq.f, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: jt.viewDialogue,
                  children: qt("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var gq = bt(1434),
      Xq = bt(3702);

    function Eq(tt, jt, bt, dt, qt) {
      const Kt = tt => "linear" === qt ? tt : {
          Nb: qt,
          point: tt
        },
        Wt = {};
      for (const [Dt, Qt] of dt)
        for (const [jt, bt] of Object.entries(tt(Dt, Qt, Kt))) Wt[jt] ??= {
          timeline: []
        }, Wt[jt].timeline.push(bt);
      return {
        Rb: jt,
        loop: bt,
        lb: Wt
      }
    }
    const Fq = .547,
      yq = .022,
      Lq = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      kq = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function fq(tt, jt, bt) {
      const {
        drop: dt = 0,
        shift: qt = 0,
        torso: Kt = 0,
        nod: Wt = 0,
        tilt: Dt = 0,
        legs: Qt = [0, 0],
        arms: Ct = 0,
        spread: Jt = 0
      } = jt, Vt = Fq * Math.cos(Kt) - yq * Math.sin(Kt), pt = Fq * Math.sin(Kt) + yq * Math.cos(Kt), It = bt([0, -dt, qt]);
      return {
        LowerBody: {
          timeFraction: tt,
          position: It,
          rotation: bt([0, 0, 0])
        },
        UpperBody: {
          timeFraction: tt,
          position: It,
          rotation: bt([Kt, 0, Dt])
        },
        HeadMesh: {
          timeFraction: tt,
          position: bt([0, Vt - Fq - dt, pt - yq + qt]),
          rotation: bt([Kt + Wt, 0, Dt])
        },
        LegLeftMesh: {
          timeFraction: tt,
          rotation: bt([Qt[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: tt,
          rotation: bt([Qt[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: tt,
          rotation: bt([Ct, 0, Jt])
        },
        ArmRightMesh: {
          timeFraction: tt,
          rotation: bt([Ct, 0, -Jt])
        }
      }
    }

    function wq(tt, jt, bt) {
      return Eq(fq, tt, jt, bt, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function Aq(tt) {
      return "number" === typeof tt ? [tt, tt] : tt
    }

    function tK(tt, jt, bt) {
      const {
        rise: dt = 0,
        shift: qt = 0,
        torso: Kt = 0,
        twist: Wt = 0,
        tilt: Dt = 0,
        nod: Qt = 0,
        cock: Ct = 0,
        arms: Jt = 0,
        spread: Vt = 0
      } = jt, [pt, It] = Aq(Jt), [Tt, nt] = Aq(Vt);
      return {
        TorsoNode: {
          timeFraction: tt,
          position: bt([0, dt, qt]),
          rotation: bt([Kt, Wt, Dt])
        },
        HeadMesh: {
          timeFraction: tt,
          rotation: bt([Qt, 0, Ct])
        },
        ArmLeftMesh: {
          timeFraction: tt,
          rotation: bt([pt, 0, Tt])
        },
        ArmRightMesh: {
          timeFraction: tt,
          rotation: bt([It, 0, -nt])
        }
      }
    }
    const jK = [1.0625, -1, 0];

    function bK(tt) {
      return "number" === typeof tt ? [tt, tt] : tt
    }

    function dK(tt, jt, bt) {
      const {
        drop: dt = 0,
        shift: qt = 0,
        torso: Kt = 0,
        tilt: Wt = 0,
        nod: Dt = 0,
        cock: Qt = 0,
        legs: Ct = [0, 0],
        arms: Jt = 0,
        spread: Vt = 0
      } = jt, [pt, It] = bK(Jt), [Tt, nt] = bK(Vt), ot = -Kt, rt = -Wt, [it, Rt, zt] = function(tt, jt) {
        const [bt, dt, qt] = [-jK[0], jK[1], -jK[2]], Kt = bt * Math.cos(jt) - dt * Math.sin(jt), Wt = bt * Math.sin(jt) + dt * Math.cos(jt);
        return [Kt - bt, -(Wt * Math.cos(tt) - qt * Math.sin(tt) - dt), Wt * Math.sin(tt) + qt * Math.cos(tt) - qt]
      }(ot, rt), lt = bt([0, -dt, qt]);
      return {
        TorsoNode: {
          timeFraction: tt,
          position: bt([it, Rt - dt, zt + qt]),
          rotation: bt([ot, 0, rt])
        },
        HeadMesh: {
          timeFraction: tt,
          rotation: bt([-Dt, 0, -Qt])
        },
        ArmLeftMesh: {
          timeFraction: tt,
          rotation: bt([-pt, 0, -Tt])
        },
        ArmRightMesh: {
          timeFraction: tt,
          rotation: bt([-It, 0, nt])
        },
        LegLeftMesh: {
          timeFraction: tt,
          position: lt,
          rotation: bt([-Ct[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: tt,
          position: lt,
          rotation: bt([-Ct[1], 0, 0])
        }
      }
    }
    var qK = bt(38614),
      KK = bt(39931),
      WK = bt(40148);

    function DK(tt, jt, bt) {
      var dt, qt;
      const Kt = function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return tt + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - tt) * bt
        },
        [Wt, Dt] = null !== (dt = tt.legs) && void 0 !== dt ? dt : [0, 0],
        [Qt, Ct] = null !== (qt = jt.legs) && void 0 !== qt ? qt : [0, 0];
      return {
        drop: Kt(tt.drop, jt.drop),
        shift: Kt(tt.shift, jt.shift),
        torso: Kt(tt.torso, jt.torso),
        nod: Kt(tt.nod, jt.nod),
        tilt: Kt(tt.tilt, jt.tilt),
        legs: [Kt(Wt, Qt), Kt(Dt, Ct)],
        arms: Kt(tt.arms, jt.arms),
        spread: Kt(tt.spread, jt.spread)
      }
    }
    const aK = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      QK = wq(4400, !0, [
        [0, aK],
        [.16, {
          ...aK,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, aK],
        [.44, {
          ...aK,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, DK(aK, Lq, .7)],
        [.66, DK(aK, Lq, .78)],
        [.74, DK(aK, kq, .65)],
        [.86, {
          ...aK,
          drop: .14
        }],
        [1, aK]
      ], "catmull-rom-spline"),
      CK = {
        ...aK,
        drop: .14,
        torso: .3,
        spread: .4
      },
      JK = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      VK = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      pK = {
        caveGolem: QK,
        magmaGolem: wq(3600, !0, [
          [0, CK],
          [.12, {
            ...CK,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...CK,
            tilt: -.08
          }],
          [.4, {
            ...CK,
            tilt: .06,
            drop: .11
          }],
          [.52, DK(CK, Lq, .9)],
          [.62, DK(CK, kq, .8)],
          [.7, DK(CK, kq, .45)],
          [.78, DK(CK, kq, .85)],
          [.9, {
            ...CK,
            drop: .17
          }],
          [1, CK]
        ], "catmull-rom-spline"),
        frostWraith: function(tt, jt, bt) {
          return Eq(tK, tt, jt, bt, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, JK],
          [.14, {
            ...JK,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...JK,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...JK,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...JK,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...JK,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...JK,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...JK,
            rise: .16,
            tilt: -.04
          }],
          [1, JK]
        ], "catmull-rom-spline"),
        tikiTerror: function(tt, jt, bt) {
          return Eq(dK, tt, jt, bt, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, VK],
          [.16, {
            ...VK,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, VK],
          [.44, {
            ...VK,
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
            ...VK,
            drop: .1
          }],
          [1, VK]
        ], "catmull-rom-spline")
      },
      IK = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      TK = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      nK = Object.fromEntries(Object.entries(pK).map((tt => {
        let [jt, bt] = tt;
        return [jt, (0, WK.d)((0, qK.e)(bt), jt)]
      })));

    function oK(tt) {
      const jt = function(tt) {
        var jt;
        const bt = (0, KK.d)(tt).poseRig;
        return null !== (jt = TK[tt]) && void 0 !== jt ? jt : void 0 === bt ? null : IK[bt]
      }(tt);
      return null === jt ? null : nK[jt]
    }

    function rK(tt) {
      return {
        "--difficulty-colour": tt
      }
    }
    const iK = (0, Yt.lazy)((() => (0, Xq.d)(bt.e(230).then((() => bt(53890))), (tt => tt.MobPreview))));

    function RK(tt) {
      var jt, bt, dt;
      let {
        picker: qt,
        controller: Kt
      } = tt;
      const {
        t: Wt
      } = (0, Jq.J)(), Dt = Yq(), {
        page: Qt
      } = qt;
      return (0, pq.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: Dt,
        onKeyDown: tt => {
          "ArrowLeft" === tt.key ? (tt.preventDefault(), tt.stopPropagation(), Kt.previous()) : "ArrowRight" === tt.key ? (tt.preventDefault(), tt.stopPropagation(), Kt.next()) : Bq(tt)
        },
        style: rK(Qt.colour),
        children: [(0, pq.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, pq.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: qt.dungeonName
          }), (0, pq.jsx)(lq.n, {
            padIgnore: !0,
            onClick: Kt.dismiss
          })]
        }), (0, pq.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, pq.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, pq.jsx)(lq.f, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !qt.canPrevious,
              onClick: Kt.previous,
              children: (0, pq.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, pq.jsx)(gq.d, {
                  name: "angle-up"
                })
              })
            }), (0, pq.jsxs)("div", {
              className: qq()("SkyblockBossPickerBoss", {
                Locked: !Qt.unlocked
              }),
              children: [null !== Qt.bossMobType && (0, pq.jsx)(Yt.Suspense, {
                fallback: (0, pq.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, pq.jsx)(iK, {
                  className: "SkyblockBossPickerModel",
                  mobType: Qt.bossMobType,
                  variation: Qt.bossMobVariation,
                  animation: null !== (jt = oK(Qt.bossMobType)) && void 0 !== jt ? jt : void 0
                })
              }), null === Qt.bossMobType && (0, pq.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, pq.jsx)(lq.f, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !qt.canNext,
              onClick: Kt.next,
              children: (0, pq.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, pq.jsx)(gq.d, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, pq.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, pq.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [Qt.beaten && (0, pq.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), Qt.label]
            }), (0, pq.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (bt = Qt.bossName) && void 0 !== bt ? bt : "???"
            }), (0, pq.jsxs)("span", {
              className: qq()("SkyblockBossPickerRecord", {
                Locked: null !== Qt.lockedHint
              }),
              children: [null !== Qt.lockedHintHighlight && (0, pq.jsxs)(pq.Fragment, {
                children: [Qt.lockedHintHighlight.before, (0, pq.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: rK(Qt.lockedHintHighlight.colour),
                  children: [null !== Qt.lockedHintHighlight.icon && (0, pq.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, pq.jsx)(aq.d, {
                      itemName: Qt.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), Qt.lockedHintHighlight.name]
                }), Qt.lockedHintHighlight.after]
              }), null === Qt.lockedHintHighlight && (null !== (dt = Qt.lockedHint) && void 0 !== dt ? dt : Qt.summary)]
            })]
          }), (0, pq.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: qt.pages.map((tt => (0, pq.jsx)("span", {
              className: qq()("SkyblockBossPickerDot", {
                Current: tt.current,
                Locked: !tt.unlocked
              }),
              style: rK(tt.colour)
            }, tt.difficulty)))
          }), (0, pq.jsx)(lq.u, {
            className: "SkyblockBossPickerFight",
            disabled: !Qt.unlocked,
            onClick: Kt.enter,
            children: Wt("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function zK(tt) {
      let {
        dungeon: jt,
        select: bt
      } = tt;
      return (0, pq.jsxs)(lq.f, {
        className: qq()("SkyblockDungeonCard", {
          Selected: jt.selected
        }),
        onClick: () => {
          bt(jt.id)
        },
        children: [(0, pq.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, pq.jsx)("strong", {
            children: jt.name
          }), (0, pq.jsx)("span", {
            children: jt.beatenSummary
          })]
        }), (0, pq.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: jt.difficulties.map((tt => (0, pq.jsxs)("span", {
            className: qq()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: tt.beaten
            }),
            style: rK(tt.colour),
            title: tt.summary,
            children: [tt.beaten && (0, pq.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), tt.label]
          }, tt.difficulty)))
        })]
      })
    }

    function lK(tt) {
      let {
        controller: jt
      } = tt;
      const bt = (0, Vq.j)(Lj, jt.getSnapshot()),
        {
          t: dt
        } = (0, Jq.J)(),
        qt = Yq();
      return bt.enabled ? (0, pq.jsxs)(zq.b, {
        show: bt.open,
        close: jt.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [bt.picker && (0, pq.jsx)(RK, {
          picker: bt.picker,
          controller: jt
        }), !bt.picker && (0, pq.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: qt,
          onKeyDown: Bq,
          children: [(0, pq.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, pq.jsxs)("div", {
              children: [(0, pq.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: dt("skyblockGame:dungeons")
              }), (0, pq.jsx)("p", {
                children: dt("skyblockGame:dungeonsIntro")
              })]
            }), (0, pq.jsx)(lq.n, {
              padIgnore: !0,
              onClick: jt.dismiss
            })]
          }), (0, pq.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, pq.jsx)("div", {
              className: "SkyblockDungeonList",
              children: bt.dungeons.map((tt => (0, pq.jsx)(zK, {
                dungeon: tt,
                select: jt.select
              }, tt.id)))
            }), bt.detail && (0, pq.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, pq.jsx)("h3", {
                children: bt.detail.name
              }), (0, pq.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: bt.detail.difficulties.map((tt => (0, pq.jsxs)("li", {
                  className: qq()("SkyblockDungeonRecord", {
                    Beaten: tt.beaten
                  }),
                  children: [(0, pq.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: rK(tt.colour),
                    children: [tt.beaten && (0, pq.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), tt.label]
                  }), (0, pq.jsx)("span", {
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

    function BK(tt) {
      let {
        collection: jt,
        select: bt
      } = tt;
      return (0, pq.jsxs)(lq.f, {
        className: qq()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: jt.selected,
          Locked: jt.locked
        }),
        ariaPressed: jt.selected,
        onClick: () => {
          bt(jt.id)
        },
        children: [(0, pq.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, pq.jsx)(aq.d, {
            itemName: jt.icon,
            amount: 0
          })
        }), (0, pq.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, pq.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, pq.jsx)("strong", {
              children: jt.name
            }), (0, pq.jsx)("span", {
              children: jt.tier
            })]
          }), (0, pq.jsx)(Nq, {
            percent: jt.percent,
            label: `${jt.name}: ${jt.progress}`
          }), (0, pq.jsx)("span", {
            className: "SkyblockSkillXp",
            children: jt.progress
          })]
        })]
      })
    }

    function YK(tt) {
      let {
        collection: jt
      } = tt;
      const {
        t: bt
      } = (0, Jq.J)();
      return (0, pq.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, pq.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, pq.jsx)(aq.d, {
            itemName: jt.icon,
            amount: 0
          })
        }), (0, pq.jsx)("h3", {
          children: jt.name
        }), (0, pq.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: jt.tier
        }), (0, pq.jsx)("p", {
          children: jt.locked ? bt("skyblockGame:collectionLocked") : jt.count
        }), null !== jt.nextReward && (0, pq.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, pq.jsx)("strong", {
            children: bt("skyblockGame:collectionNextReward")
          }), (0, pq.jsx)("span", {
            children: jt.nextReward
          })]
        }), (0, pq.jsx)(Nq, {
          percent: jt.percent,
          label: jt.progress
        }), (0, pq.jsx)("p", {
          children: jt.progress
        })]
      })
    }

    function NK(tt) {
      let {
        controller: jt
      } = tt;
      const bt = (0, Vq.j)(nb, jt.getSnapshot()),
        {
          t: dt
        } = (0, Jq.J)(),
        qt = Yq();
      return bt.enabled ? (0, pq.jsx)(zq.b, {
        show: bt.open,
        close: jt.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, pq.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: qt,
          onKeyDown: Bq,
          children: [(0, pq.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, pq.jsxs)("div", {
              children: [(0, pq.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: dt("skyblockGame:collections")
              }), (0, pq.jsxs)("p", {
                children: [dt("skyblockGame:collectionsIntro"), " ", bt.tiersUnlocked]
              })]
            }), (0, pq.jsx)(lq.n, {
              padIgnore: !0,
              onClick: jt.dismiss
            })]
          }), (0, pq.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: bt.categories.map((tt => (0, pq.jsxs)(lq.f, {
              className: qq()("SkyblockCollectionCategory", {
                Selected: tt.selected
              }),
              ariaPressed: tt.selected,
              padTabSelected: tt.selected,
              onClick: () => {
                jt.selectCategory(tt.id)
              },
              children: [(0, pq.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, pq.jsx)(aq.d, {
                  itemName: tt.icon,
                  amount: 0
                })
              }), (0, pq.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, pq.jsx)("strong", {
                  children: tt.label
                }), (0, pq.jsx)("span", {
                  children: tt.tiers
                })]
              })]
            }, tt.id)))
          }), (0, pq.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, pq.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: bt.collections.map((tt => (0, pq.jsx)(BK, {
                collection: tt,
                select: jt.select
              }, tt.id)))
            }), bt.detail && (0, pq.jsx)(YK, {
              collection: bt.detail
            })]
          })]
        })
      }) : null
    }
    const vK = ["completed", "active", "available", "locked"],
      OK = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function SK(tt) {
      let {
        controller: jt
      } = tt;
      const bt = (0, Vq.j)(Sb, jt.getSnapshot()),
        {
          t: dt
        } = (0, Jq.J)(),
        qt = Yq();
      return bt.enabled ? (0, pq.jsx)(zq.b, {
        show: bt.open,
        close: jt.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, pq.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: qt,
          onKeyDown: Bq,
          children: [(0, pq.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, pq.jsxs)("div", {
              children: [(0, pq.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: dt("skyblockDevQuests:title")
              }), (0, pq.jsx)("p", {
                children: dt("skyblockDevQuests:intro")
              })]
            }), (0, pq.jsx)(lq.n, {
              onClick: jt.dismiss
            })]
          }), (0, pq.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [vK.map((tt => (0, pq.jsx)("span", {
              className: qq()("SkyblockQuestGraphLegendState", tt),
              children: dt(`skyblockDevQuests:state_${tt}`)
            }, tt))), OK.map((tt => (0, pq.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, pq.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, pq.jsx)("line", {
                  className: qq()("SkyblockQuestGraphEdge", tt),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), dt(`skyblockDevQuests:edge_${tt}`)]
            }, tt)))]
          }), (0, pq.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, pq.jsxs)("div", {
              className: qq()("SkyblockQuestGraphCanvas", {
                Planning: bt.planning
              }),
              style: {
                width: bt.width,
                height: bt.height
              },
              children: [(0, pq.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: bt.width,
                height: bt.height,
                "aria-hidden": "true",
                children: [(0, pq.jsx)("defs", {
                  children: (0, pq.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, pq.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), bt.edges.map((tt => (0, pq.jsx)("path", {
                  className: qq()("SkyblockQuestGraphEdge", tt.kind, {
                    InPlan: tt.inPlan
                  }),
                  d: tt.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, tt.key)))]
              }), bt.nodes.map((tt => (0, pq.jsxs)("button", {
                type: "button",
                className: qq()("SkyblockQuestGraphNode", tt.state, {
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
                  jt.hover(tt.id)
                },
                onMouseLeave: () => {
                  jt.hover(null)
                },
                onFocus: () => {
                  jt.hover(tt.id)
                },
                onBlur: () => {
                  jt.hover(null)
                },
                onClick: () => {
                  jt.jump(tt.id)
                },
                children: [(0, pq.jsx)("strong", {
                  children: tt.name
                }), (0, pq.jsx)("span", {
                  children: tt.detail
                })]
              }, tt.id)))]
            })
          })]
        })
      }) : null
    }
    const MK = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      HK = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${ub}ms`,
        "--forge-duration": "2150ms"
      },
      cK = Array.from({
        length: 18
      }, ((tt, jt) => ({
        "--ember-left": `${(4+92*(.618034*jt%1)).toFixed(1)}%`,
        "--ember-size": 3 + jt % 3 * 2 + "px",
        "--ember-drift": 14 * (jt % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*jt%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*jt%8).toFixed(2)}s`
      })));

    function sK(tt) {
      if (tt.style.removeProperty("--part-size"), null === tt.parentElement || "wrap" === getComputedStyle(tt.parentElement).flexWrap) return;
      const jt = [...tt.children],
        bt = getComputedStyle(tt),
        dt = parseFloat(bt.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        qt = (tt.clientHeight - parseFloat(bt.rowGap) * (jt.length - 1)) / jt.length,
        Kt = jt.map((tt => {
          const jt = getComputedStyle(tt),
            bt = tt.querySelector("h3"),
            Kt = tt.querySelector(".SkyblockForgeParts");
          if (null === bt || null === Kt) return dt;
          const Wt = qt - parseFloat(jt.paddingTop) - parseFloat(jt.paddingBottom) - bt.offsetHeight - parseFloat(getComputedStyle(bt).marginBottom),
            Dt = parseFloat(getComputedStyle(Kt).columnGap),
            Qt = Kt.children.length;
          let Ct = 0;
          for (let dt = 1; dt <= Qt; dt++) {
            const tt = Math.ceil(Qt / dt);
            Ct = Math.max(Ct, Math.min((Kt.clientWidth - Dt * (dt - 1)) / dt, (Wt - Dt * (tt - 1)) / tt))
          }
          return Ct
        }));
      tt.style.setProperty("--part-size", `${Math.floor(Math.max(dt,Math.min(...Kt)))}px`)
    }

    function mK(tt) {
      var jt, bt, dt, qt, Kt;
      let {
        controller: Wt
      } = tt;
      const Dt = (0, Vq.j)(kb, Wt.getSnapshot()),
        {
          t: Qt
        } = (0, Jq.J)(),
        Ct = Yq(),
        Jt = function() {
          const tt = (0, Yt.useRef)(null),
            jt = (0, Yt.useRef)(null);
          return (0, Yt.useLayoutEffect)((() => {
            null !== tt.current && sK(tt.current)
          })), (0, Yt.useCallback)((bt => {
            var dt;
            null === (dt = jt.current) || void 0 === dt || dt.disconnect(), jt.current = null, tt.current = bt, null !== bt && (jt.current = new ResizeObserver((() => {
              sK(bt)
            })), jt.current.observe(bt))
          }), [])
        }(),
        pt = function(tt) {
          const jt = (0, Yt.useRef)(null);
          return (0, Yt.useLayoutEffect)((() => {
            const tt = jt.current;
            if (null !== tt) {
              tt.style.removeProperty("font-size");
              for (let jt = 1.7; jt > 1.1 && tt.scrollWidth > tt.clientWidth; jt -= .1) tt.style.fontSize = jt - .1 + "rem"
            }
          }), [tt]), (0, Yt.useCallback)((tt => {
            jt.current = tt
          }), [])
        }(null === (jt = Dt.preview) || void 0 === jt ? void 0 : jt.name),
        It = (0, Yt.useRef)(null),
        Tt = (0, Yt.useRef)({}),
        nt = Dt.forging,
        ot = null !== (bt = null === nt || void 0 === nt ? void 0 : nt.preview.tier) && void 0 !== bt ? bt : 0,
        rt = null !== (dt = null === nt || void 0 === nt ? void 0 : nt.preview.named) && void 0 !== dt && dt,
        it = (0, Yt.useMemo)((() => {
          return null === nt ? null : {
            flames: (tt = ot, jt = rt, Array.from({
              length: 26 + 6 * tt + (jt ? 20 : 0)
            }, ((tt, jt) => {
              const bt = jt < 6,
                dt = Math.random() * Math.PI * 2,
                qt = bt ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                Kt = Math.cos(dt) * qt,
                Wt = Math.sin(dt) * qt - 2 - 3 * Math.random(),
                Dt = Math.random(),
                [Qt, Ct, Jt] = bt ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : Dt < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : Dt < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [Dt < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": Qt,
                "--x0": `${(.15*Kt).toFixed(2)}rem`,
                "--y0": `${(.15*Wt).toFixed(2)}rem`,
                "--x": `${Kt.toFixed(2)}rem`,
                "--y": `${Wt.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${Ct.toFixed(2)}rem`,
                "--duration": `${Math.round(Jt)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: Eb(ot, rt)
          };
          var tt, jt
        }), [null === nt || void 0 === nt ? void 0 : nt.id]);
      if (!Dt.enabled) return null;
      const Rt = Dt.preview,
        zt = Dt.arriving,
        lt = null !== zt && !zt.sameSword,
        Bt = null !== Rt && (0, pq.jsx)(aq.d, {
          itemName: Rt.baseSword,
          amount: 0,
          enchantmentTier: Rt.enchantmentTier
        });
      return (0, pq.jsx)(zq.b, {
        show: Dt.open,
        close: Wt.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, pq.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: Ct,
          onKeyDown: Bq,
          children: [(0, pq.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: cK.map(((tt, jt) => (0, pq.jsx)("span", {
              style: tt
            }, jt)))
          }), (0, pq.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, pq.jsxs)("div", {
              children: [(0, pq.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: Qt("skyblockGame:forgeTitle")
              }), (0, pq.jsx)("p", {
                children: Qt("skyblockGame:forgeIntro")
              })]
            }), (0, pq.jsx)(lq.n, {
              onClick: Wt.dismiss
            })]
          }), (0, pq.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, pq.jsx)("div", {
              ref: Jt,
              className: qq()("SkyblockForgeSlots", {
                Locked: null !== nt
              }),
              children: Dt.slots.map((tt => (0, pq.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, pq.jsx)("h3", {
                  children: tt.label
                }), (0, pq.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: tt.parts.map((jt => (0, pq.jsx)("button", {
                    type: "button",
                    className: qq()("SkyblockForgePart", {
                      Selected: jt.selected,
                      Missing: jt.placeholder
                    }),
                    disabled: jt.placeholder,
                    title: jt.placeholder ? Qt("skyblockGame:forgePickParts") : jt.itemName,
                    "aria-pressed": jt.selected,
                    onClick: () => {
                      Wt.select(tt.kind, jt.material)
                    },
                    children: (0, pq.jsx)(aq.d, {
                      itemName: jt.itemName,
                      amount: jt.owned
                    })
                  }, jt.material)))
                })]
              }, tt.kind)))
            }), (0, pq.jsxs)("div", {
              className: qq()("SkyblockForgeAnvil", {
                Named: null === Rt || void 0 === Rt ? void 0 : Rt.named
              }),
              style: {
                "--tier": null === Rt ? "transparent" : Vt.qb[Rt.enchantmentTier]
              },
              children: [(0, pq.jsxs)("div", {
                className: qq()("SkyblockForgeAltar", {
                  Forging: null !== nt
                }),
                style: null === nt ? void 0 : HK,
                children: [(0, pq.jsxs)("div", {
                  className: qq()("SkyblockForgeMount", {
                    Arrive: null !== zt
                  }),
                  children: [null === Rt && (0, pq.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, pq.jsx)(aq.d, {
                      itemName: Dt.unformedSword,
                      amount: 0
                    })
                  }), null !== Rt && (0, pq.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== Rt && null === nt && (0, pq.jsx)("div", {
                    ref: It,
                    className: "SkyblockForgeFloat",
                    children: (0, pq.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: Bt
                    })
                  }), null !== Rt && (0, pq.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: Xb.map(((tt, jt) => (0, pq.jsx)("span", {
                      className: qq()({
                        Rune: "" !== tt.rune
                      }),
                      style: tt.style,
                      children: tt.rune
                    }, jt)))
                  }), null !== nt && null !== it && (0, pq.jsxs)(pq.Fragment, {
                    children: [(0, pq.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, pq.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: it.flames.map(((tt, jt) => (0, pq.jsx)("span", {
                        style: tt
                      }, jt)))
                    }), (0, pq.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: Tt.current,
                      children: (0, pq.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: Bt
                      })
                    }), (0, pq.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, pq.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (ot >= 4 || rt) && (0, pq.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, pq.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: it.sparks.map(((tt, jt) => (0, pq.jsx)("span", {
                        style: tt
                      }, jt)))
                    }), (0, pq.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, pq.jsx)("p", {
                  className: qq()("SkyblockForgeStatus", null === (qt = Dt.status) || void 0 === qt ? void 0 : qt.tone),
                  children: null === (Kt = Dt.status) || void 0 === Kt ? void 0 : Kt.text
                })]
              }), null === Rt && (0, pq.jsx)("p", {
                className: qq()("SkyblockForgeName Waiting", {
                  ArriveText: lt
                }),
                children: Qt(Dt.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== Rt && (0, pq.jsx)("h3", {
                ref: pt,
                className: qq()("SkyblockForgeName", {
                  ArriveText: lt
                }),
                title: Rt.name,
                children: Rt.name
              }), (null === Rt || void 0 === Rt ? void 0 : Rt.named) && (0, pq.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: Qt("skyblockGame:forgeSecret")
              }), (0, pq.jsxs)(lq.u, {
                className: "SkyblockForgeButton",
                disabled: !Dt.canForge,
                title: null === Rt ? void 0 : Qt("skyblockGame:forgeCoalOwned", {
                  owned: String(Dt.coalOwned)
                }),
                onClick: () => {
                  Tt.current = function(tt) {
                    const jt = null === tt ? "none" : getComputedStyle(tt).transform,
                      bt = new DOMMatrixReadOnly("none" === jt ? void 0 : jt);
                    return {
                      "--settle-y": `${bt.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(bt.b,bt.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(It.current), Lb(), Wt.forge(!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
                },
                children: [Qt("skyblockGame:forgeButton"), null !== Rt && (0, pq.jsxs)("span", {
                  className: qq()("SkyblockForgeCost", {
                    Short: Rt.coalShort
                  }),
                  children: [(0, pq.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, pq.jsx)(aq.d, {
                      itemName: mb.b,
                      amount: 0
                    })
                  }), Rt.coalCost]
                })]
              })]
            }), (0, pq.jsxs)("div", {
              className: qq()("SkyblockForgeDetails", {
                Named: null === Rt || void 0 === Rt ? void 0 : Rt.named
              }),
              children: [(0, pq.jsx)("p", {
                className: qq()("SkyblockForgeLore", {
                  ArriveText: lt
                }),
                title: null === Rt || void 0 === Rt ? void 0 : Rt.lore,
                children: null === Rt || void 0 === Rt ? void 0 : Rt.lore
              }), (0, pq.jsxs)("dl", {
                className: qq()("SkyblockForgeStats", {
                  ArriveText: lt
                }),
                children: [null === Rt && MK.map((tt => (0, pq.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, pq.jsx)("dt", {
                    children: Qt(tt)
                  }), (0, pq.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, tt))), null === Rt || void 0 === Rt ? void 0 : Rt.stats.map((tt => (0, pq.jsxs)("div", {
                  className: qq()("SkyblockForgeStat", {
                    Better: tt.better
                  }),
                  children: [(0, pq.jsx)("dt", {
                    children: tt.label
                  }), (0, pq.jsx)("dd", {
                    children: tt.value
                  })]
                }, tt.label)))]
              }), (0, pq.jsx)("ul", {
                className: qq()("SkyblockForgeEffects", {
                  ArriveText: lt
                }),
                children: null === Rt || void 0 === Rt ? void 0 : Rt.effects.map((tt => (0, pq.jsx)("li", {
                  children: tt
                }, tt)))
              })]
            })]
          })]
        })
      })
    }
    var eK = bt(40157);
    const UK = "Doom Rivet",
      GK = "Doom Crest",
      xK = {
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

    function hK(tt) {
      let {
        controller: jt
      } = tt;
      const bt = (0, Vq.j)(Ab, jt.getSnapshot()),
        dt = Yq();
      return bt.enabled ? (0, pq.jsx)(eK.c, {
        keys: xK,
        open: bt.open,
        onDismiss: jt.dismiss,
        wallet: [{
          itemName: UK,
          amount: bt.rivetsOwned
        }, {
          itemName: GK,
          amount: bt.crestsOwned
        }],
        deals: bt.deals.map((tt => ({
          ...tt,
          prices: [{
            itemName: UK,
            amount: tt.rivets,
            owned: bt.rivetsOwned
          }, {
            itemName: GK,
            amount: tt.crests,
            owned: bt.crestsOwned
          }].filter((tt => {
            let {
              amount: jt
            } = tt;
            return jt > 0
          }))
        }))),
        rotatesAtMs: bt.rotatesAtMs,
        status: bt.status,
        pending: bt.pending,
        boughtCount: bt.boughtCount,
        onBuy: jt.buy,
        panelRef: dt,
        onKeyDown: Bq
      }) : null
    }

    function ZK(tt) {
      let {
        phase: jt,
        className: bt
      } = tt;
      return (0, pq.jsx)("span", {
        className: qq()("SkyblockMoon", `Moon-${jt}`, bt),
        "aria-hidden": "true"
      })
    }

    function PK(tt) {
      let {
        controller: jt
      } = tt;
      const bt = (0, Vq.j)(bd, jt.getSnapshot()),
        {
          t: dt
        } = (0, Jq.J)();
      return bt.enabled ? (0, pq.jsx)(Wq.f, {
        placement: "statBars",
        children: (0, pq.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: qq()("SkyblockPassageChip", bt.open && "Open"),
          "aria-label": dt("skyblockGame:passageChipLabel", {
            phase: bt.phaseName
          }),
          title: dt("skyblockGame:passageChipLabel", {
            phase: bt.phaseName
          }),
          onMouseDown: tt => {
            tt.preventDefault()
          },
          onClick: jt.toggle,
          children: (0, pq.jsx)(ZK, {
            phase: bt.phase
          }, bt.phase)
        })
      }) : null
    }

    function uK(tt) {
      let {
        fish: jt
      } = tt;
      return (0, pq.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, pq.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, pq.jsx)(aq.d, {
            itemName: jt.itemName,
            amount: 0
          })
        }), (0, pq.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, pq.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: jt.displayName
          }), (0, pq.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: jt.where
          })]
        })]
      })
    }

    function gK(tt) {
      let {
        controller: jt
      } = tt;
      const bt = (0, Vq.j)(bd, jt.getSnapshot()),
        {
          t: dt
        } = (0, Jq.J)(),
        qt = Yq();
      return bt.enabled ? (0, pq.jsx)(zq.b, {
        show: bt.open,
        close: jt.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, pq.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: qt,
          onKeyDown: Bq,
          children: [(0, pq.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, pq.jsx)(ZK, {
              phase: bt.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, pq.jsxs)("div", {
              children: [(0, pq.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: dt("skyblockGame:passageTitle")
              }), (0, pq.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: bt.phaseName
              })]
            }), (0, pq.jsx)(lq.n, {
              padIgnore: !0,
              onClick: jt.dismiss
            })]
          }), (0, pq.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: dt("skyblockGame:passageIntro")
          }), (0, pq.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, pq.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, pq.jsx)("h3", {
                children: dt("skyblockGame:passageVisiting")
              }), (0, pq.jsx)("ul", {
                className: "SkyblockPassageList",
                children: bt.visitors.map((tt => (0, pq.jsx)(uK, {
                  fish: tt
                }, tt.itemName)))
              })]
            }), (0, pq.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== bt.resting && (0, pq.jsxs)(pq.Fragment, {
                children: [(0, pq.jsx)("h3", {
                  children: dt("skyblockGame:passageResting")
                }), (0, pq.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, pq.jsx)(uK, {
                    fish: bt.resting
                  })
                })]
              }), (0, pq.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, pq.jsx)(ZK, {
                  phase: bt.nextPhase
                }), (0, pq.jsx)("span", {
                  children: bt.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function XK() {
      return (0, pq.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((tt => (0, pq.jsx)("i", {
          style: {
            "--sparkle-index": tt
          }
        }, tt)))
      })
    }

    function EK(tt) {
      var jt;
      let {
        charm: bt,
        view: dt,
        controller: qt
      } = tt;
      const {
        t: Kt
      } = (0, Jq.J)(), Wt = dt.shop, Dt = (null === (jt = dt.sparkle) || void 0 === jt ? void 0 : jt.id) === bt.id;
      return (0, pq.jsxs)("li", {
        className: qq()("SkyblockLampLightCharm", bt.owned && "Owned", bt.socketed && "Socketed"),
        children: [Dt && (0, pq.jsx)(XK, {}, dt.sparkle.count), (0, pq.jsx)("h4", {
          children: bt.name
        }), (0, pq.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: bt.effect
        }), (0, pq.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: bt.lines.map((tt => (0, pq.jsxs)("li", {
            className: qq()("SkyblockLampLightOddsLine", "better" === tt.tone ? "Better" : "worse" === tt.tone ? "Worse" : "Same"),
            children: [(0, pq.jsx)("span", {
              className: "Before",
              children: tt.before
            }), (0, pq.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, pq.jsx)("span", {
              className: "After",
              children: tt.after
            })]
          }, tt.label)))
        }), (0, pq.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: bt.owned ? bt.socketed ? (0, pq.jsxs)(pq.Fragment, {
            children: [(0, pq.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: Kt("skyblockGame:lampLightSocketed")
            }), (0, pq.jsx)(lq.P, {
              disabled: !dt.canCommand,
              ariaLabel: Kt("skyblockGame:lampLightRemoveLabel", {
                charm: bt.name
              }),
              onClick: () => {
                qt.socket(null)
              },
              children: Kt("skyblockGame:lampLightRemove")
            })]
          }) : (0, pq.jsx)(lq.f, {
            disabled: !dt.canCommand || !Wt.heldRod,
            ariaLabel: Kt("skyblockGame:lampLightSocketLabel", {
              charm: bt.name
            }),
            onClick: () => {
              qt.socket(bt.id)
            },
            children: Kt("skyblockGame:lampLightSocket")
          }) : (0, pq.jsx)(lq.f, {
            disabled: !dt.canCommand || !bt.affordable,
            ariaLabel: Kt("skyblockGame:lampLightBuyLabel", {
              item: bt.name,
              cost: bt.cost
            }),
            onClick: () => {
              qt.buy(bt.id)
            },
            children: bt.cost
          })
        })]
      })
    }

    function FK(tt) {
      var jt;
      let {
        tint: bt,
        view: dt,
        controller: qt
      } = tt;
      const {
        t: Kt
      } = (0, Jq.J)();
      return (0, pq.jsxs)("li", {
        className: qq()("SkyblockLampLightTint", bt.wearing && "Wearing"),
        style: {
          "--tint-colour": bt.colour
        },
        children: [(null === (jt = dt.sparkle) || void 0 === jt ? void 0 : jt.id) === bt.id && (0, pq.jsx)(XK, {}, dt.sparkle.count), (0, pq.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, pq.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: bt.name
        }), bt.wearing ? (0, pq.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: Kt("skyblockGame:lampLightWearing")
        }) : (0, pq.jsx)(lq.f, {
          disabled: !dt.canCommand || !bt.owned && !bt.affordable,
          ariaLabel: bt.owned ? Kt("skyblockGame:lampLightWearLabel", {
            tint: bt.name
          }) : Kt("skyblockGame:lampLightBuyLabel", {
            item: bt.name,
            cost: bt.cost
          }),
          onClick: () => {
            bt.owned ? qt.wearTint(bt.id) : qt.buy(bt.id)
          },
          children: bt.owned ? Kt("skyblockGame:lampLightWear") : bt.cost
        })]
      })
    }

    function yK(tt) {
      let {
        controller: jt
      } = tt;
      const bt = (0, Vq.j)(od, jt.getSnapshot()),
        {
          t: dt
        } = (0, Jq.J)(),
        qt = bt.shop;
      return (0, pq.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, pq.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, pq.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: bt.balance
          }), (0, pq.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": bt.releasing,
            className: qq()("SkyblockLampLightSwitch", bt.releasing && "On"),
            disabled: bt.releasing ? "ready" !== bt.status : !bt.canCommand,
            onClick: () => {
              jt.setRelease(!bt.releasing)
            },
            children: [(0, pq.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, pq.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), dt("skyblockGame:lampLightRelease")]
          }), (0, pq.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: dt("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== bt.notice && (0, pq.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: bt.notice
        }), null !== qt && (0, pq.jsxs)(pq.Fragment, {
          children: [(0, pq.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, pq.jsx)("h3", {
              children: dt("skyblockGame:lampLightCharms")
            }), (0, pq.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: qt.oddsFor
            }), (0, pq.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((tt => (0, pq.jsx)("button", {
                type: "button",
                "aria-pressed": bt.situation === tt,
                className: qq()("SkyblockLampLightSituation", bt.situation === tt && "Selected"),
                onClick: () => {
                  jt.setSituation(tt)
                },
                children: dt("open" === tt ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, tt)))
            })]
          }), !qt.heldRod && (0, pq.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: dt("skyblockGame:lampLightHoldRod")
          }), (0, pq.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: qt.charms.map((tt => (0, pq.jsx)(EK, {
              charm: tt,
              view: bt,
              controller: jt
            }, tt.id)))
          }), (0, pq.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, pq.jsx)("h3", {
              children: dt("skyblockGame:lampLightTints")
            })
          }), (0, pq.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, pq.jsxs)("li", {
              className: qq()("SkyblockLampLightTint", "Islands", qt.wearingIslandColours && "Wearing"),
              children: [(0, pq.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, pq.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: dt("skyblockGame:lampLightIslandColours")
              }), qt.wearingIslandColours ? (0, pq.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: dt("skyblockGame:lampLightWearing")
              }) : (0, pq.jsx)(lq.f, {
                disabled: !bt.canCommand,
                ariaLabel: dt("skyblockGame:lampLightWearLabel", {
                  tint: dt("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  jt.wearTint(null)
                },
                children: dt("skyblockGame:lampLightWear")
              })]
            }), qt.tints.map((tt => (0, pq.jsx)(FK, {
              tint: tt,
              view: bt,
              controller: jt
            }, tt.id)))]
          })]
        })]
      })
    }

    function LK(tt) {
      let {
        controller: jt
      } = tt;
      const bt = (0, Vq.j)(od, jt.getSnapshot()),
        {
          t: dt
        } = (0, Jq.J)();
      return bt.releasing ? (0, pq.jsx)(Wq.f, {
        children: (0, pq.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            jt.setRelease(!1)
          },
          children: [(0, pq.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, pq.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [dt("skyblockGame:lampLightReleasing"), " \xb7 ", bt.balance]
          }), (0, pq.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: dt("skyblockGame:lampLightKeepCatches")
          }), null !== bt.gained && (0, pq.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: bt.gained.text
          }, bt.gained.count)]
        })
      }) : null
    }

    function kK(tt) {
      let {
        island: jt,
        view: bt,
        aim: dt
      } = tt;
      const {
        t: qt
      } = (0, Jq.J)(), Kt = jt.featuredFish;
      return (0, pq.jsxs)("li", {
        className: qq()("SkyblockKeepersChairIsland", `Island-${jt.id}`, jt.favoured && "Aimed", !jt.relit && "Dark"),
        children: [(0, pq.jsx)("h3", {
          children: jt.name
        }), jt.relit && null !== Kt ? (0, pq.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, pq.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: qt("skyblockGame:keepersChairTideNotice")
          }), (0, pq.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, pq.jsx)(aq.d, {
              itemName: Kt.itemName,
              amount: 0
            })
          }), (0, pq.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: Kt.displayName
          })]
        }) : (0, pq.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, pq.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: qt("skyblockGame:keepersChairDark")
          })
        }), jt.relit && (jt.favoured ? (0, pq.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: qt("skyblockGame:keepersChairAimed")
        }) : (0, pq.jsx)(lq.f, {
          className: "SkyblockKeepersChairAim",
          disabled: !bt.canAim,
          ariaLabel: qt("skyblockGame:keepersChairAimLabel", {
            island: jt.name
          }),
          onClick: () => {
            dt(jt.id)
          },
          children: qt("skyblockGame:keepersChairAim")
        }))]
      }, jt.favoured ? bt.aimedCount : 0)
    }

    function fK(tt) {
      let {
        controller: jt,
        lampLight: bt
      } = tt;
      const dt = (0, Vq.j)(Qd, jt.getSnapshot()),
        qt = (0, Vq.j)(od, bt.getSnapshot()),
        [Kt, Wt] = (0, Yt.useState)("lamp"),
        {
          t: Dt
        } = (0, Jq.J)(),
        Qt = Yq();
      if (!dt.enabled) return null;
      const Ct = "light" === Kt && qt.enabled;
      return (0, pq.jsx)(zq.b, {
        show: dt.open,
        close: jt.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, pq.jsxs)("section", {
          className: qq()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", Ct && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: Qt,
          onKeyDown: Bq,
          children: [(0, pq.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, pq.jsxs)("div", {
              children: [(0, pq.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: Dt("skyblockGame:keepersChairTitle")
              }), (0, pq.jsx)("p", {
                children: Dt(Ct ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, pq.jsx)(lq.n, {
              padIgnore: !0,
              ariaLabel: Dt("skyblockGame:keepersChairClose"),
              onClick: jt.dismiss
            })]
          }), qt.enabled && (0, pq.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((tt => (0, pq.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === tt === Ct,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === tt === Ct ? "true" : void 0,
              className: qq()("SkyblockKeepersChairTab", "light" === tt === Ct && "Selected"),
              onClick: () => {
                Wt(tt)
              },
              children: [Dt("lamp" === tt ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === tt && (0, pq.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: qt.balance
              })]
            }, tt)))
          }), Ct ? (0, pq.jsx)(yK, {
            controller: bt
          }) : (0, pq.jsx)(wK, {
            view: dt,
            controller: jt
          })]
        })
      })
    }

    function wK(tt) {
      let {
        view: jt,
        controller: bt
      } = tt;
      const {
        t: dt
      } = (0, Jq.J)();
      return (0, pq.jsxs)(pq.Fragment, {
        children: [(0, pq.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: jt.islands.map((tt => (0, pq.jsx)(kK, {
            island: tt,
            view: jt,
            aim: bt.aim
          }, tt.id)))
        }), null !== jt.almanac && (0, pq.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, pq.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: dt("skyblockGame:passageTitle")
          }), (0, pq.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, pq.jsx)(ZK, {
              phase: jt.almanac.phase
            }), jt.almanac.phaseName]
          }), (0, pq.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, pq.jsx)(ZK, {
              phase: jt.almanac.nextPhase
            }), jt.almanac.next]
          })]
        }), (0, pq.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, pq.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: dt("skyblockGame:keepersChairFavour")
          }), jt.aimed && (0, pq.jsx)(lq.P, {
            className: "SkyblockKeepersChairRest",
            disabled: !jt.canAim,
            onClick: () => {
              bt.aim(null)
            },
            children: dt("skyblockGame:keepersChairRest")
          })]
        }), null !== jt.status && (0, pq.jsx)("p", {
          className: qq()("SkyblockKeepersChairStatus", "refused" === jt.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: jt.status.text
        })]
      })
    }

    function AK(tt) {
      let {
        controller: jt
      } = tt;
      const {
        t: bt
      } = (0, Jq.J)(), dt = (0, Vq.j)(Jd, jt.getSnapshot());
      if (!dt.enabled) return null;
      const qt = dt.freshCount > 0 ? bt("skyblockGame:reachLogOpenNews", {
        count: dt.freshCount
      }) : bt("skyblockGame:reachLogOpen");
      return (0, pq.jsx)(Wq.f, {
        placement: "statBars",
        children: (0, pq.jsxs)("button", {
          type: "button",
          className: qq()("SkyblockReachLogButton", dt.freshCount > 0 && "HasNews", dt.pending && "Pending"),
          "aria-label": qt,
          title: qt,
          onClick: jt.ask,
          children: [dt.news && (0, pq.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${dt.newsToken}`), (0, pq.jsx)("span", {
            className: qq()("SkyblockReachLogIcon", dt.news && "Jump"),
            "aria-hidden": "true",
            children: (0, pq.jsx)(aq.d, {
              itemName: pd,
              amount: 0
            })
          }, `icon:${dt.newsToken}`), dt.freshCount > 0 && (0, pq.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: dt.freshCount
          })]
        })
      })
    }

    function tW(tt) {
      let {
        gift: jt
      } = tt;
      return (0, pq.jsx)("li", {
        className: qq()("SkyblockRegularsGift", jt.given && "Given"),
        children: jt.text
      })
    }

    function jW(tt) {
      let {
        regular: jt
      } = tt;
      const {
        t: bt
      } = (0, Jq.J)();
      return (0, pq.jsxs)("li", {
        className: qq()("SkyblockRegularsCard", jt.tagged ? "Tagged" : "Untagged", jt.resting && "Resting"),
        children: [(0, pq.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, pq.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: jt.fishName,
            children: (0, pq.jsx)(aq.d, {
              itemName: jt.itemName,
              amount: 0
            })
          }), (0, pq.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, pq.jsx)("h3", {
              children: jt.name
            }), (0, pq.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: jt.fishName
            })]
          })]
        }), (0, pq.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: jt.line
        }), (0, pq.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, pq.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: jt.size
          }), jt.tagged && (0, pq.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: jt.resting ? bt("skyblockGame:regularsResting") : jt.meetings
          })]
        }), (0, pq.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: jt.chance
        }), (0, pq.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: jt.gifts.map((tt => (0, pq.jsx)(tW, {
            gift: tt
          }, tt.text)))
        }), jt.history.length > 0 && (0, pq.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: jt.history.map(((tt, jt) => (0, pq.jsx)("li", {
            children: tt
          }, jt)))
        })]
      })
    }

    function bW(tt) {
      let {
        controller: jt,
        island: bt
      } = tt;
      const {
        t: dt
      } = (0, Jq.J)(), qt = (0, Vq.j)(Gd, jt.getSnapshot()), Kt = qt.islands.find((tt => tt.id === bt));
      if (!qt.enabled || void 0 === Kt) return null;
      const Wt = dt("skyblockGame:regularsOpen");
      return (0, pq.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": Wt,
        title: Wt,
        onClick: () => {
          jt.openIsland(bt)
        },
        children: [(0, pq.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: dt("skyblockGame:regularsTitle")
        }), Kt.regulars.map((tt => (0, pq.jsx)("span", {
          className: qq()("SkyblockRegularsStripIcon", tt.tagged && "Tagged"),
          title: tt.name,
          children: (0, pq.jsx)(aq.d, {
            itemName: tt.itemName,
            amount: 0
          })
        }, tt.id)))]
      })
    }

    function dW(tt) {
      var jt;
      let {
        controller: bt
      } = tt;
      const dt = (0, Vq.j)(Gd, bt.getSnapshot()),
        {
          t: qt
        } = (0, Jq.J)(),
        Kt = Yq();
      if (!dt.enabled) return null;
      const Wt = null !== (jt = dt.islands.find((tt => tt.id === dt.selected))) && void 0 !== jt ? jt : null;
      return (0, pq.jsx)(zq.b, {
        show: dt.open,
        close: bt.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, pq.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: Kt,
          onKeyDown: Bq,
          children: [(0, pq.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, pq.jsxs)("div", {
              children: [(0, pq.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: qt("skyblockGame:regularsTitle")
              }), (0, pq.jsx)("p", {
                children: qt("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, pq.jsx)(lq.n, {
              padIgnore: !0,
              onClick: bt.dismiss
            })]
          }), (0, pq.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: dt.islands.map((tt => {
              const jt = tt.id === dt.selected;
              return (0, pq.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": jt,
                "data-pad-tab": !0,
                "data-pad-selected": jt ? "true" : void 0,
                className: qq()("SkyblockReachLogTab", `Island-${tt.id}`, jt && "Selected", tt.charm.given && "GoldPage"),
                onClick: () => {
                  bt.selectIsland(tt.id)
                },
                children: (0, pq.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: tt.name
                })
              }, tt.id)
            }))
          }), (0, pq.jsxs)("div", {
            className: qq()("SkyblockRegularsPage", null !== Wt && `Island-${Wt.id}`),
            role: "tabpanel",
            children: [(0, pq.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: qt("skyblockGame:regularsHow")
            }), null !== Wt && (0, pq.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: Wt.regulars.map((tt => (0, pq.jsx)(jW, {
                regular: tt
              }, tt.id)))
            })]
          }), null !== Wt && (0, pq.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, pq.jsx)("span", {
              className: qq()("SkyblockRegularsCharm", Wt.charm.given && "Given"),
              children: Wt.charm.text
            })
          })]
        })
      })
    }
    const qW = [{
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
      KW = Array.from({
        length: 6
      }, ((tt, jt) => ({
        "--x": `${(88*(.618034*jt%1)).toFixed(1)}%`,
        "--y": `${(10+37*jt%70).toFixed(1)}%`,
        "--size": 7 + jt % 3 * 3 + "rem",
        "--drift-x": 3 * (jt % 3 - 1) + "rem",
        "--drift-y": 2 * (jt % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + jt % 4 * 3 + "s",
        "--delay": 2.5 * -jt + "s"
      }))),
      WW = Array.from({
        length: 14
      }, ((tt, jt) => ({
        "--left": `${(3+94*((.618034*jt+.3)%1)).toFixed(1)}%`,
        "--size": 4 + jt % 4 * 2 + "px",
        "--sway": jt % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*jt%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*jt%12).toFixed(2)}s`
      }))),
      DW = (0, Yt.memo)((function(tt) {
        let {
          island: jt
        } = tt;
        return (0, pq.jsxs)("div", {
          className: qq()("SkyblockReachLogDepths", null !== jt && `Island-${jt}`),
          "aria-hidden": "true",
          children: [qW.map(((tt, jt) => (0, pq.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: tt
          }, `shaft${jt}`))), KW.map(((tt, jt) => (0, pq.jsx)("span", {
            className: qq()("SkyblockReachLogMote", jt % 2 === 1 && "Violet"),
            style: tt
          }, `mote${jt}`))), WW.map(((tt, jt) => (0, pq.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: tt
          }, `bubble${jt}`)))]
        })
      })),
      aW = 100;

    function QW(tt) {
      let {
        view: jt
      } = tt;
      const {
        t: bt
      } = (0, Jq.J)();
      if (null === jt || 0 === jt.total) return null;
      const dt = aW * jt.aspect,
        qt = bt("skyblockGame:hiddenWatersCount", {
          found: jt.found,
          total: jt.total
        });
      return (0, pq.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${bt("skyblockGame:hiddenWatersTitle")}: ${qt}`,
        children: [(0, pq.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${dt}`,
          "aria-hidden": "true",
          children: [jt.islands.map(((tt, jt) => (0, pq.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (tt.left + tt.width / 2) * aW,
            cy: (tt.top + tt.height / 2) * dt,
            rx: tt.width / 2 * aW,
            ry: tt.height / 2 * dt
          }, jt))), jt.pins.map(((tt, jt) => (0, pq.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: tt.left * aW,
            cy: tt.top * dt,
            r: 13
          }, jt)))]
        }), (0, pq.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, pq.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: bt("skyblockGame:hiddenWatersTitle")
          }), (0, pq.jsx)("span", {
            className: jt.found === jt.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: qt
          })]
        })]
      })
    }

    function CW(tt) {
      let {
        view: jt,
        island: bt
      } = tt;
      const {
        t: dt
      } = (0, Jq.J)(), qt = null === jt || void 0 === jt ? void 0 : jt.glimpses.get(bt);
      return void 0 === qt || 0 === qt.length ? null : (0, pq.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, pq.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: dt("skyblockGame:hiddenWatersGlimpsed")
        }), (0, pq.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: qt.map((tt => (0, pq.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, pq.jsx)(aq.d, {
              itemName: tt,
              amount: 0
            })
          }, tt)))
        })]
      })
    }
    const JW = ["Bronze", "Silver", "Gold"],
      VW = [{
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
      pW = VW.slice(0, 2);

    function IW(tt) {
      return tt ? VW : pW
    }

    function TW(tt) {
      let {
        fish: jt,
        letGoShown: bt
      } = tt;
      const {
        t: dt
      } = (0, Jq.J)();
      return (0, pq.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [JW.map(((tt, bt) => {
          const qt = bt < jt.marks;
          return (0, pq.jsx)("span", {
            className: qq()("SkyblockReachLogPip", tt, qt && "Earned", qt && jt.fresh && bt === jt.marks - 1 && "Newest"),
            title: dt(Vd[bt])
          }, tt)
        })), (0, pq.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), IW(bt).map(((tt, bt) => (0, pq.jsx)("span", {
          className: qq()("SkyblockReachLogRibbon", tt.className, !0 === jt.ribbons[bt] && "Earned"),
          title: dt(tt.titleKey)
        }, tt.className)))]
      })
    }

    function nW(tt) {
      let {
        letGoShown: jt,
        haloShown: bt
      } = tt;
      const {
        t: dt
      } = (0, Jq.J)();
      return (0, pq.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, pq.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: dt("skyblockGame:reachLogMarks"),
          children: [(0, pq.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), dt("skyblockGame:reachLogLegendMarks")]
        }), IW(jt).map((tt => (0, pq.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: dt(tt.titleKey),
          children: [(0, pq.jsx)("span", {
            className: qq()("SkyblockReachLogRibbon", tt.className, "Earned")
          }), dt(tt.legendKey)]
        }, tt.className))), (0, pq.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: dt("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, pq.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), dt("skyblockGame:reachLogLegendGlimmer")]
        }), bt && (0, pq.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: dt("skyblockGame:reachLogHaloTitle"),
          children: [(0, pq.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), dt("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function oW(tt) {
      let {
        returner: jt
      } = tt;
      return (0, pq.jsxs)("div", {
        className: qq()("SkyblockReachLogReturner", jt.back && "Back"),
        children: [(0, pq.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, pq.jsx)(aq.d, {
            itemName: jt.itemName,
            amount: 0
          })
        }), (0, pq.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: jt.line
        })]
      })
    }

    function rW(tt) {
      let {
        fish: jt,
        letGoShown: bt
      } = tt;
      const {
        t: dt
      } = (0, Jq.J)();
      return (0, pq.jsxs)("li", {
        className: qq()("SkyblockReachLogCard", jt.caught ? "Caught" : "Unknown", jt.marks >= 3 && "GoldCard", jt.fresh && "Fresh", jt.visitor && "Visitor"),
        children: [jt.visitor && (0, pq.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: dt("skyblockGame:reachLogVisitor")
        }), jt.fresh && Array.from({
          length: 4
        }, ((tt, jt) => (0, pq.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, jt))), (0, pq.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [jt.halo && (0, pq.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: dt("skyblockGame:reachLogHaloTitle")
          }), (0, pq.jsx)(aq.d, {
            itemName: jt.itemName,
            amount: 0
          }), jt.glimmer && (0, pq.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: dt("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, pq.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: jt.name
        }), (0, pq.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: jt.chance
        }), (0, pq.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: jt.best
        }), (0, pq.jsx)(TW, {
          fish: jt,
          letGoShown: bt
        })]
      })
    }

    function iW(tt) {
      let {
        page: jt,
        letGoShown: bt,
        hiddenWaters: dt
      } = tt;
      const {
        t: qt
      } = (0, Jq.J)();
      return jt.awake ? (0, pq.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: jt.fish.map((tt => (0, pq.jsx)(rW, {
          fish: tt,
          letGoShown: bt
        }, tt.itemName)))
      }) : (0, pq.jsxs)(pq.Fragment, {
        children: [(0, pq.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: qt("skyblockGame:reachLogAsleep")
        }), (0, pq.jsx)(CW, {
          view: dt,
          island: jt.id
        })]
      })
    }

    function RW(tt) {
      var jt, bt;
      let {
        controller: dt,
        regulars: qt,
        hiddenWaters: Kt
      } = tt;
      const Wt = (0, Vq.j)(Jd, dt.getSnapshot()),
        Dt = function(tt) {
          return (0, Vq.j)(ud, tt.getSnapshot())
        }(Kt),
        Qt = (0, Vq.j)(Gd, qt.getSnapshot()),
        {
          t: Ct
        } = (0, Jq.J)(),
        Jt = Yq();
      if (!Wt.enabled) return null;
      const Vt = null !== (jt = Wt.pages.find((tt => tt.id === Wt.selected))) && void 0 !== jt ? jt : null;
      return (0, pq.jsx)(zq.b, {
        show: Wt.open,
        close: dt.dismiss,
        togglePointerLock: !1,
        className: qq()("SkyblockSkillsOverlay", Qt.open && "SkyblockReachLogUnderLedger"),
        children: (0, pq.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: Jt,
          onKeyDown: Bq,
          children: [(0, pq.jsx)(DW, {
            island: null !== (bt = null === Vt || void 0 === Vt ? void 0 : Vt.id) && void 0 !== bt ? bt : null
          }), (0, pq.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, pq.jsxs)("div", {
              children: [(0, pq.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: Ct("skyblockGame:reachLogTitle")
              }), (0, pq.jsx)("p", {
                children: Ct("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, pq.jsx)(QW, {
              view: Dt
            }), (0, pq.jsx)(lq.n, {
              padIgnore: !0,
              onClick: dt.dismiss
            })]
          }), (0, pq.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: Wt.pages.map((tt => {
              const jt = tt.id === Wt.selected,
                bt = tt.fish.some((tt => tt.fresh));
              return (0, pq.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": jt,
                "data-pad-tab": !0,
                "data-pad-selected": jt ? "true" : void 0,
                className: qq()("SkyblockReachLogTab", `Island-${tt.id}`, jt && "Selected", !tt.awake && "Asleep", tt.gold && "GoldPage", bt && "HasNews"),
                onClick: () => {
                  dt.selectPage(tt.id)
                },
                children: [(0, pq.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: tt.name
                }), tt.awake && (0, pq.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: Ct("skyblockGame:reachLogCaughtCount", {
                    caught: tt.caught,
                    total: tt.total
                  })
                })]
              }, tt.id)
            }))
          }), (0, pq.jsxs)("div", {
            className: qq()("SkyblockReachLogPage", null !== Vt && `Island-${Vt.id}`),
            role: "tabpanel",
            children: [null !== Vt && (0, pq.jsx)(iW, {
              page: Vt,
              letGoShown: Wt.letGoShown,
              hiddenWaters: Dt
            }), !0 === (null === Vt || void 0 === Vt ? void 0 : Vt.awake) && null !== Vt.returner && (0, pq.jsx)(oW, {
              returner: Vt.returner
            }), !0 === (null === Vt || void 0 === Vt ? void 0 : Vt.awake) && (0, pq.jsx)(bW, {
              controller: qt,
              island: Vt.id
            })]
          }), (0, pq.jsx)("footer", {
            className: qq()("SkyblockReachLogFooter", null !== Vt && `Island-${Vt.id}`, !0 === (null === Vt || void 0 === Vt ? void 0 : Vt.gold) && "GoldPage"),
            children: !0 === (null === Vt || void 0 === Vt ? void 0 : Vt.gold) ? (0, pq.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: Ct("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, pq.jsxs)(pq.Fragment, {
              children: [(0, pq.jsx)(nW, {
                letGoShown: Wt.letGoShown,
                haloShown: !0 === (null === Vt || void 0 === Vt ? void 0 : Vt.fish.some((tt => tt.halo)))
              }), (0, pq.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: Ct("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var zW = bt(5624);

    function lW(tt) {
      let {
        conversation: jt,
        completedLabel: bt
      } = tt;
      return (0, pq.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, pq.jsxs)("header", {
          children: [(0, pq.jsx)("h3", {
            children: jt.questName
          }), jt.completed && (0, pq.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: bt
          })]
        }), jt.lines.map((tt => (0, pq.jsx)(zW.c, {
          display: tt.display
        }, tt.key)))]
      })
    }

    function BW(tt) {
      let {
        controller: jt
      } = tt;
      const {
        t: bt
      } = (0, Jq.J)(), dt = (0, Vq.j)(Xd, jt.getSnapshot()), qt = Yq();
      if (!dt.enabled) return null;
      const Kt = !dt.loading && 0 === dt.conversations.length;
      return (0, pq.jsx)(zq.b, {
        show: dt.open,
        close: jt.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, pq.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: qt,
          onKeyDown: Bq,
          children: [(0, pq.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, pq.jsxs)("div", {
              children: [(0, pq.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: bt("skyblockDialogue:title")
              }), (0, pq.jsx)("p", {
                children: bt("skyblockDialogue:intro")
              })]
            }), (0, pq.jsx)(lq.n, {
              padIgnore: !0,
              onClick: jt.dismiss
            })]
          }), (0, pq.jsxs)("div", {
            className: qq()("SkyblockDialogueBody", {
              SingleColumn: null !== dt.questFocus || 0 === dt.characters.length
            }),
            children: [null === dt.questFocus && dt.characters.length > 0 && (0, pq.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: dt.characters.map((tt => (0, pq.jsx)(lq.f, {
                className: qq()("SkyblockDialogueCharacter", {
                  Selected: tt.selected
                }),
                onClick: () => {
                  jt.selectCharacter(tt.id)
                },
                children: (0, pq.jsx)(Qq.b, {
                  text: tt.styling
                })
              }, tt.id)))
            }), (0, pq.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== dt.questFocus && (0, pq.jsx)(lq.f, {
                className: "SkyblockDialogueBack",
                onClick: jt.showCharacters,
                children: bt("skyblockDialogue:allCharacters")
              }), dt.loading && (0, pq.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: bt("skyblockDialogue:loading")
              }), Kt && (0, pq.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: bt(null === dt.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), dt.conversations.map((tt => (0, pq.jsx)(lW, {
                conversation: tt,
                completedLabel: dt.completedLabel
              }, tt.questId)))]
            })]
          })]
        })
      })
    }

    function YW(tt) {
      let {
        controller: jt
      } = tt;
      const bt = (0, Vq.j)(kd, jt.getSnapshot()),
        {
          t: dt
        } = (0, Jq.J)(),
        qt = Yq();
      return bt.enabled ? (0, pq.jsx)(zq.b, {
        show: bt.open,
        close: jt.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, pq.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: qt,
          onKeyDown: Bq,
          children: [(0, pq.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, pq.jsxs)("div", {
              children: [(0, pq.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: dt("skyblockGame:autographBook")
              }), (0, pq.jsx)("p", {
                children: dt("skyblockGame:autographBookIntro")
              })]
            }), (0, pq.jsx)(lq.n, {
              padIgnore: !0,
              onClick: jt.dismiss
            })]
          }), (0, pq.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, pq.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, pq.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, pq.jsx)("strong", {
                  children: bt.total
                }), (0, pq.jsx)("span", {
                  children: dt("skyblockGame:autographTotal")
                })]
              }), (0, pq.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, pq.jsx)("strong", {
                  children: bt.rankTotal
                }), (0, pq.jsx)("span", {
                  children: dt("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === bt.entries.length ? (0, pq.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: dt("skyblockGame:autographBookEmpty")
            }) : (0, pq.jsx)("ul", {
              className: "SkyblockAutographList",
              children: bt.entries.map((tt => (0, pq.jsxs)("li", {
                className: qq()("SkyblockAutograph", {
                  Ranked: null !== tt.rank
                }),
                style: null === tt.rank ? void 0 : {
                  color: tt.rank.colour
                },
                children: [null !== tt.rank && (0, pq.jsx)(gq.d, {
                  className: "SkyblockAutographRankIcon",
                  name: tt.rank.icon,
                  kit: (0, gq.h)(tt.rank.icon)
                }), (0, pq.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, pq.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: tt.name
                  }), (0, pq.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== tt.rank && (0, pq.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: tt.rank.label
                    }), (0, pq.jsx)("span", {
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
    const NW = (0, Yt.memo)((function(tt) {
        let {
          controller: jt
        } = tt;
        return (0, pq.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: jt.display.mountWaypoint,
          children: [(0, pq.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, pq.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, pq.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, pq.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, pq.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, pq.jsx)("span", {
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

    function OW(tt) {
      return "next" === tt.phase ? "\u2192" : vW[tt.kind]
    }
    const SW = (0, Yt.memo)((function(tt) {
      let {
        controller: jt,
        display: bt
      } = tt;
      const dt = (0, Vq.j)(Ej, jt.getNotificationSnapshot()),
        [qt, Kt] = (0, Yt.useState)(!1);
      return (0, Vq.g)("qteStateUpdated", (tt => {
        Kt(tt.isActive)
      })), (0, pq.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (qt ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [dt && (0, pq.jsxs)("div", {
          className: `SkyblockQuestNotification ${dt.kind} ${dt.phase}`,
          style: {
            "--quest-notification-duration": `${dt.durationMs}ms`,
            ...dt.accent && {
              "--quest-notification-accent": dt.accent
            }
          },
          children: [(0, pq.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (dt.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, pq.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: OW(dt)
            }), dt.iconItem && (0, pq.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, pq.jsx)(aq.d, {
                itemName: dt.iconItem,
                amount: 0
              })
            })]
          }), (0, pq.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, pq.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: dt.title
            }), (0, pq.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, pq.jsx)(Uq.e, {
                text: dt.name
              })
            }), dt.description && (0, pq.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, pq.jsx)(Uq.e, {
                text: dt.description
              })
            }), dt.reward && (0, pq.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, pq.jsx)(Uq.e, {
                text: dt.reward
              })
            })]
          })]
        }, dt.token), (null === dt || void 0 === dt ? void 0 : dt.waypointNameKey) && (0, pq.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": dt.waypointNameKey,
          "data-notification-token": dt.token,
          ref: bt.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${dt.token}`)]
      })
    }));

    function MW(tt) {
      const jt = parseInt(tt.replace("#", ""), 16);
      return `${jt>>16&255}, ${jt>>8&255}, ${255&jt}`
    }
    const HW = (0, Yt.memo)((function(tt) {
      let {
        controller: jt
      } = tt;
      const {
        t: bt
      } = (0, Jq.J)(), dt = (0, Vq.j)(rb, jt.getSnapshot());
      if (!dt) return null;
      const qt = "arrival" === dt.phase;
      return (0, pq.jsxs)("div", {
        className: qq()("SkyblockPortalTransit", {
          Departure: !qt,
          Arrival: qt
        }),
        style: {
          "--portal-rgb": MW(dt.colour),
          "--portal-duration": `${dt.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, pq.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, pq.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            jt.finishArrival(dt.token)
          }
        }), (0, pq.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, pq.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !qt && (0, pq.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: bt("skyblockGame:portalTransitHeading")
          }), (0, pq.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: bt(dt.zoneNameKey)
          })]
        })]
      }, dt.token)
    }));

    function cW() {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    }

    function sW() {
      const tt = document.querySelector(".SkyblockHudCoins"),
        jt = null === tt || void 0 === tt ? void 0 : tt.getBoundingClientRect();
      return jt && jt.width > 0 ? {
        x: jt.left + Math.min(jt.width, 24) / 2,
        y: jt.top + jt.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function mW(tt) {
      return {
        x: tt.left + tt.width / 2,
        y: tt.top + tt.height / 2
      }
    }

    function eW() {
      var tt;
      const jt = null === (tt = document.querySelector(".HotBar")) || void 0 === tt ? void 0 : tt.getBoundingClientRect();
      return jt && jt.width > 0 ? mW(jt) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function UW(tt) {
      let {
        items: jt,
        origins: bt,
        target: dt
      } = tt;
      return (0, pq.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: jt.map(((tt, jt) => {
          const qt = bt[jt];
          return (0, pq.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${qt.x}px`,
              top: `${qt.y}px`,
              "--item-dx": dt.x - qt.x + "px",
              "--item-dy": dt.y - qt.y + "px",
              "--item-delay": 2e3 + 160 * jt + "ms",
              "--item-flight": "700ms"
            },
            children: (0, pq.jsx)(aq.d, {
              itemName: tt.dailyRewardItemName,
              amount: 0
            })
          }, tt.dailyRewardItemName)
        }))
      })
    }

    function GW(tt, jt) {
      const bt = -Math.PI / 2 + 1.25 * (tt / (jt - 1) * 2 - 1),
        dt = 70 + tt % 3 * 22;
      return {
        x: Math.cos(bt) * dt,
        y: Math.sin(bt) * dt * .7
      }
    }

    function xW(tt) {
      let {
        origin: jt,
        target: bt,
        count: dt
      } = tt;
      const qt = [];
      for (let Kt = 0; Kt < dt; Kt++) {
        const tt = GW(Kt, dt);
        qt.push((0, pq.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${jt.x}px`,
            top: `${jt.y}px`,
            "--coin-bx": `${tt.x}px`,
            "--coin-by": `${tt.y}px`,
            "--coin-dx": bt.x - jt.x + "px",
            "--coin-dy": bt.y - jt.y + "px",
            "--coin-delay": `${Yb(Kt,dt)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, pq.jsx)(aq.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, Kt))
      }
      return (0, pq.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: qt
      })
    }

    function hW(tt) {
      let {
        day: jt
      } = tt;
      const bt = Nt[jt - 1];
      return (0, pq.jsxs)(pq.Fragment, {
        children: [(0, pq.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, pq.jsx)(aq.d, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, Cq.g)(bt.dailyRewardCoins)]
        }), bt.dailyRewardItems.map((tt => (0, pq.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, pq.jsx)(aq.d, {
            itemName: tt.dailyRewardItemName,
            amount: 0
          }), "\xd7", tt.dailyRewardItemAmount]
        }, tt.dailyRewardItemName)))]
      })
    }

    function ZW(tt) {
      let {
        day: jt
      } = tt;
      const bt = Ot(jt);
      return (0, pq.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: Nt.map(((tt, dt) => {
          const qt = dt + 1;
          return (0, pq.jsxs)("li", {
            className: qq()("SkyblockDailyRewardTile", {
              Claimed: qt < jt && qt !== bt,
              Today: qt === jt,
              Tomorrow: qt === bt,
              Jackpot: qt === vt
            }),
            children: [(0, pq.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: qt
            }), (0, pq.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, pq.jsx)(aq.d, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, Cq.g)(tt.dailyRewardCoins)]
            }), tt.dailyRewardItems.map((tt => (0, pq.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, pq.jsx)(aq.d, {
                itemName: tt.dailyRewardItemName,
                amount: 0
              }), "\xd7", tt.dailyRewardItemAmount]
            }, tt.dailyRewardItemName)))]
          }, qt)
        }))
      })
    }

    function PW(tt) {
      let {
        view: jt
      } = tt;
      const {
        t: bt
      } = (0, Jq.J)(), dt = (0, Yt.useRef)(null), qt = (0, Yt.useRef)(null), [Kt, Wt] = (0, Yt.useState)(null);
      (0, Yt.useLayoutEffect)((() => {
        var tt;
        const jt = null === (tt = dt.current) || void 0 === tt ? void 0 : tt.getBoundingClientRect();
        if (jt) {
          var bt, Kt;
          const tt = Array.from(null !== (bt = null === (Kt = qt.current) || void 0 === Kt ? void 0 : Kt.children) && void 0 !== bt ? bt : [], (tt => mW(tt.getBoundingClientRect())));
          Wt({
            origin: mW(jt),
            target: sW(),
            itemOrigins: tt,
            itemTarget: eW()
          })
        }
      }), []);
      const Dt = Ot(jt.day),
        Qt = function(tt, jt) {
          const [bt, dt] = (0, Yt.useState)((() => cW() ? tt : 0));
          return (0, Yt.useEffect)((() => {
            if (cW()) return;
            const bt = performance.now();
            let qt = 0;
            const Kt = Wt => {
              const Dt = Math.min(Math.max((Wt - bt) / jt, 0), 1);
              dt(Math.round(tt * (1 - (1 - Dt) ** 3))), Dt < 1 && (qt = requestAnimationFrame(Kt))
            };
            return qt = requestAnimationFrame(Kt), () => {
              cancelAnimationFrame(qt)
            }
          }), [tt, jt]), bt
        }(jt.coins, 450);
      return (0, pq.jsxs)("div", {
        className: qq()("SkyblockDailyReward", {
          Jackpot: jt.day === vt
        }),
        style: {
          "--daily-duration": `${jt.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, pq.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, pq.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, pq.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, pq.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: bt("skyblockGame:dailyRewardTitle")
            }), (0, pq.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: bt("skyblockGame:dailyRewardDay", {
                day: String(jt.day)
              })
            })]
          }), (0, pq.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: dt,
            children: [(0, pq.jsx)(aq.d, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, pq.jsxs)("span", {
              children: ["+", (0, Cq.g)(Qt)]
            })]
          }), jt.items.length > 0 && (0, pq.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: qt,
            children: jt.items.map((tt => (0, pq.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, pq.jsx)(aq.d, {
                itemName: tt.dailyRewardItemName,
                amount: 0
              }), "\xd7", tt.dailyRewardItemAmount]
            }, tt.dailyRewardItemName)))
          }), (0, pq.jsx)(ZW, {
            day: jt.day
          }), (0, pq.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [bt("skyblockGame:dailyRewardComeBack"), (0, pq.jsx)(hW, {
              day: Dt
            })]
          })]
        }), null !== Kt && (0, pq.jsx)(xW, {
          origin: Kt.origin,
          target: Kt.target,
          count: jt.flyingCoins
        }), null !== Kt && Kt.itemOrigins.length === jt.items.length && (0, pq.jsx)(UW, {
          items: jt.items,
          origins: Kt.itemOrigins,
          target: Kt.itemTarget
        })]
      })
    }
    const uW = (0, Yt.memo)((function(tt) {
        let {
          controller: jt
        } = tt;
        const bt = (0, Vq.j)(zb, jt.getSnapshot());
        return bt ? (0, pq.jsx)(PW, {
          view: bt
        }, bt.token) : null
      })),
      gW = "Gold Coin";

    function XW(tt) {
      return 650 + 220 * tt
    }

    function EW(tt) {
      return {
        "--letter-delay": `${XW(tt)}ms`,
        "--letter-land": `${XW(tt)+300}ms`
      }
    }

    function FW(tt) {
      let {
        letterCount: jt
      } = tt;
      return (0, pq.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, pq.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, pq.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, pq.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: jt
        }, ((tt, jt) => (0, pq.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: EW(jt),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, jt)))]
      })
    }

    function yW(tt) {
      var jt, bt, dt;
      let {
        letter: qt,
        index: Kt
      } = tt;
      const {
        t: Wt
      } = (0, Jq.J)(), Dt = null !== (jt = null === (bt = qt.items[0]) || void 0 === bt ? void 0 : bt.itemName) && void 0 !== jt ? jt : gW;
      return (0, pq.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: EW(Kt),
        children: [(0, pq.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, pq.jsx)(aq.d, {
            itemName: Dt,
            amount: 0
          })
        }), (0, pq.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: Wt(qt.reasonKey, null !== (dt = qt.reasonParams) && void 0 !== dt ? dt : void 0)
        }), (0, pq.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [qt.coins > 0 && (0, pq.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, pq.jsx)(aq.d, {
              itemName: gW,
              amount: 0
            }), "+", (0, Cq.g)(qt.coins)]
          }), qt.items.map(((tt, jt) => (0, pq.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, pq.jsx)(aq.d, {
              itemName: tt.itemName,
              amount: 0
            }), tt.label, " \xd7", tt.amount]
          }, jt)))]
        })]
      })
    }

    function LW(tt) {
      let {
        view: jt
      } = tt;
      const {
        t: bt
      } = (0, Jq.J)();
      return (0, pq.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${jt.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${XW(jt.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, pq.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, pq.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, pq.jsx)(FW, {
              letterCount: jt.letters.length
            }), (0, pq.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: bt("skyblockGame:mailboxTitle")
            })]
          }), (0, pq.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: jt.letters.map(((tt, jt) => (0, pq.jsx)(yW, {
              letter: tt,
              index: jt
            }, jt)))
          }), jt.more > 0 && (0, pq.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: bt("skyblockGame:mailboxMore", {
              count: String(jt.more)
            })
          })]
        })
      })
    }
    const kW = (0, Yt.memo)((function(tt) {
      let {
        controller: jt
      } = tt;
      const bt = (0, Vq.j)(vb, jt.getSnapshot());
      return bt ? (0, pq.jsx)(LW, {
        view: bt
      }, bt.token) : null
    }));

    function fW(tt) {
      let {
        controller: jt
      } = tt;
      const {
        t: bt
      } = (0, Jq.J)(), dt = (0, Vq.j)(Rd, jt.getSnapshot());
      if (null === dt) return null;
      const qt = dt.fullSet ? "empty" === dt.fuelState ? {
        text: bt("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: bt("skyblockGame:magmawardHudFullSet", {
          worn: String(dt.wornCount)
        }),
        tone: "partial"
      };
      return (0, pq.jsx)(Wq.f, {
        placement: "statBars",
        children: (0, pq.jsxs)("div", {
          className: qq()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${dt.fuelState}`, {
            "SkyblockMagmawardHud-partial": !dt.fullSet,
            "SkyblockMagmawardHud-armed": dt.fullSet && "empty" !== dt.fuelState
          }),
          children: [null !== dt.flare && (0, pq.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${dt.flare}`
          }, `flare:${dt.flareToken}`), (0, pq.jsx)("div", {
            className: qq()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: dt.setLit
            }),
            children: dt.pieces.map(((tt, jt) => (0, pq.jsx)("div", {
              className: qq()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: tt.worn,
                SkyblockMagmawardPieceJustWorn: tt.justWorn
              }),
              children: (0, pq.jsx)(aq.d, {
                itemName: tt.itemName,
                amount: 0
              })
            }, `${jt}:${tt.wornToken}`)))
          }, `pieces:${dt.setLitToken}`), (0, pq.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, pq.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, pq.jsxs)("div", {
              className: qq()("SkyblockMagmawardFuelCounter", dt.pulse && `SkyblockMagmawardFuelCounter-${dt.pulse}`),
              children: [(0, pq.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, pq.jsx)(aq.d, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, pq.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: dt.fuel
              })]
            }, `counter:${dt.pulseToken}`), "burn" === dt.pulse && (0, pq.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${dt.pulseToken}`)]
          }), qt && (0, pq.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${qt.tone} SmallTextBold`,
            children: qt.text
          })]
        })
      })
    }

    function wW(tt) {
      let {
        controller: jt
      } = tt;
      const {
        t: bt,
        selectedLanguage: dt
      } = (0, Jq.J)(), qt = (0, Vq.j)(ld, jt.getSnapshot());
      return null === qt ? null : (0, pq.jsx)(Wq.f, {
        placement: "statBars",
        children: (0, pq.jsxs)("div", {
          className: qq()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: qt.inRange
          }),
          style: {
            "--glowtide-colour": qt.colour
          },
          "aria-label": bt("skyblockGame:glowtideChipLabel"),
          children: [(0, pq.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), qt.inRange ? (0, pq.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: bt("skyblockGame:glowtideChipInRange")
          }, `call:${qt.inRangeToken}`) : (0, pq.jsxs)(pq.Fragment, {
            children: [(0, pq.jsx)("div", {
              ref: jt.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, pq.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: bt("skyblockGame:waypointDistance", {
                distance: zt(qt.distance, dt.code)
              })
            })]
          })]
        })
      })
    }

    function AW(tt) {
      let {
        controller: jt
      } = tt;
      const {
        t: bt
      } = (0, Jq.J)(), dt = (0, Vq.j)(Yd, jt.getSnapshot());
      return null === dt ? null : (0, pq.jsx)(Wq.f, {
        placement: "statBars",
        children: (0, pq.jsxs)("div", {
          className: qq()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: dt.full
          }),
          "aria-label": bt("skyblockGame:glowMeterLabel", {
            fill: String(dt.fill),
            EJ: String(dt.EJ)
          }),
          children: [dt.burst && (0, pq.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${dt.burstToken}`), (0, pq.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, pq.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${dt.ratio})`
              }
            }), dt.gained && (0, pq.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${dt.gainToken}`), dt.full && Array.from({
              length: 5
            }, ((tt, jt) => (0, pq.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, jt)))]
          }), dt.full && dt.rares.map((tt => (0, pq.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, pq.jsx)(aq.d, {
              itemName: tt,
              amount: 0
            })
          }, tt))), dt.ready && (0, pq.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, pq.jsx)("span", {
              children: bt("skyblockGame:glowMeterReady")
            })
          }, `ready:${dt.fullToken}`)]
        })
      })
    }

    function tD(tt) {
      let {
        controller: jt
      } = tt;
      const {
        t: bt
      } = (0, Jq.J)(), dt = (0, Vq.j)(vd, jt.getSnapshot());
      if (null === dt) return null;
      const qt = "waiting" === dt.phase,
        Kt = {
          animationDuration: `${dt.waitMs}ms`,
          animationDelay: -dt.elapsedMs + "ms"
        },
        Wt = qt ? void 0 : {
          animationDuration: `${dt.waitMs}ms`
        };
      return (0, pq.jsxs)("div", {
        className: qt ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [qt && (0, pq.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((tt, jt) => (0, pq.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, jt))), (0, pq.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: Kt
          }), (0, pq.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, pq.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, pq.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: Kt
            })]
          }), (0, pq.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, pq.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: Wt,
          children: bt(dt.line)
        }, dt.lineIndex)]
      }, dt.token)
    }

    function jD(tt) {
      let {
        chart: jt,
        showHere: bt,
        className: dt
      } = tt;
      return (0, pq.jsx)("div", {
        className: qq()("SkyblockTideChartGrid", dt, null !== jt.pictureName && "Complete"),
        "aria-hidden": "true",
        children: jt.cells.map(((tt, dt) => {
          const qt = 0 !== (jt.pulseCells & 1 << dt),
            Kt = jt.castCell === dt;
          return (0, pq.jsx)("span", {
            className: qq()("SkyblockTideChartCell", `Cell-${tt}`, qt && "Pulse", Kt && "Cast", bt && jt.hereCell === dt && "Here")
          }, `${dt}:${qt?`p${jt.pulseToken}`:""}:${Kt?`c${jt.castToken}`:""}`)
        }))
      })
    }

    function bD(tt) {
      let {
        controller: jt
      } = tt;
      const bt = (0, Vq.j)(Sd, jt.getSnapshot()),
        {
          t: dt
        } = (0, Jq.J)(),
        qt = bt.chip;
      if (!bt.enabled || null === qt) return null;
      const Kt = dt("skyblockGame:tideChartsChipLabel", {
        island: qt.islandName,
        lit: String(qt.lit),
        ink: String(qt.ink)
      });
      return (0, pq.jsx)(Wq.f, {
        placement: "statBars",
        children: (0, pq.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: qq()("SkyblockTideChartsChip", bt.open && "Open", null !== qt.pictureName && "Complete"),
          "aria-label": Kt,
          title: Kt,
          onMouseDown: tt => {
            tt.preventDefault()
          },
          onClick: jt.toggle,
          children: [(0, pq.jsx)(jD, {
            chart: qt,
            showHere: !1,
            className: "Mini"
          }), (0, pq.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [qt.lit, "/", qt.ink]
          })]
        })
      })
    }

    function dD(tt) {
      let {
        controller: jt
      } = tt;
      const bt = (0, Vq.j)(Sd, jt.getSnapshot()),
        {
          t: dt
        } = (0, Jq.J)(),
        qt = Yq(),
        Kt = bt.card;
      return bt.enabled && null !== Kt ? (0, pq.jsx)(zq.b, {
        show: bt.open,
        close: jt.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, pq.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: qt,
          onKeyDown: Bq,
          children: [(0, pq.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, pq.jsxs)("div", {
              children: [(0, pq.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: dt("skyblockGame:tideChartsTitle")
              }), (0, pq.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: dt("skyblockGame:tideChartsIntro")
              })]
            }), (0, pq.jsx)(lq.n, {
              padIgnore: !0,
              ariaLabel: dt("skyblockGame:tideChartsClose"),
              onClick: jt.dismiss
            })]
          }), bt.tabs.length > 1 && (0, pq.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": dt("skyblockGame:tideChartsIslands"),
            children: bt.tabs.map((tt => (0, pq.jsx)("button", {
              type: "button",
              className: qq()("SkyblockTideChartsTab", tt.selected && "Selected"),
              "aria-pressed": tt.selected,
              onClick: () => {
                jt.ap(tt.island)
              },
              children: tt.name
            }, tt.island)))
          }), (0, pq.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, pq.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": Kt.gridLabel,
              children: (0, pq.jsx)(jD, {
                chart: Kt,
                showHere: !0,
                className: "Large"
              })
            }), (0, pq.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, pq.jsx)("h3", {
                children: Kt.islandName
              }), (0, pq.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: Kt.litText
              }), null === Kt.pictureName ? (0, pq.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: dt("skyblockGame:tideChartsPictureHidden")
              }) : (0, pq.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: dt("skyblockGame:tideChartsPictureRevealed", {
                  picture: Kt.pictureName
                })
              }, Kt.pictureName), (0, pq.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, pq.jsxs)("li", {
                  children: [(0, pq.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), dt("skyblockGame:tideChartsLegendLit")]
                }), (0, pq.jsxs)("li", {
                  children: [(0, pq.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), dt("skyblockGame:tideChartsLegendClear")]
                }), null !== Kt.hereCell && (0, pq.jsxs)("li", {
                  children: [(0, pq.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), dt("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, pq.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, pq.jsx)("span", {
                  children: bt.turnsText
                }), (0, pq.jsx)("span", {
                  children: bt.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function qD(tt) {
      var jt;
      let {
        controller: bt
      } = tt;
      const {
        selectedLanguage: dt
      } = (0, Jq.J)(), qt = dt.code;
      (0, Yt.useEffect)((() => {
        bt.setTranslator(((tt, jt) => (0, Jq.D)(qt, tt, jt)), qt, ((tt, jt) => (0, Jq.w)(qt, tt, jt)))
      }), [bt, qt]);
      const Kt = (0, Vq.j)(Ct, bt.map.getSnapshot()),
        {
          openInGameMenuName: Wt
        } = (0, Kq.m)(["openInGameMenuName"]);
      return (0, pq.jsxs)(pq.Fragment, {
        children: [(0, pq.jsx)(SW, {
          controller: bt.quests,
          display: bt.navigation.display
        }), Kt.enabled && !Wt && (0, pq.jsx)(sq, {
          controller: bt.navigation
        }), (0, pq.jsx)(Iq, {
          controller: bt,
          minimap: Kt.enabled && (null === (jt = Kt.presentation) || void 0 === jt ? void 0 : jt.minimap) && (0, pq.jsx)(cq, {
            view: Kt.presentation.minimap,
            navigation: bt.navigation,
            controller: bt.map
          }),
          children: (0, pq.jsx)(uq, {
            controller: bt.quests,
            surface: "hud"
          })
        }), (0, pq.jsx)(NW, {
          controller: bt.navigation
        }), (0, pq.jsx)(HW, {
          controller: bt.portalTransit
        }), (0, pq.jsx)(uW, {
          controller: bt.dailyReward
        }), (0, pq.jsx)(kW, {
          controller: bt.mailbox
        }), (0, pq.jsx)(fW, {
          controller: bt.magmaward
        }), (0, pq.jsx)(wW, {
          controller: bt.glowtide
        }), (0, pq.jsx)(PK, {
          controller: bt.passage
        }), (0, pq.jsx)(bD, {
          controller: bt.tideCharts
        }), (0, pq.jsx)(AW, {
          controller: bt.glowMeter
        }), (0, pq.jsx)(AK, {
          controller: bt.reachLog
        }), (0, pq.jsx)(tD, {
          controller: bt.hushWait
        }), (0, pq.jsx)(LK, {
          controller: bt.lampLight
        }), (0, pq.jsx)(mq, {
          controller: bt.skills,
          surface: "hud"
        })]
      })
    }

    function KD(tt) {
      let {
        controller: jt
      } = tt;
      return (0, pq.jsxs)(pq.Fragment, {
        children: [(0, pq.jsx)(Hq, {
          controller: jt.map,
          navigation: jt.navigation
        }), (0, pq.jsx)(mq, {
          controller: jt.skills,
          surface: "menu"
        }), (0, pq.jsx)(uq, {
          controller: jt.quests,
          surface: "menu"
        }), (0, pq.jsx)(lK, {
          controller: jt.dungeons
        }), (0, pq.jsx)(NK, {
          controller: jt.collections
        }), (0, pq.jsx)(SK, {
          controller: jt.questGraph
        }), (0, pq.jsx)(mK, {
          controller: jt.forge
        }), (0, pq.jsx)(hK, {
          controller: jt.smuggler
        }), (0, pq.jsx)(fK, {
          controller: jt.keepersChair,
          lampLight: jt.lampLight
        }), (0, pq.jsx)(RW, {
          controller: jt.reachLog,
          regulars: jt.regulars,
          hiddenWaters: jt.hiddenWaters
        }), (0, pq.jsx)(dW, {
          controller: jt.regulars
        }), (0, pq.jsx)(gK, {
          controller: jt.passage
        }), (0, pq.jsx)(dD, {
          controller: jt.tideCharts
        }), (0, pq.jsx)(BW, {
          controller: jt.dialogue
        }), (0, pq.jsx)(YW, {
          controller: jt.autographs
        })]
      })
    }
    var WD = bt(37816);
    const DD = eb + ub;

    function aD(tt, jt) {
      const bt = [{
        sound: "rpgKnifeSlice1",
        beat: eb,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: eb,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: eb,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: eb,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: eb,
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
        ap: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: DD + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        ap: !0,
        beat: DD + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: DD + 60,
        lead: 180,
        volume: .5 + .06 * tt,
        rate: .82 + .07 * tt
      }];
      return tt >= 4 && bt.push({
        sound: "exp_levelup",
        beat: DD + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), jt && bt.push({
        sound: "trumpetFlare",
        beat: DD + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), bt.push({
        sound: "harp_pling",
        beat: Ub,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), bt
    }
    class QD {
      constructor(tt) {
        this.deps = tt, this.pending = new Map, this.localHook = null
      }
      hookWaiting(tt, jt) {
        this.pending.delete(tt);
        const bt = this.deps.now();
        if (null === jt) {
          var dt;
          if ((null === (dt = this.localHook) || void 0 === dt ? void 0 : dt.hookId) === tt) {
            const tt = bt >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(tt)
          }
          return
        }
        const qt = bt + jt;
        this.settle(tt, qt) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(tt, {
          untilMs: bt + 1e3,
          biteAtMs: qt
        }))
      }
      getLocalHook() {
        var tt, jt;
        return null !== (tt = null === (jt = this.localHook) || void 0 === jt ? void 0 : jt.hookId) && void 0 !== tt ? tt : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const tt = this.deps.now();
        for (const [jt, {
            untilMs: bt,
            biteAtMs: dt
          }] of this.pending)(this.settle(jt, dt) || tt > bt) && this.pending.delete(jt)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(tt, jt) {
        const bt = this.deps.getLineOwner(tt);
        if (null === bt) return !1;
        if (!this.deps.isLocalPlayer(bt)) return !0;
        if (this.localHook = {
            hookId: tt,
            biteAtMs: jt
          }, !this.deps.isHushWaiting()) {
          const [jt, bt] = this.deps.getHookPosition(tt);
          this.deps.onCastLanded(jt, bt)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var CD = bt(2957);
    const JD = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      VD = {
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
    class pD {
      constructor(tt) {
        this.deps = tt, this.tell = null
      }
      receiveTell(tt) {
        let {
          biteTellTier: jt
        } = tt;
        this.tell = {
          tier: jt,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(tt) {
        const jt = this.tell;
        if (this.tell = null, !tt) return;
        const bt = null !== jt && this.deps.now() - jt.atMs <= 3e3 ? jt.tier : 0;
        this.deps.vibrate(JD[bt])
      }
      burstAtHook() {
        const tt = this.tell,
          jt = this.deps.getLocalHookPosition();
        null === tt || tt.burst || null === jt || (tt.burst = !0, this.deps.playParticles(function(tt, jt) {
          let [bt, dt, qt] = jt;
          const {
            count: Kt,
            rise: Wt,
            colour: Dt
          } = VD[tt], [Qt, Ct, Jt] = Dt;
          return {
            texture: "glint",
            pos1: [bt - .3, dt, qt - .3],
            pos2: [bt + .3, dt + .2, qt + .3],
            dir1: [-.6, Wt, -.6],
            dir2: [.6, 1.4 * Wt, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: Kt,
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
              minColor: [Qt, Ct, Jt, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [Qt, Ct, Jt, 0],
              maxColor: [Qt, Ct, Jt, 0]
            }],
            blendMode: CD.f.Add,
            hideDist: 48
          }
        }(tt.tier, jt)))
      }
    }
    var ID = bt(1274),
      TD = bt(2065),
      nD = bt(27),
      oD = bt(40162),
      rD = bt(182);
    const iD = rD.e.ao * rD.e.playerEyeToHeightRatio;
    class RD {
      constructor(tt) {
        this.host = tt, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      RJ(tt) {
        this.lava = tt, this.nextUpdateAt = 0
      }
      BJ() {
        var tt;
        const jt = this.host.now();
        if (jt < this.nextUpdateAt) return;
        this.nextUpdateAt = jt + 250;
        const bt = this.host.playerPosition(),
          dt = bt && this.findNearest([bt[0], bt[1] + iD, bt[2]]);
        if (!dt || dt.distance >= 40) return void this.stop();
        const qt = .5 * Math.min(1, (40 - dt.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(qt) : this.loop = this.host.play("lavaFlow", qt, dt.position, 40 + iD, 9, !0), null === (tt = this.loop) || void 0 === tt || tt.setPosition(dt.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var tt;
        null === (tt = this.loop) || void 0 === tt || tt.stop(), this.loop = null
      }
      findNearest(tt) {
        let jt = -1,
          bt = 1 / 0;
        for (let dt = 0; dt < this.lava.length; dt += 3) {
          const qt = this.lava[dt] - tt[0],
            Kt = this.lava[dt + 1] - tt[1],
            Wt = this.lava[dt + 2] - tt[2],
            Dt = qt * qt + Kt * Kt + Wt * Wt;
          Dt < bt && (bt = Dt, jt = dt)
        }
        return jt < 0 ? null : {
          position: [this.lava[jt], this.lava[jt + 1], this.lava[jt + 2]],
          distance: Math.sqrt(bt)
        }
      }
    }
    var zD = bt(2049),
      lD = bt(40165);
    const BD = {
      "Grey Portal": "Gray"
    };
    for (const HD of Vt.Qc) BD[`${HD} Portal`] = HD;
    const YD = Object.keys(BD),
      ND = Object.fromEntries(YD.map((tt => [tt, (0, Vt.X)(Vt.M[`${(0,Vt.He)(BD[tt])}Team`])])));
    Object.fromEntries(YD.map((tt => [tt, Vt.M[`${(0,Vt.He)(BD[tt])}UiText`]])));
    class vD {
      constructor(tt, jt) {
        this.presentation = tt, this.portal = jt, this.unlocked = void 0
      }
      RJ(tt) {
        const jt = !1 === this.unlocked && tt;
        this.unlocked = tt, this.BJ();
        const {
          min: bt,
          max: dt,
          unlockedBlock: qt
        } = this.portal;
        if (jt && this.presentation.hasChunk(...bt)) {
          const [tt, jt, Kt] = ND[qt];
          this.presentation.playParticles({
            pos1: [...bt],
            pos2: dt.map((tt => tt + 1)),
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
              minColor: [tt, jt, Kt, 1],
              maxColor: [Math.min(255, tt + 55), Math.min(255, jt + 55), Math.min(255, Kt + 90), 1]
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
      BJ() {
        var tt;
        const jt = this.unlocked ? this.portal.unlockedBlock : null !== (tt = this.portal.lockedBlock) && void 0 !== tt ? tt : "Light Gray Portal",
          {
            min: bt,
            max: dt
          } = this.portal;
        for (let qt = bt[0]; qt <= dt[0]; qt++)
          for (let tt = bt[1]; tt <= dt[1]; tt++)
            for (let Kt = bt[2]; Kt <= dt[2]; Kt++) this.presentation.hasChunk(qt, tt, Kt) && this.presentation.pB(qt, tt, Kt) !== jt && this.presentation.WG(qt, tt, Kt, jt)
      }
    }
    var OD = bt(40037);
    bt(40021);
    const SD = {
        farming_1: {
          raises: tt => "NPC" === tt.type && "chef" === tt.variation,
          rise: .4
        },
        fishing_1: {
          raises: tt => "Draugr Warper" === tt.type,
          rise: .4
        }
      },
      MD = (tt, jt, bt, qt) => {
        let {
          localPlayerId: Kt
        } = qt;
        const Wt = new bq({
          translate: (tt, jt) => (0, Jq.D)(ID.g.get().getCurrentLanguageCode(), tt, jt),
          translateWithIcons: (tt, jt) => (0, Jq.w)(ID.g.get().getCurrentLanguageCode(), tt, jt),
          setMenuOpen: tt => {
            tt ? (0, Et.A)() : (0, Et.l)()
          },
          dismissMenu: Et.o,
          publishSkills: tt => {
            Ft.k.kC(Zj, tt, !0)
          },
          publishQuests: tt => {
            Ft.k.kC(Xj, tt, !0)
          },
          publishQuestNotification: tt => {
            Ft.k.kC(Ej, tt, !0)
          },
          publishDungeons: tt => {
            Ft.k.kC(Lj, tt, !0)
          },
          publishCollections: tt => {
            Ft.k.kC(nb, tt, !0)
          },
          publishMap: tt => {
            Ft.k.kC(Ct, tt, !0)
          },
          publishHud: tt => {
            Ft.k.kC(Ad, tt, !0)
          },
          publishPortalTransit: tt => {
            Ft.k.kC(rb, tt, !0)
          },
          isLoadingScreenUp: () => Kq.e.get("loadingOverlayVisible"),
          publishDailyReward: tt => {
            Ft.k.kC(zb, tt, !0)
          },
          publishMailbox: tt => {
            Ft.k.kC(vb, tt, !0)
          },
          publishQuestGraph: tt => {
            Ft.k.kC(Sb, tt, !0)
          },
          publishForge: tt => {
            Ft.k.kC(kb, tt, !0)
          },
          publishSmuggler: tt => {
            Ft.k.kC(Ab, tt, !0)
          },
          publishKeepersChair: tt => {
            Ft.k.kC(Qd, tt, !0)
          },
          publishReachLog: tt => {
            Ft.k.kC(Jd, tt, !0)
          },
          publishLampLight: tt => {
            Ft.k.kC(od, tt, !0)
          },
          publishMagmaward: tt => {
            Ft.k.kC(Rd, tt, !0)
          },
          publishGlowtide: tt => {
            Ft.k.kC(ld, tt, !0)
          },
          publishGlowMeter: tt => {
            Ft.k.kC(Yd, tt, !0)
          },
          publishHushWait: tt => {
            Ft.k.kC(vd, tt, !0)
          },
          publishPassage: tt => {
            Ft.k.kC(bd, tt, !0)
          },
          publishTideCharts: tt => {
            Ft.k.kC(Sd, tt, !0)
          },
          publishRegulars: tt => {
            Ft.k.kC(Gd, tt, !0)
          },
          publishHiddenWaters: tt => {
            Ft.k.kC(ud, tt, !0)
          },
          publishDialogue: tt => {
            Ft.k.kC(Xd, tt, !0)
          },
          publishAutographs: tt => {
            Ft.k.kC(kd, tt, !0)
          },
          onDailyRewardStarted: tt => {
            ct.playSound(Kt, tt.day === vt ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (tt, jt) => {
            ct.playSound(Kt, "exp_collect", .35, 1 + .6 * tt / (jt - 1)), Ft.k.kC(lb, tt === jt - 1)
          },
          onDailyRewardItemLanded: tt => {
            ct.playSound(Kt, "pickUp", .6, 1 + .15 * tt)
          },
          onMailboxStarted: () => {
            ct.playSound(Kt, "rpgMetalClick", .6, 1), ct.playSound(Kt, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            ct.sendCommand("skyblockDailyRewardDone")
          },
          journeyStorage: nD.j,
          requestTracking: tt => {
            ct.sendCommand(`quests track ${tt}`)
          },
          requestDungeonEnter: (tt, jt) => {
            ct.sendCommand(`dungeonEnter ${tt} ${jt}`)
          },
          requestQuestJump: tt => {
            ct.sendCommand(`${st} jump ${tt}`)
          },
          requestQuestArrive: (tt, jt) => {
            const bt = `${st} arrive ${tt}`;
            ct.sendCommand(jt ? `${bt} complete` : bt)
          },
          requestForge: tt => {
            let {
              blade: jt,
              guard: bt,
              handle: dt
            } = tt;
            ct.sendCommand(`forge ${jt} ${bt} ${dt}`)
          },
          requestDialogue: () => {
            ct.sendCommand("quests dialogue")
          },
          requestSmuggle: (tt, jt) => {
            ct.sendCommand(`smuggle ${tt} ${jt}`)
          },
          requestKeepersChairAim: tt => {
            ct.sendCommand(`keeperschair-aim ${tt}`)
          },
          requestReachLogOpen: () => {
            ct.sendCommand("reachlog-open")
          },
          requestLampLight: tt => {
            ct.sendCommand(`${tt}`)
          },
          requestTravel: tt => {
            ct.sendCommand(`map travel ${tt.kind} ${tt.id} ${tt.requestId}`)
          }
        });
        let Dt, Qt, Jt, pt, It, it, Rt, zt, lt, Nt, Ot, Mt, Ht, ct, mt = null;
        const xt = SD[null !== bt && void 0 !== bt ? bt : ""],
          Pt = (tt, jt) => {
            null !== xt && void 0 !== xt && xt.raises(jt) && ct.setNametagOffset(tt, xt.rise)
          },
          ut = new pD({
            getLocalHookPosition: () => {
              const tt = Lt.getLocalHook();
              return null !== tt && ct.checkValid(tt) ? ct.zB(tt) : null
            },
            playParticles: tt => {
              ct.playParticleEffect(tt)
            },
            vibrate: tt => {
              yt.d.play("fishBite", tt)
            },
            now: () => performance.now()
          }),
          Lt = new QD({
            getLineOwner: tt => ct.checkValid(tt) ? ct.getLineOwner(tt) : null,
            isLocalPlayer: tt => ct.isLocalPlayer(tt),
            getHookPosition: tt => {
              const [jt, , bt] = ct.zB(tt);
              return [jt, bt]
            },
            isHushWaiting: () => {
              var tt;
              return "waiting" === (null === (tt = Wt.hushWait.getSnapshot()) || void 0 === tt ? void 0 : tt.phase)
            },
            onCastLanded: (tt, jt) => {
              Wt.tideCharts.castLanded(tt, jt)
            },
            onLocalHookSettled: () => {
              ut.onLocalHookSettled()
            },
            onLocalWaitEnded: tt => {
              ut.onLocalWaitEnded(tt)
            },
            now: () => performance.now()
          }),
          kt = new RD({
            now: () => performance.now(),
            playerPosition: () => ct.checkValid(Kt) ? ct.zB(Kt) : null,
            play: (tt, jt, bt, dt, qt, Wt) => ct.playSound(Kt, tt, jt, 1, {
              jd: bt,
              maxHearDist: dt,
              refDistance: qt
            }, Wt)
          }),
          ft = new Map;
        let wt;
        return {
          onCreate: tt => {
            if (ct = tt, mt = new lD.SkyblockEntityFacing(tt, xt ? Pt : null), Wt.portalTransit.resumeArrival(null !== bt && void 0 !== bt ? bt : null), (null !== bt && void 0 !== bt ? bt : dt) === dt) {
              let tt = -1 / 0;
              wt = Ft.k.subscribe("toggleMenu", (jt => {
                const bt = performance.now();
                "inventory|Workbench" !== jt || "cross_to_hub" !== Wt.quests.getTrackedQuestId() || bt - tt < 1e4 || (tt = bt, ct.sendCommand("skyblockWorkbenchOpened"))
              }))
            }
            for (const [dt, qt] of Object.entries(null !== (jt = et[null !== bt && void 0 !== bt ? bt : ""]) && void 0 !== jt ? jt : {})) {
              var jt;
              ft.set(dt, new vD({
                hasChunk: (jt, bt, dt) => tt.isBlockInLoadedChunk(jt, bt, dt),
                pB: (jt, bt, dt) => tt.blockIdToBlockName(tt.getBlockId(jt, bt, dt)),
                WG: (jt, bt, dt, qt) => {
                  tt.WG(jt, bt, dt, qt)
                },
                playParticles: jt => {
                  tt.playParticleEffect(jt)
                }
              }, qt))
            }
            Ht = (0, zD.g)((tt => (0, Nj.g)(tt) ? (0, Nj.d)(tt) : null)), Wt.resolveItemName = (jt, bt) => {
              const dt = tt.getItemStat(Kt, jt, "displayName");
              return dt && "object" === typeof dt && "translationKey" in dt ? bt(dt.translationKey, (0, Jq.u)(dt.params, TD.d.shown)) : "string" === typeof dt ? bt(dt) : jt
            }, Wt.quests.notifications.onShown = tt => {
              "quest" === tt ? ct.playSound(Kt, "magicAccent1", 1, 1) : "skillLevel" === tt ? ct.playSound(Kt, "magicAccent1", 1, .6) : "landmark" === tt ? ct.playSound(Kt, "trumpetFlare", 1, .6) : "npcNote" === tt ? ct.playSound(Kt, "magicAccent2", .8, 1.1) : "started" === tt ? ct.playSound(Kt, (0, WD.e)("bigDrumSwish"), 1, 1) : ct.playSound(Kt, (0, WD.e)("rpgHandleSmallLeather"), 1, 1)
            }, Wt.forge.onPartSelected = () => {
              ct.playSound(Kt, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, Wt.forge.onOpened = () => {
              ! function(tt) {
                tt.preloadSounds(aD(4, !0).map((tt => tt.sound)))
              }(tt)
            }, Wt.forge.onForgeStarted = (jt, bt, dt) => function(tt, jt, bt, dt, qt) {
              const Kt = [],
                Wt = [],
                Dt = bt => {
                  const dt = tt.playSound(jt, bt.ap ? (0, WD.e)(bt.sound) : bt.sound, bt.volume, bt.rate);
                  dt && (Wt.push(dt), void 0 !== bt.cutAfter && Kt.push(setTimeout((() => {
                    dt.fade(dt.getVolume(), 0, 300)
                  }), bt.cutAfter)))
                };
              for (const Qt of aD(bt, dt)) qt ? Kt.push(setTimeout((() => {
                Dt(Qt)
              }), Math.max(0, Qt.beat - Qt.lead / Qt.rate))) : Qt.beat !== eb && "magicAccent2" !== Qt.sound && "trumpetFlare" !== Qt.sound || Dt(Qt);
              return () => {
                for (const tt of Kt) clearTimeout(tt);
                for (const tt of Wt) tt.fade(tt.getVolume(), 0, 120)
              }
            }(tt, Kt, jt, bt, dt), Wt.smuggler.onBought = () => {
              (0, oD.b)(ct, Kt)
            }, Wt.compass.register(new Tt(Wt.map, !0)), Wt.compass.register(new Tt(Wt.map, !1)), Wt.compass.register(new ot(Wt.map)), Wt.compass.register(new rt((() => Wt.quests.getSnapshot().compassTarget)));
            for (const bt of ["enemy", "npc"]) Wt.compass.register(new nt(Wt.map, bt, (jt => tt.checkValid(jt) ? tt.zB(jt) : void 0), (jt => tt.isAlive(jt))))
          },
          onAfterRender: (tt, jt) => {
            const bt = ct.checkValid(Kt) ? ct.zB(Kt) : null;
            Wt.navigation.afterRender(bt, performance.now(), jt), Wt.glowtide.afterRender(bt, jt.cameraHeading), Wt.tideCharts.afterRender(bt), Lt.afterRender()
          },
          onClose: () => {
            var tt, jt, bt, dt, qt, Kt, Ct, Vt, Tt, nt, ot, rt, it, Bt, Yt;
            wt && Ft.k.unsubscribe(wt), null === (tt = Ht) || void 0 === tt || tt(), kt.dispose(), null === (jt = mt) || void 0 === jt || jt.dispose(), Lt.dispose(), Wt.dispose(), null === (bt = Dt) || void 0 === bt || bt(), null === (dt = Qt) || void 0 === dt || dt(), null === (qt = Jt) || void 0 === qt || qt(), null === (Kt = pt) || void 0 === Kt || Kt(), null === (Ct = It) || void 0 === Ct || Ct(), null === (Vt = Rt) || void 0 === Vt || Vt(), null === (Tt = undefined) || void 0 === Tt || Tt(), null === (nt = zt) || void 0 === nt || nt(), null === (ot = lt) || void 0 === ot || ot(), null === (rt = Nt) || void 0 === rt || rt(), null === (it = Ot) || void 0 === it || it(), null === (Bt = undefined) || void 0 === Bt || Bt(), null === (Yt = Mt) || void 0 === Yt || Yt()
          },
          onPlayerChangeBlock: (tt, jt, dt, qt, Dt, Qt) => {
            if (tt === Kt && "Air" === Qt) {
              const tt = ct.getClientOption(Kt, "creative");
              Wt.skills.predictBlock([jt, dt, qt], Dt, tt);
              const Qt = function(tt, jt) {
                  if ("hub" === jt || "farming_1" === jt || "mining_1" === jt) return !ht.has(tt) || "hub" !== jt && "mining_1" !== jt ? Object.hasOwn(Gt, tt) ? Gt[tt] : void 0 : Ut
                }(Dt, bt),
                Ct = ("hub" === bt || "mining_1" === bt) && (Vt.yd.some((tt => tt === Dt)) || Object.hasOwn(Zt, Dt) || "mining_1" === bt && "Block of Coal" === Dt);
              tt || void 0 === Qt && !Ct || ct.WG(jt, dt, qt, null !== Qt && void 0 !== Qt ? Qt : Ut)
            }
          },
          onPlayerAttackEntity: (tt, jt) => {
            if (tt !== Kt || "Player" !== ct.getEntityType(jt)) return;
            const [bt, dt, qt] = ct.zB(jt);
            ct.burstParticlePreset("critical", [bt, dt + 1, qt], 10)
          },
          onChangeBlockFail: tt => {
            for (const {
                oj: jt
              }
              of tt) Wt.skills.rejectBlock(jt)
          },
          onReceivedMessageFromServer: (tt, jt) => {
            if ("skyblockGatedPortal" === tt) {
              var bt;
              const [tt, dt] = jt;
              return void(null === (bt = ft.get(tt)) || void 0 === bt || bt.RJ(dt))
            }
            if ("skyblockDailyReward" === tt) return void Wt.dailyReward.RJ(jt);
            if ("skyblockMailbox" === tt) return void Wt.mailbox.RJ(jt);
            if ("skyblockPortalTransit" === tt) return void Wt.portalTransit.RJ(jt);
            if ("skyblockLava" === tt) return void kt.RJ(jt);
            if ("skyblockForge" === tt) return void Wt.forge.RJ(jt);
            if ("skyblockMagmaward" === tt) return void Wt.magmaward.RJ(jt);
            if ("skyblockGlowtide" === tt) return void Wt.glowtide.RJ(jt);
            if ("skyblockGlowMeter" === tt) return void Wt.glowMeter.RJ(jt);
            if ("skyblockHushWait" === tt) return void Wt.hushWait.RJ(jt);
            if ("skyblockPassage" === tt) {
              const tt = jt;
              return Wt.passage.RJ(tt), Wt.reachLog.receivePassagePhase(tt.passagePhase), Nt ??= (0, Bt.u)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: Wt.passage.show
              }), void Wt.keepersChair.receivePassage({
                keepersChairPassagePhase: tt.passagePhase,
                keepersChairPassageNextPhase: tt.passageNextPhase,
                keepersChairPassageTurnsInMs: tt.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === tt) {
              const tt = jt;
              return Wt.tideCharts.RJ(tt), void(tt.tideCharts.length > 0 && (Ot ??= (0, Bt.u)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: Wt.tideCharts.show
              })))
            }
            if (tt === gt.z) {
              var dt;
              const {
                hookId: tt,
                waiting: bt
              } = jt;
              return void Lt.hookWaiting(tt, null !== (dt = null === bt || void 0 === bt ? void 0 : bt.remainingMs) && void 0 !== dt ? dt : null)
            }
            if ("skyblockBiteTell" === tt) return void ut.receiveTell(jt);
            if ("skyblockSmuggler" === tt) return void Wt.smuggler.RJ(jt);
            if ("skyblockKeepersChair" === tt) return Wt.keepersChair.RJ(jt), void Wt.lampLight.setAtChair(Wt.keepersChair.isAtChair());
            if ("skyblockLampLight" === tt) {
              const tt = jt;
              var qt;
              if (Wt.lampLight.RJ(tt), tt.lampLightReleasing) lt ??= (0, Bt.u)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  Wt.lampLight.setRelease(!1)
                }
              });
              else null === (qt = lt) || void 0 === qt || qt(), lt = void 0;
              return
            }
            if ("skyblockRegulars" === tt) return void Wt.regulars.RJ(jt);
            if ("skyblockHiddenWaters" === tt) return void Wt.hiddenWaters.RJ(jt);
            if ("skyblockReachLog" === tt) return Wt.reachLog.RJ(jt), void(zt ??= (0, Bt.u)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: pd
              },
              onClick: Wt.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === tt) {
              for (const [tt, bt, dt, qt] of jt) ct.WG(tt, bt, dt, qt);
              return
            }
            if ("skyblockHud" === tt) Wt.receiveHud(jt);
            else if ("skyblockMap" === tt) Wt.map.RJ(jt);
            else if (tt === Xt.c) Wt.skills.RJ(jt);
            else if (tt === St && "dialogue" === jt.kind) Wt.dialogue.RJ(jt);
            else if (tt === St) Wt.quests.RJ(jt);
            else if ("skyblockDungeons" === tt) Wt.dungeons.RJ(jt);
            else if ("sbCollections" === tt) Wt.collections.RJ(jt);
            else if ("skyblockQuestGraph" === tt) Wt.questGraph.RJ(jt);
            else {
              if ("skyblockAutographs" !== tt) return;
              Wt.autographs.RJ(jt)
            }
            if (!Qt && Wt.map.getSnapshot().enabled) {
              const tt = (0, Bt.u)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: Wt.map.show
                }),
                jt = (0, Et.E)(Wt.map.show);
              Qt = () => {
                tt(), jt()
              }
            }!Jt && Wt.skills.getSnapshot().enabled && (Jt = (0, Bt.u)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: Wt.skills.show
            })), !Rt && Wt.collections.getSnapshot().enabled && (Rt = (0, Bt.u)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: Wt.collections.show
            })), !pt && Wt.quests.getSnapshot().enabled && (pt = (0, Bt.u)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: Wt.quests.show
            })), !Mt && Wt.autographs.getSnapshot().enabled && (Mt = (0, Bt.u)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: Wt.autographs.show
            }));
            const Kt = Wt.dungeons.getSnapshot().enabled;
            var Ct;
            (Jt || pt || Kt) && it !== Kt && (it = Kt, null === (Ct = It) || void 0 === Ct || Ct(), It = (0, Bt.u)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: OD
              },
              disabled: !Kt,
              panel: !0,
              onClick: Wt.dungeons.show
            }));
            Dt || (Dt = (0, Et.K)((0, Yt.createElement)(qD, {
              controller: Wt
            }), {
              content: (0, Yt.createElement)(KD, {
                controller: Wt
              }),
              onClose: Wt.close
            }))
          },
          BJ: () => {
            var tt;
            for (const jt of ft.values()) jt.BJ();
            kt.BJ(), null === (tt = mt) || void 0 === tt || tt.BJ(), Wt.skills.BJ(), Wt.quests.BJ(), Wt.dailyReward.BJ(), Wt.mailbox.BJ(), Wt.map.BJ()
          }
        }
      }
  },
  40003: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt,
      e: () => qt
    });
    var dt = bt(348);
    const qt = (0, dt.Kb)([0, 0, -1]),
      Kt = [{
        name: "S",
        bearing: (0, dt.Kb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, dt.Kb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: qt
      }, {
        name: "W",
        bearing: (0, dt.Kb)([1, 0, 0])
      }]
  },
  40001: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => qt,
      f: () => Kt
    });
    var dt = bt(40003);

    function qt(tt, jt, bt) {
      return [100 * (bt.mapMaxX - tt) / (bt.mapMaxX - bt.mapMinX), 100 * (jt - bt.mapMinZ) / (bt.mapMaxZ - bt.mapMinZ)]
    }

    function Kt(tt, jt, bt, Kt) {
      const [Wt, Dt] = qt(tt, jt, Kt), Qt = dt.e - bt;
      return {
        rotation: Qt,
        transform: `rotate(${Qt}rad) translate(-${Wt}%, -${Dt}%)`
      }
    }
  },
  37764: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => qt,
      c: () => dt
    });
    const dt = "skyblockSkills",
      qt = "skills_test_gym"
  },
  40053: (tt, jt, bt) => {
    var dt = {
      "./combat_1.png": 40056,
      "./dungeon_crumbling_crypt.png": 40061,
      "./dungeon_frozen_hollow.png": 40066,
      "./dungeon_wildwood_grove.png": 40074,
      "./dungeons.png": 40082,
      "./farming_1.png": 40088,
      "./fishing_1.png": 40093,
      "./hub.png": 40099,
      "./island.png": 40102,
      "./mining_1.png": 40107,
      "./mining_1_bridge.png": 40113,
      "./mining_1_gallery.png": 40120,
      "./mining_1_hollow.png": 40124,
      "./mining_1_village.png": 40127
    };

    function qt(tt) {
      var jt = Kt(tt);
      return bt(jt)
    }

    function Kt(tt) {
      if (!bt.o(dt, tt)) {
        var jt = new Error("Cannot find module '" + tt + "'");
        throw jt.code = "MODULE_NOT_FOUND", jt
      }
      return dt[tt]
    }
    qt.keys = function() {
      return Object.keys(dt)
    }, qt.resolve = Kt, tt.exports = qt, qt.id = 40053
  },
  40056: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  40061: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  40066: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  40074: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  40082: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  40088: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  40093: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  40099: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  40102: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  40107: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  40113: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  40120: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  40124: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  40127: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);