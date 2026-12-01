export const id = 264;
export const ids = [63, 264];
export const modules = {
  41153: (ee, Me, Pe) => {
    var Be = {
      "./combat_1.png": 41161,
      "./dungeon_crumbling_crypt.png": 41163,
      "./dungeon_frozen_hollow.png": 41171,
      "./dungeon_wildwood_grove.png": 41178,
      "./dungeons.png": 41180,
      "./farming_1.png": 41187,
      "./fishing_1.png": 41194,
      "./hub.png": 41199,
      "./island.png": 41204,
      "./mining_1.png": 41207,
      "./mining_1_bridge.png": 41209,
      "./mining_1_gallery.png": 41218,
      "./mining_1_hollow.png": 41222,
      "./mining_1_village.png": 41226
    };

    function fe(ee) {
      var Me = Ee(ee);
      return Pe(Me)
    }

    function Ee(ee) {
      if (!Pe.o(Be, ee)) {
        var Me = new Error("Cannot find module '" + ee + "'");
        throw Me.code = "MODULE_NOT_FOUND", Me
      }
      return Be[ee]
    }
    fe.keys = function() {
      return Object.keys(Be)
    }, fe.resolve = Ee, ee.exports = fe, fe.id = 41153
  },
  41247: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => fe,
      d: () => Ee
    });
    const Be = new WeakMap;

    function fe(ee, Me) {
      return Be.set(ee, Me), ee
    }

    function Ee(ee) {
      var Me;
      return null !== (Me = Be.get(ee)) && void 0 !== Me ? Me : null
    }
  },
  41104: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be
    });
    class Be {
      constructor(ee, Me, Pe) {
        this.cU = ee, this.beforeOpen = Me, this.afterClose = Pe, this.open = !1, this.Jd = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.Jd && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(ee) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(ee)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.Jd = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.Jd || (this.snapshot = this.buildSnapshot(), this.cU(this.snapshot))
      }
    }
  },
  41266: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      SkyblockEntityFacing: () => Qe,
      needsSkyblockEntityFacing: () => Ne
    });
    var Be = Pe(663),
      fe = Pe(3133),
      Ee = Pe(41272);

    function Ne(ee, Me) {
      if (ee.metaInfo === Be.d || "Iron Guardian" === ee.type || "Gold Guardian" === ee.type) return !0;
      if ("Pig" === ee.type) return "sitting" === ee.pose;
      if ("Person" !== ee.meshKind || void 0 === ee.meshOpts) return !1;
      let Pe = null === Me || void 0 === Me ? void 0 : Me.get(ee.meshOpts);
      if (void 0 === Pe) {
        var Ee, Ne;
        const Be = (0, fe.k)(ee);
        Pe = !1, "pig_napoleon" === (null === Be || void 0 === Be || null === (Ee = Be.opts.textures) || void 0 === Ee ? void 0 : Ee.head) ? Pe = !0 : "npc_pig_head" === (null === Be || void 0 === Be || null === (Ne = Be.opts.textures) || void 0 === Ne ? void 0 : Ne.head) && (Pe = "sitting" === Be.opts.pose || "sitting"), Me && (Me.size >= 256 && Me.clear(), Me.set(ee.meshOpts, Pe))
      }
      return "sitting" === Pe ? "sitting" === ee.pose : Pe
    }(0, Ee.f)("skyblock", ((ee, Me) => {
      Me.setFacingTolerance(Ne(ee) ? 0 : null)
    }));
    class Qe {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = ee, this.alsoVisit = Me, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = ee => {
          var Me;
          const Pe = this.api.getEntityInfo(ee);
          Pe && (Ne(Pe, this.meshFacingCache) && (this.api.setFacingTolerance(ee, 0), this.nextFacing.add(ee)), null === (Me = this.alsoVisit) || void 0 === Me || Me.call(this, ee, Pe))
        }
      }
      IK() {
        const {
          api: ee
        } = this, Me = this.nextFacing;
        ee.forEachEntity(this.visit);
        for (const Pe of this.facing) Me.has(Pe) || ee.setFacingTolerance(Pe, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = Me
      }
      dispose() {
        for (const ee of this.facing) this.api.setFacingTolerance(ee, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  41091: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => VQ
    });
    const Be = "island";
    var fe = Pe(41099);

    function Ee(ee, Me, Pe) {
      const Ee = "local" === Me,
        Qe = ee.background,
        Fe = Me => Qe ? (0, fe.e)(Me[0] - ee.mapOrigin[0], Me[2] - ee.mapOrigin[2], Qe.bounds) : [50, 50],
        ge = (ee.insideDungeon ? [] : ee.landmarks).map((ee => {
          var Me, Be;
          return {
            id: ee.id,
            name: Pe(ee.visited && ee.nameKey ? null !== (Me = ee.mapLabelKey) && void 0 !== Me ? Me : ee.nameKey : "skyblockGame:mapUnknown"),
            icon: ee.visited && null !== (Be = ee.icon) && void 0 !== Be ? Be : "unknown",
            visited: ee.visited,
            current: !1,
            position: Fe(ee.position),
            travelKind: "landmark",
            travelId: ee.id
          }
        })),
        Ue = ee.zones.map((Me => {
          var Be;
          return {
            id: Me.id,
            name: Pe(Me.visited && Me.nameKey ? Me.nameKey : "skyblockGame:mapUnknown"),
            icon: Me.visited && null !== (Be = Me.icon) && void 0 !== Be ? Be : "unknown",
            visited: Me.visited,
            current: Me.id === ee.zoneId,
            position: Me.position,
            thumbnail: Me.visited ? Me.id : void 0,
            travelKind: "zone",
            travelId: Me.id
          }
        })),
        Ke = ee.insideDungeon || !Qe ? [] : ee.portals.map((ee => {
          var Me;
          return {
            id: ee.id,
            name: Pe(null !== (Me = ee.nameKey) && void 0 !== Me ? Me : "skyblockGame:mapUnknown"),
            icon: ee.visited ? "dungeons" === ee.destination ? "portal_orange" : "portal" : "unknown",
            visited: ee.visited,
            current: !1,
            position: Fe(ee.position),
            colour: ee.colour,
            travelKind: "zone",
            travelId: ee.destination
          }
        })),
        ke = Ee ? ge : Ue,
        ie = ke.filter((ee => ee.visited)).length,
        de = Qe ? (Qe.bounds.mapMaxX - Qe.bounds.mapMinX) / (Qe.bounds.mapMaxZ - Qe.bounds.mapMinZ) : 2,
        me = Qe ? JSON.stringify([Qe.bounds, ee.mapOrigin]) : "";
      return {
        local: Ee,
        points: ke,
        portals: Ee ? Ke : [],
        progress: ke.length ? Pe("skyblockGame:mapDiscovered", {
          current: String(ie),
          total: String(ke.length)
        }) : null,
        percent: ke.length ? 100 * ie / ke.length : 0,
        canTravel: [...ke, ...Ee ? Ke : []].some((ee => ee.visited && !ee.current)),
        noLandmarks: Ee && !ee.insideDungeon && 0 === ge.length,
        background: Qe ? {
          imageKey: Qe.imageKey,
          fallbackImageKey: ee.zoneId,
          geometryKey: me,
          label: Pe(Qe.labelKey),
          colour: Qe.backgroundColour,
          ratio: de
        } : null,
        connections: Ne(ee.zones),
        minimap: Qe ? {
          imageKey: Qe.imageKey,
          fallbackImageKey: ee.zoneId,
          geometryKey: me,
          label: Pe(Qe.labelKey),
          colour: Qe.backgroundColour,
          caption: Pe(ee.zoneId === Be ? "skyblockGame:zoneIsland" : Qe.labelKey),
          width: (Qe.bounds.mapMaxX - Qe.bounds.mapMinX) / Qe.minimapSpan * 100 + "%",
          height: (Qe.bounds.mapMaxZ - Qe.bounds.mapMinZ) / Qe.minimapSpan * 100 + "%",
          markers: [...ge, ...Ke]
        } : null
      }
    }

    function Ne(ee) {
      const Me = new Set;
      return ee.flatMap((Pe => Pe.connections.flatMap((Be => {
        const fe = ee.find((ee => ee.id === Be)),
          Ee = [Pe.id, Be].sort().join("|");
        return !fe || Me.has(Ee) ? [] : (Me.add(Ee), [{
          id: `${Pe.id}-${Be}`,
          start: Pe.position,
          end: fe.position,
          explored: Pe.visited && fe.visited
        }])
      }))))
    }
    var Qe = Pe(41104);
    class Fe extends Qe.d {}
    const ge = "skyblockMapView";
    class Ue extends Fe {
      constructor(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(ee, Be, fe), this.requestTravel = Me, this.translate = Pe, this.now = Ee, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = ee => {
          this.tab = ee, this.feedbackKey = "", this.emit()
        }, this.travel = (ee, Me) => {
          if (!this.map || this.pending || this.Jd) return;
          const Pe = ("zone" === ee ? this.map.zones : this.map.landmarks).find((ee => ee.id === Me));
          if (Pe) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in Pe && !Pe.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (Pe.visited)
              if ("zone" === ee && Me === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const Pe = ++this.nextRequestId;
                this.pending = {
                  requestId: Pe,
                  expiresAt: this.now() + 1e4
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  kind: ee,
                  id: Me,
                  requestId: Pe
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
      setTranslator(ee) {
        this.translate = ee, this.emit()
      }
      ZK(ee) {
        var Me;
        if (!this.Jd)
          if ("entities" !== ee.kind)
            if ("open" !== ee.kind) {
              var Pe, Be;
              if ("snapshot" === ee.kind)(null === (Pe = ee.snapshot) || void 0 === Pe ? void 0 : Pe.zoneId) !== (null === (Be = this.map) || void 0 === Be ? void 0 : Be.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = ee.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === ee.kind) {
                var fe;
                ee.requestId === (null === (fe = this.pending) || void 0 === fe ? void 0 : fe.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (ee.requestId === (null === (Me = this.pending) || void 0 === Me ? void 0 : Me.requestId)) {
                var Ee;
                this.pending = null, this.feedbackKey = null !== (Ee = ee.errorKey) && void 0 !== Ee ? Ee : "", null === ee.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = ee.entities
      }
      IK() {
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
          presentation: this.map ? Ee(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var Ke = Pe(349);
    const ke = 67.5 * Math.PI / 180;

    function ie(ee, Me) {
      const Pe = Math.abs(ee);
      if (Pe > ke || Me.trackHalfWidth <= 0) return null;
      const Be = Me.trackHalfWidth,
        fe = Me.screenHalfWidth / (Me.tanHalfFovX * Math.max(.5, Math.cos(Me.pitch))),
        Ee = Math.min(Math.atan(.6 * Be / fe), .75 * ke),
        Ne = fe * Math.tan(Ee);
      let Qe;
      if (Pe <= Ee) Qe = fe * Math.tan(Pe);
      else {
        const ee = ke - Ee,
          Me = Math.max(0, fe * ee / (Math.cos(Ee) ** 2 * (Be - Ne)) - 1),
          Fe = (Pe - Ee) / ee;
        Qe = Ne + (Be - Ne) * (1 + Me) * Fe / (1 + Me * Fe)
      }
      return 50 + Math.sign(ee) * Qe * 50 / Be
    }
    class de {
      constructor(ee, Me) {
        this.map = ee, this.visited = Me, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = Me ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const ee = this.map.getSnapshot().map;
        return !ee || ee.insideDungeon ? [] : ee.landmarks.filter((ee => ee.visited === this.visited)).map((ee => {
          var Me, Pe;
          return {
            id: `landmark:${ee.id}`,
            position: ee.position,
            icon: null !== (Me = ee.icon) && void 0 !== Me ? Me : "unknown",
            nameKey: null !== (Pe = ee.nameKey) && void 0 !== Pe ? Pe : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class me {
      constructor(ee, Me, Pe, Be) {
        this.map = ee, this.kind = Me, this.position = Pe, this.alive = Be, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = Me, this.range = "enemy" === Me ? 48 : 64, this.limit = 12
      }
      pI(ee) {
        if ("enemy" !== this.kind || this.alive(ee.WE)) return this.position(ee.WE)
      }
      getPoints() {
        const ee = [];
        for (const Be of this.map.getEntities()) {
          if (Be.kind !== this.kind || "enemy" === this.kind && !this.alive(Be.compassEntityId)) continue;
          const fe = this.position(Be.compassEntityId);
          var Me, Pe;
          if (fe) ee.push({
            id: `${this.kind}:${Be.compassEntityId}`,
            WE: Be.compassEntityId,
            kind: this.kind,
            icon: null !== (Me = Be.icon) && void 0 !== Me ? Me : Be.npcSkin ? `npc_${Be.npcSkin}` : this.kind,
            displayName: Be.displayName,
            position: fe,
            nameKey: null !== (Pe = Be.nameKey) && void 0 !== Pe ? Pe : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return ee
      }
    }
    class Oe {
      constructor(ee) {
        this.map = ee, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const ee = this.map.getSnapshot().map;
        return !ee || ee.insideDungeon ? [] : ee.portals.map((ee => {
          var Me;
          return {
            id: "portal:" + ee.id,
            kind: "portal",
            position: ee.position,
            nameKey: null !== (Me = ee.nameKey) && void 0 !== Me ? Me : "skyblockGame:compassUnvisitedZone",
            icon: ee.visited ? "dungeons" === ee.destination ? "portal_orange" : "portal" : "unknown",
            colour: ee.colour
          }
        }))
      }
    }
    class Re {
      constructor(ee) {
        this.target = ee, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const ee = this.target();
        return ee ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: ee.position,
          nameKey: ee.nameKey
        }] : []
      }
    }

    function ue(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ee.position;
      const fe = Be[0] - Me[0],
        Ee = Be[2] - Me[2];
      return {
        ...ee,
        position: Be,
        offset: Ke.b.computeShortestRotation(Pe, (0, Ke.yb)([fe, 0, Ee])),
        distance: Math.hypot(fe, Be[1] - Me[1], Ee)
      }
    }
    let Ze;

    function Se(ee, Me) {
      var Pe;
      return (null === (Pe = Ze) || void 0 === Pe ? void 0 : Pe.locale) !== Me && (Ze = {
        locale: Me,
        near: new Intl.NumberFormat(Me, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(Me, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (ee < 10 ? Ze.near : Ze.far).format(ee)
    }
    class re {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(ee) {
        return this.providers.set(ee.id, ee), this.refreshAt = 0, () => {
          this.providers.get(ee.id) === ee && (this.providers.delete(ee.id), this.refreshAt = 0)
        }
      }
      frame(ee, Me, Pe) {
        if (Pe >= this.refreshAt) {
          this.refreshAt = Pe + 200, this.candidates = [];
          for (const Me of this.providers.values()) {
            if (!Me.enabled) continue;
            const Pe = Me.getPoints().map((Me => {
              const Pe = Me.position;
              return {
                point: Me,
                distance: Math.hypot(Pe[0] - ee[0], Pe[1] - ee[1], Pe[2] - ee[2])
              }
            })).filter((ee => ee.distance <= Me.range)).sort(((ee, Me) => ee.distance - Me.distance)).slice(0, Me.limit);
            for (const {
                point: ee
              }
              of Pe) this.candidates.push({
              provider: Me,
              point: ee
            })
          }
        }
        const Be = [];
        for (const {
            point: fe,
            provider: Ee
          }
          of this.candidates) {
          if (!Ee.enabled) continue;
          const Pe = Ee.pI ? Ee.pI(fe) : fe.position;
          if (Pe) {
            const Ee = ue(fe, ee, Me, Pe);
            Math.abs(Ee.offset) <= ke && Be.push(Ee)
          }
        }
        return Be
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var Ie = Pe(3551),
      De = Pe(59);
    const be = [{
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
      ve = be.length;

    function ne(ee) {
      return ee >= ve ? 1 : ee + 1
    }
    const Ae = "skyblockQuests",
      ae = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      oe = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function we(ee) {
      let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const Pe = Math.max(0, Math.floor(ee)),
        Be = Math.floor(Pe % 1e3 / 100),
        fe = Math.floor(Pe / 1e3),
        Ee = fe % 60,
        Ne = Math.floor(fe / 60),
        Qe = Ne % 60,
        Fe = Math.floor(Ne / 60),
        ge = ee => ee < 10 ? `0${ee}` : String(ee),
        Ue = Me ? `.${Be}` : "";
      return Fe > 0 ? `${Fe}:${ge(Qe)}:${ge(Ee)}${Ue}` : `${Qe}:${ge(Ee)}${Ue}`
    }
    const Je = "devquests",
      Xe = "none",
      le = {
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
      Ge = "Compressed Messy Stone",
      Ve = {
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
      ye = ["Stone", "Diorite", "Andesite", "Granite"],
      Le = new Set(ye),
      Ce = (Object.keys(Ve), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const We = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function Ye(ee, Me) {
      const Pe = Math.floor(5 * ee / (2 * Me + 1));
      return Math.min(4, Math.max(0, Pe))
    }
    var Te = Pe(1408);
    var xe = Pe(38809);
    var He = Pe(3547),
      qe = Pe(26),
      ze = Pe(10343);
    const pe = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      ce = 1e3;

    function je(ee) {
      return Math.max(0, ee)
    }

    function se(ee) {
      return 1 + .01 * je(ee)
    }

    function he(ee) {
      return 1 + .005 * je(ee)
    }

    function te(ee) {
      return 1 + .005 * je(ee)
    }

    function eM(ee) {
      return .01 * je(ee)
    }

    function MM(ee) {
      return 150 / (150 + je(ee))
    }

    function PM(ee) {
      return 1 + .002 * je(ee)
    }

    function BM(ee) {
      return Math.round(10 * ee) / 10
    }

    function fM(ee, Me) {
      switch (ee) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: BM(100 * (he(Me) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: BM(100 * (se(Me) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: BM(100 * (te(Me) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: BM(100 * eM(Me))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: BM(100 * (1 - MM(Me)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: BM(100 * (PM(Me) - 1))
          }
      }
    }

    function EM(ee) {
      return "farming" === ee ? 200 : 100
    }

    function NM(ee, Me) {
      if (!Number.isSafeInteger(ee) || ee < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const Pe = EM(Me),
        Be = ee => function(ee, Me) {
          return EM(ee) * Me * (Me + 1) / 2
        }(Me, ee);
      let fe = Math.min(ce, Math.floor((Math.sqrt(8 * ee / Pe + 1) - 1) / 2));
      return fe < ce && Be(fe + 1) <= ee ? fe++ : Be(fe) > ee && fe--, {
        totalXp: ee,
        level: fe,
        xpIntoLevel: ee - Be(fe),
        xpForNextLevel: fe === ce ? null : Pe * (fe + 1)
      }
    }
    const QM = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function FM(ee) {
      return QM.has(ee)
    }
    const gM = new Set(Ke.qb);

    function UM(ee) {
      return gM.has(ee)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const KM = {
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
      kM = {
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
      iM = {
        ...kM,
        ...Object.fromEntries(Object.entries(Ce).map((ee => {
          let [Me, Pe] = ee;
          return [Me, 9 * kM[Pe]]
        })))
      },
      dM = {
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
      mM = {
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
    const OM = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      RM = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function uM(ee) {
      return `rgb(${RM[ee].join(", ")})`
    }

    function ZM(ee, Me, Pe) {
      if (!Pe) return ee(Me);
      const Be = {};
      for (const [fe, Ee] of Object.entries(Pe)) Be[fe] = "string" === typeof Ee ? Ee : ee(Ee.translationKey);
      return ee(Me, Be)
    }
    class SM {
      constructor(ee, Me) {
        this.now = ee, this.getJournal = Me, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.Gg = !1, this.onShown = () => {}
      }
      enqueue(ee) {
        const Me = rM(ee);
        if (Me) this.pending.push(ee);
        else {
          const Me = this.pending.findIndex(rM);
          this.pending.splice(-1 === Me ? this.pending.length : Me, 0, ee)
        }
        return (null === this.current || null !== this.followUp && !Me) && (this.advance(), !0)
      }
      setHeld(ee) {
        return this.Gg = ee, !ee && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      IK() {
        const ee = this.getJournal(),
          Me = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === Me ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === Me || void 0 === Me ? void 0 : Me.kind) && ee && ee.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === Me || void 0 === Me ? void 0 : Me.kind)) {
          const ee = this.findFollowUp(this.current);
          if ("step" !== (null === ee || void 0 === ee ? void 0 : ee.kind) || ee.questId !== Me.questId || ee.step.id !== Me.step.id) return this.showFollowUp(ee, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(ee, Me, Pe) {
        var Be, fe, Ee, Ne;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, ee, Pe);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, ee);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, ee, Me);
        const {
          questCompletionKind: Qe,
          questCompletionNameKey: Fe
        } = this.current, ge = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, Ue = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, Ke = "step" === (null === (Be = this.followUp) || void 0 === Be ? void 0 : Be.kind) ? this.followUp : null, ke = "explore" === (null === (fe = this.followUp) || void 0 === fe ? void 0 : fe.kind);
        let ie;
        return ie = ke ? ee("skyblockGame:questExploreTitle") : null !== Ke ? "quest" === Qe ? ee("skyblockGame:questNextQuestTitle", {
          quest: ee(Ke.questNameKey)
        }) : ee("skyblockGame:questNextStepTitle") : ee("started" === Qe ? "skyblockGame:questStartedTitle" : "quest" === Qe ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? Qe : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: ie,
          name: ke ? Me("skyblockGame:questExploreName") : null !== Ke ? ZM(Me, Ke.step.nameKey, Ke.step.nameParams) : ZM(Me, Fe, ge),
          description: ke ? Me("skyblockGame:questExploreDescription") : null === Ke ? null : ZM(Me, Ke.step.descriptionKey, Ke.step.descriptionParams),
          reward: null === this.followUp && Ue > 0 ? Me("skyblockGame:questCoinRewardSuffix", {
            amount: Ue.toLocaleString(Pe)
          }) : null,
          iconItem: null !== (Ee = null === Ke || void 0 === Ke ? void 0 : Ke.step.questIconItem) && void 0 !== Ee ? Ee : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== Ke && (null === (Ne = this.getJournal()) || void 0 === Ne ? void 0 : Ne.trackedQuestId) === Ke.questId ? Ke.step.nameKey : null
        }
      }
      getSkillLevelView(ee, Me, Pe) {
        let {
          skill: Be,
          beforeLevel: fe,
          level: Ee
        } = ee;
        const Ne = fM(Be, fe),
          Qe = fM(Be, Ee);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: Me(`skyblockGame:${Be}`),
          name: Me("skyblockGame:skillLevelUp", {
            to: Ee.toLocaleString(Pe)
          }),
          description: Ne.percent === Qe.percent ? null : Me(`${Qe.translationKey}Change`, {
            before: Ne.percent.toLocaleString(Pe),
            after: Qe.percent.toLocaleString(Pe)
          }),
          reward: null,
          iconItem: OM[Be],
          accent: uM(Be),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(ee, Me) {
        let {
          landmarkNameKey: Pe
        } = ee;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: Me("skyblockGame:landmarkDiscovered"),
          name: Me(Pe),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(ee, Me, Pe) {
        let {
          titleKey: Be,
          textKey: fe,
          params: Ee = {},
          nameKeys: Ne = {},
          iconItem: Qe = null
        } = ee;
        const Fe = {
          ...Ee
        };
        for (const [ge, Ue] of Object.entries(Ne)) Fe[ge] = Me(Ue);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: Me(Be),
          name: Pe(fe, Fe),
          description: null,
          reward: null,
          iconItem: Qe,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var ee;
        if (null !== this.followUp) return 5600;
        switch (null === (ee = this.current) || void 0 === ee ? void 0 : ee.questCompletionKind) {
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
      showFollowUp(ee, Me) {
        null === ee || this.Gg ? this.advance() : (this.followUp = ee, this.token++, this.shownAt = this.now(), this.expiresAt = null !== Me && void 0 !== Me ? Me : this.shownAt + this.durationMs())
      }
      findFollowUp(ee) {
        var Me;
        const Pe = this.getJournal();
        if (!Pe || this.hasPendingQuestPopup() || rM(ee)) return null;
        const Be = "started" === ee.questCompletionKind ? Pe.active.some((Me => Me.id === ee.questCompletionQuestId)) : "quest" === ee.questCompletionKind ? Pe.completed.some((Me => Me.id === ee.questCompletionQuestId)) : [...Pe.active, ...Pe.completed].some((Me => Me.id === ee.questCompletionQuestId && Me.subquests.some((Me => Me.id === ee.questCompletionStepId && "completed" === Me.status))));
        if (!Be) return null;
        if ("quest" === ee.questCompletionKind && 0 === Pe.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const fe = Pe.active.find((ee => ee.id === Pe.trackedQuestId)),
          Ee = null !== (Me = null === fe || void 0 === fe ? void 0 : fe.subquests.find((ee => "ready" === ee.status))) && void 0 !== Me ? Me : null === fe || void 0 === fe ? void 0 : fe.subquests.find((ee => "active" === ee.status));
        return Ee ? {
          kind: "step",
          questId: fe.id,
          questNameKey: fe.nameKey,
          step: Ee
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((ee => !rM(ee)))
      }
      advance() {
        var ee;
        this.current = this.Gg ? null : null !== (ee = this.pending.shift()) && void 0 !== ee ? ee : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function rM(ee) {
      return IM(ee.questCompletionKind)
    }

    function IM(ee) {
      return "skillLevel" === ee || "landmark" === ee || "npcNote" === ee
    }
    var DM = Pe(41108),
      bM = Pe(41112),
      vM = Pe(41074),
      nM = Pe(3151);
    const AM = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function aM(ee) {
      const Me = new nM.i(ee);
      return {
        radius: 45,
        squareness: 3,
        wobbles: AM.map((ee => {
          let {
            lobes: Pe,
            amount: Be
          } = ee;
          return {
            lobes: Pe[Math.floor(Me.next() * Pe.length)],
            amount: Be[0] + Me.next() * (Be[1] - Be[0]),
            phase: 2 * Me.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function oM(ee) {
      let {
        radius: Me,
        squareness: Pe,
        wobbles: Be,
        samples: fe
      } = ee;
      const Ee = [];
      for (let Ne = 0; Ne < fe; Ne++) {
        const ee = 2 * Math.PI * Ne / fe,
          Qe = Math.cos(ee),
          Fe = Math.sin(ee),
          ge = Me * (Math.abs(Qe) ** Pe + Math.abs(Fe) ** Pe) ** (-1 / Pe) * Be.reduce(((Me, Pe) => {
            let {
              lobes: Be,
              amount: fe,
              phase: Ee
            } = Pe;
            return Me + fe * Math.sin(Be * ee + Ee)
          }), 1);
        Ee.push(`${(50+ge*Qe).toFixed(2)} ${(50+ge*Fe).toFixed(2)}`)
      }
      return `M${Ee.join("L")}Z`
    }
    var wM = Pe(2452),
      JM = Pe(4545);
    const XM = ".InGameHeaderContainer, .TopRightElementsLeft > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class lM {
      constructor() {
        this.compassSpacing = 1, this.compassSize = {
          trackHalfWidth: 0,
          screenHalfWidth: 0
        }, this.compass = null, this.compassTop = null, this.terrain = null, this.searchAreaPath = {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.Jd = !1, this.mountCompass = ee => {
          var Me;
          if (null === (Me = this.stopLayout) || void 0 === Me || Me.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, this.compassTop = null, !ee || this.Jd) return;
          const Pe = ee.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: ee,
            track: Pe,
            label: ee.querySelector(".SkyblockCompassLabel")
          }, Pe.replaceChildren();
          for (let Ee = 0; Ee < 4; Ee++) {
            const ee = document.createElement("span");
            ee.className = "SkyblockCompassCardinal", Pe.appendChild(ee), this.cardinals.push(ee)
          }
          const Be = (0, vM.c)(XM, [ee], this.layout);
          this.render(this.frame);
          const fe = wM.c.add(ee);
          this.stopLayout = () => {
            Be(), fe(), Pe.replaceChildren()
          }
        }, this.mountTerrain = ee => {
          this.terrain = this.Jd ? null : ee, this.render(this.frame)
        }, this.mountMinimapSearchArea = ee => {
          this.mountSearchArea("minimap", ee)
        }, this.mountMapSearchArea = ee => {
          this.mountSearchArea("map", ee)
        }, this.mountPlayer = ee => {
          this.player = this.Jd ? null : ee, this.render(this.frame)
        }, this.mountWaypoint = ee => {
          var Me, Pe;
          if (null === (Me = this.stopWaypoint) || void 0 === Me || Me.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !ee || this.Jd) return;
          const Be = ee.querySelector(".SkyblockQuestWaypointMarker");
          Be.replaceChildren((0, bM.d)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: ee,
            marker: Be,
            clip: ee.querySelector(".SkyblockQuestWaypointTextClip"),
            text: ee.querySelector(".SkyblockQuestWaypointText"),
            label: ee.querySelector(".SkyblockQuestWaypointLabel"),
            distance: ee.querySelector(".SkyblockQuestWaypointDistance"),
            hint: ee.querySelector(".SkyblockQuestWaypointHint")
          };
          const fe = () => {
              this.waypointMarkerSize = {
                width: Be.offsetWidth,
                height: Be.offsetHeight
              }, this.waypointInset = {
                x: Be.offsetWidth / 2 + 8,
                top: Be.offsetHeight + 8,
                bottom: 8
              }
            },
            Ee = new ResizeObserver((() => {
              fe(), this.render(this.frame)
            }));
          Ee.observe(Be, {
            box: "border-box"
          });
          const Ne = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", Ne), null === (Pe = window.visualViewport) || void 0 === Pe || Pe.addEventListener("resize", Ne), this.stopWaypoint = () => {
            var ee;
            Ee.disconnect(), window.removeEventListener("resize", Ne), null === (ee = window.visualViewport) || void 0 === ee || ee.removeEventListener("resize", Ne)
          }, Ne(), fe(), this.render(this.frame)
        }, this.mountWaypointOrigin = ee => {
          var Me;
          if (null === (Me = this.stopWaypointOrigin) || void 0 === Me || Me.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = ee && !this.Jd ? Number(ee.dataset.notificationToken) : null, ee && !this.Jd && !(0, JM.d)()) {
            const Me = {
              nameKey: ee.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = Me;
            const Pe = () => {
                const Pe = ee.getBoundingClientRect();
                Me.x = (Pe.left + Pe.width / 2) / window.innerWidth * 100, Me.y = (Pe.top + Pe.height / 2) / window.innerHeight * 100
              },
              Be = new ResizeObserver(Pe);
            Be.observe(ee.parentElement), Be.observe(ee), window.addEventListener("resize", Pe), this.stopWaypointOrigin = () => {
              Be.disconnect(), window.removeEventListener("resize", Pe)
            }, Pe()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const ee = this.compass.root,
            Me = getComputedStyle(ee),
            Pe = getComputedStyle(document.documentElement),
            Be = parseFloat(Pe.fontSize),
            fe = parseFloat(Me.getPropertyValue("--compass-icon-size")) * Be,
            Ee = "1" === Me.getPropertyValue("--compass-fit-top").trim(),
            Ne = Ee ? 1 : 8,
            Qe = Array.from(document.querySelectorAll(XM), (ee => {
              var Me;
              return (null !== (Me = ee.querySelector(".MiddleTextTop")) && void 0 !== Me ? Me : ee).getBoundingClientRect()
            })).filter((ee => ee.width > 0 && ee.height > 0));
          let Fe = (parseFloat(Pe.getPropertyValue("--notchTop")) || 0) + Ne,
            ge = "";
          if (Ee) {
            const Me = window.innerWidth / 2,
              Pe = ee.getBoundingClientRect().height,
              Ee = [Fe, ...Qe.map((ee => Math.max(Fe, ee.bottom + Ne)))].sort(((ee, Me) => ee - Me));
            for (const ee of Ee) {
              let Ee = Me - 8;
              for (const Be of Qe) Be.bottom + Ne <= ee || Be.top >= ee + Pe + Ne || (Ee = Math.min(Ee, Be.right <= Me ? Me - Be.right - 8 : Be.left - Me - 8));
              const Ue = 2 * Ee - fe;
              if (Ue >= 16 * Be) {
                ge = `${Ue}px`, Fe = ee;
                break
              }
            }
          }
          ee.style.maxWidth !== ge && (ee.style.maxWidth = ge);
          const Ue = ee.getBoundingClientRect(),
            Ke = this.compassSize.trackHalfWidth;
          if (Ue.width > 0) {
            const ee = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: ee.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * fe / ee.width
          }
          if (!ge)
            for (const ke of Qe) ke.right > Ue.left - 8 && ke.left < Ue.right + 8 && (Fe = Math.max(Fe, ke.bottom + Ne));
          this.compassTop !== Fe && (this.compassTop = Fe, ee.style.top = `${Fe}px`, wM.c.changed()), this.compassSize.trackHalfWidth !== Ke && this.render(this.frame)
        }
      }
      mountSearchArea(ee, Me) {
        this.searchAreas[ee] = this.Jd ? null : Me, this.render(this.frame)
      }
      render(ee) {
        if (this.Jd) return;
        if (this.frame = ee, this.compass && (GM(this.compass.root, !ee), ee)) {
          const Me = this.compassSize.trackHalfWidth / 50;
          ee.compass.cardinals.forEach(((ee, Pe) => {
            const Be = this.cardinals[Pe];
            Be.textContent !== ee.name && (Be.textContent = ee.name), GM(Be, ee.hidden), Be.style.translate = ee.left * Me + "px"
          }));
          const Pe = new Set;
          ee.compass.markers.forEach(((Be, fe) => {
            var Ee;
            Pe.add(Be.id);
            let Ne = this.markers.get(Be.id);
            Ne || (Ne = document.createElement("span"), Ne.className = "SkyblockCompassMarker", this.markers.set(Be.id, Ne), this.compass.track.appendChild(Ne)), Ne.dataset.icon !== Be.icon && (Ne.dataset.icon = Be.icon, Ne.replaceChildren((0, bM.d)(Be.icon))), Ne.style.color = null !== (Ee = Be.colour) && void 0 !== Ee ? Ee : "", Ne.style.translate = Be.left * Me + "px", Ne.style.zIndex = String(ee.compass.markers.length - fe), Ne.title !== Be.name && (Ne.title = Be.name)
          }));
          for (const [ee, Be] of this.markers) Pe.has(ee) || (Be.remove(), this.markers.delete(ee));
          this.compass.label.textContent !== ee.compass.label && (this.compass.label.textContent = ee.compass.label)
        }
        this.terrain && (GM(this.terrain, !(null !== ee && void 0 !== ee && ee.minimap)), null !== ee && void 0 !== ee && ee.minimap && (this.terrain.style.transform = ee.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", ee.minimap.iconRotation)));
        const Me = null === ee || void 0 === ee ? void 0 : ee.searchArea;
        for (const Pe of [this.searchAreas.minimap, this.searchAreas.map])
          if (Pe && (GM(Pe, !Me), Me)) {
            if (this.searchAreaPath.seed !== Me.shapeSeed && (this.searchAreaPath = {
                seed: Me.shapeSeed,
                d: oM(aM(Me.shapeSeed))
              }), Pe.dataset.shapeSeed !== Me.shapeSeed) {
              Pe.dataset.shapeSeed = Me.shapeSeed;
              for (const ee of Pe.querySelectorAll("path")) ee.setAttribute("d", this.searchAreaPath.d)
            }
            Pe.style.left = `${Me.left}%`, Pe.style.top = `${Me.top}%`, Pe.style.width = `${Me.width}%`, Pe.style.height = `${Me.height}%`
          } if (this.player && (GM(this.player, !(null !== ee && void 0 !== ee && ee.player) || ee.player.hidden), null !== ee && void 0 !== ee && ee.player && (this.player.style.left = `${ee.player.left}%`, this.player.style.top = `${ee.player.top}%`, this.player.style.setProperty("--map-player-rotation", ee.player.rotation))), this.waypoint) {
          const {
            root: Me,
            marker: Pe,
            clip: Be,
            text: fe,
            label: Ee,
            distance: Ne,
            hint: Qe
          } = this.waypoint, Fe = !(null !== ee && void 0 !== ee && ee.waypoint) || null !== ee.waypoint.popupToken && ee.waypoint.popupToken !== this.waypointOriginToken;
          GM(Me, Fe);
          let ge = 1;
          const Ue = this.waypointLaunch;
          if (!Fe && Ue && ee.waypoint.nameKey === Ue.nameKey) {
            const ee = performance.now();
            Ue.startedAt ??= ee, ge = Math.min(1, Math.max(0, (ee - Ue.startedAt - 450) / 1e3)), Pe.style.opacity = String(Math.min(1, (ee - Ue.startedAt) / 150)), 1 === ge && (this.waypointLaunch = null)
          } else Pe.style.opacity = "", Ue && null !== Ue.startedAt && (this.waypointLaunch = null);
          if (Me.classList.toggle("Launching", ge < 1), null !== ee && void 0 !== ee && ee.waypoint) {
            const Me = this.waypointInset,
              Fe = "quest_talk" === ee.waypoint.markerIcon ? function(ee, Me, Pe) {
                if (!ee.text || null === ee.blockHeight || 0 === ee.nearness) return ee;
                const Be = ee.blockHeight / 100 * Pe.height,
                  fe = -ee.nearness * (VM * Be + Me.width / 2),
                  Ee = ee.nearness * (yM * Be + Me.height / 2);
                return {
                  ...ee,
                  text: {
                    x: ee.text.x + fe / Pe.width * 100,
                    y: ee.text.y + Ee / Pe.height * 100
                  }
                }
              }(ee.waypoint, this.waypointMarkerSize, this.viewport) : ee.waypoint,
              Ke = (0, DM.e)(Fe, Me, this.viewport),
              ke = ge * ge * (3 - 2 * ge),
              ie = ge < 1 ? Ue.x + (Ke.x - Ue.x) * ke : Ke.x,
              de = ge < 1 ? Ue.y + (Ke.y - Ue.y) * ke : Ke.y;
            Pe.style.translate = `${ie}vw ${de}vh`, Be.style.clipPath = `inset(${Me.top}px ${Me.x}px ${Me.bottom}px)`, GM(fe, ge < 1 || !ee.waypoint.text), fe.style.opacity = String(1 - ee.waypoint.nearness), ee.waypoint.text && (fe.style.translate = `${ee.waypoint.text.x}vw ${ee.waypoint.text.y}vh`), Ee.textContent !== ee.waypoint.name && (Ee.textContent = ee.waypoint.name), this.markerIcon !== ee.waypoint.markerIcon && (this.markerIcon = ee.waypoint.markerIcon, Pe.replaceChildren((0, bM.d)(this.markerIcon))), Ne.textContent !== ee.waypoint.distance && (Ne.textContent = ee.waypoint.distance), GM(Qe, null === ee.waypoint.hint), null !== ee.waypoint.hint && Qe.textContent !== ee.waypoint.hint && (Qe.textContent = ee.waypoint.hint)
          }
        }
      }
      dispose() {
        var ee, Me;
        this.mountWaypointOrigin(null), this.render(null), null === (ee = this.stopLayout) || void 0 === ee || ee.call(this), this.stopLayout = null, null === (Me = this.stopWaypoint) || void 0 === Me || Me.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.Jd = !0
      }
    }

    function GM(ee, Me) {
      ee.hidden !== Me && (ee.hidden = Me)
    }
    const VM = .55,
      yM = .6;
    var LM = Pe(41101);
    const CM = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class WM {
      constructor(ee, Me, Pe, Be) {
        this.map = ee, this.quests = Me, this.compass = Pe, this.display = new lM, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.Jd = !1, this.snapshot = null, this.texts = new Map, this.translate = Be
      }
      setTranslator(ee, Me) {
        this.translate = ee, this.locale = Me, this.metresFormat = new Intl.NumberFormat(Me), this.texts.clear()
      }
      translateCached(ee, Me) {
        const Pe = void 0 === Me ? ee : `${ee} ${Me}`;
        let Be = this.texts.get(Pe);
        return void 0 === Be && (this.texts.size >= 500 && this.texts.clear(), Be = this.translate(ee, void 0 === Me ? void 0 : {
          distance: Me
        }), this.texts.set(Pe, Be)), Be
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(ee, Me, Pe) {
        if (this.Jd) return;
        if (!ee) return this.snapshot = null, void this.display.render(null);
        const Be = this.map.getSnapshot().map,
          Ee = Pe.cameraHeading,
          Ne = {
            ...this.display.compassSize,
            tanHalfFovX: Pe.tanHalfFovX,
            pitch: Pe.cameraPitch
          },
          Qe = [];
        if (Be)
          for (const fe of this.compass.frame(ee, Ee, Me)) {
            const ee = ie(fe.offset, Ne);
            null !== ee && Qe.push({
              ...fe,
              left: ee
            })
          }
        const Fe = function(ee, Me) {
            const Pe = [],
              Be = ee => "quest" === ee.kind ? ee.distance - 1 : ee.distance,
              fe = [...ee].sort(((ee, Me) => Be(ee) - Be(Me) || ee.id.localeCompare(Me.id)));
            for (const Ee of fe) {
              let ee = !1;
              if ("quest" !== Ee.kind)
                for (const Be of Pe)
                  if (Math.abs(Be.left - Ee.left) < Me) {
                    ee = !0;
                    break
                  } ee || Pe.push(Ee)
            }
            return Pe
          }(Qe, this.display.compassSpacing),
          ge = function(ee) {
            let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              Pe = null;
            for (const Be of ee) Math.abs(Be.offset) <= Me && (!Pe || Be.distance < Pe.distance || Be.distance === Pe.distance && Math.abs(Be.offset) < Math.abs(Pe.offset)) && (Pe = Be);
            return Pe
          }(Fe),
          Ue = ee => {
            var Me;
            return null !== (Me = ee.displayName) && void 0 !== Me ? Me : this.translateCached(ee.nameKey)
          },
          ke = {
            compass: {
              markers: Fe.map((ee => ({
                id: ee.id,
                icon: ee.icon,
                colour: ee.colour,
                name: Ue(ee),
                left: ee.left
              }))),
              cardinals: LM.c.map((ee => {
                let {
                  name: Me,
                  bearing: Pe
                } = ee;
                const Be = ie(Ke.b.computeShortestRotation(Ee, Pe), Ne);
                return {
                  name: Me,
                  left: null !== Be && void 0 !== Be ? Be : 0,
                  hidden: null === Be
                }
              })),
              label: ge ? `${Ue(ge)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",Se(ge.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== Be && void 0 !== Be && Be.background) {
          const Me = ee[0] - Be.mapOrigin[0],
            Pe = ee[2] - Be.mapOrigin[2],
            {
              rotation: Ne,
              transform: Qe
            } = (0, fe.i)(Me, Pe, Ee, Be.background.bounds);
          ke.minimap = {
            transform: Qe,
            iconRotation: -Ne + "rad"
          };
          const [Fe, ge] = (0, fe.e)(Me, Pe, Be.background.bounds);
          ke.player = {
            left: Fe,
            top: ge,
            hidden: Fe < 0 || ge < 0 || Fe > 100 || ge > 100,
            rotation: -Ne + "rad"
          }
        }
        const {
          waypoint: de
        } = this.quests.getSnapshot();
        if ("search" === (null === de || void 0 === de ? void 0 : de.questMarkerIcon) && null !== Be && void 0 !== Be && Be.background) {
          const {
            bounds: ee
          } = Be.background, [Me, Pe] = (0, fe.e)(de.position[0] - Be.mapOrigin[0], de.position[2] - Be.mapOrigin[2], ee);
          ke.searchArea = {
            left: Me,
            top: Pe,
            width: 6400 / (ee.mapMaxX - ee.mapMinX),
            height: 6400 / (ee.mapMaxZ - ee.mapMinZ),
            shapeSeed: de.nameKey
          }
        }
        const me = this.quests.getNotificationSnapshot(),
          Oe = "completion" === (null === me || void 0 === me ? void 0 : me.phase) && !IM(me.kind);
        if (de && !Oe) {
          const Me = Math.hypot(...de.position.map(((Me, Pe) => Me - ee[Pe]))),
            Be = Math.round(Me),
            fe = "talk" === de.questMarkerIcon ? Math.min(1, Math.max(0, (10 - Me) / 5)) : 0,
            Ee = Pe.projectWorldPosToViewport(de.position),
            Ne = Ee && Pe.projectWorldPosToViewport([de.position[0], de.position[1] - 1, de.position[2]]);
          ke.waypoint = {
            ...Pe.projectWorldPosToScreenPos(de.position),
            text: Ee,
            nearness: fe * fe * (3 - 2 * fe),
            blockHeight: Ee && Ne ? Ne.y - Ee.y : null,
            name: this.translateCached(de.nameKey),
            nameKey: de.nameKey,
            markerIcon: de.questMarkerIcon ? CM[de.questMarkerIcon] : "quest",
            popupToken: (null === me || void 0 === me ? void 0 : me.waypointNameKey) === de.nameKey ? me.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(Be)),
            hint: "search" === de.questMarkerIcon && Math.hypot(de.position[0] - ee[0], de.position[2] - ee[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = ke, this.display.render(ke)
      }
      dispose() {
        this.Jd = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const YM = "skyblockSkillsView";
    class TM extends Fe {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Pe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ee => ee,
          Be = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          fe = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ee => ee;
        super(ee, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = Me, this.translate = Pe, this.locale = Be, this.itemName = fe, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = ee => {
          this.selected = ee, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(ee, Me, Pe) {
        this.translate = ee, Me !== this.locale && (this.numberFormat = new Intl.NumberFormat(Me)), this.locale = Me, this.itemName = Pe, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(ee) {
        let Me = this.skillText.get(ee);
        return Me || (Me = {
          label: this.translate(`skyblockGame:${ee}`),
          description: this.translate(`skyblockGame:${ee}Description`)
        }, this.skillText.set(ee, Me)), Me
      }
      sources(ee) {
        if ("mining" === ee || "fishing" === ee) return this.buildSources(ee);
        let Me = this.sourceText.get(ee);
        return Me || (Me = this.buildSources(ee), this.sourceText.set(ee, Me)), Me
      }
      buildSources(ee) {
        const Me = this.translate;
        return "exploration" === ee ? [Me("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), Me("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === ee ? [Me("skyblockGame:logSource", {
          xp: this.number(KM["Maple Log"])
        })] : "combat" === ee ? [Me("skyblockGame:creatureKillSource"), Me("skyblockGame:noEnvironmentalXp")] : "farming" === ee ? [Me("skyblockGame:cropSource", {
          xp: this.number(dM["Wheat|FreshlyGrown"])
        }), Me("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), Me("skyblockGame:noYoungCropXp")] : Object.entries("mining" === ee ? iM : mM).map((ee => {
          let [Pe, Be] = ee;
          return Me("skyblockGame:itemXpSource", {
            item: this.itemName(Pe),
            xp: this.number(Be)
          })
        }))
      }
      number(ee) {
        return this.numberFormat.format(ee)
      }
      benefit(ee, Me) {
        const Pe = fM(ee, Me);
        return this.translate(Pe.translationKey, {
          bonus: this.number(Pe.percent)
        })
      }
      ZK(ee) {
        if (!this.Jd) {
          if ("snapshot" === ee.kind) this.progress = ee.progress, this.pending.clear(), this.recent = null;
          else if ("award" === ee.kind && this.progress) {
            const {
              award: Me
            } = ee;
            this.progress = {
              ...this.progress,
              [Me.skill]: Me.after
            };
            for (const [ee, Be] of this.pending) Be.skill === Me.skill && this.pending.delete(ee);
            const Pe = Me.after.level > Me.before.level;
            this.recordGain(Me.skill, Me.amount, Pe ? ++this.nextLevelUpToken : null), Pe && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: Me.skill,
              beforeLevel: Me.before.level,
              level: Me.after.level
            })
          } else {
            if ("rejectBlock" === ee.kind) return void this.rejectBlock(ee.position);
            if ("open" === ee.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(ee, Me, Pe) {
        if (!this.progress || this.Jd || Pe) return;
        const Be = function(ee, Me) {
          const Pe = ee.split("|")[0];
          return "Air" === Me || Me === `Barkless ${ee}` ? Object.hasOwn(KM, Pe) ? {
            skill: "foraging",
            amount: KM[Pe]
          } : "Air" !== Me ? null : Object.hasOwn(iM, ee) ? {
            skill: "mining",
            amount: iM[ee]
          } : FM(ee) ? {
            skill: "farming",
            amount: 10
          } : UM(ee) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(dM, ee) ? {
            skill: "farming",
            amount: dM[ee]
          } : Object.hasOwn(Ve, ee) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(Me, "Air");
        if (!Be) return;
        const fe = ee.join(",");
        if (this.pending.has(fe)) return;
        const Ee = this.predictedProgress(Be.skill).totalXp + Be.amount;
        Number.isSafeInteger(Ee) && (this.pending.set(fe, {
          ...Be,
          expires: this.now() + 2e3
        }), this.recordGain(Be.skill, 0), this.emit())
      }
      rejectBlock(ee) {
        this.pending.delete(ee.join(",")) && this.emit()
      }
      IK() {
        if (this.Jd) return;
        let ee = !1;
        for (const [Me, Pe] of this.pending) Pe.expires <= this.now() && (this.pending.delete(Me), ee = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, ee = !0), ee && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(ee, Me) {
        var Pe, Be;
        let fe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Ee = (null === (Pe = this.recent) || void 0 === Pe ? void 0 : Pe.skill) === ee && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          Ne = (null === (Be = this.recent) || void 0 === Be ? void 0 : Be.skill) === ee && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: ee,
          confirmed: Ee + Me,
          expires: this.now() + 3e3,
          levelUpToken: null !== fe && void 0 !== fe ? fe : Ne
        }
      }
      pendingXp(ee) {
        let Me = 0;
        for (const Pe of this.pending.values()) Pe.skill === ee && (Me += Pe.amount);
        return Me
      }
      predictedProgress(ee) {
        const Me = this.progress[ee],
          Pe = this.pendingXp(ee);
        return Pe ? NM(Me.totalXp + Pe, ee) : Me
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var ee, Me, Pe;
        const Be = this.progress ? pe.map((ee => {
            const Me = this.predictedProgress(ee);
            return {
              ...this.text(ee),
              icon: OM[ee],
              benefit: this.benefit(ee, Me.level),
              sources: this.sources(ee),
              id: ee,
              selected: ee === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(Me.level)
              }),
              xp: null === Me.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(Me.xpIntoLevel),
                target: this.number(Me.xpForNextLevel)
              }),
              percent: null === Me.xpForNextLevel ? 100 : Math.min(100, Me.xpIntoLevel / Me.xpForNextLevel * 100)
            }
          })) : [],
          fe = Be.find((ee => {
            var Me;
            return ee.id === (null === (Me = this.recent) || void 0 === Me ? void 0 : Me.skill)
          })),
          Ee = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: Be,
          detail: null !== (ee = Be.find((ee => ee.selected))) && void 0 !== ee ? ee : null,
          overallLevel: this.progress ? pe.reduce(((ee, Me) => ee + this.predictedProgress(Me).level), 0) : null,
          hud: fe && Ee > 0 ? {
            skill: fe,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(Ee)
            }),
            levelUpToken: null !== (Me = null === (Pe = this.recent) || void 0 === Pe ? void 0 : Pe.levelUpToken) && void 0 !== Me ? Me : null,
            colour: uM(fe.id)
          } : null
        }
      }
    }
    const xM = Math.max(1600, 600, 950) + 400,
      HM = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      qM = "skyblockQuestsView",
      zM = "skyblockQuestNotificationView";
    class pM extends Fe {
      constructor(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          Ne = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(ee, Be, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = Me, this.translate = Pe, this.now = fe, this.locale = Ee, this.publishNotification = Ne, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackAvailableAt = 0, this.waitingForTrack = !1, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var ee, Me;
          this.selected = null !== (ee = null === (Me = this.authoritative) || void 0 === Me ? void 0 : Me.trackedQuestId) && void 0 !== ee ? ee : null, this.show()
        }, this.select = ee => {
          this.selected = ee, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const ee = this.snapshot.detail;
          !this.Jd && null !== ee && void 0 !== ee && ee.canTrack && this.now() >= this.trackAvailableAt && (this.trackAvailableAt = this.now() + 2500, this.waitingForTrack = !0, this.requestTracking(ee.id), this.emit())
        }, this.viewDialogue = () => {
          const ee = this.snapshot.detail;
          var Me;
          ee && (null === (Me = this.onViewDialogue) || void 0 === Me || Me.call(this, ee.id))
        }, this.notifications = new SM(fe, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var ee, Me;
        return null !== (ee = null === (Me = this.authoritative) || void 0 === Me ? void 0 : Me.trackedQuestId) && void 0 !== ee ? ee : null
      }
      notify(ee) {
        !this.Jd && this.notifications.enqueue(ee) && this.emitNotification()
      }
      setNotificationsHeld(ee) {
        (this.notifications.setHeld(ee) || ee) && this.emitNotification()
      }
      IK() {
        var ee, Me;
        if (this.Jd) return;
        this.notifications.IK() && this.emitNotification();
        let Pe = !1;
        this.trackAvailableAt && this.now() >= this.trackAvailableAt && (this.trackAvailableAt = 0, this.waitingForTrack = !1, Pe = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, Pe = !0);
        const Be = cM(this.authoritative);
        null !== Be && void 0 !== Be && null !== (ee = Be.questClock) && void 0 !== ee && ee.running && this.clockText(Be) !== (null === (Me = this.snapshot.tracked) || void 0 === Me ? void 0 : Me.clock) && (Pe = !0), Pe && this.emit()
      }
      setTranslator(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = ee, this.locale = Me, this.emitNotification(), this.emit()
      }
      ZK(ee) {
        if (!this.Jd)
          if ("completion" === ee.kind) this.notify(ee.questCompletion);
          else if ("landmark" === ee.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: ee.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === ee.kind) {
          var Me, Pe, Be;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: ee.npcNoteTitleKey,
            textKey: ee.npcNoteTextKey,
            params: null !== (Me = ee.npcNoteParams) && void 0 !== Me ? Me : {},
            nameKeys: null !== (Pe = ee.npcNoteNameKeys) && void 0 !== Pe ? Pe : {},
            iconItem: null !== (Be = ee.npcNoteIconItem) && void 0 !== Be ? Be : null
          })
        } else if ("open" === ee.kind) this.show();
        else if ("guidance" === ee.kind) this.waypoint = ee.waypoint, this.compassTarget = ee.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === ee.kind) {
          this.authoritative = ee.snapshot, this.notifications.IK() && this.emitNotification(), this.receivedAt = this.now(), this.waitingForTrack = !1;
          const Me = this.trackedStepPulse;
          this.updateTrackedStepPulse(ee.snapshot), this.emit(), this.trackedStepPulse > Me && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackAvailableAt = 0, this.waitingForTrack = !1, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.Jd || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var ee;
        return null !== (ee = this.translateWithIcons) && void 0 !== ee ? ee : this.translate
      }
      clockText(ee) {
        const Me = ee.questClock;
        if (!Me) return null;
        const Pe = Me.elapsedMs + (Me.running ? this.now() - this.receivedAt : 0);
        return void 0 === Me.countdownFromMs ? we(Pe, !1) : we(1e3 * Math.ceil(Math.max(0, Me.countdownFromMs - Pe) / 1e3), !1)
      }
      updateTrackedStepPulse(ee) {
        var Me, Pe, Be;
        const fe = cM(ee);
        if (!fe) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const Ee = ee => fe.subquests.filter((Me => ee(Me.status))).map((ee => ee.id)),
          Ne = Ee((ee => "completed" === ee || "skipped" === ee)),
          Qe = Ee((ee => "locked" !== ee)),
          Fe = (null === (Me = this.trackedSteps) || void 0 === Me ? void 0 : Me.questId) === fe.id && fe.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (Fe) {
          const ee = Ne.filter((ee => !Fe.finished.has(ee))),
            Me = Ee((ee => "active" === ee || "ready" === ee)).filter((ee => !Fe.unlocked.has(ee)));
          ee.length > 0 && this.trackedStepPulse++, (ee.length > 0 || Me.length > 0) && (this.trackedChange = {
            finished: new Set(ee),
            unlocked: new Set(Me),
            expiresAt: this.now() + xM
          })
        } else {
          var ge;
          this.trackedStepPulse = (null === (ge = this.trackedSteps) || void 0 === ge ? void 0 : ge.questId) === fe.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: fe.id,
          progress: fe.progress,
          finished: new Set([...null !== (Pe = null === Fe || void 0 === Fe ? void 0 : Fe.finished) && void 0 !== Pe ? Pe : [], ...Ne]),
          unlocked: new Set([...null !== (Be = null === Fe || void 0 === Fe ? void 0 : Fe.unlocked) && void 0 !== Be ? Be : [], ...Qe])
        }
      }
      entry(ee, Me) {
        var Pe, Be;
        const fe = ee.id === (null === (Pe = this.authoritative) || void 0 === Pe ? void 0 : Pe.trackedQuestId),
          Ee = this.now() < this.trackAvailableAt,
          Ne = this.questTextTranslator(),
          Qe = ee.subquests.map((Me => {
            var Pe, Be, Ee, Qe, Fe, ge;
            const Ue = null !== (Pe = Me.handInNpcName) && void 0 !== Pe ? Pe : ee.giverName,
              Ke = this.translate("skyblockGame:progress", {
                current: Me.progress.toLocaleString(this.locale),
                target: Me.target.toLocaleString(this.locale)
              }),
              ke = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: Ue ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [Me.status],
              ie = "active" === Me.status || "ready" === Me.status;
            return {
              id: Me.id,
              name: ZM(Ne, Me.nameKey, Me.nameParams),
              description: ZM(Ne, Me.descriptionKey, Me.descriptionParams),
              progress: Ke,
              status: Me.status,
              statusLabel: ke ? this.translate(ke, {
                npc: Ue
              }) : Ke,
              iconItem: ie && null !== (Be = Me.questIconItem) && void 0 !== Be ? Be : null,
              barPercent: "active" === Me.status && Me.showsProgressBar ? Math.min(100, 100 * Me.progress / Me.target) : null,
              justFinished: fe && null !== (Ee = null === (Qe = this.trackedChange) || void 0 === Qe ? void 0 : Qe.finished.has(Me.id)) && void 0 !== Ee && Ee,
              justUnlocked: fe && null !== (Fe = null === (ge = this.trackedChange) || void 0 === ge ? void 0 : ge.unlocked.has(Me.id)) && void 0 !== Fe && Fe
            }
          }));
        return {
          id: ee.id,
          name: ZM(Ne, ee.nameKey, ee.nameParams),
          description: ZM(Ne, ee.descriptionKey, ee.descriptionParams),
          progress: Me ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: ee.progress.toLocaleString(this.locale),
            target: ee.target.toLocaleString(this.locale)
          }),
          completed: Me,
          tracked: fe,
          selected: ee.id === this.selected,
          canTrack: !Me && !fe && !Ee,
          trackLabel: this.translate(fe ? "skyblockGame:trackingQuest" : this.waitingForTrack ? "skyblockGame:updating" : Ee ? "skyblockGame:pleaseWait" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== ee.id,
          subquests: Qe,
          focusStep: null !== (Be = Qe.find((ee => null !== ee.barPercent))) && void 0 !== Be ? Be : null,
          clock: this.clockText(ee)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge;
        const Ue = [...null !== (ee = null === (Me = this.authoritative) || void 0 === Me ? void 0 : Me.active) && void 0 !== ee ? ee : [], ...null !== (Pe = null === (Be = this.authoritative) || void 0 === Be ? void 0 : Be.completed) && void 0 !== Pe ? Pe : []];
        var Ke, ke, ie, de;
        Ue.some((ee => ee.id === this.selected)) || (this.selected = null !== (Ke = null !== (ke = null === (ie = this.authoritative) || void 0 === ie ? void 0 : ie.trackedQuestId) && void 0 !== ke ? ke : null === (de = Ue[0]) || void 0 === de ? void 0 : de.id) && void 0 !== Ke ? Ke : null);
        const me = null !== (fe = null === (Ee = this.authoritative) || void 0 === Ee ? void 0 : Ee.active.map((ee => this.entry(ee, !1)))) && void 0 !== fe ? fe : [];
        me.sort(((ee, Me) => Number(Me.tracked) - Number(ee.tracked)));
        const Oe = null !== (Ne = null === (Qe = this.authoritative) || void 0 === Qe ? void 0 : Qe.completed.map((ee => this.entry(ee, !0)))) && void 0 !== Ne ? Ne : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: me,
          completed: Oe,
          completedExpanded: this.completedExpanded,
          detail: null !== (Fe = [...me, ...Oe].find((ee => ee.selected))) && void 0 !== Fe ? Fe : null,
          tracked: null !== (ge = me.find((ee => ee.tracked))) && void 0 !== ge ? ge : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function cM(ee) {
      var Me;
      return null !== (Me = null === ee || void 0 === ee ? void 0 : ee.active.find((Me => Me.id === ee.trackedQuestId))) && void 0 !== Me ? Me : null
    }
    const jM = "skyblockDungeonsView";
    class sM extends Fe {
      constructor(ee, Me) {
        let Pe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          Be = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(ee, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = Me, this.locale = Pe, this.requestEnter = Be, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = ee => {
          this.selected = ee, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const ee = this.pickerEntry(),
            Me = null === ee || void 0 === ee ? void 0 : ee.difficulties[this.pageIndex];
          void 0 !== Me && null !== Me.unlockedBoss && (this.close(), this.requestEnter(ee.id, Me.difficulty))
        }
      }
      setTranslator(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = ee, this.locale = Me, this.emit()
      }
      ZK(ee) {
        var Me, Pe;
        if (!this.Jd) return "open" === ee.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== ee.kind ? "snapshot" === ee.kind && (this.authoritative = ee.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (Me = null === (Pe = this.pickerEntry()) || void 0 === Pe ? void 0 : Pe.difficulties.length) && void 0 !== Me ? Me : 1) - 1)), null === ee.snapshot && this.open ? this.close() : this.emit()) : this.choose(ee.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(ee) {
        var Me;
        const Pe = null === (Me = this.authoritative) || void 0 === Me ? void 0 : Me.dungeons.find((Me => Me.id === ee));
        void 0 !== Pe ? this.open && this.pickerDungeonId === ee || (this.pickerDungeonId = ee, this.pageIndex = Math.max(0, Pe.difficulties.findLastIndex((ee => null !== ee.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${ee}`)
      }
      turnTo(ee) {
        var Me, Pe;
        const Be = null !== (Me = null === (Pe = this.pickerEntry()) || void 0 === Pe ? void 0 : Pe.difficulties.length) && void 0 !== Me ? Me : 0;
        ee < 0 || ee >= Be || ee === this.pageIndex || (this.pageIndex = ee, this.emit())
      }
      pickerEntry() {
        var ee, Me;
        return null !== (ee = null === (Me = this.authoritative) || void 0 === Me ? void 0 : Me.dungeons.find((ee => ee.id === this.pickerDungeonId))) && void 0 !== ee ? ee : null
      }
      difficulty(ee) {
        const Me = ee.completions > 0,
          Pe = null === ee.bestMs ? null : we(ee.bestMs);
        return {
          difficulty: ee.difficulty,
          label: this.translate(ae[ee.difficulty]),
          colour: oe[ee.difficulty],
          beaten: Me,
          bestTime: Pe,
          completions: ee.completions,
          summary: Me ? [null === Pe ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: Pe
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: ee.completions.toLocaleString(this.locale)
          })].filter((ee => null !== ee)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(ee) {
        const Me = ee.difficulties.map((ee => this.difficulty(ee))),
          Pe = Me.filter((ee => ee.beaten)).length;
        return {
          id: ee.id,
          name: this.translate(ee.nameKey),
          selected: ee.id === this.selected,
          beatenSummary: `${Pe} / ${Me.length}`,
          difficulties: Me
        }
      }
      picker() {
        const ee = this.pickerEntry();
        if (null === ee || 0 === ee.difficulties.length) return null;
        const Me = ee.difficulties.map(((Me, Pe) => {
          var Be, fe, Ee, Ne;
          const Qe = Me.unlockedBoss,
            Fe = null === Qe ? this.lockedHint(ee, Pe) : null;
          return {
            ...this.difficulty(Me),
            unlocked: null !== Qe,
            bossName: null === Qe ? null : this.translate(Qe.bossNameKey),
            bossMobType: null !== (Be = null === Qe || void 0 === Qe ? void 0 : Qe.bossMobType) && void 0 !== Be ? Be : null,
            bossMobVariation: null !== (fe = null === Qe || void 0 === Qe ? void 0 : Qe.bossMobVariation) && void 0 !== fe ? fe : null,
            lockedHint: null !== (Ee = null === Fe || void 0 === Fe ? void 0 : Fe.text) && void 0 !== Ee ? Ee : null,
            lockedHintHighlight: null !== (Ne = null === Fe || void 0 === Fe ? void 0 : Fe.highlight) && void 0 !== Ne ? Ne : null,
            current: Pe === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(ee.nameKey),
          pages: Me,
          page: Me[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < Me.length - 1
        }
      }
      lockedHint(ee, Me) {
        var Pe, Be, fe;
        if (0 === Me && "number" === typeof ee.combatLevelLock) {
          const Me = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: ee.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: Me,
            colour: uM("combat"),
            icon: OM.combat
          })
        }
        const Ee = null !== (Pe = null === (Be = this.authoritative) || void 0 === Be ? void 0 : Be.dungeons) && void 0 !== Pe ? Pe : [],
          Ne = Me > 0 ? ee : null !== (fe = Ee[Ee.indexOf(ee) - 1]) && void 0 !== fe ? fe : null,
          Qe = Me > 0 ? ee.difficulties[Me - 1] : null === Ne || void 0 === Ne ? void 0 : Ne.difficulties[0];
        if (null === Ne || void 0 === Qe) return null;
        const Fe = this.translate(Ne.nameKey);
        if (null === Qe.unlockedBoss) return Ne === ee ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, Qe.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: Fe
        }, Qe.difficulty);
        const ge = this.translate(Qe.unlockedBoss.bossNameKey);
        return Ne === ee ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: ge
        }, Qe.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: ge,
            dungeon: Fe
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(ee, Me, Pe) {
        return this.hintHighlighting(ee, Me, "difficulty", {
          name: this.translate(ae[Pe]),
          colour: oe[Pe],
          icon: null
        })
      }
      hintHighlighting(ee, Me, Pe, Be) {
        let {
          name: fe,
          colour: Ee,
          icon: Ne
        } = Be;
        const Qe = this.translate(ee, {
          ...Me,
          [Pe]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(ee, {
            ...Me,
            [Pe]: fe
          }),
          highlight: 2 === Qe.length ? {
            before: Qe[0],
            name: fe,
            after: Qe[1],
            colour: Ee,
            icon: Ne
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var ee, Me, Pe;
        const Be = null !== (ee = null === (Me = this.authoritative) || void 0 === Me ? void 0 : Me.dungeons) && void 0 !== ee ? ee : [];
        var fe, Ee;
        Be.some((ee => ee.id === this.selected)) || (this.selected = null !== (fe = null === (Ee = Be[0]) || void 0 === Ee ? void 0 : Ee.id) && void 0 !== fe ? fe : null);
        const Ne = Be.map((ee => this.entry(ee)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: Ne,
          detail: null !== (Pe = Ne.find((ee => ee.selected))) && void 0 !== Pe ? Pe : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const hM = ["mining", "farming", "foraging", "fishing", "combat"],
      tM = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      eP = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function MP() {
      for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
      return Me.map(((ee, Me) => ({
        amount: ee,
        coins: tM[Me],
        xp: eP[Me]
      })))
    }
    const PP = MP(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      BP = MP(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      fP = MP(50, 100, 250, 500, 1e3, 2500, 5e3),
      EP = MP(25, 50, 100, 250, 500, 1e3),
      NP = MP(10, 25, 50, 100, 250, 500, 1e3),
      QP = MP(1, 5, 10, 25, 50);

    function FP(ee, Me) {
      return {
        id: ee,
        category: "fishing",
        item: Me,
        drops: [Me],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : NP
      }
    }
    const gP = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: BP
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: fP
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: fP
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: EP
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: EP
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: BP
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
        tiers: fP
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: BP
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: BP
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: BP
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: fP
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: fP
      }, FP("wheatfish", "Wheatfish"), FP("darter", "Darter"), FP("sunset_minnow", "Sunset Minnow"), FP("root_flounder", "Root Flounder"), FP("greenfin_loach", "Greenfin Loach"), FP("red_strongfish", "Red Strongfish"), FP("green_strongfish", "Green Strongfish"), FP("boomerang_fish", "Boomerang Fish"), FP("seahorse", "Seahorse"), FP("spined_stickleback", "Spined Stickleback"), FP("moon_strongfish", "Moon Strongfish"), FP("boulder_bass", "Boulder Bass"), FP("grass_snapper", "Grass Snapper"), FP("crystal_wheatfish", "Crystalized Wheatfish", QP), FP("moonstone_pupfish", "Moonstone Pupfish", QP), FP("reedglass_minnow", "Reedglass Minnow"), FP("mangrove_herring", "Mangrove Herring"), FP("mudline_perch", "Mudline Perch"), FP("coastal_mullet", "Coastal Mullet"), FP("reef_sardine", "Reef Sardine"), FP("root_perch", "Root Perch"), FP("driftwood_catfish", "Driftwood Catfish"), FP("aether_minnow", "Aether Minnow"), FP("needlefish", "Tri-Pointed Needlefish"), FP("threadfin_bream", "Threadfin Bream"), FP("mudbelly_tilapia", "Mudbelly Tilapia"), FP("rotslab_eel", "Rotslab Eel"), FP("polarflash_electron", "Polarflash Electron"), FP("mireback_carp", "Mireback Carp"), FP("blackwater_bream", "Blackwater Bream"), FP("stone_grouper", "Stone Grouper"), FP("shadeback_ray", "Shadeback Ray"), FP("glacial_silverfish", "Glacial Silverfish"), FP("hatchetfish", "Hatchetfish"), FP("moonlit_boomerang", "Moonlit Boomerang Fish"), FP("murkborne_ray", "Murkborne Ray"), FP("bamboo_catfish", "Bamboo Catfish"), FP("mossback_arapaima", "Mossback Arapaima"), FP("murk_stingray", "Murk Stingray"), FP("channel_sawfish", "Channel Sawfish"), FP("boned_sturgeon", "Boned Sturgeon"), FP("oarfish", "Oarfish"), FP("snakehead", "Snakehead", QP), FP("eldertide_leviathan", "Eldertide Leviathan", QP), FP("pithead", "Pithead"), FP("electric_eel", "Electric Eel"), FP("shadow_darter", "Shadow Darter"), FP("abyss_carp", "Abyss Carp"), FP("nomai_moray", "Nomai Moray"), FP("silver_dragonfish", "Silver Dragonfish"), FP("giant_moray", "Giant Moray"), FP("coelacanth", "Coelacanth", QP), FP("frost_herring", "Frost Herring"), FP("permafrost_halibut", "Permafrost Halibut"), FP("glacial_lanternfish", "Glacial Lanternfish"), FP("frozen_grenadier", "Frozen Grenadier"), FP("blackfin_icefish", "Blackfin Icefish"), FP("moonfish", "Moonfish"), FP("alpha_strongfish", "Alpha Moon Strongfish"), FP("deep_lanternfish", "Deepwater Lanternfish", QP), FP("pearlescent_moonfish", "Pearlescent Moonfish", QP), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: BP
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: EP
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: EP
      }],
      UP = (new Map(gP.map((ee => [ee.id, ee]))), new Map),
      KP = new Map;
    for (const yQ of gP) {
      for (const [ee, Me] of Object.entries(null !== (kP = yQ.blocks) && void 0 !== kP ? kP : {})) {
        var kP;
        UP.set(ee, {
          collection: yQ,
          amount: Me
        })
      }
      for (const ee of null !== (iP = yQ.drops) && void 0 !== iP ? iP : []) {
        var iP;
        KP.set(ee, yQ)
      }
    }

    function dP(ee, Me) {
      let Pe = 0;
      for (; Pe < ee.tiers.length && Me >= ee.tiers[Pe].amount;) Pe++;
      return Pe
    }
    const mP = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function OP(ee) {
      return mP[ee - 1]
    }
    const RP = "skyblockCollectionsView";
    class uP extends Fe {
      constructor(ee, Me) {
        let Pe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          Be = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ee => ee;
        super(ee, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = Me, this.locale = Pe, this.itemName = Be, this.counts = null, this.category = "mining", this.selected = gP[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = ee => {
          this.category = ee, this.selected = this.inCategory(ee)[0].id, this.emit()
        }, this.select = ee => {
          this.selected = ee, this.emit()
        }
      }
      setTranslator(ee, Me, Pe) {
        this.translate = ee, this.locale = Me, this.itemName = Pe, this.emit()
      }
      ZK(ee) {
        if (!this.Jd)
          if ("collOpen" !== ee.kind) {
            (ee.collFull || null === this.counts) && (this.counts = new Map);
            for (const [Me, Pe] of ee.collCounts) this.counts.set(Me, Pe);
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
        var ee;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const Me = this.inCategory(this.category).map((ee => this.collectionView(ee))),
          Pe = gP.reduce(((ee, Me) => ee + this.tierOf(Me)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: hM.map((ee => this.categoryView(ee))),
          collections: Me,
          detail: null !== (ee = Me.find((ee => ee.selected))) && void 0 !== ee ? ee : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(Pe)
          })
        }
      }
      categoryView(ee) {
        const Me = this.inCategory(ee),
          Pe = Me.reduce(((ee, Me) => ee + this.tierOf(Me)), 0),
          Be = Me.reduce(((ee, Me) => ee + Me.tiers.length), 0);
        return {
          id: ee,
          label: this.translate(`skyblockGame:${ee}`),
          icon: OM[ee],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(Pe),
            target: this.number(Be)
          }),
          selected: ee === this.category
        }
      }
      collectionView(ee) {
        var Me, Pe;
        const Be = null !== (Me = this.counts.get(ee.id)) && void 0 !== Me ? Me : 0,
          fe = dP(ee, Be),
          Ee = null !== (Pe = ee.tiers[fe]) && void 0 !== Pe ? Pe : null,
          Ne = 0 === fe ? 0 : ee.tiers[fe - 1].amount;
        return {
          id: ee.id,
          name: this.itemName(ee.item),
          icon: ee.item,
          selected: ee.id === this.selected,
          locked: 0 === Be,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(Be)
          }),
          tier: 0 === fe ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(fe),
          percent: null === Ee ? 100 : Math.min(100, (Be - Ne) / (Ee.amount - Ne) * 100),
          progress: null === Ee ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(Be),
            target: this.number(Ee.amount)
          }),
          nextReward: null === Ee ? null : this.reward(ee, Ee.coins, Ee.xp)
        }
      }
      reward(ee, Me, Pe) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(Me),
          xp: this.number(Pe),
          skill: this.translate(`skyblockGame:${ee.category}`)
        })
      }
      tierLabel(ee) {
        return this.translate("skyblockGame:collectionTier", {
          tier: OP(ee)
        })
      }
      tierOf(ee) {
        var Me;
        return dP(ee, null !== (Me = this.counts.get(ee.id)) && void 0 !== Me ? Me : 0)
      }
      inCategory(ee) {
        return gP.filter((Me => Me.category === ee))
      }
      number(ee) {
        return ee.toLocaleString(this.locale)
      }
    }
    const ZP = "skyblockPortalTransitView",
      SP = "skyblockPortalArrival";
    class rP {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.cU = ee, this.storage = Me, this.now = Pe, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      ZK(ee) {
        const Me = {
          zoneNameKey: ee.transitZoneNameKey,
          variation: ee.transitZoneVariation,
          colour: ee.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(SP, Me), this.show("departure", Me.zoneNameKey, Me.colour, ee.transitDurationMs, ee.transitDurationMs + 1500, (() => {
          this.storage.removeItem(SP)
        }))
      }
      resumeArrival(ee) {
        const Me = this.storage.getItem(SP);
        this.storage.removeItem(SP), null === Me || Me.variation !== ee || this.now() - Me.departedAt > 3e4 || this.show("arrival", Me.zoneNameKey, Me.colour, 3200, 2e4)
      }
      finishArrival(ee) {
        var Me;
        "arrival" === (null === (Me = this.view) || void 0 === Me ? void 0 : Me.phase) && this.view.token === ee && (this.clearTimer(), this.view = null, this.cU(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(ee, Me, Pe, Be, fe, Ee) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: ee,
          zoneNameKey: Me,
          colour: Pe,
          durationMs: Be
        }, this.cU(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.cU(null), null === Ee || void 0 === Ee || Ee()
        }), fe)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const IP = "skyblockDailyRewardView",
      DP = "skyblockDailyRewardCoin";
    class bP {
      constructor(ee, Me, Pe, Be) {
        let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          Ne = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          Qe = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          Fe = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.cU = ee, this.isBusy = Me, this.holdQuestPopups = Pe, this.onHeldCoinsChanged = Be, this.onCoinLanded = fe, this.onStarted = Ee, this.onFinished = Ne, this.onItemLanded = Qe, this.now = Fe, this.Gg = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var ee, Me;
        return null !== (ee = null === (Me = this.playing) || void 0 === Me ? void 0 : Me.view) && void 0 !== ee ? ee : null
      }
      getHeldCoins() {
        var ee, Me;
        let Pe = 0;
        for (const Be of this.Gg) Pe += Be.coins;
        return Pe - (null !== (ee = null === (Me = this.playing) || void 0 === Me ? void 0 : Me.released) && void 0 !== ee ? ee : 0)
      }
      ZK(ee) {
        "dailyRewardClaimed" !== ee.kind ? (this.queue.push(ee), this.IK()) : this.Gg.push({
          coins: ee.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      IK() {
        const ee = this.now();
        if (null === this.playing) return this.releaseUnshown(ee), void this.startNext(ee);
        const Me = this.playing,
          Pe = ee - Me.startedAt,
          Be = Me.view.flyingCoins,
          fe = function(ee, Me) {
            let Pe = 0;
            for (; Pe < Me && nP(Pe, Me) <= ee;) Pe++;
            return Pe
          }(Pe, Be);
        if (fe !== Me.landed) {
          for (let ee = fe - Me.landed > 2 ? fe - 1 : Me.landed; ee < fe; ee++) this.onCoinLanded(ee, Be);
          Me.landed = fe, Me.released = Math.round(Me.view.coins * fe / Be), this.onHeldCoinsChanged()
        }
        for (; Me.itemsLanded < Me.view.items.length && 2e3 + 160 * Me.itemsLanded + 630 <= Pe;) this.onItemLanded(Me.itemsLanded), Me.itemsLanded++;
        Pe >= Me.view.durationMs && (this.finish(), this.startNext(ee))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.Gg = [], this.cU(null)
      }
      startNext(ee) {
        if (0 === this.queue.length || this.isBusy()) return;
        const Me = this.queue.shift();
        this.token++;
        const Pe = {
          token: this.token,
          day: Me.dailyRewardDay,
          coins: Me.dailyRewardCoins,
          items: Me.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: Me.dailyRewardDay === ve ? 24 : 14
        };
        this.playing = {
          view: Pe,
          startedAt: ee,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.cU(Pe), this.onStarted(Pe)
      }
      finish() {
        this.Gg.shift(), this.playing = null, this.holdQuestPopups(!1), this.cU(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(ee) {
        if (this.queue.length > 0 || 0 === this.Gg.length) return;
        const Me = this.Gg.length;
        this.Gg = this.Gg.filter((Me => ee - Me.receivedAt < 6e4)), this.Gg.length !== Me && this.onHeldCoinsChanged()
      }
    }

    function vP(ee, Me) {
      return 450 + 715 * ee / (Me - 1)
    }

    function nP(ee, Me) {
      return vP(ee, Me) + 650
    }
    const AP = "skyblockMailboxView";
    class aP {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.cU = ee, this.isBusy = Me, this.onStarted = Pe, this.now = Be, this.waiting = [], this.playing = null, this.token = 0, this.itemName = ee => ee
      }
      getSnapshot() {
        var ee, Me;
        return null !== (ee = null === (Me = this.playing) || void 0 === Me ? void 0 : Me.view) && void 0 !== ee ? ee : null
      }
      setItemName(ee) {
        this.itemName = ee
      }
      ZK(ee) {
        this.waiting.push(...ee.mailLetters), this.IK()
      }
      IK() {
        const ee = this.now();
        null !== this.playing && ee - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.cU(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(ee)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.cU(null)
      }
      start(ee) {
        const Me = this.waiting.slice(0, 3);
        this.token++;
        const Pe = {
          token: this.token,
          letters: Me.map((ee => this.toView(ee))),
          more: this.waiting.length - Me.length,
          durationMs: 4500 + 700 * Me.length
        };
        this.waiting = [], this.playing = {
          view: Pe,
          startedAt: ee
        }, this.cU(Pe), this.onStarted(Pe)
      }
      toView(ee) {
        return {
          coins: ee.mailCoins,
          items: ee.mailItems.map((ee => {
            var Me;
            return {
              itemName: ee.mailItemName,
              amount: ee.mailItemAmount,
              label: null !== (Me = ee.mailItemLabel) && void 0 !== Me ? Me : this.itemName(ee.mailItemName)
            }
          })),
          reasonKey: ee.mailReasonKey,
          reasonParams: ee.mailReasonParams
        }
      }
    }
    const oP = "skyblockQuestGraphView",
      wP = "skyblockDevQuestJump";

    function JP(ee) {
      if (0 === ee.length) return "";
      const Me = [`M ${ee[0].x} ${ee[0].y}`];
      for (let Be = 1; Be < ee.length - 1; Be++) {
        const Pe = ee[Be + 1];
        Me.push(`Q ${ee[Be].x} ${ee[Be].y} ${(ee[Be].x+Pe.x)/2} ${(ee[Be].y+Pe.y)/2}`)
      }
      const Pe = ee[ee.length - 1];
      return Me.push(`L ${Pe.x} ${Pe.y}`), Me.join(" ")
    }

    function XP(ee, Me) {
      return ee < Me ? `${ee}|${Me}` : `${Me}|${ee}`
    }
    class lP extends Fe {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          Ne = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          Qe = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(ee, Pe, Be), this.translate = Me, this.requestJump = fe, this.requestArrive = Ee, this.storage = Ne, this.now = Qe, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = ee => {
          ee !== this.hoveredId && (this.hoveredId = ee, this.emit())
        }, this.jump = ee => {
          this.close(), this.requestJump(ee)
        }
      }
      ZK(ee) {
        if (!this.Jd)
          if ("graph" !== ee.kind) {
            if ("jumping" === ee.kind) {
              const Me = {
                questId: ee.graphQuestId,
                variation: ee.graphVariation,
                completes: ee.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(wP, Me)
            }
          } else {
            const Me = ++this.graphCount;
            Pe.e(135).then((() => Pe(7600))).then((Pe => {
              let {
                default: Be
              } = Pe;
              this.Jd || Me !== this.graphCount || (this.layout = function(ee, Me, Pe) {
                var Be, fe;
                const Ee = new ee.graphlib.Graph;
                Ee.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), Ee.setDefaultEdgeLabel((() => ({})));
                const Ne = new Set;
                for (const Ue of Me) Ne.add(Ue.graphQuestId), Ee.setNode(Ue.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const Qe = Pe.filter((ee => Ne.has(ee.graphFromId) && Ne.has(ee.graphToId) && ee.graphFromId !== ee.graphToId)),
                  Fe = new Map;
                for (const Ue of [...Qe].sort(((ee, Me) => Number("awaits" === ee.graphEdgeKind) - Number("awaits" === Me.graphEdgeKind)))) {
                  const ee = XP(Ue.graphFromId, Ue.graphToId);
                  Fe.has(ee) || (Fe.set(ee, Ue), Ee.setEdge(Ue.graphFromId, Ue.graphToId))
                }
                ee.layout(Ee);
                const ge = Ee.graph();
                return {
                  width: Math.ceil(null !== (Be = ge.width) && void 0 !== Be ? Be : 0),
                  height: Math.ceil(null !== (fe = ge.height) && void 0 !== fe ? fe : 0),
                  nodes: Me.map((ee => {
                    var Me, Pe;
                    const Be = Ee.node(ee.graphQuestId);
                    return {
                      node: ee,
                      left: (null !== (Me = Be.x) && void 0 !== Me ? Me : 0) - 95,
                      top: (null !== (Pe = Be.y) && void 0 !== Pe ? Pe : 0) - 26
                    }
                  })),
                  edges: Qe.map((ee => {
                    var Me;
                    const Pe = Fe.get(XP(ee.graphFromId, ee.graphToId)),
                      Be = null !== (Me = Ee.edge(Pe.graphFromId, Pe.graphToId).points) && void 0 !== Me ? Me : [];
                    return {
                      edge: ee,
                      key: `${ee.graphFromId}|${ee.graphToId}|${ee.graphEdgeKind}`,
                      path: JP(Pe.graphFromId === ee.graphFromId ? Be : [...Be].reverse())
                    }
                  })),
                  plans: new Map(Me.map((ee => [ee.graphQuestId, new Set([ee.graphQuestId, ...ee.graphPlanIds])])))
                }
              }(Be, ee.graphNodes, ee.graphEdges), this.show())
            })).catch((ee => {
              console.error("The quest graph could not be laid out", ee)
            }))
          }
      }
      resumeJump(ee) {
        const Me = this.storage.getItem(wP);
        this.storage.removeItem(wP), null === Me || Me.variation !== ee || this.now() - Me.departedAt > 6e4 || this.requestArrive(Me.questId, Me.completes)
      }
      setTranslator(ee) {
        this.translate = ee, this.emit()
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
        var ee, Me;
        return null !== (ee = null === this.hoveredId || null === (Me = this.layout) || void 0 === Me ? void 0 : Me.plans.get(this.hoveredId)) && void 0 !== ee ? ee : new Set
      }
      buildSnapshot() {
        const ee = this.layout;
        if (null === ee) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const Me = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: ee.width,
          height: ee.height,
          nodes: ee.nodes.map((ee => {
            let {
              node: Pe,
              left: Be,
              top: fe
            } = ee;
            return {
              id: Pe.graphQuestId,
              name: this.translate(Pe.graphNameKey),
              detail: null === Pe.graphGiverName ? Pe.graphZoneId : `${Pe.graphGiverName} \xb7 ${Pe.graphZoneId}`,
              state: Pe.graphState,
              left: Be,
              top: fe,
              inPlan: Me.has(Pe.graphQuestId),
              hovered: Pe.graphQuestId === this.hoveredId
            }
          })),
          edges: ee.edges.map((ee => {
            let {
              edge: Pe,
              key: Be,
              path: fe
            } = ee;
            return {
              key: Be,
              kind: Pe.graphEdgeKind,
              path: fe,
              inPlan: Me.has(Pe.graphFromId) && Me.has(Pe.graphToId)
            }
          })),
          planning: Me.size > 0
        }
      }
    }
    var GP = Pe(39516);
    const VP = 250,
      yP = 2150,
      LP = -2.8,
      CP = 2.2,
      WP = -27,
      YP = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      TP = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      xP = Math.round(50 + 1e3 * (TP.delay + TP.period / 2)),
      HP = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      qP = Array.from({
        length: 26
      }, ((ee, Me) => {
        const Pe = 2.39996 * Me,
          Be = .5 + .618034 * Me % 1 * .23,
          fe = Me % 3 !== 2;
        return {
          rune: fe ? HP[7 * Me % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(Pe)*Be).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(Pe)*Be).toFixed(3)})`,
            "--spin": 40 * (Me % 5 - 2) + "deg",
            "--size": (fe ? 1 + Me % 4 * .2 : .3 + Me % 2 * .15) + "rem",
            "--duration": `${(1.8+7*Me%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*Me%3).toFixed(2)}s`
          }
        }
      }));

    function zP(ee, Me) {
      return Array.from({
        length: 30 + 3 * ee + (Me ? 10 : 0)
      }, ((ee, Me) => {
        const Pe = Me < 4,
          Be = Pe ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          fe = Pe ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          Ee = Pe ? 2.2 : .6 + Math.random(),
          Ne = Pe ? .3 : Math.random() < .5 ? .16 : .24,
          Qe = Pe ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": Be,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${fe.toFixed(2)}rem`,
          "--length": `${Ee.toFixed(2)}rem`,
          "--width": `${Ne}rem`,
          "--duration": `${Math.round(Qe)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function pP(ee) {
      let {
        zeta: Me,
        period: Pe
      } = ee;
      const Be = 2 * Math.PI / Pe;
      return {
        w: Be,
        decay: Me * Be / Math.sqrt(1 - Me * Me)
      }
    }
    let cP = !1;

    function jP() {
      if (cP) return;
      cP = !0;
      const ee = document.createElement("style");
      ee.textContent = function() {
        const ee = pP(YP),
          Me = pP(TP),
          Pe = Me => Math.exp(-ee.decay * Me) * Math.sin(ee.w * Me),
          Be = Pe(Math.atan(ee.w / ee.decay) / ee.w),
          fe = .25,
          Ee = 2.15,
          Ne = Math.round(215),
          Qe = [];
        for (let Fe = 0; Fe <= Ne; Fe++) {
          const ee = Fe / Ne * Ee;
          let ge = Math.sin(Math.min(ee, fe) / fe * Math.PI / 2) ** 2,
            Ue = 0,
            Ke = 1,
            ke = 1 - .2 * ge,
            ie = 1;
          if (ee >= fe) {
            const Ne = ee - fe,
              Qe = Math.max(0, Ne - .05);
            ge = Math.exp(-Qe / .05), Ue = Pe(Qe + YP.lead * (1 - Math.exp(-Qe / YP.rush))) / Be;
            const Fe = Qe - TP.delay,
              de = Fe <= 0 ? 0 : 1 - Math.exp(-Me.decay * Fe) * (Math.cos(Me.w * Fe) + Me.decay / Me.w * Math.sin(Me.w * Fe)),
              me = Math.max(0, (ee - 1.77) / (Ee - 1.77));
            Ke = (1 + (TP.to - 1) * de) * (1 + .08 * me), ke = 1.1 + 1.5 * Math.exp(-Ne / .07) + .3 * Math.exp(-(((1e3 * Ne - xP) / 100) ** 2)) + .8 * me, ie = 1 - me ** 1.5
          }
          const de = .15 * ge + LP * Ue,
            me = -.1 * ge + CP * Ue,
            Oe = 3 * ge + WP * Ue;
          Qe.push(`${(Fe/Ne*100).toFixed(3)}% { opacity: ${ie.toFixed(3)}; transform: translate(${de.toFixed(3)}rem, ${me.toFixed(3)}rem) rotate(${Oe.toFixed(2)}deg) scale(${Ke.toFixed(3)}); filter: brightness(${ke.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${Qe.join(" ")} }`
      }(), document.head.append(ee)
    }
    const sP = "skyblockForgeView",
      hP = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class tP extends Fe {
      constructor(ee, Me, Pe, Be, fe) {
        super(ee, Pe, Be), this.translate = Me, this.requestForge = fe, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.pacing = null, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (ee, Me) => {
          var Pe, Be;
          null !== this.forging || (null !== (Pe = this.owned[(0, GP.n)(Me, ee)]) && void 0 !== Pe ? Pe : 0) <= 0 || (this.selected[ee] = this.selected[ee] === Me ? null : Me, this.status = null, null === (Be = this.onPartSelected) || void 0 === Be || Be.call(this), this.emit())
        }, this.forge = ee => {
          var Me, Pe;
          const Be = this.selectedParts();
          if (null === Be || this.isPending() || !this.open) return;
          const fe = (0, GP.j)(Be);
          if (null === fe || fe.coalCost > this.coal) return;
          const Ee = this.preview(fe),
            Ne = null !== (Me = null === (Pe = this.onForgeStarted) || void 0 === Pe ? void 0 : Pe.call(this, Ee.tier, Ee.named, ee)) && void 0 !== Me ? Me : () => {};
          if (this.dropArrival(), ee) {
            const ee = {
              id: ++this.forgeId,
              preview: Ee,
              timers: [],
              stopSounds: Ne,
              landed: !1,
              reply: null
            };
            ee.timers.push(setTimeout((() => {
              ee.landed = !0, null !== ee.reply && (this.apply(ee.reply), ee.reply = null, this.emit())
            }), VP), setTimeout((() => {
              this.finishForge(ee)
            }), yP)), this.forging = ee
          }
          this.awaitingReply = !0, this.pacing = setTimeout((() => {
            this.pacing = null, this.emit()
          }), 2500), this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestForge(Be)
        }, this.snapshot = this.buildSnapshot()
      }
      ZK(ee) {
        var Me;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ee.forgeMessageKind) return this.dropForge(), this.apply(ee), this.status = null, this.show(), void(null === (Me = this.onOpened) || void 0 === Me || Me.call(this));
        const Pe = this.forging;
        if (null !== Pe && null !== ee.forgeRefusalKey) this.dropForge();
        else if (null !== Pe && !Pe.landed) return void(Pe.reply = ee);
        this.apply(ee), this.emit()
      }
      apply(ee) {
        if (this.owned = ee.forgeOwnedParts, this.coal = ee.forgeCoalOwned, this.keepSelectionOwned("open" === ee.forgeMessageKind), null !== ee.forgeForgedSwordId) {
          var Me;
          const Pe = (0, GP.j)(ee.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (Me = null === Pe || void 0 === Pe ? void 0 : Pe.displayName) && void 0 !== Me ? Me : ""
            }
          }
        } else null !== ee.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: ee.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(ee) {
        this.translate = ee, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(ee) {
        var Me;
        this.forging = null;
        const Pe = this.selectedParts(),
          Be = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: ee.id,
          sameSword: null !== Pe && (null === (Me = (0, GP.j)(Pe)) || void 0 === Me ? void 0 : Me.displayName) === ee.preview.name,
          timer: Be
        }, this.emit()
      }
      dropForge() {
        const ee = this.forging;
        if (null !== ee) {
          this.forging = null;
          for (const Me of ee.timers) clearTimeout(Me);
          ee.stopSounds(), null !== ee.reply && this.apply(ee.reply)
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
        var ee, Me, Pe;
        const Be = this.selectedParts(),
          fe = null === Be ? null : (0, GP.j)(Be),
          Ee = null !== (ee = null === (Me = this.forging) || void 0 === Me ? void 0 : Me.preview) && void 0 !== ee ? ee : null === fe ? null : this.preview(fe);
        return {
          enabled: this.received,
          open: this.open,
          slots: GP.i.map((ee => ({
            kind: ee,
            label: this.translate(hP[ee]),
            parts: this.partsFor(ee)
          }))),
          coalOwned: this.coal,
          preview: Ee,
          unformedSword: GP.h[null !== (Pe = this.selected.Blade) && void 0 !== Pe ? Pe : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((ee => ee > 0)),
          canForge: null !== Ee && !Ee.coalShort && !this.isPending(),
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
      preview(ee) {
        return {
          name: ee.displayName,
          lore: ee.lore,
          baseSword: ee.baseSword,
          enchantmentTier: ee.enchantmentTier,
          tier: Number(ee.enchantmentTier.slice(-1)),
          named: ee.named,
          stats: this.stats(ee),
          effects: ee.effects,
          coalCost: ee.coalCost,
          coalShort: null === this.forging && ee.coalCost > this.coal
        }
      }
      partsFor(ee) {
        const Me = [];
        for (const Be of GP.e) {
          var Pe;
          const fe = (0, GP.n)(Be, ee),
            Ee = null !== (Pe = this.owned[fe]) && void 0 !== Pe ? Pe : 0;
          Ee > 0 && Me.push({
            material: Be,
            itemName: fe,
            owned: Ee,
            selected: this.selected[ee] === Be,
            placeholder: !1
          })
        }
        if (0 === Me.length) {
          const Pe = GP.e[0];
          Me.push({
            material: Pe,
            itemName: (0, GP.n)(Pe, ee),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return Me
      }
      stats(ee) {
        const Me = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${ee.powerMultiplier.toFixed(2)}`,
          better: ee.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${ee.damageMultiplier.toFixed(2)}`,
          better: ee.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/ee.cooldownMultiplier).toFixed(2)}`,
          better: ee.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${ee.knockbackMultiplier.toFixed(2)}`,
          better: ee.knockbackMultiplier > 1
        }];
        return ee.reachBonus > 0 && Me.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${ee.reachBonus.toFixed(1)}`,
          better: !0
        }), ee.damageReduction > 0 && Me.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*ee.damageReduction)}%`,
          better: !0
        }), Me
      }
      selectedParts() {
        const {
          Blade: ee,
          Guard: Me,
          Handle: Pe
        } = this.selected;
        return null === ee || null === Me || null === Pe ? null : {
          blade: ee,
          guard: Me,
          handle: Pe
        }
      }
      keepSelectionOwned(ee) {
        for (const Pe of GP.i) {
          var Me;
          const Be = this.selected[Pe];
          if (null !== Be && (null !== (Me = this.owned[(0, GP.n)(Be, Pe)]) && void 0 !== Me ? Me : 0) > 0) continue;
          if (!ee) {
            this.selected[Pe] = null;
            continue
          }
          const fe = [...GP.e].reverse().find((ee => {
            var Me;
            return (null !== (Me = this.owned[(0, GP.n)(ee, Pe)]) && void 0 !== Me ? Me : 0) > 0
          }));
          this.selected[Pe] = null !== fe && void 0 !== fe ? fe : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), null !== this.pacing && (clearTimeout(this.pacing), this.pacing = null), super.dispose()
      }
    }
    const eB = "skyblockSmugglerView",
      MB = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class PB extends Fe {
      constructor(ee, Me, Pe, Be, fe) {
        super(ee, Pe, Be), this.translate = Me, this.requestBuy = fe, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.pacing = null, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = ee => ee, this.onBought = null, this.buy = ee => {
          const Me = this.deals[ee];
          void 0 !== Me && !this.isPending() && this.open && !this.soldOut.has(ee) && this.canAfford(Me) && (this.awaitingReply = !0, this.pacing = setTimeout((() => {
            this.pacing = null, this.emit()
          }), 2500), this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestBuy(this.day, ee))
        }, this.snapshot = this.buildSnapshot()
      }
      ZK(ee) {
        if (this.received = !0, this.day = ee.smugglerDay, this.deals = ee.smugglerDeals, this.rivets = ee.smugglerRivetsOwned, this.crests = ee.smugglerCrestsOwned, this.soldOut = new Set(ee.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + ee.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ee.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = ee.smugglerBoughtSlot, null !== ee.smugglerBoughtSlot) {
          var Me, Pe;
          const Be = this.deals[ee.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === Be ? "" : this.dealName(Be),
              amount: String(null !== (Me = null === Be || void 0 === Be ? void 0 : Be.smugglerDealAmount) && void 0 !== Me ? Me : 0)
            }
          }, this.boughtCount++, null === (Pe = this.onBought) || void 0 === Pe || Pe.call(this)
        } else null !== ee.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: ee.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(ee, Me, Pe) {
        this.translate = ee, void 0 !== Pe && (this.itemName = Pe), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(ee) {
        if (null !== ee.smugglerDealUniqueName) return ee.smugglerDealUniqueName;
        const Me = MB[ee.smugglerDealItem];
        return void 0 === Me ? this.itemName(ee.smugglerDealItem) : this.translate(Me)
      }
      canAfford(ee) {
        return ee.smugglerDealRivets <= this.rivets && ee.smugglerDealCrests <= this.crests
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
          deals: this.deals.map(((ee, Me) => ({
            slot: Me,
            itemName: ee.smugglerDealItem,
            displayName: this.dealName(ee),
            enchantmentTier: ee.smugglerDealEnchantmentTier,
            amount: ee.smugglerDealAmount,
            rivets: ee.smugglerDealRivets,
            crests: ee.smugglerDealCrests,
            soldOut: this.soldOut.has(Me),
            justBought: this.boughtSlot === Me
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
    const BB = "skyblockPassageView",
      fB = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function EB(ee, Me) {
      return ee(fB[Me])
    }

    function NB(ee, Me, Pe, Be) {
      const fe = Math.ceil((Pe - Be) / 864e5),
        Ee = EB(ee, Me);
      return fe > 1 ? ee("skyblockGame:passageNextDays", {
        phase: Ee,
        days: String(fe)
      }) : ee("skyblockGame:passageNextSoon", {
        phase: Ee
      })
    }
    class QB extends Fe {
      constructor(ee, Me, Pe, Be) {
        let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(ee, Pe, Be), this.translate = Me, this.now = fe, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = ee => ee, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      ZK(ee) {
        this.message = ee, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(ee, Me, Pe) {
        this.translate = ee, void 0 !== Pe && (this.itemName = Pe), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(ee) {
        return {
          itemName: ee.passageFish,
          displayName: this.itemName(ee.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(ee.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const ee = this.message;
        return null === ee ? {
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
          phase: ee.passagePhase,
          phaseName: EB(this.translate, ee.passagePhase),
          visitors: ee.passageVisitors.map((ee => this.describe(ee))),
          resting: this.describe(ee.passageResting),
          nextPhase: ee.passageNextPhase,
          next: NB(this.translate, ee.passageNextPhase, ee.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    var FB = Pe(41147);
    const gB = "skyblockKeepersChairView";
    class UB extends Fe {
      constructor(ee, Me, Pe, Be, fe) {
        let Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          Ne = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : new FB.d;
        super(ee, Pe, Be), this.translate = Me, this.requestAim = fe, this.now = Ee, this.pacer = Ne, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.unsubscribePacer = void 0, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = ee => ee, this.aim = ee => {
          !this.awaitingReply && this.open && this.atChair && ee !== this.favoured && (null === ee || this.islands.some((Me => Me.keepersChairIslandId === ee && Me.keepersChairIslandRelit))) && this.pacer.tryStart() && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestAim(null !== ee && void 0 !== ee ? ee : "none"))
        }, this.snapshot = this.buildSnapshot(), this.unsubscribePacer = Ne.subscribe((() => {
          this.emit()
        }))
      }
      ZK(ee) {
        var Me, Pe;
        this.received = !0;
        const Be = this.favoured,
          fe = this.atChair;
        var Ee;
        return this.islands = ee.keepersChairIslands, this.favoured = ee.keepersChairFavoured, this.passage = null !== (Me = ee.keepersChairPassage) && void 0 !== Me ? Me : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (Pe = ee.keepersChairAtChair) || void 0 === Pe || Pe, "place" === ee.keepersChairMessageKind ? (!fe && this.atChair && "refused" === (null === (Ee = this.status) || void 0 === Ee ? void 0 : Ee.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ee.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== ee.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: ee.keepersChairRefusalKey,
          island: null
        } : this.favoured !== Be && (this.status = null === this.favoured ? {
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
      receivePassage(ee) {
        this.received && (this.passage = ee, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(ee, Me, Pe) {
        this.translate = ee, void 0 !== Pe && (this.itemName = Pe), this.emit()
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
      islandName(ee) {
        const Me = this.islands.find((Me => Me.keepersChairIslandId === ee));
        return void 0 === Me ? ee : this.translate(Me.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const ee = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          Me = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((ee => {
            const Me = ee.keepersChairFeaturedFish;
            return {
              id: ee.keepersChairIslandId,
              name: this.translate(ee.keepersChairIslandNameKey),
              relit: ee.keepersChairIslandRelit,
              featuredFish: null === Me ? null : {
                itemName: Me,
                displayName: this.itemName(Me)
              },
              favoured: ee.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.isPending(),
          status: null === ee ? null : {
            tone: ee.tone,
            text: this.translate(ee.key, null === ee.island ? void 0 : {
              island: this.islandName(ee.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === Me ? null : {
            phase: Me.keepersChairPassagePhase,
            phaseName: EB(this.translate, Me.keepersChairPassagePhase),
            nextPhase: Me.keepersChairPassageNextPhase,
            next: NB(this.translate, Me.keepersChairPassageNextPhase, Me.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), this.unsubscribePacer(), super.dispose()
      }
    }
    const KB = "skyblockReachLogView",
      kB = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      iB = "Caught Fish",
      dB = [1, 2, 4];

    function mB(ee, Me) {
      return ee.map((ee => ({
        ...ee,
        reachLogPageFish: ee.reachLogPageFish.map((ee => ({
          ...ee,
          reachLogFishFresh: Me(ee)
        })))
      })))
    }
    class OB extends Fe {
      constructor(ee, Me, Pe, Be, fe) {
        let Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : new FB.d;
        super(ee, Pe, Be), this.translate = Me, this.requestOpen = fe, this.pacer = Ee, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.unsubscribePacer = void 0, this.itemName = ee => ee, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : this.pacer.tryStart() && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestOpen()))
        }, this.selectPage = ee => {
          this.pages.some((Me => Me.reachLogIslandId === ee)) && (this.selected = ee, this.emit())
        }, this.snapshot = this.buildSnapshot(), this.unsubscribePacer = Ee.subscribe((() => {
          this.emit()
        }))
      }
      ZK(ee) {
        if (this.received = !0, "status" === ee.reachLogMessageKind) return !0 === ee.reachLogNews && this.markNews(), this.serverFresh = ee.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const Me = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== ee.reachLogMessageKind)
          if (this.pageViews = null, this.pages = mB(ee.reachLogPages, (ee => ee.reachLogFishFresh || this.heldFresh.has(ee.reachLogFishItem))), this.letGoShown = ee.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, Me) this.showPages();
          else {
            for (const ee of this.pages)
              for (const Me of ee.reachLogPageFish) Me.reachLogFishFresh && this.heldFresh.add(Me.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(ee, Me, Pe) {
        this.translate = ee, this.pageViews = null, void 0 !== Pe && (this.itemName = Pe), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = mB(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var ee, Me, Pe, Be;
        const fe = this.pages.find((ee => ee.reachLogPageFish.some((ee => ee.reachLogFishFresh))));
        if (void 0 !== fe) return fe.reachLogIslandId;
        if (null !== this.selected && this.pages.some((ee => ee.reachLogIslandId === this.selected))) return this.selected;
        return null !== (ee = null !== (Me = null === (Pe = this.pages.filter((ee => ee.reachLogIslandAwake)).at(-1)) || void 0 === Pe ? void 0 : Pe.reachLogIslandId) && void 0 !== Me ? Me : null === (Be = this.pages[0]) || void 0 === Be ? void 0 : Be.reachLogIslandId) && void 0 !== ee ? ee : null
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
        return this.pages.map((ee => {
          var Me;
          return {
            id: ee.reachLogIslandId,
            name: this.translate(ee.reachLogIslandNameKey),
            awake: ee.reachLogIslandAwake,
            gold: ee.reachLogPageGold,
            caught: ee.reachLogPageFish.filter((ee => ee.reachLogFishCaught && !ee.reachLogFishVisitor)).length,
            total: ee.reachLogPageFish.filter((ee => !ee.reachLogFishVisitor)).length,
            fish: ee.reachLogPageFish.map((ee => {
              const Me = ee.reachLogFishBestKg;
              return {
                itemName: ee.reachLogFishItem,
                name: ee.reachLogFishCaught ? this.itemName(ee.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: ee.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / ee.reachLogFishChance))
                }),
                best: ee.reachLogFishCaught ? null === Me ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: Me.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: ee.reachLogFishMarks,
                ribbons: dB.map((Me => 0 !== (ee.reachLogFishRibbons & Me))),
                glimmer: 0 !== (8 & ee.reachLogFishRibbons),
                halo: 0 !== (32 & ee.reachLogFishRibbons),
                fresh: ee.reachLogFishFresh,
                visitor: ee.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (Me = ee.reachLogPageReturner) && void 0 !== Me ? Me : null)
          }
        }))
      }
      buildReturner(ee) {
        return null === ee ? null : {
          itemName: ee.reachLogReturnerFishItem,
          line: this.translate(ee.reachLogReturnerLineKey, {
            name: this.translate(ee.reachLogReturnerNameKey),
            trinket: this.translate(ee.reachLogReturnerTrinketKey)
          }),
          back: ee.reachLogReturnerBack
        }
      }
      receivePassagePhase(ee) {
        null !== this.passagePhase && this.passagePhase !== ee && (this.pagesCurrent = !1), this.passagePhase = ee
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), this.unsubscribePacer(), super.dispose()
      }
    }
    const RB = "skyblockLampLightView";
    class uB {
      constructor(ee, Me, Pe, Be) {
        this.cU = ee, this.translate = Me, this.requestCommand = Pe, this.pacer = Be, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.awaitingTag = null, this.awaitingOff = !1, this.offQueued = !1, this.offTag = null, this.lastTag = 0, this.replyTimeout = null, this.offTimeout = null, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.Jd = !1, this.unsubscribePacer = void 0, this.removePriority = void 0, this.getSnapshot = () => this.snapshot, this.setRelease = ee => {
          ee ? this.send("release on") : this.awaitingOff || (this.awaitingOff = !0, this.offQueued = !0, this.sendQueuedOff(), this.emit())
        }, this.buy = ee => {
          this.send(`buy ${ee}`)
        }, this.socket = ee => {
          this.send(`socket ${null!==ee&&void 0!==ee?ee:Xe}`)
        }, this.wearTint = ee => {
          this.send(`tint ${null!==ee&&void 0!==ee?ee:Xe}`)
        }, this.setSituation = ee => {
          this.situation = ee, this.emit()
        }, this.snapshot = this.buildSnapshot(), this.unsubscribePacer = Be.subscribe((() => {
          this.sendQueuedOff(), this.emit()
        })), this.removePriority = Be.addPriority({
          waiting: () => this.offQueued,
          flush: () => {
            this.sendQueuedOff()
          }
        })
      }
      ZK(ee) {
        if (this.message = ee, null !== ee.lampLightShop && (this.shop = ee.lampLightShop), "open" === ee.lampLightKind && (this.refusalKey = null), "reply" === ee.lampLightKind) {
          var Me;
          const fe = null !== (Me = ee.lampLightReplyTag) && void 0 !== Me ? Me : null,
            Ee = null !== fe && fe === this.offTag;
          var Pe, Be;
          if (Ee ? this.settleOff() : null !== fe && fe !== this.awaitingTag || this.settleReply(), this.refusalKey = ee.lampLightRefusalKey, null !== ee.lampLightBought && !Ee) this.sparkle = {
            id: ee.lampLightBought,
            count: (null !== (Pe = null === (Be = this.sparkle) || void 0 === Be ? void 0 : Be.count) && void 0 !== Pe ? Pe : 0) + 1
          }
        }
        ee.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === ee.lampLightKind && (this.lastGained = ee.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(ee) {
        ee !== this.atChair && (this.atChair = ee, ee && (this.refusalKey = null), this.emit())
      }
      setTranslator(ee, Me) {
        this.translate = ee, this.locale = null !== Me && void 0 !== Me ? Me : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.clearReplyTimeout(), this.settleOff(), this.unsubscribePacer(), this.removePriority(), this.message = null, this.shop = null, this.emit(), this.Jd = !0
      }
      send(ee) {
        var Me;
        if (null !== this.awaitingTag || "ready" !== (null === (Me = this.message) || void 0 === Me ? void 0 : Me.lampLightStatus) || !this.atChair) return;
        if (this.sendQueuedOff(), this.offQueued || !this.pacer.tryStart()) return;
        const Pe = this.nextTag();
        this.awaitingTag = Pe, this.replyTimeout = setTimeout((() => {
          this.replyTimeout = null, this.awaitingTag = null, this.emit()
        }), 8e3), this.requestCommand(`lamplight-${ee} ${Pe}`), this.emit()
      }
      sendQueuedOff() {
        if (!this.offQueued || !this.pacer.canSendPriority()) return;
        this.offQueued = !1;
        const ee = this.nextTag();
        this.offTag = ee, this.pacer.start(), this.offTimeout = setTimeout((() => {
          this.offTimeout = null, this.awaitingOff = !1, this.offTag = null, this.emit()
        }), 8e3), this.requestCommand(`lamplight-release off ${ee}`)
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
        this.Jd || (this.snapshot = this.buildSnapshot(), this.cU(this.snapshot))
      }
      formatLight(ee) {
        return Math.floor(ee).toLocaleString(this.locale)
      }
      formatPercent(ee) {
        const Me = 100 * ee;
        return Me >= 10 ? Math.round(Me).toLocaleString(this.locale) : Me.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(ee, Me) {
        if ("bite" === ee) return this.translate("skyblockGame:lampLightBite", {
          seconds: (Me.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === ee) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(Me.lampLightRareChance)
        });
        if ("notice" === ee) return null === Me.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(Me.lampLightNoticeChance)
        });
        const Pe = "meter" === ee ? Me.lampLightMeterCatches : Me.lampLightBloomCatches;
        return null === Pe ? null : this.translate("meter" === ee ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(Pe))
        })
      }
      oddsLines(ee, Me) {
        const Pe = (ee, Me) => {
            var Pe;
            return null !== (Pe = {
              bite: Me.lampLightBiteMs,
              rare: Me.lampLightRareChance,
              meter: Me.lampLightMeterCatches,
              bloom: Me.lampLightBloomCatches,
              notice: Me.lampLightNoticeChance
            } [ee]) && void 0 !== Pe ? Pe : 0
          },
          Be = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          fe = [];
        for (const Ee of ["bite", "rare", "meter", "bloom", "notice"]) {
          const Ne = this.formatOdds(Ee, ee),
            Qe = this.formatOdds(Ee, Me);
          if (null === Ne || null === Qe || "bite" !== Ee && "rare" !== Ee && Ne === Qe) continue;
          const Fe = Pe(Ee, Me) - Pe(Ee, ee),
            ge = Be[Ee] ? Fe < 0 : Fe > 0;
          fe.push({
            label: Ee,
            before: Ne,
            after: Qe,
            tone: Ne === Qe ? "same" : ge ? "better" : "worse"
          })
        }
        return fe
      }
      charmView(ee, Me, Pe) {
        const Be = ee.lampLightCharmId.charAt(0).toUpperCase() + ee.lampLightCharmId.slice(1),
          fe = "bloom" === this.situation;
        return {
          id: ee.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${Be}`),
          effect: this.translate(`skyblockGame:lampLightCharm${Be}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(ee.lampLightCharmCost)
          }),
          owned: ee.lampLightCharmOwned,
          affordable: Pe >= ee.lampLightCharmCost,
          socketed: Me.lampLightSocketed === ee.lampLightCharmId,
          lines: this.oddsLines(fe ? Me.lampLightBareBloom : Me.lampLightBareOpen, fe ? ee.lampLightCharmBloom : ee.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var ee, Me, Pe, Be;
        const fe = this.message,
          Ee = "ready" === (null === fe || void 0 === fe ? void 0 : fe.lampLightStatus) ? this.shop : null,
          Ne = null !== (ee = null === fe || void 0 === fe ? void 0 : fe.lampLightBalance) && void 0 !== ee ? ee : 0,
          Qe = this.atChair,
          Fe = "loading" === (null === fe || void 0 === fe ? void 0 : fe.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === fe || void 0 === fe ? void 0 : fe.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          ge = "ready" !== (null === fe || void 0 === fe ? void 0 : fe.lampLightStatus) || Qe ? null !== (Me = this.refusalKey) && void 0 !== Me ? Me : Fe : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== fe && "locked" !== fe.lampLightStatus,
          status: null !== (Pe = null === fe || void 0 === fe ? void 0 : fe.lampLightStatus) && void 0 !== Pe ? Pe : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(Ne)
          }),
          releasing: null !== (Be = null === fe || void 0 === fe ? void 0 : fe.lampLightReleasing) && void 0 !== Be && Be,
          gained: null === fe || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === fe || void 0 === fe ? void 0 : fe.lampLightStatus) && Qe && !this.isPending(),
          situation: this.situation,
          shop: null === Ee ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: Ee.lampLightOddsRod,
              island: this.translate(Ee.lampLightIslandNameKey)
            }),
            heldRod: null !== Ee.lampLightHeldRod,
            charms: Ee.lampLightCharms.map((ee => this.charmView(ee, Ee, Ne))),
            tints: Ee.lampLightTints.map((ee => {
              const Me = ee.lampLightTintId,
                [Pe, Be, fe] = ee.lampLightTintColour;
              return {
                id: Me,
                name: this.translate(`skyblockGame:lampLightTint${Me.charAt(0).toUpperCase()}${Me.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(ee.lampLightTintCost)
                }),
                owned: ee.lampLightTintOwned,
                affordable: Ne >= ee.lampLightTintCost,
                wearing: Ee.lampLightTint === Me,
                colour: `rgb(${Pe}, ${Be}, ${fe})`
              }
            })),
            wearingIslandColours: null === Ee.lampLightTint
          },
          notice: null === ge ? null : this.translate(ge),
          sparkle: this.sparkle
        }
      }
    }
    const ZB = "skyblockMagmawardView";
    class SB {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.cU = ee, this.now = Me, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = We.map((() => 0)), this.wornAt = We.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      ZK(ee) {
        var Me, Pe;
        const Be = We.map(((Me, Pe) => !0 === ee.magmawardPiecesWorn[Pe]));
        if (!Be.includes(!0)) return this.snapshot = null, void this.cU(null);
        const fe = this.now(),
          Ee = this.snapshot;
        null === Ee && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const Ne = ee.magmawardFuelCarried,
          Qe = !Be.includes(!1);
        let Fe = null !== (Me = null === Ee || void 0 === Ee ? void 0 : Ee.pulse) && void 0 !== Me ? Me : null,
          ge = null !== (Pe = null === Ee || void 0 === Ee ? void 0 : Ee.flare) && void 0 !== Pe ? Pe : null;
        ee.magmawardFuelBurned ? (Fe = "burn", ge = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = fe, this.flareAt = fe) : null !== Ee && Ne > Ee.fuel && (Fe = "gain", this.pulseToken++, this.pulseAt = fe), Qe && null !== Ee && !Ee.fullSet && (ge = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = fe, this.setLitAt = fe);
        const Ue = We.map(((ee, Me) => (Be[Me] && null !== Ee && !Ee.pieces[Me].worn && (this.wornTokens[Me]++, this.wornAt[Me] = fe), {
          itemName: ee,
          worn: Be[Me],
          wornToken: this.wornTokens[Me],
          justWorn: Be[Me] && this.isPlaying(this.wornAt[Me], fe)
        })));
        this.snapshot = {
          pieces: Ue,
          wornCount: Be.filter(Boolean).length,
          fullSet: Qe,
          fuel: Ne,
          fuelState: Ne <= 0 ? "empty" : Ne <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, fe) ? Fe : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, fe) ? ge : null,
          flareToken: this.flareToken,
          setLit: Qe && this.isPlaying(this.setLitAt, fe),
          setLitToken: this.setLitToken
        }, this.cU(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.cU(null)
      }
      isPlaying(ee, Me) {
        return Me - ee < 1200
      }
    }
    const rB = "skyblockGlowtideView";
    class IB {
      constructor(ee) {
        this.cU = ee, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = ee => {
          this.arrow = ee, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      ZK(ee) {
        this.bloom = ee.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.cU(null))
      }
      afterRender(ee, Me) {
        const Pe = this.bloom;
        if (null === Pe || null === ee) return;
        const Be = Pe.glowtideBloomX - ee[0],
          fe = Pe.glowtideBloomZ - ee[2],
          Ee = Math.hypot(Be, fe),
          Ne = this.snapshot,
          Qe = null !== Ne && void 0 !== Ne && Ne.inRange ? 1 : 0,
          Fe = Ee <= 12.5 + Qe && ee[1] - Pe.glowtideBloomY <= 10 + Qe;
        !Fe || null !== Ne && void 0 !== Ne && Ne.inRange || this.inRangeToken++;
        const ge = {
          colour: Pe.glowtideBloomColour,
          inRange: Fe,
          distance: Math.round(Ee),
          inRangeToken: this.inRangeToken
        };
        (null === Ne || ge.colour !== Ne.colour || ge.inRange !== Ne.inRange || !Fe && ge.distance !== Ne.distance) && (this.snapshot = ge, this.cU(ge));
        const Ue = Ke.b.computeShortestRotation(Me, (0, Ke.yb)([Be, 0, fe]));
        null === this.arrow || Math.abs(Ue - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${Ue}rad)`, this.arrowTurn = Ue)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.cU(null)
      }
    }
    const DB = "skyblockGlowMeterView";
    class bB {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.cU = ee, this.now = Me, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      ZK(ee) {
        const Me = this.now(),
          {
            glowMeterFill: Pe,
            glowMeterCapacity: Be
          } = ee,
          fe = Pe >= Be,
          Ee = this.snapshot;
        null !== Ee && (fe && !Ee.full && (this.fullToken++, this.fullAt = Me), Ee.full && !fe ? (this.burstToken++, this.burstAt = Me) : Pe > Ee.fill && (this.gainToken++, this.gainAt = Me)), this.snapshot = {
          fill: Pe,
          TK: Be,
          ratio: Math.min(1, Math.max(0, Pe / Be)),
          full: fe,
          rares: ee.glowMeterRares,
          ready: fe && this.isPlaying(this.fullAt, Me),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, Me),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, Me),
          gainToken: this.gainToken
        }, this.cU(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.cU(null)
      }
      isPlaying(ee, Me) {
        return Me - ee < 2e3
      }
    }
    const vB = "skyblockHushWaitView";
    class nB {
      constructor(ee) {
        this.cU = ee, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      ZK(ee) {
        let {
          hushWaitMs: Me,
          hushWaitTotalMs: Pe,
          hushWaitLines: Be
        } = ee;
        if (this.clearTimers(), this.token++, 0 === Be.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (Me <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: Be[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const fe = Math.max(null !== Pe && void 0 !== Pe ? Pe : Me, Me),
          Ee = fe - Me,
          Ne = ee => fe * ee / Be.length,
          Qe = ee => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: fe,
              elapsedMs: Ee,
              line: Be[ee],
              lineIndex: ee
            })
          };
        let Fe = 0;
        for (; Fe + 1 < Be.length && Ne(Fe + 1) <= Ee;) Fe++;
        Qe(Fe);
        for (let ge = Fe + 1; ge < Be.length; ge++) this.later(Ne(ge) - Ee, (() => {
          Qe(ge)
        }));
        this.later(Me, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(ee) {
        this.snapshot = ee, this.cU(ee)
      }
      later(ee, Me) {
        this.timers.push(setTimeout(Me, ee))
      }
      clearTimers() {
        for (const ee of this.timers) clearTimeout(ee);
        this.timers = []
      }
    }
    const AB = "skyblockTideChartsView",
      aB = 36e5,
      oB = 864e5;

    function wB(ee, Me, Pe) {
      const [Be, fe, Ee, Ne] = ee.tideChartArea, Qe = Math.floor(Me), Fe = Math.floor(Pe);
      return Qe >= Be && Qe <= Ee && Fe >= fe && Fe <= Ne
    }

    function JB(ee, Me, Pe) {
      const [Be, fe, Ee, Ne] = ee.tideChartWater;
      return function(ee, Me, Pe, Be, fe, Ee) {
        const Ne = 4 - Ye(Math.floor(fe) - (ee - Pe), Pe);
        return 5 * Ye(Math.floor(Ee) - (Me - Be), Be) + Ne
      }(Be, fe, Ee, Ne, Me, Pe)
    }

    function XB(ee, Me, Pe) {
      const Be = ee.tideCharts;
      for (let fe = 0; fe < Be.length; fe++)
        if (wB(Be[fe], Me, Pe)) return Be[fe];
      return null
    }

    function lB(ee, Me, Pe) {
      const Be = Math.max(0, Me - Pe);
      return Be > oB ? ee("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(Be / oB))
      }) : Be > aB ? ee("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(Be / aB))
      }) : ee("skyblockGame:tideChartsTurnSoon")
    }
    class GB extends Fe {
      constructor(ee, Me, Pe, Be) {
        let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(ee, Pe, Be), this.translate = Me, this.now = fe, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.ki = ee => {
          this.picked = ee, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      ZK(ee) {
        const Me = this.message;
        if (null !== Me)
          for (const Be of ee.tideCharts) {
            var Pe;
            const ee = Me.tideCharts.find((ee => ee.tideChartIsland === Be.tideChartIsland)),
              fe = Be.tideChartLit & ~(null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.tideChartLit) && void 0 !== Pe ? Pe : 0);
            void 0 !== ee && 0 !== fe && (this.pulse = {
              island: Be.tideChartIsland,
              cells: fe,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = ee, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(ee, Me) {
        var Pe;
        const Be = null === this.message || Number.isNaN(ee) ? null : XB(this.message, ee, Me),
          fe = null !== (Pe = null === Be || void 0 === Be ? void 0 : Be.tideChartIsland) && void 0 !== Pe ? Pe : null,
          Ee = null === Be ? -1 : function(ee, Me, Pe) {
            const [Be, fe, Ee, Ne] = ee.tideChartWater;
            return function(ee, Me, Pe, Be, fe, Ee, Ne) {
              return ((fe - ee) / (Pe + Ne)) ** 2 + ((Ee - Me) / (Be + Ne)) ** 2 <= 1
            }(Be, fe, Ee, Ne, Me, Pe, 2) ? JB(ee, Me, Pe) : -1
          }(Be, ee, Me);
        return (fe !== this.hereIsland || Ee !== this.hereCell) && (this.hereIsland = fe, this.hereCell = Ee, null !== fe && (this.lastIsland = fe), !0)
      }
      afterRender(ee) {
        if (null === this.message) return;
        this.lastX = null === ee ? Number.NaN : ee[0], this.lastZ = null === ee ? Number.NaN : ee[2];
        const Me = this.locate(this.lastX, this.lastZ),
          Pe = this.expirePulses();
        (Me || Pe || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const ee = this.now();
        return !(!this.open || ee - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = ee, lB(this.translate, this.message.tideChartTurnsInMs, ee - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(ee, Me) {
        const Pe = null === this.message ? null : XB(this.message, ee, Me);
        if (null === Pe) return;
        const Be = JB(Pe, ee, Me);
        0 === (Pe.tideChartPreBlank & 1 << Be) && (this.cast = {
          island: Pe.tideChartIsland,
          cell: Be,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const ee = this.now();
        let Me = !1;
        return 0 !== this.pulse.cells && ee - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, Me = !0), null !== this.cast && ee - this.cast.atMs >= 1500 && (this.cast = null, Me = !0), Me
      }
      setTranslator(ee) {
        this.translate = ee, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(ee, Me) {
        var Pe;
        return null !== (Pe = ee.tideCharts.find((ee => ee.tideChartIsland === Me))) && void 0 !== Pe ? Pe : null
      }
      describe(ee) {
        var Me, Pe, Be;
        const fe = ee.tideChartIsland,
          Ee = [];
        for (let ie = 0; ie < 25; ie++) {
          const Me = 1 << ie;
          0 !== (ee.tideChartLit & Me) ? Ee.push("lit") : 0 !== (ee.tideChartClear & Me) ? Ee.push("clear") : 0 !== (ee.tideChartPreBlank & Me) ? Ee.push("shore") : Ee.push("water")
        }
        const Ne = function(ee) {
            let Me = 0;
            for (let Pe = ee >>> 0; 0 !== Pe; Pe &= Pe - 1) Me++;
            return Me
          }(ee.tideChartLit),
          Qe = ee.tideChartInkCount,
          Fe = this.translate(ee.tideChartIslandNameKey),
          ge = this.translate("skyblockGame:tideChartsLit", {
            lit: String(Ne),
            ink: String(Qe)
          }),
          Ue = null === ee.tideChartPictureNameKey ? null : this.translate(ee.tideChartPictureNameKey),
          Ke = this.hereIsland === fe && -1 !== this.hereCell ? this.hereCell : null,
          ke = [`${Fe}: ${ge}.`];
        if (null !== Ue && ke.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: Ue
          })), null !== Ke) {
          const ee = Math.floor(Ke / 5) + 1,
            Me = Ke % 5 + 1;
          ke.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(ee),
            column: String(Me)
          }))
        }
        return {
          island: fe,
          islandName: Fe,
          cells: Ee,
          hereCell: Ke,
          lit: Ne,
          ink: Qe,
          litText: ge,
          pictureName: Ue,
          gridLabel: ke.join(" "),
          pulseCells: this.pulse.island === fe ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (Me = this.cast) || void 0 === Me ? void 0 : Me.island) === fe ? this.cast.cell : null,
          castToken: null !== (Pe = null === (Be = this.cast) || void 0 === Be ? void 0 : Be.token) && void 0 !== Pe ? Pe : 0
        }
      }
      buildSnapshot() {
        var ee, Me, Pe;
        const Be = this.message;
        if (null === Be || 0 === Be.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const fe = this.findChart(Be, this.hereIsland),
          Ee = null !== (ee = null !== (Me = null !== (Pe = this.findChart(Be, this.open ? this.picked : null)) && void 0 !== Pe ? Pe : fe) && void 0 !== Me ? Me : this.findChart(Be, this.lastIsland)) && void 0 !== ee ? ee : Be.tideCharts[0],
          Ne = null === fe ? null : this.describe(fe);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: Ne,
          card: Ee === fe ? Ne : this.describe(Ee),
          turnsText: lB(this.translate, Be.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(Be.tideChartBookCount)
          }),
          tabs: Be.tideCharts.map((ee => ({
            island: ee.tideChartIsland,
            name: this.translate(ee.tideChartIslandNameKey),
            selected: ee.tideChartIsland === Ee.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const VB = "skyblockRegularsView",
      yB = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      LB = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function CB(ee, Me) {
      return "given" === ee ? Me.given : "owed" === ee ? Me.owed : Me.goal
    }
    class WB extends Fe {
      constructor(ee, Me, Pe, Be) {
        super(ee, Pe, Be), this.translate = Me, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = ee => ee, this.openIsland = ee => {
          this.selected = ee, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = ee => {
          this.selected = ee, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      ZK(ee) {
        this.message = ee, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const ee = this.openedFromReachLog;
        return this.openedFromReachLog = !1, ee
      }
      setTranslator(ee, Me, Pe) {
        this.translate = ee, void 0 !== Pe && (this.itemName = Pe), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(ee, Me, Pe) {
        return {
          text: this.translate(CB(ee, Me), Pe),
          given: "given" === ee
        }
      }
      describeRegular(ee, Me) {
        const Pe = this.translate,
          Be = null !== ee.regularKg,
          fe = ee.regularMeetings,
          Ee = Be ? 0 === fe ? Pe("skyblockGame:regularsNotMet") : 1 === fe ? Pe("skyblockGame:regularsMeetingsOne") : Pe("skyblockGame:regularsMeetings", {
            count: fe
          }) : "";
        return {
          id: ee.regularId,
          name: Pe(ee.regularNameKey),
          line: Pe(ee.regularLineKey),
          itemName: ee.regularFishItem,
          fishName: this.itemName(ee.regularFishItem),
          tagged: Be,
          size: null === ee.regularKg ? Pe("skyblockGame:regularsNotTagged") : Pe("skyblockGame:regularsSize", {
            kg: ee.regularKg.toFixed(1)
          }),
          meetings: Ee,
          chance: Pe("skyblockGame:regularsChance", {
            count: ee.regularOneInCasts
          }),
          resting: ee.regularRestingToday,
          gifts: [{
            text: Pe("skyblockGame:regularsGiftFlare"),
            given: fe >= 3
          }, this.describeGift(ee.regularTintGift, yB, {
            tint: Pe(ee.regularTintNameKey)
          })],
          history: [...ee.regularHistory].reverse().map((ee => {
            const Be = ee.regularMeetingKg.toFixed(1),
              fe = Me - ee.regularMeetingDay;
            return fe <= 0 ? Pe("skyblockGame:regularsToday", {
              kg: Be
            }) : Pe("skyblockGame:regularsDaysAgo", {
              days: fe,
              kg: Be
            })
          }))
        }
      }
      describeIsland(ee, Me) {
        return {
          id: ee.regularsIslandId,
          name: this.translate(ee.regularsIslandNameKey),
          charm: this.describeGift(ee.regularsCharmGift, LB, {
            charm: this.translate(ee.regularsCharmNameKey)
          }),
          regulars: ee.regularsList.map((ee => this.describeRegular(ee, Me)))
        }
      }
      buildSnapshot() {
        var ee, Me, Pe, Be;
        const fe = this.message;
        if (null === fe) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const Ee = fe.regularsIslands.map((ee => this.describeIsland(ee, fe.regularsToday))),
          Ne = null !== (ee = null !== (Me = null === (Pe = Ee.find((ee => ee.id === this.selected))) || void 0 === Pe ? void 0 : Pe.id) && void 0 !== Me ? Me : null === (Be = Ee[0]) || void 0 === Be ? void 0 : Be.id) && void 0 !== ee ? ee : "";
        return {
          enabled: !0,
          open: this.open,
          selected: Ne,
          islands: Ee
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const YB = "skyblockHiddenWatersView";
    class TB {
      constructor(ee) {
        this.cU = ee, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      ZK(ee) {
        this.snapshot = function(ee) {
          const [Me, Pe] = ee.hiddenWatersMapSize, Be = (ee, Be) => ({
            left: 1 - ee / Me,
            top: Be / Pe
          }), fe = new Map;
          for (const [Ne, Qe] of ee.hiddenWatersGlimpses) {
            var Ee;
            const ee = null !== (Ee = fe.get(Ne)) && void 0 !== Ee ? Ee : [];
            ee.push(Qe), fe.set(Ne, ee)
          }
          return {
            found: ee.hiddenWatersFound,
            total: ee.hiddenWatersTotal,
            aspect: Pe / Me,
            pins: ee.hiddenWatersPins.map((ee => {
              let [Me, Pe] = ee;
              return Be(Me, Pe)
            })),
            islands: ee.hiddenWatersIslands.map((ee => {
              let [fe, Ee, Ne, Qe] = ee;
              const {
                left: Fe,
                top: ge
              } = Be(Ne + 1, Ee);
              return {
                left: Fe,
                top: ge,
                width: (Ne + 1 - fe) / Me,
                height: (Qe + 1 - Ee) / Pe
              }
            })),
            glimpses: fe
          }
        }(ee), this.cU(this.snapshot)
      }
    }
    const xB = "skyblockDialogueView";
    class HB extends Fe {
      constructor(ee, Me, Pe, Be, fe) {
        let Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(ee, Pe, Be), this.translate = Me, this.requestDialogue = fe, this.now = Ee, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.requestAvailableAt = 0, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.request(), this.show()
        }, this.showQuest = ee => {
          this.selection = {
            kind: "quest",
            questId: ee
          }, this.request(), this.show()
        }, this.selectCharacter = ee => {
          this.selection = {
            kind: "character",
            npcId: ee
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      ZK(ee) {
        this.received = !0, this.scripts = ee.questDialogueScripts, this.speakers = new Map(ee.questDialogueSpeakers.map((ee => [ee.dialogueSpeakerId, ee]))), this.emit()
      }
      setTranslator(ee) {
        this.translate = ee, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      request() {
        const ee = this.now();
        ee >= this.requestAvailableAt && (this.requestAvailableAt = ee + 3e3, this.requestDialogue())
      }
      buildSnapshot() {
        var ee;
        const Me = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...Me,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const Pe = this.selection;
        if ("quest" === Pe.kind) {
          const ee = this.scripts.find((ee => ee.dialogueQuestId === Pe.questId));
          return {
            ...Me,
            characters: [],
            questFocus: Pe.questId,
            conversations: ee ? [this.conversation(ee)] : []
          }
        }
        const Be = [];
        for (let Ee = this.scripts.length - 1; Ee >= 0; Ee--) {
          const ee = this.scripts[Ee].dialogueLines;
          for (let Me = ee.length - 1; Me >= 0; Me--) Be.includes(ee[Me].dialogueSpeakerId) || Be.push(ee[Me].dialogueSpeakerId)
        }
        const fe = null !== Pe.npcId && Be.includes(Pe.npcId) ? Pe.npcId : null !== (ee = Be[0]) && void 0 !== ee ? ee : null;
        return {
          ...Me,
          characters: Be.map((ee => {
            var Me, Pe;
            return {
              id: ee,
              styling: null !== (Me = null === (Pe = this.speakers.get(ee)) || void 0 === Pe ? void 0 : Pe.dialogueSpeakerStyling) && void 0 !== Me ? Me : ee,
              selected: ee === fe
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((ee => ee.dialogueLines.some((ee => ee.dialogueSpeakerId === fe)))).map((ee => this.conversation(ee))).reverse()
        }
      }
      conversation(ee) {
        let Me = null;
        return {
          questId: ee.dialogueQuestId,
          questName: this.translate(ee.dialogueQuestNameKey),
          completed: ee.dialogueQuestCompleted,
          lines: ee.dialogueLines.map(((ee, Pe) => {
            var Be;
            const fe = ee.dialogueSpeakerId === Me || null === (Be = this.speakers.get(ee.dialogueSpeakerId)) || void 0 === Be ? void 0 : Be.dialogueSpeakerStyling;
            return Me = ee.dialogueSpeakerId, {
              key: Pe,
              display: {
                line: {
                  translationKey: ee.dialogueLineKey,
                  params: this.params(ee.dialogueLineParams)
                },
                speakerName: fe,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(ee) {
        if (void 0 !== ee) return Object.fromEntries(Object.entries(ee).map((ee => {
          let [Me, Pe] = ee;
          return [Me, "string" === typeof Pe ? Pe : this.translate(Pe.translationKey)]
        })))
      }
    }
    var qB = Pe(651),
      zB = Pe(1433),
      pB = Pe(105);
    const cB = "skyblockAutographsView";

    function jB(ee) {
      const Me = qB.f[ee];
      return {
        label: Me.chatTag.map((ee => ee.str)).join(""),
        icon: Me.icon,
        colour: Me.mainRGB
      }
    }
    class sB extends Fe {
      constructor(ee) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = Me, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      ZK(ee) {
        this.signatures = ee.autographSignatures, ee.autographOpen ? this.show() : this.emit()
      }
      setTranslator(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = Me, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var ee;
        const Me = null !== (ee = this.signatures) && void 0 !== ee ? ee : [],
          Pe = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          Be = [...Me].sort(((ee, Me) => Number(null !== Me.autographRank) - Number(null !== ee.autographRank) || Me.autographSignedAtMs - ee.autographSignedAtMs)).map((ee => ({
            key: `${ee.autographSignedAtMs}|${ee.autographSignerName}`,
            name: (0, zB.d)(ee.autographSignerName, !pB.featureFlags.canSeeRealPlayerNames),
            rank: null === ee.autographRank ? null : jB(ee.autographRank),
            signedOn: Pe.format(ee.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: Be,
          total: Be.length,
          rankTotal: Be.filter((ee => null !== ee.rank)).length
        }
      }
    }
    const hB = "skyblockHudView",
      tB = () => {},
      ef = {
        getItem: () => null,
        setItem: tB,
        removeItem: tB
      };
    class Mf {
      constructor(ee) {
        let {
          translate: Me,
          translateWithIcons: Pe,
          setMenuOpen: Be = tB,
          dismissMenu: fe = () => {
            Be(!1)
          },
          publishSkills: Ee = tB,
          publishQuests: Ne = tB,
          publishQuestNotification: Qe = tB,
          publishDungeons: Fe = tB,
          publishCollections: ge = tB,
          publishMap: Ke = tB,
          publishHud: ke = tB,
          publishPortalTransit: ie = tB,
          publishDailyReward: de = tB,
          publishMailbox: me = tB,
          publishQuestGraph: Oe = tB,
          publishForge: Re = tB,
          publishSmuggler: ue = tB,
          publishKeepersChair: Ze = tB,
          publishReachLog: Se = tB,
          publishLampLight: Ie = tB,
          publishMagmaward: De = tB,
          publishGlowtide: be = tB,
          publishGlowMeter: ve = tB,
          publishHushWait: ne = tB,
          publishPassage: Ae = tB,
          publishTideCharts: ae = tB,
          publishRegulars: oe = tB,
          publishHiddenWaters: we = tB,
          publishDialogue: Je = tB,
          publishAutographs: Xe = tB,
          isLoadingScreenUp: le = () => !1,
          onDailyRewardCoinLanded: Ge = tB,
          onDailyRewardStarted: Ve = tB,
          onDailyRewardFinished: ye = tB,
          onDailyRewardItemLanded: Le = tB,
          onMailboxStarted: Ce = tB,
          journeyStorage: We = ef,
          requestTracking: Ye = tB,
          requestTravel: Te = tB,
          requestDungeonEnter: xe = tB,
          requestQuestJump: He = tB,
          requestQuestArrive: qe = tB,
          requestForge: ze = tB,
          requestSmuggle: pe = tB,
          requestKeepersChairAim: ce = tB,
          requestReachLogOpen: je = tB,
          requestLampLight: se = tB,
          requestDialogue: he = tB
        } = ee;
        this.navigation = void 0, this.map = void 0, this.compass = new re, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.commandPacer = new FB.d, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = ee => ee, this.close = () => {
          for (const ee of this.panels) ee.close()
        }, this.setMenuOpen = Be, this.publishHud = ke, this.portalTransit = new rP(ie, We), this.magmaward = new SB(De), this.glowtide = new IB(be), this.glowMeter = new bB(ve), this.hushWait = new nB(ne), this.dailyReward = new bP(de, (() => le() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (ee => {
          this.quests.setNotificationsHeld(ee)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), Ge, Ve, ye, Le);
        const te = ee => {
          this.panels.some((ee => ee.isOpen())) || (ee ? fe() : this.setMenuOpen(!1))
        };
        this.skills = new TM(Ee, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), Me, void 0, void 0, te), this.quests = new pM(Ne, Ye, Me, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, te, Qe), this.dungeons = new sM(Fe, Me, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, te, xe), this.collections = new uP(ge, Me, (() => {
          this.beforePanelOpen(this.collections)
        }), te), this.map = new Ue(Ke, Te, Me, (() => {
          this.beforePanelOpen(this.map)
        }), te), this.questGraph = new lP(Oe, Me, (() => {
          this.beforePanelOpen(this.questGraph)
        }), te, He, qe, We), this.forge = new tP(Re, Me, (() => {
          this.beforePanelOpen(this.forge)
        }), te, ze), this.smuggler = new PB(ue, Me, (() => {
          this.beforePanelOpen(this.smuggler)
        }), te, pe), this.lampLight = new uB(Ie, Me, se, this.commandPacer), this.keepersChair = new UB(Ze, Me, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (ee => {
          this.lampLight.onChairClosed(), te(ee)
        }), ce, Date.now, this.commandPacer), this.reachLog = new OB(Se, Me, (() => {
          this.beforePanelOpen(this.reachLog)
        }), te, je, this.commandPacer), this.passage = new QB(Ae, Me, (() => {
          this.beforePanelOpen(this.passage)
        }), te), this.tideCharts = new GB(ae, Me, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), te), this.regulars = new WB(oe, Me, (() => {
          this.beforePanelOpen(this.regulars)
        }), (ee => {
          this.regulars.takeReturnToReachLog() && !ee && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), te(ee)
        })), this.hiddenWaters = new TB(we), this.dialogue = new HB(Je, Me, (() => {
          this.beforePanelOpen(this.dialogue)
        }), te, he), this.autographs = new sB(Xe, (() => {
          this.beforePanelOpen(this.autographs)
        }), te), this.mailbox = new aP(me, (() => le() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), Ce), this.quests.translateWithIcons = null !== Pe && void 0 !== Pe ? Pe : null, this.skills.onLevelUp = ee => {
          this.quests.notify(ee)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new WM(this.map, this.quests, this.compass, Me)
      }
      getHudSnapshot() {
        const ee = this.hudSnapshot,
          Me = this.dailyReward.getHeldCoins();
        return null === ee || Me <= 0 || !("hudPurseCoins" in ee) ? ee : {
          ...ee,
          hudPurseCoins: Math.max(0, ee.hudPurseCoins - Me)
        }
      }
      receiveHud(ee) {
        this.hudSnapshot = ee, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(ee) {
        this.setMenuOpen(!0);
        const Me = ee === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = ee;
        for (const Pe of this.panels) Pe === ee || Me && Pe === this.reachLog || Pe.close();
        this.openingPanel = null
      }
      setTranslator(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Me => this.resolveItemName(Me, ee);
        this.quests.translateWithIcons = null !== Pe && void 0 !== Pe ? Pe : null, this.navigation.setTranslator(ee, Me), this.lampLight.setTranslator(ee, Me), this.mailbox.setItemName(Be);
        for (const fe of this.panels) fe.setTranslator(ee, Me, Be)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose(), this.commandPacer.dispose();
        for (const ee of this.panels) ee.dispose()
      }
    }
    var Pf = Pe(1251),
      Bf = Pe.n(Pf),
      ff = Pe(24),
      Ef = Pe(39134),
      Nf = Pe(4857),
      Qf = Pe(2454),
      Ff = Pe(2261),
      gf = Pe(2242),
      Uf = Pe(36171),
      Kf = Pe(1355),
      kf = Pe(1697),
      df = Pe(1456);

    function mf(ee) {
      let {
        controller: Me,
        minimap: Pe,
        children: Be
      } = ee;
      const fe = (0, kf.i)(hB, Me.getHudSnapshot()),
        [Ee, Ne] = (0, De.useState)(Me.skills.getSnapshot().overallLevel);
      (0, kf.h)(YM, (ee => {
        Ne(ee.overallLevel)
      }));
      const Qe = (0, De.useRef)(null);
      (0, kf.h)(DP, (ee => {
        ! function(ee, Me) {
          if (null === ee || "function" !== typeof ee.animate) return;
          const Pe = Me ? 1.35 : 1.15;
          ee.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${Pe})`
          }, {
            transform: "scale(1)"
          }], {
            duration: Me ? 320 : 160,
            easing: "ease-out"
          }), ee.classList.toggle("Receiving", !Me), Me && (ee.classList.remove("Shine"), ee.offsetWidth, ee.classList.add("Shine"))
        }(Qe.current, ee)
      }));
      const {
        t: Fe
      } = (0, Kf.A)(), {
        isTouchScreen: ge
      } = (0, ff.o)(["isTouchScreen"]), [Ue, ke] = (0, De.useState)(null);
      return (0, Nf.j)(Ue, ".SkyblockRightHud"), (0, Qf.k)(Qf.h, Ue, {
        placement: Boolean(Pe)
      }), (0, wM.f)(Ue, {
        edge: "right",
        placement: Boolean(Pe)
      }), null !== fe || Pe ? (0, df.jsx)(Ef.i, {
        placement: "topRight",
        children: (0, df.jsxs)("div", {
          className: Bf()("SkyblockRightHud", {
            TouchScreen: ge
          }),
          children: [Pe, null !== fe && (0, df.jsxs)("div", {
            ref: ke,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in fe ? (0, df.jsx)("div", {
              className: "SkyblockHudHelp",
              children: fe.hudHelpText
            }) : (0, df.jsxs)(df.Fragment, {
              children: [(0, df.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, df.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, df.jsx)("strong", {
                    style: {
                      color: Ke.D.cyanUiText
                    },
                    children: Fe(fe.hudZoneNameKey)
                  }), null !== Ee && (0, df.jsx)("span", {
                    style: {
                      color: Ke.D.goldUiText
                    },
                    children: Fe("skyblockGame:level", {
                      level: (0, Uf.e)(Ee)
                    })
                  })]
                }), (0, df.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: Qe,
                  children: [(0, df.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, df.jsx)(Ff.d, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, Uf.e)(fe.hudPurseCoins)]
                })]
              }), fe.hudClockText.length > 0 && (0, df.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, df.jsx)(gf.e, {
                  text: fe.hudClockText
                })
              })]
            }), Be, "hudZoneNameKey" in fe && (0, df.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var Of = Pe(41149);

    function Rf(ee) {
      let {
        controller: Me
      } = ee;
      const {
        t: Pe
      } = (0, Kf.A)();
      return (0, df.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: Me.display.mountPlayer,
        title: Pe("skyblockGame:mapYouAreHere"),
        children: (0, df.jsx)(Of.e, {
          icon: "player"
        })
      })
    }
    const uf = Pe(41153),
      Zf = Object.fromEntries(uf.keys().map((ee => [ee.replace(/^\.\/(.*)\.png$/, "$1"), uf(ee)])));

    function Sf(ee, Me) {
      var Pe;
      return null !== (Pe = Zf[ee]) && void 0 !== Pe ? Pe : Zf[Me]
    }

    function rf(ee) {
      let {
        imageKey: Me,
        fallbackImageKey: Pe,
        geometryKey: Be,
        alt: fe,
        className: Ee
      } = ee;
      const [Ne, Qe] = (0, De.useState)((() => function(ee, Me) {
        return [{
          id: 0,
          imageKey: ee,
          geometryKey: Me,
          phase: "shown"
        }]
      }(Me, Be))), Fe = function(ee, Me, Pe) {
        const Be = ee[ee.length - 1];
        if (Be.imageKey === Me && Be.geometryKey === Pe) return ee;
        const fe = {
          id: Be.id + 1,
          imageKey: Me,
          geometryKey: Pe,
          phase: "entering"
        };
        return Be.geometryKey === Pe ? [{
          ...Be,
          phase: "leaving"
        }, fe] : [fe]
      }(Ne, Me, Be);
      return Fe !== Ne && Qe(Fe), (0, df.jsx)(df.Fragment, {
        children: Fe.map((ee => (0, df.jsx)("img", {
          className: Bf()("SkyblockMapTerrainImage", Ee, {
            Entering: "entering" === ee.phase,
            Leaving: "leaving" === ee.phase
          }),
          src: Sf(ee.imageKey, Pe),
          alt: "leaving" === ee.phase ? "" : fe,
          onAnimationEnd: () => {
            Qe((Me => function(ee, Me) {
              return ee.flatMap((ee => ee.id !== Me ? [ee] : "leaving" === ee.phase ? [] : [{
                ...ee,
                phase: "shown"
              }]))
            }(Me, ee.id)))
          }
        }, ee.id)))
      })
    }
    var If = Pe(5522),
      Df = Pe(1702);

    function bf(ee) {
      if ("Tab" !== ee.key) return;
      const Me = Array.from(ee.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        Pe = Me.indexOf(document.activeElement);
      var Be;
      if (ee.shiftKey && Pe <= 0) ee.preventDefault(), null === (Be = Me.at(-1)) || void 0 === Be || Be.focus();
      else if (!ee.shiftKey && (-1 === Pe || Pe === Me.length - 1)) {
        var fe;
        ee.preventDefault(), null === (fe = Me[0]) || void 0 === fe || fe.focus()
      }
    }

    function vf() {
      const ee = (0, De.useRef)(null);
      return (0, De.useCallback)((Me => {
        var Pe;
        Me ? (ee.current = document.activeElement, Me.focus()) : null === (Pe = ee.current) || void 0 === Pe || Pe.focus()
      }), [])
    }

    function nf(ee) {
      let {
        percent: Me,
        label: Pe,
        levelUpToken: Be,
        colour: fe
      } = ee;
      return (0, df.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": Pe,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Me,
        "aria-valuetext": Pe,
        children: [(0, df.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${Me/100})`
          }
        }), null !== Be && void 0 !== Be && (0, df.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": fe
          }
        }, Be)]
      })
    }

    function Af(ee) {
      let {
        mount: Me
      } = ee;
      return (0, df.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: Me,
        hidden: !0,
        children: (0, df.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, df.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, df.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function af(ee, Me, Pe, Be) {
      (0, De.useLayoutEffect)((() => {
        const fe = ee.current;
        if (!Pe || null === Me || void 0 === Me || !Me.local || !fe) return;
        const Ee = Array.from(fe.querySelectorAll(".SkyblockMapNode")),
          Ne = [...Me.points, ...Me.portals],
          Qe = () => {
            const ee = fe.clientWidth,
              Pe = fe.clientHeight,
              Qe = Ee.map(((fe, Ee) => {
                const Qe = Ne[Ee];
                return {
                  id: Qe.id,
                  portal: Ee >= Me.points.length,
                  x: Qe.position[0] * ee / 100,
                  y: Qe.position[1] * Pe / 100,
                  width: fe.offsetWidth / Be,
                  height: fe.offsetHeight / Be
                }
              })),
              Fe = new Map(Ne.map(((ee, Me) => [ee.id, Ee[Me]])));
            for (const Me of function(ee, Me, Pe) {
                const Be = [],
                  fe = [...ee].sort(((ee, Me) => Number(Me.portal) - Number(ee.portal) || ee.id.localeCompare(Me.id)));
                for (const Ee of fe) {
                  const ee = ee => Math.max(Ee.width / 2, Math.min(Me - Ee.width / 2, ee)),
                    fe = ee => Math.max(Ee.height / 2, Math.min(Pe - Ee.height / 2, ee)),
                    Ne = [ee(Ee.x)],
                    Qe = [fe(Ee.y)];
                  for (const Me of Be) Ne.push(ee(Me.x - (Me.width + Ee.width) / 2 - 4), ee(Me.x + (Me.width + Ee.width) / 2 + 4)), Qe.push(fe(Me.y - (Me.height + Ee.height) / 2 - 4), fe(Me.y + (Me.height + Ee.height) / 2 + 4));
                  let Fe = {
                      ...Ee,
                      x: Ne[0],
                      y: Qe[0]
                    },
                    ge = 1 / 0,
                    Ue = 1 / 0;
                  for (const Me of new Set(Ne))
                    for (const ee of new Set(Qe)) {
                      let Pe = 0;
                      for (const Ne of Be) Pe += Math.max(0, (Ee.width + Ne.width) / 2 + 4 - Math.abs(Me - Ne.x)) * Math.max(0, (Ee.height + Ne.height) / 2 + 4 - Math.abs(ee - Ne.y));
                      const fe = (Me - Ee.x) ** 2 + (ee - Ee.y) ** 2;
                      (Pe < ge || Pe === ge && fe < Ue) && (Fe = {
                        ...Ee,
                        x: Me,
                        y: ee
                      }, ge = Pe, Ue = fe)
                    }
                  Be.push(Fe)
                }
                return Be
              }(Qe, ee, Pe)) {
              const ee = Fe.get(Me.id);
              ee.style.left = `${Me.x}px`, ee.style.top = `${Me.y}px`
            }
          };
        Qe();
        const Fe = new ResizeObserver(Qe);
        Fe.observe(fe);
        for (const ee of Ee) Fe.observe(ee);
        return () => {
          Fe.disconnect()
        }
      }), [ee, Me, Pe, Be])
    }
    var of = Pe(41228), wf = Pe(41244);

    function Jf(ee) {
      var Me, Pe, Be, fe;
      let {
        controller: Ee,
        navigation: Ne
      } = ee;
      const Qe = (0, kf.i)(ge, Ee.getSnapshot()),
        {
          t: Fe
        } = (0, Kf.A)(),
        Ue = vf(),
        Ke = Qe.presentation,
        ke = (0, De.useRef)(null),
        ie = (0, De.useRef)(null),
        de = Boolean(Qe.open && (null === Ke || void 0 === Ke ? void 0 : Ke.local) && Ke.background),
        me = (0, of.c)(ke, de, `${Qe.open}|${Qe.tab}|${null===Ke||void 0===Ke||null===(Me=Ke.background)||void 0===Me?void 0:Me.geometryKey}`, null !== (Pe = null === Ke || void 0 === Ke || null === (Be = Ke.background) || void 0 === Be ? void 0 : Be.ratio) && void 0 !== Pe ? Pe : 2);
      if (af(ie, Ke, Qe.open, me.view.zoom), !Ke || !Qe.open) return null;
      const Oe = Ke.local ? Ke.background : null,
        Re = {
          "--map-ratio": String(null !== (fe = null === Oe || void 0 === Oe ? void 0 : Oe.ratio) && void 0 !== fe ? fe : 2),
          backgroundColor: null === Oe || void 0 === Oe ? void 0 : Oe.colour
        },
        ue = {
          "--map-zoom": String(me.view.zoom),
          transform: `translate(${100*me.view.x}%, ${100*me.view.y}%) scale(${me.view.zoom})`
        };
      return (0, df.jsx)(If.c, {
        show: Qe.open,
        close: Ee.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, df.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: Ue,
          onKeyDown: bf,
          children: [(0, df.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, df.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, df.jsx)("h2", {
                id: "skyblockMapTitle",
                children: Fe("skyblockGame:map")
              }), Ke.minimap && (0, df.jsx)("p", {
                children: Ke.minimap.caption
              })]
            }), (0, df.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((ee => (0, df.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": ee === Qe.tab ? "true" : void 0,
                className: Bf()({
                  Selected: ee === Qe.tab
                }),
                "aria-pressed": ee === Qe.tab,
                onClick: () => {
                  Ee.selectTab(ee)
                },
                children: Fe("local" === ee ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, ee)))
            }), (0, df.jsx)(Df.n, {
              padIgnore: !0,
              onClick: Ee.dismiss
            })]
          }), (0, df.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, df.jsxs)("div", {
              ref: ke,
              className: Bf()("SkyblockMapCanvas", {
                Local: Ke.local,
                Overview: !Ke.local,
                Zoomed: me.view.zoom > 1
              }),
              style: Re,
              children: [(0, df.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: de ? ue : void 0,
                children: (0, df.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: ie,
                  children: [Oe && (0, df.jsx)(rf, {
                    className: "SkyblockMapTerrain",
                    imageKey: Oe.imageKey,
                    fallbackImageKey: Oe.fallbackImageKey,
                    geometryKey: Oe.geometryKey,
                    alt: Oe.label
                  }), Ke.local && (0, df.jsx)(Af, {
                    mount: Ne.display.mountMapSearchArea
                  }), !Ke.local && (0, df.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: Ke.connections.map((ee => (0, df.jsx)("line", {
                      className: Bf()({
                        Explored: ee.explored
                      }),
                      x1: ee.start[0],
                      y1: ee.start[1],
                      x2: ee.end[0],
                      y2: ee.end[1]
                    }, ee.id)))
                  }), Ke.points.map((ee => {
                    const Me = !Ke.local && ee.thumbnail ? Zf[ee.thumbnail] : void 0;
                    return (0, df.jsxs)("div", {
                      className: Bf()("SkyblockMapNode", {
                        Current: ee.current
                      }),
                      style: {
                        left: `${ee.position[0]}%`,
                        top: `${ee.position[1]}%`
                      },
                      children: [(0, df.jsxs)(Df.h, {
                        className: Bf()("SkyblockMapPin", {
                          Unknown: !ee.visited,
                          Current: ee.current
                        }),
                        disabled: Qe.pending,
                        onClick: () => {
                          Ee.travel(ee.travelKind, ee.travelId)
                        },
                        children: [Me && (0, df.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: Me,
                          alt: ""
                        }), !Me && (0, df.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, df.jsx)(Of.e, {
                            icon: ee.icon
                          })
                        }), (0, df.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: ee.name
                        })]
                      }), ee.current && (0, df.jsx)("span", {
                        className: Bf()("SkyblockMapHereBadge", {
                          Above: ee.position[1] > 50
                        }),
                        children: Fe("skyblockGame:mapYouAreHere")
                      })]
                    }, ee.id)
                  })), Ke.portals.map((ee => (0, df.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${ee.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${ee.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, df.jsxs)(Df.h, {
                      className: "SkyblockMapPin",
                      disabled: Qe.pending,
                      onClick: () => {
                        Ee.travel(ee.travelKind, ee.travelId)
                      },
                      children: [(0, df.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: ee.colour
                        },
                        "aria-hidden": "true",
                        children: (0, df.jsx)(Of.e, {
                          icon: ee.icon
                        })
                      }), (0, df.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: ee.name
                      })]
                    })
                  }, ee.id))), Ke.local && (0, df.jsx)(Rf, {
                    controller: Ne
                  })]
                })
              }), de && (0, df.jsx)(wf.c, {
                zoom: me,
                zoomInLabel: Fe("skyblockGame:mapZoomIn"),
                zoomOutLabel: Fe("skyblockGame:mapZoomOut")
              }), (0, df.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: Qe.feedback
              })]
            })
          }), (0, df.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [Ke.progress && (0, df.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, df.jsx)("span", {
                children: Ke.progress
              }), (0, df.jsx)(nf, {
                percent: Ke.percent,
                label: Ke.progress
              })]
            }), Ke.noLandmarks && (0, df.jsx)("span", {
              children: Fe("skyblockGame:mapNoLandmarks")
            }), Ke.canTravel && (0, df.jsx)("span", {
              className: "SkyblockMapHint",
              children: Fe("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function Xf(ee) {
      let {
        view: Me,
        controller: Pe,
        navigation: Be
      } = ee;
      const {
        t: fe
      } = (0, Kf.A)(), {
        isTouchScreen: Ee
      } = (0, ff.o)(["isTouchScreen"]);
      return (0, df.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": fe("skyblockGame:mapLocal"),
        children: [Ee && (0, df.jsx)(Df.h, {
          className: "SkyblockMinimapOpen",
          onClick: Pe.showLocal,
          children: fe("skyblockGame:map")
        }), (0, df.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: Me.colour
          },
          children: [(0, df.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: Be.display.mountTerrain,
            style: {
              width: Me.width,
              height: Me.height
            },
            children: [(0, df.jsx)(rf, {
              imageKey: Me.imageKey,
              fallbackImageKey: Me.fallbackImageKey,
              geometryKey: Me.geometryKey,
              alt: Me.label
            }), (0, df.jsx)(Af, {
              mount: Be.display.mountMinimapSearchArea
            }), Me.markers.map((ee => (0, df.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${ee.position[0]}%`,
                top: `${ee.position[1]}%`,
                color: ee.colour
              },
              title: ee.name,
              children: (0, df.jsx)(Of.e, {
                icon: ee.icon
              })
            }, ee.id)))]
          }), (0, df.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: fe("skyblockGame:mapYouAreHere"),
            children: (0, df.jsx)(Of.e, {
              icon: "player"
            })
          })]
        }), (0, df.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: Me.caption
        })]
      })
    }

    function lf(ee) {
      let {
        controller: Me
      } = ee;
      return (0, df.jsxs)("div", {
        className: "SkyblockCompass",
        ref: Me.display.mountCompass,
        children: [(0, df.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, df.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, df.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function Gf(ee) {
      let {
        controller: Me,
        surface: Pe
      } = ee;
      const {
        t: Be
      } = (0, Kf.A)(), fe = (0, kf.i)(YM, Me.getSnapshot()), Ee = vf();
      return fe.enabled ? (0, df.jsxs)(df.Fragment, {
        children: ["hud" === Pe && (0, df.jsx)(Ef.i, {
          placement: "statBars",
          children: fe.hud && (0, df.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": fe.hud.colour
            },
            children: [(0, df.jsx)(nf, {
              percent: fe.hud.skill.percent,
              label: fe.hud.skill.xp,
              levelUpToken: fe.hud.levelUpToken,
              colour: fe.hud.colour
            }), (0, df.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, df.jsxs)("span", {
                children: [fe.hud.skill.label, " \xb7 ", fe.hud.skill.level]
              }), (0, df.jsx)("span", {
                children: fe.hud.gain
              })]
            })]
          })
        }), "hud" === Pe && (0, df.jsx)(Ef.i, {
          children: fe.hud && (0, df.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, df.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, df.jsx)("strong", {
                children: fe.hud.skill.label
              }), (0, df.jsx)("span", {
                children: fe.hud.gain
              })]
            }), (0, df.jsx)(nf, {
              percent: fe.hud.skill.percent,
              label: fe.hud.skill.xp,
              levelUpToken: fe.hud.levelUpToken,
              colour: fe.hud.colour
            }), (0, df.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, df.jsx)("span", {
                children: fe.hud.skill.level
              }), (0, df.jsx)("span", {
                children: fe.hud.skill.xp
              })]
            })]
          })
        }), "menu" === Pe && (0, df.jsx)(If.c, {
          show: fe.open,
          close: Me.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, df.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: Ee,
            onKeyDown: bf,
            children: [(0, df.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, df.jsxs)("div", {
                children: [(0, df.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: Be("skyblockGame:skills")
                }), (0, df.jsx)("p", {
                  children: Be("skyblockGame:skillsIntro")
                })]
              }), (0, df.jsx)(Df.n, {
                padIgnore: !0,
                onClick: Me.dismiss
              })]
            }), (0, df.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, df.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: fe.skills.map((ee => (0, df.jsxs)(Df.h, {
                  className: Bf()("SkyblockSkillCard", {
                    Selected: ee.selected
                  }),
                  ariaPressed: ee.selected,
                  onClick: () => {
                    Me.select(ee.id)
                  },
                  children: [(0, df.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, df.jsx)(Ff.d, {
                      itemName: ee.icon,
                      amount: 0
                    })
                  }), (0, df.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, df.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, df.jsx)("strong", {
                        children: ee.label
                      }), (0, df.jsx)("span", {
                        children: ee.level
                      })]
                    }), (0, df.jsx)(nf, {
                      percent: ee.percent,
                      label: `${ee.label}: ${ee.xp}`
                    }), (0, df.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: ee.xp
                    })]
                  })]
                }, ee.id)))
              }), fe.detail && (0, df.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, df.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, df.jsx)(Ff.d, {
                    itemName: fe.detail.icon,
                    amount: 0
                  })
                }), (0, df.jsx)("h3", {
                  children: fe.detail.label
                }), (0, df.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: fe.detail.level
                }), (0, df.jsx)("p", {
                  children: fe.detail.description
                }), (0, df.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, df.jsx)("strong", {
                    children: Be("skyblockGame:currentBenefit")
                  }), (0, df.jsx)("span", {
                    children: fe.detail.benefit
                  })]
                }), (0, df.jsx)(nf, {
                  percent: fe.detail.percent,
                  label: fe.detail.xp
                }), (0, df.jsx)("p", {
                  children: fe.detail.xp
                }), (0, df.jsx)("h4", {
                  children: Be("skyblockGame:earnXp")
                }), (0, df.jsx)("ul", {
                  children: fe.detail.sources.map((ee => (0, df.jsx)("li", {
                    children: ee
                  }, ee)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Vf = Pe(1617),
      yf = Pe(5994),
      Lf = Pe(340);

    function Cf(ee) {
      let {
        item: Me
      } = ee;
      return (0, df.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, df.jsx)(Ff.d, {
          itemName: Me,
          amount: 0
        })
      })
    }

    function Wf(ee) {
      let {
        name: Me,
        percent: Pe,
        progress: Be
      } = ee;
      return (0, df.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, df.jsx)(nf, {
          percent: Pe,
          label: `${(0,Lf.Lb)(Me)}: ${Be}`
        }), (0, df.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: Be
        })]
      })
    }

    function Yf(ee) {
      let {
        subquests: Me,
        showDescriptions: Pe = !1
      } = ee;
      return (0, df.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: Me.map((ee => {
          const Me = Pe && "completed" === ee.status,
            Be = (0, df.jsxs)("li", {
              className: Bf()("SkyblockQuestStep", ee.status, {
                JustFinished: ee.justFinished,
                JustUnlocked: ee.justUnlocked
              }),
              tabIndex: Me ? 0 : void 0,
              children: [null !== ee.iconItem && (0, df.jsx)(Cf, {
                item: ee.iconItem
              }), null === ee.iconItem && (0, df.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === ee.status ? "\u2713" : "skipped" === ee.status ? "\u2212" : "\u25cb"
              }), (0, df.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, df.jsx)("strong", {
                  children: (0, df.jsx)(yf.b, {
                    text: ee.name
                  })
                }), Pe && !Me && (0, df.jsx)("span", {
                  children: (0, df.jsx)(yf.b, {
                    text: ee.description
                  })
                }), null !== ee.barPercent && (0, df.jsx)(Wf, {
                  name: ee.name,
                  percent: ee.barPercent,
                  progress: ee.progress
                }), null === ee.barPercent && !Me && (0, df.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: ee.statusLabel
                })]
              })]
            }, ee.id);
          return Me ? (0, df.jsx)(Vf.g, {
            delayShow: 200,
            tooltipInner: (0, df.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, df.jsx)("span", {
                children: (0, df.jsx)(yf.b, {
                  text: ee.description
                })
              }), (0, df.jsx)("strong", {
                children: ee.statusLabel
              })]
            }),
            children: Be
          }, ee.id) : Be
        }))
      })
    }

    function Tf(ee) {
      let {
        quest: Me,
        select: Pe
      } = ee;
      const {
        t: Be
      } = (0, Kf.A)(), fe = Me.focusStep;
      return (0, df.jsxs)(Df.h, {
        className: Bf()("SkyblockQuestCard", {
          Selected: Me.selected,
          Tracked: Me.tracked
        }),
        onClick: () => {
          Pe(Me.id)
        },
        children: [(0, df.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, df.jsx)("strong", {
            children: (0, df.jsx)(yf.b, {
              text: Me.name
            })
          }), Me.tracked && (0, df.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: Be("skyblockGame:currentQuest")
          })]
        }), fe && (0, df.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== fe.iconItem && (0, df.jsx)(Cf, {
            item: fe.iconItem
          }), (0, df.jsx)(Wf, {
            name: fe.name,
            percent: fe.barPercent,
            progress: fe.progress
          })]
        }), (0, df.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: Me.progress
        })]
      })
    }

    function xf(ee) {
      let {
        controller: Me,
        surface: Pe
      } = ee;
      const Be = (0, kf.i)(qM, Me.getSnapshot()),
        {
          t: fe
        } = (0, Kf.A)(),
        Ee = vf();
      return Be.enabled ? (0, df.jsxs)(df.Fragment, {
        children: ["hud" === Pe && (0, df.jsx)(df.Fragment, {
          children: Be.tracked && (0, df.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: HM,
            children: (0, df.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [Be.trackedStepPulse > 0 && (0, df.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, Be.trackedStepPulse), (0, df.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: fe("skyblockGame:currentQuest")
              }), (0, df.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, df.jsx)("strong", {
                  children: (0, df.jsx)(yf.b, {
                    text: Be.tracked.name
                  })
                }), null !== Be.tracked.clock && (0, df.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: Be.tracked.clock
                })]
              }), (0, df.jsx)(Yf, {
                subquests: Be.tracked.subquests
              })]
            })
          })
        }), "menu" === Pe && (0, df.jsx)(If.c, {
          show: Be.open,
          close: Me.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, df.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: Ee,
            onKeyDown: bf,
            children: [(0, df.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, df.jsx)("div", {
                children: (0, df.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: fe("skyblockGame:quests")
                })
              }), (0, df.jsx)(Df.n, {
                padIgnore: !0,
                onClick: Me.dismiss
              })]
            }), (0, df.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, df.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, df.jsx)("h3", {
                  children: fe("skyblockGame:current")
                }), 0 === Be.active.length && (0, df.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: fe("skyblockGame:noActiveQuests")
                }), Be.active.map((ee => (0, df.jsx)(Tf, {
                  quest: ee,
                  select: Me.select
                }, ee.id))), (0, df.jsx)("h3", {
                  children: (0, df.jsxs)("button", {
                    type: "button",
                    className: Bf()("SkyblockQuestSectionToggle", {
                      Expanded: Be.completedExpanded
                    }),
                    "aria-expanded": Be.completedExpanded,
                    onClick: Me.toggleCompleted,
                    children: [(0, df.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), fe("skyblockGame:completed"), (0, df.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: Be.completed.length
                    })]
                  })
                }), Be.completedExpanded && 0 === Be.completed.length && (0, df.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: fe("skyblockGame:noCompletedQuests")
                }), Be.completedExpanded && Be.completed.map((ee => (0, df.jsx)(Tf, {
                  quest: ee,
                  select: Me.select
                }, ee.id)))]
              }), Be.detail && (0, df.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [Be.detail.completed && (0, df.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: fe("skyblockGame:completedQuest")
                }), (0, df.jsx)("h3", {
                  children: (0, df.jsx)(yf.b, {
                    text: Be.detail.name
                  })
                }), (0, df.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, df.jsx)(yf.b, {
                    text: Be.detail.description
                  })
                }), (0, df.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [Be.detail.progress, null !== Be.detail.clock && (0, df.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: Be.detail.clock
                  })]
                }), (0, df.jsx)(Yf, {
                  subquests: Be.detail.subquests,
                  showDescriptions: !0
                }), Be.detail.tracked && (0, df.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: Be.detail.trackLabel
                }), !Be.detail.completed && !Be.detail.tracked && (0, df.jsx)(Df.o, {
                  onClick: Me.trackSelected,
                  disabled: !Be.detail.canTrack,
                  children: Be.detail.trackLabel
                }), Be.detail.canViewDialogue && (0, df.jsx)(Df.h, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: Me.viewDialogue,
                  children: fe("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Hf = Pe(1585),
      qf = Pe(3847);

    function zf(ee, Me, Pe, Be, fe) {
      const Ee = ee => "linear" === fe ? ee : {
          eN: fe,
          point: ee
        },
        Ne = {};
      for (const [Qe, Fe] of Be)
        for (const [Me, Pe] of Object.entries(ee(Qe, Fe, Ee))) Ne[Me] ??= {
          timeline: []
        }, Ne[Me].timeline.push(Pe);
      return {
        cE: Me,
        loop: Pe,
        sE: Ne
      }
    }
    const pf = .547,
      jf = .022,
      sf = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      hf = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function tf(ee, Me, Pe) {
      const {
        drop: Be = 0,
        shift: fe = 0,
        torso: Ee = 0,
        nod: Ne = 0,
        tilt: Qe = 0,
        legs: Fe = [0, 0],
        arms: ge = 0,
        spread: Ue = 0
      } = Me, Ke = pf * Math.cos(Ee) - jf * Math.sin(Ee), ke = pf * Math.sin(Ee) + jf * Math.cos(Ee), ie = Pe([0, -Be, fe]);
      return {
        LowerBody: {
          timeFraction: ee,
          position: ie,
          rotation: Pe([0, 0, 0])
        },
        UpperBody: {
          timeFraction: ee,
          position: ie,
          rotation: Pe([Ee, 0, Qe])
        },
        HeadMesh: {
          timeFraction: ee,
          position: Pe([0, Ke - pf - Be, ke - jf + fe]),
          rotation: Pe([Ee + Ne, 0, Qe])
        },
        LegLeftMesh: {
          timeFraction: ee,
          rotation: Pe([Fe[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: ee,
          rotation: Pe([Fe[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: ee,
          rotation: Pe([ge, 0, Ue])
        },
        ArmRightMesh: {
          timeFraction: ee,
          rotation: Pe([ge, 0, -Ue])
        }
      }
    }

    function eE(ee, Me, Pe) {
      return zf(tf, ee, Me, Pe, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function ME(ee) {
      return "number" === typeof ee ? [ee, ee] : ee
    }

    function PE(ee, Me, Pe) {
      const {
        rise: Be = 0,
        shift: fe = 0,
        torso: Ee = 0,
        twist: Ne = 0,
        tilt: Qe = 0,
        nod: Fe = 0,
        cock: ge = 0,
        arms: Ue = 0,
        spread: Ke = 0
      } = Me, [ke, ie] = ME(Ue), [de, me] = ME(Ke);
      return {
        TorsoNode: {
          timeFraction: ee,
          position: Pe([0, Be, fe]),
          rotation: Pe([Ee, Ne, Qe])
        },
        HeadMesh: {
          timeFraction: ee,
          rotation: Pe([Fe, 0, ge])
        },
        ArmLeftMesh: {
          timeFraction: ee,
          rotation: Pe([ke, 0, de])
        },
        ArmRightMesh: {
          timeFraction: ee,
          rotation: Pe([ie, 0, -me])
        }
      }
    }
    const BE = [1.0625, -1, 0];

    function fE(ee) {
      return "number" === typeof ee ? [ee, ee] : ee
    }

    function EE(ee, Me, Pe) {
      const {
        drop: Be = 0,
        shift: fe = 0,
        torso: Ee = 0,
        tilt: Ne = 0,
        nod: Qe = 0,
        cock: Fe = 0,
        legs: ge = [0, 0],
        arms: Ue = 0,
        spread: Ke = 0
      } = Me, [ke, ie] = fE(Ue), [de, me] = fE(Ke), Oe = -Ee, Re = -Ne, [ue, Ze, Se] = function(ee, Me) {
        const [Pe, Be, fe] = [-BE[0], BE[1], -BE[2]], Ee = Pe * Math.cos(Me) - Be * Math.sin(Me), Ne = Pe * Math.sin(Me) + Be * Math.cos(Me);
        return [Ee - Pe, -(Ne * Math.cos(ee) - fe * Math.sin(ee) - Be), Ne * Math.sin(ee) + fe * Math.cos(ee) - fe]
      }(Oe, Re), re = Pe([0, -Be, fe]);
      return {
        TorsoNode: {
          timeFraction: ee,
          position: Pe([ue, Ze - Be, Se + fe]),
          rotation: Pe([Oe, 0, Re])
        },
        HeadMesh: {
          timeFraction: ee,
          rotation: Pe([-Qe, 0, -Fe])
        },
        ArmLeftMesh: {
          timeFraction: ee,
          rotation: Pe([-ke, 0, -de])
        },
        ArmRightMesh: {
          timeFraction: ee,
          rotation: Pe([-ie, 0, me])
        },
        LegLeftMesh: {
          timeFraction: ee,
          position: re,
          rotation: Pe([-ge[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: ee,
          position: re,
          rotation: Pe([-ge[1], 0, 0])
        }
      }
    }
    var NE = Pe(39621),
      QE = Pe(41012),
      FE = Pe(41247);

    function gE(ee, Me, Pe) {
      var Be, fe;
      const Ee = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return ee + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - ee) * Pe
        },
        [Ne, Qe] = null !== (Be = ee.legs) && void 0 !== Be ? Be : [0, 0],
        [Fe, ge] = null !== (fe = Me.legs) && void 0 !== fe ? fe : [0, 0];
      return {
        drop: Ee(ee.drop, Me.drop),
        shift: Ee(ee.shift, Me.shift),
        torso: Ee(ee.torso, Me.torso),
        nod: Ee(ee.nod, Me.nod),
        tilt: Ee(ee.tilt, Me.tilt),
        legs: [Ee(Ne, Fe), Ee(Qe, ge)],
        arms: Ee(ee.arms, Me.arms),
        spread: Ee(ee.spread, Me.spread)
      }
    }
    const UE = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      KE = eE(4400, !0, [
        [0, UE],
        [.16, {
          ...UE,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, UE],
        [.44, {
          ...UE,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, gE(UE, sf, .7)],
        [.66, gE(UE, sf, .78)],
        [.74, gE(UE, hf, .65)],
        [.86, {
          ...UE,
          drop: .14
        }],
        [1, UE]
      ], "catmull-rom-spline"),
      kE = {
        ...UE,
        drop: .14,
        torso: .3,
        spread: .4
      },
      iE = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      dE = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      mE = {
        caveGolem: KE,
        magmaGolem: eE(3600, !0, [
          [0, kE],
          [.12, {
            ...kE,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...kE,
            tilt: -.08
          }],
          [.4, {
            ...kE,
            tilt: .06,
            drop: .11
          }],
          [.52, gE(kE, sf, .9)],
          [.62, gE(kE, hf, .8)],
          [.7, gE(kE, hf, .45)],
          [.78, gE(kE, hf, .85)],
          [.9, {
            ...kE,
            drop: .17
          }],
          [1, kE]
        ], "catmull-rom-spline"),
        frostWraith: function(ee, Me, Pe) {
          return zf(PE, ee, Me, Pe, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, iE],
          [.14, {
            ...iE,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...iE,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...iE,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...iE,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...iE,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...iE,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...iE,
            rise: .16,
            tilt: -.04
          }],
          [1, iE]
        ], "catmull-rom-spline"),
        tikiTerror: function(ee, Me, Pe) {
          return zf(EE, ee, Me, Pe, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, dE],
          [.16, {
            ...dE,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, dE],
          [.44, {
            ...dE,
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
            ...dE,
            drop: .1
          }],
          [1, dE]
        ], "catmull-rom-spline")
      },
      OE = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      RE = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      uE = Object.fromEntries(Object.entries(mE).map((ee => {
        let [Me, Pe] = ee;
        return [Me, (0, FE.c)((0, NE.h)(Pe), Me)]
      })));

    function ZE(ee) {
      const Me = function(ee) {
        var Me;
        const Pe = (0, QE.e)(ee).poseRig;
        return null !== (Me = RE[ee]) && void 0 !== Me ? Me : void 0 === Pe ? null : OE[Pe]
      }(ee);
      return null === Me ? null : uE[Me]
    }

    function SE(ee) {
      return {
        "--difficulty-colour": ee
      }
    }
    const rE = (0, De.lazy)((() => (0, qf.e)(Pe.e(242).then((() => Pe(55202))), (ee => ee.MobPreview))));

    function IE(ee) {
      var Me, Pe, Be;
      let {
        picker: fe,
        controller: Ee
      } = ee;
      const {
        t: Ne
      } = (0, Kf.A)(), Qe = vf(), {
        page: Fe
      } = fe;
      return (0, df.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: Qe,
        onKeyDown: ee => {
          "ArrowLeft" === ee.key ? (ee.preventDefault(), ee.stopPropagation(), Ee.previous()) : "ArrowRight" === ee.key ? (ee.preventDefault(), ee.stopPropagation(), Ee.next()) : bf(ee)
        },
        style: SE(Fe.colour),
        children: [(0, df.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, df.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: fe.dungeonName
          }), (0, df.jsx)(Df.n, {
            padIgnore: !0,
            onClick: Ee.dismiss
          })]
        }), (0, df.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, df.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, df.jsx)(Df.h, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !fe.canPrevious,
              onClick: Ee.previous,
              children: (0, df.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, df.jsx)(Hf.c, {
                  name: "angle-up"
                })
              })
            }), (0, df.jsxs)("div", {
              className: Bf()("SkyblockBossPickerBoss", {
                Locked: !Fe.unlocked
              }),
              children: [null !== Fe.bossMobType && (0, df.jsx)(De.Suspense, {
                fallback: (0, df.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, df.jsx)(rE, {
                  className: "SkyblockBossPickerModel",
                  mobType: Fe.bossMobType,
                  variation: Fe.bossMobVariation,
                  animation: null !== (Me = ZE(Fe.bossMobType)) && void 0 !== Me ? Me : void 0
                })
              }), null === Fe.bossMobType && (0, df.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, df.jsx)(Df.h, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !fe.canNext,
              onClick: Ee.next,
              children: (0, df.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, df.jsx)(Hf.c, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, df.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, df.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [Fe.beaten && (0, df.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), Fe.label]
            }), (0, df.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (Pe = Fe.bossName) && void 0 !== Pe ? Pe : "???"
            }), (0, df.jsxs)("span", {
              className: Bf()("SkyblockBossPickerRecord", {
                Locked: null !== Fe.lockedHint
              }),
              children: [null !== Fe.lockedHintHighlight && (0, df.jsxs)(df.Fragment, {
                children: [Fe.lockedHintHighlight.before, (0, df.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: SE(Fe.lockedHintHighlight.colour),
                  children: [null !== Fe.lockedHintHighlight.icon && (0, df.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, df.jsx)(Ff.d, {
                      itemName: Fe.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), Fe.lockedHintHighlight.name]
                }), Fe.lockedHintHighlight.after]
              }), null === Fe.lockedHintHighlight && (null !== (Be = Fe.lockedHint) && void 0 !== Be ? Be : Fe.summary)]
            })]
          }), (0, df.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: fe.pages.map((ee => (0, df.jsx)("span", {
              className: Bf()("SkyblockBossPickerDot", {
                Current: ee.current,
                Locked: !ee.unlocked
              }),
              style: SE(ee.colour)
            }, ee.difficulty)))
          }), (0, df.jsx)(Df.v, {
            className: "SkyblockBossPickerFight",
            disabled: !Fe.unlocked,
            onClick: Ee.enter,
            children: Ne("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function DE(ee) {
      let {
        dungeon: Me,
        select: Pe
      } = ee;
      return (0, df.jsxs)(Df.h, {
        className: Bf()("SkyblockDungeonCard", {
          Selected: Me.selected
        }),
        onClick: () => {
          Pe(Me.id)
        },
        children: [(0, df.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, df.jsx)("strong", {
            children: Me.name
          }), (0, df.jsx)("span", {
            children: Me.beatenSummary
          })]
        }), (0, df.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: Me.difficulties.map((ee => (0, df.jsxs)("span", {
            className: Bf()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: ee.beaten
            }),
            style: SE(ee.colour),
            title: ee.summary,
            children: [ee.beaten && (0, df.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), ee.label]
          }, ee.difficulty)))
        })]
      })
    }

    function bE(ee) {
      let {
        controller: Me
      } = ee;
      const Pe = (0, kf.i)(jM, Me.getSnapshot()),
        {
          t: Be
        } = (0, Kf.A)(),
        fe = vf();
      return Pe.enabled ? (0, df.jsxs)(If.c, {
        show: Pe.open,
        close: Me.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [Pe.picker && (0, df.jsx)(IE, {
          picker: Pe.picker,
          controller: Me
        }), !Pe.picker && (0, df.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: fe,
          onKeyDown: bf,
          children: [(0, df.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, df.jsxs)("div", {
              children: [(0, df.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: Be("skyblockGame:dungeons")
              }), (0, df.jsx)("p", {
                children: Be("skyblockGame:dungeonsIntro")
              })]
            }), (0, df.jsx)(Df.n, {
              padIgnore: !0,
              onClick: Me.dismiss
            })]
          }), (0, df.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, df.jsx)("div", {
              className: "SkyblockDungeonList",
              children: Pe.dungeons.map((ee => (0, df.jsx)(DE, {
                dungeon: ee,
                select: Me.select
              }, ee.id)))
            }), Pe.detail && (0, df.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, df.jsx)("h3", {
                children: Pe.detail.name
              }), (0, df.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: Pe.detail.difficulties.map((ee => (0, df.jsxs)("li", {
                  className: Bf()("SkyblockDungeonRecord", {
                    Beaten: ee.beaten
                  }),
                  children: [(0, df.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: SE(ee.colour),
                    children: [ee.beaten && (0, df.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), ee.label]
                  }), (0, df.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: ee.summary
                  })]
                }, ee.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function vE(ee) {
      let {
        collection: Me,
        select: Pe
      } = ee;
      return (0, df.jsxs)(Df.h, {
        className: Bf()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: Me.selected,
          Locked: Me.locked
        }),
        ariaPressed: Me.selected,
        onClick: () => {
          Pe(Me.id)
        },
        children: [(0, df.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, df.jsx)(Ff.d, {
            itemName: Me.icon,
            amount: 0
          })
        }), (0, df.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, df.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, df.jsx)("strong", {
              children: Me.name
            }), (0, df.jsx)("span", {
              children: Me.tier
            })]
          }), (0, df.jsx)(nf, {
            percent: Me.percent,
            label: `${Me.name}: ${Me.progress}`
          }), (0, df.jsx)("span", {
            className: "SkyblockSkillXp",
            children: Me.progress
          })]
        })]
      })
    }

    function nE(ee) {
      let {
        collection: Me
      } = ee;
      const {
        t: Pe
      } = (0, Kf.A)();
      return (0, df.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, df.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, df.jsx)(Ff.d, {
            itemName: Me.icon,
            amount: 0
          })
        }), (0, df.jsx)("h3", {
          children: Me.name
        }), (0, df.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: Me.tier
        }), (0, df.jsx)("p", {
          children: Me.locked ? Pe("skyblockGame:collectionLocked") : Me.count
        }), null !== Me.nextReward && (0, df.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, df.jsx)("strong", {
            children: Pe("skyblockGame:collectionNextReward")
          }), (0, df.jsx)("span", {
            children: Me.nextReward
          })]
        }), (0, df.jsx)(nf, {
          percent: Me.percent,
          label: Me.progress
        }), (0, df.jsx)("p", {
          children: Me.progress
        })]
      })
    }

    function AE(ee) {
      let {
        controller: Me
      } = ee;
      const Pe = (0, kf.i)(RP, Me.getSnapshot()),
        {
          t: Be
        } = (0, Kf.A)(),
        fe = vf();
      return Pe.enabled ? (0, df.jsx)(If.c, {
        show: Pe.open,
        close: Me.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, df.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: fe,
          onKeyDown: bf,
          children: [(0, df.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, df.jsxs)("div", {
              children: [(0, df.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: Be("skyblockGame:collections")
              }), (0, df.jsxs)("p", {
                children: [Be("skyblockGame:collectionsIntro"), " ", Pe.tiersUnlocked]
              })]
            }), (0, df.jsx)(Df.n, {
              padIgnore: !0,
              onClick: Me.dismiss
            })]
          }), (0, df.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: Pe.categories.map((ee => (0, df.jsxs)(Df.h, {
              className: Bf()("SkyblockCollectionCategory", {
                Selected: ee.selected
              }),
              ariaPressed: ee.selected,
              padTabSelected: ee.selected,
              onClick: () => {
                Me.selectCategory(ee.id)
              },
              children: [(0, df.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, df.jsx)(Ff.d, {
                  itemName: ee.icon,
                  amount: 0
                })
              }), (0, df.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, df.jsx)("strong", {
                  children: ee.label
                }), (0, df.jsx)("span", {
                  children: ee.tiers
                })]
              })]
            }, ee.id)))
          }), (0, df.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, df.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: Pe.collections.map((ee => (0, df.jsx)(vE, {
                collection: ee,
                select: Me.select
              }, ee.id)))
            }), Pe.detail && (0, df.jsx)(nE, {
              collection: Pe.detail
            })]
          })]
        })
      }) : null
    }
    const aE = ["completed", "active", "available", "locked"],
      oE = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function wE(ee) {
      let {
        controller: Me
      } = ee;
      const Pe = (0, kf.i)(oP, Me.getSnapshot()),
        {
          t: Be
        } = (0, Kf.A)(),
        fe = vf();
      return Pe.enabled ? (0, df.jsx)(If.c, {
        show: Pe.open,
        close: Me.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, df.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: fe,
          onKeyDown: bf,
          children: [(0, df.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, df.jsxs)("div", {
              children: [(0, df.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: Be("skyblockDevQuests:title")
              }), (0, df.jsx)("p", {
                children: Be("skyblockDevQuests:intro")
              })]
            }), (0, df.jsx)(Df.n, {
              onClick: Me.dismiss
            })]
          }), (0, df.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [aE.map((ee => (0, df.jsx)("span", {
              className: Bf()("SkyblockQuestGraphLegendState", ee),
              children: Be(`skyblockDevQuests:state_${ee}`)
            }, ee))), oE.map((ee => (0, df.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, df.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, df.jsx)("line", {
                  className: Bf()("SkyblockQuestGraphEdge", ee),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), Be(`skyblockDevQuests:edge_${ee}`)]
            }, ee)))]
          }), (0, df.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, df.jsxs)("div", {
              className: Bf()("SkyblockQuestGraphCanvas", {
                Planning: Pe.planning
              }),
              style: {
                width: Pe.width,
                height: Pe.height
              },
              children: [(0, df.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: Pe.width,
                height: Pe.height,
                "aria-hidden": "true",
                children: [(0, df.jsx)("defs", {
                  children: (0, df.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, df.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), Pe.edges.map((ee => (0, df.jsx)("path", {
                  className: Bf()("SkyblockQuestGraphEdge", ee.kind, {
                    InPlan: ee.inPlan
                  }),
                  d: ee.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, ee.key)))]
              }), Pe.nodes.map((ee => (0, df.jsxs)("button", {
                type: "button",
                className: Bf()("SkyblockQuestGraphNode", ee.state, {
                  InPlan: ee.inPlan,
                  Hovered: ee.hovered
                }),
                style: {
                  left: ee.left,
                  top: ee.top,
                  width: 190,
                  height: 52
                },
                title: ee.id,
                onMouseEnter: () => {
                  Me.hover(ee.id)
                },
                onMouseLeave: () => {
                  Me.hover(null)
                },
                onFocus: () => {
                  Me.hover(ee.id)
                },
                onBlur: () => {
                  Me.hover(null)
                },
                onClick: () => {
                  Me.jump(ee.id)
                },
                children: [(0, df.jsx)("strong", {
                  children: ee.name
                }), (0, df.jsx)("span", {
                  children: ee.detail
                })]
              }, ee.id)))]
            })
          })]
        })
      }) : null
    }
    const JE = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      XE = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${xP}ms`,
        "--forge-duration": "2150ms"
      },
      lE = Array.from({
        length: 18
      }, ((ee, Me) => ({
        "--ember-left": `${(4+92*(.618034*Me%1)).toFixed(1)}%`,
        "--ember-size": 3 + Me % 3 * 2 + "px",
        "--ember-drift": 14 * (Me % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*Me%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*Me%8).toFixed(2)}s`
      })));

    function GE(ee) {
      if (ee.style.removeProperty("--part-size"), null === ee.parentElement || "wrap" === getComputedStyle(ee.parentElement).flexWrap) return;
      const Me = [...ee.children],
        Pe = getComputedStyle(ee),
        Be = parseFloat(Pe.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        fe = (ee.clientHeight - parseFloat(Pe.rowGap) * (Me.length - 1)) / Me.length,
        Ee = Me.map((ee => {
          const Me = getComputedStyle(ee),
            Pe = ee.querySelector("h3"),
            Ee = ee.querySelector(".SkyblockForgeParts");
          if (null === Pe || null === Ee) return Be;
          const Ne = fe - parseFloat(Me.paddingTop) - parseFloat(Me.paddingBottom) - Pe.offsetHeight - parseFloat(getComputedStyle(Pe).marginBottom),
            Qe = parseFloat(getComputedStyle(Ee).columnGap),
            Fe = Ee.children.length;
          let ge = 0;
          for (let Be = 1; Be <= Fe; Be++) {
            const ee = Math.ceil(Fe / Be);
            ge = Math.max(ge, Math.min((Ee.clientWidth - Qe * (Be - 1)) / Be, (Ne - Qe * (ee - 1)) / ee))
          }
          return ge
        }));
      ee.style.setProperty("--part-size", `${Math.floor(Math.max(Be,Math.min(...Ee)))}px`)
    }

    function VE(ee) {
      var Me, Pe, Be, fe, Ee;
      let {
        controller: Ne
      } = ee;
      const Qe = (0, kf.i)(sP, Ne.getSnapshot()),
        {
          t: Fe
        } = (0, Kf.A)(),
        ge = vf(),
        Ue = function() {
          const ee = (0, De.useRef)(null),
            Me = (0, De.useRef)(null);
          return (0, De.useLayoutEffect)((() => {
            null !== ee.current && GE(ee.current)
          })), (0, De.useCallback)((Pe => {
            var Be;
            null === (Be = Me.current) || void 0 === Be || Be.disconnect(), Me.current = null, ee.current = Pe, null !== Pe && (Me.current = new ResizeObserver((() => {
              GE(Pe)
            })), Me.current.observe(Pe))
          }), [])
        }(),
        ke = function(ee) {
          const Me = (0, De.useRef)(null);
          return (0, De.useLayoutEffect)((() => {
            const ee = Me.current;
            if (null !== ee) {
              ee.style.removeProperty("font-size");
              for (let Me = 1.7; Me > 1.1 && ee.scrollWidth > ee.clientWidth; Me -= .1) ee.style.fontSize = Me - .1 + "rem"
            }
          }), [ee]), (0, De.useCallback)((ee => {
            Me.current = ee
          }), [])
        }(null === (Me = Qe.preview) || void 0 === Me ? void 0 : Me.name),
        ie = (0, De.useRef)(null),
        de = (0, De.useRef)({}),
        me = Qe.forging,
        Oe = null !== (Pe = null === me || void 0 === me ? void 0 : me.preview.tier) && void 0 !== Pe ? Pe : 0,
        Re = null !== (Be = null === me || void 0 === me ? void 0 : me.preview.named) && void 0 !== Be && Be,
        ue = (0, De.useMemo)((() => {
          return null === me ? null : {
            flames: (ee = Oe, Me = Re, Array.from({
              length: 26 + 6 * ee + (Me ? 20 : 0)
            }, ((ee, Me) => {
              const Pe = Me < 6,
                Be = Math.random() * Math.PI * 2,
                fe = Pe ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                Ee = Math.cos(Be) * fe,
                Ne = Math.sin(Be) * fe - 2 - 3 * Math.random(),
                Qe = Math.random(),
                [Fe, ge, Ue] = Pe ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : Qe < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : Qe < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [Qe < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": Fe,
                "--x0": `${(.15*Ee).toFixed(2)}rem`,
                "--y0": `${(.15*Ne).toFixed(2)}rem`,
                "--x": `${Ee.toFixed(2)}rem`,
                "--y": `${Ne.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${ge.toFixed(2)}rem`,
                "--duration": `${Math.round(Ue)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: zP(Oe, Re)
          };
          var ee, Me
        }), [null === me || void 0 === me ? void 0 : me.id]);
      if (!Qe.enabled) return null;
      const Ze = Qe.preview,
        Se = Qe.arriving,
        re = null !== Se && !Se.sameSword,
        Ie = null !== Ze && (0, df.jsx)(Ff.d, {
          itemName: Ze.baseSword,
          amount: 0,
          enchantmentTier: Ze.enchantmentTier
        });
      return (0, df.jsx)(If.c, {
        show: Qe.open,
        close: Ne.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, df.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: ge,
          onKeyDown: bf,
          children: [(0, df.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: lE.map(((ee, Me) => (0, df.jsx)("span", {
              style: ee
            }, Me)))
          }), (0, df.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, df.jsxs)("div", {
              children: [(0, df.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: Fe("skyblockGame:forgeTitle")
              }), (0, df.jsx)("p", {
                children: Fe("skyblockGame:forgeIntro")
              })]
            }), (0, df.jsx)(Df.n, {
              onClick: Ne.dismiss
            })]
          }), (0, df.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, df.jsx)("div", {
              ref: Ue,
              className: Bf()("SkyblockForgeSlots", {
                Locked: null !== me
              }),
              children: Qe.slots.map((ee => (0, df.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, df.jsx)("h3", {
                  children: ee.label
                }), (0, df.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: ee.parts.map((Me => (0, df.jsx)("button", {
                    type: "button",
                    className: Bf()("SkyblockForgePart", {
                      Selected: Me.selected,
                      Missing: Me.placeholder
                    }),
                    disabled: Me.placeholder,
                    title: Me.placeholder ? Fe("skyblockGame:forgePickParts") : Me.itemName,
                    "aria-pressed": Me.selected,
                    onClick: () => {
                      Ne.select(ee.kind, Me.material)
                    },
                    children: (0, df.jsx)(Ff.d, {
                      itemName: Me.itemName,
                      amount: Me.owned
                    })
                  }, Me.material)))
                })]
              }, ee.kind)))
            }), (0, df.jsxs)("div", {
              className: Bf()("SkyblockForgeAnvil", {
                Named: null === Ze || void 0 === Ze ? void 0 : Ze.named
              }),
              style: {
                "--tier": null === Ze ? "transparent" : Ke.nb[Ze.enchantmentTier]
              },
              children: [(0, df.jsxs)("div", {
                className: Bf()("SkyblockForgeAltar", {
                  Forging: null !== me
                }),
                style: null === me ? void 0 : XE,
                children: [(0, df.jsxs)("div", {
                  className: Bf()("SkyblockForgeMount", {
                    Arrive: null !== Se
                  }),
                  children: [null === Ze && (0, df.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, df.jsx)(Ff.d, {
                      itemName: Qe.unformedSword,
                      amount: 0
                    })
                  }), null !== Ze && (0, df.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== Ze && null === me && (0, df.jsx)("div", {
                    ref: ie,
                    className: "SkyblockForgeFloat",
                    children: (0, df.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: Ie
                    })
                  }), null !== Ze && (0, df.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: qP.map(((ee, Me) => (0, df.jsx)("span", {
                      className: Bf()({
                        Rune: "" !== ee.rune
                      }),
                      style: ee.style,
                      children: ee.rune
                    }, Me)))
                  }), null !== me && null !== ue && (0, df.jsxs)(df.Fragment, {
                    children: [(0, df.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, df.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: ue.flames.map(((ee, Me) => (0, df.jsx)("span", {
                        style: ee
                      }, Me)))
                    }), (0, df.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: de.current,
                      children: (0, df.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: Ie
                      })
                    }), (0, df.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, df.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (Oe >= 4 || Re) && (0, df.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, df.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: ue.sparks.map(((ee, Me) => (0, df.jsx)("span", {
                        style: ee
                      }, Me)))
                    }), (0, df.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, df.jsx)("p", {
                  className: Bf()("SkyblockForgeStatus", null === (fe = Qe.status) || void 0 === fe ? void 0 : fe.tone),
                  children: null === (Ee = Qe.status) || void 0 === Ee ? void 0 : Ee.text
                })]
              }), null === Ze && (0, df.jsx)("p", {
                className: Bf()("SkyblockForgeName Waiting", {
                  ArriveText: re
                }),
                children: Fe(Qe.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== Ze && (0, df.jsx)("h3", {
                ref: ke,
                className: Bf()("SkyblockForgeName", {
                  ArriveText: re
                }),
                title: Ze.name,
                children: Ze.name
              }), (null === Ze || void 0 === Ze ? void 0 : Ze.named) && (0, df.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: Fe("skyblockGame:forgeSecret")
              }), (0, df.jsxs)(Df.v, {
                className: "SkyblockForgeButton",
                disabled: !Qe.canForge,
                title: null === Ze ? void 0 : Fe("skyblockGame:forgeCoalOwned", {
                  owned: String(Qe.coalOwned)
                }),
                onClick: () => {
                  de.current = function(ee) {
                    const Me = null === ee ? "none" : getComputedStyle(ee).transform,
                      Pe = new DOMMatrixReadOnly("none" === Me ? void 0 : Me);
                    return {
                      "--settle-y": `${Pe.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(Pe.b,Pe.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(ie.current), jP(), Ne.forge(!(0, JM.d)())
                },
                children: [Fe("skyblockGame:forgeButton"), null !== Ze && (0, df.jsxs)("span", {
                  className: Bf()("SkyblockForgeCost", {
                    Short: Ze.coalShort
                  }),
                  children: [(0, df.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, df.jsx)(Ff.d, {
                      itemName: GP.c,
                      amount: 0
                    })
                  }), Ze.coalCost]
                })]
              })]
            }), (0, df.jsxs)("div", {
              className: Bf()("SkyblockForgeDetails", {
                Named: null === Ze || void 0 === Ze ? void 0 : Ze.named
              }),
              children: [(0, df.jsx)("p", {
                className: Bf()("SkyblockForgeLore", {
                  ArriveText: re
                }),
                title: null === Ze || void 0 === Ze ? void 0 : Ze.lore,
                children: null === Ze || void 0 === Ze ? void 0 : Ze.lore
              }), (0, df.jsxs)("dl", {
                className: Bf()("SkyblockForgeStats", {
                  ArriveText: re
                }),
                children: [null === Ze && JE.map((ee => (0, df.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, df.jsx)("dt", {
                    children: Fe(ee)
                  }), (0, df.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, ee))), null === Ze || void 0 === Ze ? void 0 : Ze.stats.map((ee => (0, df.jsxs)("div", {
                  className: Bf()("SkyblockForgeStat", {
                    Better: ee.better
                  }),
                  children: [(0, df.jsx)("dt", {
                    children: ee.label
                  }), (0, df.jsx)("dd", {
                    children: ee.value
                  })]
                }, ee.label)))]
              }), (0, df.jsx)("ul", {
                className: Bf()("SkyblockForgeEffects", {
                  ArriveText: re
                }),
                children: null === Ze || void 0 === Ze ? void 0 : Ze.effects.map((ee => (0, df.jsx)("li", {
                  children: ee
                }, ee)))
              })]
            })]
          })]
        })
      })
    }
    var yE = Pe(41251);

    function LE(ee) {
      let {
        itemName: Me,
        amount: Pe,
        owned: Be
      } = ee;
      return (0, df.jsxs)("span", {
        className: Bf()("SmugglerPackPrice", {
          Short: Pe > Be
        }),
        children: [(0, df.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, df.jsx)(Ff.d, {
            itemName: Me,
            amount: 0
          })
        }), (0, df.jsx)("span", {
          children: (0, Uf.e)(Pe)
        })]
      })
    }

    function CE(ee, Me) {
      return Me.justBought ? ee.justBought : Me.soldOut ? ee.soldOut : ee.buy
    }

    function WE(ee) {
      let {
        keys: Me,
        deal: Pe,
        pending: Be,
        boughtCount: fe,
        onBuy: Ee
      } = ee;
      const {
        t: Ne
      } = (0, Kf.A)(), Qe = function(ee) {
        return ee.prices.every((ee => {
          let {
            amount: Me,
            owned: Pe
          } = ee;
          return Me <= Pe
        }))
      }(Pe);
      return (0, df.jsxs)("div", {
        className: Bf()("SmugglerPackPocket", {
          Bought: Pe.justBought,
          Unaffordable: !Qe,
          SoldOut: Pe.soldOut && !Pe.justBought
        }),
        children: [(0, df.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, df.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, df.jsx)(Ff.d, {
            itemName: Pe.itemName,
            amount: 0,
            enchantmentTier: Pe.enchantmentTier
          }), Pe.amount > 1 && (0, df.jsx)("span", {
            className: "SmugglerPackAmount",
            children: Ne(Me.amount, {
              amount: Pe.amount
            })
          })]
        }), (0, df.jsx)("h3", {
          children: Pe.displayName
        }), (0, df.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, df.jsx)("div", {
            className: "SmugglerPackPrices",
            children: Pe.prices.map((ee => (0, df.jsx)(LE, {
              ...ee
            }, ee.itemName)))
          }), (0, df.jsx)(Df.h, {
            className: "SmugglerPackBuy",
            disabled: Pe.soldOut || !Qe || Be,
            onClick: () => {
              Ee(Pe.slot)
            },
            children: Ne(CE(Me, Pe))
          })]
        })]
      }, Pe.justBought ? fe : 0)
    }

    function YE(ee) {
      let {
        keys: Me,
        open: Pe,
        onDismiss: Be,
        wallet: fe,
        deals: Ee,
        rotatesAtMs: Ne,
        status: Qe,
        pending: Fe,
        boughtCount: ge,
        onBuy: Ue,
        panelRef: Ke,
        onKeyDown: ke
      } = ee;
      const {
        t: ie
      } = (0, Kf.A)(), de = (0, yE.b)(Me, Ne, Pe);
      return (0, df.jsx)(If.c, {
        show: Pe,
        close: Be,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, df.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: Ke,
          onKeyDown: ke,
          children: [(0, df.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, df.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, df.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, df.jsxs)("div", {
              children: [(0, df.jsx)("h2", {
                id: "smugglerPackTitle",
                children: ie(Me.title)
              }), (0, df.jsx)("p", {
                children: ie(Me.intro)
              })]
            }), (0, df.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, df.jsx)("div", {
                className: "SmugglerPackWallet",
                children: fe.map((ee => {
                  let {
                    itemName: Me,
                    amount: Pe
                  } = ee;
                  return (0, df.jsx)(LE, {
                    itemName: Me,
                    amount: Pe,
                    owned: Pe
                  }, Me)
                }))
              }), (0, df.jsx)(Df.n, {
                onClick: Be
              })]
            })]
          }), (0, df.jsx)("div", {
            className: "SmugglerPackPockets",
            children: Ee.map((ee => (0, df.jsx)(WE, {
              keys: Me,
              deal: ee,
              pending: Fe,
              boughtCount: ge,
              onBuy: Ue
            }, ee.slot)))
          }), (0, df.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, df.jsx)("span", {
              className: "SmugglerPackRotates",
              children: de
            }), null !== Qe && (0, df.jsx)("span", {
              className: Bf()("SmugglerPackStatus", Qe.tone),
              children: Qe.text
            })]
          })]
        })
      })
    }
    const TE = "Doom Rivet",
      xE = "Doom Crest",
      HE = {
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

    function qE(ee) {
      let {
        controller: Me
      } = ee;
      const Pe = (0, kf.i)(eB, Me.getSnapshot()),
        Be = vf();
      return Pe.enabled ? (0, df.jsx)(YE, {
        keys: HE,
        open: Pe.open,
        onDismiss: Me.dismiss,
        wallet: [{
          itemName: TE,
          amount: Pe.rivetsOwned
        }, {
          itemName: xE,
          amount: Pe.crestsOwned
        }],
        deals: Pe.deals.map((ee => ({
          ...ee,
          prices: [{
            itemName: TE,
            amount: ee.rivets,
            owned: Pe.rivetsOwned
          }, {
            itemName: xE,
            amount: ee.crests,
            owned: Pe.crestsOwned
          }].filter((ee => {
            let {
              amount: Me
            } = ee;
            return Me > 0
          }))
        }))),
        rotatesAtMs: Pe.rotatesAtMs,
        status: Pe.status,
        pending: Pe.pending,
        boughtCount: Pe.boughtCount,
        onBuy: Me.buy,
        panelRef: Be,
        onKeyDown: bf
      }) : null
    }

    function zE(ee) {
      let {
        phase: Me,
        className: Pe
      } = ee;
      return (0, df.jsx)("span", {
        className: Bf()("SkyblockMoon", `Moon-${Me}`, Pe),
        "aria-hidden": "true"
      })
    }

    function pE(ee) {
      let {
        controller: Me
      } = ee;
      const Pe = (0, kf.i)(BB, Me.getSnapshot()),
        {
          t: Be
        } = (0, Kf.A)();
      return Pe.enabled ? (0, df.jsx)(Ef.i, {
        placement: "statBars",
        children: (0, df.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: Bf()("SkyblockPassageChip", Pe.open && "Open"),
          "aria-label": Be("skyblockGame:passageChipLabel", {
            phase: Pe.phaseName
          }),
          title: Be("skyblockGame:passageChipLabel", {
            phase: Pe.phaseName
          }),
          onMouseDown: ee => {
            ee.preventDefault()
          },
          onClick: Me.toggle,
          children: (0, df.jsx)(zE, {
            phase: Pe.phase
          }, Pe.phase)
        })
      }) : null
    }

    function cE(ee) {
      let {
        fish: Me
      } = ee;
      return (0, df.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, df.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, df.jsx)(Ff.d, {
            itemName: Me.itemName,
            amount: 0
          })
        }), (0, df.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, df.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: Me.displayName
          }), (0, df.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: Me.where
          })]
        })]
      })
    }

    function jE(ee) {
      let {
        controller: Me
      } = ee;
      const Pe = (0, kf.i)(BB, Me.getSnapshot()),
        {
          t: Be
        } = (0, Kf.A)(),
        fe = vf();
      return Pe.enabled ? (0, df.jsx)(If.c, {
        show: Pe.open,
        close: Me.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, df.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: fe,
          onKeyDown: bf,
          children: [(0, df.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, df.jsx)(zE, {
              phase: Pe.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, df.jsxs)("div", {
              children: [(0, df.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: Be("skyblockGame:passageTitle")
              }), (0, df.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: Pe.phaseName
              })]
            }), (0, df.jsx)(Df.n, {
              padIgnore: !0,
              onClick: Me.dismiss
            })]
          }), (0, df.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: Be("skyblockGame:passageIntro")
          }), (0, df.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, df.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, df.jsx)("h3", {
                children: Be("skyblockGame:passageVisiting")
              }), (0, df.jsx)("ul", {
                className: "SkyblockPassageList",
                children: Pe.visitors.map((ee => (0, df.jsx)(cE, {
                  fish: ee
                }, ee.itemName)))
              })]
            }), (0, df.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== Pe.resting && (0, df.jsxs)(df.Fragment, {
                children: [(0, df.jsx)("h3", {
                  children: Be("skyblockGame:passageResting")
                }), (0, df.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, df.jsx)(cE, {
                    fish: Pe.resting
                  })
                })]
              }), (0, df.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, df.jsx)(zE, {
                  phase: Pe.nextPhase
                }), (0, df.jsx)("span", {
                  children: Pe.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function sE() {
      return (0, df.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((ee => (0, df.jsx)("i", {
          style: {
            "--sparkle-index": ee
          }
        }, ee)))
      })
    }

    function hE(ee) {
      var Me;
      let {
        charm: Pe,
        view: Be,
        controller: fe
      } = ee;
      const {
        t: Ee
      } = (0, Kf.A)(), Ne = Be.shop, Qe = (null === (Me = Be.sparkle) || void 0 === Me ? void 0 : Me.id) === Pe.id;
      return (0, df.jsxs)("li", {
        className: Bf()("SkyblockLampLightCharm", Pe.owned && "Owned", Pe.socketed && "Socketed"),
        children: [Qe && (0, df.jsx)(sE, {}, Be.sparkle.count), (0, df.jsx)("h4", {
          children: Pe.name
        }), (0, df.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: Pe.effect
        }), (0, df.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: Pe.lines.map((ee => (0, df.jsxs)("li", {
            className: Bf()("SkyblockLampLightOddsLine", "better" === ee.tone ? "Better" : "worse" === ee.tone ? "Worse" : "Same"),
            children: [(0, df.jsx)("span", {
              className: "Before",
              children: ee.before
            }), (0, df.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, df.jsx)("span", {
              className: "After",
              children: ee.after
            })]
          }, ee.label)))
        }), (0, df.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: Pe.owned ? Pe.socketed ? (0, df.jsxs)(df.Fragment, {
            children: [(0, df.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: Ee("skyblockGame:lampLightSocketed")
            }), (0, df.jsx)(Df.S, {
              disabled: !Be.canCommand,
              ariaLabel: Ee("skyblockGame:lampLightRemoveLabel", {
                charm: Pe.name
              }),
              onClick: () => {
                fe.socket(null)
              },
              children: Ee("skyblockGame:lampLightRemove")
            })]
          }) : (0, df.jsx)(Df.h, {
            disabled: !Be.canCommand || !Ne.heldRod,
            ariaLabel: Ee("skyblockGame:lampLightSocketLabel", {
              charm: Pe.name
            }),
            onClick: () => {
              fe.socket(Pe.id)
            },
            children: Ee("skyblockGame:lampLightSocket")
          }) : (0, df.jsx)(Df.h, {
            disabled: !Be.canCommand || !Pe.affordable,
            ariaLabel: Ee("skyblockGame:lampLightBuyLabel", {
              item: Pe.name,
              cost: Pe.cost
            }),
            onClick: () => {
              fe.buy(Pe.id)
            },
            children: Pe.cost
          })
        })]
      })
    }

    function tE(ee) {
      var Me;
      let {
        tint: Pe,
        view: Be,
        controller: fe
      } = ee;
      const {
        t: Ee
      } = (0, Kf.A)();
      return (0, df.jsxs)("li", {
        className: Bf()("SkyblockLampLightTint", Pe.wearing && "Wearing"),
        style: {
          "--tint-colour": Pe.colour
        },
        children: [(null === (Me = Be.sparkle) || void 0 === Me ? void 0 : Me.id) === Pe.id && (0, df.jsx)(sE, {}, Be.sparkle.count), (0, df.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, df.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: Pe.name
        }), Pe.wearing ? (0, df.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: Ee("skyblockGame:lampLightWearing")
        }) : (0, df.jsx)(Df.h, {
          disabled: !Be.canCommand || !Pe.owned && !Pe.affordable,
          ariaLabel: Pe.owned ? Ee("skyblockGame:lampLightWearLabel", {
            tint: Pe.name
          }) : Ee("skyblockGame:lampLightBuyLabel", {
            item: Pe.name,
            cost: Pe.cost
          }),
          onClick: () => {
            Pe.owned ? fe.wearTint(Pe.id) : fe.buy(Pe.id)
          },
          children: Pe.owned ? Ee("skyblockGame:lampLightWear") : Pe.cost
        })]
      })
    }

    function eN(ee) {
      let {
        controller: Me
      } = ee;
      const Pe = (0, kf.i)(RB, Me.getSnapshot()),
        {
          t: Be
        } = (0, Kf.A)(),
        fe = Pe.shop;
      return (0, df.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, df.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, df.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: Pe.balance
          }), (0, df.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": Pe.releasing,
            className: Bf()("SkyblockLampLightSwitch", Pe.releasing && "On"),
            disabled: Pe.releasing ? "ready" !== Pe.status : !Pe.canCommand,
            onClick: () => {
              Me.setRelease(!Pe.releasing)
            },
            children: [(0, df.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, df.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), Be("skyblockGame:lampLightRelease")]
          }), (0, df.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: Be("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== Pe.notice && (0, df.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: Pe.notice
        }), null !== fe && (0, df.jsxs)(df.Fragment, {
          children: [(0, df.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, df.jsx)("h3", {
              children: Be("skyblockGame:lampLightCharms")
            }), (0, df.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: fe.oddsFor
            }), (0, df.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((ee => (0, df.jsx)("button", {
                type: "button",
                "aria-pressed": Pe.situation === ee,
                className: Bf()("SkyblockLampLightSituation", Pe.situation === ee && "Selected"),
                onClick: () => {
                  Me.setSituation(ee)
                },
                children: Be("open" === ee ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, ee)))
            })]
          }), !fe.heldRod && (0, df.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: Be("skyblockGame:lampLightHoldRod")
          }), (0, df.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: fe.charms.map((ee => (0, df.jsx)(hE, {
              charm: ee,
              view: Pe,
              controller: Me
            }, ee.id)))
          }), (0, df.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, df.jsx)("h3", {
              children: Be("skyblockGame:lampLightTints")
            })
          }), (0, df.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, df.jsxs)("li", {
              className: Bf()("SkyblockLampLightTint", "Islands", fe.wearingIslandColours && "Wearing"),
              children: [(0, df.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, df.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: Be("skyblockGame:lampLightIslandColours")
              }), fe.wearingIslandColours ? (0, df.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: Be("skyblockGame:lampLightWearing")
              }) : (0, df.jsx)(Df.h, {
                disabled: !Pe.canCommand,
                ariaLabel: Be("skyblockGame:lampLightWearLabel", {
                  tint: Be("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  Me.wearTint(null)
                },
                children: Be("skyblockGame:lampLightWear")
              })]
            }), fe.tints.map((ee => (0, df.jsx)(tE, {
              tint: ee,
              view: Pe,
              controller: Me
            }, ee.id)))]
          })]
        })]
      })
    }

    function MN(ee) {
      let {
        controller: Me
      } = ee;
      const Pe = (0, kf.i)(RB, Me.getSnapshot()),
        {
          t: Be
        } = (0, Kf.A)();
      return Pe.releasing ? (0, df.jsx)(Ef.i, {
        children: (0, df.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            Me.setRelease(!1)
          },
          children: [(0, df.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, df.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [Be("skyblockGame:lampLightReleasing"), " \xb7 ", Pe.balance]
          }), (0, df.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: Be("skyblockGame:lampLightKeepCatches")
          }), null !== Pe.gained && (0, df.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: Pe.gained.text
          }, Pe.gained.count)]
        })
      }) : null
    }

    function PN(ee) {
      let {
        island: Me,
        view: Pe,
        aim: Be
      } = ee;
      const {
        t: fe
      } = (0, Kf.A)(), Ee = Me.featuredFish;
      return (0, df.jsxs)("li", {
        className: Bf()("SkyblockKeepersChairIsland", `Island-${Me.id}`, Me.favoured && "Aimed", !Me.relit && "Dark"),
        children: [(0, df.jsx)("h3", {
          children: Me.name
        }), Me.relit && null !== Ee ? (0, df.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, df.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: fe("skyblockGame:keepersChairTideNotice")
          }), (0, df.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, df.jsx)(Ff.d, {
              itemName: Ee.itemName,
              amount: 0
            })
          }), (0, df.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: Ee.displayName
          })]
        }) : (0, df.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, df.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: fe("skyblockGame:keepersChairDark")
          })
        }), Me.relit && (Me.favoured ? (0, df.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: fe("skyblockGame:keepersChairAimed")
        }) : (0, df.jsx)(Df.h, {
          className: "SkyblockKeepersChairAim",
          disabled: !Pe.canAim,
          ariaLabel: fe("skyblockGame:keepersChairAimLabel", {
            island: Me.name
          }),
          onClick: () => {
            Be(Me.id)
          },
          children: fe("skyblockGame:keepersChairAim")
        }))]
      }, Me.favoured ? Pe.aimedCount : 0)
    }

    function BN(ee) {
      let {
        controller: Me,
        lampLight: Pe
      } = ee;
      const Be = (0, kf.i)(gB, Me.getSnapshot()),
        fe = (0, kf.i)(RB, Pe.getSnapshot()),
        [Ee, Ne] = (0, De.useState)("lamp"),
        {
          t: Qe
        } = (0, Kf.A)(),
        Fe = vf();
      if (!Be.enabled) return null;
      const ge = "light" === Ee && fe.enabled;
      return (0, df.jsx)(If.c, {
        show: Be.open,
        close: Me.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, df.jsxs)("section", {
          className: Bf()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", ge && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: Fe,
          onKeyDown: bf,
          children: [(0, df.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, df.jsxs)("div", {
              children: [(0, df.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: Qe("skyblockGame:keepersChairTitle")
              }), (0, df.jsx)("p", {
                children: Qe(ge ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, df.jsx)(Df.n, {
              padIgnore: !0,
              ariaLabel: Qe("skyblockGame:keepersChairClose"),
              onClick: Me.dismiss
            })]
          }), fe.enabled && (0, df.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((ee => (0, df.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === ee === ge,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === ee === ge ? "true" : void 0,
              className: Bf()("SkyblockKeepersChairTab", "light" === ee === ge && "Selected"),
              onClick: () => {
                Ne(ee)
              },
              children: [Qe("lamp" === ee ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === ee && (0, df.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: fe.balance
              })]
            }, ee)))
          }), ge ? (0, df.jsx)(eN, {
            controller: Pe
          }) : (0, df.jsx)(fN, {
            view: Be,
            controller: Me
          })]
        })
      })
    }

    function fN(ee) {
      let {
        view: Me,
        controller: Pe
      } = ee;
      const {
        t: Be
      } = (0, Kf.A)();
      return (0, df.jsxs)(df.Fragment, {
        children: [(0, df.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: Me.islands.map((ee => (0, df.jsx)(PN, {
            island: ee,
            view: Me,
            aim: Pe.aim
          }, ee.id)))
        }), null !== Me.almanac && (0, df.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, df.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: Be("skyblockGame:passageTitle")
          }), (0, df.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, df.jsx)(zE, {
              phase: Me.almanac.phase
            }), Me.almanac.phaseName]
          }), (0, df.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, df.jsx)(zE, {
              phase: Me.almanac.nextPhase
            }), Me.almanac.next]
          })]
        }), (0, df.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, df.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: Be("skyblockGame:keepersChairFavour")
          }), Me.aimed && (0, df.jsx)(Df.S, {
            className: "SkyblockKeepersChairRest",
            disabled: !Me.canAim,
            onClick: () => {
              Pe.aim(null)
            },
            children: Be("skyblockGame:keepersChairRest")
          })]
        }), null !== Me.status && (0, df.jsx)("p", {
          className: Bf()("SkyblockKeepersChairStatus", "refused" === Me.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: Me.status.text
        })]
      })
    }

    function EN(ee) {
      let {
        controller: Me
      } = ee;
      const {
        t: Pe
      } = (0, Kf.A)(), Be = (0, kf.i)(KB, Me.getSnapshot());
      if (!Be.enabled) return null;
      const fe = Be.freshCount > 0 ? Pe("skyblockGame:reachLogOpenNews", {
        count: Be.freshCount
      }) : Pe("skyblockGame:reachLogOpen");
      return (0, df.jsx)(Ef.i, {
        placement: "statBars",
        children: (0, df.jsxs)("button", {
          type: "button",
          className: Bf()("SkyblockReachLogButton", Be.freshCount > 0 && "HasNews", Be.pending && "Pending"),
          "aria-label": fe,
          title: fe,
          onClick: Me.ask,
          children: [Be.news && (0, df.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${Be.newsToken}`), (0, df.jsx)("span", {
            className: Bf()("SkyblockReachLogIcon", Be.news && "Jump"),
            "aria-hidden": "true",
            children: (0, df.jsx)(Ff.d, {
              itemName: iB,
              amount: 0
            })
          }, `icon:${Be.newsToken}`), Be.freshCount > 0 && (0, df.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: Be.freshCount
          })]
        })
      })
    }

    function NN(ee) {
      let {
        gift: Me
      } = ee;
      return (0, df.jsx)("li", {
        className: Bf()("SkyblockRegularsGift", Me.given && "Given"),
        children: Me.text
      })
    }

    function QN(ee) {
      let {
        regular: Me
      } = ee;
      const {
        t: Pe
      } = (0, Kf.A)();
      return (0, df.jsxs)("li", {
        className: Bf()("SkyblockRegularsCard", Me.tagged ? "Tagged" : "Untagged", Me.resting && "Resting"),
        children: [(0, df.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, df.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: Me.fishName,
            children: (0, df.jsx)(Ff.d, {
              itemName: Me.itemName,
              amount: 0
            })
          }), (0, df.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, df.jsx)("h3", {
              children: Me.name
            }), (0, df.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: Me.fishName
            })]
          })]
        }), (0, df.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: Me.line
        }), (0, df.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, df.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: Me.size
          }), Me.tagged && (0, df.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: Me.resting ? Pe("skyblockGame:regularsResting") : Me.meetings
          })]
        }), (0, df.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: Me.chance
        }), (0, df.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: Me.gifts.map((ee => (0, df.jsx)(NN, {
            gift: ee
          }, ee.text)))
        }), Me.history.length > 0 && (0, df.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: Me.history.map(((ee, Me) => (0, df.jsx)("li", {
            children: ee
          }, Me)))
        })]
      })
    }

    function FN(ee) {
      let {
        controller: Me,
        island: Pe
      } = ee;
      const {
        t: Be
      } = (0, Kf.A)(), fe = (0, kf.i)(VB, Me.getSnapshot()), Ee = fe.islands.find((ee => ee.id === Pe));
      if (!fe.enabled || void 0 === Ee) return null;
      const Ne = Be("skyblockGame:regularsOpen");
      return (0, df.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": Ne,
        title: Ne,
        onClick: () => {
          Me.openIsland(Pe)
        },
        children: [(0, df.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: Be("skyblockGame:regularsTitle")
        }), Ee.regulars.map((ee => (0, df.jsx)("span", {
          className: Bf()("SkyblockRegularsStripIcon", ee.tagged && "Tagged"),
          title: ee.name,
          children: (0, df.jsx)(Ff.d, {
            itemName: ee.itemName,
            amount: 0
          })
        }, ee.id)))]
      })
    }

    function gN(ee) {
      var Me;
      let {
        controller: Pe
      } = ee;
      const Be = (0, kf.i)(VB, Pe.getSnapshot()),
        {
          t: fe
        } = (0, Kf.A)(),
        Ee = vf();
      if (!Be.enabled) return null;
      const Ne = null !== (Me = Be.islands.find((ee => ee.id === Be.selected))) && void 0 !== Me ? Me : null;
      return (0, df.jsx)(If.c, {
        show: Be.open,
        close: Pe.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, df.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: Ee,
          onKeyDown: bf,
          children: [(0, df.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, df.jsxs)("div", {
              children: [(0, df.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: fe("skyblockGame:regularsTitle")
              }), (0, df.jsx)("p", {
                children: fe("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, df.jsx)(Df.n, {
              padIgnore: !0,
              onClick: Pe.dismiss
            })]
          }), (0, df.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: Be.islands.map((ee => {
              const Me = ee.id === Be.selected;
              return (0, df.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": Me,
                "data-pad-tab": !0,
                "data-pad-selected": Me ? "true" : void 0,
                className: Bf()("SkyblockReachLogTab", `Island-${ee.id}`, Me && "Selected", ee.charm.given && "GoldPage"),
                onClick: () => {
                  Pe.selectIsland(ee.id)
                },
                children: (0, df.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: ee.name
                })
              }, ee.id)
            }))
          }), (0, df.jsxs)("div", {
            className: Bf()("SkyblockRegularsPage", null !== Ne && `Island-${Ne.id}`),
            role: "tabpanel",
            children: [(0, df.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: fe("skyblockGame:regularsHow")
            }), null !== Ne && (0, df.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: Ne.regulars.map((ee => (0, df.jsx)(QN, {
                regular: ee
              }, ee.id)))
            })]
          }), null !== Ne && (0, df.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, df.jsx)("span", {
              className: Bf()("SkyblockRegularsCharm", Ne.charm.given && "Given"),
              children: Ne.charm.text
            })
          })]
        })
      })
    }
    const UN = [{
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
      KN = Array.from({
        length: 6
      }, ((ee, Me) => ({
        "--x": `${(88*(.618034*Me%1)).toFixed(1)}%`,
        "--y": `${(10+37*Me%70).toFixed(1)}%`,
        "--size": 7 + Me % 3 * 3 + "rem",
        "--drift-x": 3 * (Me % 3 - 1) + "rem",
        "--drift-y": 2 * (Me % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + Me % 4 * 3 + "s",
        "--delay": 2.5 * -Me + "s"
      }))),
      kN = Array.from({
        length: 14
      }, ((ee, Me) => ({
        "--left": `${(3+94*((.618034*Me+.3)%1)).toFixed(1)}%`,
        "--size": 4 + Me % 4 * 2 + "px",
        "--sway": Me % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*Me%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*Me%12).toFixed(2)}s`
      }))),
      iN = (0, De.memo)((function(ee) {
        let {
          island: Me
        } = ee;
        return (0, df.jsxs)("div", {
          className: Bf()("SkyblockReachLogDepths", null !== Me && `Island-${Me}`),
          "aria-hidden": "true",
          children: [UN.map(((ee, Me) => (0, df.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: ee
          }, `shaft${Me}`))), KN.map(((ee, Me) => (0, df.jsx)("span", {
            className: Bf()("SkyblockReachLogMote", Me % 2 === 1 && "Violet"),
            style: ee
          }, `mote${Me}`))), kN.map(((ee, Me) => (0, df.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: ee
          }, `bubble${Me}`)))]
        })
      })),
      dN = 100;

    function mN(ee) {
      let {
        view: Me
      } = ee;
      const {
        t: Pe
      } = (0, Kf.A)();
      if (null === Me || 0 === Me.total) return null;
      const Be = dN * Me.aspect,
        fe = Pe("skyblockGame:hiddenWatersCount", {
          found: Me.found,
          total: Me.total
        });
      return (0, df.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${Pe("skyblockGame:hiddenWatersTitle")}: ${fe}`,
        children: [(0, df.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${Be}`,
          "aria-hidden": "true",
          children: [Me.islands.map(((ee, Me) => (0, df.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (ee.left + ee.width / 2) * dN,
            cy: (ee.top + ee.height / 2) * Be,
            rx: ee.width / 2 * dN,
            ry: ee.height / 2 * Be
          }, Me))), Me.pins.map(((ee, Me) => (0, df.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: ee.left * dN,
            cy: ee.top * Be,
            r: 13
          }, Me)))]
        }), (0, df.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, df.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: Pe("skyblockGame:hiddenWatersTitle")
          }), (0, df.jsx)("span", {
            className: Me.found === Me.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: fe
          })]
        })]
      })
    }

    function ON(ee) {
      let {
        view: Me,
        island: Pe
      } = ee;
      const {
        t: Be
      } = (0, Kf.A)(), fe = null === Me || void 0 === Me ? void 0 : Me.glimpses.get(Pe);
      return void 0 === fe || 0 === fe.length ? null : (0, df.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, df.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: Be("skyblockGame:hiddenWatersGlimpsed")
        }), (0, df.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: fe.map((ee => (0, df.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, df.jsx)(Ff.d, {
              itemName: ee,
              amount: 0
            })
          }, ee)))
        })]
      })
    }
    const RN = ["Bronze", "Silver", "Gold"],
      uN = [{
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
      ZN = uN.slice(0, 2);

    function SN(ee) {
      return ee ? uN : ZN
    }

    function rN(ee) {
      let {
        fish: Me,
        letGoShown: Pe
      } = ee;
      const {
        t: Be
      } = (0, Kf.A)();
      return (0, df.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [RN.map(((ee, Pe) => {
          const fe = Pe < Me.marks;
          return (0, df.jsx)("span", {
            className: Bf()("SkyblockReachLogPip", ee, fe && "Earned", fe && Me.fresh && Pe === Me.marks - 1 && "Newest"),
            title: Be(kB[Pe])
          }, ee)
        })), (0, df.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), SN(Pe).map(((ee, Pe) => (0, df.jsx)("span", {
          className: Bf()("SkyblockReachLogRibbon", ee.className, !0 === Me.ribbons[Pe] && "Earned"),
          title: Be(ee.titleKey)
        }, ee.className)))]
      })
    }

    function IN(ee) {
      let {
        letGoShown: Me,
        haloShown: Pe
      } = ee;
      const {
        t: Be
      } = (0, Kf.A)();
      return (0, df.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, df.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Be("skyblockGame:reachLogMarks"),
          children: [(0, df.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), Be("skyblockGame:reachLogLegendMarks")]
        }), SN(Me).map((ee => (0, df.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Be(ee.titleKey),
          children: [(0, df.jsx)("span", {
            className: Bf()("SkyblockReachLogRibbon", ee.className, "Earned")
          }), Be(ee.legendKey)]
        }, ee.className))), (0, df.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Be("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, df.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), Be("skyblockGame:reachLogLegendGlimmer")]
        }), Pe && (0, df.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Be("skyblockGame:reachLogHaloTitle"),
          children: [(0, df.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), Be("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function DN(ee) {
      let {
        returner: Me
      } = ee;
      return (0, df.jsxs)("div", {
        className: Bf()("SkyblockReachLogReturner", Me.back && "Back"),
        children: [(0, df.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, df.jsx)(Ff.d, {
            itemName: Me.itemName,
            amount: 0
          })
        }), (0, df.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: Me.line
        })]
      })
    }

    function bN(ee) {
      let {
        fish: Me,
        letGoShown: Pe
      } = ee;
      const {
        t: Be
      } = (0, Kf.A)();
      return (0, df.jsxs)("li", {
        className: Bf()("SkyblockReachLogCard", Me.caught ? "Caught" : "Unknown", Me.marks >= 3 && "GoldCard", Me.fresh && "Fresh", Me.visitor && "Visitor"),
        children: [Me.visitor && (0, df.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: Be("skyblockGame:reachLogVisitor")
        }), Me.fresh && Array.from({
          length: 4
        }, ((ee, Me) => (0, df.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, Me))), (0, df.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [Me.halo && (0, df.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: Be("skyblockGame:reachLogHaloTitle")
          }), (0, df.jsx)(Ff.d, {
            itemName: Me.itemName,
            amount: 0
          }), Me.glimmer && (0, df.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: Be("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, df.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: Me.name
        }), (0, df.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: Me.chance
        }), (0, df.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: Me.best
        }), (0, df.jsx)(rN, {
          fish: Me,
          letGoShown: Pe
        })]
      })
    }

    function vN(ee) {
      let {
        page: Me,
        letGoShown: Pe,
        hiddenWaters: Be
      } = ee;
      const {
        t: fe
      } = (0, Kf.A)();
      return Me.awake ? (0, df.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: Me.fish.map((ee => (0, df.jsx)(bN, {
          fish: ee,
          letGoShown: Pe
        }, ee.itemName)))
      }) : (0, df.jsxs)(df.Fragment, {
        children: [(0, df.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: fe("skyblockGame:reachLogAsleep")
        }), (0, df.jsx)(ON, {
          view: Be,
          island: Me.id
        })]
      })
    }

    function nN(ee) {
      var Me, Pe;
      let {
        controller: Be,
        regulars: fe,
        hiddenWaters: Ee
      } = ee;
      const Ne = (0, kf.i)(KB, Be.getSnapshot()),
        Qe = function(ee) {
          return (0, kf.i)(YB, ee.getSnapshot())
        }(Ee),
        Fe = (0, kf.i)(VB, fe.getSnapshot()),
        {
          t: ge
        } = (0, Kf.A)(),
        Ue = vf();
      if (!Ne.enabled) return null;
      const Ke = null !== (Me = Ne.pages.find((ee => ee.id === Ne.selected))) && void 0 !== Me ? Me : null;
      return (0, df.jsx)(If.c, {
        show: Ne.open,
        close: Be.dismiss,
        togglePointerLock: !1,
        className: Bf()("SkyblockSkillsOverlay", Fe.open && "SkyblockReachLogUnderLedger"),
        children: (0, df.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: Ue,
          onKeyDown: bf,
          children: [(0, df.jsx)(iN, {
            island: null !== (Pe = null === Ke || void 0 === Ke ? void 0 : Ke.id) && void 0 !== Pe ? Pe : null
          }), (0, df.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, df.jsxs)("div", {
              children: [(0, df.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: ge("skyblockGame:reachLogTitle")
              }), (0, df.jsx)("p", {
                children: ge("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, df.jsx)(mN, {
              view: Qe
            }), (0, df.jsx)(Df.n, {
              padIgnore: !0,
              onClick: Be.dismiss
            })]
          }), (0, df.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: Ne.pages.map((ee => {
              const Me = ee.id === Ne.selected,
                Pe = ee.fish.some((ee => ee.fresh));
              return (0, df.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": Me,
                "data-pad-tab": !0,
                "data-pad-selected": Me ? "true" : void 0,
                className: Bf()("SkyblockReachLogTab", `Island-${ee.id}`, Me && "Selected", !ee.awake && "Asleep", ee.gold && "GoldPage", Pe && "HasNews"),
                onClick: () => {
                  Be.selectPage(ee.id)
                },
                children: [(0, df.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: ee.name
                }), ee.awake && (0, df.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: ge("skyblockGame:reachLogCaughtCount", {
                    caught: ee.caught,
                    total: ee.total
                  })
                })]
              }, ee.id)
            }))
          }), (0, df.jsxs)("div", {
            className: Bf()("SkyblockReachLogPage", null !== Ke && `Island-${Ke.id}`),
            role: "tabpanel",
            children: [null !== Ke && (0, df.jsx)(vN, {
              page: Ke,
              letGoShown: Ne.letGoShown,
              hiddenWaters: Qe
            }), !0 === (null === Ke || void 0 === Ke ? void 0 : Ke.awake) && null !== Ke.returner && (0, df.jsx)(DN, {
              returner: Ke.returner
            }), !0 === (null === Ke || void 0 === Ke ? void 0 : Ke.awake) && (0, df.jsx)(FN, {
              controller: fe,
              island: Ke.id
            })]
          }), (0, df.jsx)("footer", {
            className: Bf()("SkyblockReachLogFooter", null !== Ke && `Island-${Ke.id}`, !0 === (null === Ke || void 0 === Ke ? void 0 : Ke.gold) && "GoldPage"),
            children: !0 === (null === Ke || void 0 === Ke ? void 0 : Ke.gold) ? (0, df.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: ge("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, df.jsxs)(df.Fragment, {
              children: [(0, df.jsx)(IN, {
                letGoShown: Ne.letGoShown,
                haloShown: !0 === (null === Ke || void 0 === Ke ? void 0 : Ke.fish.some((ee => ee.halo)))
              }), (0, df.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: ge("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var AN = Pe(5987);

    function aN(ee) {
      let {
        conversation: Me,
        completedLabel: Pe
      } = ee;
      return (0, df.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, df.jsxs)("header", {
          children: [(0, df.jsx)("h3", {
            children: Me.questName
          }), Me.completed && (0, df.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: Pe
          })]
        }), Me.lines.map((ee => (0, df.jsx)(AN.b, {
          display: ee.display
        }, ee.key)))]
      })
    }

    function oN(ee) {
      let {
        controller: Me
      } = ee;
      const {
        t: Pe
      } = (0, Kf.A)(), Be = (0, kf.i)(xB, Me.getSnapshot()), fe = vf();
      if (!Be.enabled) return null;
      const Ee = !Be.loading && 0 === Be.conversations.length;
      return (0, df.jsx)(If.c, {
        show: Be.open,
        close: Me.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, df.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: fe,
          onKeyDown: bf,
          children: [(0, df.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, df.jsxs)("div", {
              children: [(0, df.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: Pe("skyblockDialogue:title")
              }), (0, df.jsx)("p", {
                children: Pe("skyblockDialogue:intro")
              })]
            }), (0, df.jsx)(Df.n, {
              padIgnore: !0,
              onClick: Me.dismiss
            })]
          }), (0, df.jsxs)("div", {
            className: Bf()("SkyblockDialogueBody", {
              SingleColumn: null !== Be.questFocus || 0 === Be.characters.length
            }),
            children: [null === Be.questFocus && Be.characters.length > 0 && (0, df.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: Be.characters.map((ee => (0, df.jsx)(Df.h, {
                className: Bf()("SkyblockDialogueCharacter", {
                  Selected: ee.selected
                }),
                onClick: () => {
                  Me.selectCharacter(ee.id)
                },
                children: (0, df.jsx)(gf.e, {
                  text: ee.styling
                })
              }, ee.id)))
            }), (0, df.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== Be.questFocus && (0, df.jsx)(Df.h, {
                className: "SkyblockDialogueBack",
                onClick: Me.showCharacters,
                children: Pe("skyblockDialogue:allCharacters")
              }), Be.loading && (0, df.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: Pe("skyblockDialogue:loading")
              }), Ee && (0, df.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: Pe(null === Be.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), Be.conversations.map((ee => (0, df.jsx)(aN, {
                conversation: ee,
                completedLabel: Be.completedLabel
              }, ee.questId)))]
            })]
          })]
        })
      })
    }

    function wN(ee) {
      let {
        controller: Me
      } = ee;
      const Pe = (0, kf.i)(cB, Me.getSnapshot()),
        {
          t: Be
        } = (0, Kf.A)(),
        fe = vf();
      return Pe.enabled ? (0, df.jsx)(If.c, {
        show: Pe.open,
        close: Me.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, df.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: fe,
          onKeyDown: bf,
          children: [(0, df.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, df.jsxs)("div", {
              children: [(0, df.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: Be("skyblockGame:autographBook")
              }), (0, df.jsx)("p", {
                children: Be("skyblockGame:autographBookIntro")
              })]
            }), (0, df.jsx)(Df.n, {
              padIgnore: !0,
              onClick: Me.dismiss
            })]
          }), (0, df.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, df.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, df.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, df.jsx)("strong", {
                  children: Pe.total
                }), (0, df.jsx)("span", {
                  children: Be("skyblockGame:autographTotal")
                })]
              }), (0, df.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, df.jsx)("strong", {
                  children: Pe.rankTotal
                }), (0, df.jsx)("span", {
                  children: Be("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === Pe.entries.length ? (0, df.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: Be("skyblockGame:autographBookEmpty")
            }) : (0, df.jsx)("ul", {
              className: "SkyblockAutographList",
              children: Pe.entries.map((ee => (0, df.jsxs)("li", {
                className: Bf()("SkyblockAutograph", {
                  Ranked: null !== ee.rank
                }),
                style: null === ee.rank ? void 0 : {
                  color: ee.rank.colour
                },
                children: [null !== ee.rank && (0, df.jsx)(Hf.c, {
                  className: "SkyblockAutographRankIcon",
                  name: ee.rank.icon,
                  kit: (0, Hf.d)(ee.rank.icon)
                }), (0, df.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, df.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: ee.name
                  }), (0, df.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== ee.rank && (0, df.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: ee.rank.label
                    }), (0, df.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: ee.signedOn
                    })]
                  })]
                })]
              }, ee.key)))
            })]
          })]
        })
      }) : null
    }
    const JN = (0, De.memo)((function(ee) {
      let {
        controller: Me
      } = ee;
      return (0, df.jsxs)("div", {
        className: "SkyblockQuestWaypoint",
        ref: Me.display.mountWaypoint,
        children: [(0, df.jsx)("div", {
          className: "SkyblockQuestWaypointMarker"
        }), (0, df.jsx)("div", {
          className: "SkyblockQuestWaypointTextClip",
          children: (0, df.jsxs)("div", {
            className: "SkyblockQuestWaypointText",
            children: [(0, df.jsx)("span", {
              className: "SkyblockQuestWaypointLabel"
            }), (0, df.jsx)("span", {
              className: "SkyblockQuestWaypointDistance"
            }), (0, df.jsx)("span", {
              className: "SkyblockQuestWaypointHint",
              hidden: !0
            })]
          })
        })]
      })
    }));
    var XN = Pe(5913);
    const lN = {
      started: "!",
      quest: "\u2605",
      step: "\u2713",
      skillLevel: "\u25b2",
      landmark: "\u25c6",
      npcNote: "\u2709\ufe0e"
    };

    function GN(ee) {
      return "next" === ee.phase ? "\u2192" : lN[ee.kind]
    }
    const VN = (0, De.memo)((function(ee) {
      let {
        controller: Me,
        display: Pe
      } = ee;
      const Be = (0, kf.i)(zM, Me.getNotificationSnapshot());
      (0, XN.b)(null !== Be, {
        interrupts: !0
      });
      const [fe, Ee] = (0, De.useState)(!1);
      return (0, kf.h)("qteStateUpdated", (ee => {
        Ee(ee.isActive)
      })), (0, df.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (fe ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [Be && (0, df.jsxs)("div", {
          className: `SkyblockQuestNotification ${Be.kind} ${Be.phase}`,
          style: {
            "--quest-notification-duration": `${Be.durationMs}ms`,
            ...Be.accent && {
              "--quest-notification-accent": Be.accent
            }
          },
          children: [(0, df.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (Be.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, df.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: GN(Be)
            }), Be.iconItem && (0, df.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, df.jsx)(Ff.d, {
                itemName: Be.iconItem,
                amount: 0
              })
            })]
          }), (0, df.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, df.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: Be.title
            }), (0, df.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, df.jsx)(yf.b, {
                text: Be.name
              })
            }), Be.description && (0, df.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, df.jsx)(yf.b, {
                text: Be.description
              })
            }), Be.reward && (0, df.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, df.jsx)(yf.b, {
                text: Be.reward
              })
            })]
          })]
        }, Be.token), (null === Be || void 0 === Be ? void 0 : Be.waypointNameKey) && (0, df.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": Be.waypointNameKey,
          "data-notification-token": Be.token,
          ref: Pe.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${Be.token}`)]
      })
    }));

    function yN(ee) {
      const Me = parseInt(ee.replace("#", ""), 16);
      return `${Me>>16&255}, ${Me>>8&255}, ${255&Me}`
    }
    const LN = (0, De.memo)((function(ee) {
      let {
        controller: Me
      } = ee;
      const {
        t: Pe
      } = (0, Kf.A)(), Be = (0, kf.i)(ZP, Me.getSnapshot());
      if (!Be) return null;
      const fe = "arrival" === Be.phase;
      return (0, df.jsxs)("div", {
        className: Bf()("SkyblockPortalTransit", {
          Departure: !fe,
          Arrival: fe
        }),
        style: {
          "--portal-rgb": yN(Be.colour),
          "--portal-duration": `${Be.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, df.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, df.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            Me.finishArrival(Be.token)
          }
        }), (0, df.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, df.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !fe && (0, df.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: Pe("skyblockGame:portalTransitHeading")
          }), (0, df.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: Pe(Be.zoneNameKey)
          })]
        })]
      }, Be.token)
    }));

    function CN() {
      const ee = document.querySelector(".SkyblockHudCoins"),
        Me = null === ee || void 0 === ee ? void 0 : ee.getBoundingClientRect();
      return Me && Me.width > 0 ? {
        x: Me.left + Math.min(Me.width, 24) / 2,
        y: Me.top + Me.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function WN(ee) {
      return {
        x: ee.left + ee.width / 2,
        y: ee.top + ee.height / 2
      }
    }

    function YN() {
      var ee;
      const Me = null === (ee = document.querySelector(".HotBar")) || void 0 === ee ? void 0 : ee.getBoundingClientRect();
      return Me && Me.width > 0 ? WN(Me) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function TN(ee) {
      let {
        items: Me,
        origins: Pe,
        target: Be
      } = ee;
      return (0, df.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: Me.map(((ee, Me) => {
          const fe = Pe[Me];
          return (0, df.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${fe.x}px`,
              top: `${fe.y}px`,
              "--item-dx": Be.x - fe.x + "px",
              "--item-dy": Be.y - fe.y + "px",
              "--item-delay": 2e3 + 160 * Me + "ms",
              "--item-flight": "700ms"
            },
            children: (0, df.jsx)(Ff.d, {
              itemName: ee.dailyRewardItemName,
              amount: 0
            })
          }, ee.dailyRewardItemName)
        }))
      })
    }

    function xN(ee, Me) {
      const Pe = -Math.PI / 2 + 1.25 * (ee / (Me - 1) * 2 - 1),
        Be = 70 + ee % 3 * 22;
      return {
        x: Math.cos(Pe) * Be,
        y: Math.sin(Pe) * Be * .7
      }
    }

    function HN(ee) {
      let {
        origin: Me,
        target: Pe,
        count: Be
      } = ee;
      const fe = [];
      for (let Ee = 0; Ee < Be; Ee++) {
        const ee = xN(Ee, Be);
        fe.push((0, df.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${Me.x}px`,
            top: `${Me.y}px`,
            "--coin-bx": `${ee.x}px`,
            "--coin-by": `${ee.y}px`,
            "--coin-dx": Pe.x - Me.x + "px",
            "--coin-dy": Pe.y - Me.y + "px",
            "--coin-delay": `${vP(Ee,Be)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, df.jsx)(Ff.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, Ee))
      }
      return (0, df.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: fe
      })
    }

    function qN(ee) {
      let {
        day: Me
      } = ee;
      const Pe = be[Me - 1];
      return (0, df.jsxs)(df.Fragment, {
        children: [(0, df.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, df.jsx)(Ff.d, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, Uf.e)(Pe.dailyRewardCoins)]
        }), Pe.dailyRewardItems.map((ee => (0, df.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, df.jsx)(Ff.d, {
            itemName: ee.dailyRewardItemName,
            amount: 0
          }), "\xd7", ee.dailyRewardItemAmount]
        }, ee.dailyRewardItemName)))]
      })
    }

    function zN(ee) {
      let {
        day: Me
      } = ee;
      const Pe = ne(Me);
      return (0, df.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: be.map(((ee, Be) => {
          const fe = Be + 1;
          return (0, df.jsxs)("li", {
            className: Bf()("SkyblockDailyRewardTile", {
              Claimed: fe < Me && fe !== Pe,
              Today: fe === Me,
              Tomorrow: fe === Pe,
              Jackpot: fe === ve
            }),
            children: [(0, df.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: fe
            }), (0, df.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, df.jsx)(Ff.d, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, Uf.e)(ee.dailyRewardCoins)]
            }), ee.dailyRewardItems.map((ee => (0, df.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, df.jsx)(Ff.d, {
                itemName: ee.dailyRewardItemName,
                amount: 0
              }), "\xd7", ee.dailyRewardItemAmount]
            }, ee.dailyRewardItemName)))]
          }, fe)
        }))
      })
    }

    function pN(ee) {
      let {
        view: Me
      } = ee;
      const {
        t: Pe
      } = (0, Kf.A)(), Be = (0, De.useRef)(null), fe = (0, De.useRef)(null), [Ee, Ne] = (0, De.useState)(null);
      (0, De.useLayoutEffect)((() => {
        var ee;
        const Me = null === (ee = Be.current) || void 0 === ee ? void 0 : ee.getBoundingClientRect();
        if (Me) {
          var Pe, Ee;
          const ee = Array.from(null !== (Pe = null === (Ee = fe.current) || void 0 === Ee ? void 0 : Ee.children) && void 0 !== Pe ? Pe : [], (ee => WN(ee.getBoundingClientRect())));
          Ne({
            origin: WN(Me),
            target: CN(),
            itemOrigins: ee,
            itemTarget: YN()
          })
        }
      }), []);
      const Qe = ne(Me.day),
        Fe = function(ee, Me) {
          const [Pe, Be] = (0, De.useState)((() => (0, JM.d)() ? ee : 0));
          return (0, De.useEffect)((() => {
            if ((0, JM.d)()) return;
            const Pe = performance.now();
            let fe = 0;
            const Ee = Ne => {
              const Qe = Math.min(Math.max((Ne - Pe) / Me, 0), 1);
              Be(Math.round(ee * (1 - (1 - Qe) ** 3))), Qe < 1 && (fe = requestAnimationFrame(Ee))
            };
            return fe = requestAnimationFrame(Ee), () => {
              cancelAnimationFrame(fe)
            }
          }), [ee, Me]), Pe
        }(Me.coins, 450);
      return (0, df.jsxs)("div", {
        className: Bf()("SkyblockDailyReward", {
          Jackpot: Me.day === ve
        }),
        style: {
          "--daily-duration": `${Me.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, df.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, df.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, df.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, df.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: Pe("skyblockGame:dailyRewardTitle")
            }), (0, df.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: Pe("skyblockGame:dailyRewardDay", {
                day: String(Me.day)
              })
            })]
          }), (0, df.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: Be,
            children: [(0, df.jsx)(Ff.d, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, df.jsxs)("span", {
              children: ["+", (0, Uf.e)(Fe)]
            })]
          }), Me.items.length > 0 && (0, df.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: fe,
            children: Me.items.map((ee => (0, df.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, df.jsx)(Ff.d, {
                itemName: ee.dailyRewardItemName,
                amount: 0
              }), "\xd7", ee.dailyRewardItemAmount]
            }, ee.dailyRewardItemName)))
          }), (0, df.jsx)(zN, {
            day: Me.day
          }), (0, df.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [Pe("skyblockGame:dailyRewardComeBack"), (0, df.jsx)(qN, {
              day: Qe
            })]
          })]
        }), null !== Ee && (0, df.jsx)(HN, {
          origin: Ee.origin,
          target: Ee.target,
          count: Me.flyingCoins
        }), null !== Ee && Ee.itemOrigins.length === Me.items.length && (0, df.jsx)(TN, {
          items: Me.items,
          origins: Ee.itemOrigins,
          target: Ee.itemTarget
        })]
      })
    }
    const cN = (0, De.memo)((function(ee) {
        let {
          controller: Me
        } = ee;
        const Pe = (0, kf.i)(IP, Me.getSnapshot());
        return (0, XN.b)(null !== Pe, {
          interrupts: !0
        }), Pe ? (0, df.jsx)(pN, {
          view: Pe
        }, Pe.token) : null
      })),
      jN = "Gold Coin";

    function sN(ee) {
      return 650 + 220 * ee
    }

    function hN(ee) {
      return {
        "--letter-delay": `${sN(ee)}ms`,
        "--letter-land": `${sN(ee)+300}ms`
      }
    }

    function tN(ee) {
      let {
        letterCount: Me
      } = ee;
      return (0, df.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, df.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, df.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, df.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: Me
        }, ((ee, Me) => (0, df.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: hN(Me),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, Me)))]
      })
    }

    function eQ(ee) {
      var Me, Pe, Be;
      let {
        letter: fe,
        index: Ee
      } = ee;
      const {
        t: Ne
      } = (0, Kf.A)(), Qe = null !== (Me = null === (Pe = fe.items[0]) || void 0 === Pe ? void 0 : Pe.itemName) && void 0 !== Me ? Me : jN;
      return (0, df.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: hN(Ee),
        children: [(0, df.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, df.jsx)(Ff.d, {
            itemName: Qe,
            amount: 0
          })
        }), (0, df.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: Ne(fe.reasonKey, null !== (Be = fe.reasonParams) && void 0 !== Be ? Be : void 0)
        }), (0, df.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [fe.coins > 0 && (0, df.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, df.jsx)(Ff.d, {
              itemName: jN,
              amount: 0
            }), "+", (0, Uf.e)(fe.coins)]
          }), fe.items.map(((ee, Me) => (0, df.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, df.jsx)(Ff.d, {
              itemName: ee.itemName,
              amount: 0
            }), ee.label, " \xd7", ee.amount]
          }, Me)))]
        })]
      })
    }

    function MQ(ee) {
      let {
        view: Me
      } = ee;
      const {
        t: Pe
      } = (0, Kf.A)();
      return (0, df.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${Me.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${sN(Me.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, df.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, df.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, df.jsx)(tN, {
              letterCount: Me.letters.length
            }), (0, df.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: Pe("skyblockGame:mailboxTitle")
            })]
          }), (0, df.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: Me.letters.map(((ee, Me) => (0, df.jsx)(eQ, {
              letter: ee,
              index: Me
            }, Me)))
          }), Me.more > 0 && (0, df.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: Pe("skyblockGame:mailboxMore", {
              count: String(Me.more)
            })
          })]
        })
      })
    }
    const PQ = (0, De.memo)((function(ee) {
      let {
        controller: Me
      } = ee;
      const Pe = (0, kf.i)(AP, Me.getSnapshot());
      return Pe ? (0, df.jsx)(MQ, {
        view: Pe
      }, Pe.token) : null
    }));

    function BQ(ee) {
      let {
        controller: Me
      } = ee;
      const {
        t: Pe
      } = (0, Kf.A)(), Be = (0, kf.i)(ZB, Me.getSnapshot());
      if (null === Be) return null;
      const fe = Be.fullSet ? "empty" === Be.fuelState ? {
        text: Pe("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: Pe("skyblockGame:magmawardHudFullSet", {
          worn: String(Be.wornCount)
        }),
        tone: "partial"
      };
      return (0, df.jsx)(Ef.i, {
        placement: "statBars",
        children: (0, df.jsxs)("div", {
          className: Bf()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${Be.fuelState}`, {
            "SkyblockMagmawardHud-partial": !Be.fullSet,
            "SkyblockMagmawardHud-armed": Be.fullSet && "empty" !== Be.fuelState
          }),
          children: [null !== Be.flare && (0, df.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${Be.flare}`
          }, `flare:${Be.flareToken}`), (0, df.jsx)("div", {
            className: Bf()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: Be.setLit
            }),
            children: Be.pieces.map(((ee, Me) => (0, df.jsx)("div", {
              className: Bf()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: ee.worn,
                SkyblockMagmawardPieceJustWorn: ee.justWorn
              }),
              children: (0, df.jsx)(Ff.d, {
                itemName: ee.itemName,
                amount: 0
              })
            }, `${Me}:${ee.wornToken}`)))
          }, `pieces:${Be.setLitToken}`), (0, df.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, df.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, df.jsxs)("div", {
              className: Bf()("SkyblockMagmawardFuelCounter", Be.pulse && `SkyblockMagmawardFuelCounter-${Be.pulse}`),
              children: [(0, df.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, df.jsx)(Ff.d, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, df.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: Be.fuel
              })]
            }, `counter:${Be.pulseToken}`), "burn" === Be.pulse && (0, df.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${Be.pulseToken}`)]
          }), fe && (0, df.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${fe.tone} SmallTextBold`,
            children: fe.text
          })]
        })
      })
    }

    function fQ(ee) {
      let {
        controller: Me
      } = ee;
      const {
        t: Pe,
        selectedLanguage: Be
      } = (0, Kf.A)(), fe = (0, kf.i)(rB, Me.getSnapshot());
      return null === fe ? null : (0, df.jsx)(Ef.i, {
        placement: "statBars",
        children: (0, df.jsxs)("div", {
          className: Bf()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: fe.inRange
          }),
          style: {
            "--glowtide-colour": fe.colour
          },
          "aria-label": Pe("skyblockGame:glowtideChipLabel"),
          children: [(0, df.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), fe.inRange ? (0, df.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: Pe("skyblockGame:glowtideChipInRange")
          }, `call:${fe.inRangeToken}`) : (0, df.jsxs)(df.Fragment, {
            children: [(0, df.jsx)("div", {
              ref: Me.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, df.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: Pe("skyblockGame:waypointDistance", {
                distance: Se(fe.distance, Be.code)
              })
            })]
          })]
        })
      })
    }

    function EQ(ee) {
      let {
        controller: Me
      } = ee;
      const {
        t: Pe
      } = (0, Kf.A)(), Be = (0, kf.i)(DB, Me.getSnapshot());
      return null === Be ? null : (0, df.jsx)(Ef.i, {
        placement: "statBars",
        children: (0, df.jsxs)("div", {
          className: Bf()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: Be.full
          }),
          "aria-label": Pe("skyblockGame:glowMeterLabel", {
            fill: String(Be.fill),
            TK: String(Be.TK)
          }),
          children: [Be.burst && (0, df.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${Be.burstToken}`), (0, df.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, df.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${Be.ratio})`
              }
            }), Be.gained && (0, df.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${Be.gainToken}`), Be.full && Array.from({
              length: 5
            }, ((ee, Me) => (0, df.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, Me)))]
          }), Be.full && Be.rares.map((ee => (0, df.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, df.jsx)(Ff.d, {
              itemName: ee,
              amount: 0
            })
          }, ee))), Be.ready && (0, df.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, df.jsx)("span", {
              children: Pe("skyblockGame:glowMeterReady")
            })
          }, `ready:${Be.fullToken}`)]
        })
      })
    }

    function NQ(ee) {
      let {
        controller: Me
      } = ee;
      const {
        t: Pe
      } = (0, Kf.A)(), Be = (0, kf.i)(vB, Me.getSnapshot());
      if (null === Be) return null;
      const fe = "waiting" === Be.phase,
        Ee = {
          animationDuration: `${Be.waitMs}ms`,
          animationDelay: -Be.elapsedMs + "ms"
        },
        Ne = fe ? void 0 : {
          animationDuration: `${Be.waitMs}ms`
        };
      return (0, df.jsxs)("div", {
        className: fe ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [fe && (0, df.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((ee, Me) => (0, df.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, Me))), (0, df.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: Ee
          }), (0, df.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, df.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, df.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: Ee
            })]
          }), (0, df.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, df.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: Ne,
          children: Pe(Be.line)
        }, Be.lineIndex)]
      }, Be.token)
    }

    function QQ(ee) {
      let {
        chart: Me,
        showHere: Pe,
        className: Be
      } = ee;
      return (0, df.jsx)("div", {
        className: Bf()("SkyblockTideChartGrid", Be, null !== Me.pictureName && "Complete"),
        "aria-hidden": "true",
        children: Me.cells.map(((ee, Be) => {
          const fe = 0 !== (Me.pulseCells & 1 << Be),
            Ee = Me.castCell === Be;
          return (0, df.jsx)("span", {
            className: Bf()("SkyblockTideChartCell", `Cell-${ee}`, fe && "Pulse", Ee && "Cast", Pe && Me.hereCell === Be && "Here")
          }, `${Be}:${fe?`p${Me.pulseToken}`:""}:${Ee?`c${Me.castToken}`:""}`)
        }))
      })
    }

    function FQ(ee) {
      let {
        controller: Me
      } = ee;
      const Pe = (0, kf.i)(AB, Me.getSnapshot()),
        {
          t: Be
        } = (0, Kf.A)(),
        fe = Pe.chip;
      if (!Pe.enabled || null === fe) return null;
      const Ee = Be("skyblockGame:tideChartsChipLabel", {
        island: fe.islandName,
        lit: String(fe.lit),
        ink: String(fe.ink)
      });
      return (0, df.jsx)(Ef.i, {
        placement: "statBars",
        children: (0, df.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: Bf()("SkyblockTideChartsChip", Pe.open && "Open", null !== fe.pictureName && "Complete"),
          "aria-label": Ee,
          title: Ee,
          onMouseDown: ee => {
            ee.preventDefault()
          },
          onClick: Me.toggle,
          children: [(0, df.jsx)(QQ, {
            chart: fe,
            showHere: !1,
            className: "Mini"
          }), (0, df.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [fe.lit, "/", fe.ink]
          })]
        })
      })
    }

    function gQ(ee) {
      let {
        controller: Me
      } = ee;
      const Pe = (0, kf.i)(AB, Me.getSnapshot()),
        {
          t: Be
        } = (0, Kf.A)(),
        fe = vf(),
        Ee = Pe.card;
      return Pe.enabled && null !== Ee ? (0, df.jsx)(If.c, {
        show: Pe.open,
        close: Me.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, df.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: fe,
          onKeyDown: bf,
          children: [(0, df.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, df.jsxs)("div", {
              children: [(0, df.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: Be("skyblockGame:tideChartsTitle")
              }), (0, df.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: Be("skyblockGame:tideChartsIntro")
              })]
            }), (0, df.jsx)(Df.n, {
              padIgnore: !0,
              ariaLabel: Be("skyblockGame:tideChartsClose"),
              onClick: Me.dismiss
            })]
          }), Pe.tabs.length > 1 && (0, df.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": Be("skyblockGame:tideChartsIslands"),
            children: Pe.tabs.map((ee => (0, df.jsx)("button", {
              type: "button",
              className: Bf()("SkyblockTideChartsTab", ee.selected && "Selected"),
              "aria-pressed": ee.selected,
              onClick: () => {
                Me.ki(ee.island)
              },
              children: ee.name
            }, ee.island)))
          }), (0, df.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, df.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": Ee.gridLabel,
              children: (0, df.jsx)(QQ, {
                chart: Ee,
                showHere: !0,
                className: "Large"
              })
            }), (0, df.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, df.jsx)("h3", {
                children: Ee.islandName
              }), (0, df.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: Ee.litText
              }), null === Ee.pictureName ? (0, df.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: Be("skyblockGame:tideChartsPictureHidden")
              }) : (0, df.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: Be("skyblockGame:tideChartsPictureRevealed", {
                  picture: Ee.pictureName
                })
              }, Ee.pictureName), (0, df.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, df.jsxs)("li", {
                  children: [(0, df.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), Be("skyblockGame:tideChartsLegendLit")]
                }), (0, df.jsxs)("li", {
                  children: [(0, df.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), Be("skyblockGame:tideChartsLegendClear")]
                }), null !== Ee.hereCell && (0, df.jsxs)("li", {
                  children: [(0, df.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), Be("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, df.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, df.jsx)("span", {
                  children: Pe.turnsText
                }), (0, df.jsx)("span", {
                  children: Pe.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function UQ(ee) {
      var Me;
      let {
        controller: Pe
      } = ee;
      const {
        selectedLanguage: Be
      } = (0, Kf.A)(), fe = Be.code;
      (0, De.useEffect)((() => {
        Pe.setTranslator(((ee, Me) => (0, Kf.v)(fe, ee, Me)), fe, ((ee, Me) => (0, Kf.q)(fe, ee, Me)))
      }), [Pe, fe]);
      const Ee = (0, kf.i)(ge, Pe.map.getSnapshot()),
        {
          openInGameMenuName: Ne
        } = (0, ff.o)(["openInGameMenuName"]);
      return (0, df.jsxs)(df.Fragment, {
        children: [(0, df.jsx)(VN, {
          controller: Pe.quests,
          display: Pe.navigation.display
        }), Ee.enabled && !Ne && (0, df.jsx)(lf, {
          controller: Pe.navigation
        }), (0, df.jsx)(mf, {
          controller: Pe,
          minimap: Ee.enabled && (null === (Me = Ee.presentation) || void 0 === Me ? void 0 : Me.minimap) && (0, df.jsx)(Xf, {
            view: Ee.presentation.minimap,
            navigation: Pe.navigation,
            controller: Pe.map
          }),
          children: (0, df.jsx)(xf, {
            controller: Pe.quests,
            surface: "hud"
          })
        }), (0, df.jsx)(JN, {
          controller: Pe.navigation
        }), (0, df.jsx)(LN, {
          controller: Pe.portalTransit
        }), (0, df.jsx)(cN, {
          controller: Pe.dailyReward
        }), (0, df.jsx)(PQ, {
          controller: Pe.mailbox
        }), (0, df.jsx)(BQ, {
          controller: Pe.magmaward
        }), (0, df.jsx)(fQ, {
          controller: Pe.glowtide
        }), (0, df.jsx)(pE, {
          controller: Pe.passage
        }), (0, df.jsx)(FQ, {
          controller: Pe.tideCharts
        }), (0, df.jsx)(EQ, {
          controller: Pe.glowMeter
        }), (0, df.jsx)(EN, {
          controller: Pe.reachLog
        }), (0, df.jsx)(NQ, {
          controller: Pe.hushWait
        }), (0, df.jsx)(MN, {
          controller: Pe.lampLight
        }), (0, df.jsx)(Gf, {
          controller: Pe.skills,
          surface: "hud"
        })]
      })
    }

    function KQ(ee) {
      let {
        controller: Me
      } = ee;
      return (0, df.jsxs)(df.Fragment, {
        children: [(0, df.jsx)(Jf, {
          controller: Me.map,
          navigation: Me.navigation
        }), (0, df.jsx)(Gf, {
          controller: Me.skills,
          surface: "menu"
        }), (0, df.jsx)(xf, {
          controller: Me.quests,
          surface: "menu"
        }), (0, df.jsx)(bE, {
          controller: Me.dungeons
        }), (0, df.jsx)(AE, {
          controller: Me.collections
        }), (0, df.jsx)(wE, {
          controller: Me.questGraph
        }), (0, df.jsx)(VE, {
          controller: Me.forge
        }), (0, df.jsx)(qE, {
          controller: Me.smuggler
        }), (0, df.jsx)(BN, {
          controller: Me.keepersChair,
          lampLight: Me.lampLight
        }), (0, df.jsx)(nN, {
          controller: Me.reachLog,
          regulars: Me.regulars,
          hiddenWaters: Me.hiddenWaters
        }), (0, df.jsx)(gN, {
          controller: Me.regulars
        }), (0, df.jsx)(jE, {
          controller: Me.passage
        }), (0, df.jsx)(gQ, {
          controller: Me.tideCharts
        }), (0, df.jsx)(oN, {
          controller: Me.dialogue
        }), (0, df.jsx)(wN, {
          controller: Me.autographs
        })]
      })
    }
    var kQ = Pe(38855);
    const iQ = VP + xP;

    function dQ(ee, Me) {
      const Pe = [{
        sound: "rpgKnifeSlice1",
        beat: VP,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: VP,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: VP,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: VP,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: VP,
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
        ki: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: iQ + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        ki: !0,
        beat: iQ + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: iQ + 60,
        lead: 180,
        volume: .5 + .06 * ee,
        rate: .82 + .07 * ee
      }];
      return ee >= 4 && Pe.push({
        sound: "exp_levelup",
        beat: iQ + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), Me && Pe.push({
        sound: "trumpetFlare",
        beat: iQ + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), Pe.push({
        sound: "harp_pling",
        beat: yP,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), Pe
    }
    class mQ {
      constructor(ee) {
        this.deps = ee, this.pending = new Map, this.localHook = null
      }
      hookWaiting(ee, Me) {
        this.pending.delete(ee);
        const Pe = this.deps.now();
        if (null === Me) {
          var Be;
          if ((null === (Be = this.localHook) || void 0 === Be ? void 0 : Be.hookId) === ee) {
            const ee = Pe >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(ee)
          }
          return
        }
        const fe = Pe + Me;
        this.settle(ee, fe) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(ee, {
          untilMs: Pe + 1e3,
          biteAtMs: fe
        }))
      }
      getLocalHook() {
        var ee, Me;
        return null !== (ee = null === (Me = this.localHook) || void 0 === Me ? void 0 : Me.hookId) && void 0 !== ee ? ee : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const ee = this.deps.now();
        for (const [Me, {
            untilMs: Pe,
            biteAtMs: Be
          }] of this.pending)(this.settle(Me, Be) || ee > Pe) && this.pending.delete(Me)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(ee, Me) {
        const Pe = this.deps.getLineOwner(ee);
        if (null === Pe) return !1;
        if (!this.deps.isLocalPlayer(Pe)) return !0;
        if (this.localHook = {
            hookId: ee,
            biteAtMs: Me
          }, !this.deps.isHushWaiting()) {
          const [Me, Pe] = this.deps.getHookPosition(ee);
          this.deps.onCastLanded(Me, Pe)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var OQ = Pe(3133);
    const RQ = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      uQ = {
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
    class ZQ {
      constructor(ee) {
        this.deps = ee, this.tell = null
      }
      receiveTell(ee) {
        let {
          biteTellTier: Me
        } = ee;
        this.tell = {
          tier: Me,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(ee) {
        const Me = this.tell;
        if (this.tell = null, !ee) return;
        const Pe = null !== Me && this.deps.now() - Me.atMs <= 3e3 ? Me.tier : 0;
        this.deps.vibrate(RQ[Pe])
      }
      burstAtHook() {
        const ee = this.tell,
          Me = this.deps.getLocalHookPosition();
        null === ee || ee.burst || null === Me || (ee.burst = !0, this.deps.playParticles(function(ee, Me) {
          let [Pe, Be, fe] = Me;
          const {
            count: Ee,
            rise: Ne,
            colour: Qe
          } = uQ[ee], [Fe, ge, Ue] = Qe;
          return {
            texture: "glint",
            pos1: [Pe - .3, Be, fe - .3],
            pos2: [Pe + .3, Be + .2, fe + .3],
            dir1: [-.6, Ne, -.6],
            dir2: [.6, 1.4 * Ne, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: Ee,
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
              minColor: [Fe, ge, Ue, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [Fe, ge, Ue, 0],
              maxColor: [Fe, ge, Ue, 0]
            }],
            blendMode: OQ.g.Add,
            hideDist: 48
          }
        }(ee.tier, Me)))
      }
    }
    var SQ = Pe(1415),
      rQ = Pe(2273),
      IQ = Pe(36),
      DQ = Pe(41259),
      bQ = Pe(219);
    const vQ = bQ.e.UR * bQ.e.playerEyeToHeightRatio;
    class nQ {
      constructor(ee) {
        this.host = ee, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      ZK(ee) {
        this.lava = ee, this.nextUpdateAt = 0
      }
      IK() {
        var ee;
        const Me = this.host.now();
        if (Me < this.nextUpdateAt) return;
        this.nextUpdateAt = Me + 250;
        const Pe = this.host.playerPosition(),
          Be = Pe && this.findNearest([Pe[0], Pe[1] + vQ, Pe[2]]);
        if (!Be || Be.distance >= 40) return void this.stop();
        const fe = .5 * Math.min(1, (40 - Be.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(fe) : this.loop = this.host.play("lavaFlow", fe, Be.position, 40 + vQ, 9, !0), null === (ee = this.loop) || void 0 === ee || ee.setPosition(Be.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var ee;
        null === (ee = this.loop) || void 0 === ee || ee.stop(), this.loop = null
      }
      findNearest(ee) {
        let Me = -1,
          Pe = 1 / 0;
        for (let Be = 0; Be < this.lava.length; Be += 3) {
          const fe = this.lava[Be] - ee[0],
            Ee = this.lava[Be + 1] - ee[1],
            Ne = this.lava[Be + 2] - ee[2],
            Qe = fe * fe + Ee * Ee + Ne * Ne;
          Qe < Pe && (Pe = Qe, Me = Be)
        }
        return Me < 0 ? null : {
          position: [this.lava[Me], this.lava[Me + 1], this.lava[Me + 2]],
          distance: Math.sqrt(Pe)
        }
      }
    }
    var AQ = Pe(2256),
      aQ = Pe(41266);
    const oQ = {
      "Grey Portal": "Gray"
    };
    for (const yQ of Ke.Gc) oQ[`${yQ} Portal`] = yQ;
    const wQ = Object.keys(oQ),
      JQ = Object.fromEntries(wQ.map((ee => [ee, (0, Ke.S)(Ke.D[`${(0,Ke.De)(oQ[ee])}Team`])])));
    Object.fromEntries(wQ.map((ee => [ee, Ke.D[`${(0,Ke.De)(oQ[ee])}UiText`]])));
    class XQ {
      constructor(ee, Me) {
        this.presentation = ee, this.portal = Me, this.unlocked = void 0
      }
      ZK(ee) {
        const Me = !1 === this.unlocked && ee;
        this.unlocked = ee, this.IK();
        const {
          min: Pe,
          max: Be,
          unlockedBlock: fe
        } = this.portal;
        if (Me && this.presentation.hasChunk(...Pe)) {
          const [ee, Me, Ee] = JQ[fe];
          this.presentation.playParticles({
            pos1: [...Pe],
            pos2: Be.map((ee => ee + 1)),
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
              minColor: [ee, Me, Ee, 1],
              maxColor: [Math.min(255, ee + 55), Math.min(255, Me + 55), Math.min(255, Ee + 90), 1]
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
      IK() {
        var ee;
        const Me = this.unlocked ? this.portal.unlockedBlock : null !== (ee = this.portal.lockedBlock) && void 0 !== ee ? ee : "Light Gray Portal",
          {
            min: Pe,
            max: Be
          } = this.portal;
        for (let fe = Pe[0]; fe <= Be[0]; fe++)
          for (let ee = Pe[1]; ee <= Be[1]; ee++)
            for (let Ee = Pe[2]; Ee <= Be[2]; Ee++) this.presentation.hasChunk(fe, ee, Ee) && this.presentation.bI(fe, ee, Ee) !== Me && this.presentation.HO(fe, ee, Ee, Me)
      }
    }
    var lQ = Pe(41143);
    Pe(41120);
    const GQ = {
        farming_1: {
          raises: ee => "NPC" === ee.type && "chef" === ee.variation,
          rise: .4
        },
        fishing_1: {
          raises: ee => "Draugr Warper" === ee.type,
          rise: .4
        }
      },
      VQ = (ee, Me, Pe, fe) => {
        let {
          localPlayerId: Ee
        } = fe;
        const Ne = new Mf({
          translate: (ee, Me) => (0, Kf.v)(SQ.e.get().getCurrentLanguageCode(), ee, Me),
          translateWithIcons: (ee, Me) => (0, Kf.q)(SQ.e.get().getCurrentLanguageCode(), ee, Me),
          setMenuOpen: ee => {
            ee ? (0, He.I)() : (0, He.n)()
          },
          dismissMenu: He.r,
          publishSkills: ee => {
            qe.i.cU(YM, ee, !0)
          },
          publishQuests: ee => {
            qe.i.cU(qM, ee, !0)
          },
          publishQuestNotification: ee => {
            qe.i.cU(zM, ee, !0)
          },
          publishDungeons: ee => {
            qe.i.cU(jM, ee, !0)
          },
          publishCollections: ee => {
            qe.i.cU(RP, ee, !0)
          },
          publishMap: ee => {
            qe.i.cU(ge, ee, !0)
          },
          publishHud: ee => {
            qe.i.cU(hB, ee, !0)
          },
          publishPortalTransit: ee => {
            qe.i.cU(ZP, ee, !0)
          },
          isLoadingScreenUp: () => ff.d.get("loadingOverlayVisible"),
          publishDailyReward: ee => {
            qe.i.cU(IP, ee, !0)
          },
          publishMailbox: ee => {
            qe.i.cU(AP, ee, !0)
          },
          publishQuestGraph: ee => {
            qe.i.cU(oP, ee, !0)
          },
          publishForge: ee => {
            qe.i.cU(sP, ee, !0)
          },
          publishSmuggler: ee => {
            qe.i.cU(eB, ee, !0)
          },
          publishKeepersChair: ee => {
            qe.i.cU(gB, ee, !0)
          },
          publishReachLog: ee => {
            qe.i.cU(KB, ee, !0)
          },
          publishLampLight: ee => {
            qe.i.cU(RB, ee, !0)
          },
          publishMagmaward: ee => {
            qe.i.cU(ZB, ee, !0)
          },
          publishGlowtide: ee => {
            qe.i.cU(rB, ee, !0)
          },
          publishGlowMeter: ee => {
            qe.i.cU(DB, ee, !0)
          },
          publishHushWait: ee => {
            qe.i.cU(vB, ee, !0)
          },
          publishPassage: ee => {
            qe.i.cU(BB, ee, !0)
          },
          publishTideCharts: ee => {
            qe.i.cU(AB, ee, !0)
          },
          publishRegulars: ee => {
            qe.i.cU(VB, ee, !0)
          },
          publishHiddenWaters: ee => {
            qe.i.cU(YB, ee, !0)
          },
          publishDialogue: ee => {
            qe.i.cU(xB, ee, !0)
          },
          publishAutographs: ee => {
            qe.i.cU(cB, ee, !0)
          },
          onDailyRewardStarted: ee => {
            we.playSound(Ee, ee.day === ve ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (ee, Me) => {
            we.playSound(Ee, "exp_collect", .35, 1 + .6 * ee / (Me - 1)), qe.i.cU(DP, ee === Me - 1)
          },
          onDailyRewardItemLanded: ee => {
            we.playSound(Ee, "pickUp", .6, 1 + .15 * ee)
          },
          onMailboxStarted: () => {
            we.playSound(Ee, "rpgMetalClick", .6, 1), we.playSound(Ee, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            we.sendCommand("skyblockDailyRewardDone")
          },
          journeyStorage: IQ.l,
          requestTracking: ee => {
            we.sendCommand(`quests track ${ee}`)
          },
          requestDungeonEnter: (ee, Me) => {
            we.sendCommand(`dungeonEnter ${ee} ${Me}`)
          },
          requestQuestJump: ee => {
            we.sendCommand(`${Je} jump ${ee}`)
          },
          requestQuestArrive: (ee, Me) => {
            const Pe = `${Je} arrive ${ee}`;
            we.sendCommand(Me ? `${Pe} complete` : Pe)
          },
          requestForge: ee => {
            let {
              blade: Me,
              guard: Pe,
              handle: Be
            } = ee;
            we.sendCommand(`forge ${Me} ${Pe} ${Be}`)
          },
          requestDialogue: () => {
            we.sendCommand("quests dialogue")
          },
          requestSmuggle: (ee, Me) => {
            we.sendCommand(`smuggle ${ee} ${Me}`)
          },
          requestKeepersChairAim: ee => {
            we.sendCommand(`keeperschair-aim ${ee}`)
          },
          requestReachLogOpen: () => {
            we.sendCommand("reachlog-open")
          },
          requestLampLight: ee => {
            we.sendCommand(`${ee}`)
          },
          requestTravel: ee => {
            we.sendCommand(`map travel ${ee.kind} ${ee.id} ${ee.requestId}`)
          }
        });
        let Qe, Fe, Ue, ke, ie, ue, Ze, Se, re, be, ne, ae, oe, we, Xe = null;
        const ye = GQ[null !== Pe && void 0 !== Pe ? Pe : ""],
          We = (ee, Me) => {
            null !== ye && void 0 !== ye && ye.raises(Me) && we.setNametagOffset(ee, ye.rise)
          },
          Ye = new ZQ({
            getLocalHookPosition: () => {
              const ee = pe.getLocalHook();
              return null !== ee && we.checkValid(ee) ? we.pI(ee) : null
            },
            playParticles: ee => {
              we.playParticleEffect(ee)
            },
            vibrate: ee => {
              ze.f.play("fishBite", ee)
            },
            now: () => performance.now()
          }),
          pe = new mQ({
            getLineOwner: ee => we.checkValid(ee) ? we.getLineOwner(ee) : null,
            isLocalPlayer: ee => we.isLocalPlayer(ee),
            getHookPosition: ee => {
              const [Me, , Pe] = we.pI(ee);
              return [Me, Pe]
            },
            isHushWaiting: () => {
              var ee;
              return "waiting" === (null === (ee = Ne.hushWait.getSnapshot()) || void 0 === ee ? void 0 : ee.phase)
            },
            onCastLanded: (ee, Me) => {
              Ne.tideCharts.castLanded(ee, Me)
            },
            onLocalHookSettled: () => {
              Ye.onLocalHookSettled()
            },
            onLocalWaitEnded: ee => {
              Ye.onLocalWaitEnded(ee)
            },
            now: () => performance.now()
          }),
          ce = new nQ({
            now: () => performance.now(),
            playerPosition: () => we.checkValid(Ee) ? we.pI(Ee) : null,
            play: (ee, Me, Pe, Be, fe, Ne) => we.playSound(Ee, ee, Me, 1, {
              bE: Pe,
              maxHearDist: Be,
              refDistance: fe
            }, Ne)
          }),
          je = new Map;
        let se;
        return {
          onCreate: ee => {
            if (we = ee, Xe = new aQ.SkyblockEntityFacing(ee, ye ? We : null), Ne.portalTransit.resumeArrival(null !== Pe && void 0 !== Pe ? Pe : null), (null !== Pe && void 0 !== Pe ? Pe : Be) === Be) {
              let ee = -1 / 0;
              se = qe.i.subscribe("toggleMenu", (Me => {
                const Pe = performance.now();
                "inventory|Workbench" !== Me || "cross_to_hub" !== Ne.quests.getTrackedQuestId() || Pe - ee < 1e4 || (ee = Pe, we.sendCommand("skyblockWorkbenchOpened"))
              }))
            }
            for (const [Be, fe] of Object.entries(null !== (Me = le[null !== Pe && void 0 !== Pe ? Pe : ""]) && void 0 !== Me ? Me : {})) {
              var Me;
              je.set(Be, new XQ({
                hasChunk: (Me, Pe, Be) => ee.isBlockInLoadedChunk(Me, Pe, Be),
                bI: (Me, Pe, Be) => ee.blockIdToBlockName(ee.getBlockId(Me, Pe, Be)),
                HO: (Me, Pe, Be, fe) => {
                  ee.HO(Me, Pe, Be, fe)
                },
                playParticles: Me => {
                  ee.playParticleEffect(Me)
                }
              }, fe))
            }
            oe = (0, AQ.h)((ee => (0, bM.f)(ee) ? (0, bM.d)(ee) : null)), Ne.resolveItemName = (Me, Pe) => {
              const Be = ee.getItemStat(Ee, Me, "displayName");
              return Be && "object" === typeof Be && "translationKey" in Be ? Pe(Be.translationKey, (0, Kf.m)(Be.params, rQ.c.shown)) : "string" === typeof Be ? Pe(Be) : Me
            }, Ne.quests.notifications.onShown = ee => {
              "quest" === ee ? we.playSound(Ee, "magicAccent1", 1, 1) : "skillLevel" === ee ? we.playSound(Ee, "magicAccent1", 1, .6) : "landmark" === ee ? we.playSound(Ee, "trumpetFlare", 1, .6) : "npcNote" === ee ? we.playSound(Ee, "magicAccent2", .8, 1.1) : "started" === ee ? we.playSound(Ee, (0, kQ.f)("bigDrumSwish"), 1, 1) : we.playSound(Ee, (0, kQ.f)("rpgHandleSmallLeather"), 1, 1)
            }, Ne.forge.onPartSelected = () => {
              we.playSound(Ee, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, Ne.forge.onOpened = () => {
              ! function(ee) {
                ee.preloadSounds(dQ(4, !0).map((ee => ee.sound)))
              }(ee)
            }, Ne.forge.onForgeStarted = (Me, Pe, Be) => function(ee, Me, Pe, Be, fe) {
              const Ee = [],
                Ne = [],
                Qe = Pe => {
                  const Be = ee.playSound(Me, Pe.ki ? (0, kQ.f)(Pe.sound) : Pe.sound, Pe.volume, Pe.rate);
                  Be && (Ne.push(Be), void 0 !== Pe.cutAfter && Ee.push(setTimeout((() => {
                    Be.fade(Be.getVolume(), 0, 300)
                  }), Pe.cutAfter)))
                };
              for (const Fe of dQ(Pe, Be)) fe ? Ee.push(setTimeout((() => {
                Qe(Fe)
              }), Math.max(0, Fe.beat - Fe.lead / Fe.rate))) : Fe.beat !== VP && "magicAccent2" !== Fe.sound && "trumpetFlare" !== Fe.sound || Qe(Fe);
              return () => {
                for (const ee of Ee) clearTimeout(ee);
                for (const ee of Ne) ee.fade(ee.getVolume(), 0, 120)
              }
            }(ee, Ee, Me, Pe, Be), Ne.smuggler.onBought = () => {
              (0, DQ.d)(we, Ee)
            }, Ne.compass.register(new de(Ne.map, !0)), Ne.compass.register(new de(Ne.map, !1)), Ne.compass.register(new Oe(Ne.map)), Ne.compass.register(new Re((() => Ne.quests.getSnapshot().compassTarget)));
            for (const Pe of ["enemy", "npc"]) Ne.compass.register(new me(Ne.map, Pe, (Me => ee.checkValid(Me) ? ee.pI(Me) : void 0), (Me => ee.isAlive(Me))))
          },
          onAfterRender: (ee, Me) => {
            const Pe = we.checkValid(Ee) ? we.pI(Ee) : null;
            Ne.navigation.afterRender(Pe, performance.now(), Me), Ne.glowtide.afterRender(Pe, Me.cameraHeading), Ne.tideCharts.afterRender(Pe), pe.afterRender()
          },
          onClose: () => {
            var ee, Me, Pe, Be, fe, Ee, ge, Ke, de, me, Oe, Re, ue, Ie, De;
            se && qe.i.unsubscribe(se), null === (ee = oe) || void 0 === ee || ee(), ce.dispose(), null === (Me = Xe) || void 0 === Me || Me.dispose(), pe.dispose(), Ne.dispose(), null === (Pe = Qe) || void 0 === Pe || Pe(), null === (Be = Fe) || void 0 === Be || Be(), null === (fe = Ue) || void 0 === fe || fe(), null === (Ee = ke) || void 0 === Ee || Ee(), null === (ge = ie) || void 0 === ge || ge(), null === (Ke = Ze) || void 0 === Ke || Ke(), null === (de = undefined) || void 0 === de || de(), null === (me = Se) || void 0 === me || me(), null === (Oe = re) || void 0 === Oe || Oe(), null === (Re = be) || void 0 === Re || Re(), null === (ue = ne) || void 0 === ue || ue(), null === (Ie = undefined) || void 0 === Ie || Ie(), null === (De = ae) || void 0 === De || De()
          },
          onPlayerChangeBlock: (ee, Me, Be, fe, Qe, Fe) => {
            if (ee === Ee && "Air" === Fe) {
              const ee = we.getClientOption(Ee, "creative");
              Ne.skills.predictBlock([Me, Be, fe], Qe, ee);
              const Fe = function(ee, Me) {
                  if ("hub" === Me || "farming_1" === Me || "mining_1" === Me) return !Le.has(ee) || "hub" !== Me && "mining_1" !== Me ? Object.hasOwn(Ve, ee) ? Ve[ee] : void 0 : Ge
                }(Qe, Pe),
                ge = ("hub" === Pe || "mining_1" === Pe) && (Ke.qd.some((ee => ee === Qe)) || Object.hasOwn(Ce, Qe) || "mining_1" === Pe && "Block of Coal" === Qe);
              ee || void 0 === Fe && !ge || we.HO(Me, Be, fe, null !== Fe && void 0 !== Fe ? Fe : Ge)
            }
          },
          onPlayerAttackEntity: (ee, Me) => {
            if (ee !== Ee || "Player" !== we.getEntityType(Me)) return;
            const [Pe, Be, fe] = we.pI(Me);
            we.burstParticlePreset("critical", [Pe, Be + 1, fe], 10)
          },
          onChangeBlockFail: ee => {
            for (const {
                JP: Me
              }
              of ee) Ne.skills.rejectBlock(Me)
          },
          onReceivedMessageFromServer: (ee, Me) => {
            if ("skyblockGatedPortal" === ee) {
              var Pe;
              const [ee, Be] = Me;
              return void(null === (Pe = je.get(ee)) || void 0 === Pe || Pe.ZK(Be))
            }
            if ("skyblockDailyReward" === ee) return void Ne.dailyReward.ZK(Me);
            if ("skyblockMailbox" === ee) return void Ne.mailbox.ZK(Me);
            if ("skyblockPortalTransit" === ee) return void Ne.portalTransit.ZK(Me);
            if ("skyblockLava" === ee) return void ce.ZK(Me);
            if ("skyblockForge" === ee) return void Ne.forge.ZK(Me);
            if ("skyblockMagmaward" === ee) return void Ne.magmaward.ZK(Me);
            if ("skyblockGlowtide" === ee) return void Ne.glowtide.ZK(Me);
            if ("skyblockGlowMeter" === ee) return void Ne.glowMeter.ZK(Me);
            if ("skyblockHushWait" === ee) return void Ne.hushWait.ZK(Me);
            if ("skyblockPassage" === ee) {
              const ee = Me;
              return Ne.passage.ZK(ee), Ne.reachLog.receivePassagePhase(ee.passagePhase), be ??= (0, Ie.v)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: Ne.passage.show
              }), void Ne.keepersChair.receivePassage({
                keepersChairPassagePhase: ee.passagePhase,
                keepersChairPassageNextPhase: ee.passageNextPhase,
                keepersChairPassageTurnsInMs: ee.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === ee) {
              const ee = Me;
              return Ne.tideCharts.ZK(ee), void(ee.tideCharts.length > 0 && (ne ??= (0, Ie.v)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: Ne.tideCharts.show
              })))
            }
            if (ee === Te.y) {
              var Be;
              const {
                hookId: ee,
                waiting: Pe
              } = Me;
              return void pe.hookWaiting(ee, null !== (Be = null === Pe || void 0 === Pe ? void 0 : Pe.remainingMs) && void 0 !== Be ? Be : null)
            }
            if ("skyblockBiteTell" === ee) return void Ye.receiveTell(Me);
            if ("skyblockSmuggler" === ee) return void Ne.smuggler.ZK(Me);
            if ("skyblockKeepersChair" === ee) return Ne.keepersChair.ZK(Me), void Ne.lampLight.setAtChair(Ne.keepersChair.isAtChair());
            if ("skyblockLampLight" === ee) {
              const ee = Me;
              var fe;
              if (Ne.lampLight.ZK(ee), ee.lampLightReleasing) re ??= (0, Ie.v)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  Ne.lampLight.setRelease(!1)
                }
              });
              else null === (fe = re) || void 0 === fe || fe(), re = void 0;
              return
            }
            if ("skyblockRegulars" === ee) return void Ne.regulars.ZK(Me);
            if ("skyblockHiddenWaters" === ee) return void Ne.hiddenWaters.ZK(Me);
            if ("skyblockReachLog" === ee) return Ne.reachLog.ZK(Me), void(Se ??= (0, Ie.v)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: iB
              },
              onClick: Ne.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === ee) {
              for (const [ee, Pe, Be, fe] of Me) we.HO(ee, Pe, Be, fe);
              return
            }
            if ("skyblockHud" === ee) Ne.receiveHud(Me);
            else if ("skyblockMap" === ee) Ne.map.ZK(Me);
            else if (ee === xe.f) Ne.skills.ZK(Me);
            else if (ee === Ae && "dialogue" === Me.kind) Ne.dialogue.ZK(Me);
            else if (ee === Ae) Ne.quests.ZK(Me);
            else if ("skyblockDungeons" === ee) Ne.dungeons.ZK(Me);
            else if ("sbCollections" === ee) Ne.collections.ZK(Me);
            else if ("skyblockQuestGraph" === ee) Ne.questGraph.ZK(Me);
            else {
              if ("skyblockAutographs" !== ee) return;
              Ne.autographs.ZK(Me)
            }
            if (!Fe && Ne.map.getSnapshot().enabled) {
              const ee = (0, Ie.v)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: Ne.map.show
                }),
                Me = (0, He.N)(Ne.map.show);
              Fe = () => {
                ee(), Me()
              }
            }!Ue && Ne.skills.getSnapshot().enabled && (Ue = (0, Ie.v)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: Ne.skills.show
            })), !Ze && Ne.collections.getSnapshot().enabled && (Ze = (0, Ie.v)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: Ne.collections.show
            })), !ke && Ne.quests.getSnapshot().enabled && (ke = (0, Ie.v)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: Ne.quests.show
            })), !ae && Ne.autographs.getSnapshot().enabled && (ae = (0, Ie.v)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: Ne.autographs.show
            }));
            const Ee = Ne.dungeons.getSnapshot().enabled;
            var ge;
            (Ue || ke || Ee) && ue !== Ee && (ue = Ee, null === (ge = ie) || void 0 === ge || ge(), ie = (0, Ie.v)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: lQ
              },
              disabled: !Ee,
              panel: !0,
              onClick: Ne.dungeons.show
            }));
            Qe || (Qe = (0, He.S)((0, De.createElement)(UQ, {
              controller: Ne
            }), {
              content: (0, De.createElement)(KQ, {
                controller: Ne
              }),
              onClose: Ne.close
            }))
          },
          IK: () => {
            var ee;
            for (const Me of je.values()) Me.IK();
            ce.IK(), null === (ee = Xe) || void 0 === ee || ee.IK(), Ne.skills.IK(), Ne.quests.IK(), Ne.dailyReward.IK(), Ne.mailbox.IK(), Ne.map.IK()
          }
        }
      }
  },
  41101: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee,
      g: () => fe
    });
    var Be = Pe(349);
    const fe = (0, Be.yb)([0, 0, -1]),
      Ee = [{
        name: "S",
        bearing: (0, Be.yb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, Be.yb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: fe
      }, {
        name: "W",
        bearing: (0, Be.yb)([1, 0, 0])
      }]
  },
  41099: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe,
      i: () => Ee
    });
    var Be = Pe(41101);

    function fe(ee, Me, Pe) {
      return [100 * (Pe.mapMaxX - ee) / (Pe.mapMaxX - Pe.mapMinX), 100 * (Me - Pe.mapMinZ) / (Pe.mapMaxZ - Pe.mapMinZ)]
    }

    function Ee(ee, Me, Pe, Ee) {
      const [Ne, Qe] = fe(ee, Me, Ee), Fe = Be.g - Pe;
      return {
        rotation: Fe,
        transform: `rotate(${Fe}rad) translate(-${Ne}%, -${Qe}%)`
      }
    }
  },
  38809: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe,
      f: () => Be
    });
    const Be = "skyblockSkills",
      fe = "skills_test_gym"
  },
  41161: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  41163: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  41171: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  41178: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  41180: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  41187: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  41194: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  41199: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  41204: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  41207: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  41209: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  41218: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  41222: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  41226: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);