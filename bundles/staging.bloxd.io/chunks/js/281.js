export const id = 281;
export const ids = [66, 281];
export const modules = {
  42615: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me,
      f: () => ae
    });
    const le = new WeakMap;

    function Me(ee, Qe) {
      return le.set(ee, Qe), ee
    }

    function ae(ee) {
      var Qe;
      return null !== (Qe = le.get(ee)) && void 0 !== Qe ? Qe : null
    }
  },
  42446: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le
    });
    class le {
      constructor(ee, Qe, je) {
        this.iK = ee, this.beforeOpen = Qe, this.afterClose = je, this.open = !1, this.sw = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.sw && (this.open = !0, this.beforeOpen(this), this.emit())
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
        this.open = !1, this.emit(), this.sw = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.sw || (this.snapshot = this.buildSnapshot(), this.iK(this.snapshot))
      }
    }
  },
  42639: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      SkyblockEntityFacing: () => ne,
      needsSkyblockEntityFacing: () => Re
    });
    var le = je(726),
      Me = je(3600),
      ae = je(42643);

    function Re(ee, Qe) {
      if (ee.metaInfo === le.e || "Iron Guardian" === ee.type || "Gold Guardian" === ee.type) return !0;
      if ("Pig" === ee.type) return "sitting" === ee.pose;
      if ("Person" !== ee.meshKind || void 0 === ee.meshOpts) return !1;
      let je = null === Qe || void 0 === Qe ? void 0 : Qe.get(ee.meshOpts);
      if (void 0 === je) {
        var ae, Re;
        const le = (0, Me.h)(ee);
        je = !1, "pig_napoleon" === (null === le || void 0 === le || null === (ae = le.opts.textures) || void 0 === ae ? void 0 : ae.head) ? je = !0 : "npc_pig_head" === (null === le || void 0 === le || null === (Re = le.opts.textures) || void 0 === Re ? void 0 : Re.head) && (je = "sitting" === le.opts.pose || "sitting"), Qe && (Qe.size >= 256 && Qe.clear(), Qe.set(ee.meshOpts, je))
      }
      return "sitting" === je ? "sitting" === ee.pose : je
    }(0, ae.d)("skyblock", ((ee, Qe) => {
      Qe.setFacingTolerance(Re(ee) ? 0 : null)
    }));
    class ne {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = ee, this.alsoVisit = Qe, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = ee => {
          var Qe;
          const je = this.api.getEntityInfo(ee);
          je && (Re(je, this.meshFacingCache) && (this.api.setFacingTolerance(ee, 0), this.nextFacing.add(ee)), null === (Qe = this.alsoVisit) || void 0 === Qe || Qe.call(this, ee, je))
        }
      }
      IK() {
        const {
          api: ee
        } = this, Qe = this.nextFacing;
        ee.forEachEntity(this.visit);
        for (const je of this.facing) Qe.has(je) || ee.setFacingTolerance(je, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = Qe
      }
      dispose() {
        for (const ee of this.facing) this.api.setFacingTolerance(ee, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  42425: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => Jn
    });
    var le = je(42376);
    const Me = "island";
    var ae = je(42434);

    function Re(ee, Qe, je) {
      const le = "local" === Qe,
        Re = ee.background,
        Ye = Qe => Re ? (0, ae.b)(Qe[0] - ee.mapOrigin[0], Qe[2] - ee.mapOrigin[2], Re.bounds) : [50, 50],
        re = (ee.insideDungeon ? [] : ee.landmarks).map((ee => {
          var Qe, le;
          return {
            id: ee.id,
            name: je(ee.visited && ee.nameKey ? null !== (Qe = ee.mapLabelKey) && void 0 !== Qe ? Qe : ee.nameKey : "skyblockGame:mapUnknown"),
            icon: ee.visited && null !== (le = ee.icon) && void 0 !== le ? le : "unknown",
            visited: ee.visited,
            current: !1,
            position: Ye(ee.position),
            travelKind: "landmark",
            travelId: ee.id
          }
        })),
        oe = ee.zones.map((Qe => {
          var le;
          return {
            id: Qe.id,
            name: je(Qe.visited && Qe.nameKey ? Qe.nameKey : "skyblockGame:mapUnknown"),
            icon: Qe.visited && null !== (le = Qe.icon) && void 0 !== le ? le : "unknown",
            visited: Qe.visited,
            current: Qe.id === ee.zoneId,
            position: Qe.position,
            thumbnail: Qe.visited ? Qe.id : void 0,
            travelKind: "zone",
            travelId: Qe.id
          }
        })),
        Ke = ee.insideDungeon || !Re ? [] : ee.portals.map((ee => {
          var Qe;
          return {
            id: ee.id,
            name: je(null !== (Qe = ee.nameKey) && void 0 !== Qe ? Qe : "skyblockGame:mapUnknown"),
            icon: ee.visited ? "dungeons" === ee.destination ? "portal_orange" : "portal" : "unknown",
            visited: ee.visited,
            current: !1,
            position: Ye(ee.position),
            colour: ee.colour,
            travelKind: "zone",
            travelId: ee.destination
          }
        })),
        ie = le ? re : oe,
        Ae = ie.filter((ee => ee.visited)).length,
        we = Re ? (Re.bounds.mapMaxX - Re.bounds.mapMinX) / (Re.bounds.mapMaxZ - Re.bounds.mapMinZ) : 2,
        fe = Re ? JSON.stringify([Re.bounds, ee.mapOrigin]) : "";
      return {
        local: le,
        points: ie,
        portals: le ? Ke : [],
        progress: ie.length ? je("skyblockGame:mapDiscovered", {
          current: String(Ae),
          total: String(ie.length)
        }) : null,
        percent: ie.length ? 100 * Ae / ie.length : 0,
        canTravel: [...ie, ...le ? Ke : []].some((ee => ee.visited && !ee.current)),
        noLandmarks: le && !ee.insideDungeon && 0 === re.length,
        background: Re ? {
          imageKey: Re.imageKey,
          fallbackImageKey: ee.zoneId,
          geometryKey: fe,
          label: je(Re.labelKey),
          colour: Re.backgroundColour,
          ratio: we
        } : null,
        connections: ne(ee.zones),
        minimap: Re ? {
          imageKey: Re.imageKey,
          fallbackImageKey: ee.zoneId,
          geometryKey: fe,
          label: je(Re.labelKey),
          colour: Re.backgroundColour,
          caption: je(ee.zoneId === Me ? "skyblockGame:zoneIsland" : Re.labelKey),
          width: (Re.bounds.mapMaxX - Re.bounds.mapMinX) / Re.minimapSpan * 100 + "%",
          height: (Re.bounds.mapMaxZ - Re.bounds.mapMinZ) / Re.minimapSpan * 100 + "%",
          markers: [...re, ...Ke]
        } : null
      }
    }

    function ne(ee) {
      const Qe = new Set;
      return ee.flatMap((je => je.connections.flatMap((le => {
        const Me = ee.find((ee => ee.id === le)),
          ae = [je.id, le].sort().join("|");
        return !Me || Qe.has(ae) ? [] : (Qe.add(ae), [{
          id: `${je.id}-${le}`,
          start: je.position,
          end: Me.position,
          explored: je.visited && Me.visited
        }])
      }))))
    }
    var Ye = je(42446);
    class re extends Ye.c {}
    const oe = "skyblockMapView";
    class Ke extends re {
      constructor(ee, Qe, je) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          ae = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Re = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(ee, Me, ae), this.requestTravel = Qe, this.translate = je, this.now = Re, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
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
        }, this.travel = (ee, Qe) => {
          if (!this.map || this.pending || this.sw) return;
          const je = ("zone" === ee ? this.map.zones : this.map.landmarks).find((ee => ee.id === Qe));
          if (je) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in je && !je.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (je.visited)
              if ("zone" === ee && Qe === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const je = ++this.nextRequestId;
                this.pending = {
                  requestId: je,
                  expiresAt: this.now() + le.e
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: ee,
                  mapTravelTargetId: Qe,
                  mapTravelRequestId: je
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
      WK(ee) {
        var Qe;
        if (!this.sw)
          if ("entities" !== ee.kind)
            if ("open" !== ee.kind) {
              var je, le;
              if ("snapshot" === ee.kind)(null === (je = ee.snapshot) || void 0 === je ? void 0 : je.zoneId) !== (null === (le = this.map) || void 0 === le ? void 0 : le.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = ee.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === ee.kind) {
                var Me;
                ee.requestId === (null === (Me = this.pending) || void 0 === Me ? void 0 : Me.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (ee.requestId === (null === (Qe = this.pending) || void 0 === Qe ? void 0 : Qe.requestId)) {
                var ae;
                this.pending = null, this.feedbackKey = null !== (ae = ee.errorKey) && void 0 !== ae ? ae : "", null === ee.errorKey && this.close()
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
          presentation: this.map ? Re(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var ie = je(450);
    const Ae = 67.5 * Math.PI / 180;

    function we(ee, Qe) {
      const je = Math.abs(ee);
      if (je > Ae || Qe.trackHalfWidth <= 0) return null;
      const le = Qe.trackHalfWidth,
        Me = Qe.screenHalfWidth / (Qe.tanHalfFovX * Math.max(.5, Math.cos(Qe.pitch))),
        ae = Math.min(Math.atan(.6 * le / Me), .75 * Ae),
        Re = Me * Math.tan(ae);
      let ne;
      if (je <= ae) ne = Me * Math.tan(je);
      else {
        const ee = Ae - ae,
          Qe = Math.max(0, Me * ee / (Math.cos(ae) ** 2 * (le - Re)) - 1),
          Ye = (je - ae) / ee;
        ne = Re + (le - Re) * (1 + Qe) * Ye / (1 + Qe * Ye)
      }
      return 50 + Math.sign(ee) * ne * 50 / le
    }
    class fe {
      constructor(ee, Qe) {
        this.map = ee, this.visited = Qe, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = Qe ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const ee = this.map.getSnapshot().map;
        return !ee || ee.insideDungeon ? [] : ee.landmarks.filter((ee => ee.visited === this.visited)).map((ee => {
          var Qe, je;
          return {
            id: `landmark:${ee.id}`,
            position: ee.position,
            icon: null !== (Qe = ee.icon) && void 0 !== Qe ? Qe : "unknown",
            nameKey: null !== (je = ee.nameKey) && void 0 !== je ? je : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class Ne {
      constructor(ee, Qe, je, le) {
        this.map = ee, this.kind = Qe, this.position = je, this.alive = le, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = Qe, this.range = "enemy" === Qe ? 48 : 64, this.limit = 12
      }
      nG(ee) {
        if ("enemy" !== this.kind || this.alive(ee.Ne)) return this.position(ee.Ne)
      }
      getPoints() {
        const ee = [];
        for (const le of this.map.getEntities()) {
          if (le.kind !== this.kind || "enemy" === this.kind && !this.alive(le.compassEntityId)) continue;
          const Me = this.position(le.compassEntityId);
          var Qe, je;
          if (Me) ee.push({
            id: `${this.kind}:${le.compassEntityId}`,
            Ne: le.compassEntityId,
            kind: this.kind,
            icon: null !== (Qe = le.icon) && void 0 !== Qe ? Qe : le.npcSkin ? `npc_${le.npcSkin}` : this.kind,
            displayName: le.displayName,
            position: Me,
            nameKey: null !== (je = le.nameKey) && void 0 !== je ? je : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return ee
      }
    }
    class Pe {
      constructor(ee) {
        this.map = ee, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const ee = this.map.getSnapshot().map;
        return !ee || ee.insideDungeon ? [] : ee.portals.map((ee => {
          var Qe;
          return {
            id: "portal:" + ee.id,
            kind: "portal",
            position: ee.position,
            nameKey: null !== (Qe = ee.nameKey) && void 0 !== Qe ? Qe : "skyblockGame:compassUnvisitedZone",
            icon: ee.visited ? "dungeons" === ee.destination ? "portal_orange" : "portal" : "unknown",
            colour: ee.colour
          }
        }))
      }
    }
    class me {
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

    function pe(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ee.position;
      const Me = le[0] - Qe[0],
        ae = le[2] - Qe[2];
      return {
        ...ee,
        position: le,
        offset: ie.c.computeShortestRotation(je, (0, ie.Kb)([Me, 0, ae])),
        distance: Math.hypot(Me, le[1] - Qe[1], ae)
      }
    }
    let ce;

    function ve(ee, Qe) {
      var je;
      return (null === (je = ce) || void 0 === je ? void 0 : je.locale) !== Qe && (ce = {
        locale: Qe,
        near: new Intl.NumberFormat(Qe, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(Qe, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (ee < 10 ? ce.near : ce.far).format(ee)
    }
    class Se {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(ee) {
        return this.providers.set(ee.id, ee), this.refreshAt = 0, () => {
          this.providers.get(ee.id) === ee && (this.providers.delete(ee.id), this.refreshAt = 0)
        }
      }
      frame(ee, Qe, je) {
        if (je >= this.refreshAt) {
          this.refreshAt = je + 200, this.candidates = [];
          for (const Qe of this.providers.values()) {
            if (!Qe.enabled) continue;
            const je = Qe.getPoints().map((Qe => {
              const je = Qe.position;
              return {
                point: Qe,
                distance: Math.hypot(je[0] - ee[0], je[1] - ee[1], je[2] - ee[2])
              }
            })).filter((ee => ee.distance <= Qe.range)).sort(((ee, Qe) => ee.distance - Qe.distance)).slice(0, Qe.limit);
            for (const {
                point: ee
              }
              of je) this.candidates.push({
              provider: Qe,
              point: ee
            })
          }
        }
        const le = [];
        for (const {
            point: Me,
            provider: ae
          }
          of this.candidates) {
          if (!ae.enabled) continue;
          const je = ae.nG ? ae.nG(Me) : Me.position;
          if (je) {
            const ae = pe(Me, ee, Qe, je);
            Math.abs(ae.offset) <= Ae && le.push(ae)
          }
        }
        return le
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var he = je(3923),
      Ge = je(69);
    const Fe = [{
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
      ge = Fe.length;

    function te(ee) {
      return ee >= ge ? 1 : ee + 1
    }
    const Be = "skyblockQuests",
      ze = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      Le = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function Te(ee) {
      let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const je = Math.max(0, Math.floor(ee)),
        le = Math.floor(je % 1e3 / 100),
        Me = Math.floor(je / 1e3),
        ae = Me % 60,
        Re = Math.floor(Me / 60),
        ne = Re % 60,
        Ye = Math.floor(Re / 60),
        re = ee => ee < 10 ? `0${ee}` : String(ee),
        oe = Qe ? `.${le}` : "";
      return Ye > 0 ? `${Ye}:${re(ne)}:${re(ae)}${oe}` : `${ne}:${re(ae)}${oe}`
    }
    const Ue = "skyblockDevQuests",
      qe = "none",
      Je = {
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
      We = "Compressed Messy Stone",
      Ce = {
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
      Ie = new Set(ye),
      He = (Object.keys(Ce), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const se = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function be(ee, Qe) {
      const je = Math.floor(5 * ee / (2 * Qe + 1));
      return Math.min(4, Math.max(0, je))
    }
    var de = je(767);
    var ke = je(39863);
    var Oe = je(42451),
      Xe = je(3916),
      xe = je(28),
      Ee = je(11222);
    const Ve = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      ue = 1e3;

    function Ze(ee) {
      return Math.max(0, ee)
    }

    function De(ee) {
      return 1 + .01 * Ze(ee)
    }

    function eQ(ee) {
      return 1 + .005 * Ze(ee)
    }

    function QQ(ee) {
      return 1 + .005 * Ze(ee)
    }

    function jQ(ee) {
      return .01 * Ze(ee)
    }

    function lQ(ee) {
      return 150 / (150 + Ze(ee))
    }

    function MQ(ee) {
      return 1 + .002 * Ze(ee)
    }

    function aQ(ee) {
      return Math.round(10 * ee) / 10
    }

    function RQ(ee, Qe) {
      switch (ee) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: aQ(100 * (eQ(Qe) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: aQ(100 * (De(Qe) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: aQ(100 * (QQ(Qe) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: aQ(100 * jQ(Qe))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: aQ(100 * (1 - lQ(Qe)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: aQ(100 * (MQ(Qe) - 1))
          }
      }
    }

    function nQ(ee) {
      return "farming" === ee ? 200 : 100
    }

    function YQ(ee, Qe) {
      if (!Number.isSafeInteger(ee) || ee < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const je = nQ(Qe),
        le = ee => function(ee, Qe) {
          return nQ(ee) * Qe * (Qe + 1) / 2
        }(Qe, ee);
      let Me = Math.min(ue, Math.floor((Math.sqrt(8 * ee / je + 1) - 1) / 2));
      return Me < ue && le(Me + 1) <= ee ? Me++ : le(Me) > ee && Me--, {
        totalXp: ee,
        level: Me,
        xpIntoLevel: ee - le(Me),
        xpForNextLevel: Me === ue ? null : je * (Me + 1)
      }
    }
    const rQ = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function oQ(ee) {
      return rQ.has(ee)
    }
    const KQ = new Set(ie.Ab);

    function iQ(ee) {
      return KQ.has(ee)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const AQ = {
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
      wQ = {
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
      fQ = {
        ...wQ,
        ...Object.fromEntries(Object.entries(He).map((ee => {
          let [Qe, je] = ee;
          return [Qe, 9 * wQ[je]]
        })))
      },
      NQ = {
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
      PQ = {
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
    const mQ = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      pQ = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function cQ(ee) {
      return `rgb(${pQ[ee].join(", ")})`
    }

    function vQ(ee, Qe, je) {
      if (!je) return ee(Qe);
      const le = {};
      for (const [Me, ae] of Object.entries(je)) le[Me] = "string" === typeof ae ? ae : ee(ae.translationKey);
      return ee(Qe, le)
    }
    class SQ {
      constructor(ee, Qe) {
        this.now = ee, this.getJournal = Qe, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(ee) {
        const Qe = hQ(ee);
        if (Qe) this.pending.push(ee);
        else {
          const Qe = this.pending.findIndex(hQ);
          this.pending.splice(-1 === Qe ? this.pending.length : Qe, 0, ee)
        }
        return (null === this.current || null !== this.followUp && !Qe) && (this.advance(), !0)
      }
      setHeld(ee) {
        return this.held = ee, !ee && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      IK() {
        const ee = this.getJournal(),
          Qe = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === Qe ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === Qe || void 0 === Qe ? void 0 : Qe.kind) && ee && ee.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === Qe || void 0 === Qe ? void 0 : Qe.kind)) {
          const ee = this.findFollowUp(this.current);
          if ("step" !== (null === ee || void 0 === ee ? void 0 : ee.kind) || ee.questId !== Qe.questId || ee.step.id !== Qe.step.id) return this.showFollowUp(ee, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(ee, Qe, je) {
        var le, Me, ae, Re;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, ee, je);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, ee);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, ee, Qe);
        const {
          questCompletionKind: ne,
          questCompletionNameKey: Ye
        } = this.current, re = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, oe = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, Ke = "step" === (null === (le = this.followUp) || void 0 === le ? void 0 : le.kind) ? this.followUp : null, ie = "explore" === (null === (Me = this.followUp) || void 0 === Me ? void 0 : Me.kind);
        let Ae;
        return Ae = ie ? ee("skyblockGame:questExploreTitle") : null !== Ke ? "quest" === ne ? ee("skyblockGame:questNextQuestTitle", {
          quest: ee(Ke.questNameKey)
        }) : ee("skyblockGame:questNextStepTitle") : ee("started" === ne ? "skyblockGame:questStartedTitle" : "quest" === ne ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? ne : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: Ae,
          name: ie ? Qe("skyblockGame:questExploreName") : null !== Ke ? vQ(Qe, Ke.step.nameKey, Ke.step.nameParams) : vQ(Qe, Ye, re),
          description: ie ? Qe("skyblockGame:questExploreDescription") : null === Ke ? null : vQ(Qe, Ke.step.descriptionKey, Ke.step.descriptionParams),
          reward: null === this.followUp && oe > 0 ? Qe("skyblockGame:questCoinRewardSuffix", {
            amount: oe.toLocaleString(je)
          }) : null,
          iconItem: null !== (ae = null === Ke || void 0 === Ke ? void 0 : Ke.step.questIconItem) && void 0 !== ae ? ae : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== Ke && (null === (Re = this.getJournal()) || void 0 === Re ? void 0 : Re.trackedQuestId) === Ke.questId ? Ke.step.nameKey : null
        }
      }
      getSkillLevelView(ee, Qe, je) {
        let {
          skill: le,
          beforeLevel: Me,
          level: ae
        } = ee;
        const Re = RQ(le, Me),
          ne = RQ(le, ae);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: Qe(`skyblockGame:${le}`),
          name: Qe("skyblockGame:skillLevelUp", {
            to: ae.toLocaleString(je)
          }),
          description: Re.percent === ne.percent ? null : Qe(`${ne.translationKey}Change`, {
            before: Re.percent.toLocaleString(je),
            after: ne.percent.toLocaleString(je)
          }),
          reward: null,
          iconItem: mQ[le],
          accent: cQ(le),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(ee, Qe) {
        let {
          landmarkNameKey: je
        } = ee;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: Qe("skyblockGame:landmarkDiscovered"),
          name: Qe(je),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(ee, Qe, je) {
        let {
          titleKey: le,
          textKey: Me,
          params: ae = {},
          nameKeys: Re = {},
          iconItem: ne = null
        } = ee;
        const Ye = {
          ...ae
        };
        for (const [re, oe] of Object.entries(Re)) Ye[re] = Qe(oe);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: Qe(le),
          name: je(Me, Ye),
          description: null,
          reward: null,
          iconItem: ne,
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
      showFollowUp(ee, Qe) {
        null === ee || this.held ? this.advance() : (this.followUp = ee, this.token++, this.shownAt = this.now(), this.expiresAt = null !== Qe && void 0 !== Qe ? Qe : this.shownAt + this.durationMs())
      }
      findFollowUp(ee) {
        var Qe;
        const je = this.getJournal();
        if (!je || this.hasPendingQuestPopup() || hQ(ee)) return null;
        const le = "started" === ee.questCompletionKind ? je.active.some((Qe => Qe.id === ee.questCompletionQuestId)) : "quest" === ee.questCompletionKind ? je.completed.some((Qe => Qe.id === ee.questCompletionQuestId)) : [...je.active, ...je.completed].some((Qe => Qe.id === ee.questCompletionQuestId && Qe.subquests.some((Qe => Qe.id === ee.questCompletionStepId && "completed" === Qe.status))));
        if (!le) return null;
        if ("quest" === ee.questCompletionKind && 0 === je.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const Me = je.active.find((ee => ee.id === je.trackedQuestId)),
          ae = null !== (Qe = null === Me || void 0 === Me ? void 0 : Me.subquests.find((ee => "ready" === ee.status))) && void 0 !== Qe ? Qe : null === Me || void 0 === Me ? void 0 : Me.subquests.find((ee => "active" === ee.status));
        return ae ? {
          kind: "step",
          questId: Me.id,
          questNameKey: Me.nameKey,
          step: ae
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((ee => !hQ(ee)))
      }
      advance() {
        var ee;
        this.current = this.held ? null : null !== (ee = this.pending.shift()) && void 0 !== ee ? ee : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function hQ(ee) {
      return GQ(ee.questCompletionKind)
    }

    function GQ(ee) {
      return "skillLevel" === ee || "landmark" === ee || "npcNote" === ee
    }
    var FQ = je(42460),
      gQ = je(42462),
      tQ = je(42412),
      BQ = je(3613);
    const zQ = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function LQ(ee) {
      const Qe = new BQ.g(ee);
      return {
        radius: 45,
        squareness: 3,
        wobbles: zQ.map((ee => {
          let {
            lobes: je,
            amount: le
          } = ee;
          return {
            lobes: je[Math.floor(Qe.next() * je.length)],
            amount: le[0] + Qe.next() * (le[1] - le[0]),
            phase: 2 * Qe.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function TQ(ee) {
      let {
        radius: Qe,
        squareness: je,
        wobbles: le,
        samples: Me
      } = ee;
      const ae = [];
      for (let Re = 0; Re < Me; Re++) {
        const ee = 2 * Math.PI * Re / Me,
          ne = Math.cos(ee),
          Ye = Math.sin(ee),
          re = Qe * (Math.abs(ne) ** je + Math.abs(Ye) ** je) ** (-1 / je) * le.reduce(((Qe, je) => {
            let {
              lobes: le,
              amount: Me,
              phase: ae
            } = je;
            return Qe + Me * Math.sin(le * ee + ae)
          }), 1);
        ae.push(`${(50+re*ne).toFixed(2)} ${(50+re*Ye).toFixed(2)}`)
      }
      return `M${ae.join("L")}Z`
    }
    var UQ = je(4476);
    const qQ = ".InGameHeaderContainer, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class JQ {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.sw = !1, this.mountCompass = ee => {
          var Qe;
          if (null === (Qe = this.stopLayout) || void 0 === Qe || Qe.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !ee || this.sw) return;
          const je = ee.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: ee,
            track: je,
            label: ee.querySelector(".SkyblockCompassLabel")
          }, je.replaceChildren();
          for (let Me = 0; Me < 4; Me++) {
            const ee = document.createElement("span");
            ee.className = "SkyblockCompassCardinal", je.appendChild(ee), this.cardinals.push(ee)
          }
          const le = (0, tQ.e)(qQ, [ee], this.layout);
          this.stopLayout = () => {
            le(), je.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = ee => {
          this.terrain = this.sw ? null : ee, this.render(this.frame)
        }, this.mountMinimapSearchArea = ee => {
          this.mountSearchArea("minimap", ee)
        }, this.mountMapSearchArea = ee => {
          this.mountSearchArea("map", ee)
        }, this.mountPlayer = ee => {
          this.player = this.sw ? null : ee, this.render(this.frame)
        }, this.mountWaypoint = ee => {
          var Qe, je;
          if (null === (Qe = this.stopWaypoint) || void 0 === Qe || Qe.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !ee || this.sw) return;
          const le = ee.querySelector(".SkyblockQuestWaypointMarker");
          le.replaceChildren((0, gQ.b)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: ee,
            marker: le,
            clip: ee.querySelector(".SkyblockQuestWaypointTextClip"),
            text: ee.querySelector(".SkyblockQuestWaypointText"),
            label: ee.querySelector(".SkyblockQuestWaypointLabel"),
            distance: ee.querySelector(".SkyblockQuestWaypointDistance"),
            hint: ee.querySelector(".SkyblockQuestWaypointHint")
          };
          const Me = () => {
              this.waypointMarkerSize = {
                width: le.offsetWidth,
                height: le.offsetHeight
              }, this.waypointInset = {
                x: le.offsetWidth / 2 + 8,
                top: le.offsetHeight + 8,
                bottom: 8
              }
            },
            ae = new ResizeObserver((() => {
              Me(), this.render(this.frame)
            }));
          ae.observe(le, {
            box: "border-box"
          });
          const Re = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", Re), null === (je = window.visualViewport) || void 0 === je || je.addEventListener("resize", Re), this.stopWaypoint = () => {
            var ee;
            ae.disconnect(), window.removeEventListener("resize", Re), null === (ee = window.visualViewport) || void 0 === ee || ee.removeEventListener("resize", Re)
          }, Re(), Me(), this.render(this.frame)
        }, this.mountWaypointOrigin = ee => {
          var Qe;
          if (null === (Qe = this.stopWaypointOrigin) || void 0 === Qe || Qe.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = ee && !this.sw ? Number(ee.dataset.notificationToken) : null, ee && !this.sw && !(0, UQ.b)()) {
            const Qe = {
              nameKey: ee.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = Qe;
            const je = () => {
                const je = ee.getBoundingClientRect();
                Qe.x = (je.left + je.width / 2) / window.innerWidth * 100, Qe.y = (je.top + je.height / 2) / window.innerHeight * 100
              },
              le = new ResizeObserver(je);
            le.observe(ee.parentElement), le.observe(ee), window.addEventListener("resize", je), this.stopWaypointOrigin = () => {
              le.disconnect(), window.removeEventListener("resize", je)
            }, je()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const ee = this.compass.root,
            Qe = getComputedStyle(ee),
            je = getComputedStyle(document.documentElement),
            le = parseFloat(je.fontSize),
            Me = parseFloat(Qe.getPropertyValue("--compass-icon-size")) * le,
            ae = "1" === Qe.getPropertyValue("--compass-fit-top").trim(),
            Re = ae ? 1 : 8,
            ne = Array.from(document.querySelectorAll(qQ), (ee => {
              var Qe;
              return (null !== (Qe = ee.querySelector(".MiddleTextTop")) && void 0 !== Qe ? Qe : ee).getBoundingClientRect()
            })).filter((ee => ee.width > 0 && ee.height > 0));
          let Ye = (parseFloat(je.getPropertyValue("--notchTop")) || 0) + Re,
            re = "";
          if (ae) {
            const Qe = window.innerWidth / 2,
              je = ee.getBoundingClientRect().height,
              ae = [Ye, ...ne.map((ee => Math.max(Ye, ee.bottom + Re)))].sort(((ee, Qe) => ee - Qe));
            for (const ee of ae) {
              let ae = Qe - 8;
              for (const le of ne) le.bottom + Re <= ee || le.top >= ee + je + Re || (ae = Math.min(ae, le.right <= Qe ? Qe - le.right - 8 : le.left - Qe - 8));
              const oe = 2 * ae - Me;
              if (oe >= 16 * le) {
                re = `${oe}px`, Ye = ee;
                break
              }
            }
          }
          ee.style.maxWidth !== re && (ee.style.maxWidth = re);
          const oe = ee.getBoundingClientRect(),
            Ke = this.compassSize.trackHalfWidth;
          if (oe.width > 0) {
            const ee = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: ee.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * Me / ee.width
          }
          if (!re)
            for (const ie of ne) ie.right > oe.left - 8 && ie.left < oe.right + 8 && (Ye = Math.max(Ye, ie.bottom + Re));
          ee.style.top = `${Ye}px`, this.compassSize.trackHalfWidth !== Ke && this.render(this.frame)
        }
      }
      mountSearchArea(ee, Qe) {
        this.searchAreas[ee] = this.sw ? null : Qe, this.render(this.frame)
      }
      render(ee) {
        if (this.sw) return;
        if (this.frame = ee, this.compass && (WQ(this.compass.root, !ee), ee)) {
          const Qe = this.compassSize.trackHalfWidth / 50;
          ee.compass.cardinals.forEach(((ee, je) => {
            const le = this.cardinals[je];
            le.textContent !== ee.name && (le.textContent = ee.name), WQ(le, ee.hidden), le.style.translate = ee.left * Qe + "px"
          }));
          const je = new Set;
          ee.compass.markers.forEach(((le, Me) => {
            var ae;
            je.add(le.id);
            let Re = this.markers.get(le.id);
            Re || (Re = document.createElement("span"), Re.className = "SkyblockCompassMarker", this.markers.set(le.id, Re), this.compass.track.appendChild(Re)), Re.dataset.icon !== le.icon && (Re.dataset.icon = le.icon, Re.replaceChildren((0, gQ.b)(le.icon))), Re.style.color = null !== (ae = le.colour) && void 0 !== ae ? ae : "", Re.style.translate = le.left * Qe + "px", Re.style.zIndex = String(ee.compass.markers.length - Me), Re.title !== le.name && (Re.title = le.name)
          }));
          for (const [ee, le] of this.markers) je.has(ee) || (le.remove(), this.markers.delete(ee));
          this.compass.label.textContent !== ee.compass.label && (this.compass.label.textContent = ee.compass.label)
        }
        this.terrain && (WQ(this.terrain, !(null !== ee && void 0 !== ee && ee.minimap)), null !== ee && void 0 !== ee && ee.minimap && (this.terrain.style.transform = ee.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", ee.minimap.iconRotation)));
        const Qe = null === ee || void 0 === ee ? void 0 : ee.searchArea;
        for (const je of [this.searchAreas.minimap, this.searchAreas.map])
          if (je && (WQ(je, !Qe), Qe)) {
            if (this.searchAreaPath.seed !== Qe.shapeSeed && (this.searchAreaPath = {
                seed: Qe.shapeSeed,
                d: TQ(LQ(Qe.shapeSeed))
              }), je.dataset.shapeSeed !== Qe.shapeSeed) {
              je.dataset.shapeSeed = Qe.shapeSeed;
              for (const ee of je.querySelectorAll("path")) ee.setAttribute("d", this.searchAreaPath.d)
            }
            je.style.left = `${Qe.left}%`, je.style.top = `${Qe.top}%`, je.style.width = `${Qe.width}%`, je.style.height = `${Qe.height}%`
          } if (this.player && (WQ(this.player, !(null !== ee && void 0 !== ee && ee.player) || ee.player.hidden), null !== ee && void 0 !== ee && ee.player && (this.player.style.left = `${ee.player.left}%`, this.player.style.top = `${ee.player.top}%`, this.player.style.setProperty("--map-player-rotation", ee.player.rotation))), this.waypoint) {
          const {
            root: Qe,
            marker: je,
            clip: le,
            text: Me,
            label: ae,
            distance: Re,
            hint: ne
          } = this.waypoint, Ye = !(null !== ee && void 0 !== ee && ee.waypoint) || null !== ee.waypoint.popupToken && ee.waypoint.popupToken !== this.waypointOriginToken;
          WQ(Qe, Ye);
          let re = 1;
          const oe = this.waypointLaunch;
          if (!Ye && oe && ee.waypoint.nameKey === oe.nameKey) {
            const ee = performance.now();
            oe.startedAt ??= ee, re = Math.min(1, Math.max(0, (ee - oe.startedAt - 450) / 1e3)), je.style.opacity = String(Math.min(1, (ee - oe.startedAt) / 150)), 1 === re && (this.waypointLaunch = null)
          } else je.style.opacity = "", oe && null !== oe.startedAt && (this.waypointLaunch = null);
          if (Qe.classList.toggle("Launching", re < 1), null !== ee && void 0 !== ee && ee.waypoint) {
            const Qe = this.waypointInset,
              Ye = "quest_talk" === ee.waypoint.markerIcon ? function(ee, Qe, je) {
                if (!ee.text || null === ee.blockHeight || 0 === ee.nearness) return ee;
                const le = ee.blockHeight / 100 * je.height,
                  Me = -ee.nearness * (CQ * le + Qe.width / 2),
                  ae = ee.nearness * (yQ * le + Qe.height / 2);
                return {
                  ...ee,
                  text: {
                    x: ee.text.x + Me / je.width * 100,
                    y: ee.text.y + ae / je.height * 100
                  }
                }
              }(ee.waypoint, this.waypointMarkerSize, this.viewport) : ee.waypoint,
              Ke = (0, FQ.b)(Ye, Qe, this.viewport),
              ie = re * re * (3 - 2 * re),
              Ae = re < 1 ? oe.x + (Ke.x - oe.x) * ie : Ke.x,
              we = re < 1 ? oe.y + (Ke.y - oe.y) * ie : Ke.y;
            je.style.translate = `${Ae}vw ${we}vh`, le.style.clipPath = `inset(${Qe.top}px ${Qe.x}px ${Qe.bottom}px)`, WQ(Me, re < 1 || !ee.waypoint.text), Me.style.opacity = String(1 - ee.waypoint.nearness), ee.waypoint.text && (Me.style.translate = `${ee.waypoint.text.x}vw ${ee.waypoint.text.y}vh`), ae.textContent !== ee.waypoint.name && (ae.textContent = ee.waypoint.name), this.markerIcon !== ee.waypoint.markerIcon && (this.markerIcon = ee.waypoint.markerIcon, je.replaceChildren((0, gQ.b)(this.markerIcon))), Re.textContent !== ee.waypoint.distance && (Re.textContent = ee.waypoint.distance), WQ(ne, null === ee.waypoint.hint), null !== ee.waypoint.hint && ne.textContent !== ee.waypoint.hint && (ne.textContent = ee.waypoint.hint)
          }
        }
      }
      dispose() {
        var ee, Qe;
        this.mountWaypointOrigin(null), this.render(null), null === (ee = this.stopLayout) || void 0 === ee || ee.call(this), this.stopLayout = null, null === (Qe = this.stopWaypoint) || void 0 === Qe || Qe.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.sw = !0
      }
    }

    function WQ(ee, Qe) {
      ee.hidden !== Qe && (ee.hidden = Qe)
    }
    const CQ = .55,
      yQ = .6;
    var IQ = je(42439);
    const HQ = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class sQ {
      constructor(ee, Qe, je, le) {
        this.map = ee, this.quests = Qe, this.compass = je, this.display = new JQ, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.sw = !1, this.snapshot = null, this.texts = new Map, this.translate = le
      }
      setTranslator(ee, Qe) {
        this.translate = ee, this.locale = Qe, this.metresFormat = new Intl.NumberFormat(Qe), this.texts.clear()
      }
      translateCached(ee, Qe) {
        const je = void 0 === Qe ? ee : `${ee} ${Qe}`;
        let le = this.texts.get(je);
        return void 0 === le && (this.texts.size >= 500 && this.texts.clear(), le = this.translate(ee, void 0 === Qe ? void 0 : {
          distance: Qe
        }), this.texts.set(je, le)), le
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(ee, Qe, je) {
        if (this.sw) return;
        if (!ee) return this.snapshot = null, void this.display.render(null);
        const le = this.map.getSnapshot().map,
          Me = je.cameraHeading,
          Re = {
            ...this.display.compassSize,
            tanHalfFovX: je.tanHalfFovX,
            pitch: je.cameraPitch
          },
          ne = [];
        if (le)
          for (const ae of this.compass.frame(ee, Me, Qe)) {
            const ee = we(ae.offset, Re);
            null !== ee && ne.push({
              ...ae,
              left: ee
            })
          }
        const Ye = function(ee, Qe) {
            const je = [],
              le = ee => "quest" === ee.kind ? ee.distance - 1 : ee.distance,
              Me = [...ee].sort(((ee, Qe) => le(ee) - le(Qe) || ee.id.localeCompare(Qe.id)));
            for (const ae of Me) {
              let ee = !1;
              if ("quest" !== ae.kind)
                for (const le of je)
                  if (Math.abs(le.left - ae.left) < Qe) {
                    ee = !0;
                    break
                  } ee || je.push(ae)
            }
            return je
          }(ne, this.display.compassSpacing),
          re = function(ee) {
            let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              je = null;
            for (const le of ee) Math.abs(le.offset) <= Qe && (!je || le.distance < je.distance || le.distance === je.distance && Math.abs(le.offset) < Math.abs(je.offset)) && (je = le);
            return je
          }(Ye),
          oe = ee => {
            var Qe;
            return null !== (Qe = ee.displayName) && void 0 !== Qe ? Qe : this.translateCached(ee.nameKey)
          },
          Ke = {
            compass: {
              markers: Ye.map((ee => ({
                id: ee.id,
                icon: ee.icon,
                colour: ee.colour,
                name: oe(ee),
                left: ee.left
              }))),
              cardinals: IQ.b.map((ee => {
                let {
                  name: Qe,
                  bearing: je
                } = ee;
                const le = we(ie.c.computeShortestRotation(Me, je), Re);
                return {
                  name: Qe,
                  left: null !== le && void 0 !== le ? le : 0,
                  hidden: null === le
                }
              })),
              label: re ? `${oe(re)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",ve(re.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== le && void 0 !== le && le.background) {
          const Qe = ee[0] - le.mapOrigin[0],
            je = ee[2] - le.mapOrigin[2],
            {
              rotation: Re,
              transform: ne
            } = (0, ae.f)(Qe, je, Me, le.background.bounds);
          Ke.minimap = {
            transform: ne,
            iconRotation: -Re + "rad"
          };
          const [Ye, re] = (0, ae.b)(Qe, je, le.background.bounds);
          Ke.player = {
            left: Ye,
            top: re,
            hidden: Ye < 0 || re < 0 || Ye > 100 || re > 100,
            rotation: -Re + "rad"
          }
        }
        const {
          waypoint: Ae
        } = this.quests.getSnapshot();
        if ("search" === (null === Ae || void 0 === Ae ? void 0 : Ae.questMarkerIcon) && null !== le && void 0 !== le && le.background) {
          const {
            bounds: ee
          } = le.background, [Qe, je] = (0, ae.b)(Ae.position[0] - le.mapOrigin[0], Ae.position[2] - le.mapOrigin[2], ee);
          Ke.searchArea = {
            left: Qe,
            top: je,
            width: 6400 / (ee.mapMaxX - ee.mapMinX),
            height: 6400 / (ee.mapMaxZ - ee.mapMinZ),
            shapeSeed: Ae.nameKey
          }
        }
        const fe = this.quests.getNotificationSnapshot(),
          Ne = "completion" === (null === fe || void 0 === fe ? void 0 : fe.phase) && !GQ(fe.kind);
        if (Ae && !Ne) {
          const Qe = Math.hypot(...Ae.position.map(((Qe, je) => Qe - ee[je]))),
            le = Math.round(Qe),
            Me = "talk" === Ae.questMarkerIcon ? Math.min(1, Math.max(0, (10 - Qe) / 5)) : 0,
            ae = je.projectWorldPosToViewport(Ae.position),
            Re = ae && je.projectWorldPosToViewport([Ae.position[0], Ae.position[1] - 1, Ae.position[2]]);
          Ke.waypoint = {
            ...je.projectWorldPosToScreenPos(Ae.position),
            text: ae,
            nearness: Me * Me * (3 - 2 * Me),
            blockHeight: ae && Re ? Re.y - ae.y : null,
            name: this.translateCached(Ae.nameKey),
            nameKey: Ae.nameKey,
            markerIcon: Ae.questMarkerIcon ? HQ[Ae.questMarkerIcon] : "quest",
            popupToken: (null === fe || void 0 === fe ? void 0 : fe.waypointNameKey) === Ae.nameKey ? fe.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(le)),
            hint: "search" === Ae.questMarkerIcon && Math.hypot(Ae.position[0] - ee[0], Ae.position[2] - ee[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = Ke, this.display.render(Ke)
      }
      dispose() {
        this.sw = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const bQ = "skyblockSkillsView";
    class dQ extends re {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          je = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ee => ee,
          le = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          Me = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ee => ee;
        super(ee, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = Qe, this.translate = je, this.locale = le, this.itemName = Me, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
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
      setTranslator(ee, Qe, je) {
        this.translate = ee, Qe !== this.locale && (this.numberFormat = new Intl.NumberFormat(Qe)), this.locale = Qe, this.itemName = je, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(ee) {
        let Qe = this.skillText.get(ee);
        return Qe || (Qe = {
          label: this.translate(`skyblockGame:${ee}`),
          description: this.translate(`skyblockGame:${ee}Description`)
        }, this.skillText.set(ee, Qe)), Qe
      }
      sources(ee) {
        if ("mining" === ee || "fishing" === ee) return this.buildSources(ee);
        let Qe = this.sourceText.get(ee);
        return Qe || (Qe = this.buildSources(ee), this.sourceText.set(ee, Qe)), Qe
      }
      buildSources(ee) {
        const Qe = this.translate;
        return "exploration" === ee ? [Qe("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), Qe("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === ee ? [Qe("skyblockGame:logSource", {
          xp: this.number(AQ["Maple Log"])
        })] : "combat" === ee ? [Qe("skyblockGame:creatureKillSource"), Qe("skyblockGame:noEnvironmentalXp")] : "farming" === ee ? [Qe("skyblockGame:cropSource", {
          xp: this.number(NQ["Wheat|FreshlyGrown"])
        }), Qe("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), Qe("skyblockGame:noYoungCropXp")] : Object.entries("mining" === ee ? fQ : PQ).map((ee => {
          let [je, le] = ee;
          return Qe("skyblockGame:itemXpSource", {
            item: this.itemName(je),
            xp: this.number(le)
          })
        }))
      }
      number(ee) {
        return this.numberFormat.format(ee)
      }
      benefit(ee, Qe) {
        const je = RQ(ee, Qe);
        return this.translate(je.translationKey, {
          bonus: this.number(je.percent)
        })
      }
      WK(ee) {
        if (!this.sw) {
          if ("snapshot" === ee.kind) this.progress = ee.progress, this.pending.clear(), this.recent = null;
          else if ("award" === ee.kind && this.progress) {
            const {
              award: Qe
            } = ee;
            this.progress = {
              ...this.progress,
              [Qe.skill]: Qe.after
            };
            for (const [ee, le] of this.pending) le.skill === Qe.skill && this.pending.delete(ee);
            const je = Qe.after.level > Qe.before.level;
            this.recordGain(Qe.skill, Qe.amount, je ? ++this.nextLevelUpToken : null), je && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: Qe.skill,
              beforeLevel: Qe.before.level,
              level: Qe.after.level
            })
          } else {
            if ("rejectBlock" === ee.kind) return void this.rejectBlock(ee.position);
            if ("open" === ee.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(ee, Qe, je) {
        if (!this.progress || this.sw || je) return;
        const le = function(ee, Qe) {
          const je = ee.split("|")[0];
          return "Air" === Qe || Qe === `Barkless ${ee}` ? Object.hasOwn(AQ, je) ? {
            skill: "foraging",
            amount: AQ[je]
          } : "Air" !== Qe ? null : Object.hasOwn(fQ, ee) ? {
            skill: "mining",
            amount: fQ[ee]
          } : oQ(ee) ? {
            skill: "farming",
            amount: 10
          } : iQ(ee) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(NQ, ee) ? {
            skill: "farming",
            amount: NQ[ee]
          } : Object.hasOwn(Ce, ee) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(Qe, "Air");
        if (!le) return;
        const Me = ee.join(",");
        if (this.pending.has(Me)) return;
        const ae = this.predictedProgress(le.skill).totalXp + le.amount;
        Number.isSafeInteger(ae) && (this.pending.set(Me, {
          ...le,
          expires: this.now() + 2e3
        }), this.recordGain(le.skill, 0), this.emit())
      }
      rejectBlock(ee) {
        this.pending.delete(ee.join(",")) && this.emit()
      }
      IK() {
        if (this.sw) return;
        let ee = !1;
        for (const [Qe, je] of this.pending) je.expires <= this.now() && (this.pending.delete(Qe), ee = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, ee = !0), ee && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(ee, Qe) {
        var je, le;
        let Me = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const ae = (null === (je = this.recent) || void 0 === je ? void 0 : je.skill) === ee && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          Re = (null === (le = this.recent) || void 0 === le ? void 0 : le.skill) === ee && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: ee,
          confirmed: ae + Qe,
          expires: this.now() + 3e3,
          levelUpToken: null !== Me && void 0 !== Me ? Me : Re
        }
      }
      pendingXp(ee) {
        let Qe = 0;
        for (const je of this.pending.values()) je.skill === ee && (Qe += je.amount);
        return Qe
      }
      predictedProgress(ee) {
        const Qe = this.progress[ee],
          je = this.pendingXp(ee);
        return je ? YQ(Qe.totalXp + je, ee) : Qe
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var ee, Qe, je;
        const le = this.progress ? Ve.map((ee => {
            const Qe = this.predictedProgress(ee);
            return {
              ...this.text(ee),
              icon: mQ[ee],
              benefit: this.benefit(ee, Qe.level),
              sources: this.sources(ee),
              id: ee,
              selected: ee === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(Qe.level)
              }),
              xp: null === Qe.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(Qe.xpIntoLevel),
                target: this.number(Qe.xpForNextLevel)
              }),
              percent: null === Qe.xpForNextLevel ? 100 : Math.min(100, Qe.xpIntoLevel / Qe.xpForNextLevel * 100)
            }
          })) : [],
          Me = le.find((ee => {
            var Qe;
            return ee.id === (null === (Qe = this.recent) || void 0 === Qe ? void 0 : Qe.skill)
          })),
          ae = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: le,
          detail: null !== (ee = le.find((ee => ee.selected))) && void 0 !== ee ? ee : null,
          overallLevel: this.progress ? Ve.reduce(((ee, Qe) => ee + this.predictedProgress(Qe).level), 0) : null,
          hud: Me && ae > 0 ? {
            skill: Me,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(ae)
            }),
            levelUpToken: null !== (Qe = null === (je = this.recent) || void 0 === je ? void 0 : je.levelUpToken) && void 0 !== Qe ? Qe : null,
            colour: cQ(Me.id)
          } : null
        }
      }
    }
    const kQ = Math.max(1600, 600, 950) + 400,
      OQ = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      XQ = "skyblockQuestsView",
      xQ = "skyblockQuestNotificationView";
    class EQ extends re {
      constructor(ee, Qe, je) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          ae = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          Re = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          ne = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(ee, Me, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = Qe, this.translate = je, this.now = ae, this.locale = Re, this.publishNotification = ne, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var ee, Qe;
          this.selected = null !== (ee = null === (Qe = this.authoritative) || void 0 === Qe ? void 0 : Qe.trackedQuestId) && void 0 !== ee ? ee : null, this.show()
        }, this.select = ee => {
          this.selected = ee, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const ee = this.snapshot.detail;
          !this.sw && null !== ee && void 0 !== ee && ee.canTrack && (this.trackReplyDeadline = this.now() + le.e, this.requestTracking(ee.id), this.emit())
        }, this.viewDialogue = () => {
          const ee = this.snapshot.detail;
          var Qe;
          ee && (null === (Qe = this.onViewDialogue) || void 0 === Qe || Qe.call(this, ee.id))
        }, this.notifications = new SQ(ae, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var ee, Qe;
        return null !== (ee = null === (Qe = this.authoritative) || void 0 === Qe ? void 0 : Qe.trackedQuestId) && void 0 !== ee ? ee : null
      }
      notify(ee) {
        !this.sw && this.notifications.enqueue(ee) && this.emitNotification()
      }
      setNotificationsHeld(ee) {
        (this.notifications.setHeld(ee) || ee) && this.emitNotification()
      }
      IK() {
        var ee, Qe;
        if (this.sw) return;
        this.notifications.IK() && this.emitNotification();
        let je = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, je = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, je = !0);
        const le = VQ(this.authoritative);
        null !== le && void 0 !== le && null !== (ee = le.questClock) && void 0 !== ee && ee.running && this.clockText(le) !== (null === (Qe = this.snapshot.tracked) || void 0 === Qe ? void 0 : Qe.clock) && (je = !0), je && this.emit()
      }
      setTranslator(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = ee, this.locale = Qe, this.emitNotification(), this.emit()
      }
      WK(ee) {
        if (!this.sw)
          if ("completion" === ee.kind) this.notify(ee.questCompletion);
          else if ("landmark" === ee.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: ee.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === ee.kind) {
          var Qe, je, le;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: ee.npcNoteTitleKey,
            textKey: ee.npcNoteTextKey,
            params: null !== (Qe = ee.npcNoteParams) && void 0 !== Qe ? Qe : {},
            nameKeys: null !== (je = ee.npcNoteNameKeys) && void 0 !== je ? je : {},
            iconItem: null !== (le = ee.npcNoteIconItem) && void 0 !== le ? le : null
          })
        } else if ("open" === ee.kind) this.show();
        else if ("guidance" === ee.kind) this.waypoint = ee.waypoint, this.compassTarget = ee.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === ee.kind) {
          this.authoritative = ee.snapshot, this.notifications.IK() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const Qe = this.trackedStepPulse;
          this.updateTrackedStepPulse(ee.snapshot), this.emit(), this.trackedStepPulse > Qe && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.sw || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var ee;
        return null !== (ee = this.translateWithIcons) && void 0 !== ee ? ee : this.translate
      }
      clockText(ee) {
        const Qe = ee.questClock;
        if (!Qe) return null;
        const je = Qe.elapsedMs + (Qe.running ? this.now() - this.receivedAt : 0);
        return void 0 === Qe.countdownFromMs ? Te(je, !1) : Te(1e3 * Math.ceil(Math.max(0, Qe.countdownFromMs - je) / 1e3), !1)
      }
      updateTrackedStepPulse(ee) {
        var Qe, je, le;
        const Me = VQ(ee);
        if (!Me) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const ae = ee => Me.subquests.filter((Qe => ee(Qe.status))).map((ee => ee.id)),
          Re = ae((ee => "completed" === ee || "skipped" === ee)),
          ne = ae((ee => "locked" !== ee)),
          Ye = (null === (Qe = this.trackedSteps) || void 0 === Qe ? void 0 : Qe.questId) === Me.id && Me.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (Ye) {
          const ee = Re.filter((ee => !Ye.finished.has(ee))),
            Qe = ae((ee => "active" === ee || "ready" === ee)).filter((ee => !Ye.unlocked.has(ee)));
          ee.length > 0 && this.trackedStepPulse++, (ee.length > 0 || Qe.length > 0) && (this.trackedChange = {
            finished: new Set(ee),
            unlocked: new Set(Qe),
            expiresAt: this.now() + kQ
          })
        } else {
          var re;
          this.trackedStepPulse = (null === (re = this.trackedSteps) || void 0 === re ? void 0 : re.questId) === Me.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: Me.id,
          progress: Me.progress,
          finished: new Set([...null !== (je = null === Ye || void 0 === Ye ? void 0 : Ye.finished) && void 0 !== je ? je : [], ...Re]),
          unlocked: new Set([...null !== (le = null === Ye || void 0 === Ye ? void 0 : Ye.unlocked) && void 0 !== le ? le : [], ...ne])
        }
      }
      entry(ee, Qe) {
        var je, le;
        const Me = ee.id === (null === (je = this.authoritative) || void 0 === je ? void 0 : je.trackedQuestId),
          ae = null !== this.trackReplyDeadline,
          Re = this.questTextTranslator(),
          ne = ee.subquests.map((Qe => {
            var je, le, ae, ne, Ye, re;
            const oe = null !== (je = Qe.handInNpcName) && void 0 !== je ? je : ee.giverName,
              Ke = this.translate("skyblockGame:progress", {
                current: Qe.progress.toLocaleString(this.locale),
                target: Qe.target.toLocaleString(this.locale)
              }),
              ie = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: oe ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [Qe.status],
              Ae = "active" === Qe.status || "ready" === Qe.status;
            return {
              id: Qe.id,
              name: vQ(Re, Qe.nameKey, Qe.nameParams),
              description: vQ(Re, Qe.descriptionKey, Qe.descriptionParams),
              progress: Ke,
              status: Qe.status,
              statusLabel: ie ? this.translate(ie, {
                npc: oe
              }) : Ke,
              iconItem: Ae && null !== (le = Qe.questIconItem) && void 0 !== le ? le : null,
              barPercent: "active" === Qe.status && Qe.showsProgressBar ? Math.min(100, 100 * Qe.progress / Qe.target) : null,
              justFinished: Me && null !== (ae = null === (ne = this.trackedChange) || void 0 === ne ? void 0 : ne.finished.has(Qe.id)) && void 0 !== ae && ae,
              justUnlocked: Me && null !== (Ye = null === (re = this.trackedChange) || void 0 === re ? void 0 : re.unlocked.has(Qe.id)) && void 0 !== Ye && Ye
            }
          }));
        return {
          id: ee.id,
          name: vQ(Re, ee.nameKey, ee.nameParams),
          description: vQ(Re, ee.descriptionKey, ee.descriptionParams),
          progress: Qe ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: ee.progress.toLocaleString(this.locale),
            target: ee.target.toLocaleString(this.locale)
          }),
          completed: Qe,
          tracked: Me,
          selected: ee.id === this.selected,
          canTrack: !Qe && !Me && !ae,
          trackLabel: this.translate(Me ? "skyblockGame:trackingQuest" : ae ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== ee.id,
          subquests: ne,
          focusStep: null !== (le = ne.find((ee => null !== ee.barPercent))) && void 0 !== le ? le : null,
          clock: this.clockText(ee)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var ee, Qe, je, le, Me, ae, Re, ne, Ye, re;
        const oe = [...null !== (ee = null === (Qe = this.authoritative) || void 0 === Qe ? void 0 : Qe.active) && void 0 !== ee ? ee : [], ...null !== (je = null === (le = this.authoritative) || void 0 === le ? void 0 : le.completed) && void 0 !== je ? je : []];
        var Ke, ie, Ae, we;
        oe.some((ee => ee.id === this.selected)) || (this.selected = null !== (Ke = null !== (ie = null === (Ae = this.authoritative) || void 0 === Ae ? void 0 : Ae.trackedQuestId) && void 0 !== ie ? ie : null === (we = oe[0]) || void 0 === we ? void 0 : we.id) && void 0 !== Ke ? Ke : null);
        const fe = null !== (Me = null === (ae = this.authoritative) || void 0 === ae ? void 0 : ae.active.map((ee => this.entry(ee, !1)))) && void 0 !== Me ? Me : [];
        fe.sort(((ee, Qe) => Number(Qe.tracked) - Number(ee.tracked)));
        const Ne = null !== (Re = null === (ne = this.authoritative) || void 0 === ne ? void 0 : ne.completed.map((ee => this.entry(ee, !0)))) && void 0 !== Re ? Re : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: fe,
          completed: Ne,
          completedExpanded: this.completedExpanded,
          detail: null !== (Ye = [...fe, ...Ne].find((ee => ee.selected))) && void 0 !== Ye ? Ye : null,
          tracked: null !== (re = fe.find((ee => ee.tracked))) && void 0 !== re ? re : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function VQ(ee) {
      var Qe;
      return null !== (Qe = null === ee || void 0 === ee ? void 0 : ee.active.find((Qe => Qe.id === ee.trackedQuestId))) && void 0 !== Qe ? Qe : null
    }
    const uQ = "skyblockDungeonsView";
    class ZQ extends re {
      constructor(ee, Qe) {
        let je = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          le = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(ee, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = Qe, this.locale = je, this.requestEnter = le, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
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
            Qe = null === ee || void 0 === ee ? void 0 : ee.difficulties[this.pageIndex];
          void 0 !== Qe && null !== Qe.unlockedBoss && (this.close(), this.requestEnter(ee.id, Qe.difficulty))
        }
      }
      setTranslator(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = ee, this.locale = Qe, this.emit()
      }
      WK(ee) {
        var Qe, je;
        if (!this.sw) return "open" === ee.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== ee.kind ? "snapshot" === ee.kind && (this.authoritative = ee.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (Qe = null === (je = this.pickerEntry()) || void 0 === je ? void 0 : je.difficulties.length) && void 0 !== Qe ? Qe : 1) - 1)), null === ee.snapshot && this.open ? this.close() : this.emit()) : this.choose(ee.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(ee) {
        var Qe;
        const je = null === (Qe = this.authoritative) || void 0 === Qe ? void 0 : Qe.dungeons.find((Qe => Qe.id === ee));
        void 0 !== je ? this.open && this.pickerDungeonId === ee || (this.pickerDungeonId = ee, this.pageIndex = Math.max(0, je.difficulties.findLastIndex((ee => null !== ee.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${ee}`)
      }
      turnTo(ee) {
        var Qe, je;
        const le = null !== (Qe = null === (je = this.pickerEntry()) || void 0 === je ? void 0 : je.difficulties.length) && void 0 !== Qe ? Qe : 0;
        ee < 0 || ee >= le || ee === this.pageIndex || (this.pageIndex = ee, this.emit())
      }
      pickerEntry() {
        var ee, Qe;
        return null !== (ee = null === (Qe = this.authoritative) || void 0 === Qe ? void 0 : Qe.dungeons.find((ee => ee.id === this.pickerDungeonId))) && void 0 !== ee ? ee : null
      }
      difficulty(ee) {
        const Qe = ee.completions > 0,
          je = null === ee.bestMs ? null : Te(ee.bestMs);
        return {
          difficulty: ee.difficulty,
          label: this.translate(ze[ee.difficulty]),
          colour: Le[ee.difficulty],
          beaten: Qe,
          bestTime: je,
          completions: ee.completions,
          summary: Qe ? [null === je ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: je
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: ee.completions.toLocaleString(this.locale)
          })].filter((ee => null !== ee)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(ee) {
        const Qe = ee.difficulties.map((ee => this.difficulty(ee))),
          je = Qe.filter((ee => ee.beaten)).length;
        return {
          id: ee.id,
          name: this.translate(ee.nameKey),
          selected: ee.id === this.selected,
          beatenSummary: `${je} / ${Qe.length}`,
          difficulties: Qe
        }
      }
      picker() {
        const ee = this.pickerEntry();
        if (null === ee || 0 === ee.difficulties.length) return null;
        const Qe = ee.difficulties.map(((Qe, je) => {
          var le, Me, ae, Re;
          const ne = Qe.unlockedBoss,
            Ye = null === ne ? this.lockedHint(ee, je) : null;
          return {
            ...this.difficulty(Qe),
            unlocked: null !== ne,
            bossName: null === ne ? null : this.translate(ne.bossNameKey),
            bossMobType: null !== (le = null === ne || void 0 === ne ? void 0 : ne.bossMobType) && void 0 !== le ? le : null,
            bossMobVariation: null !== (Me = null === ne || void 0 === ne ? void 0 : ne.bossMobVariation) && void 0 !== Me ? Me : null,
            lockedHint: null !== (ae = null === Ye || void 0 === Ye ? void 0 : Ye.text) && void 0 !== ae ? ae : null,
            lockedHintHighlight: null !== (Re = null === Ye || void 0 === Ye ? void 0 : Ye.highlight) && void 0 !== Re ? Re : null,
            current: je === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(ee.nameKey),
          pages: Qe,
          page: Qe[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < Qe.length - 1
        }
      }
      lockedHint(ee, Qe) {
        var je, le, Me;
        if (0 === Qe && "number" === typeof ee.combatLevelLock) {
          const Qe = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: ee.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: Qe,
            colour: cQ("combat"),
            icon: mQ.combat
          })
        }
        const ae = null !== (je = null === (le = this.authoritative) || void 0 === le ? void 0 : le.dungeons) && void 0 !== je ? je : [],
          Re = Qe > 0 ? ee : null !== (Me = ae[ae.indexOf(ee) - 1]) && void 0 !== Me ? Me : null,
          ne = Qe > 0 ? ee.difficulties[Qe - 1] : null === Re || void 0 === Re ? void 0 : Re.difficulties[0];
        if (null === Re || void 0 === ne) return null;
        const Ye = this.translate(Re.nameKey);
        if (null === ne.unlockedBoss) return Re === ee ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, ne.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: Ye
        }, ne.difficulty);
        const re = this.translate(ne.unlockedBoss.bossNameKey);
        return Re === ee ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: re
        }, ne.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: re,
            dungeon: Ye
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(ee, Qe, je) {
        return this.hintHighlighting(ee, Qe, "difficulty", {
          name: this.translate(ze[je]),
          colour: Le[je],
          icon: null
        })
      }
      hintHighlighting(ee, Qe, je, le) {
        let {
          name: Me,
          colour: ae,
          icon: Re
        } = le;
        const ne = this.translate(ee, {
          ...Qe,
          [je]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(ee, {
            ...Qe,
            [je]: Me
          }),
          highlight: 2 === ne.length ? {
            before: ne[0],
            name: Me,
            after: ne[1],
            colour: ae,
            icon: Re
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var ee, Qe, je;
        const le = null !== (ee = null === (Qe = this.authoritative) || void 0 === Qe ? void 0 : Qe.dungeons) && void 0 !== ee ? ee : [];
        var Me, ae;
        le.some((ee => ee.id === this.selected)) || (this.selected = null !== (Me = null === (ae = le[0]) || void 0 === ae ? void 0 : ae.id) && void 0 !== Me ? Me : null);
        const Re = le.map((ee => this.entry(ee)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: Re,
          detail: null !== (je = Re.find((ee => ee.selected))) && void 0 !== je ? je : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const DQ = ["mining", "farming", "foraging", "fishing", "combat"],
      ej = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      Qj = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function jj() {
      for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
      return Qe.map(((ee, Qe) => ({
        amount: ee,
        coins: ej[Qe],
        xp: Qj[Qe]
      })))
    }
    const lj = jj(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      Mj = jj(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      aj = jj(50, 100, 250, 500, 1e3, 2500, 5e3),
      Rj = jj(25, 50, 100, 250, 500, 1e3),
      nj = jj(10, 25, 50, 100, 250, 500, 1e3),
      Yj = jj(1, 5, 10, 25, 50);

    function rj(ee, Qe) {
      return {
        id: ee,
        category: "fishing",
        item: Qe,
        drops: [Qe],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nj
      }
    }
    const oj = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: Mj
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: aj
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: aj
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: Rj
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: Rj
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: Mj
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: lj
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: lj
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: lj
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: aj
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: Mj
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: Mj
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: Mj
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: aj
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: aj
      }, rj("wheatfish", "Wheatfish"), rj("darter", "Darter"), rj("sunset_minnow", "Sunset Minnow"), rj("root_flounder", "Root Flounder"), rj("greenfin_loach", "Greenfin Loach"), rj("red_strongfish", "Red Strongfish"), rj("green_strongfish", "Green Strongfish"), rj("boomerang_fish", "Boomerang Fish"), rj("seahorse", "Seahorse"), rj("spined_stickleback", "Spined Stickleback"), rj("moon_strongfish", "Moon Strongfish"), rj("boulder_bass", "Boulder Bass"), rj("grass_snapper", "Grass Snapper"), rj("crystal_wheatfish", "Crystalized Wheatfish", Yj), rj("moonstone_pupfish", "Moonstone Pupfish", Yj), rj("reedglass_minnow", "Reedglass Minnow"), rj("mangrove_herring", "Mangrove Herring"), rj("mudline_perch", "Mudline Perch"), rj("coastal_mullet", "Coastal Mullet"), rj("reef_sardine", "Reef Sardine"), rj("root_perch", "Root Perch"), rj("driftwood_catfish", "Driftwood Catfish"), rj("aether_minnow", "Aether Minnow"), rj("needlefish", "Tri-Pointed Needlefish"), rj("threadfin_bream", "Threadfin Bream"), rj("mudbelly_tilapia", "Mudbelly Tilapia"), rj("rotslab_eel", "Rotslab Eel"), rj("polarflash_electron", "Polarflash Electron"), rj("mireback_carp", "Mireback Carp"), rj("blackwater_bream", "Blackwater Bream"), rj("stone_grouper", "Stone Grouper"), rj("shadeback_ray", "Shadeback Ray"), rj("glacial_silverfish", "Glacial Silverfish"), rj("hatchetfish", "Hatchetfish"), rj("moonlit_boomerang", "Moonlit Boomerang Fish"), rj("murkborne_ray", "Murkborne Ray"), rj("bamboo_catfish", "Bamboo Catfish"), rj("mossback_arapaima", "Mossback Arapaima"), rj("murk_stingray", "Murk Stingray"), rj("channel_sawfish", "Channel Sawfish"), rj("boned_sturgeon", "Boned Sturgeon"), rj("oarfish", "Oarfish"), rj("snakehead", "Snakehead", Yj), rj("eldertide_leviathan", "Eldertide Leviathan", Yj), rj("pithead", "Pithead"), rj("electric_eel", "Electric Eel"), rj("shadow_darter", "Shadow Darter"), rj("abyss_carp", "Abyss Carp"), rj("nomai_moray", "Nomai Moray"), rj("silver_dragonfish", "Silver Dragonfish"), rj("giant_moray", "Giant Moray"), rj("coelacanth", "Coelacanth", Yj), rj("frost_herring", "Frost Herring"), rj("permafrost_halibut", "Permafrost Halibut"), rj("glacial_lanternfish", "Glacial Lanternfish"), rj("frozen_grenadier", "Frozen Grenadier"), rj("blackfin_icefish", "Blackfin Icefish"), rj("moonfish", "Moonfish"), rj("alpha_strongfish", "Alpha Moon Strongfish"), rj("deep_lanternfish", "Deepwater Lanternfish", Yj), rj("pearlescent_moonfish", "Pearlescent Moonfish", Yj), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: Mj
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: Rj
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: Rj
      }],
      Kj = (new Map(oj.map((ee => [ee.id, ee]))), new Map),
      ij = new Map;
    for (const Wn of oj) {
      for (const [ee, Qe] of Object.entries(null !== (Aj = Wn.blocks) && void 0 !== Aj ? Aj : {})) {
        var Aj;
        Kj.set(ee, {
          collection: Wn,
          amount: Qe
        })
      }
      for (const ee of null !== (wj = Wn.drops) && void 0 !== wj ? wj : []) {
        var wj;
        ij.set(ee, Wn)
      }
    }

    function fj(ee, Qe) {
      let je = 0;
      for (; je < ee.tiers.length && Qe >= ee.tiers[je].amount;) je++;
      return je
    }
    const Nj = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function Pj(ee) {
      return Nj[ee - 1]
    }
    const mj = "skyblockCollectionsView";
    class pj extends re {
      constructor(ee, Qe) {
        let je = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          le = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ee => ee;
        super(ee, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = Qe, this.locale = je, this.itemName = le, this.counts = null, this.category = "mining", this.selected = oj[0].id, this.snapshot = {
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
      setTranslator(ee, Qe, je) {
        this.translate = ee, this.locale = Qe, this.itemName = je, this.emit()
      }
      WK(ee) {
        if (!this.sw)
          if ("collOpen" !== ee.kind) {
            (ee.collFull || null === this.counts) && (this.counts = new Map);
            for (const [Qe, je] of ee.collCounts) this.counts.set(Qe, je);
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
        const Qe = this.inCategory(this.category).map((ee => this.collectionView(ee))),
          je = oj.reduce(((ee, Qe) => ee + this.tierOf(Qe)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: DQ.map((ee => this.categoryView(ee))),
          collections: Qe,
          detail: null !== (ee = Qe.find((ee => ee.selected))) && void 0 !== ee ? ee : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(je)
          })
        }
      }
      categoryView(ee) {
        const Qe = this.inCategory(ee),
          je = Qe.reduce(((ee, Qe) => ee + this.tierOf(Qe)), 0),
          le = Qe.reduce(((ee, Qe) => ee + Qe.tiers.length), 0);
        return {
          id: ee,
          label: this.translate(`skyblockGame:${ee}`),
          icon: mQ[ee],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(je),
            target: this.number(le)
          }),
          selected: ee === this.category
        }
      }
      collectionView(ee) {
        var Qe, je;
        const le = null !== (Qe = this.counts.get(ee.id)) && void 0 !== Qe ? Qe : 0,
          Me = fj(ee, le),
          ae = null !== (je = ee.tiers[Me]) && void 0 !== je ? je : null,
          Re = 0 === Me ? 0 : ee.tiers[Me - 1].amount;
        return {
          id: ee.id,
          name: this.itemName(ee.item),
          icon: ee.item,
          selected: ee.id === this.selected,
          locked: 0 === le,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(le)
          }),
          tier: 0 === Me ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(Me),
          percent: null === ae ? 100 : Math.min(100, (le - Re) / (ae.amount - Re) * 100),
          progress: null === ae ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(le),
            target: this.number(ae.amount)
          }),
          nextReward: null === ae ? null : this.reward(ee, ae.coins, ae.xp)
        }
      }
      reward(ee, Qe, je) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(Qe),
          xp: this.number(je),
          skill: this.translate(`skyblockGame:${ee.category}`)
        })
      }
      tierLabel(ee) {
        return this.translate("skyblockGame:collectionTier", {
          tier: Pj(ee)
        })
      }
      tierOf(ee) {
        var Qe;
        return fj(ee, null !== (Qe = this.counts.get(ee.id)) && void 0 !== Qe ? Qe : 0)
      }
      inCategory(ee) {
        return oj.filter((Qe => Qe.category === ee))
      }
      number(ee) {
        return ee.toLocaleString(this.locale)
      }
    }
    const cj = "skyblockPortalTransitView",
      vj = "skyblockPortalArrival";
    class Sj {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.iK = ee, this.storage = Qe, this.now = je, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      WK(ee) {
        const Qe = {
          zoneNameKey: ee.transitZoneNameKey,
          variation: ee.transitZoneVariation,
          colour: ee.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(vj, Qe), this.show("departure", Qe.zoneNameKey, Qe.colour, ee.transitDurationMs, ee.transitDurationMs + 1500, (() => {
          this.storage.removeItem(vj)
        }))
      }
      resumeArrival(ee) {
        const Qe = this.storage.getItem(vj);
        this.storage.removeItem(vj), null === Qe || Qe.variation !== ee || this.now() - Qe.departedAt > 3e4 || this.show("arrival", Qe.zoneNameKey, Qe.colour, 3200, 2e4)
      }
      finishArrival(ee) {
        var Qe;
        "arrival" === (null === (Qe = this.view) || void 0 === Qe ? void 0 : Qe.phase) && this.view.token === ee && (this.clearTimer(), this.view = null, this.iK(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(ee, Qe, je, le, Me, ae) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: ee,
          zoneNameKey: Qe,
          colour: je,
          durationMs: le
        }, this.iK(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.iK(null), null === ae || void 0 === ae || ae()
        }), Me)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const hj = "skyblockDailyRewardView",
      Gj = "skyblockDailyRewardCoin";
    class Fj {
      constructor(ee, Qe, je, le) {
        let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          Re = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          ne = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          Ye = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.iK = ee, this.isBusy = Qe, this.holdQuestPopups = je, this.onHeldCoinsChanged = le, this.onCoinLanded = Me, this.onStarted = ae, this.onFinished = Re, this.onItemLanded = ne, this.now = Ye, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var ee, Qe;
        return null !== (ee = null === (Qe = this.playing) || void 0 === Qe ? void 0 : Qe.view) && void 0 !== ee ? ee : null
      }
      getHeldCoins() {
        var ee, Qe;
        let je = 0;
        for (const le of this.held) je += le.coins;
        return je - (null !== (ee = null === (Qe = this.playing) || void 0 === Qe ? void 0 : Qe.released) && void 0 !== ee ? ee : 0)
      }
      WK(ee) {
        "dailyRewardClaimed" !== ee.kind ? (this.queue.push(ee), this.IK()) : this.held.push({
          coins: ee.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      IK() {
        const ee = this.now();
        if (null === this.playing) return this.releaseUnshown(ee), void this.startNext(ee);
        const Qe = this.playing,
          je = ee - Qe.startedAt,
          le = Qe.view.flyingCoins,
          Me = function(ee, Qe) {
            let je = 0;
            for (; je < Qe && tj(je, Qe) <= ee;) je++;
            return je
          }(je, le);
        if (Me !== Qe.landed) {
          for (let ee = Me - Qe.landed > 2 ? Me - 1 : Qe.landed; ee < Me; ee++) this.onCoinLanded(ee, le);
          Qe.landed = Me, Qe.released = Math.round(Qe.view.coins * Me / le), this.onHeldCoinsChanged()
        }
        for (; Qe.itemsLanded < Qe.view.items.length && 2e3 + 160 * Qe.itemsLanded + 630 <= je;) this.onItemLanded(Qe.itemsLanded), Qe.itemsLanded++;
        je >= Qe.view.durationMs && (this.finish(), this.startNext(ee))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.iK(null)
      }
      startNext(ee) {
        if (0 === this.queue.length || this.isBusy()) return;
        const Qe = this.queue.shift();
        this.token++;
        const je = {
          token: this.token,
          day: Qe.dailyRewardDay,
          coins: Qe.dailyRewardCoins,
          items: Qe.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: Qe.dailyRewardDay === ge ? 24 : 14
        };
        this.playing = {
          view: je,
          startedAt: ee,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.iK(je), this.onStarted(je)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.iK(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(ee) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const Qe = this.held.length;
        this.held = this.held.filter((Qe => ee - Qe.receivedAt < 6e4)), this.held.length !== Qe && this.onHeldCoinsChanged()
      }
    }

    function gj(ee, Qe) {
      return 450 + 715 * ee / (Qe - 1)
    }

    function tj(ee, Qe) {
      return gj(ee, Qe) + 650
    }
    const Bj = "skyblockMailboxView";
    class zj {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.iK = ee, this.isBusy = Qe, this.onStarted = je, this.now = le, this.waiting = [], this.playing = null, this.token = 0, this.itemName = ee => ee
      }
      getSnapshot() {
        var ee, Qe;
        return null !== (ee = null === (Qe = this.playing) || void 0 === Qe ? void 0 : Qe.view) && void 0 !== ee ? ee : null
      }
      setItemName(ee) {
        this.itemName = ee
      }
      WK(ee) {
        this.waiting.push(...ee.mailLetters), this.IK()
      }
      IK() {
        const ee = this.now();
        null !== this.playing && ee - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.iK(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(ee)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.iK(null)
      }
      start(ee) {
        const Qe = this.waiting.slice(0, 3);
        this.token++;
        const je = {
          token: this.token,
          letters: Qe.map((ee => this.toView(ee))),
          more: this.waiting.length - Qe.length,
          durationMs: 4500 + 700 * Qe.length
        };
        this.waiting = [], this.playing = {
          view: je,
          startedAt: ee
        }, this.iK(je), this.onStarted(je)
      }
      toView(ee) {
        return {
          coins: ee.mailCoins,
          items: ee.mailItems.map((ee => {
            var Qe;
            return {
              itemName: ee.mailItemName,
              amount: ee.mailItemAmount,
              label: null !== (Qe = ee.mailItemLabel) && void 0 !== Qe ? Qe : this.itemName(ee.mailItemName)
            }
          })),
          reasonKey: ee.mailReasonKey,
          reasonParams: ee.mailReasonParams
        }
      }
    }
    const Lj = "skyblockQuestGraphView",
      Tj = "skyblockDevQuestJump";

    function Uj(ee) {
      if (0 === ee.length) return "";
      const Qe = [`M ${ee[0].x} ${ee[0].y}`];
      for (let le = 1; le < ee.length - 1; le++) {
        const je = ee[le + 1];
        Qe.push(`Q ${ee[le].x} ${ee[le].y} ${(ee[le].x+je.x)/2} ${(ee[le].y+je.y)/2}`)
      }
      const je = ee[ee.length - 1];
      return Qe.push(`L ${je.x} ${je.y}`), Qe.join(" ")
    }

    function qj(ee, Qe) {
      return ee < Qe ? `${ee}|${Qe}` : `${Qe}|${ee}`
    }
    class Jj extends re {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          Re = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          ne = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(ee, je, le), this.translate = Qe, this.requestJump = Me, this.requestArrive = ae, this.storage = Re, this.now = ne, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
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
      WK(ee) {
        if (!this.sw)
          if ("graph" !== ee.kind) {
            if ("jumping" === ee.kind) {
              const Qe = {
                questId: ee.graphQuestId,
                variation: ee.graphVariation,
                completes: ee.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(Tj, Qe)
            }
          } else {
            const Qe = ++this.graphCount;
            je.e(144).then((() => je(8446))).then((je => {
              let {
                default: le
              } = je;
              this.sw || Qe !== this.graphCount || (this.layout = function(ee, Qe, je) {
                var le, Me;
                const ae = new ee.graphlib.Graph;
                ae.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), ae.setDefaultEdgeLabel((() => ({})));
                const Re = new Set;
                for (const oe of Qe) Re.add(oe.graphQuestId), ae.setNode(oe.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const ne = je.filter((ee => Re.has(ee.graphFromId) && Re.has(ee.graphToId) && ee.graphFromId !== ee.graphToId)),
                  Ye = new Map;
                for (const oe of [...ne].sort(((ee, Qe) => Number("awaits" === ee.graphEdgeKind) - Number("awaits" === Qe.graphEdgeKind)))) {
                  const ee = qj(oe.graphFromId, oe.graphToId);
                  Ye.has(ee) || (Ye.set(ee, oe), ae.setEdge(oe.graphFromId, oe.graphToId))
                }
                ee.layout(ae);
                const re = ae.graph();
                return {
                  width: Math.ceil(null !== (le = re.width) && void 0 !== le ? le : 0),
                  height: Math.ceil(null !== (Me = re.height) && void 0 !== Me ? Me : 0),
                  nodes: Qe.map((ee => {
                    var Qe, je;
                    const le = ae.node(ee.graphQuestId);
                    return {
                      node: ee,
                      left: (null !== (Qe = le.x) && void 0 !== Qe ? Qe : 0) - 95,
                      top: (null !== (je = le.y) && void 0 !== je ? je : 0) - 26
                    }
                  })),
                  edges: ne.map((ee => {
                    var Qe;
                    const je = Ye.get(qj(ee.graphFromId, ee.graphToId)),
                      le = null !== (Qe = ae.edge(je.graphFromId, je.graphToId).points) && void 0 !== Qe ? Qe : [];
                    return {
                      edge: ee,
                      key: `${ee.graphFromId}|${ee.graphToId}|${ee.graphEdgeKind}`,
                      path: Uj(je.graphFromId === ee.graphFromId ? le : [...le].reverse())
                    }
                  })),
                  plans: new Map(Qe.map((ee => [ee.graphQuestId, new Set([ee.graphQuestId, ...ee.graphPlanIds])])))
                }
              }(le, ee.graphNodes, ee.graphEdges), this.show())
            })).catch((ee => {
              console.error("The quest graph could not be laid out", ee)
            }))
          }
      }
      resumeJump(ee) {
        const Qe = this.storage.getItem(Tj);
        this.storage.removeItem(Tj), null === Qe || Qe.variation !== ee || this.now() - Qe.departedAt > 6e4 || this.requestArrive(Qe.questId, Qe.completes)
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
        var ee, Qe;
        return null !== (ee = null === this.hoveredId || null === (Qe = this.layout) || void 0 === Qe ? void 0 : Qe.plans.get(this.hoveredId)) && void 0 !== ee ? ee : new Set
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
        const Qe = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: ee.width,
          height: ee.height,
          nodes: ee.nodes.map((ee => {
            let {
              node: je,
              left: le,
              top: Me
            } = ee;
            return {
              id: je.graphQuestId,
              name: this.translate(je.graphNameKey),
              detail: null === je.graphGiverName ? je.graphZoneId : `${je.graphGiverName} \xb7 ${je.graphZoneId}`,
              state: je.graphState,
              left: le,
              top: Me,
              inPlan: Qe.has(je.graphQuestId),
              hovered: je.graphQuestId === this.hoveredId
            }
          })),
          edges: ee.edges.map((ee => {
            let {
              edge: je,
              key: le,
              path: Me
            } = ee;
            return {
              key: le,
              kind: je.graphEdgeKind,
              path: Me,
              inPlan: Qe.has(je.graphFromId) && Qe.has(je.graphToId)
            }
          })),
          planning: Qe.size > 0
        }
      }
    }
    var Wj = je(40856);
    const Cj = 250,
      yj = 2150,
      Ij = -2.8,
      Hj = 2.2,
      sj = -27,
      bj = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      dj = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      kj = Math.round(50 + 1e3 * (dj.delay + dj.period / 2)),
      Oj = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      Xj = Array.from({
        length: 26
      }, ((ee, Qe) => {
        const je = 2.39996 * Qe,
          le = .5 + .618034 * Qe % 1 * .23,
          Me = Qe % 3 !== 2;
        return {
          rune: Me ? Oj[7 * Qe % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(je)*le).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(je)*le).toFixed(3)})`,
            "--spin": 40 * (Qe % 5 - 2) + "deg",
            "--size": (Me ? 1 + Qe % 4 * .2 : .3 + Qe % 2 * .15) + "rem",
            "--duration": `${(1.8+7*Qe%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*Qe%3).toFixed(2)}s`
          }
        }
      }));

    function xj(ee, Qe) {
      return Array.from({
        length: 30 + 3 * ee + (Qe ? 10 : 0)
      }, ((ee, Qe) => {
        const je = Qe < 4,
          le = je ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          Me = je ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          ae = je ? 2.2 : .6 + Math.random(),
          Re = je ? .3 : Math.random() < .5 ? .16 : .24,
          ne = je ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": le,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${Me.toFixed(2)}rem`,
          "--length": `${ae.toFixed(2)}rem`,
          "--width": `${Re}rem`,
          "--duration": `${Math.round(ne)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function Ej(ee) {
      let {
        zeta: Qe,
        period: je
      } = ee;
      const le = 2 * Math.PI / je;
      return {
        w: le,
        decay: Qe * le / Math.sqrt(1 - Qe * Qe)
      }
    }
    let Vj = !1;

    function uj() {
      if (Vj) return;
      Vj = !0;
      const ee = document.createElement("style");
      ee.textContent = function() {
        const ee = Ej(bj),
          Qe = Ej(dj),
          je = Qe => Math.exp(-ee.decay * Qe) * Math.sin(ee.w * Qe),
          le = je(Math.atan(ee.w / ee.decay) / ee.w),
          Me = .25,
          ae = 2.15,
          Re = Math.round(215),
          ne = [];
        for (let Ye = 0; Ye <= Re; Ye++) {
          const ee = Ye / Re * ae;
          let re = Math.sin(Math.min(ee, Me) / Me * Math.PI / 2) ** 2,
            oe = 0,
            Ke = 1,
            ie = 1 - .2 * re,
            Ae = 1;
          if (ee >= Me) {
            const Re = ee - Me,
              ne = Math.max(0, Re - .05);
            re = Math.exp(-ne / .05), oe = je(ne + bj.lead * (1 - Math.exp(-ne / bj.rush))) / le;
            const Ye = ne - dj.delay,
              we = Ye <= 0 ? 0 : 1 - Math.exp(-Qe.decay * Ye) * (Math.cos(Qe.w * Ye) + Qe.decay / Qe.w * Math.sin(Qe.w * Ye)),
              fe = Math.max(0, (ee - 1.77) / (ae - 1.77));
            Ke = (1 + (dj.to - 1) * we) * (1 + .08 * fe), ie = 1.1 + 1.5 * Math.exp(-Re / .07) + .3 * Math.exp(-(((1e3 * Re - kj) / 100) ** 2)) + .8 * fe, Ae = 1 - fe ** 1.5
          }
          const we = .15 * re + Ij * oe,
            fe = -.1 * re + Hj * oe,
            Ne = 3 * re + sj * oe;
          ne.push(`${(Ye/Re*100).toFixed(3)}% { opacity: ${Ae.toFixed(3)}; transform: translate(${we.toFixed(3)}rem, ${fe.toFixed(3)}rem) rotate(${Ne.toFixed(2)}deg) scale(${Ke.toFixed(3)}); filter: brightness(${ie.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${ne.join(" ")} }`
      }(), document.head.append(ee)
    }
    const Zj = "skyblockForgeView",
      Dj = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class el extends re {
      constructor(ee, Qe, je, Me, ae) {
        super(ee, je, Me), this.translate = Qe, this.requestForge = ae, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (ee, Qe) => {
          var je, le;
          null !== this.forging || (null !== (je = this.owned[(0, Wj.s)(Qe, ee)]) && void 0 !== je ? je : 0) <= 0 || (this.selected[ee] = this.selected[ee] === Qe ? null : Qe, this.status = null, null === (le = this.onPartSelected) || void 0 === le || le.call(this), this.emit())
        }, this.forge = ee => {
          var Qe, je;
          const Me = this.selectedParts();
          if (null === Me || this.awaitingReply || null !== this.forging || !this.open) return;
          const ae = (0, Wj.q)(Me);
          if (null === ae || ae.coalCost > this.coal) return;
          const Re = this.preview(ae),
            ne = null !== (Qe = null === (je = this.onForgeStarted) || void 0 === je ? void 0 : je.call(this, Re.tier, Re.named, ee)) && void 0 !== Qe ? Qe : () => {};
          if (this.dropArrival(), ee) {
            const ee = {
              id: ++this.forgeId,
              preview: Re,
              timers: [],
              stopSounds: ne,
              landed: !1,
              reply: null
            };
            ee.timers.push(setTimeout((() => {
              ee.landed = !0, null !== ee.reply && (this.apply(ee.reply), ee.reply = null, this.emit())
            }), Cj), setTimeout((() => {
              this.finishForge(ee)
            }), yj)), this.forging = ee
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), le.e), this.emit(), this.requestForge(Me)
        }, this.snapshot = this.buildSnapshot()
      }
      WK(ee) {
        var Qe;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ee.forgeMessageKind) return this.dropForge(), this.apply(ee), this.status = null, this.show(), void(null === (Qe = this.onOpened) || void 0 === Qe || Qe.call(this));
        const je = this.forging;
        if (null !== je && null !== ee.forgeRefusalKey) this.dropForge();
        else if (null !== je && !je.landed) return void(je.reply = ee);
        this.apply(ee), this.emit()
      }
      apply(ee) {
        if (this.owned = ee.forgeOwnedParts, this.coal = ee.forgeCoalOwned, this.keepSelectionOwned("open" === ee.forgeMessageKind), null !== ee.forgeForgedSwordId) {
          var Qe;
          const je = (0, Wj.q)(ee.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (Qe = null === je || void 0 === je ? void 0 : je.displayName) && void 0 !== Qe ? Qe : ""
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
        var Qe;
        this.forging = null;
        const je = this.selectedParts(),
          le = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: ee.id,
          sameSword: null !== je && (null === (Qe = (0, Wj.q)(je)) || void 0 === Qe ? void 0 : Qe.displayName) === ee.preview.name,
          timer: le
        }, this.emit()
      }
      dropForge() {
        const ee = this.forging;
        if (null !== ee) {
          this.forging = null;
          for (const Qe of ee.timers) clearTimeout(Qe);
          ee.stopSounds(), null !== ee.reply && this.apply(ee.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var ee, Qe, je;
        const le = this.selectedParts(),
          Me = null === le ? null : (0, Wj.q)(le),
          ae = null !== (ee = null === (Qe = this.forging) || void 0 === Qe ? void 0 : Qe.preview) && void 0 !== ee ? ee : null === Me ? null : this.preview(Me);
        return {
          enabled: this.received,
          open: this.open,
          slots: Wj.m.map((ee => ({
            kind: ee,
            label: this.translate(Dj[ee]),
            parts: this.partsFor(ee)
          }))),
          coalOwned: this.coal,
          preview: ae,
          unformedSword: Wj.k[null !== (je = this.selected.Blade) && void 0 !== je ? je : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((ee => ee > 0)),
          canForge: null !== ae && !ae.coalShort && !this.awaitingReply && null === this.forging,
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
        const Qe = [];
        for (const le of Wj.g) {
          var je;
          const Me = (0, Wj.s)(le, ee),
            ae = null !== (je = this.owned[Me]) && void 0 !== je ? je : 0;
          ae > 0 && Qe.push({
            material: le,
            itemName: Me,
            owned: ae,
            selected: this.selected[ee] === le,
            placeholder: !1
          })
        }
        if (0 === Qe.length) {
          const je = Wj.g[0];
          Qe.push({
            material: je,
            itemName: (0, Wj.s)(je, ee),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return Qe
      }
      stats(ee) {
        const Qe = [{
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
        return ee.reachBonus > 0 && Qe.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${ee.reachBonus.toFixed(1)}`,
          better: !0
        }), ee.damageReduction > 0 && Qe.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*ee.damageReduction)}%`,
          better: !0
        }), Qe
      }
      selectedParts() {
        const {
          Blade: ee,
          Guard: Qe,
          Handle: je
        } = this.selected;
        return null === ee || null === Qe || null === je ? null : {
          blade: ee,
          guard: Qe,
          handle: je
        }
      }
      keepSelectionOwned(ee) {
        for (const je of Wj.m) {
          var Qe;
          const le = this.selected[je];
          if (null !== le && (null !== (Qe = this.owned[(0, Wj.s)(le, je)]) && void 0 !== Qe ? Qe : 0) > 0) continue;
          if (!ee) {
            this.selected[je] = null;
            continue
          }
          const Me = [...Wj.g].reverse().find((ee => {
            var Qe;
            return (null !== (Qe = this.owned[(0, Wj.s)(ee, je)]) && void 0 !== Qe ? Qe : 0) > 0
          }));
          this.selected[je] = null !== Me && void 0 !== Me ? Me : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const Ql = "skyblockSmugglerView",
      jl = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class ll extends re {
      constructor(ee, Qe, je, Me, ae) {
        super(ee, je, Me), this.translate = Qe, this.requestBuy = ae, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = ee => ee, this.onBought = null, this.buy = ee => {
          const Qe = this.deals[ee];
          void 0 !== Qe && !this.awaitingReply && this.open && !this.soldOut.has(ee) && this.canAfford(Qe) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), le.e), this.emit(), this.requestBuy(this.day, ee))
        }, this.snapshot = this.buildSnapshot()
      }
      WK(ee) {
        if (this.received = !0, this.day = ee.smugglerDay, this.deals = ee.smugglerDeals, this.rivets = ee.smugglerRivetsOwned, this.crests = ee.smugglerCrestsOwned, this.soldOut = new Set(ee.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + ee.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ee.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = ee.smugglerBoughtSlot, null !== ee.smugglerBoughtSlot) {
          var Qe, je;
          const le = this.deals[ee.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === le ? "" : this.dealName(le),
              amount: String(null !== (Qe = null === le || void 0 === le ? void 0 : le.smugglerDealAmount) && void 0 !== Qe ? Qe : 0)
            }
          }, this.boughtCount++, null === (je = this.onBought) || void 0 === je || je.call(this)
        } else null !== ee.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: ee.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(ee, Qe, je) {
        this.translate = ee, void 0 !== je && (this.itemName = je), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(ee) {
        if (null !== ee.smugglerDealUniqueName) return ee.smugglerDealUniqueName;
        const Qe = jl[ee.smugglerDealItem];
        return void 0 === Qe ? this.itemName(ee.smugglerDealItem) : this.translate(Qe)
      }
      canAfford(ee) {
        return ee.smugglerDealRivets <= this.rivets && ee.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((ee, Qe) => ({
            slot: Qe,
            itemName: ee.smugglerDealItem,
            displayName: this.dealName(ee),
            enchantmentTier: ee.smugglerDealEnchantmentTier,
            amount: ee.smugglerDealAmount,
            rivets: ee.smugglerDealRivets,
            crests: ee.smugglerDealCrests,
            soldOut: this.soldOut.has(Qe),
            justBought: this.boughtSlot === Qe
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
    const Ml = "skyblockPassageView",
      al = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function Rl(ee, Qe) {
      return ee(al[Qe])
    }

    function nl(ee, Qe, je, le) {
      const Me = Math.ceil((je - le) / 864e5),
        ae = Rl(ee, Qe);
      return Me > 1 ? ee("skyblockGame:passageNextDays", {
        phase: ae,
        days: String(Me)
      }) : ee("skyblockGame:passageNextSoon", {
        phase: ae
      })
    }
    class Yl extends re {
      constructor(ee, Qe, je, le) {
        let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(ee, je, le), this.translate = Qe, this.now = Me, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = ee => ee, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      WK(ee) {
        this.message = ee, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(ee, Qe, je) {
        this.translate = ee, void 0 !== je && (this.itemName = je), this.emit()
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
          phaseName: Rl(this.translate, ee.passagePhase),
          visitors: ee.passageVisitors.map((ee => this.describe(ee))),
          resting: this.describe(ee.passageResting),
          nextPhase: ee.passageNextPhase,
          next: nl(this.translate, ee.passageNextPhase, ee.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const rl = "skyblockKeepersChairView";
    class ol extends re {
      constructor(ee, Qe, je, Me, ae) {
        let Re = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(ee, je, Me), this.translate = Qe, this.requestAim = ae, this.now = Re, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = ee => ee, this.aim = ee => {
          !this.awaitingReply && this.open && this.atChair && ee !== this.favoured && (null === ee || this.islands.some((Qe => Qe.keepersChairIslandId === ee && Qe.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), le.e), this.emit(), this.requestAim(ee))
        }, this.snapshot = this.buildSnapshot()
      }
      WK(ee) {
        var Qe, je;
        this.received = !0;
        const le = this.favoured,
          Me = this.atChair;
        var ae;
        return this.islands = ee.keepersChairIslands, this.favoured = ee.keepersChairFavoured, this.passage = null !== (Qe = ee.keepersChairPassage) && void 0 !== Qe ? Qe : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (je = ee.keepersChairAtChair) || void 0 === je || je, "place" === ee.keepersChairMessageKind ? (!Me && this.atChair && "refused" === (null === (ae = this.status) || void 0 === ae ? void 0 : ae.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ee.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== ee.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: ee.keepersChairRefusalKey,
          island: null
        } : this.favoured !== le && (this.status = null === this.favoured ? {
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
      setTranslator(ee, Qe, je) {
        this.translate = ee, void 0 !== je && (this.itemName = je), this.emit()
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
      islandName(ee) {
        const Qe = this.islands.find((Qe => Qe.keepersChairIslandId === ee));
        return void 0 === Qe ? ee : this.translate(Qe.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const ee = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          Qe = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((ee => {
            const Qe = ee.keepersChairFeaturedFish;
            return {
              id: ee.keepersChairIslandId,
              name: this.translate(ee.keepersChairIslandNameKey),
              relit: ee.keepersChairIslandRelit,
              featuredFish: null === Qe ? null : {
                itemName: Qe,
                displayName: this.itemName(Qe)
              },
              favoured: ee.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === ee ? null : {
            tone: ee.tone,
            text: this.translate(ee.key, null === ee.island ? void 0 : {
              island: this.islandName(ee.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === Qe ? null : {
            phase: Qe.keepersChairPassagePhase,
            phaseName: Rl(this.translate, Qe.keepersChairPassagePhase),
            nextPhase: Qe.keepersChairPassageNextPhase,
            next: nl(this.translate, Qe.keepersChairPassageNextPhase, Qe.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const Kl = "skyblockReachLogView",
      il = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      Al = "Caught Fish",
      wl = [1, 2, 4];

    function fl(ee, Qe) {
      return ee.map((ee => ({
        ...ee,
        reachLogPageFish: ee.reachLogPageFish.map((ee => ({
          ...ee,
          reachLogFishFresh: Qe(ee)
        })))
      })))
    }
    class Nl extends re {
      constructor(ee, Qe, je, Me, ae) {
        super(ee, je, Me), this.translate = Qe, this.requestOpen = ae, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = ee => ee, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), le.e), this.emit(), this.requestOpen()))
        }, this.selectPage = ee => {
          this.pages.some((Qe => Qe.reachLogIslandId === ee)) && (this.selected = ee, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      WK(ee) {
        if (this.received = !0, "status" === ee.reachLogMessageKind) return !0 === ee.reachLogNews && this.markNews(), this.serverFresh = ee.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const Qe = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== ee.reachLogMessageKind)
          if (this.pageViews = null, this.pages = fl(ee.reachLogPages, (ee => ee.reachLogFishFresh || this.heldFresh.has(ee.reachLogFishItem))), this.letGoShown = ee.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, Qe) this.showPages();
          else {
            for (const ee of this.pages)
              for (const Qe of ee.reachLogPageFish) Qe.reachLogFishFresh && this.heldFresh.add(Qe.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(ee, Qe, je) {
        this.translate = ee, this.pageViews = null, void 0 !== je && (this.itemName = je), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = fl(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var ee, Qe, je, le;
        const Me = this.pages.find((ee => ee.reachLogPageFish.some((ee => ee.reachLogFishFresh))));
        if (void 0 !== Me) return Me.reachLogIslandId;
        if (null !== this.selected && this.pages.some((ee => ee.reachLogIslandId === this.selected))) return this.selected;
        return null !== (ee = null !== (Qe = null === (je = this.pages.filter((ee => ee.reachLogIslandAwake)).at(-1)) || void 0 === je ? void 0 : je.reachLogIslandId) && void 0 !== Qe ? Qe : null === (le = this.pages[0]) || void 0 === le ? void 0 : le.reachLogIslandId) && void 0 !== ee ? ee : null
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
        return this.pages.map((ee => {
          var Qe;
          return {
            id: ee.reachLogIslandId,
            name: this.translate(ee.reachLogIslandNameKey),
            awake: ee.reachLogIslandAwake,
            gold: ee.reachLogPageGold,
            caught: ee.reachLogPageFish.filter((ee => ee.reachLogFishCaught && !ee.reachLogFishVisitor)).length,
            total: ee.reachLogPageFish.filter((ee => !ee.reachLogFishVisitor)).length,
            fish: ee.reachLogPageFish.map((ee => {
              const Qe = ee.reachLogFishBestKg;
              return {
                itemName: ee.reachLogFishItem,
                name: ee.reachLogFishCaught ? this.itemName(ee.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: ee.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / ee.reachLogFishChance))
                }),
                best: ee.reachLogFishCaught ? null === Qe ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: Qe.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: ee.reachLogFishMarks,
                ribbons: wl.map((Qe => 0 !== (ee.reachLogFishRibbons & Qe))),
                glimmer: 0 !== (8 & ee.reachLogFishRibbons),
                halo: 0 !== (32 & ee.reachLogFishRibbons),
                fresh: ee.reachLogFishFresh,
                visitor: ee.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (Qe = ee.reachLogPageReturner) && void 0 !== Qe ? Qe : null)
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
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const Pl = "skyblockLampLightView";
    class ml {
      constructor(ee, Qe, je) {
        this.iK = ee, this.translate = Qe, this.requestCommand = je, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.sw = !1, this.getSnapshot = () => this.snapshot, this.setRelease = ee => {
          ee ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = ee => {
          this.send("buy", ee)
        }, this.socket = ee => {
          this.send("socket", null !== ee && void 0 !== ee ? ee : qe)
        }, this.wearTint = ee => {
          this.send("tint", null !== ee && void 0 !== ee ? ee : qe)
        }, this.setSituation = ee => {
          this.situation = ee, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      WK(ee) {
        if (this.message = ee, null !== ee.lampLightShop && (this.shop = ee.lampLightShop), "open" === ee.lampLightKind && (this.refusalKey = null), "reply" === ee.lampLightKind) {
          var Qe, je;
          const ae = ee.lampLightReplyTag,
            Re = null !== ae && ae === (null === (Qe = this.pendingOff) || void 0 === Qe ? void 0 : Qe.tag);
          var le, Me;
          if (Re ? this.settleOff() : null !== ae && ae === (null === (je = this.pending) || void 0 === je ? void 0 : je.tag) && this.settleReply(), this.refusalKey = ee.lampLightRefusalKey, null !== ee.lampLightBought && !Re) this.sparkle = {
            id: ee.lampLightBought,
            count: (null !== (le = null === (Me = this.sparkle) || void 0 === Me ? void 0 : Me.count) && void 0 !== le ? le : 0) + 1
          }
        }
        ee.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === ee.lampLightKind && (this.lastGained = ee.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(ee) {
        ee !== this.atChair && (this.atChair = ee, ee && (this.refusalKey = null), this.emit())
      }
      setTranslator(ee, Qe) {
        this.translate = ee, this.locale = null !== Qe && void 0 !== Qe ? Qe : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.sw = !0
      }
      send(ee, Qe) {
        var je;
        null === this.pending && "ready" === (null === (je = this.message) || void 0 === je ? void 0 : je.lampLightStatus) && this.atChair && (this.pending = this.request(ee, Qe, (() => {
          this.pending = null
        })), this.emit())
      }
      request(ee, Qe, je) {
        const Me = ++this.lastTag,
          ae = setTimeout((() => {
            je(), this.emit()
          }), le.e);
        return this.requestCommand({
          lampLightVerb: ee,
          lampLightChoice: Qe,
          lampLightCommandTag: Me
        }), {
          tag: Me,
          timeout: ae
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.sw || (this.snapshot = this.buildSnapshot(), this.iK(this.snapshot))
      }
      formatLight(ee) {
        return Math.floor(ee).toLocaleString(this.locale)
      }
      formatPercent(ee) {
        const Qe = 100 * ee;
        return Qe >= 10 ? Math.round(Qe).toLocaleString(this.locale) : Qe.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(ee, Qe) {
        if ("bite" === ee) return this.translate("skyblockGame:lampLightBite", {
          seconds: (Qe.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === ee) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(Qe.lampLightRareChance)
        });
        if ("notice" === ee) return null === Qe.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(Qe.lampLightNoticeChance)
        });
        const je = "meter" === ee ? Qe.lampLightMeterCatches : Qe.lampLightBloomCatches;
        return null === je ? null : this.translate("meter" === ee ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(je))
        })
      }
      oddsLines(ee, Qe) {
        const je = (ee, Qe) => {
            var je;
            return null !== (je = {
              bite: Qe.lampLightBiteMs,
              rare: Qe.lampLightRareChance,
              meter: Qe.lampLightMeterCatches,
              bloom: Qe.lampLightBloomCatches,
              notice: Qe.lampLightNoticeChance
            } [ee]) && void 0 !== je ? je : 0
          },
          le = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          Me = [];
        for (const ae of ["bite", "rare", "meter", "bloom", "notice"]) {
          const Re = this.formatOdds(ae, ee),
            ne = this.formatOdds(ae, Qe);
          if (null === Re || null === ne || "bite" !== ae && "rare" !== ae && Re === ne) continue;
          const Ye = je(ae, Qe) - je(ae, ee),
            re = le[ae] ? Ye < 0 : Ye > 0;
          Me.push({
            label: ae,
            before: Re,
            after: ne,
            tone: Re === ne ? "same" : re ? "better" : "worse"
          })
        }
        return Me
      }
      charmView(ee, Qe, je) {
        const le = ee.lampLightCharmId.charAt(0).toUpperCase() + ee.lampLightCharmId.slice(1),
          Me = "bloom" === this.situation;
        return {
          id: ee.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${le}`),
          effect: this.translate(`skyblockGame:lampLightCharm${le}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(ee.lampLightCharmCost)
          }),
          owned: ee.lampLightCharmOwned,
          affordable: je >= ee.lampLightCharmCost,
          socketed: Qe.lampLightSocketed === ee.lampLightCharmId,
          lines: this.oddsLines(Me ? Qe.lampLightBareBloom : Qe.lampLightBareOpen, Me ? ee.lampLightCharmBloom : ee.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var ee, Qe, je, le;
        const Me = this.message,
          ae = "ready" === (null === Me || void 0 === Me ? void 0 : Me.lampLightStatus) ? this.shop : null,
          Re = null !== (ee = null === Me || void 0 === Me ? void 0 : Me.lampLightBalance) && void 0 !== ee ? ee : 0,
          ne = this.atChair,
          Ye = "loading" === (null === Me || void 0 === Me ? void 0 : Me.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === Me || void 0 === Me ? void 0 : Me.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          re = "ready" !== (null === Me || void 0 === Me ? void 0 : Me.lampLightStatus) || ne ? null !== (Qe = this.refusalKey) && void 0 !== Qe ? Qe : Ye : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== Me && "locked" !== Me.lampLightStatus,
          status: null !== (je = null === Me || void 0 === Me ? void 0 : Me.lampLightStatus) && void 0 !== je ? je : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(Re)
          }),
          releasing: null !== (le = null === Me || void 0 === Me ? void 0 : Me.lampLightReleasing) && void 0 !== le && le,
          gained: null === Me || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === Me || void 0 === Me ? void 0 : Me.lampLightStatus) && ne && null === this.pending,
          situation: this.situation,
          shop: null === ae ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: ae.lampLightOddsRod,
              island: this.translate(ae.lampLightIslandNameKey)
            }),
            heldRod: null !== ae.lampLightHeldRod,
            charms: ae.lampLightCharms.map((ee => this.charmView(ee, ae, Re))),
            tints: ae.lampLightTints.map((ee => {
              const Qe = ee.lampLightTintId,
                [je, le, Me] = ee.lampLightTintColour;
              return {
                id: Qe,
                name: this.translate(`skyblockGame:lampLightTint${Qe.charAt(0).toUpperCase()}${Qe.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(ee.lampLightTintCost)
                }),
                owned: ee.lampLightTintOwned,
                affordable: Re >= ee.lampLightTintCost,
                wearing: ae.lampLightTint === Qe,
                colour: `rgb(${je}, ${le}, ${Me})`
              }
            })),
            wearingIslandColours: null === ae.lampLightTint
          },
          notice: null === re ? null : this.translate(re),
          sparkle: this.sparkle
        }
      }
    }
    const pl = "skyblockMagmawardView";
    class cl {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.iK = ee, this.now = Qe, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = se.map((() => 0)), this.wornAt = se.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      WK(ee) {
        var Qe, je;
        const le = se.map(((Qe, je) => !0 === ee.magmawardPiecesWorn[je]));
        if (!le.includes(!0)) return this.snapshot = null, void this.iK(null);
        const Me = this.now(),
          ae = this.snapshot;
        null === ae && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const Re = ee.magmawardFuelCarried,
          ne = !le.includes(!1);
        let Ye = null !== (Qe = null === ae || void 0 === ae ? void 0 : ae.pulse) && void 0 !== Qe ? Qe : null,
          re = null !== (je = null === ae || void 0 === ae ? void 0 : ae.flare) && void 0 !== je ? je : null;
        ee.magmawardFuelBurned ? (Ye = "burn", re = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = Me, this.flareAt = Me) : null !== ae && Re > ae.fuel && (Ye = "gain", this.pulseToken++, this.pulseAt = Me), ne && null !== ae && !ae.fullSet && (re = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = Me, this.setLitAt = Me);
        const oe = se.map(((ee, Qe) => (le[Qe] && null !== ae && !ae.pieces[Qe].worn && (this.wornTokens[Qe]++, this.wornAt[Qe] = Me), {
          itemName: ee,
          worn: le[Qe],
          wornToken: this.wornTokens[Qe],
          justWorn: le[Qe] && this.isPlaying(this.wornAt[Qe], Me)
        })));
        this.snapshot = {
          pieces: oe,
          wornCount: le.filter(Boolean).length,
          fullSet: ne,
          fuel: Re,
          fuelState: Re <= 0 ? "empty" : Re <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, Me) ? Ye : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, Me) ? re : null,
          flareToken: this.flareToken,
          setLit: ne && this.isPlaying(this.setLitAt, Me),
          setLitToken: this.setLitToken
        }, this.iK(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.iK(null)
      }
      isPlaying(ee, Qe) {
        return Qe - ee < 1200
      }
    }
    const vl = "skyblockGlowtideView";
    class Sl {
      constructor(ee) {
        this.iK = ee, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = ee => {
          this.arrow = ee, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      WK(ee) {
        this.bloom = ee.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.iK(null))
      }
      afterRender(ee, Qe) {
        const je = this.bloom;
        if (null === je || null === ee) return;
        const le = je.glowtideBloomX - ee[0],
          Me = je.glowtideBloomZ - ee[2],
          ae = Math.hypot(le, Me),
          Re = this.snapshot,
          ne = null !== Re && void 0 !== Re && Re.inRange ? 1 : 0,
          Ye = ae <= 12.5 + ne && ee[1] - je.glowtideBloomY <= 10 + ne;
        !Ye || null !== Re && void 0 !== Re && Re.inRange || this.inRangeToken++;
        const re = {
          colour: je.glowtideBloomColour,
          inRange: Ye,
          distance: Math.round(ae),
          inRangeToken: this.inRangeToken
        };
        (null === Re || re.colour !== Re.colour || re.inRange !== Re.inRange || !Ye && re.distance !== Re.distance) && (this.snapshot = re, this.iK(re));
        const oe = ie.c.computeShortestRotation(Qe, (0, ie.Kb)([le, 0, Me]));
        null === this.arrow || Math.abs(oe - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${oe}rad)`, this.arrowTurn = oe)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.iK(null)
      }
    }
    const hl = "skyblockGlowMeterView";
    class Gl {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.iK = ee, this.now = Qe, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      WK(ee) {
        const Qe = this.now(),
          {
            glowMeterFill: je,
            glowMeterCapacity: le
          } = ee,
          Me = je >= le,
          ae = this.snapshot;
        null !== ae && (Me && !ae.full && (this.fullToken++, this.fullAt = Qe), ae.full && !Me ? (this.burstToken++, this.burstAt = Qe) : je > ae.fill && (this.gainToken++, this.gainAt = Qe)), this.snapshot = {
          fill: je,
          capacity: le,
          ratio: Math.min(1, Math.max(0, je / le)),
          full: Me,
          rares: ee.glowMeterRares,
          ready: Me && this.isPlaying(this.fullAt, Qe),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, Qe),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, Qe),
          gainToken: this.gainToken
        }, this.iK(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.iK(null)
      }
      isPlaying(ee, Qe) {
        return Qe - ee < 2e3
      }
    }
    const Fl = "skyblockHushWaitView";
    class gl {
      constructor(ee) {
        this.iK = ee, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      WK(ee) {
        let {
          hushWaitMs: Qe,
          hushWaitTotalMs: je,
          hushWaitLines: le
        } = ee;
        if (this.clearTimers(), this.token++, 0 === le.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (Qe <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: le[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const Me = Math.max(null !== je && void 0 !== je ? je : Qe, Qe),
          ae = Me - Qe,
          Re = ee => Me * ee / le.length,
          ne = ee => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: Me,
              elapsedMs: ae,
              line: le[ee],
              lineIndex: ee
            })
          };
        let Ye = 0;
        for (; Ye + 1 < le.length && Re(Ye + 1) <= ae;) Ye++;
        ne(Ye);
        for (let re = Ye + 1; re < le.length; re++) this.later(Re(re) - ae, (() => {
          ne(re)
        }));
        this.later(Qe, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(ee) {
        this.snapshot = ee, this.iK(ee)
      }
      later(ee, Qe) {
        this.timers.push(setTimeout(Qe, ee))
      }
      clearTimers() {
        for (const ee of this.timers) clearTimeout(ee);
        this.timers = []
      }
    }
    const tl = "skyblockTideChartsView",
      Bl = 36e5,
      zl = 864e5;

    function Ll(ee, Qe, je) {
      const [le, Me, ae, Re] = ee.tideChartArea, ne = Math.floor(Qe), Ye = Math.floor(je);
      return ne >= le && ne <= ae && Ye >= Me && Ye <= Re
    }

    function Tl(ee, Qe, je) {
      const [le, Me, ae, Re] = ee.tideChartWater;
      return function(ee, Qe, je, le, Me, ae) {
        const Re = 4 - be(Math.floor(Me) - (ee - je), je);
        return 5 * be(Math.floor(ae) - (Qe - le), le) + Re
      }(le, Me, ae, Re, Qe, je)
    }

    function Ul(ee, Qe, je) {
      const le = ee.tideCharts;
      for (let Me = 0; Me < le.length; Me++)
        if (Ll(le[Me], Qe, je)) return le[Me];
      return null
    }

    function ql(ee, Qe, je) {
      const le = Math.max(0, Qe - je);
      return le > zl ? ee("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(le / zl))
      }) : le > Bl ? ee("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(le / Bl))
      }) : ee("skyblockGame:tideChartsTurnSoon")
    }
    class Jl extends re {
      constructor(ee, Qe, je, le) {
        let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(ee, je, le), this.translate = Qe, this.now = Me, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.UA = ee => {
          this.picked = ee, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      WK(ee) {
        const Qe = this.message;
        if (null !== Qe)
          for (const le of ee.tideCharts) {
            var je;
            const ee = Qe.tideCharts.find((ee => ee.tideChartIsland === le.tideChartIsland)),
              Me = le.tideChartLit & ~(null !== (je = null === ee || void 0 === ee ? void 0 : ee.tideChartLit) && void 0 !== je ? je : 0);
            void 0 !== ee && 0 !== Me && (this.pulse = {
              island: le.tideChartIsland,
              cells: Me,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = ee, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(ee, Qe) {
        var je;
        const le = null === this.message || Number.isNaN(ee) ? null : Ul(this.message, ee, Qe),
          Me = null !== (je = null === le || void 0 === le ? void 0 : le.tideChartIsland) && void 0 !== je ? je : null,
          ae = null === le ? -1 : function(ee, Qe, je) {
            const [le, Me, ae, Re] = ee.tideChartWater;
            return function(ee, Qe, je, le, Me, ae, Re) {
              return ((Me - ee) / (je + Re)) ** 2 + ((ae - Qe) / (le + Re)) ** 2 <= 1
            }(le, Me, ae, Re, Qe, je, 2) ? Tl(ee, Qe, je) : -1
          }(le, ee, Qe);
        return (Me !== this.hereIsland || ae !== this.hereCell) && (this.hereIsland = Me, this.hereCell = ae, null !== Me && (this.lastIsland = Me), !0)
      }
      afterRender(ee) {
        if (null === this.message) return;
        this.lastX = null === ee ? Number.NaN : ee[0], this.lastZ = null === ee ? Number.NaN : ee[2];
        const Qe = this.locate(this.lastX, this.lastZ),
          je = this.expirePulses();
        (Qe || je || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const ee = this.now();
        return !(!this.open || ee - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = ee, ql(this.translate, this.message.tideChartTurnsInMs, ee - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(ee, Qe) {
        const je = null === this.message ? null : Ul(this.message, ee, Qe);
        if (null === je) return;
        const le = Tl(je, ee, Qe);
        0 === (je.tideChartPreBlank & 1 << le) && (this.cast = {
          island: je.tideChartIsland,
          cell: le,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const ee = this.now();
        let Qe = !1;
        return 0 !== this.pulse.cells && ee - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, Qe = !0), null !== this.cast && ee - this.cast.atMs >= 1500 && (this.cast = null, Qe = !0), Qe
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
      findChart(ee, Qe) {
        var je;
        return null !== (je = ee.tideCharts.find((ee => ee.tideChartIsland === Qe))) && void 0 !== je ? je : null
      }
      describe(ee) {
        var Qe, je, le;
        const Me = ee.tideChartIsland,
          ae = [];
        for (let Ae = 0; Ae < 25; Ae++) {
          const Qe = 1 << Ae;
          0 !== (ee.tideChartLit & Qe) ? ae.push("lit") : 0 !== (ee.tideChartClear & Qe) ? ae.push("clear") : 0 !== (ee.tideChartPreBlank & Qe) ? ae.push("shore") : ae.push("water")
        }
        const Re = function(ee) {
            let Qe = 0;
            for (let je = ee >>> 0; 0 !== je; je &= je - 1) Qe++;
            return Qe
          }(ee.tideChartLit),
          ne = ee.tideChartInkCount,
          Ye = this.translate(ee.tideChartIslandNameKey),
          re = this.translate("skyblockGame:tideChartsLit", {
            lit: String(Re),
            ink: String(ne)
          }),
          oe = null === ee.tideChartPictureNameKey ? null : this.translate(ee.tideChartPictureNameKey),
          Ke = this.hereIsland === Me && -1 !== this.hereCell ? this.hereCell : null,
          ie = [`${Ye}: ${re}.`];
        if (null !== oe && ie.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: oe
          })), null !== Ke) {
          const ee = Math.floor(Ke / 5) + 1,
            Qe = Ke % 5 + 1;
          ie.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(ee),
            column: String(Qe)
          }))
        }
        return {
          island: Me,
          islandName: Ye,
          cells: ae,
          hereCell: Ke,
          lit: Re,
          ink: ne,
          litText: re,
          pictureName: oe,
          gridLabel: ie.join(" "),
          pulseCells: this.pulse.island === Me ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (Qe = this.cast) || void 0 === Qe ? void 0 : Qe.island) === Me ? this.cast.cell : null,
          castToken: null !== (je = null === (le = this.cast) || void 0 === le ? void 0 : le.token) && void 0 !== je ? je : 0
        }
      }
      buildSnapshot() {
        var ee, Qe, je;
        const le = this.message;
        if (null === le || 0 === le.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const Me = this.findChart(le, this.hereIsland),
          ae = null !== (ee = null !== (Qe = null !== (je = this.findChart(le, this.open ? this.picked : null)) && void 0 !== je ? je : Me) && void 0 !== Qe ? Qe : this.findChart(le, this.lastIsland)) && void 0 !== ee ? ee : le.tideCharts[0],
          Re = null === Me ? null : this.describe(Me);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: Re,
          card: ae === Me ? Re : this.describe(ae),
          turnsText: ql(this.translate, le.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(le.tideChartBookCount)
          }),
          tabs: le.tideCharts.map((ee => ({
            island: ee.tideChartIsland,
            name: this.translate(ee.tideChartIslandNameKey),
            selected: ee.tideChartIsland === ae.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const Wl = "skyblockRegularsView",
      Cl = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      yl = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function Il(ee, Qe) {
      return "given" === ee ? Qe.given : "owed" === ee ? Qe.owed : Qe.goal
    }
    class Hl extends re {
      constructor(ee, Qe, je, le) {
        super(ee, je, le), this.translate = Qe, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = ee => ee, this.openIsland = ee => {
          this.selected = ee, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = ee => {
          this.selected = ee, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      WK(ee) {
        this.message = ee, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const ee = this.openedFromReachLog;
        return this.openedFromReachLog = !1, ee
      }
      setTranslator(ee, Qe, je) {
        this.translate = ee, void 0 !== je && (this.itemName = je), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(ee, Qe, je) {
        return {
          text: this.translate(Il(ee, Qe), je),
          given: "given" === ee
        }
      }
      describeRegular(ee, Qe) {
        const je = this.translate,
          le = null !== ee.regularKg,
          Me = ee.regularMeetings,
          ae = le ? 0 === Me ? je("skyblockGame:regularsNotMet") : 1 === Me ? je("skyblockGame:regularsMeetingsOne") : je("skyblockGame:regularsMeetings", {
            count: Me
          }) : "";
        return {
          id: ee.regularId,
          name: je(ee.regularNameKey),
          line: je(ee.regularLineKey),
          itemName: ee.regularFishItem,
          fishName: this.itemName(ee.regularFishItem),
          tagged: le,
          size: null === ee.regularKg ? je("skyblockGame:regularsNotTagged") : je("skyblockGame:regularsSize", {
            kg: ee.regularKg.toFixed(1)
          }),
          meetings: ae,
          chance: je("skyblockGame:regularsChance", {
            count: ee.regularOneInCasts
          }),
          resting: ee.regularRestingToday,
          gifts: [{
            text: je("skyblockGame:regularsGiftFlare"),
            given: Me >= 3
          }, this.describeGift(ee.regularTintGift, Cl, {
            tint: je(ee.regularTintNameKey)
          })],
          history: [...ee.regularHistory].reverse().map((ee => {
            const le = ee.regularMeetingKg.toFixed(1),
              Me = Qe - ee.regularMeetingDay;
            return Me <= 0 ? je("skyblockGame:regularsToday", {
              kg: le
            }) : je("skyblockGame:regularsDaysAgo", {
              days: Me,
              kg: le
            })
          }))
        }
      }
      describeIsland(ee, Qe) {
        return {
          id: ee.regularsIslandId,
          name: this.translate(ee.regularsIslandNameKey),
          charm: this.describeGift(ee.regularsCharmGift, yl, {
            charm: this.translate(ee.regularsCharmNameKey)
          }),
          regulars: ee.regularsList.map((ee => this.describeRegular(ee, Qe)))
        }
      }
      buildSnapshot() {
        var ee, Qe, je, le;
        const Me = this.message;
        if (null === Me) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const ae = Me.regularsIslands.map((ee => this.describeIsland(ee, Me.regularsToday))),
          Re = null !== (ee = null !== (Qe = null === (je = ae.find((ee => ee.id === this.selected))) || void 0 === je ? void 0 : je.id) && void 0 !== Qe ? Qe : null === (le = ae[0]) || void 0 === le ? void 0 : le.id) && void 0 !== ee ? ee : "";
        return {
          enabled: !0,
          open: this.open,
          selected: Re,
          islands: ae
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const sl = "skyblockHiddenWatersView";
    class bl {
      constructor(ee) {
        this.iK = ee, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      WK(ee) {
        this.snapshot = function(ee) {
          const [Qe, je] = ee.hiddenWatersMapSize, le = (ee, le) => ({
            left: 1 - ee / Qe,
            top: le / je
          }), Me = new Map;
          for (const [Re, ne] of ee.hiddenWatersGlimpses) {
            var ae;
            const ee = null !== (ae = Me.get(Re)) && void 0 !== ae ? ae : [];
            ee.push(ne), Me.set(Re, ee)
          }
          return {
            found: ee.hiddenWatersFound,
            total: ee.hiddenWatersTotal,
            aspect: je / Qe,
            pins: ee.hiddenWatersPins.map((ee => {
              let [Qe, je] = ee;
              return le(Qe, je)
            })),
            islands: ee.hiddenWatersIslands.map((ee => {
              let [Me, ae, Re, ne] = ee;
              const {
                left: Ye,
                top: re
              } = le(Re + 1, ae);
              return {
                left: Ye,
                top: re,
                width: (Re + 1 - Me) / Qe,
                height: (ne + 1 - ae) / je
              }
            })),
            glimpses: Me
          }
        }(ee), this.iK(this.snapshot)
      }
    }
    const dl = "skyblockDialogueView";
    class kl extends re {
      constructor(ee, Qe, je, le, Me) {
        super(ee, je, le), this.translate = Qe, this.requestDialogue = Me, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = ee => {
          this.selection = {
            kind: "quest",
            questId: ee
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = ee => {
          this.selection = {
            kind: "character",
            npcId: ee
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      WK(ee) {
        this.received = !0, this.scripts = ee.questDialogueScripts, this.speakers = new Map(ee.questDialogueSpeakers.map((ee => [ee.dialogueSpeakerId, ee]))), this.emit()
      }
      setTranslator(ee) {
        this.translate = ee, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var ee;
        const Qe = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...Qe,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const je = this.selection;
        if ("quest" === je.kind) {
          const ee = this.scripts.find((ee => ee.dialogueQuestId === je.questId));
          return {
            ...Qe,
            characters: [],
            questFocus: je.questId,
            conversations: ee ? [this.conversation(ee)] : []
          }
        }
        const le = [];
        for (let ae = this.scripts.length - 1; ae >= 0; ae--) {
          const ee = this.scripts[ae].dialogueLines;
          for (let Qe = ee.length - 1; Qe >= 0; Qe--) le.includes(ee[Qe].dialogueSpeakerId) || le.push(ee[Qe].dialogueSpeakerId)
        }
        const Me = null !== je.npcId && le.includes(je.npcId) ? je.npcId : null !== (ee = le[0]) && void 0 !== ee ? ee : null;
        return {
          ...Qe,
          characters: le.map((ee => {
            var Qe, je;
            return {
              id: ee,
              styling: null !== (Qe = null === (je = this.speakers.get(ee)) || void 0 === je ? void 0 : je.dialogueSpeakerStyling) && void 0 !== Qe ? Qe : ee,
              selected: ee === Me
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((ee => ee.dialogueLines.some((ee => ee.dialogueSpeakerId === Me)))).map((ee => this.conversation(ee))).reverse()
        }
      }
      conversation(ee) {
        let Qe = null;
        return {
          questId: ee.dialogueQuestId,
          questName: this.translate(ee.dialogueQuestNameKey),
          completed: ee.dialogueQuestCompleted,
          lines: ee.dialogueLines.map(((ee, je) => {
            var le;
            const Me = ee.dialogueSpeakerId === Qe || null === (le = this.speakers.get(ee.dialogueSpeakerId)) || void 0 === le ? void 0 : le.dialogueSpeakerStyling;
            return Qe = ee.dialogueSpeakerId, {
              key: je,
              display: {
                line: {
                  translationKey: ee.dialogueLineKey,
                  params: this.params(ee.dialogueLineParams)
                },
                speakerName: Me,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(ee) {
        if (void 0 !== ee) return Object.fromEntries(Object.entries(ee).map((ee => {
          let [Qe, je] = ee;
          return [Qe, "string" === typeof je ? je : this.translate(je.translationKey)]
        })))
      }
    }
    var Ol = je(706),
      Xl = je(1491),
      xl = je(117);
    const El = "skyblockAutographsView";

    function Vl(ee) {
      const Qe = Ol.h[ee];
      return {
        label: Qe.chatTag.map((ee => ee.str)).join(""),
        icon: Qe.icon,
        colour: Qe.mainRGB
      }
    }
    class ul extends re {
      constructor(ee) {
        let Qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = Qe, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      WK(ee) {
        this.signatures = ee.autographSignatures, ee.autographOpen ? this.show() : this.emit()
      }
      setTranslator(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = Qe, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var ee;
        const Qe = null !== (ee = this.signatures) && void 0 !== ee ? ee : [],
          je = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          le = [...Qe].sort(((ee, Qe) => Number(null !== Qe.autographRank) - Number(null !== ee.autographRank) || Qe.autographSignedAtMs - ee.autographSignedAtMs)).map((ee => ({
            key: `${ee.autographSignedAtMs}|${ee.autographSignerName}`,
            name: (0, Xl.e)(ee.autographSignerName, !xl.featureFlags.canSeeRealPlayerNames),
            rank: null === ee.autographRank ? null : Vl(ee.autographRank),
            signedOn: je.format(ee.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: le,
          total: le.length,
          rankTotal: le.filter((ee => null !== ee.rank)).length
        }
      }
    }
    const Zl = "skyblockHudView",
      Dl = () => {},
      eM = {
        getItem: () => null,
        setItem: Dl,
        removeItem: Dl
      };
    class QM {
      constructor(ee) {
        let {
          translate: Qe,
          translateWithIcons: je,
          setMenuOpen: le = Dl,
          dismissMenu: Me = () => {
            le(!1)
          },
          publishSkills: ae = Dl,
          publishQuests: Re = Dl,
          publishQuestNotification: ne = Dl,
          publishDungeons: Ye = Dl,
          publishCollections: re = Dl,
          publishMap: oe = Dl,
          publishHud: ie = Dl,
          publishPortalTransit: Ae = Dl,
          publishDailyReward: we = Dl,
          publishMailbox: fe = Dl,
          publishQuestGraph: Ne = Dl,
          publishForge: Pe = Dl,
          publishSmuggler: me = Dl,
          publishKeepersChair: pe = Dl,
          publishReachLog: ce = Dl,
          publishLampLight: ve = Dl,
          publishMagmaward: he = Dl,
          publishGlowtide: Ge = Dl,
          publishGlowMeter: Fe = Dl,
          publishHushWait: ge = Dl,
          publishPassage: te = Dl,
          publishTideCharts: Be = Dl,
          publishRegulars: ze = Dl,
          publishHiddenWaters: Le = Dl,
          publishDialogue: Te = Dl,
          publishAutographs: Ue = Dl,
          isLoadingScreenUp: qe = () => !1,
          onDailyRewardCoinLanded: Je = Dl,
          onDailyRewardStarted: We = Dl,
          onDailyRewardFinished: Ce = Dl,
          onDailyRewardItemLanded: ye = Dl,
          onMailboxStarted: Ie = Dl,
          journeyStorage: He = eM,
          requestTracking: se = Dl,
          requestTravel: be = Dl,
          requestDungeonEnter: de = Dl,
          requestQuestJump: ke = Dl,
          requestQuestArrive: Oe = Dl,
          requestForge: Xe = Dl,
          requestSmuggle: xe = Dl,
          requestKeepersChairAim: Ee = Dl,
          requestReachLogOpen: Ve = Dl,
          requestLampLight: ue = Dl,
          requestDialogue: Ze = Dl
        } = ee;
        this.navigation = void 0, this.map = void 0, this.compass = new Se, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = ee => ee, this.close = () => {
          for (const ee of this.panels) ee.close()
        }, this.setMenuOpen = le, this.publishHud = ie, this.portalTransit = new Sj(Ae, He), this.magmaward = new cl(he), this.glowtide = new Sl(Ge), this.glowMeter = new Gl(Fe), this.hushWait = new gl(ge), this.dailyReward = new Fj(we, (() => qe() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (ee => {
          this.quests.setNotificationsHeld(ee)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), Je, We, Ce, ye);
        const De = ee => {
          this.panels.some((ee => ee.isOpen())) || (ee ? Me() : this.setMenuOpen(!1))
        };
        this.skills = new dQ(ae, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), Qe, void 0, void 0, De), this.quests = new EQ(Re, se, Qe, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, De, ne), this.dungeons = new ZQ(Ye, Qe, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, De, de), this.collections = new pj(re, Qe, (() => {
          this.beforePanelOpen(this.collections)
        }), De), this.map = new Ke(oe, be, Qe, (() => {
          this.beforePanelOpen(this.map)
        }), De), this.questGraph = new Jj(Ne, Qe, (() => {
          this.beforePanelOpen(this.questGraph)
        }), De, ke, Oe, He), this.forge = new el(Pe, Qe, (() => {
          this.beforePanelOpen(this.forge)
        }), De, Xe), this.smuggler = new ll(me, Qe, (() => {
          this.beforePanelOpen(this.smuggler)
        }), De, xe), this.lampLight = new ml(ve, Qe, ue), this.keepersChair = new ol(pe, Qe, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (ee => {
          this.lampLight.onChairClosed(), De(ee)
        }), Ee), this.reachLog = new Nl(ce, Qe, (() => {
          this.beforePanelOpen(this.reachLog)
        }), De, Ve), this.passage = new Yl(te, Qe, (() => {
          this.beforePanelOpen(this.passage)
        }), De), this.tideCharts = new Jl(Be, Qe, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), De), this.regulars = new Hl(ze, Qe, (() => {
          this.beforePanelOpen(this.regulars)
        }), (ee => {
          this.regulars.takeReturnToReachLog() && !ee && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), De(ee)
        })), this.hiddenWaters = new bl(Le), this.dialogue = new kl(Te, Qe, (() => {
          this.beforePanelOpen(this.dialogue)
        }), De, Ze), this.autographs = new ul(Ue, (() => {
          this.beforePanelOpen(this.autographs)
        }), De), this.mailbox = new zj(fe, (() => qe() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), Ie), this.quests.translateWithIcons = null !== je && void 0 !== je ? je : null, this.skills.onLevelUp = ee => {
          this.quests.notify(ee)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new sQ(this.map, this.quests, this.compass, Qe)
      }
      getHudSnapshot() {
        const ee = this.hudSnapshot,
          Qe = this.dailyReward.getHeldCoins();
        return null === ee || Qe <= 0 || !("hudPurseCoins" in ee) ? ee : {
          ...ee,
          hudPurseCoins: Math.max(0, ee.hudPurseCoins - Qe)
        }
      }
      receiveHud(ee) {
        this.hudSnapshot = ee, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(ee) {
        this.setMenuOpen(!0);
        const Qe = ee === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = ee;
        for (const je of this.panels) je === ee || Qe && je === this.reachLog || je.close();
        this.openingPanel = null
      }
      setTranslator(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Qe => this.resolveItemName(Qe, ee);
        this.quests.translateWithIcons = null !== je && void 0 !== je ? je : null, this.navigation.setTranslator(ee, Qe), this.lampLight.setTranslator(ee, Qe), this.mailbox.setItemName(le);
        for (const Me of this.panels) Me.setTranslator(ee, Qe, le)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const ee of this.panels) ee.dispose()
      }
    }
    var jM = je(1315),
      lM = je.n(jM),
      MM = je(20),
      aM = je(40440),
      RM = je(5546),
      nM = je(2516),
      YM = je(2320),
      rM = je(37165),
      oM = je(1412),
      KM = je(1765),
      iM = je(1515);

    function AM(ee) {
      let {
        controller: Qe,
        minimap: je,
        children: le
      } = ee;
      const Me = (0, KM.f)(Zl, Qe.getHudSnapshot()),
        [ae, Re] = (0, Ge.useState)(Qe.skills.getSnapshot().overallLevel);
      (0, KM.e)(bQ, (ee => {
        Re(ee.overallLevel)
      }));
      const ne = (0, Ge.useRef)(null);
      (0, KM.e)(Gj, (ee => {
        ! function(ee, Qe) {
          if (null === ee || "function" !== typeof ee.animate) return;
          const je = Qe ? 1.35 : 1.15;
          ee.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${je})`
          }, {
            transform: "scale(1)"
          }], {
            duration: Qe ? 320 : 160,
            easing: "ease-out"
          }), ee.classList.toggle("Receiving", !Qe), Qe && (ee.classList.remove("Shine"), ee.offsetWidth, ee.classList.add("Shine"))
        }(ne.current, ee)
      }));
      const {
        t: Ye
      } = (0, oM.F)(), {
        isTouchScreen: re
      } = (0, MM.n)(["isTouchScreen"]), [oe, Ke] = (0, Ge.useState)(null);
      return (0, RM.l)(oe, ".SkyblockRightHud"), null !== Me || je ? (0, iM.jsx)(aM.e, {
        placement: "topRight",
        children: (0, iM.jsxs)("div", {
          className: lM()("SkyblockRightHud", {
            TouchScreen: re
          }),
          children: [je, null !== Me && (0, iM.jsxs)("div", {
            ref: Ke,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in Me ? (0, iM.jsx)("div", {
              className: "SkyblockHudHelp",
              children: Me.hudHelpText
            }) : (0, iM.jsxs)(iM.Fragment, {
              children: [(0, iM.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, iM.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, iM.jsx)("strong", {
                    style: {
                      color: ie.K.cyanUiText
                    },
                    children: Ye(Me.hudZoneNameKey)
                  }), null !== ae && (0, iM.jsx)("span", {
                    style: {
                      color: ie.K.goldUiText
                    },
                    children: Ye("skyblockGame:level", {
                      level: (0, rM.e)(ae)
                    })
                  })]
                }), (0, iM.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: ne,
                  children: [(0, iM.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, iM.jsx)(nM.c, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, rM.e)(Me.hudPurseCoins)]
                })]
              }), Me.hudClockText.length > 0 && (0, iM.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, iM.jsx)(YM.e, {
                  text: Me.hudClockText
                })
              })]
            }), le, "hudZoneNameKey" in Me && (0, iM.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var wM = je(42492);

    function fM(ee) {
      let {
        controller: Qe
      } = ee;
      const {
        t: je
      } = (0, oM.F)();
      return (0, iM.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: Qe.display.mountPlayer,
        title: je("skyblockGame:mapYouAreHere"),
        children: (0, iM.jsx)(wM.e, {
          icon: "player"
        })
      })
    }
    const NM = je(42500),
      PM = Object.fromEntries(NM.keys().map((ee => [ee.replace(/^\.\/(.*)\.png$/, "$1"), NM(ee)])));

    function mM(ee, Qe) {
      var je;
      return null !== (je = PM[ee]) && void 0 !== je ? je : PM[Qe]
    }

    function pM(ee) {
      let {
        imageKey: Qe,
        fallbackImageKey: je,
        geometryKey: le,
        alt: Me,
        className: ae
      } = ee;
      const [Re, ne] = (0, Ge.useState)((() => function(ee, Qe) {
        return [{
          id: 0,
          imageKey: ee,
          geometryKey: Qe,
          phase: "shown"
        }]
      }(Qe, le))), Ye = function(ee, Qe, je) {
        const le = ee[ee.length - 1];
        if (le.imageKey === Qe && le.geometryKey === je) return ee;
        const Me = {
          id: le.id + 1,
          imageKey: Qe,
          geometryKey: je,
          phase: "entering"
        };
        return le.geometryKey === je ? [{
          ...le,
          phase: "leaving"
        }, Me] : [Me]
      }(Re, Qe, le);
      return Ye !== Re && ne(Ye), (0, iM.jsx)(iM.Fragment, {
        children: Ye.map((ee => (0, iM.jsx)("img", {
          className: lM()("SkyblockMapTerrainImage", ae, {
            Entering: "entering" === ee.phase,
            Leaving: "leaving" === ee.phase
          }),
          src: mM(ee.imageKey, je),
          alt: "leaving" === ee.phase ? "" : Me,
          onAnimationEnd: () => {
            ne((Qe => function(ee, Qe) {
              return ee.flatMap((ee => ee.id !== Qe ? [ee] : "leaving" === ee.phase ? [] : [{
                ...ee,
                phase: "shown"
              }]))
            }(Qe, ee.id)))
          }
        }, ee.id)))
      })
    }
    var cM = je(6152),
      vM = je(1768);

    function SM(ee) {
      if ("Tab" !== ee.key) return;
      const Qe = Array.from(ee.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        je = Qe.indexOf(document.activeElement);
      var le;
      if (ee.shiftKey && je <= 0) ee.preventDefault(), null === (le = Qe.at(-1)) || void 0 === le || le.focus();
      else if (!ee.shiftKey && (-1 === je || je === Qe.length - 1)) {
        var Me;
        ee.preventDefault(), null === (Me = Qe[0]) || void 0 === Me || Me.focus()
      }
    }

    function hM() {
      const ee = (0, Ge.useRef)(null);
      return (0, Ge.useCallback)((Qe => {
        var je;
        Qe ? (ee.current = document.activeElement, Qe.focus()) : null === (je = ee.current) || void 0 === je || je.focus()
      }), [])
    }

    function GM(ee) {
      let {
        percent: Qe,
        label: je,
        levelUpToken: le,
        colour: Me
      } = ee;
      return (0, iM.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": je,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Qe,
        "aria-valuetext": je,
        children: [(0, iM.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${Qe/100})`
          }
        }), null !== le && void 0 !== le && (0, iM.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": Me
          }
        }, le)]
      })
    }

    function FM(ee) {
      let {
        mount: Qe
      } = ee;
      return (0, iM.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: Qe,
        hidden: !0,
        children: (0, iM.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, iM.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, iM.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function gM(ee, Qe, je, le) {
      (0, Ge.useLayoutEffect)((() => {
        const Me = ee.current;
        if (!je || null === Qe || void 0 === Qe || !Qe.local || !Me) return;
        const ae = Array.from(Me.querySelectorAll(".SkyblockMapNode")),
          Re = [...Qe.points, ...Qe.portals],
          ne = () => {
            const ee = Me.clientWidth,
              je = Me.clientHeight,
              ne = ae.map(((Me, ae) => {
                const ne = Re[ae];
                return {
                  id: ne.id,
                  portal: ae >= Qe.points.length,
                  x: ne.position[0] * ee / 100,
                  y: ne.position[1] * je / 100,
                  width: Me.offsetWidth / le,
                  height: Me.offsetHeight / le
                }
              })),
              Ye = new Map(Re.map(((ee, Qe) => [ee.id, ae[Qe]])));
            for (const Qe of function(ee, Qe, je) {
                const le = [],
                  Me = [...ee].sort(((ee, Qe) => Number(Qe.portal) - Number(ee.portal) || ee.id.localeCompare(Qe.id)));
                for (const ae of Me) {
                  const ee = ee => Math.max(ae.width / 2, Math.min(Qe - ae.width / 2, ee)),
                    Me = ee => Math.max(ae.height / 2, Math.min(je - ae.height / 2, ee)),
                    Re = [ee(ae.x)],
                    ne = [Me(ae.y)];
                  for (const Qe of le) Re.push(ee(Qe.x - (Qe.width + ae.width) / 2 - 4), ee(Qe.x + (Qe.width + ae.width) / 2 + 4)), ne.push(Me(Qe.y - (Qe.height + ae.height) / 2 - 4), Me(Qe.y + (Qe.height + ae.height) / 2 + 4));
                  let Ye = {
                      ...ae,
                      x: Re[0],
                      y: ne[0]
                    },
                    re = 1 / 0,
                    oe = 1 / 0;
                  for (const Qe of new Set(Re))
                    for (const ee of new Set(ne)) {
                      let je = 0;
                      for (const Re of le) je += Math.max(0, (ae.width + Re.width) / 2 + 4 - Math.abs(Qe - Re.x)) * Math.max(0, (ae.height + Re.height) / 2 + 4 - Math.abs(ee - Re.y));
                      const Me = (Qe - ae.x) ** 2 + (ee - ae.y) ** 2;
                      (je < re || je === re && Me < oe) && (Ye = {
                        ...ae,
                        x: Qe,
                        y: ee
                      }, re = je, oe = Me)
                    }
                  le.push(Ye)
                }
                return le
              }(ne, ee, je)) {
              const ee = Ye.get(Qe.id);
              ee.style.left = `${Qe.x}px`, ee.style.top = `${Qe.y}px`
            }
          };
        ne();
        const Ye = new ResizeObserver(ne);
        Ye.observe(Me);
        for (const ee of ae) Ye.observe(ee);
        return () => {
          Ye.disconnect()
        }
      }), [ee, Qe, je, le])
    }
    var tM = je(42598),
      BM = je(42612);

    function zM(ee) {
      var Qe, je, le, Me;
      let {
        controller: ae,
        navigation: Re
      } = ee;
      const ne = (0, KM.f)(oe, ae.getSnapshot()),
        {
          t: Ye
        } = (0, oM.F)(),
        re = hM(),
        Ke = ne.presentation,
        ie = (0, Ge.useRef)(null),
        Ae = (0, Ge.useRef)(null),
        we = Boolean(ne.open && (null === Ke || void 0 === Ke ? void 0 : Ke.local) && Ke.background),
        fe = (0, tM.d)(ie, we, `${ne.open}|${ne.tab}|${null===Ke||void 0===Ke||null===(Qe=Ke.background)||void 0===Qe?void 0:Qe.geometryKey}`, null !== (je = null === Ke || void 0 === Ke || null === (le = Ke.background) || void 0 === le ? void 0 : le.ratio) && void 0 !== je ? je : 2);
      if (gM(Ae, Ke, ne.open, fe.view.zoom), !Ke || !ne.open) return null;
      const Ne = Ke.local ? Ke.background : null,
        Pe = {
          "--map-ratio": String(null !== (Me = null === Ne || void 0 === Ne ? void 0 : Ne.ratio) && void 0 !== Me ? Me : 2),
          backgroundColor: null === Ne || void 0 === Ne ? void 0 : Ne.colour
        },
        me = {
          "--map-zoom": String(fe.view.zoom),
          transform: `translate(${100*fe.view.x}%, ${100*fe.view.y}%) scale(${fe.view.zoom})`
        };
      return (0, iM.jsx)(cM.d, {
        show: ne.open,
        close: ae.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, iM.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: re,
          onKeyDown: SM,
          children: [(0, iM.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, iM.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, iM.jsx)("h2", {
                id: "skyblockMapTitle",
                children: Ye("skyblockGame:map")
              }), Ke.minimap && (0, iM.jsx)("p", {
                children: Ke.minimap.caption
              })]
            }), (0, iM.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((ee => (0, iM.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": ee === ne.tab ? "true" : void 0,
                className: lM()({
                  Selected: ee === ne.tab
                }),
                "aria-pressed": ee === ne.tab,
                onClick: () => {
                  ae.selectTab(ee)
                },
                children: Ye("local" === ee ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, ee)))
            }), (0, iM.jsx)(vM.p, {
              padIgnore: !0,
              onClick: ae.dismiss
            })]
          }), (0, iM.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, iM.jsxs)("div", {
              ref: ie,
              className: lM()("SkyblockMapCanvas", {
                Local: Ke.local,
                Overview: !Ke.local,
                Zoomed: fe.view.zoom > 1
              }),
              style: Pe,
              children: [(0, iM.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: we ? me : void 0,
                children: (0, iM.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: Ae,
                  children: [Ne && (0, iM.jsx)(pM, {
                    className: "SkyblockMapTerrain",
                    imageKey: Ne.imageKey,
                    fallbackImageKey: Ne.fallbackImageKey,
                    geometryKey: Ne.geometryKey,
                    alt: Ne.label
                  }), Ke.local && (0, iM.jsx)(FM, {
                    mount: Re.display.mountMapSearchArea
                  }), !Ke.local && (0, iM.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: Ke.connections.map((ee => (0, iM.jsx)("line", {
                      className: lM()({
                        Explored: ee.explored
                      }),
                      x1: ee.start[0],
                      y1: ee.start[1],
                      x2: ee.end[0],
                      y2: ee.end[1]
                    }, ee.id)))
                  }), Ke.points.map((ee => {
                    const Qe = !Ke.local && ee.thumbnail ? PM[ee.thumbnail] : void 0;
                    return (0, iM.jsxs)("div", {
                      className: lM()("SkyblockMapNode", {
                        Current: ee.current
                      }),
                      style: {
                        left: `${ee.position[0]}%`,
                        top: `${ee.position[1]}%`
                      },
                      children: [(0, iM.jsxs)(vM.i, {
                        className: lM()("SkyblockMapPin", {
                          Unknown: !ee.visited,
                          Current: ee.current
                        }),
                        disabled: ne.pending,
                        onClick: () => {
                          ae.travel(ee.travelKind, ee.travelId)
                        },
                        children: [Qe && (0, iM.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: Qe,
                          alt: ""
                        }), !Qe && (0, iM.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, iM.jsx)(wM.e, {
                            icon: ee.icon
                          })
                        }), (0, iM.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: ee.name
                        })]
                      }), ee.current && (0, iM.jsx)("span", {
                        className: lM()("SkyblockMapHereBadge", {
                          Above: ee.position[1] > 50
                        }),
                        children: Ye("skyblockGame:mapYouAreHere")
                      })]
                    }, ee.id)
                  })), Ke.portals.map((ee => (0, iM.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${ee.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${ee.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, iM.jsxs)(vM.i, {
                      className: "SkyblockMapPin",
                      disabled: ne.pending,
                      onClick: () => {
                        ae.travel(ee.travelKind, ee.travelId)
                      },
                      children: [(0, iM.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: ee.colour
                        },
                        "aria-hidden": "true",
                        children: (0, iM.jsx)(wM.e, {
                          icon: ee.icon
                        })
                      }), (0, iM.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: ee.name
                      })]
                    })
                  }, ee.id))), Ke.local && (0, iM.jsx)(fM, {
                    controller: Re
                  })]
                })
              }), we && (0, iM.jsx)(BM.b, {
                zoom: fe,
                zoomInLabel: Ye("skyblockGame:mapZoomIn"),
                zoomOutLabel: Ye("skyblockGame:mapZoomOut")
              }), (0, iM.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: ne.feedback
              })]
            })
          }), (0, iM.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [Ke.progress && (0, iM.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, iM.jsx)("span", {
                children: Ke.progress
              }), (0, iM.jsx)(GM, {
                percent: Ke.percent,
                label: Ke.progress
              })]
            }), Ke.noLandmarks && (0, iM.jsx)("span", {
              children: Ye("skyblockGame:mapNoLandmarks")
            }), Ke.canTravel && (0, iM.jsx)("span", {
              className: "SkyblockMapHint",
              children: Ye("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function LM(ee) {
      let {
        view: Qe,
        controller: je,
        navigation: le
      } = ee;
      const {
        t: Me
      } = (0, oM.F)(), {
        isTouchScreen: ae
      } = (0, MM.n)(["isTouchScreen"]);
      return (0, iM.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": Me("skyblockGame:mapLocal"),
        children: [ae && (0, iM.jsx)(vM.i, {
          className: "SkyblockMinimapOpen",
          onClick: je.showLocal,
          children: Me("skyblockGame:map")
        }), (0, iM.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: Qe.colour
          },
          children: [(0, iM.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: le.display.mountTerrain,
            style: {
              width: Qe.width,
              height: Qe.height
            },
            children: [(0, iM.jsx)(pM, {
              imageKey: Qe.imageKey,
              fallbackImageKey: Qe.fallbackImageKey,
              geometryKey: Qe.geometryKey,
              alt: Qe.label
            }), (0, iM.jsx)(FM, {
              mount: le.display.mountMinimapSearchArea
            }), Qe.markers.map((ee => (0, iM.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${ee.position[0]}%`,
                top: `${ee.position[1]}%`,
                color: ee.colour
              },
              title: ee.name,
              children: (0, iM.jsx)(wM.e, {
                icon: ee.icon
              })
            }, ee.id)))]
          }), (0, iM.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: Me("skyblockGame:mapYouAreHere"),
            children: (0, iM.jsx)(wM.e, {
              icon: "player"
            })
          })]
        }), (0, iM.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: Qe.caption
        })]
      })
    }

    function TM(ee) {
      let {
        controller: Qe
      } = ee;
      return (0, iM.jsxs)("div", {
        className: "SkyblockCompass",
        ref: Qe.display.mountCompass,
        children: [(0, iM.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, iM.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, iM.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function UM(ee) {
      let {
        controller: Qe,
        surface: je
      } = ee;
      const {
        t: le
      } = (0, oM.F)(), Me = (0, KM.f)(bQ, Qe.getSnapshot()), ae = hM();
      return Me.enabled ? (0, iM.jsxs)(iM.Fragment, {
        children: ["hud" === je && (0, iM.jsx)(aM.e, {
          placement: "statBars",
          children: Me.hud && (0, iM.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": Me.hud.colour
            },
            children: [(0, iM.jsx)(GM, {
              percent: Me.hud.skill.percent,
              label: Me.hud.skill.xp,
              levelUpToken: Me.hud.levelUpToken,
              colour: Me.hud.colour
            }), (0, iM.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, iM.jsxs)("span", {
                children: [Me.hud.skill.label, " \xb7 ", Me.hud.skill.level]
              }), (0, iM.jsx)("span", {
                children: Me.hud.gain
              })]
            })]
          })
        }), "hud" === je && (0, iM.jsx)(aM.e, {
          children: Me.hud && (0, iM.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, iM.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, iM.jsx)("strong", {
                children: Me.hud.skill.label
              }), (0, iM.jsx)("span", {
                children: Me.hud.gain
              })]
            }), (0, iM.jsx)(GM, {
              percent: Me.hud.skill.percent,
              label: Me.hud.skill.xp,
              levelUpToken: Me.hud.levelUpToken,
              colour: Me.hud.colour
            }), (0, iM.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, iM.jsx)("span", {
                children: Me.hud.skill.level
              }), (0, iM.jsx)("span", {
                children: Me.hud.skill.xp
              })]
            })]
          })
        }), "menu" === je && (0, iM.jsx)(cM.d, {
          show: Me.open,
          close: Qe.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, iM.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: ae,
            onKeyDown: SM,
            children: [(0, iM.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, iM.jsxs)("div", {
                children: [(0, iM.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: le("skyblockGame:skills")
                }), (0, iM.jsx)("p", {
                  children: le("skyblockGame:skillsIntro")
                })]
              }), (0, iM.jsx)(vM.p, {
                padIgnore: !0,
                onClick: Qe.dismiss
              })]
            }), (0, iM.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, iM.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: Me.skills.map((ee => (0, iM.jsxs)(vM.i, {
                  className: lM()("SkyblockSkillCard", {
                    Selected: ee.selected
                  }),
                  ariaPressed: ee.selected,
                  onClick: () => {
                    Qe.select(ee.id)
                  },
                  children: [(0, iM.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, iM.jsx)(nM.c, {
                      itemName: ee.icon,
                      amount: 0
                    })
                  }), (0, iM.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, iM.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, iM.jsx)("strong", {
                        children: ee.label
                      }), (0, iM.jsx)("span", {
                        children: ee.level
                      })]
                    }), (0, iM.jsx)(GM, {
                      percent: ee.percent,
                      label: `${ee.label}: ${ee.xp}`
                    }), (0, iM.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: ee.xp
                    })]
                  })]
                }, ee.id)))
              }), Me.detail && (0, iM.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, iM.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, iM.jsx)(nM.c, {
                    itemName: Me.detail.icon,
                    amount: 0
                  })
                }), (0, iM.jsx)("h3", {
                  children: Me.detail.label
                }), (0, iM.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: Me.detail.level
                }), (0, iM.jsx)("p", {
                  children: Me.detail.description
                }), (0, iM.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, iM.jsx)("strong", {
                    children: le("skyblockGame:currentBenefit")
                  }), (0, iM.jsx)("span", {
                    children: Me.detail.benefit
                  })]
                }), (0, iM.jsx)(GM, {
                  percent: Me.detail.percent,
                  label: Me.detail.xp
                }), (0, iM.jsx)("p", {
                  children: Me.detail.xp
                }), (0, iM.jsx)("h4", {
                  children: le("skyblockGame:earnXp")
                }), (0, iM.jsx)("ul", {
                  children: Me.detail.sources.map((ee => (0, iM.jsx)("li", {
                    children: ee
                  }, ee)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var qM = je(1652),
      JM = je(6889),
      WM = je(439);

    function CM(ee) {
      let {
        item: Qe
      } = ee;
      return (0, iM.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, iM.jsx)(nM.c, {
          itemName: Qe,
          amount: 0
        })
      })
    }

    function yM(ee) {
      let {
        name: Qe,
        percent: je,
        progress: le
      } = ee;
      return (0, iM.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, iM.jsx)(GM, {
          percent: je,
          label: `${(0,WM.yb)(Qe)}: ${le}`
        }), (0, iM.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: le
        })]
      })
    }

    function IM(ee) {
      let {
        subquests: Qe,
        showDescriptions: je = !1
      } = ee;
      return (0, iM.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: Qe.map((ee => {
          const Qe = je && "completed" === ee.status,
            le = (0, iM.jsxs)("li", {
              className: lM()("SkyblockQuestStep", ee.status, {
                JustFinished: ee.justFinished,
                JustUnlocked: ee.justUnlocked
              }),
              tabIndex: Qe ? 0 : void 0,
              children: [null !== ee.iconItem && (0, iM.jsx)(CM, {
                item: ee.iconItem
              }), null === ee.iconItem && (0, iM.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === ee.status ? "\u2713" : "skipped" === ee.status ? "\u2212" : "\u25cb"
              }), (0, iM.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, iM.jsx)("strong", {
                  children: (0, iM.jsx)(JM.e, {
                    text: ee.name
                  })
                }), je && !Qe && (0, iM.jsx)("span", {
                  children: (0, iM.jsx)(JM.e, {
                    text: ee.description
                  })
                }), null !== ee.barPercent && (0, iM.jsx)(yM, {
                  name: ee.name,
                  percent: ee.barPercent,
                  progress: ee.progress
                }), null === ee.barPercent && !Qe && (0, iM.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: ee.statusLabel
                })]
              })]
            }, ee.id);
          return Qe ? (0, iM.jsx)(qM.g, {
            delayShow: 200,
            tooltipInner: (0, iM.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, iM.jsx)("span", {
                children: (0, iM.jsx)(JM.e, {
                  text: ee.description
                })
              }), (0, iM.jsx)("strong", {
                children: ee.statusLabel
              })]
            }),
            children: le
          }, ee.id) : le
        }))
      })
    }

    function HM(ee) {
      let {
        quest: Qe,
        select: je
      } = ee;
      const {
        t: le
      } = (0, oM.F)(), Me = Qe.focusStep;
      return (0, iM.jsxs)(vM.i, {
        className: lM()("SkyblockQuestCard", {
          Selected: Qe.selected,
          Tracked: Qe.tracked
        }),
        onClick: () => {
          je(Qe.id)
        },
        children: [(0, iM.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, iM.jsx)("strong", {
            children: (0, iM.jsx)(JM.e, {
              text: Qe.name
            })
          }), Qe.tracked && (0, iM.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: le("skyblockGame:currentQuest")
          })]
        }), Me && (0, iM.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== Me.iconItem && (0, iM.jsx)(CM, {
            item: Me.iconItem
          }), (0, iM.jsx)(yM, {
            name: Me.name,
            percent: Me.barPercent,
            progress: Me.progress
          })]
        }), (0, iM.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: Qe.progress
        })]
      })
    }

    function sM(ee) {
      let {
        controller: Qe,
        surface: je
      } = ee;
      const le = (0, KM.f)(XQ, Qe.getSnapshot()),
        {
          t: Me
        } = (0, oM.F)(),
        ae = hM();
      return le.enabled ? (0, iM.jsxs)(iM.Fragment, {
        children: ["hud" === je && (0, iM.jsx)(iM.Fragment, {
          children: le.tracked && (0, iM.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: OQ,
            children: (0, iM.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [le.trackedStepPulse > 0 && (0, iM.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, le.trackedStepPulse), (0, iM.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: Me("skyblockGame:currentQuest")
              }), (0, iM.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, iM.jsx)("strong", {
                  children: (0, iM.jsx)(JM.e, {
                    text: le.tracked.name
                  })
                }), null !== le.tracked.clock && (0, iM.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: le.tracked.clock
                })]
              }), (0, iM.jsx)(IM, {
                subquests: le.tracked.subquests
              })]
            })
          })
        }), "menu" === je && (0, iM.jsx)(cM.d, {
          show: le.open,
          close: Qe.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, iM.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: ae,
            onKeyDown: SM,
            children: [(0, iM.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, iM.jsx)("div", {
                children: (0, iM.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: Me("skyblockGame:quests")
                })
              }), (0, iM.jsx)(vM.p, {
                padIgnore: !0,
                onClick: Qe.dismiss
              })]
            }), (0, iM.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, iM.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, iM.jsx)("h3", {
                  children: Me("skyblockGame:current")
                }), 0 === le.active.length && (0, iM.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: Me("skyblockGame:noActiveQuests")
                }), le.active.map((ee => (0, iM.jsx)(HM, {
                  quest: ee,
                  select: Qe.select
                }, ee.id))), (0, iM.jsx)("h3", {
                  children: (0, iM.jsxs)("button", {
                    type: "button",
                    className: lM()("SkyblockQuestSectionToggle", {
                      Expanded: le.completedExpanded
                    }),
                    "aria-expanded": le.completedExpanded,
                    onClick: Qe.toggleCompleted,
                    children: [(0, iM.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), Me("skyblockGame:completed"), (0, iM.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: le.completed.length
                    })]
                  })
                }), le.completedExpanded && 0 === le.completed.length && (0, iM.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: Me("skyblockGame:noCompletedQuests")
                }), le.completedExpanded && le.completed.map((ee => (0, iM.jsx)(HM, {
                  quest: ee,
                  select: Qe.select
                }, ee.id)))]
              }), le.detail && (0, iM.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [le.detail.completed && (0, iM.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: Me("skyblockGame:completedQuest")
                }), (0, iM.jsx)("h3", {
                  children: (0, iM.jsx)(JM.e, {
                    text: le.detail.name
                  })
                }), (0, iM.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, iM.jsx)(JM.e, {
                    text: le.detail.description
                  })
                }), (0, iM.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [le.detail.progress, null !== le.detail.clock && (0, iM.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: le.detail.clock
                  })]
                }), (0, iM.jsx)(IM, {
                  subquests: le.detail.subquests,
                  showDescriptions: !0
                }), le.detail.tracked && (0, iM.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: le.detail.trackLabel
                }), !le.detail.completed && !le.detail.tracked && (0, iM.jsx)(vM.t, {
                  onClick: Qe.trackSelected,
                  disabled: !le.detail.canTrack,
                  children: le.detail.trackLabel
                }), le.detail.canViewDialogue && (0, iM.jsx)(vM.i, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: Qe.viewDialogue,
                  children: Me("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var bM = je(1676),
      dM = je(4386);

    function kM(ee, Qe, je, le, Me) {
      const ae = ee => "linear" === Me ? ee : {
          Le: Me,
          point: ee
        },
        Re = {};
      for (const [ne, Ye] of le)
        for (const [Qe, je] of Object.entries(ee(ne, Ye, ae))) Re[Qe] ??= {
          timeline: []
        }, Re[Qe].timeline.push(je);
      return {
        Fe: Qe,
        loop: je,
        te: Re
      }
    }
    const OM = .547,
      XM = .022,
      xM = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      EM = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function VM(ee, Qe, je) {
      const {
        drop: le = 0,
        shift: Me = 0,
        torso: ae = 0,
        nod: Re = 0,
        tilt: ne = 0,
        legs: Ye = [0, 0],
        arms: re = 0,
        spread: oe = 0
      } = Qe, Ke = OM * Math.cos(ae) - XM * Math.sin(ae), ie = OM * Math.sin(ae) + XM * Math.cos(ae), Ae = je([0, -le, Me]);
      return {
        LowerBody: {
          timeFraction: ee,
          position: Ae,
          rotation: je([0, 0, 0])
        },
        UpperBody: {
          timeFraction: ee,
          position: Ae,
          rotation: je([ae, 0, ne])
        },
        HeadMesh: {
          timeFraction: ee,
          position: je([0, Ke - OM - le, ie - XM + Me]),
          rotation: je([ae + Re, 0, ne])
        },
        LegLeftMesh: {
          timeFraction: ee,
          rotation: je([Ye[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: ee,
          rotation: je([Ye[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: ee,
          rotation: je([re, 0, oe])
        },
        ArmRightMesh: {
          timeFraction: ee,
          rotation: je([re, 0, -oe])
        }
      }
    }

    function uM(ee, Qe, je) {
      return kM(VM, ee, Qe, je, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function ZM(ee) {
      return "number" === typeof ee ? [ee, ee] : ee
    }

    function DM(ee, Qe, je) {
      const {
        rise: le = 0,
        shift: Me = 0,
        torso: ae = 0,
        twist: Re = 0,
        tilt: ne = 0,
        nod: Ye = 0,
        cock: re = 0,
        arms: oe = 0,
        spread: Ke = 0
      } = Qe, [ie, Ae] = ZM(oe), [we, fe] = ZM(Ke);
      return {
        TorsoNode: {
          timeFraction: ee,
          position: je([0, le, Me]),
          rotation: je([ae, Re, ne])
        },
        HeadMesh: {
          timeFraction: ee,
          rotation: je([Ye, 0, re])
        },
        ArmLeftMesh: {
          timeFraction: ee,
          rotation: je([ie, 0, we])
        },
        ArmRightMesh: {
          timeFraction: ee,
          rotation: je([Ae, 0, -fe])
        }
      }
    }
    const ea = [1.0625, -1, 0];

    function Qa(ee) {
      return "number" === typeof ee ? [ee, ee] : ee
    }

    function ja(ee, Qe, je) {
      const {
        drop: le = 0,
        shift: Me = 0,
        torso: ae = 0,
        tilt: Re = 0,
        nod: ne = 0,
        cock: Ye = 0,
        legs: re = [0, 0],
        arms: oe = 0,
        spread: Ke = 0
      } = Qe, [ie, Ae] = Qa(oe), [we, fe] = Qa(Ke), Ne = -ae, Pe = -Re, [me, pe, ce] = function(ee, Qe) {
        const [je, le, Me] = [-ea[0], ea[1], -ea[2]], ae = je * Math.cos(Qe) - le * Math.sin(Qe), Re = je * Math.sin(Qe) + le * Math.cos(Qe);
        return [ae - je, -(Re * Math.cos(ee) - Me * Math.sin(ee) - le), Re * Math.sin(ee) + Me * Math.cos(ee) - Me]
      }(Ne, Pe), ve = je([0, -le, Me]);
      return {
        TorsoNode: {
          timeFraction: ee,
          position: je([me, pe - le, ce + Me]),
          rotation: je([Ne, 0, Pe])
        },
        HeadMesh: {
          timeFraction: ee,
          rotation: je([-ne, 0, -Ye])
        },
        ArmLeftMesh: {
          timeFraction: ee,
          rotation: je([-ie, 0, -we])
        },
        ArmRightMesh: {
          timeFraction: ee,
          rotation: je([-Ae, 0, fe])
        },
        LegLeftMesh: {
          timeFraction: ee,
          position: ve,
          rotation: je([-re[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: ee,
          position: ve,
          rotation: je([-re[1], 0, 0])
        }
      }
    }
    var la = je(40982),
      Ma = je(42347),
      aa = je(42615);

    function Ra(ee, Qe, je) {
      var le, Me;
      const ae = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return ee + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - ee) * je
        },
        [Re, ne] = null !== (le = ee.legs) && void 0 !== le ? le : [0, 0],
        [Ye, re] = null !== (Me = Qe.legs) && void 0 !== Me ? Me : [0, 0];
      return {
        drop: ae(ee.drop, Qe.drop),
        shift: ae(ee.shift, Qe.shift),
        torso: ae(ee.torso, Qe.torso),
        nod: ae(ee.nod, Qe.nod),
        tilt: ae(ee.tilt, Qe.tilt),
        legs: [ae(Re, Ye), ae(ne, re)],
        arms: ae(ee.arms, Qe.arms),
        spread: ae(ee.spread, Qe.spread)
      }
    }
    const na = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      Ya = uM(4400, !0, [
        [0, na],
        [.16, {
          ...na,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, na],
        [.44, {
          ...na,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, Ra(na, xM, .7)],
        [.66, Ra(na, xM, .78)],
        [.74, Ra(na, EM, .65)],
        [.86, {
          ...na,
          drop: .14
        }],
        [1, na]
      ], "catmull-rom-spline"),
      ra = {
        ...na,
        drop: .14,
        torso: .3,
        spread: .4
      },
      oa = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      Ka = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      ia = {
        caveGolem: Ya,
        magmaGolem: uM(3600, !0, [
          [0, ra],
          [.12, {
            ...ra,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...ra,
            tilt: -.08
          }],
          [.4, {
            ...ra,
            tilt: .06,
            drop: .11
          }],
          [.52, Ra(ra, xM, .9)],
          [.62, Ra(ra, EM, .8)],
          [.7, Ra(ra, EM, .45)],
          [.78, Ra(ra, EM, .85)],
          [.9, {
            ...ra,
            drop: .17
          }],
          [1, ra]
        ], "catmull-rom-spline"),
        frostWraith: function(ee, Qe, je) {
          return kM(DM, ee, Qe, je, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, oa],
          [.14, {
            ...oa,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...oa,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...oa,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...oa,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...oa,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...oa,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...oa,
            rise: .16,
            tilt: -.04
          }],
          [1, oa]
        ], "catmull-rom-spline"),
        tikiTerror: function(ee, Qe, je) {
          return kM(ja, ee, Qe, je, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, Ka],
          [.16, {
            ...Ka,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, Ka],
          [.44, {
            ...Ka,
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
            ...Ka,
            drop: .1
          }],
          [1, Ka]
        ], "catmull-rom-spline")
      },
      Aa = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      wa = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      fa = Object.fromEntries(Object.entries(ia).map((ee => {
        let [Qe, je] = ee;
        return [Qe, (0, aa.c)((0, la.d)(je), Qe)]
      })));

    function Na(ee) {
      const Qe = function(ee) {
        var Qe;
        const je = (0, Ma.h)(ee).poseRig;
        return null !== (Qe = wa[ee]) && void 0 !== Qe ? Qe : void 0 === je ? null : Aa[je]
      }(ee);
      return null === Qe ? null : fa[Qe]
    }

    function Pa(ee) {
      return {
        "--difficulty-colour": ee
      }
    }
    const ma = (0, Ge.lazy)((() => (0, dM.c)(je.e(251).then((() => je(57368))), (ee => ee.MobPreview))));

    function pa(ee) {
      var Qe, je, le;
      let {
        picker: Me,
        controller: ae
      } = ee;
      const {
        t: Re
      } = (0, oM.F)(), ne = hM(), {
        page: Ye
      } = Me;
      return (0, iM.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: ne,
        onKeyDown: ee => {
          "ArrowLeft" === ee.key ? (ee.preventDefault(), ee.stopPropagation(), ae.previous()) : "ArrowRight" === ee.key ? (ee.preventDefault(), ee.stopPropagation(), ae.next()) : SM(ee)
        },
        style: Pa(Ye.colour),
        children: [(0, iM.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, iM.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: Me.dungeonName
          }), (0, iM.jsx)(vM.p, {
            padIgnore: !0,
            onClick: ae.dismiss
          })]
        }), (0, iM.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, iM.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, iM.jsx)(vM.i, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !Me.canPrevious,
              onClick: ae.previous,
              children: (0, iM.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, iM.jsx)(bM.e, {
                  name: "angle-up"
                })
              })
            }), (0, iM.jsxs)("div", {
              className: lM()("SkyblockBossPickerBoss", {
                Locked: !Ye.unlocked
              }),
              children: [null !== Ye.bossMobType && (0, iM.jsx)(Ge.Suspense, {
                fallback: (0, iM.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, iM.jsx)(ma, {
                  className: "SkyblockBossPickerModel",
                  mobType: Ye.bossMobType,
                  variation: Ye.bossMobVariation,
                  animation: null !== (Qe = Na(Ye.bossMobType)) && void 0 !== Qe ? Qe : void 0
                })
              }), null === Ye.bossMobType && (0, iM.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, iM.jsx)(vM.i, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !Me.canNext,
              onClick: ae.next,
              children: (0, iM.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, iM.jsx)(bM.e, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, iM.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, iM.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [Ye.beaten && (0, iM.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), Ye.label]
            }), (0, iM.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (je = Ye.bossName) && void 0 !== je ? je : "???"
            }), (0, iM.jsxs)("span", {
              className: lM()("SkyblockBossPickerRecord", {
                Locked: null !== Ye.lockedHint
              }),
              children: [null !== Ye.lockedHintHighlight && (0, iM.jsxs)(iM.Fragment, {
                children: [Ye.lockedHintHighlight.before, (0, iM.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: Pa(Ye.lockedHintHighlight.colour),
                  children: [null !== Ye.lockedHintHighlight.icon && (0, iM.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, iM.jsx)(nM.c, {
                      itemName: Ye.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), Ye.lockedHintHighlight.name]
                }), Ye.lockedHintHighlight.after]
              }), null === Ye.lockedHintHighlight && (null !== (le = Ye.lockedHint) && void 0 !== le ? le : Ye.summary)]
            })]
          }), (0, iM.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: Me.pages.map((ee => (0, iM.jsx)("span", {
              className: lM()("SkyblockBossPickerDot", {
                Current: ee.current,
                Locked: !ee.unlocked
              }),
              style: Pa(ee.colour)
            }, ee.difficulty)))
          }), (0, iM.jsx)(vM.w, {
            className: "SkyblockBossPickerFight",
            disabled: !Ye.unlocked,
            onClick: ae.enter,
            children: Re("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function ca(ee) {
      let {
        dungeon: Qe,
        select: je
      } = ee;
      return (0, iM.jsxs)(vM.i, {
        className: lM()("SkyblockDungeonCard", {
          Selected: Qe.selected
        }),
        onClick: () => {
          je(Qe.id)
        },
        children: [(0, iM.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, iM.jsx)("strong", {
            children: Qe.name
          }), (0, iM.jsx)("span", {
            children: Qe.beatenSummary
          })]
        }), (0, iM.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: Qe.difficulties.map((ee => (0, iM.jsxs)("span", {
            className: lM()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: ee.beaten
            }),
            style: Pa(ee.colour),
            title: ee.summary,
            children: [ee.beaten && (0, iM.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), ee.label]
          }, ee.difficulty)))
        })]
      })
    }

    function va(ee) {
      let {
        controller: Qe
      } = ee;
      const je = (0, KM.f)(uQ, Qe.getSnapshot()),
        {
          t: le
        } = (0, oM.F)(),
        Me = hM();
      return je.enabled ? (0, iM.jsxs)(cM.d, {
        show: je.open,
        close: Qe.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [je.picker && (0, iM.jsx)(pa, {
          picker: je.picker,
          controller: Qe
        }), !je.picker && (0, iM.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: Me,
          onKeyDown: SM,
          children: [(0, iM.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, iM.jsxs)("div", {
              children: [(0, iM.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: le("skyblockGame:dungeons")
              }), (0, iM.jsx)("p", {
                children: le("skyblockGame:dungeonsIntro")
              })]
            }), (0, iM.jsx)(vM.p, {
              padIgnore: !0,
              onClick: Qe.dismiss
            })]
          }), (0, iM.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, iM.jsx)("div", {
              className: "SkyblockDungeonList",
              children: je.dungeons.map((ee => (0, iM.jsx)(ca, {
                dungeon: ee,
                select: Qe.select
              }, ee.id)))
            }), je.detail && (0, iM.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, iM.jsx)("h3", {
                children: je.detail.name
              }), (0, iM.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: je.detail.difficulties.map((ee => (0, iM.jsxs)("li", {
                  className: lM()("SkyblockDungeonRecord", {
                    Beaten: ee.beaten
                  }),
                  children: [(0, iM.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: Pa(ee.colour),
                    children: [ee.beaten && (0, iM.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), ee.label]
                  }), (0, iM.jsx)("span", {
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

    function Sa(ee) {
      let {
        collection: Qe,
        select: je
      } = ee;
      return (0, iM.jsxs)(vM.i, {
        className: lM()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: Qe.selected,
          Locked: Qe.locked
        }),
        ariaPressed: Qe.selected,
        onClick: () => {
          je(Qe.id)
        },
        children: [(0, iM.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, iM.jsx)(nM.c, {
            itemName: Qe.icon,
            amount: 0
          })
        }), (0, iM.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, iM.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, iM.jsx)("strong", {
              children: Qe.name
            }), (0, iM.jsx)("span", {
              children: Qe.tier
            })]
          }), (0, iM.jsx)(GM, {
            percent: Qe.percent,
            label: `${Qe.name}: ${Qe.progress}`
          }), (0, iM.jsx)("span", {
            className: "SkyblockSkillXp",
            children: Qe.progress
          })]
        })]
      })
    }

    function ha(ee) {
      let {
        collection: Qe
      } = ee;
      const {
        t: je
      } = (0, oM.F)();
      return (0, iM.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, iM.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, iM.jsx)(nM.c, {
            itemName: Qe.icon,
            amount: 0
          })
        }), (0, iM.jsx)("h3", {
          children: Qe.name
        }), (0, iM.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: Qe.tier
        }), (0, iM.jsx)("p", {
          children: Qe.locked ? je("skyblockGame:collectionLocked") : Qe.count
        }), null !== Qe.nextReward && (0, iM.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, iM.jsx)("strong", {
            children: je("skyblockGame:collectionNextReward")
          }), (0, iM.jsx)("span", {
            children: Qe.nextReward
          })]
        }), (0, iM.jsx)(GM, {
          percent: Qe.percent,
          label: Qe.progress
        }), (0, iM.jsx)("p", {
          children: Qe.progress
        })]
      })
    }

    function Ga(ee) {
      let {
        controller: Qe
      } = ee;
      const je = (0, KM.f)(mj, Qe.getSnapshot()),
        {
          t: le
        } = (0, oM.F)(),
        Me = hM();
      return je.enabled ? (0, iM.jsx)(cM.d, {
        show: je.open,
        close: Qe.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, iM.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: Me,
          onKeyDown: SM,
          children: [(0, iM.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, iM.jsxs)("div", {
              children: [(0, iM.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: le("skyblockGame:collections")
              }), (0, iM.jsxs)("p", {
                children: [le("skyblockGame:collectionsIntro"), " ", je.tiersUnlocked]
              })]
            }), (0, iM.jsx)(vM.p, {
              padIgnore: !0,
              onClick: Qe.dismiss
            })]
          }), (0, iM.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: je.categories.map((ee => (0, iM.jsxs)(vM.i, {
              className: lM()("SkyblockCollectionCategory", {
                Selected: ee.selected
              }),
              ariaPressed: ee.selected,
              padTabSelected: ee.selected,
              onClick: () => {
                Qe.selectCategory(ee.id)
              },
              children: [(0, iM.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, iM.jsx)(nM.c, {
                  itemName: ee.icon,
                  amount: 0
                })
              }), (0, iM.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, iM.jsx)("strong", {
                  children: ee.label
                }), (0, iM.jsx)("span", {
                  children: ee.tiers
                })]
              })]
            }, ee.id)))
          }), (0, iM.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, iM.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: je.collections.map((ee => (0, iM.jsx)(Sa, {
                collection: ee,
                select: Qe.select
              }, ee.id)))
            }), je.detail && (0, iM.jsx)(ha, {
              collection: je.detail
            })]
          })]
        })
      }) : null
    }
    const Fa = ["completed", "active", "available", "locked"],
      ga = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function ta(ee) {
      let {
        controller: Qe
      } = ee;
      const je = (0, KM.f)(Lj, Qe.getSnapshot()),
        {
          t: le
        } = (0, oM.F)(),
        Me = hM();
      return je.enabled ? (0, iM.jsx)(cM.d, {
        show: je.open,
        close: Qe.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, iM.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: Me,
          onKeyDown: SM,
          children: [(0, iM.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, iM.jsxs)("div", {
              children: [(0, iM.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: le("skyblockDevQuests:title")
              }), (0, iM.jsx)("p", {
                children: le("skyblockDevQuests:intro")
              })]
            }), (0, iM.jsx)(vM.p, {
              onClick: Qe.dismiss
            })]
          }), (0, iM.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [Fa.map((ee => (0, iM.jsx)("span", {
              className: lM()("SkyblockQuestGraphLegendState", ee),
              children: le(`skyblockDevQuests:state_${ee}`)
            }, ee))), ga.map((ee => (0, iM.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, iM.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, iM.jsx)("line", {
                  className: lM()("SkyblockQuestGraphEdge", ee),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), le(`skyblockDevQuests:edge_${ee}`)]
            }, ee)))]
          }), (0, iM.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, iM.jsxs)("div", {
              className: lM()("SkyblockQuestGraphCanvas", {
                Planning: je.planning
              }),
              style: {
                width: je.width,
                height: je.height
              },
              children: [(0, iM.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: je.width,
                height: je.height,
                "aria-hidden": "true",
                children: [(0, iM.jsx)("defs", {
                  children: (0, iM.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, iM.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), je.edges.map((ee => (0, iM.jsx)("path", {
                  className: lM()("SkyblockQuestGraphEdge", ee.kind, {
                    InPlan: ee.inPlan
                  }),
                  d: ee.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, ee.key)))]
              }), je.nodes.map((ee => (0, iM.jsxs)("button", {
                type: "button",
                className: lM()("SkyblockQuestGraphNode", ee.state, {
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
                  Qe.hover(ee.id)
                },
                onMouseLeave: () => {
                  Qe.hover(null)
                },
                onFocus: () => {
                  Qe.hover(ee.id)
                },
                onBlur: () => {
                  Qe.hover(null)
                },
                onClick: () => {
                  Qe.jump(ee.id)
                },
                children: [(0, iM.jsx)("strong", {
                  children: ee.name
                }), (0, iM.jsx)("span", {
                  children: ee.detail
                })]
              }, ee.id)))]
            })
          })]
        })
      }) : null
    }
    const Ba = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      za = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${kj}ms`,
        "--forge-duration": "2150ms"
      },
      La = Array.from({
        length: 18
      }, ((ee, Qe) => ({
        "--ember-left": `${(4+92*(.618034*Qe%1)).toFixed(1)}%`,
        "--ember-size": 3 + Qe % 3 * 2 + "px",
        "--ember-drift": 14 * (Qe % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*Qe%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*Qe%8).toFixed(2)}s`
      })));

    function Ta(ee) {
      if (ee.style.removeProperty("--part-size"), null === ee.parentElement || "wrap" === getComputedStyle(ee.parentElement).flexWrap) return;
      const Qe = [...ee.children],
        je = getComputedStyle(ee),
        le = parseFloat(je.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        Me = (ee.clientHeight - parseFloat(je.rowGap) * (Qe.length - 1)) / Qe.length,
        ae = Qe.map((ee => {
          const Qe = getComputedStyle(ee),
            je = ee.querySelector("h3"),
            ae = ee.querySelector(".SkyblockForgeParts");
          if (null === je || null === ae) return le;
          const Re = Me - parseFloat(Qe.paddingTop) - parseFloat(Qe.paddingBottom) - je.offsetHeight - parseFloat(getComputedStyle(je).marginBottom),
            ne = parseFloat(getComputedStyle(ae).columnGap),
            Ye = ae.children.length;
          let re = 0;
          for (let le = 1; le <= Ye; le++) {
            const ee = Math.ceil(Ye / le);
            re = Math.max(re, Math.min((ae.clientWidth - ne * (le - 1)) / le, (Re - ne * (ee - 1)) / ee))
          }
          return re
        }));
      ee.style.setProperty("--part-size", `${Math.floor(Math.max(le,Math.min(...ae)))}px`)
    }

    function Ua(ee) {
      var Qe, je, le, Me, ae;
      let {
        controller: Re
      } = ee;
      const ne = (0, KM.f)(Zj, Re.getSnapshot()),
        {
          t: Ye
        } = (0, oM.F)(),
        re = hM(),
        oe = function() {
          const ee = (0, Ge.useRef)(null),
            Qe = (0, Ge.useRef)(null);
          return (0, Ge.useLayoutEffect)((() => {
            null !== ee.current && Ta(ee.current)
          })), (0, Ge.useCallback)((je => {
            var le;
            null === (le = Qe.current) || void 0 === le || le.disconnect(), Qe.current = null, ee.current = je, null !== je && (Qe.current = new ResizeObserver((() => {
              Ta(je)
            })), Qe.current.observe(je))
          }), [])
        }(),
        Ke = function(ee) {
          const Qe = (0, Ge.useRef)(null);
          return (0, Ge.useLayoutEffect)((() => {
            const ee = Qe.current;
            if (null !== ee) {
              ee.style.removeProperty("font-size");
              for (let Qe = 1.7; Qe > 1.1 && ee.scrollWidth > ee.clientWidth; Qe -= .1) ee.style.fontSize = Qe - .1 + "rem"
            }
          }), [ee]), (0, Ge.useCallback)((ee => {
            Qe.current = ee
          }), [])
        }(null === (Qe = ne.preview) || void 0 === Qe ? void 0 : Qe.name),
        Ae = (0, Ge.useRef)(null),
        we = (0, Ge.useRef)({}),
        fe = ne.forging,
        Ne = null !== (je = null === fe || void 0 === fe ? void 0 : fe.preview.tier) && void 0 !== je ? je : 0,
        Pe = null !== (le = null === fe || void 0 === fe ? void 0 : fe.preview.named) && void 0 !== le && le,
        me = (0, Ge.useMemo)((() => {
          return null === fe ? null : {
            flames: (ee = Ne, Qe = Pe, Array.from({
              length: 26 + 6 * ee + (Qe ? 20 : 0)
            }, ((ee, Qe) => {
              const je = Qe < 6,
                le = Math.random() * Math.PI * 2,
                Me = je ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                ae = Math.cos(le) * Me,
                Re = Math.sin(le) * Me - 2 - 3 * Math.random(),
                ne = Math.random(),
                [Ye, re, oe] = je ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : ne < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : ne < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [ne < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": Ye,
                "--x0": `${(.15*ae).toFixed(2)}rem`,
                "--y0": `${(.15*Re).toFixed(2)}rem`,
                "--x": `${ae.toFixed(2)}rem`,
                "--y": `${Re.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${re.toFixed(2)}rem`,
                "--duration": `${Math.round(oe)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: xj(Ne, Pe)
          };
          var ee, Qe
        }), [null === fe || void 0 === fe ? void 0 : fe.id]);
      if (!ne.enabled) return null;
      const pe = ne.preview,
        ce = ne.arriving,
        ve = null !== ce && !ce.sameSword,
        Se = null !== pe && (0, iM.jsx)(nM.c, {
          itemName: pe.baseSword,
          amount: 0,
          enchantmentTier: pe.enchantmentTier
        });
      return (0, iM.jsx)(cM.d, {
        show: ne.open,
        close: Re.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, iM.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: re,
          onKeyDown: SM,
          children: [(0, iM.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: La.map(((ee, Qe) => (0, iM.jsx)("span", {
              style: ee
            }, Qe)))
          }), (0, iM.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, iM.jsxs)("div", {
              children: [(0, iM.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: Ye("skyblockGame:forgeTitle")
              }), (0, iM.jsx)("p", {
                children: Ye("skyblockGame:forgeIntro")
              })]
            }), (0, iM.jsx)(vM.p, {
              onClick: Re.dismiss
            })]
          }), (0, iM.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, iM.jsx)("div", {
              ref: oe,
              className: lM()("SkyblockForgeSlots", {
                Locked: null !== fe
              }),
              children: ne.slots.map((ee => (0, iM.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, iM.jsx)("h3", {
                  children: ee.label
                }), (0, iM.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: ee.parts.map((Qe => (0, iM.jsx)("button", {
                    type: "button",
                    className: lM()("SkyblockForgePart", {
                      Selected: Qe.selected,
                      Missing: Qe.placeholder
                    }),
                    disabled: Qe.placeholder,
                    title: Qe.placeholder ? Ye("skyblockGame:forgePickParts") : Qe.itemName,
                    "aria-pressed": Qe.selected,
                    onClick: () => {
                      Re.select(ee.kind, Qe.material)
                    },
                    children: (0, iM.jsx)(nM.c, {
                      itemName: Qe.itemName,
                      amount: Qe.owned
                    })
                  }, Qe.material)))
                })]
              }, ee.kind)))
            }), (0, iM.jsxs)("div", {
              className: lM()("SkyblockForgeAnvil", {
                Named: null === pe || void 0 === pe ? void 0 : pe.named
              }),
              style: {
                "--tier": null === pe ? "transparent" : ie.ub[pe.enchantmentTier]
              },
              children: [(0, iM.jsxs)("div", {
                className: lM()("SkyblockForgeAltar", {
                  Forging: null !== fe
                }),
                style: null === fe ? void 0 : za,
                children: [(0, iM.jsxs)("div", {
                  className: lM()("SkyblockForgeMount", {
                    Arrive: null !== ce
                  }),
                  children: [null === pe && (0, iM.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, iM.jsx)(nM.c, {
                      itemName: ne.unformedSword,
                      amount: 0
                    })
                  }), null !== pe && (0, iM.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== pe && null === fe && (0, iM.jsx)("div", {
                    ref: Ae,
                    className: "SkyblockForgeFloat",
                    children: (0, iM.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: Se
                    })
                  }), null !== pe && (0, iM.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: Xj.map(((ee, Qe) => (0, iM.jsx)("span", {
                      className: lM()({
                        Rune: "" !== ee.rune
                      }),
                      style: ee.style,
                      children: ee.rune
                    }, Qe)))
                  }), null !== fe && null !== me && (0, iM.jsxs)(iM.Fragment, {
                    children: [(0, iM.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, iM.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: me.flames.map(((ee, Qe) => (0, iM.jsx)("span", {
                        style: ee
                      }, Qe)))
                    }), (0, iM.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: we.current,
                      children: (0, iM.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: Se
                      })
                    }), (0, iM.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, iM.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (Ne >= 4 || Pe) && (0, iM.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, iM.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: me.sparks.map(((ee, Qe) => (0, iM.jsx)("span", {
                        style: ee
                      }, Qe)))
                    }), (0, iM.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, iM.jsx)("p", {
                  className: lM()("SkyblockForgeStatus", null === (Me = ne.status) || void 0 === Me ? void 0 : Me.tone),
                  children: null === (ae = ne.status) || void 0 === ae ? void 0 : ae.text
                })]
              }), null === pe && (0, iM.jsx)("p", {
                className: lM()("SkyblockForgeName Waiting", {
                  ArriveText: ve
                }),
                children: Ye(ne.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== pe && (0, iM.jsx)("h3", {
                ref: Ke,
                className: lM()("SkyblockForgeName", {
                  ArriveText: ve
                }),
                title: pe.name,
                children: pe.name
              }), (null === pe || void 0 === pe ? void 0 : pe.named) && (0, iM.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: Ye("skyblockGame:forgeSecret")
              }), (0, iM.jsxs)(vM.w, {
                className: "SkyblockForgeButton",
                disabled: !ne.canForge,
                title: null === pe ? void 0 : Ye("skyblockGame:forgeCoalOwned", {
                  owned: String(ne.coalOwned)
                }),
                onClick: () => {
                  we.current = function(ee) {
                    const Qe = null === ee ? "none" : getComputedStyle(ee).transform,
                      je = new DOMMatrixReadOnly("none" === Qe ? void 0 : Qe);
                    return {
                      "--settle-y": `${je.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(je.b,je.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(Ae.current), uj(), Re.forge(!(0, UQ.b)())
                },
                children: [Ye("skyblockGame:forgeButton"), null !== pe && (0, iM.jsxs)("span", {
                  className: lM()("SkyblockForgeCost", {
                    Short: pe.coalShort
                  }),
                  children: [(0, iM.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, iM.jsx)(nM.c, {
                      itemName: Wj.d,
                      amount: 0
                    })
                  }), pe.coalCost]
                })]
              })]
            }), (0, iM.jsxs)("div", {
              className: lM()("SkyblockForgeDetails", {
                Named: null === pe || void 0 === pe ? void 0 : pe.named
              }),
              children: [(0, iM.jsx)("p", {
                className: lM()("SkyblockForgeLore", {
                  ArriveText: ve
                }),
                title: null === pe || void 0 === pe ? void 0 : pe.lore,
                children: null === pe || void 0 === pe ? void 0 : pe.lore
              }), (0, iM.jsxs)("dl", {
                className: lM()("SkyblockForgeStats", {
                  ArriveText: ve
                }),
                children: [null === pe && Ba.map((ee => (0, iM.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, iM.jsx)("dt", {
                    children: Ye(ee)
                  }), (0, iM.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, ee))), null === pe || void 0 === pe ? void 0 : pe.stats.map((ee => (0, iM.jsxs)("div", {
                  className: lM()("SkyblockForgeStat", {
                    Better: ee.better
                  }),
                  children: [(0, iM.jsx)("dt", {
                    children: ee.label
                  }), (0, iM.jsx)("dd", {
                    children: ee.value
                  })]
                }, ee.label)))]
              }), (0, iM.jsx)("ul", {
                className: lM()("SkyblockForgeEffects", {
                  ArriveText: ve
                }),
                children: null === pe || void 0 === pe ? void 0 : pe.effects.map((ee => (0, iM.jsx)("li", {
                  children: ee
                }, ee)))
              })]
            })]
          })]
        })
      })
    }
    var qa = je(42624);

    function Ja(ee) {
      let {
        itemName: Qe,
        amount: je,
        owned: le
      } = ee;
      return (0, iM.jsxs)("span", {
        className: lM()("SmugglerPackPrice", {
          Short: je > le
        }),
        children: [(0, iM.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, iM.jsx)(nM.c, {
            itemName: Qe,
            amount: 0
          })
        }), (0, iM.jsx)("span", {
          children: (0, rM.e)(je)
        })]
      })
    }

    function Wa(ee, Qe) {
      return Qe.justBought ? ee.justBought : Qe.soldOut ? ee.soldOut : ee.buy
    }

    function Ca(ee) {
      let {
        keys: Qe,
        deal: je,
        pending: le,
        boughtCount: Me,
        onBuy: ae
      } = ee;
      const {
        t: Re
      } = (0, oM.F)(), ne = function(ee) {
        return ee.prices.every((ee => {
          let {
            amount: Qe,
            owned: je
          } = ee;
          return Qe <= je
        }))
      }(je);
      return (0, iM.jsxs)("div", {
        className: lM()("SmugglerPackPocket", {
          Bought: je.justBought,
          Unaffordable: !ne,
          SoldOut: je.soldOut && !je.justBought
        }),
        children: [(0, iM.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, iM.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, iM.jsx)(nM.c, {
            itemName: je.itemName,
            amount: 0,
            enchantmentTier: je.enchantmentTier
          }), je.amount > 1 && (0, iM.jsx)("span", {
            className: "SmugglerPackAmount",
            children: Re(Qe.amount, {
              amount: je.amount
            })
          })]
        }), (0, iM.jsx)("h3", {
          children: je.displayName
        }), (0, iM.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, iM.jsx)("div", {
            className: "SmugglerPackPrices",
            children: je.prices.map((ee => (0, iM.jsx)(Ja, {
              ...ee
            }, ee.itemName)))
          }), (0, iM.jsx)(vM.i, {
            className: "SmugglerPackBuy",
            disabled: je.soldOut || !ne || le,
            onClick: () => {
              ae(je.slot)
            },
            children: Re(Wa(Qe, je))
          })]
        })]
      }, je.justBought ? Me : 0)
    }

    function ya(ee) {
      let {
        keys: Qe,
        open: je,
        onDismiss: le,
        wallet: Me,
        deals: ae,
        rotatesAtMs: Re,
        status: ne,
        pending: Ye,
        boughtCount: re,
        onBuy: oe,
        panelRef: Ke,
        onKeyDown: ie
      } = ee;
      const {
        t: Ae
      } = (0, oM.F)(), we = (0, qa.b)(Qe, Re, je);
      return (0, iM.jsx)(cM.d, {
        show: je,
        close: le,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, iM.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: Ke,
          onKeyDown: ie,
          children: [(0, iM.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, iM.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, iM.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, iM.jsxs)("div", {
              children: [(0, iM.jsx)("h2", {
                id: "smugglerPackTitle",
                children: Ae(Qe.title)
              }), (0, iM.jsx)("p", {
                children: Ae(Qe.intro)
              })]
            }), (0, iM.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, iM.jsx)("div", {
                className: "SmugglerPackWallet",
                children: Me.map((ee => {
                  let {
                    itemName: Qe,
                    amount: je
                  } = ee;
                  return (0, iM.jsx)(Ja, {
                    itemName: Qe,
                    amount: je,
                    owned: je
                  }, Qe)
                }))
              }), (0, iM.jsx)(vM.p, {
                onClick: le
              })]
            })]
          }), (0, iM.jsx)("div", {
            className: "SmugglerPackPockets",
            children: ae.map((ee => (0, iM.jsx)(Ca, {
              keys: Qe,
              deal: ee,
              pending: Ye,
              boughtCount: re,
              onBuy: oe
            }, ee.slot)))
          }), (0, iM.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, iM.jsx)("span", {
              className: "SmugglerPackRotates",
              children: we
            }), null !== ne && (0, iM.jsx)("span", {
              className: lM()("SmugglerPackStatus", ne.tone),
              children: ne.text
            })]
          })]
        })
      })
    }
    const Ia = "Doom Rivet",
      Ha = "Doom Crest",
      sa = {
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

    function ba(ee) {
      let {
        controller: Qe
      } = ee;
      const je = (0, KM.f)(Ql, Qe.getSnapshot()),
        le = hM();
      return je.enabled ? (0, iM.jsx)(ya, {
        keys: sa,
        open: je.open,
        onDismiss: Qe.dismiss,
        wallet: [{
          itemName: Ia,
          amount: je.rivetsOwned
        }, {
          itemName: Ha,
          amount: je.crestsOwned
        }],
        deals: je.deals.map((ee => ({
          ...ee,
          prices: [{
            itemName: Ia,
            amount: ee.rivets,
            owned: je.rivetsOwned
          }, {
            itemName: Ha,
            amount: ee.crests,
            owned: je.crestsOwned
          }].filter((ee => {
            let {
              amount: Qe
            } = ee;
            return Qe > 0
          }))
        }))),
        rotatesAtMs: je.rotatesAtMs,
        status: je.status,
        pending: je.pending,
        boughtCount: je.boughtCount,
        onBuy: Qe.buy,
        panelRef: le,
        onKeyDown: SM
      }) : null
    }

    function da(ee) {
      let {
        phase: Qe,
        className: je
      } = ee;
      return (0, iM.jsx)("span", {
        className: lM()("SkyblockMoon", `Moon-${Qe}`, je),
        "aria-hidden": "true"
      })
    }

    function ka(ee) {
      let {
        controller: Qe
      } = ee;
      const je = (0, KM.f)(Ml, Qe.getSnapshot()),
        {
          t: le
        } = (0, oM.F)();
      return je.enabled ? (0, iM.jsx)(aM.e, {
        placement: "statBars",
        children: (0, iM.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: lM()("SkyblockPassageChip", je.open && "Open"),
          "aria-label": le("skyblockGame:passageChipLabel", {
            phase: je.phaseName
          }),
          title: le("skyblockGame:passageChipLabel", {
            phase: je.phaseName
          }),
          onMouseDown: ee => {
            ee.preventDefault()
          },
          onClick: Qe.toggle,
          children: (0, iM.jsx)(da, {
            phase: je.phase
          }, je.phase)
        })
      }) : null
    }

    function Oa(ee) {
      let {
        fish: Qe
      } = ee;
      return (0, iM.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, iM.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, iM.jsx)(nM.c, {
            itemName: Qe.itemName,
            amount: 0
          })
        }), (0, iM.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, iM.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: Qe.displayName
          }), (0, iM.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: Qe.where
          })]
        })]
      })
    }

    function Xa(ee) {
      let {
        controller: Qe
      } = ee;
      const je = (0, KM.f)(Ml, Qe.getSnapshot()),
        {
          t: le
        } = (0, oM.F)(),
        Me = hM();
      return je.enabled ? (0, iM.jsx)(cM.d, {
        show: je.open,
        close: Qe.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, iM.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: Me,
          onKeyDown: SM,
          children: [(0, iM.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, iM.jsx)(da, {
              phase: je.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, iM.jsxs)("div", {
              children: [(0, iM.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: le("skyblockGame:passageTitle")
              }), (0, iM.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: je.phaseName
              })]
            }), (0, iM.jsx)(vM.p, {
              padIgnore: !0,
              onClick: Qe.dismiss
            })]
          }), (0, iM.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: le("skyblockGame:passageIntro")
          }), (0, iM.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, iM.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, iM.jsx)("h3", {
                children: le("skyblockGame:passageVisiting")
              }), (0, iM.jsx)("ul", {
                className: "SkyblockPassageList",
                children: je.visitors.map((ee => (0, iM.jsx)(Oa, {
                  fish: ee
                }, ee.itemName)))
              })]
            }), (0, iM.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== je.resting && (0, iM.jsxs)(iM.Fragment, {
                children: [(0, iM.jsx)("h3", {
                  children: le("skyblockGame:passageResting")
                }), (0, iM.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, iM.jsx)(Oa, {
                    fish: je.resting
                  })
                })]
              }), (0, iM.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, iM.jsx)(da, {
                  phase: je.nextPhase
                }), (0, iM.jsx)("span", {
                  children: je.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function xa() {
      return (0, iM.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((ee => (0, iM.jsx)("i", {
          style: {
            "--sparkle-index": ee
          }
        }, ee)))
      })
    }

    function Ea(ee) {
      var Qe;
      let {
        charm: je,
        view: le,
        controller: Me
      } = ee;
      const {
        t: ae
      } = (0, oM.F)(), Re = le.shop, ne = (null === (Qe = le.sparkle) || void 0 === Qe ? void 0 : Qe.id) === je.id;
      return (0, iM.jsxs)("li", {
        className: lM()("SkyblockLampLightCharm", je.owned && "Owned", je.socketed && "Socketed"),
        children: [ne && (0, iM.jsx)(xa, {}, le.sparkle.count), (0, iM.jsx)("h4", {
          children: je.name
        }), (0, iM.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: je.effect
        }), (0, iM.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: je.lines.map((ee => (0, iM.jsxs)("li", {
            className: lM()("SkyblockLampLightOddsLine", "better" === ee.tone ? "Better" : "worse" === ee.tone ? "Worse" : "Same"),
            children: [(0, iM.jsx)("span", {
              className: "Before",
              children: ee.before
            }), (0, iM.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, iM.jsx)("span", {
              className: "After",
              children: ee.after
            })]
          }, ee.label)))
        }), (0, iM.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: je.owned ? je.socketed ? (0, iM.jsxs)(iM.Fragment, {
            children: [(0, iM.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: ae("skyblockGame:lampLightSocketed")
            }), (0, iM.jsx)(vM.$, {
              disabled: !le.canCommand,
              ariaLabel: ae("skyblockGame:lampLightRemoveLabel", {
                charm: je.name
              }),
              onClick: () => {
                Me.socket(null)
              },
              children: ae("skyblockGame:lampLightRemove")
            })]
          }) : (0, iM.jsx)(vM.i, {
            disabled: !le.canCommand || !Re.heldRod,
            ariaLabel: ae("skyblockGame:lampLightSocketLabel", {
              charm: je.name
            }),
            onClick: () => {
              Me.socket(je.id)
            },
            children: ae("skyblockGame:lampLightSocket")
          }) : (0, iM.jsx)(vM.i, {
            disabled: !le.canCommand || !je.affordable,
            ariaLabel: ae("skyblockGame:lampLightBuyLabel", {
              item: je.name,
              cost: je.cost
            }),
            onClick: () => {
              Me.buy(je.id)
            },
            children: je.cost
          })
        })]
      })
    }

    function Va(ee) {
      var Qe;
      let {
        tint: je,
        view: le,
        controller: Me
      } = ee;
      const {
        t: ae
      } = (0, oM.F)();
      return (0, iM.jsxs)("li", {
        className: lM()("SkyblockLampLightTint", je.wearing && "Wearing"),
        style: {
          "--tint-colour": je.colour
        },
        children: [(null === (Qe = le.sparkle) || void 0 === Qe ? void 0 : Qe.id) === je.id && (0, iM.jsx)(xa, {}, le.sparkle.count), (0, iM.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, iM.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: je.name
        }), je.wearing ? (0, iM.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: ae("skyblockGame:lampLightWearing")
        }) : (0, iM.jsx)(vM.i, {
          disabled: !le.canCommand || !je.owned && !je.affordable,
          ariaLabel: je.owned ? ae("skyblockGame:lampLightWearLabel", {
            tint: je.name
          }) : ae("skyblockGame:lampLightBuyLabel", {
            item: je.name,
            cost: je.cost
          }),
          onClick: () => {
            je.owned ? Me.wearTint(je.id) : Me.buy(je.id)
          },
          children: je.owned ? ae("skyblockGame:lampLightWear") : je.cost
        })]
      })
    }

    function ua(ee) {
      let {
        controller: Qe
      } = ee;
      const je = (0, KM.f)(Pl, Qe.getSnapshot()),
        {
          t: le
        } = (0, oM.F)(),
        Me = je.shop;
      return (0, iM.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, iM.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, iM.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: je.balance
          }), (0, iM.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": je.releasing,
            className: lM()("SkyblockLampLightSwitch", je.releasing && "On"),
            disabled: je.releasing ? "ready" !== je.status : !je.canCommand,
            onClick: () => {
              Qe.setRelease(!je.releasing)
            },
            children: [(0, iM.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, iM.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), le("skyblockGame:lampLightRelease")]
          }), (0, iM.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: le("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== je.notice && (0, iM.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: je.notice
        }), null !== Me && (0, iM.jsxs)(iM.Fragment, {
          children: [(0, iM.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, iM.jsx)("h3", {
              children: le("skyblockGame:lampLightCharms")
            }), (0, iM.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: Me.oddsFor
            }), (0, iM.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((ee => (0, iM.jsx)("button", {
                type: "button",
                "aria-pressed": je.situation === ee,
                className: lM()("SkyblockLampLightSituation", je.situation === ee && "Selected"),
                onClick: () => {
                  Qe.setSituation(ee)
                },
                children: le("open" === ee ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, ee)))
            })]
          }), !Me.heldRod && (0, iM.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: le("skyblockGame:lampLightHoldRod")
          }), (0, iM.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: Me.charms.map((ee => (0, iM.jsx)(Ea, {
              charm: ee,
              view: je,
              controller: Qe
            }, ee.id)))
          }), (0, iM.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, iM.jsx)("h3", {
              children: le("skyblockGame:lampLightTints")
            })
          }), (0, iM.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, iM.jsxs)("li", {
              className: lM()("SkyblockLampLightTint", "Islands", Me.wearingIslandColours && "Wearing"),
              children: [(0, iM.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, iM.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: le("skyblockGame:lampLightIslandColours")
              }), Me.wearingIslandColours ? (0, iM.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: le("skyblockGame:lampLightWearing")
              }) : (0, iM.jsx)(vM.i, {
                disabled: !je.canCommand,
                ariaLabel: le("skyblockGame:lampLightWearLabel", {
                  tint: le("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  Qe.wearTint(null)
                },
                children: le("skyblockGame:lampLightWear")
              })]
            }), Me.tints.map((ee => (0, iM.jsx)(Va, {
              tint: ee,
              view: je,
              controller: Qe
            }, ee.id)))]
          })]
        })]
      })
    }

    function Za(ee) {
      let {
        controller: Qe
      } = ee;
      const je = (0, KM.f)(Pl, Qe.getSnapshot()),
        {
          t: le
        } = (0, oM.F)();
      return je.releasing ? (0, iM.jsx)(aM.e, {
        children: (0, iM.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            Qe.setRelease(!1)
          },
          children: [(0, iM.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, iM.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [le("skyblockGame:lampLightReleasing"), " \xb7 ", je.balance]
          }), (0, iM.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: le("skyblockGame:lampLightKeepCatches")
          }), null !== je.gained && (0, iM.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: je.gained.text
          }, je.gained.count)]
        })
      }) : null
    }

    function Da(ee) {
      let {
        island: Qe,
        view: je,
        aim: le
      } = ee;
      const {
        t: Me
      } = (0, oM.F)(), ae = Qe.featuredFish;
      return (0, iM.jsxs)("li", {
        className: lM()("SkyblockKeepersChairIsland", `Island-${Qe.id}`, Qe.favoured && "Aimed", !Qe.relit && "Dark"),
        children: [(0, iM.jsx)("h3", {
          children: Qe.name
        }), Qe.relit && null !== ae ? (0, iM.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, iM.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: Me("skyblockGame:keepersChairTideNotice")
          }), (0, iM.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, iM.jsx)(nM.c, {
              itemName: ae.itemName,
              amount: 0
            })
          }), (0, iM.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: ae.displayName
          })]
        }) : (0, iM.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, iM.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: Me("skyblockGame:keepersChairDark")
          })
        }), Qe.relit && (Qe.favoured ? (0, iM.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: Me("skyblockGame:keepersChairAimed")
        }) : (0, iM.jsx)(vM.i, {
          className: "SkyblockKeepersChairAim",
          disabled: !je.canAim,
          ariaLabel: Me("skyblockGame:keepersChairAimLabel", {
            island: Qe.name
          }),
          onClick: () => {
            le(Qe.id)
          },
          children: Me("skyblockGame:keepersChairAim")
        }))]
      }, Qe.favoured ? je.aimedCount : 0)
    }

    function eR(ee) {
      let {
        controller: Qe,
        lampLight: je
      } = ee;
      const le = (0, KM.f)(rl, Qe.getSnapshot()),
        Me = (0, KM.f)(Pl, je.getSnapshot()),
        [ae, Re] = (0, Ge.useState)("lamp"),
        {
          t: ne
        } = (0, oM.F)(),
        Ye = hM();
      if (!le.enabled) return null;
      const re = "light" === ae && Me.enabled;
      return (0, iM.jsx)(cM.d, {
        show: le.open,
        close: Qe.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, iM.jsxs)("section", {
          className: lM()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", re && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: Ye,
          onKeyDown: SM,
          children: [(0, iM.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, iM.jsxs)("div", {
              children: [(0, iM.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: ne("skyblockGame:keepersChairTitle")
              }), (0, iM.jsx)("p", {
                children: ne(re ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, iM.jsx)(vM.p, {
              padIgnore: !0,
              ariaLabel: ne("skyblockGame:keepersChairClose"),
              onClick: Qe.dismiss
            })]
          }), Me.enabled && (0, iM.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((ee => (0, iM.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === ee === re,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === ee === re ? "true" : void 0,
              className: lM()("SkyblockKeepersChairTab", "light" === ee === re && "Selected"),
              onClick: () => {
                Re(ee)
              },
              children: [ne("lamp" === ee ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === ee && (0, iM.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: Me.balance
              })]
            }, ee)))
          }), re ? (0, iM.jsx)(ua, {
            controller: je
          }) : (0, iM.jsx)(QR, {
            view: le,
            controller: Qe
          })]
        })
      })
    }

    function QR(ee) {
      let {
        view: Qe,
        controller: je
      } = ee;
      const {
        t: le
      } = (0, oM.F)();
      return (0, iM.jsxs)(iM.Fragment, {
        children: [(0, iM.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: Qe.islands.map((ee => (0, iM.jsx)(Da, {
            island: ee,
            view: Qe,
            aim: je.aim
          }, ee.id)))
        }), null !== Qe.almanac && (0, iM.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, iM.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: le("skyblockGame:passageTitle")
          }), (0, iM.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, iM.jsx)(da, {
              phase: Qe.almanac.phase
            }), Qe.almanac.phaseName]
          }), (0, iM.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, iM.jsx)(da, {
              phase: Qe.almanac.nextPhase
            }), Qe.almanac.next]
          })]
        }), (0, iM.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, iM.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: le("skyblockGame:keepersChairFavour")
          }), Qe.aimed && (0, iM.jsx)(vM.$, {
            className: "SkyblockKeepersChairRest",
            disabled: !Qe.canAim,
            onClick: () => {
              je.aim(null)
            },
            children: le("skyblockGame:keepersChairRest")
          })]
        }), null !== Qe.status && (0, iM.jsx)("p", {
          className: lM()("SkyblockKeepersChairStatus", "refused" === Qe.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: Qe.status.text
        })]
      })
    }

    function jR(ee) {
      let {
        controller: Qe
      } = ee;
      const {
        t: je
      } = (0, oM.F)(), le = (0, KM.f)(Kl, Qe.getSnapshot());
      if (!le.enabled) return null;
      const Me = le.freshCount > 0 ? je("skyblockGame:reachLogOpenNews", {
        count: le.freshCount
      }) : je("skyblockGame:reachLogOpen");
      return (0, iM.jsx)(aM.e, {
        placement: "statBars",
        children: (0, iM.jsxs)("button", {
          type: "button",
          className: lM()("SkyblockReachLogButton", le.freshCount > 0 && "HasNews", le.pending && "Pending"),
          "aria-label": Me,
          title: Me,
          onClick: Qe.ask,
          children: [le.news && (0, iM.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${le.newsToken}`), (0, iM.jsx)("span", {
            className: lM()("SkyblockReachLogIcon", le.news && "Jump"),
            "aria-hidden": "true",
            children: (0, iM.jsx)(nM.c, {
              itemName: Al,
              amount: 0
            })
          }, `icon:${le.newsToken}`), le.freshCount > 0 && (0, iM.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: le.freshCount
          })]
        })
      })
    }

    function lR(ee) {
      let {
        gift: Qe
      } = ee;
      return (0, iM.jsx)("li", {
        className: lM()("SkyblockRegularsGift", Qe.given && "Given"),
        children: Qe.text
      })
    }

    function MR(ee) {
      let {
        regular: Qe
      } = ee;
      const {
        t: je
      } = (0, oM.F)();
      return (0, iM.jsxs)("li", {
        className: lM()("SkyblockRegularsCard", Qe.tagged ? "Tagged" : "Untagged", Qe.resting && "Resting"),
        children: [(0, iM.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, iM.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: Qe.fishName,
            children: (0, iM.jsx)(nM.c, {
              itemName: Qe.itemName,
              amount: 0
            })
          }), (0, iM.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, iM.jsx)("h3", {
              children: Qe.name
            }), (0, iM.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: Qe.fishName
            })]
          })]
        }), (0, iM.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: Qe.line
        }), (0, iM.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, iM.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: Qe.size
          }), Qe.tagged && (0, iM.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: Qe.resting ? je("skyblockGame:regularsResting") : Qe.meetings
          })]
        }), (0, iM.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: Qe.chance
        }), (0, iM.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: Qe.gifts.map((ee => (0, iM.jsx)(lR, {
            gift: ee
          }, ee.text)))
        }), Qe.history.length > 0 && (0, iM.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: Qe.history.map(((ee, Qe) => (0, iM.jsx)("li", {
            children: ee
          }, Qe)))
        })]
      })
    }

    function aR(ee) {
      let {
        controller: Qe,
        island: je
      } = ee;
      const {
        t: le
      } = (0, oM.F)(), Me = (0, KM.f)(Wl, Qe.getSnapshot()), ae = Me.islands.find((ee => ee.id === je));
      if (!Me.enabled || void 0 === ae) return null;
      const Re = le("skyblockGame:regularsOpen");
      return (0, iM.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": Re,
        title: Re,
        onClick: () => {
          Qe.openIsland(je)
        },
        children: [(0, iM.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: le("skyblockGame:regularsTitle")
        }), ae.regulars.map((ee => (0, iM.jsx)("span", {
          className: lM()("SkyblockRegularsStripIcon", ee.tagged && "Tagged"),
          title: ee.name,
          children: (0, iM.jsx)(nM.c, {
            itemName: ee.itemName,
            amount: 0
          })
        }, ee.id)))]
      })
    }

    function RR(ee) {
      var Qe;
      let {
        controller: je
      } = ee;
      const le = (0, KM.f)(Wl, je.getSnapshot()),
        {
          t: Me
        } = (0, oM.F)(),
        ae = hM();
      if (!le.enabled) return null;
      const Re = null !== (Qe = le.islands.find((ee => ee.id === le.selected))) && void 0 !== Qe ? Qe : null;
      return (0, iM.jsx)(cM.d, {
        show: le.open,
        close: je.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, iM.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: ae,
          onKeyDown: SM,
          children: [(0, iM.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, iM.jsxs)("div", {
              children: [(0, iM.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: Me("skyblockGame:regularsTitle")
              }), (0, iM.jsx)("p", {
                children: Me("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, iM.jsx)(vM.p, {
              padIgnore: !0,
              onClick: je.dismiss
            })]
          }), (0, iM.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: le.islands.map((ee => {
              const Qe = ee.id === le.selected;
              return (0, iM.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": Qe,
                "data-pad-tab": !0,
                "data-pad-selected": Qe ? "true" : void 0,
                className: lM()("SkyblockReachLogTab", `Island-${ee.id}`, Qe && "Selected", ee.charm.given && "GoldPage"),
                onClick: () => {
                  je.selectIsland(ee.id)
                },
                children: (0, iM.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: ee.name
                })
              }, ee.id)
            }))
          }), (0, iM.jsxs)("div", {
            className: lM()("SkyblockRegularsPage", null !== Re && `Island-${Re.id}`),
            role: "tabpanel",
            children: [(0, iM.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: Me("skyblockGame:regularsHow")
            }), null !== Re && (0, iM.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: Re.regulars.map((ee => (0, iM.jsx)(MR, {
                regular: ee
              }, ee.id)))
            })]
          }), null !== Re && (0, iM.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, iM.jsx)("span", {
              className: lM()("SkyblockRegularsCharm", Re.charm.given && "Given"),
              children: Re.charm.text
            })
          })]
        })
      })
    }
    const nR = [{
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
      YR = Array.from({
        length: 6
      }, ((ee, Qe) => ({
        "--x": `${(88*(.618034*Qe%1)).toFixed(1)}%`,
        "--y": `${(10+37*Qe%70).toFixed(1)}%`,
        "--size": 7 + Qe % 3 * 3 + "rem",
        "--drift-x": 3 * (Qe % 3 - 1) + "rem",
        "--drift-y": 2 * (Qe % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + Qe % 4 * 3 + "s",
        "--delay": 2.5 * -Qe + "s"
      }))),
      rR = Array.from({
        length: 14
      }, ((ee, Qe) => ({
        "--left": `${(3+94*((.618034*Qe+.3)%1)).toFixed(1)}%`,
        "--size": 4 + Qe % 4 * 2 + "px",
        "--sway": Qe % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*Qe%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*Qe%12).toFixed(2)}s`
      }))),
      oR = (0, Ge.memo)((function(ee) {
        let {
          island: Qe
        } = ee;
        return (0, iM.jsxs)("div", {
          className: lM()("SkyblockReachLogDepths", null !== Qe && `Island-${Qe}`),
          "aria-hidden": "true",
          children: [nR.map(((ee, Qe) => (0, iM.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: ee
          }, `shaft${Qe}`))), YR.map(((ee, Qe) => (0, iM.jsx)("span", {
            className: lM()("SkyblockReachLogMote", Qe % 2 === 1 && "Violet"),
            style: ee
          }, `mote${Qe}`))), rR.map(((ee, Qe) => (0, iM.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: ee
          }, `bubble${Qe}`)))]
        })
      })),
      KR = 100;

    function iR(ee) {
      let {
        view: Qe
      } = ee;
      const {
        t: je
      } = (0, oM.F)();
      if (null === Qe || 0 === Qe.total) return null;
      const le = KR * Qe.aspect,
        Me = je("skyblockGame:hiddenWatersCount", {
          found: Qe.found,
          total: Qe.total
        });
      return (0, iM.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${je("skyblockGame:hiddenWatersTitle")}: ${Me}`,
        children: [(0, iM.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${le}`,
          "aria-hidden": "true",
          children: [Qe.islands.map(((ee, Qe) => (0, iM.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (ee.left + ee.width / 2) * KR,
            cy: (ee.top + ee.height / 2) * le,
            rx: ee.width / 2 * KR,
            ry: ee.height / 2 * le
          }, Qe))), Qe.pins.map(((ee, Qe) => (0, iM.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: ee.left * KR,
            cy: ee.top * le,
            r: 13
          }, Qe)))]
        }), (0, iM.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, iM.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: je("skyblockGame:hiddenWatersTitle")
          }), (0, iM.jsx)("span", {
            className: Qe.found === Qe.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: Me
          })]
        })]
      })
    }

    function AR(ee) {
      let {
        view: Qe,
        island: je
      } = ee;
      const {
        t: le
      } = (0, oM.F)(), Me = null === Qe || void 0 === Qe ? void 0 : Qe.glimpses.get(je);
      return void 0 === Me || 0 === Me.length ? null : (0, iM.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, iM.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: le("skyblockGame:hiddenWatersGlimpsed")
        }), (0, iM.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: Me.map((ee => (0, iM.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, iM.jsx)(nM.c, {
              itemName: ee,
              amount: 0
            })
          }, ee)))
        })]
      })
    }
    const wR = ["Bronze", "Silver", "Gold"],
      fR = [{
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
      NR = fR.slice(0, 2);

    function PR(ee) {
      return ee ? fR : NR
    }

    function mR(ee) {
      let {
        fish: Qe,
        letGoShown: je
      } = ee;
      const {
        t: le
      } = (0, oM.F)();
      return (0, iM.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [wR.map(((ee, je) => {
          const Me = je < Qe.marks;
          return (0, iM.jsx)("span", {
            className: lM()("SkyblockReachLogPip", ee, Me && "Earned", Me && Qe.fresh && je === Qe.marks - 1 && "Newest"),
            title: le(il[je])
          }, ee)
        })), (0, iM.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), PR(je).map(((ee, je) => (0, iM.jsx)("span", {
          className: lM()("SkyblockReachLogRibbon", ee.className, !0 === Qe.ribbons[je] && "Earned"),
          title: le(ee.titleKey)
        }, ee.className)))]
      })
    }

    function pR(ee) {
      let {
        letGoShown: Qe,
        haloShown: je
      } = ee;
      const {
        t: le
      } = (0, oM.F)();
      return (0, iM.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, iM.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: le("skyblockGame:reachLogMarks"),
          children: [(0, iM.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), le("skyblockGame:reachLogLegendMarks")]
        }), PR(Qe).map((ee => (0, iM.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: le(ee.titleKey),
          children: [(0, iM.jsx)("span", {
            className: lM()("SkyblockReachLogRibbon", ee.className, "Earned")
          }), le(ee.legendKey)]
        }, ee.className))), (0, iM.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: le("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, iM.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), le("skyblockGame:reachLogLegendGlimmer")]
        }), je && (0, iM.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: le("skyblockGame:reachLogHaloTitle"),
          children: [(0, iM.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), le("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function cR(ee) {
      let {
        returner: Qe
      } = ee;
      return (0, iM.jsxs)("div", {
        className: lM()("SkyblockReachLogReturner", Qe.back && "Back"),
        children: [(0, iM.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, iM.jsx)(nM.c, {
            itemName: Qe.itemName,
            amount: 0
          })
        }), (0, iM.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: Qe.line
        })]
      })
    }

    function vR(ee) {
      let {
        fish: Qe,
        letGoShown: je
      } = ee;
      const {
        t: le
      } = (0, oM.F)();
      return (0, iM.jsxs)("li", {
        className: lM()("SkyblockReachLogCard", Qe.caught ? "Caught" : "Unknown", Qe.marks >= 3 && "GoldCard", Qe.fresh && "Fresh", Qe.visitor && "Visitor"),
        children: [Qe.visitor && (0, iM.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: le("skyblockGame:reachLogVisitor")
        }), Qe.fresh && Array.from({
          length: 4
        }, ((ee, Qe) => (0, iM.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, Qe))), (0, iM.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [Qe.halo && (0, iM.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: le("skyblockGame:reachLogHaloTitle")
          }), (0, iM.jsx)(nM.c, {
            itemName: Qe.itemName,
            amount: 0
          }), Qe.glimmer && (0, iM.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: le("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, iM.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: Qe.name
        }), (0, iM.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: Qe.chance
        }), (0, iM.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: Qe.best
        }), (0, iM.jsx)(mR, {
          fish: Qe,
          letGoShown: je
        })]
      })
    }

    function SR(ee) {
      let {
        page: Qe,
        letGoShown: je,
        hiddenWaters: le
      } = ee;
      const {
        t: Me
      } = (0, oM.F)();
      return Qe.awake ? (0, iM.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: Qe.fish.map((ee => (0, iM.jsx)(vR, {
          fish: ee,
          letGoShown: je
        }, ee.itemName)))
      }) : (0, iM.jsxs)(iM.Fragment, {
        children: [(0, iM.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: Me("skyblockGame:reachLogAsleep")
        }), (0, iM.jsx)(AR, {
          view: le,
          island: Qe.id
        })]
      })
    }

    function hR(ee) {
      var Qe, je;
      let {
        controller: le,
        regulars: Me,
        hiddenWaters: ae
      } = ee;
      const Re = (0, KM.f)(Kl, le.getSnapshot()),
        ne = function(ee) {
          return (0, KM.f)(sl, ee.getSnapshot())
        }(ae),
        Ye = (0, KM.f)(Wl, Me.getSnapshot()),
        {
          t: re
        } = (0, oM.F)(),
        oe = hM();
      if (!Re.enabled) return null;
      const Ke = null !== (Qe = Re.pages.find((ee => ee.id === Re.selected))) && void 0 !== Qe ? Qe : null;
      return (0, iM.jsx)(cM.d, {
        show: Re.open,
        close: le.dismiss,
        togglePointerLock: !1,
        className: lM()("SkyblockSkillsOverlay", Ye.open && "SkyblockReachLogUnderLedger"),
        children: (0, iM.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: oe,
          onKeyDown: SM,
          children: [(0, iM.jsx)(oR, {
            island: null !== (je = null === Ke || void 0 === Ke ? void 0 : Ke.id) && void 0 !== je ? je : null
          }), (0, iM.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, iM.jsxs)("div", {
              children: [(0, iM.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: re("skyblockGame:reachLogTitle")
              }), (0, iM.jsx)("p", {
                children: re("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, iM.jsx)(iR, {
              view: ne
            }), (0, iM.jsx)(vM.p, {
              padIgnore: !0,
              onClick: le.dismiss
            })]
          }), (0, iM.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: Re.pages.map((ee => {
              const Qe = ee.id === Re.selected,
                je = ee.fish.some((ee => ee.fresh));
              return (0, iM.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": Qe,
                "data-pad-tab": !0,
                "data-pad-selected": Qe ? "true" : void 0,
                className: lM()("SkyblockReachLogTab", `Island-${ee.id}`, Qe && "Selected", !ee.awake && "Asleep", ee.gold && "GoldPage", je && "HasNews"),
                onClick: () => {
                  le.selectPage(ee.id)
                },
                children: [(0, iM.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: ee.name
                }), ee.awake && (0, iM.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: re("skyblockGame:reachLogCaughtCount", {
                    caught: ee.caught,
                    total: ee.total
                  })
                })]
              }, ee.id)
            }))
          }), (0, iM.jsxs)("div", {
            className: lM()("SkyblockReachLogPage", null !== Ke && `Island-${Ke.id}`),
            role: "tabpanel",
            children: [null !== Ke && (0, iM.jsx)(SR, {
              page: Ke,
              letGoShown: Re.letGoShown,
              hiddenWaters: ne
            }), !0 === (null === Ke || void 0 === Ke ? void 0 : Ke.awake) && null !== Ke.returner && (0, iM.jsx)(cR, {
              returner: Ke.returner
            }), !0 === (null === Ke || void 0 === Ke ? void 0 : Ke.awake) && (0, iM.jsx)(aR, {
              controller: Me,
              island: Ke.id
            })]
          }), (0, iM.jsx)("footer", {
            className: lM()("SkyblockReachLogFooter", null !== Ke && `Island-${Ke.id}`, !0 === (null === Ke || void 0 === Ke ? void 0 : Ke.gold) && "GoldPage"),
            children: !0 === (null === Ke || void 0 === Ke ? void 0 : Ke.gold) ? (0, iM.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: re("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, iM.jsxs)(iM.Fragment, {
              children: [(0, iM.jsx)(pR, {
                letGoShown: Re.letGoShown,
                haloShown: !0 === (null === Ke || void 0 === Ke ? void 0 : Ke.fish.some((ee => ee.halo)))
              }), (0, iM.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: re("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var GR = je(6884);

    function FR(ee) {
      let {
        conversation: Qe,
        completedLabel: je
      } = ee;
      return (0, iM.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, iM.jsxs)("header", {
          children: [(0, iM.jsx)("h3", {
            children: Qe.questName
          }), Qe.completed && (0, iM.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: je
          })]
        }), Qe.lines.map((ee => (0, iM.jsx)(GR.b, {
          display: ee.display
        }, ee.key)))]
      })
    }

    function gR(ee) {
      let {
        controller: Qe
      } = ee;
      const {
        t: je
      } = (0, oM.F)(), le = (0, KM.f)(dl, Qe.getSnapshot()), Me = hM();
      if (!le.enabled) return null;
      const ae = !le.loading && 0 === le.conversations.length;
      return (0, iM.jsx)(cM.d, {
        show: le.open,
        close: Qe.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, iM.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: Me,
          onKeyDown: SM,
          children: [(0, iM.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, iM.jsxs)("div", {
              children: [(0, iM.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: je("skyblockDialogue:title")
              }), (0, iM.jsx)("p", {
                children: je("skyblockDialogue:intro")
              })]
            }), (0, iM.jsx)(vM.p, {
              padIgnore: !0,
              onClick: Qe.dismiss
            })]
          }), (0, iM.jsxs)("div", {
            className: lM()("SkyblockDialogueBody", {
              SingleColumn: null !== le.questFocus || 0 === le.characters.length
            }),
            children: [null === le.questFocus && le.characters.length > 0 && (0, iM.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: le.characters.map((ee => (0, iM.jsx)(vM.i, {
                className: lM()("SkyblockDialogueCharacter", {
                  Selected: ee.selected
                }),
                onClick: () => {
                  Qe.selectCharacter(ee.id)
                },
                children: (0, iM.jsx)(YM.e, {
                  text: ee.styling
                })
              }, ee.id)))
            }), (0, iM.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== le.questFocus && (0, iM.jsx)(vM.i, {
                className: "SkyblockDialogueBack",
                onClick: Qe.showCharacters,
                children: je("skyblockDialogue:allCharacters")
              }), le.loading && (0, iM.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: je("skyblockDialogue:loading")
              }), ae && (0, iM.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: je(null === le.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), le.conversations.map((ee => (0, iM.jsx)(FR, {
                conversation: ee,
                completedLabel: le.completedLabel
              }, ee.questId)))]
            })]
          })]
        })
      })
    }

    function tR(ee) {
      let {
        controller: Qe
      } = ee;
      const je = (0, KM.f)(El, Qe.getSnapshot()),
        {
          t: le
        } = (0, oM.F)(),
        Me = hM();
      return je.enabled ? (0, iM.jsx)(cM.d, {
        show: je.open,
        close: Qe.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, iM.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: Me,
          onKeyDown: SM,
          children: [(0, iM.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, iM.jsxs)("div", {
              children: [(0, iM.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: le("skyblockGame:autographBook")
              }), (0, iM.jsx)("p", {
                children: le("skyblockGame:autographBookIntro")
              })]
            }), (0, iM.jsx)(vM.p, {
              padIgnore: !0,
              onClick: Qe.dismiss
            })]
          }), (0, iM.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, iM.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, iM.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, iM.jsx)("strong", {
                  children: je.total
                }), (0, iM.jsx)("span", {
                  children: le("skyblockGame:autographTotal")
                })]
              }), (0, iM.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, iM.jsx)("strong", {
                  children: je.rankTotal
                }), (0, iM.jsx)("span", {
                  children: le("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === je.entries.length ? (0, iM.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: le("skyblockGame:autographBookEmpty")
            }) : (0, iM.jsx)("ul", {
              className: "SkyblockAutographList",
              children: je.entries.map((ee => (0, iM.jsxs)("li", {
                className: lM()("SkyblockAutograph", {
                  Ranked: null !== ee.rank
                }),
                style: null === ee.rank ? void 0 : {
                  color: ee.rank.colour
                },
                children: [null !== ee.rank && (0, iM.jsx)(bM.e, {
                  className: "SkyblockAutographRankIcon",
                  name: ee.rank.icon,
                  kit: (0, bM.f)(ee.rank.icon)
                }), (0, iM.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, iM.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: ee.name
                  }), (0, iM.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== ee.rank && (0, iM.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: ee.rank.label
                    }), (0, iM.jsx)("span", {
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
    const BR = (0, Ge.memo)((function(ee) {
        let {
          controller: Qe
        } = ee;
        return (0, iM.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: Qe.display.mountWaypoint,
          children: [(0, iM.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, iM.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, iM.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, iM.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, iM.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, iM.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      zR = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function LR(ee) {
      return "next" === ee.phase ? "\u2192" : zR[ee.kind]
    }
    const TR = (0, Ge.memo)((function(ee) {
      let {
        controller: Qe,
        display: je
      } = ee;
      const le = (0, KM.f)(xQ, Qe.getNotificationSnapshot()),
        [Me, ae] = (0, Ge.useState)(!1);
      return (0, KM.e)("qteStateUpdated", (ee => {
        ae(ee.isActive)
      })), (0, iM.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (Me ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [le && (0, iM.jsxs)("div", {
          className: `SkyblockQuestNotification ${le.kind} ${le.phase}`,
          style: {
            "--quest-notification-duration": `${le.durationMs}ms`,
            ...le.accent && {
              "--quest-notification-accent": le.accent
            }
          },
          children: [(0, iM.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (le.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, iM.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: LR(le)
            }), le.iconItem && (0, iM.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, iM.jsx)(nM.c, {
                itemName: le.iconItem,
                amount: 0
              })
            })]
          }), (0, iM.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, iM.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: le.title
            }), (0, iM.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, iM.jsx)(JM.e, {
                text: le.name
              })
            }), le.description && (0, iM.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, iM.jsx)(JM.e, {
                text: le.description
              })
            }), le.reward && (0, iM.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, iM.jsx)(JM.e, {
                text: le.reward
              })
            })]
          })]
        }, le.token), (null === le || void 0 === le ? void 0 : le.waypointNameKey) && (0, iM.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": le.waypointNameKey,
          "data-notification-token": le.token,
          ref: je.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${le.token}`)]
      })
    }));

    function UR(ee) {
      const Qe = parseInt(ee.replace("#", ""), 16);
      return `${Qe>>16&255}, ${Qe>>8&255}, ${255&Qe}`
    }
    const qR = (0, Ge.memo)((function(ee) {
      let {
        controller: Qe
      } = ee;
      const {
        t: je
      } = (0, oM.F)(), le = (0, KM.f)(cj, Qe.getSnapshot());
      if (!le) return null;
      const Me = "arrival" === le.phase;
      return (0, iM.jsxs)("div", {
        className: lM()("SkyblockPortalTransit", {
          Departure: !Me,
          Arrival: Me
        }),
        style: {
          "--portal-rgb": UR(le.colour),
          "--portal-duration": `${le.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, iM.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, iM.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            Qe.finishArrival(le.token)
          }
        }), (0, iM.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, iM.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !Me && (0, iM.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: je("skyblockGame:portalTransitHeading")
          }), (0, iM.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: je(le.zoneNameKey)
          })]
        })]
      }, le.token)
    }));

    function JR() {
      const ee = document.querySelector(".SkyblockHudCoins"),
        Qe = null === ee || void 0 === ee ? void 0 : ee.getBoundingClientRect();
      return Qe && Qe.width > 0 ? {
        x: Qe.left + Math.min(Qe.width, 24) / 2,
        y: Qe.top + Qe.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function WR(ee) {
      return {
        x: ee.left + ee.width / 2,
        y: ee.top + ee.height / 2
      }
    }

    function CR() {
      var ee;
      const Qe = null === (ee = document.querySelector(".HotBar")) || void 0 === ee ? void 0 : ee.getBoundingClientRect();
      return Qe && Qe.width > 0 ? WR(Qe) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function yR(ee) {
      let {
        items: Qe,
        origins: je,
        target: le
      } = ee;
      return (0, iM.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: Qe.map(((ee, Qe) => {
          const Me = je[Qe];
          return (0, iM.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${Me.x}px`,
              top: `${Me.y}px`,
              "--item-dx": le.x - Me.x + "px",
              "--item-dy": le.y - Me.y + "px",
              "--item-delay": 2e3 + 160 * Qe + "ms",
              "--item-flight": "700ms"
            },
            children: (0, iM.jsx)(nM.c, {
              itemName: ee.dailyRewardItemName,
              amount: 0
            })
          }, ee.dailyRewardItemName)
        }))
      })
    }

    function IR(ee, Qe) {
      const je = -Math.PI / 2 + 1.25 * (ee / (Qe - 1) * 2 - 1),
        le = 70 + ee % 3 * 22;
      return {
        x: Math.cos(je) * le,
        y: Math.sin(je) * le * .7
      }
    }

    function HR(ee) {
      let {
        origin: Qe,
        target: je,
        count: le
      } = ee;
      const Me = [];
      for (let ae = 0; ae < le; ae++) {
        const ee = IR(ae, le);
        Me.push((0, iM.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${Qe.x}px`,
            top: `${Qe.y}px`,
            "--coin-bx": `${ee.x}px`,
            "--coin-by": `${ee.y}px`,
            "--coin-dx": je.x - Qe.x + "px",
            "--coin-dy": je.y - Qe.y + "px",
            "--coin-delay": `${gj(ae,le)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, iM.jsx)(nM.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, ae))
      }
      return (0, iM.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: Me
      })
    }

    function sR(ee) {
      let {
        day: Qe
      } = ee;
      const je = Fe[Qe - 1];
      return (0, iM.jsxs)(iM.Fragment, {
        children: [(0, iM.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, iM.jsx)(nM.c, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, rM.e)(je.dailyRewardCoins)]
        }), je.dailyRewardItems.map((ee => (0, iM.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, iM.jsx)(nM.c, {
            itemName: ee.dailyRewardItemName,
            amount: 0
          }), "\xd7", ee.dailyRewardItemAmount]
        }, ee.dailyRewardItemName)))]
      })
    }

    function bR(ee) {
      let {
        day: Qe
      } = ee;
      const je = te(Qe);
      return (0, iM.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: Fe.map(((ee, le) => {
          const Me = le + 1;
          return (0, iM.jsxs)("li", {
            className: lM()("SkyblockDailyRewardTile", {
              Claimed: Me < Qe && Me !== je,
              Today: Me === Qe,
              Tomorrow: Me === je,
              Jackpot: Me === ge
            }),
            children: [(0, iM.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: Me
            }), (0, iM.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, iM.jsx)(nM.c, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, rM.e)(ee.dailyRewardCoins)]
            }), ee.dailyRewardItems.map((ee => (0, iM.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, iM.jsx)(nM.c, {
                itemName: ee.dailyRewardItemName,
                amount: 0
              }), "\xd7", ee.dailyRewardItemAmount]
            }, ee.dailyRewardItemName)))]
          }, Me)
        }))
      })
    }

    function dR(ee) {
      let {
        view: Qe
      } = ee;
      const {
        t: je
      } = (0, oM.F)(), le = (0, Ge.useRef)(null), Me = (0, Ge.useRef)(null), [ae, Re] = (0, Ge.useState)(null);
      (0, Ge.useLayoutEffect)((() => {
        var ee;
        const Qe = null === (ee = le.current) || void 0 === ee ? void 0 : ee.getBoundingClientRect();
        if (Qe) {
          var je, ae;
          const ee = Array.from(null !== (je = null === (ae = Me.current) || void 0 === ae ? void 0 : ae.children) && void 0 !== je ? je : [], (ee => WR(ee.getBoundingClientRect())));
          Re({
            origin: WR(Qe),
            target: JR(),
            itemOrigins: ee,
            itemTarget: CR()
          })
        }
      }), []);
      const ne = te(Qe.day),
        Ye = function(ee, Qe) {
          const [je, le] = (0, Ge.useState)((() => (0, UQ.b)() ? ee : 0));
          return (0, Ge.useEffect)((() => {
            if ((0, UQ.b)()) return;
            const je = performance.now();
            let Me = 0;
            const ae = Re => {
              const ne = Math.min(Math.max((Re - je) / Qe, 0), 1);
              le(Math.round(ee * (1 - (1 - ne) ** 3))), ne < 1 && (Me = requestAnimationFrame(ae))
            };
            return Me = requestAnimationFrame(ae), () => {
              cancelAnimationFrame(Me)
            }
          }), [ee, Qe]), je
        }(Qe.coins, 450);
      return (0, iM.jsxs)("div", {
        className: lM()("SkyblockDailyReward", {
          Jackpot: Qe.day === ge
        }),
        style: {
          "--daily-duration": `${Qe.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, iM.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, iM.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, iM.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, iM.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: je("skyblockGame:dailyRewardTitle")
            }), (0, iM.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: je("skyblockGame:dailyRewardDay", {
                day: String(Qe.day)
              })
            })]
          }), (0, iM.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: le,
            children: [(0, iM.jsx)(nM.c, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, iM.jsxs)("span", {
              children: ["+", (0, rM.e)(Ye)]
            })]
          }), Qe.items.length > 0 && (0, iM.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: Me,
            children: Qe.items.map((ee => (0, iM.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, iM.jsx)(nM.c, {
                itemName: ee.dailyRewardItemName,
                amount: 0
              }), "\xd7", ee.dailyRewardItemAmount]
            }, ee.dailyRewardItemName)))
          }), (0, iM.jsx)(bR, {
            day: Qe.day
          }), (0, iM.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [je("skyblockGame:dailyRewardComeBack"), (0, iM.jsx)(sR, {
              day: ne
            })]
          })]
        }), null !== ae && (0, iM.jsx)(HR, {
          origin: ae.origin,
          target: ae.target,
          count: Qe.flyingCoins
        }), null !== ae && ae.itemOrigins.length === Qe.items.length && (0, iM.jsx)(yR, {
          items: Qe.items,
          origins: ae.itemOrigins,
          target: ae.itemTarget
        })]
      })
    }
    const kR = (0, Ge.memo)((function(ee) {
        let {
          controller: Qe
        } = ee;
        const je = (0, KM.f)(hj, Qe.getSnapshot());
        return je ? (0, iM.jsx)(dR, {
          view: je
        }, je.token) : null
      })),
      OR = "Gold Coin";

    function XR(ee) {
      return 650 + 220 * ee
    }

    function xR(ee) {
      return {
        "--letter-delay": `${XR(ee)}ms`,
        "--letter-land": `${XR(ee)+300}ms`
      }
    }

    function ER(ee) {
      let {
        letterCount: Qe
      } = ee;
      return (0, iM.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, iM.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, iM.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, iM.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: Qe
        }, ((ee, Qe) => (0, iM.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: xR(Qe),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, Qe)))]
      })
    }

    function VR(ee) {
      var Qe, je, le;
      let {
        letter: Me,
        index: ae
      } = ee;
      const {
        t: Re
      } = (0, oM.F)(), ne = null !== (Qe = null === (je = Me.items[0]) || void 0 === je ? void 0 : je.itemName) && void 0 !== Qe ? Qe : OR;
      return (0, iM.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: xR(ae),
        children: [(0, iM.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, iM.jsx)(nM.c, {
            itemName: ne,
            amount: 0
          })
        }), (0, iM.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: Re(Me.reasonKey, null !== (le = Me.reasonParams) && void 0 !== le ? le : void 0)
        }), (0, iM.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [Me.coins > 0 && (0, iM.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, iM.jsx)(nM.c, {
              itemName: OR,
              amount: 0
            }), "+", (0, rM.e)(Me.coins)]
          }), Me.items.map(((ee, Qe) => (0, iM.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, iM.jsx)(nM.c, {
              itemName: ee.itemName,
              amount: 0
            }), ee.label, " \xd7", ee.amount]
          }, Qe)))]
        })]
      })
    }

    function uR(ee) {
      let {
        view: Qe
      } = ee;
      const {
        t: je
      } = (0, oM.F)();
      return (0, iM.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${Qe.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${XR(Qe.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, iM.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, iM.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, iM.jsx)(ER, {
              letterCount: Qe.letters.length
            }), (0, iM.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: je("skyblockGame:mailboxTitle")
            })]
          }), (0, iM.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: Qe.letters.map(((ee, Qe) => (0, iM.jsx)(VR, {
              letter: ee,
              index: Qe
            }, Qe)))
          }), Qe.more > 0 && (0, iM.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: je("skyblockGame:mailboxMore", {
              count: String(Qe.more)
            })
          })]
        })
      })
    }
    const ZR = (0, Ge.memo)((function(ee) {
      let {
        controller: Qe
      } = ee;
      const je = (0, KM.f)(Bj, Qe.getSnapshot());
      return je ? (0, iM.jsx)(uR, {
        view: je
      }, je.token) : null
    }));

    function DR(ee) {
      let {
        controller: Qe
      } = ee;
      const {
        t: je
      } = (0, oM.F)(), le = (0, KM.f)(pl, Qe.getSnapshot());
      if (null === le) return null;
      const Me = le.fullSet ? "empty" === le.fuelState ? {
        text: je("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: je("skyblockGame:magmawardHudFullSet", {
          worn: String(le.wornCount)
        }),
        tone: "partial"
      };
      return (0, iM.jsx)(aM.e, {
        placement: "statBars",
        children: (0, iM.jsxs)("div", {
          className: lM()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${le.fuelState}`, {
            "SkyblockMagmawardHud-partial": !le.fullSet,
            "SkyblockMagmawardHud-armed": le.fullSet && "empty" !== le.fuelState
          }),
          children: [null !== le.flare && (0, iM.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${le.flare}`
          }, `flare:${le.flareToken}`), (0, iM.jsx)("div", {
            className: lM()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: le.setLit
            }),
            children: le.pieces.map(((ee, Qe) => (0, iM.jsx)("div", {
              className: lM()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: ee.worn,
                SkyblockMagmawardPieceJustWorn: ee.justWorn
              }),
              children: (0, iM.jsx)(nM.c, {
                itemName: ee.itemName,
                amount: 0
              })
            }, `${Qe}:${ee.wornToken}`)))
          }, `pieces:${le.setLitToken}`), (0, iM.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, iM.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, iM.jsxs)("div", {
              className: lM()("SkyblockMagmawardFuelCounter", le.pulse && `SkyblockMagmawardFuelCounter-${le.pulse}`),
              children: [(0, iM.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, iM.jsx)(nM.c, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, iM.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: le.fuel
              })]
            }, `counter:${le.pulseToken}`), "burn" === le.pulse && (0, iM.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${le.pulseToken}`)]
          }), Me && (0, iM.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${Me.tone} SmallTextBold`,
            children: Me.text
          })]
        })
      })
    }

    function en(ee) {
      let {
        controller: Qe
      } = ee;
      const {
        t: je,
        selectedLanguage: le
      } = (0, oM.F)(), Me = (0, KM.f)(vl, Qe.getSnapshot());
      return null === Me ? null : (0, iM.jsx)(aM.e, {
        placement: "statBars",
        children: (0, iM.jsxs)("div", {
          className: lM()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: Me.inRange
          }),
          style: {
            "--glowtide-colour": Me.colour
          },
          "aria-label": je("skyblockGame:glowtideChipLabel"),
          children: [(0, iM.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), Me.inRange ? (0, iM.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: je("skyblockGame:glowtideChipInRange")
          }, `call:${Me.inRangeToken}`) : (0, iM.jsxs)(iM.Fragment, {
            children: [(0, iM.jsx)("div", {
              ref: Qe.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, iM.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: je("skyblockGame:waypointDistance", {
                distance: ve(Me.distance, le.code)
              })
            })]
          })]
        })
      })
    }

    function Qn(ee) {
      let {
        controller: Qe
      } = ee;
      const {
        t: je
      } = (0, oM.F)(), le = (0, KM.f)(hl, Qe.getSnapshot());
      return null === le ? null : (0, iM.jsx)(aM.e, {
        placement: "statBars",
        children: (0, iM.jsxs)("div", {
          className: lM()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: le.full
          }),
          "aria-label": je("skyblockGame:glowMeterLabel", {
            fill: String(le.fill),
            capacity: String(le.capacity)
          }),
          children: [le.burst && (0, iM.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${le.burstToken}`), (0, iM.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, iM.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${le.ratio})`
              }
            }), le.gained && (0, iM.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${le.gainToken}`), le.full && Array.from({
              length: 5
            }, ((ee, Qe) => (0, iM.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, Qe)))]
          }), le.full && le.rares.map((ee => (0, iM.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, iM.jsx)(nM.c, {
              itemName: ee,
              amount: 0
            })
          }, ee))), le.ready && (0, iM.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, iM.jsx)("span", {
              children: je("skyblockGame:glowMeterReady")
            })
          }, `ready:${le.fullToken}`)]
        })
      })
    }

    function jn(ee) {
      let {
        controller: Qe
      } = ee;
      const {
        t: je
      } = (0, oM.F)(), le = (0, KM.f)(Fl, Qe.getSnapshot());
      if (null === le) return null;
      const Me = "waiting" === le.phase,
        ae = {
          animationDuration: `${le.waitMs}ms`,
          animationDelay: -le.elapsedMs + "ms"
        },
        Re = Me ? void 0 : {
          animationDuration: `${le.waitMs}ms`
        };
      return (0, iM.jsxs)("div", {
        className: Me ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [Me && (0, iM.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((ee, Qe) => (0, iM.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, Qe))), (0, iM.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: ae
          }), (0, iM.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, iM.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, iM.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: ae
            })]
          }), (0, iM.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, iM.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: Re,
          children: je(le.line)
        }, le.lineIndex)]
      }, le.token)
    }

    function Mn(ee) {
      let {
        chart: Qe,
        showHere: je,
        className: le
      } = ee;
      return (0, iM.jsx)("div", {
        className: lM()("SkyblockTideChartGrid", le, null !== Qe.pictureName && "Complete"),
        "aria-hidden": "true",
        children: Qe.cells.map(((ee, le) => {
          const Me = 0 !== (Qe.pulseCells & 1 << le),
            ae = Qe.castCell === le;
          return (0, iM.jsx)("span", {
            className: lM()("SkyblockTideChartCell", `Cell-${ee}`, Me && "Pulse", ae && "Cast", je && Qe.hereCell === le && "Here")
          }, `${le}:${Me?`p${Qe.pulseToken}`:""}:${ae?`c${Qe.castToken}`:""}`)
        }))
      })
    }

    function an(ee) {
      let {
        controller: Qe
      } = ee;
      const je = (0, KM.f)(tl, Qe.getSnapshot()),
        {
          t: le
        } = (0, oM.F)(),
        Me = je.chip;
      if (!je.enabled || null === Me) return null;
      const ae = le("skyblockGame:tideChartsChipLabel", {
        island: Me.islandName,
        lit: String(Me.lit),
        ink: String(Me.ink)
      });
      return (0, iM.jsx)(aM.e, {
        placement: "statBars",
        children: (0, iM.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: lM()("SkyblockTideChartsChip", je.open && "Open", null !== Me.pictureName && "Complete"),
          "aria-label": ae,
          title: ae,
          onMouseDown: ee => {
            ee.preventDefault()
          },
          onClick: Qe.toggle,
          children: [(0, iM.jsx)(Mn, {
            chart: Me,
            showHere: !1,
            className: "Mini"
          }), (0, iM.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [Me.lit, "/", Me.ink]
          })]
        })
      })
    }

    function Rn(ee) {
      let {
        controller: Qe
      } = ee;
      const je = (0, KM.f)(tl, Qe.getSnapshot()),
        {
          t: le
        } = (0, oM.F)(),
        Me = hM(),
        ae = je.card;
      return je.enabled && null !== ae ? (0, iM.jsx)(cM.d, {
        show: je.open,
        close: Qe.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, iM.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: Me,
          onKeyDown: SM,
          children: [(0, iM.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, iM.jsxs)("div", {
              children: [(0, iM.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: le("skyblockGame:tideChartsTitle")
              }), (0, iM.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: le("skyblockGame:tideChartsIntro")
              })]
            }), (0, iM.jsx)(vM.p, {
              padIgnore: !0,
              ariaLabel: le("skyblockGame:tideChartsClose"),
              onClick: Qe.dismiss
            })]
          }), je.tabs.length > 1 && (0, iM.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": le("skyblockGame:tideChartsIslands"),
            children: je.tabs.map((ee => (0, iM.jsx)("button", {
              type: "button",
              className: lM()("SkyblockTideChartsTab", ee.selected && "Selected"),
              "aria-pressed": ee.selected,
              onClick: () => {
                Qe.UA(ee.island)
              },
              children: ee.name
            }, ee.island)))
          }), (0, iM.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, iM.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": ae.gridLabel,
              children: (0, iM.jsx)(Mn, {
                chart: ae,
                showHere: !0,
                className: "Large"
              })
            }), (0, iM.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, iM.jsx)("h3", {
                children: ae.islandName
              }), (0, iM.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: ae.litText
              }), null === ae.pictureName ? (0, iM.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: le("skyblockGame:tideChartsPictureHidden")
              }) : (0, iM.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: le("skyblockGame:tideChartsPictureRevealed", {
                  picture: ae.pictureName
                })
              }, ae.pictureName), (0, iM.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, iM.jsxs)("li", {
                  children: [(0, iM.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), le("skyblockGame:tideChartsLegendLit")]
                }), (0, iM.jsxs)("li", {
                  children: [(0, iM.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), le("skyblockGame:tideChartsLegendClear")]
                }), null !== ae.hereCell && (0, iM.jsxs)("li", {
                  children: [(0, iM.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), le("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, iM.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, iM.jsx)("span", {
                  children: je.turnsText
                }), (0, iM.jsx)("span", {
                  children: je.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function nn(ee) {
      var Qe;
      let {
        controller: je
      } = ee;
      const {
        selectedLanguage: le
      } = (0, oM.F)(), Me = le.code;
      (0, Ge.useEffect)((() => {
        je.setTranslator(((ee, Qe) => (0, oM.z)(Me, ee, Qe)), Me, ((ee, Qe) => (0, oM.w)(Me, ee, Qe)))
      }), [je, Me]);
      const ae = (0, KM.f)(oe, je.map.getSnapshot()),
        {
          openInGameMenuName: Re
        } = (0, MM.n)(["openInGameMenuName"]);
      return (0, iM.jsxs)(iM.Fragment, {
        children: [(0, iM.jsx)(TR, {
          controller: je.quests,
          display: je.navigation.display
        }), ae.enabled && !Re && (0, iM.jsx)(TM, {
          controller: je.navigation
        }), (0, iM.jsx)(AM, {
          controller: je,
          minimap: ae.enabled && (null === (Qe = ae.presentation) || void 0 === Qe ? void 0 : Qe.minimap) && (0, iM.jsx)(LM, {
            view: ae.presentation.minimap,
            navigation: je.navigation,
            controller: je.map
          }),
          children: (0, iM.jsx)(sM, {
            controller: je.quests,
            surface: "hud"
          })
        }), (0, iM.jsx)(BR, {
          controller: je.navigation
        }), (0, iM.jsx)(qR, {
          controller: je.portalTransit
        }), (0, iM.jsx)(kR, {
          controller: je.dailyReward
        }), (0, iM.jsx)(ZR, {
          controller: je.mailbox
        }), (0, iM.jsx)(DR, {
          controller: je.magmaward
        }), (0, iM.jsx)(en, {
          controller: je.glowtide
        }), (0, iM.jsx)(ka, {
          controller: je.passage
        }), (0, iM.jsx)(an, {
          controller: je.tideCharts
        }), (0, iM.jsx)(Qn, {
          controller: je.glowMeter
        }), (0, iM.jsx)(jR, {
          controller: je.reachLog
        }), (0, iM.jsx)(jn, {
          controller: je.hushWait
        }), (0, iM.jsx)(Za, {
          controller: je.lampLight
        }), (0, iM.jsx)(UM, {
          controller: je.skills,
          surface: "hud"
        })]
      })
    }

    function Yn(ee) {
      let {
        controller: Qe
      } = ee;
      return (0, iM.jsxs)(iM.Fragment, {
        children: [(0, iM.jsx)(zM, {
          controller: Qe.map,
          navigation: Qe.navigation
        }), (0, iM.jsx)(UM, {
          controller: Qe.skills,
          surface: "menu"
        }), (0, iM.jsx)(sM, {
          controller: Qe.quests,
          surface: "menu"
        }), (0, iM.jsx)(va, {
          controller: Qe.dungeons
        }), (0, iM.jsx)(Ga, {
          controller: Qe.collections
        }), (0, iM.jsx)(ta, {
          controller: Qe.questGraph
        }), (0, iM.jsx)(Ua, {
          controller: Qe.forge
        }), (0, iM.jsx)(ba, {
          controller: Qe.smuggler
        }), (0, iM.jsx)(eR, {
          controller: Qe.keepersChair,
          lampLight: Qe.lampLight
        }), (0, iM.jsx)(hR, {
          controller: Qe.reachLog,
          regulars: Qe.regulars,
          hiddenWaters: Qe.hiddenWaters
        }), (0, iM.jsx)(RR, {
          controller: Qe.regulars
        }), (0, iM.jsx)(Xa, {
          controller: Qe.passage
        }), (0, iM.jsx)(Rn, {
          controller: Qe.tideCharts
        }), (0, iM.jsx)(gR, {
          controller: Qe.dialogue
        }), (0, iM.jsx)(tR, {
          controller: Qe.autographs
        })]
      })
    }
    var rn = je(39981);
    const Kn = Cj + kj;

    function An(ee, Qe) {
      const je = [{
        sound: "rpgKnifeSlice1",
        beat: Cj,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: Cj,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: Cj,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: Cj,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: Cj,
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
        UA: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: Kn + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        UA: !0,
        beat: Kn + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: Kn + 60,
        lead: 180,
        volume: .5 + .06 * ee,
        rate: .82 + .07 * ee
      }];
      return ee >= 4 && je.push({
        sound: "exp_levelup",
        beat: Kn + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), Qe && je.push({
        sound: "trumpetFlare",
        beat: Kn + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), je.push({
        sound: "harp_pling",
        beat: yj,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), je
    }
    class wn {
      constructor(ee) {
        this.deps = ee, this.pending = new Map, this.localHook = null
      }
      hookWaiting(ee, Qe) {
        this.pending.delete(ee);
        const je = this.deps.now();
        if (null === Qe) {
          var le;
          if ((null === (le = this.localHook) || void 0 === le ? void 0 : le.hookId) === ee) {
            const ee = je >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(ee)
          }
          return
        }
        const Me = je + Qe;
        this.settle(ee, Me) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(ee, {
          untilMs: je + 1e3,
          biteAtMs: Me
        }))
      }
      getLocalHook() {
        var ee, Qe;
        return null !== (ee = null === (Qe = this.localHook) || void 0 === Qe ? void 0 : Qe.hookId) && void 0 !== ee ? ee : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const ee = this.deps.now();
        for (const [Qe, {
            untilMs: je,
            biteAtMs: le
          }] of this.pending)(this.settle(Qe, le) || ee > je) && this.pending.delete(Qe)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(ee, Qe) {
        const je = this.deps.getLineOwner(ee);
        if (null === je) return !1;
        if (!this.deps.isLocalPlayer(je)) return !0;
        if (this.localHook = {
            hookId: ee,
            biteAtMs: Qe
          }, !this.deps.isHushWaiting()) {
          const [Qe, je] = this.deps.getHookPosition(ee);
          this.deps.onCastLanded(Qe, je)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var fn = je(3600);
    const Nn = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      Pn = {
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
    class mn {
      constructor(ee) {
        this.deps = ee, this.tell = null
      }
      receiveTell(ee) {
        let {
          biteTellTier: Qe
        } = ee;
        this.tell = {
          tier: Qe,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(ee) {
        const Qe = this.tell;
        if (this.tell = null, !ee) return;
        const je = null !== Qe && this.deps.now() - Qe.atMs <= 3e3 ? Qe.tier : 0;
        this.deps.vibrate(Nn[je])
      }
      burstAtHook() {
        const ee = this.tell,
          Qe = this.deps.getLocalHookPosition();
        null === ee || ee.burst || null === Qe || (ee.burst = !0, this.deps.playParticles(function(ee, Qe) {
          let [je, le, Me] = Qe;
          const {
            count: ae,
            rise: Re,
            colour: ne
          } = Pn[ee], [Ye, re, oe] = ne;
          return {
            texture: "glint",
            pos1: [je - .3, le, Me - .3],
            pos2: [je + .3, le + .2, Me + .3],
            dir1: [-.6, Re, -.6],
            dir2: [.6, 1.4 * Re, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: ae,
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
              minColor: [Ye, re, oe, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [Ye, re, oe, 0],
              maxColor: [Ye, re, oe, 0]
            }],
            blendMode: fn.e.Add,
            hideDist: 48
          }
        }(ee.tier, Qe)))
      }
    }
    var pn = je(1474),
      cn = je(2388),
      vn = je(42),
      Sn = je(42631),
      hn = je(862);
    const Gn = hn.h.hP * hn.h.playerEyeToHeightRatio;
    class Fn {
      constructor(ee) {
        this.host = ee, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      WK(ee) {
        this.lava = ee, this.nextUpdateAt = 0
      }
      IK() {
        var ee;
        const Qe = this.host.now();
        if (Qe < this.nextUpdateAt) return;
        this.nextUpdateAt = Qe + 250;
        const je = this.host.playerPosition(),
          le = je && this.findNearest([je[0], je[1] + Gn, je[2]]);
        if (!le || le.distance >= 40) return void this.stop();
        const Me = .5 * Math.min(1, (40 - le.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(Me) : this.loop = this.host.play("lavaFlow", Me, le.position, 40 + Gn, 9, !0), null === (ee = this.loop) || void 0 === ee || ee.setPosition(le.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var ee;
        null === (ee = this.loop) || void 0 === ee || ee.stop(), this.loop = null
      }
      findNearest(ee) {
        let Qe = -1,
          je = 1 / 0;
        for (let le = 0; le < this.lava.length; le += 3) {
          const Me = this.lava[le] - ee[0],
            ae = this.lava[le + 1] - ee[1],
            Re = this.lava[le + 2] - ee[2],
            ne = Me * Me + ae * ae + Re * Re;
          ne < je && (je = ne, Qe = le)
        }
        return Qe < 0 ? null : {
          position: [this.lava[Qe], this.lava[Qe + 1], this.lava[Qe + 2]],
          distance: Math.sqrt(je)
        }
      }
    }
    var gn = je(2511),
      tn = je(42639);
    const Bn = {
      "Grey Portal": "Gray"
    };
    for (const Wn of ie.Pc) Bn[`${Wn} Portal`] = Wn;
    const zn = Object.keys(Bn),
      Ln = Object.fromEntries(zn.map((ee => [ee, (0, ie.W)(ie.K[`${(0,ie.Ne)(Bn[ee])}Team`])])));
    Object.fromEntries(zn.map((ee => [ee, ie.K[`${(0,ie.Ne)(Bn[ee])}UiText`]])));
    class Tn {
      constructor(ee, Qe) {
        this.presentation = ee, this.portal = Qe, this.unlocked = void 0
      }
      WK(ee) {
        const Qe = !1 === this.unlocked && ee;
        this.unlocked = ee, this.IK();
        const {
          min: je,
          max: le,
          unlockedBlock: Me
        } = this.portal;
        if (Qe && this.presentation.hasChunk(...je)) {
          const [ee, Qe, ae] = Ln[Me];
          this.presentation.playParticles({
            pos1: [...je],
            pos2: le.map((ee => ee + 1)),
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
              minColor: [ee, Qe, ae, 1],
              maxColor: [Math.min(255, ee + 55), Math.min(255, Qe + 55), Math.min(255, ae + 90), 1]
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
        const Qe = this.unlocked ? this.portal.unlockedBlock : null !== (ee = this.portal.lockedBlock) && void 0 !== ee ? ee : "Light Gray Portal",
          {
            min: je,
            max: le
          } = this.portal;
        for (let Me = je[0]; Me <= le[0]; Me++)
          for (let ee = je[1]; ee <= le[1]; ee++)
            for (let ae = je[2]; ae <= le[2]; ae++) this.presentation.hasChunk(Me, ee, ae) && this.presentation.Dp(Me, ee, ae) !== Qe && this.presentation.eP(Me, ee, ae, Qe)
      }
    }
    var Un = je(42486);
    je(42470);
    const qn = {
        farming_1: {
          raises: ee => "NPC" === ee.type && "chef" === ee.variation,
          rise: .4
        },
        fishing_1: {
          raises: ee => "Draugr Warper" === ee.type,
          rise: .4
        }
      },
      Jn = (ee, Qe, je, le) => {
        let {
          localPlayerId: ae
        } = le;
        const Re = new QM({
          translate: (ee, Qe) => (0, oM.z)(pn.h.get().getCurrentLanguageCode(), ee, Qe),
          translateWithIcons: (ee, Qe) => (0, oM.w)(pn.h.get().getCurrentLanguageCode(), ee, Qe),
          setMenuOpen: ee => {
            ee ? (0, Xe.H)() : (0, Xe.r)()
          },
          dismissMenu: Xe.s,
          publishSkills: ee => {
            xe.i.iK(bQ, ee, !0)
          },
          publishQuests: ee => {
            xe.i.iK(XQ, ee, !0)
          },
          publishQuestNotification: ee => {
            xe.i.iK(xQ, ee, !0)
          },
          publishDungeons: ee => {
            xe.i.iK(uQ, ee, !0)
          },
          publishCollections: ee => {
            xe.i.iK(mj, ee, !0)
          },
          publishMap: ee => {
            xe.i.iK(oe, ee, !0)
          },
          publishHud: ee => {
            xe.i.iK(Zl, ee, !0)
          },
          publishPortalTransit: ee => {
            xe.i.iK(cj, ee, !0)
          },
          isLoadingScreenUp: () => MM.d.get("loadingOverlayVisible"),
          publishDailyReward: ee => {
            xe.i.iK(hj, ee, !0)
          },
          publishMailbox: ee => {
            xe.i.iK(Bj, ee, !0)
          },
          publishQuestGraph: ee => {
            xe.i.iK(Lj, ee, !0)
          },
          publishForge: ee => {
            xe.i.iK(Zj, ee, !0)
          },
          publishSmuggler: ee => {
            xe.i.iK(Ql, ee, !0)
          },
          publishKeepersChair: ee => {
            xe.i.iK(rl, ee, !0)
          },
          publishReachLog: ee => {
            xe.i.iK(Kl, ee, !0)
          },
          publishLampLight: ee => {
            xe.i.iK(Pl, ee, !0)
          },
          publishMagmaward: ee => {
            xe.i.iK(pl, ee, !0)
          },
          publishGlowtide: ee => {
            xe.i.iK(vl, ee, !0)
          },
          publishGlowMeter: ee => {
            xe.i.iK(hl, ee, !0)
          },
          publishHushWait: ee => {
            xe.i.iK(Fl, ee, !0)
          },
          publishPassage: ee => {
            xe.i.iK(Ml, ee, !0)
          },
          publishTideCharts: ee => {
            xe.i.iK(tl, ee, !0)
          },
          publishRegulars: ee => {
            xe.i.iK(Wl, ee, !0)
          },
          publishHiddenWaters: ee => {
            xe.i.iK(sl, ee, !0)
          },
          publishDialogue: ee => {
            xe.i.iK(dl, ee, !0)
          },
          publishAutographs: ee => {
            xe.i.iK(El, ee, !0)
          },
          onDailyRewardStarted: ee => {
            Le.playSound(ae, ee.day === ge ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (ee, Qe) => {
            Le.playSound(ae, "exp_collect", .35, 1 + .6 * ee / (Qe - 1)), xe.i.iK(Gj, ee === Qe - 1)
          },
          onDailyRewardItemLanded: ee => {
            Le.playSound(ae, "pickUp", .6, 1 + .15 * ee)
          },
          onMailboxStarted: () => {
            Le.playSound(ae, "rpgMetalClick", .6, 1), Le.playSound(ae, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            Le.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: vn.k,
          requestTracking: ee => {
            Le.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: ee
            })
          },
          requestDungeonEnter: (ee, Qe) => {
            Le.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: ee,
              dungeonEnterDifficulty: Qe
            })
          },
          requestQuestJump: ee => {
            Le.sendMessageToServer(Ue, {
              devQuestsAction: "jump",
              devQuestsQuestId: ee
            })
          },
          requestQuestArrive: (ee, Qe) => {
            Le.sendMessageToServer(Ue, {
              devQuestsAction: "arrive",
              devQuestsQuestId: ee,
              devQuestsCompletes: Qe
            })
          },
          requestForge: ee => {
            let {
              blade: Qe,
              guard: je,
              handle: le
            } = ee;
            Le.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: Qe,
              forgeGuard: je,
              forgeHandle: le
            })
          },
          requestDialogue: () => {
            Le.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (ee, Qe) => {
            Le.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: ee,
              smugglerSlot: Qe
            })
          },
          requestKeepersChairAim: ee => {
            Le.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: ee
            })
          },
          requestReachLogOpen: () => {
            Le.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: ee => {
            Le.sendMessageToServer("skyblockLampLightCommand", ee)
          },
          requestTravel: ee => {
            Le.sendMessageToServer("skyblockMapTravel", ee)
          }
        });
        let ne, Ye, re, Ke, Ae, we, pe, ce, ve, Se, Fe, te, ze, Le, Te = null;
        const qe = qn[null !== je && void 0 !== je ? je : ""],
          ye = (ee, Qe) => {
            null !== qe && void 0 !== qe && qe.raises(Qe) && Le.setNametagOffset(ee, qe.rise)
          },
          se = new mn({
            getLocalHookPosition: () => {
              const ee = be.getLocalHook();
              return null !== ee && Le.checkValid(ee) ? Le.nG(ee) : null
            },
            playParticles: ee => {
              Le.playParticleEffect(ee)
            },
            vibrate: ee => {
              Ee.e.play("fishBite", ee)
            },
            now: () => performance.now()
          }),
          be = new wn({
            getLineOwner: ee => Le.checkValid(ee) ? Le.getLineOwner(ee) : null,
            isLocalPlayer: ee => Le.isLocalPlayer(ee),
            getHookPosition: ee => {
              const [Qe, , je] = Le.nG(ee);
              return [Qe, je]
            },
            isHushWaiting: () => {
              var ee;
              return "waiting" === (null === (ee = Re.hushWait.getSnapshot()) || void 0 === ee ? void 0 : ee.phase)
            },
            onCastLanded: (ee, Qe) => {
              Re.tideCharts.castLanded(ee, Qe)
            },
            onLocalHookSettled: () => {
              se.onLocalHookSettled()
            },
            onLocalWaitEnded: ee => {
              se.onLocalWaitEnded(ee)
            },
            now: () => performance.now()
          }),
          Ve = new Fn({
            now: () => performance.now(),
            playerPosition: () => Le.checkValid(ae) ? Le.nG(ae) : null,
            play: (ee, Qe, je, le, Me, Re) => Le.playSound(ae, ee, Qe, 1, {
              UQ: je,
              maxHearDist: le,
              refDistance: Me
            }, Re)
          }),
          ue = new Map;
        let Ze;
        return {
          plugins: {
            lavaParticles: (0, Oe.d)(ae, (() => !Ve.listsLava))
          },
          onCreate: ee => {
            Le = ee, Te = new tn.SkyblockEntityFacing(ee, qe ? ye : null), Re.portalTransit.resumeArrival(null !== je && void 0 !== je ? je : null), (null !== je && void 0 !== je ? je : Me) === Me && (Ze = xe.i.subscribe("toggleMenu", (ee => {
              "inventory|Workbench" === ee && "cross_to_hub" === Re.quests.getTrackedQuestId() && Le.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [le, Me] of Object.entries(null !== (Qe = Je[null !== je && void 0 !== je ? je : ""]) && void 0 !== Qe ? Qe : {})) {
              var Qe;
              ue.set(le, new Tn({
                hasChunk: (Qe, je, le) => ee.isBlockInLoadedChunk(Qe, je, le),
                Dp: (Qe, je, le) => ee.blockIdToBlockName(ee.getBlockId(Qe, je, le)),
                eP: (Qe, je, le, Me) => {
                  ee.eP(Qe, je, le, Me)
                },
                playParticles: Qe => {
                  ee.playParticleEffect(Qe)
                }
              }, Me))
            }
            ze = (0, gn.f)((ee => (0, gQ.f)(ee) ? (0, gQ.b)(ee) : null)), Re.resolveItemName = (Qe, je) => {
              const le = ee.getItemStat(ae, Qe, "displayName");
              return le && "object" === typeof le && "translationKey" in le ? je(le.translationKey, (0, oM.v)(le.params, cn.e.shown)) : "string" === typeof le ? je(le) : Qe
            }, Re.quests.notifications.onShown = ee => {
              "quest" === ee ? Le.playSound(ae, "magicAccent1", 1, 1) : "skillLevel" === ee ? Le.playSound(ae, "magicAccent1", 1, .6) : "landmark" === ee ? Le.playSound(ae, "trumpetFlare", 1, .6) : "npcNote" === ee ? Le.playSound(ae, "magicAccent2", .8, 1.1) : "started" === ee ? Le.playSound(ae, (0, rn.f)("bigDrumSwish"), 1, 1) : Le.playSound(ae, (0, rn.f)("rpgHandleSmallLeather"), 1, 1)
            }, Re.forge.onPartSelected = () => {
              Le.playSound(ae, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, Re.forge.onOpened = () => {
              ! function(ee) {
                ee.preloadSounds(An(4, !0).map((ee => ee.sound)))
              }(ee)
            }, Re.forge.onForgeStarted = (Qe, je, le) => function(ee, Qe, je, le, Me) {
              const ae = [],
                Re = [],
                ne = je => {
                  const le = ee.playSound(Qe, je.UA ? (0, rn.f)(je.sound) : je.sound, je.volume, je.rate);
                  le && (Re.push(le), void 0 !== je.cutAfter && ae.push(setTimeout((() => {
                    le.fade(le.getVolume(), 0, 300)
                  }), je.cutAfter)))
                };
              for (const Ye of An(je, le)) Me ? ae.push(setTimeout((() => {
                ne(Ye)
              }), Math.max(0, Ye.beat - Ye.lead / Ye.rate))) : Ye.beat !== Cj && "magicAccent2" !== Ye.sound && "trumpetFlare" !== Ye.sound || ne(Ye);
              return () => {
                for (const ee of ae) clearTimeout(ee);
                for (const ee of Re) ee.fade(ee.getVolume(), 0, 120)
              }
            }(ee, ae, Qe, je, le), Re.smuggler.onBought = () => {
              (0, Sn.d)(Le, ae)
            }, Re.compass.register(new fe(Re.map, !0)), Re.compass.register(new fe(Re.map, !1)), Re.compass.register(new Pe(Re.map)), Re.compass.register(new me((() => Re.quests.getSnapshot().compassTarget)));
            for (const je of ["enemy", "npc"]) Re.compass.register(new Ne(Re.map, je, (Qe => ee.checkValid(Qe) ? ee.nG(Qe) : void 0), (Qe => ee.isAlive(Qe))))
          },
          onAfterRender: (ee, Qe) => {
            const je = Le.checkValid(ae) ? Le.nG(ae) : null;
            Re.navigation.afterRender(je, performance.now(), Qe), Re.glowtide.afterRender(je, Qe.cameraHeading), Re.tideCharts.afterRender(je), be.afterRender()
          },
          onClose: () => {
            var ee, Qe, je, le, Me, ae, oe, ie, we, fe, Ne, Pe, me, he, Ge;
            Ze && xe.i.unsubscribe(Ze), null === (ee = ze) || void 0 === ee || ee(), Ve.dispose(), null === (Qe = Te) || void 0 === Qe || Qe.dispose(), be.dispose(), Re.dispose(), null === (je = ne) || void 0 === je || je(), null === (le = Ye) || void 0 === le || le(), null === (Me = re) || void 0 === Me || Me(), null === (ae = Ke) || void 0 === ae || ae(), null === (oe = Ae) || void 0 === oe || oe(), null === (ie = pe) || void 0 === ie || ie(), null === (we = undefined) || void 0 === we || we(), null === (fe = ce) || void 0 === fe || fe(), null === (Ne = ve) || void 0 === Ne || Ne(), null === (Pe = Se) || void 0 === Pe || Pe(), null === (me = Fe) || void 0 === me || me(), null === (he = undefined) || void 0 === he || he(), null === (Ge = te) || void 0 === Ge || Ge()
          },
          onPlayerChangeBlock: (ee, Qe, le, Me, ne, Ye) => {
            if (ee === ae && "Air" === Ye) {
              const ee = Le.getClientOption(ae, "creative");
              Re.skills.predictBlock([Qe, le, Me], ne, ee);
              const Ye = function(ee, Qe) {
                  if ("hub" === Qe || "farming_1" === Qe || "mining_1" === Qe) return !Ie.has(ee) || "hub" !== Qe && "mining_1" !== Qe ? Object.hasOwn(Ce, ee) ? Ce[ee] : void 0 : We
                }(ne, je),
                re = ("hub" === je || "mining_1" === je) && (ie.Fd.some((ee => ee === ne)) || Object.hasOwn(He, ne) || "mining_1" === je && "Block of Coal" === ne);
              ee || void 0 === Ye && !re || Le.eP(Qe, le, Me, null !== Ye && void 0 !== Ye ? Ye : We)
            }
          },
          onPlayerAttackEntity: (ee, Qe) => {
            if (ee !== ae || "Player" !== Le.getEntityType(Qe)) return;
            const [je, le, Me] = Le.nG(Qe);
            Le.burstParticlePreset("critical", [je, le + 1, Me], 10)
          },
          onChangeBlockFail: ee => {
            for (const {
                ma: Qe
              }
              of ee) Re.skills.rejectBlock(Qe)
          },
          onReceivedMessageFromServer: (ee, Qe) => {
            if ("skyblockGatedPortal" === ee) {
              var je;
              const [ee, le] = Qe;
              return void(null === (je = ue.get(ee)) || void 0 === je || je.WK(le))
            }
            if ("skyblockDailyReward" === ee) return void Re.dailyReward.WK(Qe);
            if ("skyblockMailbox" === ee) return void Re.mailbox.WK(Qe);
            if ("skyblockPortalTransit" === ee) return void Re.portalTransit.WK(Qe);
            if ("skyblockLava" === ee) return void Ve.WK(Qe);
            if ("skyblockForge" === ee) return void Re.forge.WK(Qe);
            if ("skyblockMagmaward" === ee) return void Re.magmaward.WK(Qe);
            if ("skyblockGlowtide" === ee) return void Re.glowtide.WK(Qe);
            if ("skyblockGlowMeter" === ee) return void Re.glowMeter.WK(Qe);
            if ("skyblockHushWait" === ee) return void Re.hushWait.WK(Qe);
            if ("skyblockPassage" === ee) {
              const ee = Qe;
              return Re.passage.WK(ee), Re.reachLog.receivePassagePhase(ee.passagePhase), Se ??= (0, he.u)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: Re.passage.show
              }), void Re.keepersChair.receivePassage({
                keepersChairPassagePhase: ee.passagePhase,
                keepersChairPassageNextPhase: ee.passageNextPhase,
                keepersChairPassageTurnsInMs: ee.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === ee) {
              const ee = Qe;
              return Re.tideCharts.WK(ee), void(ee.tideCharts.length > 0 && (Fe ??= (0, he.u)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: Re.tideCharts.show
              })))
            }
            if (ee === de.C) {
              var le;
              const {
                hookId: ee,
                waiting: je
              } = Qe;
              return void be.hookWaiting(ee, null !== (le = null === je || void 0 === je ? void 0 : je.remainingMs) && void 0 !== le ? le : null)
            }
            if ("skyblockBiteTell" === ee) return void se.receiveTell(Qe);
            if ("skyblockSmuggler" === ee) return void Re.smuggler.WK(Qe);
            if ("skyblockKeepersChair" === ee) return Re.keepersChair.WK(Qe), void Re.lampLight.setAtChair(Re.keepersChair.isAtChair());
            if ("skyblockLampLight" === ee) {
              const ee = Qe;
              var Me;
              if (Re.lampLight.WK(ee), ee.lampLightReleasing) ve ??= (0, he.u)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  Re.lampLight.setRelease(!1)
                }
              });
              else null === (Me = ve) || void 0 === Me || Me(), ve = void 0;
              return
            }
            if ("skyblockRegulars" === ee) return void Re.regulars.WK(Qe);
            if ("skyblockHiddenWaters" === ee) return void Re.hiddenWaters.WK(Qe);
            if ("skyblockReachLog" === ee) return Re.reachLog.WK(Qe), void(ce ??= (0, he.u)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: Al
              },
              onClick: Re.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === ee) {
              for (const [ee, je, le, Me] of Qe) Le.eP(ee, je, le, Me);
              return
            }
            if ("skyblockHud" === ee) Re.receiveHud(Qe);
            else if ("skyblockMap" === ee) Re.map.WK(Qe);
            else if (ee === ke.f) Re.skills.WK(Qe);
            else if (ee === Be && "dialogue" === Qe.kind) Re.dialogue.WK(Qe);
            else if (ee === Be) Re.quests.WK(Qe);
            else if ("skyblockDungeons" === ee) Re.dungeons.WK(Qe);
            else if ("sbCollections" === ee) Re.collections.WK(Qe);
            else if ("skyblockQuestGraph" === ee) Re.questGraph.WK(Qe);
            else {
              if ("skyblockAutographs" !== ee) return;
              Re.autographs.WK(Qe)
            }
            if (!Ye && Re.map.getSnapshot().enabled) {
              const ee = (0, he.u)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: Re.map.show
                }),
                Qe = (0, Xe.Q)(Re.map.show);
              Ye = () => {
                ee(), Qe()
              }
            }!re && Re.skills.getSnapshot().enabled && (re = (0, he.u)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: Re.skills.show
            })), !pe && Re.collections.getSnapshot().enabled && (pe = (0, he.u)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: Re.collections.show
            })), !Ke && Re.quests.getSnapshot().enabled && (Ke = (0, he.u)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: Re.quests.show
            })), !te && Re.autographs.getSnapshot().enabled && (te = (0, he.u)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: Re.autographs.show
            }));
            const ae = Re.dungeons.getSnapshot().enabled;
            var oe;
            (re || Ke || ae) && we !== ae && (we = ae, null === (oe = Ae) || void 0 === oe || oe(), Ae = (0, he.u)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: Un
              },
              disabled: !ae,
              panel: !0,
              onClick: Re.dungeons.show
            }));
            ne || (ne = (0, Xe.T)((0, Ge.createElement)(nn, {
              controller: Re
            }), {
              content: (0, Ge.createElement)(Yn, {
                controller: Re
              }),
              onClose: Re.close
            }))
          },
          IK: () => {
            var ee;
            for (const Qe of ue.values()) Qe.IK();
            Ve.IK(), null === (ee = Te) || void 0 === ee || ee.IK(), Re.skills.IK(), Re.quests.IK(), Re.dailyReward.IK(), Re.mailbox.IK(), Re.map.IK()
          }
        }
      }
  },
  42439: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ae,
      c: () => Me
    });
    var le = je(450);
    const Me = (0, le.Kb)([0, 0, -1]),
      ae = [{
        name: "S",
        bearing: (0, le.Kb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, le.Kb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: Me
      }, {
        name: "W",
        bearing: (0, le.Kb)([1, 0, 0])
      }]
  },
  42434: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Me,
      f: () => ae
    });
    var le = je(42439);

    function Me(ee, Qe, je) {
      return [100 * (je.mapMaxX - ee) / (je.mapMaxX - je.mapMinX), 100 * (Qe - je.mapMinZ) / (je.mapMaxZ - je.mapMinZ)]
    }

    function ae(ee, Qe, je, ae) {
      const [Re, ne] = Me(ee, Qe, ae), Ye = le.c - je;
      return {
        rotation: Ye,
        transform: `rotate(${Ye}rad) translate(-${Re}%, -${ne}%)`
      }
    }
  },
  42451: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => de
    });
    var le = je(909),
      Me = je(117),
      ae = je(3600),
      Re = je(41641),
      ne = je(42458),
      Ye = je(862),
      re = je(39981),
      oe = je(28);
    const Ke = [.5, .75],
      ie = [.9, 1.1],
      Ae = Ye.h.hP * Ye.h.playerEyeToHeightRatio;
    class we {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ne;
        this.localPlayerId = ee, this.ambientLoops = Qe, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          UQ: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var ee, Qe;
          null === (ee = this.loops[0]) || void 0 === ee || ee.setRelativeVolume(this.levels[0]), null === (Qe = this.loops[1]) || void 0 === Qe || Qe.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(ee, Qe, je) {
        pe(this.ear, ee[0], ee[1] + Ae, ee[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - Qe, .001)), this.upStretch = Math.max(1, 9 / Math.max(je + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(ee, Qe, je, le) {
        if (!this.loopsOn) return;
        const Me = this.earSq(ee + .5, Qe + 1, je + .5);
        Me < this.nearestSq && (this.nearestSq = Me, pe(this.nearest, ee + .5, Qe + 1, je + .5), pe(this.nearestCell, ee, Qe, je), this.nearestId = le)
      }
      endSweep(ee, Qe, je) {
        !this.loopsOn || this.nearestSq >= 81 ? this.stop() : (this.loops[1] && Pe(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < Pe(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), me(this.secondCell, this.firstCell), this.secondId = this.firstId, me(this.second, this.placed[1])), this.place(ee, 0, this.nearest), me(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(ee, Qe, je) ? this.place(ee, 1, this.second) : this.stopLoop(1))
      }
      pop(ee, Qe) {
        var je;
        if (Pe(Qe[0], Qe[1], Qe[2], this.ear) > 36) return;
        const le = (0, re.f)("lavaPop");
        le && (me(this.popAt, Qe), null === (je = ee.playSound(this.localPlayerId, le, ce(Ke), ce(ie), this.popSettings)) || void 0 === je || je.setPannerAttr(fe))
      }
      loopAt(ee) {
        return this.loops[ee] ? this.placed[ee] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (oe.i.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (oe.i.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(ee, Qe, je) {
        let {
          xs: le,
          ys: Me,
          zs: ae,
          blockIds: Re
        } = Qe, ne = -1, Ye = 81;
        for (let fe = 0; fe < je; fe++) {
          const ee = le[fe] + .5,
            Qe = Me[fe] + 1,
            je = ae[fe] + .5;
          if (Pe(ee, Qe, je, this.nearest) < 25) continue;
          const Re = this.earSq(ee, Qe, je);
          Re < Ye && (Ye = Re, ne = fe)
        }
        const [re, oe, Ke] = this.secondCell, [ie, Ae, we] = this.second;
        return !!(this.loops[1] && ee.getBlockId(re, oe, Ke) === this.secondId && 0 === ee.getBlockId(re, oe + 1, Ke) && Pe(ie, Ae, we, this.nearest) >= 25 && Math.sqrt(this.earSq(ie, Ae, we)) < Math.min(9, Math.sqrt(Ye) + 2)) || !(ne < 0) && (pe(this.secondCell, le[ne], Me[ne], ae[ne]), this.secondId = Re[ne], pe(this.second, le[ne] + .5, Me[ne] + 1, ae[ne] + .5), !0)
      }
      place(ee, Qe, je) {
        const le = Math.sqrt(this.earSq(je[0], je[1], je[2])),
          Me = Math.max(0, Math.min(1, (9 - le) / 5)),
          ae = Math.sqrt(Pe(je[0], je[1] + Ae, je[2], this.ear)),
          Re = .6 * Me * Math.min(1, 4 / ae);
        me(this.placed[Qe], je);
        const ne = this.loops[Qe];
        ne ? Math.abs(Re - this.levels[Qe]) > .002 && (this.levels[Qe] = Re, ne.setRelativeVolume(Re)) : (this.levels[Qe] = Re, this.loops[Qe] = ee.playSound(this.localPlayerId, "lavaNear", Re, 1, void 0, !0), this.volumeWatch ??= oe.i.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= oe.i.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(ee, Qe, je) {
        const le = Qe - this.ear[1];
        return (ee - this.ear[0]) ** 2 + (le * (le > 0 ? this.upStretch : this.downStretch)) ** 2 + (je - this.ear[2]) ** 2
      }
      stopLoop(ee) {
        var Qe;
        null === (Qe = this.loops[ee]) || void 0 === Qe || Qe.stop(), this.loops[ee] = null
      }
    }
    const fe = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function Ne() {
      return !0
    }

    function Pe(ee, Qe, je, le) {
      return (ee - le[0]) ** 2 + (Qe - le[1]) ** 2 + (je - le[2]) ** 2
    }

    function me(ee, Qe) {
      ee[0] = Qe[0], ee[1] = Qe[1], ee[2] = Qe[2]
    }

    function pe(ee, Qe, je, le) {
      ee[0] = Qe, ee[1] = je, ee[2] = le
    }

    function ce(ee) {
      let [Qe, je] = ee;
      return Qe + Math.random() * (je - Qe)
    }
    const ve = 17,
      Se = Math.ceil(4.25),
      he = 64,
      Ge = 6 - .3 * Math.SQRT2,
      Fe = {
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
        blendMode: ae.e.Add,
        soft: !1
      },
      ge = {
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
        blendMode: ae.e.Add,
        soft: !1
      },
      te = {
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
        blendMode: ae.e.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      Be = {
        ...te,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      ze = [.45, 0, .45],
      Le = [.04, 0, .04],
      Te = [.08, 0, .08],
      Ue = [.35, 0, .35];

    function qe(ee, Qe) {
      return Math.ceil((Qe * ee.life[1] + 1) * ee.count)
    }
    const Je = qe(Fe, 4),
      We = qe(ge, .5),
      Ce = qe(te, .5),
      ye = qe(Be, .6);

    function Ie(ee, Qe, je, le, Me, ae, Re) {
      ee.xs[Qe] = je, ee.ys[Qe] = le, ee.zs[Qe] = Me, ee.blockIds[Qe] = ae, ee.surfaceYs[Qe] = Re
    }

    function He() {
      return {
        xs: new Int32Array(he),
        ys: new Int32Array(he),
        zs: new Int32Array(he),
        blockIds: new Uint16Array(he),
        surfaceYs: new Float32Array(he)
      }
    }
    class se {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = ee, this.sounds = Qe, this.lava = new Uint8Array(65536), this.fluidColumn = (0, Re.s)(), this.embers = new ne.g(Fe, Je, ze), this.pops = new ne.g(ge, We, Le), this.popSmoke = new ne.g(te, Ce, Te), this.smoke = new ne.g(Be, ye, Ue), this.live = He(), this.count = 0, this.next = He(), this.seen = 0, this.nearLive = He(), this.nearCount = 0, this.nearNext = He(), this.nearSeen = 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(Se * ve), this.heights = new Int32Array(Se * ve), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0];
        for (const je of (0, Re.l)("lava")) this.lava[je] = 1
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.smoke.hide()
      }
      onAfterRender(ee, Qe) {
        this.frame++;
        const je = ee.particlesEnabled();
        if (je || this.sounds) {
          if (this.band < 4) this.sweepBand(ee);
          else {
            const Qe = performance.now();
            if (Qe - this.lastSweepMs >= 500) {
              const je = ee.getPositionView(this.localPlayerId);
              if (!je) return void this.reset();
              this.lastSweepMs = Qe, this.startSweep(je), this.sweepBand(ee)
            }
          }
          this.emit(ee, Math.min(Qe, 250) / 1e3, je)
        } else this.reset()
      }
      dispose() {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset()
      }
      reset() {
        var ee;
        this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, null === (ee = this.sounds) || void 0 === ee || ee.stop()
      }
      startSweep(ee) {
        var Qe;
        this.x0 = Math.floor(ee[0]) - 8, this.y0 = Math.floor(ee[1]) - 5, this.z0 = Math.floor(ee[2]) - 8, this.seen = 0, this.nearSeen = 0, this.ear[0] = ee[0], this.ear[1] = ee[1] + Ae, this.ear[2] = ee[2], this.feetY = ee[1], this.band = 0, null === (Qe = this.sounds) || void 0 === Qe || Qe.beginSweep(ee, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(ee) {
        const {
          ids: Qe,
          heights: je,
          next: le,
          nearNext: Me,
          ear: ae,
          x0: ne,
          y0: Ye
        } = this, re = this.z0 + this.band * Se, oe = Math.min(re + Se, this.z0 + ve), Ke = (oe - re) * ve;
        ee.readColumnTops(ne, re, ne + ve, oe, Ye, Ye + 5 + 3 + 1, this.lava, Qe, je);
        const ie = ee.drawsLoweredFluidTops();
        for (let fe = 0; fe < Ke; fe++) {
          var Ae;
          const Ye = Qe[fe];
          if (0 === Ye) continue;
          const oe = ne + fe % ve,
            Ke = je[fe],
            we = re + Math.floor(fe / ve);
          if (!ee.isBlockInLoadedChunk(oe, Ke + 1, we) || 0 !== ee.getBlockId(oe, Ke + 1, we)) continue;
          null === (Ae = this.sounds) || void 0 === Ae || Ae.offer(oe, Ke, we, Ye), this.seen++;
          const Ne = this.seen <= he ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            Pe = Ke + 1 - (ie ? (this.fluidColumn[Ye] & Re.e) / 16 : 0);
          Ne < he && Ie(le, Ne, oe, Ke, we, Ye, Pe);
          const me = oe + .5 - ae[0],
            pe = we + .5 - ae[2],
            ce = Math.max(Math.abs(Pe - ae[1]), Math.abs(Pe - this.feetY));
          if (me * me + ce * ce + pe * pe <= Ge * Ge) {
            this.nearSeen++;
            const ee = this.nearSeen <= he ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            ee < he && Ie(Me, ee, oe, Ke, we, Ye, Pe)
          }
        }
        var we;
        (this.band++, 4 === this.band) && (this.count = Math.min(this.seen, he), this.next = this.live, this.live = le, this.nearCount = Math.min(this.nearSeen, he), this.nearNext = this.nearLive, this.nearLive = Me, null === (we = this.sounds) || void 0 === we || we.endSweep(ee, le, this.count))
      }
      emit(ee, Qe, je) {
        const le = this.count;
        if (0 === le) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var Me;
        (this.emberBudget = be(this.emberBudget, le, 3, 4, Qe), this.popBudget = be(this.popBudget, this.nearCount, 14, .5, Qe), this.smokeBudget = be(this.smokeBudget, le, 6, .6, Qe), je && this.emberBudget >= 1 && this.pickCell(ee, this.live, le, 0) && this.embers.emit(ee, this.centre, this.frame) && this.emberBudget--, je && this.smokeBudget >= 1 && this.pickCell(ee, this.live, le, 0) && this.smoke.emit(ee, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(ee, this.nearLive, this.nearCount, .3) && (!je || this.pops.emit(ee, this.centre, this.frame))) && (je && this.popSmoke.emit(ee, this.centre, this.frame), null === (Me = this.sounds) || void 0 === Me || Me.pop(ee, this.centre), this.popBudget--)
      }
      pickCell(ee, Qe, je, le) {
        const Me = Math.floor(Math.random() * je),
          ae = Qe.xs[Me],
          Re = Qe.ys[Me],
          ne = Qe.zs[Me];
        if (ee.getBlockId(ae, Re, ne) !== Qe.blockIds[Me] || 0 !== ee.getBlockId(ae, Re + 1, ne)) return !1;
        const Ye = this.centre;
        return Ye[0] = ae + .5 + le * (2 * Math.random() - 1), Ye[1] = Qe.surfaceYs[Me], Ye[2] = ne + .5 + le * (2 * Math.random() - 1), !0
      }
    }

    function be(ee, Qe, je, le, Me) {
      return Math.min(ee + Math.min(Qe / je, le) * Me, 2)
    }

    function de(ee, Qe) {
      let je;
      const ae = new se(ee, new we(ee, Qe));
      return {
        onCreate(ee) {
          je = ee,
            function() {
              return "undefined" !== typeof window && (ee = (0, Me.isMobile)(), Qe = (0, le.b)(), ee && null !== Qe && ke.has(Qe));
              var ee, Qe
            }() && ae.drawNoParticles()
        },
        onAfterRender(ee) {
          ae.onAfterRender(je, ee)
        },
        onClose() {
          ae.dispose()
        }
      }
    }
    const ke = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
  },
  39863: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me,
      f: () => le
    });
    const le = "skyblockSkills",
      Me = "skills_test_gym"
  },
  42500: (ee, Qe, je) => {
    var le = {
      "./combat_1.png": 42508,
      "./dungeon_crumbling_crypt.png": 42511,
      "./dungeon_frozen_hollow.png": 42514,
      "./dungeon_wildwood_grove.png": 42521,
      "./dungeons.png": 42527,
      "./farming_1.png": 42536,
      "./fishing_1.png": 42545,
      "./hub.png": 42550,
      "./island.png": 42554,
      "./mining_1.png": 42563,
      "./mining_1_bridge.png": 42572,
      "./mining_1_gallery.png": 42578,
      "./mining_1_hollow.png": 42581,
      "./mining_1_village.png": 42590
    };

    function Me(ee) {
      var Qe = ae(ee);
      return je(Qe)
    }

    function ae(ee) {
      if (!je.o(le, ee)) {
        var Qe = new Error("Cannot find module '" + ee + "'");
        throw Qe.code = "MODULE_NOT_FOUND", Qe
      }
      return le[ee]
    }
    Me.keys = function() {
      return Object.keys(le)
    }, Me.resolve = ae, ee.exports = Me, Me.id = 42500
  },
  42508: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  42511: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  42514: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  42521: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  42527: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  42536: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  42545: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  42550: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  42554: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  42563: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  42572: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  42578: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  42581: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  42590: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);