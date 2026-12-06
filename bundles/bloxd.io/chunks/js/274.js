export const id = 274;
export const ids = [66, 274];
export const modules = {
  41834: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os,
      f: () => Es
    });
    const ks = new WeakMap;

    function os(ss, Cs) {
      return ks.set(ss, Cs), ss
    }

    function Es(ss) {
      var Cs;
      return null !== (Cs = ks.get(ss)) && void 0 !== Cs ? Cs : null
    }
  },
  41675: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks
    });
    class ks {
      constructor(ss, Cs, ts) {
        this.vx = ss, this.beforeOpen = Cs, this.afterClose = ts, this.open = !1, this.Nf = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.Nf && (this.open = !0, this.beforeOpen(this), this.emit())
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
        this.open = !1, this.emit(), this.Nf = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.Nf || (this.snapshot = this.buildSnapshot(), this.vx(this.snapshot))
      }
    }
  },
  41845: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      SkyblockEntityFacing: () => Os,
      needsSkyblockEntityFacing: () => Ps
    });
    var ks = ts(702),
      os = ts(3402),
      Es = ts(41850);

    function Ps(ss, Cs) {
      if (ss.metaInfo === ks.e || "Iron Guardian" === ss.type || "Gold Guardian" === ss.type) return !0;
      if ("Pig" === ss.type) return "sitting" === ss.pose;
      if ("Person" !== ss.meshKind || void 0 === ss.meshOpts) return !1;
      let ts = null === Cs || void 0 === Cs ? void 0 : Cs.get(ss.meshOpts);
      if (void 0 === ts) {
        var Es, Ps;
        const ks = (0, os.i)(ss);
        ts = !1, "pig_napoleon" === (null === ks || void 0 === ks || null === (Es = ks.opts.textures) || void 0 === Es ? void 0 : Es.head) ? ts = !0 : "npc_pig_head" === (null === ks || void 0 === ks || null === (Ps = ks.opts.textures) || void 0 === Ps ? void 0 : Ps.head) && (ts = "sitting" === ks.opts.pose || "sitting"), Cs && (Cs.size >= 256 && Cs.clear(), Cs.set(ss.meshOpts, ts))
      }
      return "sitting" === ts ? "sitting" === ss.pose : ts
    }(0, Es.f)("skyblock", ((ss, Cs) => {
      Cs.setFacingTolerance(Ps(ss) ? 0 : null)
    }));
    class Os {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = ss, this.alsoVisit = Cs, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = ss => {
          var Cs;
          const ts = this.api.getEntityInfo(ss);
          ts && (Ps(ts, this.meshFacingCache) && (this.api.setFacingTolerance(ss, 0), this.nextFacing.add(ss)), null === (Cs = this.alsoVisit) || void 0 === Cs || Cs.call(this, ss, ts))
        }
      }
      kD() {
        const {
          api: ss
        } = this, Cs = this.nextFacing;
        ss.forEachEntity(this.visit);
        for (const ts of this.facing) Cs.has(ts) || ss.setFacingTolerance(ts, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = Cs
      }
      dispose() {
        for (const ss of this.facing) this.api.setFacingTolerance(ss, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  41658: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => gO
    });
    var ks = ts(41608);
    const os = "island";
    var Es = ts(41664);

    function Ps(ss, Cs, ts) {
      const ks = "local" === Cs,
        Ps = ss.background,
        zs = Cs => Ps ? (0, Es.e)(Cs[0] - ss.mapOrigin[0], Cs[2] - ss.mapOrigin[2], Ps.bounds) : [50, 50],
        hs = (ss.insideDungeon ? [] : ss.landmarks).map((ss => {
          var Cs, ks;
          return {
            id: ss.id,
            name: ts(ss.visited && ss.nameKey ? null !== (Cs = ss.mapLabelKey) && void 0 !== Cs ? Cs : ss.nameKey : "skyblockGame:mapUnknown"),
            icon: ss.visited && null !== (ks = ss.icon) && void 0 !== ks ? ks : "unknown",
            visited: ss.visited,
            current: !1,
            position: zs(ss.position),
            travelKind: "landmark",
            travelId: ss.id
          }
        })),
        ps = ss.zones.map((Cs => {
          var ks;
          return {
            id: Cs.id,
            name: ts(Cs.visited && Cs.nameKey ? Cs.nameKey : "skyblockGame:mapUnknown"),
            icon: Cs.visited && null !== (ks = Cs.icon) && void 0 !== ks ? ks : "unknown",
            visited: Cs.visited,
            current: Cs.id === ss.zoneId,
            position: Cs.position,
            thumbnail: Cs.visited ? Cs.id : void 0,
            travelKind: "zone",
            travelId: Cs.id
          }
        })),
        xs = ss.insideDungeon || !Ps ? [] : ss.portals.map((ss => {
          var Cs;
          return {
            id: ss.id,
            name: ts(null !== (Cs = ss.nameKey) && void 0 !== Cs ? Cs : "skyblockGame:mapUnknown"),
            icon: ss.visited ? "dungeons" === ss.destination ? "portal_orange" : "portal" : "unknown",
            visited: ss.visited,
            current: !1,
            position: zs(ss.position),
            colour: ss.colour,
            travelKind: "zone",
            travelId: ss.destination
          }
        })),
        Ds = ks ? hs : ps,
        qs = Ds.filter((ss => ss.visited)).length,
        fs = Ps ? (Ps.bounds.mapMaxX - Ps.bounds.mapMinX) / (Ps.bounds.mapMaxZ - Ps.bounds.mapMinZ) : 2,
        Hs = Ps ? JSON.stringify([Ps.bounds, ss.mapOrigin]) : "";
      return {
        local: ks,
        points: Ds,
        portals: ks ? xs : [],
        progress: Ds.length ? ts("skyblockGame:mapDiscovered", {
          current: String(qs),
          total: String(Ds.length)
        }) : null,
        percent: Ds.length ? 100 * qs / Ds.length : 0,
        canTravel: [...Ds, ...ks ? xs : []].some((ss => ss.visited && !ss.current)),
        noLandmarks: ks && !ss.insideDungeon && 0 === hs.length,
        background: Ps ? {
          imageKey: Ps.imageKey,
          fallbackImageKey: ss.zoneId,
          geometryKey: Hs,
          label: ts(Ps.labelKey),
          colour: Ps.backgroundColour,
          ratio: fs
        } : null,
        connections: Os(ss.zones),
        minimap: Ps ? {
          imageKey: Ps.imageKey,
          fallbackImageKey: ss.zoneId,
          geometryKey: Hs,
          label: ts(Ps.labelKey),
          colour: Ps.backgroundColour,
          caption: ts(ss.zoneId === os ? "skyblockGame:zoneIsland" : Ps.labelKey),
          width: (Ps.bounds.mapMaxX - Ps.bounds.mapMinX) / Ps.minimapSpan * 100 + "%",
          height: (Ps.bounds.mapMaxZ - Ps.bounds.mapMinZ) / Ps.minimapSpan * 100 + "%",
          markers: [...hs, ...xs]
        } : null
      }
    }

    function Os(ss) {
      const Cs = new Set;
      return ss.flatMap((ts => ts.connections.flatMap((ks => {
        const os = ss.find((ss => ss.id === ks)),
          Es = [ts.id, ks].sort().join("|");
        return !os || Cs.has(Es) ? [] : (Cs.add(Es), [{
          id: `${ts.id}-${ks}`,
          start: ts.position,
          end: os.position,
          explored: ts.visited && os.visited
        }])
      }))))
    }
    var zs = ts(41675);
    class hs extends zs.e {}
    const ps = "skyblockMapView";
    class xs extends hs {
      constructor(ss, Cs, ts) {
        let os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Ps = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(ss, os, Es), this.requestTravel = Cs, this.translate = ts, this.now = Ps, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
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
        }, this.travel = (ss, Cs) => {
          if (!this.map || this.pending || this.Nf) return;
          const ts = ("zone" === ss ? this.map.zones : this.map.landmarks).find((ss => ss.id === Cs));
          if (ts) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in ts && !ts.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (ts.visited)
              if ("zone" === ss && Cs === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const ts = ++this.nextRequestId;
                this.pending = {
                  requestId: ts,
                  expiresAt: this.now() + ks.d
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: ss,
                  mapTravelTargetId: Cs,
                  mapTravelRequestId: ts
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
      sD(ss) {
        var Cs;
        if (!this.Nf)
          if ("entities" !== ss.kind)
            if ("open" !== ss.kind) {
              var ts, ks;
              if ("snapshot" === ss.kind)(null === (ts = ss.snapshot) || void 0 === ts ? void 0 : ts.zoneId) !== (null === (ks = this.map) || void 0 === ks ? void 0 : ks.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = ss.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === ss.kind) {
                var os;
                ss.requestId === (null === (os = this.pending) || void 0 === os ? void 0 : os.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (ss.requestId === (null === (Cs = this.pending) || void 0 === Cs ? void 0 : Cs.requestId)) {
                var Es;
                this.pending = null, this.feedbackKey = null !== (Es = ss.errorKey) && void 0 !== Es ? Es : "", null === ss.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = ss.entities
      }
      kD() {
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
          presentation: this.map ? Ps(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var Ds = ts(404);
    const qs = 67.5 * Math.PI / 180;

    function fs(ss, Cs) {
      const ts = Math.abs(ss);
      if (ts > qs || Cs.trackHalfWidth <= 0) return null;
      const ks = Cs.trackHalfWidth,
        os = Cs.screenHalfWidth / (Cs.tanHalfFovX * Math.max(.5, Math.cos(Cs.pitch))),
        Es = Math.min(Math.atan(.6 * ks / os), .75 * qs),
        Ps = os * Math.tan(Es);
      let Os;
      if (ts <= Es) Os = os * Math.tan(ts);
      else {
        const ss = qs - Es,
          Cs = Math.max(0, os * ss / (Math.cos(Es) ** 2 * (ks - Ps)) - 1),
          zs = (ts - Es) / ss;
        Os = Ps + (ks - Ps) * (1 + Cs) * zs / (1 + Cs * zs)
      }
      return 50 + Math.sign(ss) * Os * 50 / ks
    }
    class Hs {
      constructor(ss, Cs) {
        this.map = ss, this.visited = Cs, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = Cs ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const ss = this.map.getSnapshot().map;
        return !ss || ss.insideDungeon ? [] : ss.landmarks.filter((ss => ss.visited === this.visited)).map((ss => {
          var Cs, ts;
          return {
            id: `landmark:${ss.id}`,
            position: ss.position,
            icon: null !== (Cs = ss.icon) && void 0 !== Cs ? Cs : "unknown",
            nameKey: null !== (ts = ss.nameKey) && void 0 !== ts ? ts : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class Ts {
      constructor(ss, Cs, ts, ks) {
        this.map = ss, this.kind = Cs, this.position = ts, this.alive = ks, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = Cs, this.range = "enemy" === Cs ? 48 : 64, this.limit = 12
      }
      cV(ss) {
        if ("enemy" !== this.kind || this.alive(ss.ss)) return this.position(ss.ss)
      }
      getPoints() {
        const ss = [];
        for (const ks of this.map.getEntities()) {
          if (ks.kind !== this.kind || "enemy" === this.kind && !this.alive(ks.compassEntityId)) continue;
          const os = this.position(ks.compassEntityId);
          var Cs, ts;
          if (os) ss.push({
            id: `${this.kind}:${ks.compassEntityId}`,
            ss: ks.compassEntityId,
            kind: this.kind,
            icon: null !== (Cs = ks.icon) && void 0 !== Cs ? Cs : ks.npcSkin ? `npc_${ks.npcSkin}` : this.kind,
            displayName: ks.displayName,
            position: os,
            nameKey: null !== (ts = ks.nameKey) && void 0 !== ts ? ts : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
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
          var Cs;
          return {
            id: "portal:" + ss.id,
            kind: "portal",
            position: ss.position,
            nameKey: null !== (Cs = ss.nameKey) && void 0 !== Cs ? Cs : "skyblockGame:compassUnvisitedZone",
            icon: ss.visited ? "dungeons" === ss.destination ? "portal_orange" : "portal" : "unknown",
            colour: ss.colour
          }
        }))
      }
    }
    class ws {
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

    function Xs(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.position;
      const os = ks[0] - Cs[0],
        Es = ks[2] - Cs[2];
      return {
        ...ss,
        position: ks,
        offset: Ds.d.computeShortestRotation(ts, (0, Ds._b)([os, 0, Es])),
        distance: Math.hypot(os, ks[1] - Cs[1], Es)
      }
    }
    let As;

    function Ss(ss, Cs) {
      var ts;
      return (null === (ts = As) || void 0 === ts ? void 0 : ts.locale) !== Cs && (As = {
        locale: Cs,
        near: new Intl.NumberFormat(Cs, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(Cs, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (ss < 10 ? As.near : As.far).format(ss)
    }
    class us {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(ss) {
        return this.providers.set(ss.id, ss), this.refreshAt = 0, () => {
          this.providers.get(ss.id) === ss && (this.providers.delete(ss.id), this.refreshAt = 0)
        }
      }
      frame(ss, Cs, ts) {
        if (ts >= this.refreshAt) {
          this.refreshAt = ts + 200, this.candidates = [];
          for (const Cs of this.providers.values()) {
            if (!Cs.enabled) continue;
            const ts = Cs.getPoints().map((Cs => {
              const ts = Cs.position;
              return {
                point: Cs,
                distance: Math.hypot(ts[0] - ss[0], ts[1] - ss[1], ts[2] - ss[2])
              }
            })).filter((ss => ss.distance <= Cs.range)).sort(((ss, Cs) => ss.distance - Cs.distance)).slice(0, Cs.limit);
            for (const {
                point: ss
              }
              of ts) this.candidates.push({
              provider: Cs,
              point: ss
            })
          }
        }
        const ks = [];
        for (const {
            point: os,
            provider: Es
          }
          of this.candidates) {
          if (!Es.enabled) continue;
          const ts = Es.cV ? Es.cV(os) : os.position;
          if (ts) {
            const Es = Xs(os, ss, Cs, ts);
            Math.abs(Es.offset) <= qs && ks.push(Es)
          }
        }
        return ks
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var ns = ts(3873),
      vs = ts(49);
    const ls = [{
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
      Vs = ls.length;

    function Gs(ss) {
      return ss >= Vs ? 1 : ss + 1
    }
    const as = "skyblockQuests",
      Fs = Object.freeze({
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

    function bs(ss) {
      let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const ts = Math.max(0, Math.floor(ss)),
        ks = Math.floor(ts % 1e3 / 100),
        os = Math.floor(ts / 1e3),
        Es = os % 60,
        Ps = Math.floor(os / 60),
        Os = Ps % 60,
        zs = Math.floor(Ps / 60),
        hs = ss => ss < 10 ? `0${ss}` : String(ss),
        ps = Cs ? `.${ks}` : "";
      return zs > 0 ? `${zs}:${hs(Os)}:${hs(Es)}${ps}` : `${Os}:${hs(Es)}${ps}`
    }
    const cs = "skyblockDevQuests",
      Ks = "none",
      Rs = {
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
      Ls = "Compressed Messy Stone",
      gs = {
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
      Us = ["Stone", "Diorite", "Andesite", "Granite"],
      ys = new Set(Us),
      Ws = (Object.keys(gs), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const is = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function rs(ss, Cs) {
      const ts = Math.floor(5 * ss / (2 * Cs + 1));
      return Math.min(4, Math.max(0, ts))
    }
    var Zs = ts(727);
    var Qs = ts(39272);
    var Is = ts(3865),
      Ys = ts(14),
      ds = ts(11087);
    const es = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      Ns = 1e3;

    function ms(ss) {
      return Math.max(0, ss)
    }

    function sC(ss) {
      return 1 + .01 * ms(ss)
    }

    function CC(ss) {
      return 1 + .005 * ms(ss)
    }

    function tC(ss) {
      return 1 + .005 * ms(ss)
    }

    function kC(ss) {
      return .01 * ms(ss)
    }

    function oC(ss) {
      return 150 / (150 + ms(ss))
    }

    function EC(ss) {
      return 1 + .002 * ms(ss)
    }

    function PC(ss) {
      return Math.round(10 * ss) / 10
    }

    function OC(ss, Cs) {
      switch (ss) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: PC(100 * (CC(Cs) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: PC(100 * (sC(Cs) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: PC(100 * (tC(Cs) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: PC(100 * kC(Cs))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: PC(100 * (1 - oC(Cs)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: PC(100 * (EC(Cs) - 1))
          }
      }
    }

    function zC(ss) {
      return "farming" === ss ? 200 : 100
    }

    function hC(ss, Cs) {
      if (!Number.isSafeInteger(ss) || ss < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const ts = zC(Cs),
        ks = ss => function(ss, Cs) {
          return zC(ss) * Cs * (Cs + 1) / 2
        }(Cs, ss);
      let os = Math.min(Ns, Math.floor((Math.sqrt(8 * ss / ts + 1) - 1) / 2));
      return os < Ns && ks(os + 1) <= ss ? os++ : ks(os) > ss && os--, {
        totalXp: ss,
        level: os,
        xpIntoLevel: ss - ks(os),
        xpForNextLevel: os === Ns ? null : ts * (os + 1)
      }
    }
    const pC = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function xC(ss) {
      return pC.has(ss)
    }
    const DC = new Set(Ds.Mb);

    function qC(ss) {
      return DC.has(ss)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const fC = {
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
      HC = {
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
      TC = {
        ...HC,
        ...Object.fromEntries(Object.entries(Ws).map((ss => {
          let [Cs, ts] = ss;
          return [Cs, 9 * HC[ts]]
        })))
      },
      MC = {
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
      wC = {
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
    const XC = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      AC = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function SC(ss) {
      return `rgb(${AC[ss].join(", ")})`
    }

    function uC(ss, Cs, ts) {
      if (!ts) return ss(Cs);
      const ks = {};
      for (const [os, Es] of Object.entries(ts)) ks[os] = "string" === typeof Es ? Es : ss(Es.translationKey);
      return ss(Cs, ks)
    }
    class nC {
      constructor(ss, Cs) {
        this.now = ss, this.getJournal = Cs, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.hO = !1, this.onShown = () => {}
      }
      enqueue(ss) {
        const Cs = vC(ss);
        if (Cs) this.pending.push(ss);
        else {
          const Cs = this.pending.findIndex(vC);
          this.pending.splice(-1 === Cs ? this.pending.length : Cs, 0, ss)
        }
        return (null === this.current || null !== this.followUp && !Cs) && (this.advance(), !0)
      }
      setHeld(ss) {
        return this.hO = ss, !ss && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      kD() {
        const ss = this.getJournal(),
          Cs = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === Cs ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === Cs || void 0 === Cs ? void 0 : Cs.kind) && ss && ss.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === Cs || void 0 === Cs ? void 0 : Cs.kind)) {
          const ss = this.findFollowUp(this.current);
          if ("step" !== (null === ss || void 0 === ss ? void 0 : ss.kind) || ss.questId !== Cs.questId || ss.step.id !== Cs.step.id) return this.showFollowUp(ss, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(ss, Cs, ts) {
        var ks, os, Es, Ps;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, ss, ts);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, ss);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, ss, Cs);
        const {
          questCompletionKind: Os,
          questCompletionNameKey: zs
        } = this.current, hs = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, ps = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, xs = "step" === (null === (ks = this.followUp) || void 0 === ks ? void 0 : ks.kind) ? this.followUp : null, Ds = "explore" === (null === (os = this.followUp) || void 0 === os ? void 0 : os.kind);
        let qs;
        return qs = Ds ? ss("skyblockGame:questExploreTitle") : null !== xs ? "quest" === Os ? ss("skyblockGame:questNextQuestTitle", {
          quest: ss(xs.questNameKey)
        }) : ss("skyblockGame:questNextStepTitle") : ss("started" === Os ? "skyblockGame:questStartedTitle" : "quest" === Os ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? Os : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: qs,
          name: Ds ? Cs("skyblockGame:questExploreName") : null !== xs ? uC(Cs, xs.step.nameKey, xs.step.nameParams) : uC(Cs, zs, hs),
          description: Ds ? Cs("skyblockGame:questExploreDescription") : null === xs ? null : uC(Cs, xs.step.descriptionKey, xs.step.descriptionParams),
          reward: null === this.followUp && ps > 0 ? Cs("skyblockGame:questCoinRewardSuffix", {
            amount: ps.toLocaleString(ts)
          }) : null,
          iconItem: null !== (Es = null === xs || void 0 === xs ? void 0 : xs.step.questIconItem) && void 0 !== Es ? Es : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== xs && (null === (Ps = this.getJournal()) || void 0 === Ps ? void 0 : Ps.trackedQuestId) === xs.questId ? xs.step.nameKey : null
        }
      }
      getSkillLevelView(ss, Cs, ts) {
        let {
          skill: ks,
          beforeLevel: os,
          level: Es
        } = ss;
        const Ps = OC(ks, os),
          Os = OC(ks, Es);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: Cs(`skyblockGame:${ks}`),
          name: Cs("skyblockGame:skillLevelUp", {
            to: Es.toLocaleString(ts)
          }),
          description: Ps.percent === Os.percent ? null : Cs(`${Os.translationKey}Change`, {
            before: Ps.percent.toLocaleString(ts),
            after: Os.percent.toLocaleString(ts)
          }),
          reward: null,
          iconItem: XC[ks],
          accent: SC(ks),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(ss, Cs) {
        let {
          landmarkNameKey: ts
        } = ss;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: Cs("skyblockGame:landmarkDiscovered"),
          name: Cs(ts),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(ss, Cs, ts) {
        let {
          titleKey: ks,
          textKey: os,
          params: Es = {},
          nameKeys: Ps = {},
          iconItem: Os = null
        } = ss;
        const zs = {
          ...Es
        };
        for (const [hs, ps] of Object.entries(Ps)) zs[hs] = Cs(ps);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: Cs(ks),
          name: ts(os, zs),
          description: null,
          reward: null,
          iconItem: Os,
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
      showFollowUp(ss, Cs) {
        null === ss || this.hO ? this.advance() : (this.followUp = ss, this.token++, this.shownAt = this.now(), this.expiresAt = null !== Cs && void 0 !== Cs ? Cs : this.shownAt + this.durationMs())
      }
      findFollowUp(ss) {
        var Cs;
        const ts = this.getJournal();
        if (!ts || this.hasPendingQuestPopup() || vC(ss)) return null;
        const ks = "started" === ss.questCompletionKind ? ts.active.some((Cs => Cs.id === ss.questCompletionQuestId)) : "quest" === ss.questCompletionKind ? ts.completed.some((Cs => Cs.id === ss.questCompletionQuestId)) : [...ts.active, ...ts.completed].some((Cs => Cs.id === ss.questCompletionQuestId && Cs.subquests.some((Cs => Cs.id === ss.questCompletionStepId && "completed" === Cs.status))));
        if (!ks) return null;
        if ("quest" === ss.questCompletionKind && 0 === ts.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const os = ts.active.find((ss => ss.id === ts.trackedQuestId)),
          Es = null !== (Cs = null === os || void 0 === os ? void 0 : os.subquests.find((ss => "ready" === ss.status))) && void 0 !== Cs ? Cs : null === os || void 0 === os ? void 0 : os.subquests.find((ss => "active" === ss.status));
        return Es ? {
          kind: "step",
          questId: os.id,
          questNameKey: os.nameKey,
          step: Es
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((ss => !vC(ss)))
      }
      advance() {
        var ss;
        this.current = this.hO ? null : null !== (ss = this.pending.shift()) && void 0 !== ss ? ss : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function vC(ss) {
      return lC(ss.questCompletionKind)
    }

    function lC(ss) {
      return "skillLevel" === ss || "landmark" === ss || "npcNote" === ss
    }
    var VC = ts(41683),
      GC = ts(41689),
      aC = ts(41650),
      FC = ts(3416);
    const BC = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function bC(ss) {
      const Cs = new FC.g(ss);
      return {
        radius: 45,
        squareness: 3,
        wobbles: BC.map((ss => {
          let {
            lobes: ts,
            amount: ks
          } = ss;
          return {
            lobes: ts[Math.floor(Cs.next() * ts.length)],
            amount: ks[0] + Cs.next() * (ks[1] - ks[0]),
            phase: 2 * Cs.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function cC(ss) {
      let {
        radius: Cs,
        squareness: ts,
        wobbles: ks,
        samples: os
      } = ss;
      const Es = [];
      for (let Ps = 0; Ps < os; Ps++) {
        const ss = 2 * Math.PI * Ps / os,
          Os = Math.cos(ss),
          zs = Math.sin(ss),
          hs = Cs * (Math.abs(Os) ** ts + Math.abs(zs) ** ts) ** (-1 / ts) * ks.reduce(((Cs, ts) => {
            let {
              lobes: ks,
              amount: os,
              phase: Es
            } = ts;
            return Cs + os * Math.sin(ks * ss + Es)
          }), 1);
        Es.push(`${(50+hs*Os).toFixed(2)} ${(50+hs*zs).toFixed(2)}`)
      }
      return `M${Es.join("L")}Z`
    }
    var KC = ts(5040);
    const RC = ".InGameHeaderContainer, .TopRightElementsLeft > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class LC {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.Nf = !1, this.mountCompass = ss => {
          var Cs;
          if (null === (Cs = this.stopLayout) || void 0 === Cs || Cs.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !ss || this.Nf) return;
          const ts = ss.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: ss,
            track: ts,
            label: ss.querySelector(".SkyblockCompassLabel")
          }, ts.replaceChildren();
          for (let os = 0; os < 4; os++) {
            const ss = document.createElement("span");
            ss.className = "SkyblockCompassCardinal", ts.appendChild(ss), this.cardinals.push(ss)
          }
          const ks = (0, aC.b)(RC, [ss], this.layout);
          this.stopLayout = () => {
            ks(), ts.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = ss => {
          this.terrain = this.Nf ? null : ss, this.render(this.frame)
        }, this.mountMinimapSearchArea = ss => {
          this.mountSearchArea("minimap", ss)
        }, this.mountMapSearchArea = ss => {
          this.mountSearchArea("map", ss)
        }, this.mountPlayer = ss => {
          this.player = this.Nf ? null : ss, this.render(this.frame)
        }, this.mountWaypoint = ss => {
          var Cs, ts;
          if (null === (Cs = this.stopWaypoint) || void 0 === Cs || Cs.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !ss || this.Nf) return;
          const ks = ss.querySelector(".SkyblockQuestWaypointMarker");
          ks.replaceChildren((0, GC.c)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: ss,
            marker: ks,
            clip: ss.querySelector(".SkyblockQuestWaypointTextClip"),
            text: ss.querySelector(".SkyblockQuestWaypointText"),
            label: ss.querySelector(".SkyblockQuestWaypointLabel"),
            distance: ss.querySelector(".SkyblockQuestWaypointDistance"),
            hint: ss.querySelector(".SkyblockQuestWaypointHint")
          };
          const os = () => {
              this.waypointMarkerSize = {
                width: ks.offsetWidth,
                height: ks.offsetHeight
              }, this.waypointInset = {
                x: ks.offsetWidth / 2 + 8,
                top: ks.offsetHeight + 8,
                bottom: 8
              }
            },
            Es = new ResizeObserver((() => {
              os(), this.render(this.frame)
            }));
          Es.observe(ks, {
            box: "border-box"
          });
          const Ps = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", Ps), null === (ts = window.visualViewport) || void 0 === ts || ts.addEventListener("resize", Ps), this.stopWaypoint = () => {
            var ss;
            Es.disconnect(), window.removeEventListener("resize", Ps), null === (ss = window.visualViewport) || void 0 === ss || ss.removeEventListener("resize", Ps)
          }, Ps(), os(), this.render(this.frame)
        }, this.mountWaypointOrigin = ss => {
          var Cs;
          if (null === (Cs = this.stopWaypointOrigin) || void 0 === Cs || Cs.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = ss && !this.Nf ? Number(ss.dataset.notificationToken) : null, ss && !this.Nf && !(0, KC.b)()) {
            const Cs = {
              nameKey: ss.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = Cs;
            const ts = () => {
                const ts = ss.getBoundingClientRect();
                Cs.x = (ts.left + ts.width / 2) / window.innerWidth * 100, Cs.y = (ts.top + ts.height / 2) / window.innerHeight * 100
              },
              ks = new ResizeObserver(ts);
            ks.observe(ss.parentElement), ks.observe(ss), window.addEventListener("resize", ts), this.stopWaypointOrigin = () => {
              ks.disconnect(), window.removeEventListener("resize", ts)
            }, ts()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const ss = this.compass.root,
            Cs = getComputedStyle(ss),
            ts = getComputedStyle(document.documentElement),
            ks = parseFloat(ts.fontSize),
            os = parseFloat(Cs.getPropertyValue("--compass-icon-size")) * ks,
            Es = "1" === Cs.getPropertyValue("--compass-fit-top").trim(),
            Ps = Es ? 1 : 8,
            Os = Array.from(document.querySelectorAll(RC), (ss => {
              var Cs;
              return (null !== (Cs = ss.querySelector(".MiddleTextTop")) && void 0 !== Cs ? Cs : ss).getBoundingClientRect()
            })).filter((ss => ss.width > 0 && ss.height > 0));
          let zs = (parseFloat(ts.getPropertyValue("--notchTop")) || 0) + Ps,
            hs = "";
          if (Es) {
            const Cs = window.innerWidth / 2,
              ts = ss.getBoundingClientRect().height,
              Es = [zs, ...Os.map((ss => Math.max(zs, ss.bottom + Ps)))].sort(((ss, Cs) => ss - Cs));
            for (const ss of Es) {
              let Es = Cs - 8;
              for (const ks of Os) ks.bottom + Ps <= ss || ks.top >= ss + ts + Ps || (Es = Math.min(Es, ks.right <= Cs ? Cs - ks.right - 8 : ks.left - Cs - 8));
              const ps = 2 * Es - os;
              if (ps >= 16 * ks) {
                hs = `${ps}px`, zs = ss;
                break
              }
            }
          }
          ss.style.maxWidth !== hs && (ss.style.maxWidth = hs);
          const ps = ss.getBoundingClientRect(),
            xs = this.compassSize.trackHalfWidth;
          if (ps.width > 0) {
            const ss = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: ss.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * os / ss.width
          }
          if (!hs)
            for (const Ds of Os) Ds.right > ps.left - 8 && Ds.left < ps.right + 8 && (zs = Math.max(zs, Ds.bottom + Ps));
          ss.style.top = `${zs}px`, this.compassSize.trackHalfWidth !== xs && this.render(this.frame)
        }
      }
      mountSearchArea(ss, Cs) {
        this.searchAreas[ss] = this.Nf ? null : Cs, this.render(this.frame)
      }
      render(ss) {
        if (this.Nf) return;
        if (this.frame = ss, this.compass && (gC(this.compass.root, !ss), ss)) {
          const Cs = this.compassSize.trackHalfWidth / 50;
          ss.compass.cardinals.forEach(((ss, ts) => {
            const ks = this.cardinals[ts];
            ks.textContent !== ss.name && (ks.textContent = ss.name), gC(ks, ss.hidden), ks.style.translate = ss.left * Cs + "px"
          }));
          const ts = new Set;
          ss.compass.markers.forEach(((ks, os) => {
            var Es;
            ts.add(ks.id);
            let Ps = this.markers.get(ks.id);
            Ps || (Ps = document.createElement("span"), Ps.className = "SkyblockCompassMarker", this.markers.set(ks.id, Ps), this.compass.track.appendChild(Ps)), Ps.dataset.icon !== ks.icon && (Ps.dataset.icon = ks.icon, Ps.replaceChildren((0, GC.c)(ks.icon))), Ps.style.color = null !== (Es = ks.colour) && void 0 !== Es ? Es : "", Ps.style.translate = ks.left * Cs + "px", Ps.style.zIndex = String(ss.compass.markers.length - os), Ps.title !== ks.name && (Ps.title = ks.name)
          }));
          for (const [ss, ks] of this.markers) ts.has(ss) || (ks.remove(), this.markers.delete(ss));
          this.compass.label.textContent !== ss.compass.label && (this.compass.label.textContent = ss.compass.label)
        }
        this.terrain && (gC(this.terrain, !(null !== ss && void 0 !== ss && ss.minimap)), null !== ss && void 0 !== ss && ss.minimap && (this.terrain.style.transform = ss.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", ss.minimap.iconRotation)));
        const Cs = null === ss || void 0 === ss ? void 0 : ss.searchArea;
        for (const ts of [this.searchAreas.minimap, this.searchAreas.map])
          if (ts && (gC(ts, !Cs), Cs)) {
            if (this.searchAreaPath.seed !== Cs.shapeSeed && (this.searchAreaPath = {
                seed: Cs.shapeSeed,
                d: cC(bC(Cs.shapeSeed))
              }), ts.dataset.shapeSeed !== Cs.shapeSeed) {
              ts.dataset.shapeSeed = Cs.shapeSeed;
              for (const ss of ts.querySelectorAll("path")) ss.setAttribute("d", this.searchAreaPath.d)
            }
            ts.style.left = `${Cs.left}%`, ts.style.top = `${Cs.top}%`, ts.style.width = `${Cs.width}%`, ts.style.height = `${Cs.height}%`
          } if (this.player && (gC(this.player, !(null !== ss && void 0 !== ss && ss.player) || ss.player.hidden), null !== ss && void 0 !== ss && ss.player && (this.player.style.left = `${ss.player.left}%`, this.player.style.top = `${ss.player.top}%`, this.player.style.setProperty("--map-player-rotation", ss.player.rotation))), this.waypoint) {
          const {
            root: Cs,
            marker: ts,
            clip: ks,
            text: os,
            label: Es,
            distance: Ps,
            hint: Os
          } = this.waypoint, zs = !(null !== ss && void 0 !== ss && ss.waypoint) || null !== ss.waypoint.popupToken && ss.waypoint.popupToken !== this.waypointOriginToken;
          gC(Cs, zs);
          let hs = 1;
          const ps = this.waypointLaunch;
          if (!zs && ps && ss.waypoint.nameKey === ps.nameKey) {
            const ss = performance.now();
            ps.startedAt ??= ss, hs = Math.min(1, Math.max(0, (ss - ps.startedAt - 450) / 1e3)), ts.style.opacity = String(Math.min(1, (ss - ps.startedAt) / 150)), 1 === hs && (this.waypointLaunch = null)
          } else ts.style.opacity = "", ps && null !== ps.startedAt && (this.waypointLaunch = null);
          if (Cs.classList.toggle("Launching", hs < 1), null !== ss && void 0 !== ss && ss.waypoint) {
            const Cs = this.waypointInset,
              zs = "quest_talk" === ss.waypoint.markerIcon ? function(ss, Cs, ts) {
                if (!ss.text || null === ss.blockHeight || 0 === ss.nearness) return ss;
                const ks = ss.blockHeight / 100 * ts.height,
                  os = -ss.nearness * (UC * ks + Cs.width / 2),
                  Es = ss.nearness * (yC * ks + Cs.height / 2);
                return {
                  ...ss,
                  text: {
                    x: ss.text.x + os / ts.width * 100,
                    y: ss.text.y + Es / ts.height * 100
                  }
                }
              }(ss.waypoint, this.waypointMarkerSize, this.viewport) : ss.waypoint,
              xs = (0, VC.b)(zs, Cs, this.viewport),
              Ds = hs * hs * (3 - 2 * hs),
              qs = hs < 1 ? ps.x + (xs.x - ps.x) * Ds : xs.x,
              fs = hs < 1 ? ps.y + (xs.y - ps.y) * Ds : xs.y;
            ts.style.translate = `${qs}vw ${fs}vh`, ks.style.clipPath = `inset(${Cs.top}px ${Cs.x}px ${Cs.bottom}px)`, gC(os, hs < 1 || !ss.waypoint.text), os.style.opacity = String(1 - ss.waypoint.nearness), ss.waypoint.text && (os.style.translate = `${ss.waypoint.text.x}vw ${ss.waypoint.text.y}vh`), Es.textContent !== ss.waypoint.name && (Es.textContent = ss.waypoint.name), this.markerIcon !== ss.waypoint.markerIcon && (this.markerIcon = ss.waypoint.markerIcon, ts.replaceChildren((0, GC.c)(this.markerIcon))), Ps.textContent !== ss.waypoint.distance && (Ps.textContent = ss.waypoint.distance), gC(Os, null === ss.waypoint.hint), null !== ss.waypoint.hint && Os.textContent !== ss.waypoint.hint && (Os.textContent = ss.waypoint.hint)
          }
        }
      }
      dispose() {
        var ss, Cs;
        this.mountWaypointOrigin(null), this.render(null), null === (ss = this.stopLayout) || void 0 === ss || ss.call(this), this.stopLayout = null, null === (Cs = this.stopWaypoint) || void 0 === Cs || Cs.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.Nf = !0
      }
    }

    function gC(ss, Cs) {
      ss.hidden !== Cs && (ss.hidden = Cs)
    }
    const UC = .55,
      yC = .6;
    var WC = ts(41670);
    const iC = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class rC {
      constructor(ss, Cs, ts, ks) {
        this.map = ss, this.quests = Cs, this.compass = ts, this.display = new LC, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.Nf = !1, this.snapshot = null, this.texts = new Map, this.translate = ks
      }
      setTranslator(ss, Cs) {
        this.translate = ss, this.locale = Cs, this.metresFormat = new Intl.NumberFormat(Cs), this.texts.clear()
      }
      translateCached(ss, Cs) {
        const ts = void 0 === Cs ? ss : `${ss} ${Cs}`;
        let ks = this.texts.get(ts);
        return void 0 === ks && (this.texts.size >= 500 && this.texts.clear(), ks = this.translate(ss, void 0 === Cs ? void 0 : {
          distance: Cs
        }), this.texts.set(ts, ks)), ks
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(ss, Cs, ts) {
        if (this.Nf) return;
        if (!ss) return this.snapshot = null, void this.display.render(null);
        const ks = this.map.getSnapshot().map,
          os = ts.cameraHeading,
          Ps = {
            ...this.display.compassSize,
            tanHalfFovX: ts.tanHalfFovX,
            pitch: ts.cameraPitch
          },
          Os = [];
        if (ks)
          for (const Es of this.compass.frame(ss, os, Cs)) {
            const ss = fs(Es.offset, Ps);
            null !== ss && Os.push({
              ...Es,
              left: ss
            })
          }
        const zs = function(ss, Cs) {
            const ts = [],
              ks = ss => "quest" === ss.kind ? ss.distance - 1 : ss.distance,
              os = [...ss].sort(((ss, Cs) => ks(ss) - ks(Cs) || ss.id.localeCompare(Cs.id)));
            for (const Es of os) {
              let ss = !1;
              if ("quest" !== Es.kind)
                for (const ks of ts)
                  if (Math.abs(ks.left - Es.left) < Cs) {
                    ss = !0;
                    break
                  } ss || ts.push(Es)
            }
            return ts
          }(Os, this.display.compassSpacing),
          hs = function(ss) {
            let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              ts = null;
            for (const ks of ss) Math.abs(ks.offset) <= Cs && (!ts || ks.distance < ts.distance || ks.distance === ts.distance && Math.abs(ks.offset) < Math.abs(ts.offset)) && (ts = ks);
            return ts
          }(zs),
          ps = ss => {
            var Cs;
            return null !== (Cs = ss.displayName) && void 0 !== Cs ? Cs : this.translateCached(ss.nameKey)
          },
          xs = {
            compass: {
              markers: zs.map((ss => ({
                id: ss.id,
                icon: ss.icon,
                colour: ss.colour,
                name: ps(ss),
                left: ss.left
              }))),
              cardinals: WC.b.map((ss => {
                let {
                  name: Cs,
                  bearing: ts
                } = ss;
                const ks = fs(Ds.d.computeShortestRotation(os, ts), Ps);
                return {
                  name: Cs,
                  left: null !== ks && void 0 !== ks ? ks : 0,
                  hidden: null === ks
                }
              })),
              label: hs ? `${ps(hs)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",Ss(hs.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== ks && void 0 !== ks && ks.background) {
          const Cs = ss[0] - ks.mapOrigin[0],
            ts = ss[2] - ks.mapOrigin[2],
            {
              rotation: Ps,
              transform: Os
            } = (0, Es.g)(Cs, ts, os, ks.background.bounds);
          xs.minimap = {
            transform: Os,
            iconRotation: -Ps + "rad"
          };
          const [zs, hs] = (0, Es.e)(Cs, ts, ks.background.bounds);
          xs.player = {
            left: zs,
            top: hs,
            hidden: zs < 0 || hs < 0 || zs > 100 || hs > 100,
            rotation: -Ps + "rad"
          }
        }
        const {
          waypoint: qs
        } = this.quests.getSnapshot();
        if ("search" === (null === qs || void 0 === qs ? void 0 : qs.questMarkerIcon) && null !== ks && void 0 !== ks && ks.background) {
          const {
            bounds: ss
          } = ks.background, [Cs, ts] = (0, Es.e)(qs.position[0] - ks.mapOrigin[0], qs.position[2] - ks.mapOrigin[2], ss);
          xs.searchArea = {
            left: Cs,
            top: ts,
            width: 6400 / (ss.mapMaxX - ss.mapMinX),
            height: 6400 / (ss.mapMaxZ - ss.mapMinZ),
            shapeSeed: qs.nameKey
          }
        }
        const Hs = this.quests.getNotificationSnapshot(),
          Ts = "completion" === (null === Hs || void 0 === Hs ? void 0 : Hs.phase) && !lC(Hs.kind);
        if (qs && !Ts) {
          const Cs = Math.hypot(...qs.position.map(((Cs, ts) => Cs - ss[ts]))),
            ks = Math.round(Cs),
            os = "talk" === qs.questMarkerIcon ? Math.min(1, Math.max(0, (10 - Cs) / 5)) : 0,
            Es = ts.projectWorldPosToViewport(qs.position),
            Ps = Es && ts.projectWorldPosToViewport([qs.position[0], qs.position[1] - 1, qs.position[2]]);
          xs.waypoint = {
            ...ts.projectWorldPosToScreenPos(qs.position),
            text: Es,
            nearness: os * os * (3 - 2 * os),
            blockHeight: Es && Ps ? Ps.y - Es.y : null,
            name: this.translateCached(qs.nameKey),
            nameKey: qs.nameKey,
            markerIcon: qs.questMarkerIcon ? iC[qs.questMarkerIcon] : "quest",
            popupToken: (null === Hs || void 0 === Hs ? void 0 : Hs.waypointNameKey) === qs.nameKey ? Hs.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(ks)),
            hint: "search" === qs.questMarkerIcon && Math.hypot(qs.position[0] - ss[0], qs.position[2] - ss[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = xs, this.display.render(xs)
      }
      dispose() {
        this.Nf = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const ZC = "skyblockSkillsView";
    class QC extends hs {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss => ss,
          ks = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          os = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ss => ss;
        super(ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = Cs, this.translate = ts, this.locale = ks, this.itemName = os, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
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
      setTranslator(ss, Cs, ts) {
        this.translate = ss, Cs !== this.locale && (this.numberFormat = new Intl.NumberFormat(Cs)), this.locale = Cs, this.itemName = ts, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(ss) {
        let Cs = this.skillText.get(ss);
        return Cs || (Cs = {
          label: this.translate(`skyblockGame:${ss}`),
          description: this.translate(`skyblockGame:${ss}Description`)
        }, this.skillText.set(ss, Cs)), Cs
      }
      sources(ss) {
        if ("mining" === ss || "fishing" === ss) return this.buildSources(ss);
        let Cs = this.sourceText.get(ss);
        return Cs || (Cs = this.buildSources(ss), this.sourceText.set(ss, Cs)), Cs
      }
      buildSources(ss) {
        const Cs = this.translate;
        return "exploration" === ss ? [Cs("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), Cs("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === ss ? [Cs("skyblockGame:logSource", {
          xp: this.number(fC["Maple Log"])
        })] : "combat" === ss ? [Cs("skyblockGame:creatureKillSource"), Cs("skyblockGame:noEnvironmentalXp")] : "farming" === ss ? [Cs("skyblockGame:cropSource", {
          xp: this.number(MC["Wheat|FreshlyGrown"])
        }), Cs("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), Cs("skyblockGame:noYoungCropXp")] : Object.entries("mining" === ss ? TC : wC).map((ss => {
          let [ts, ks] = ss;
          return Cs("skyblockGame:itemXpSource", {
            item: this.itemName(ts),
            xp: this.number(ks)
          })
        }))
      }
      number(ss) {
        return this.numberFormat.format(ss)
      }
      benefit(ss, Cs) {
        const ts = OC(ss, Cs);
        return this.translate(ts.translationKey, {
          bonus: this.number(ts.percent)
        })
      }
      sD(ss) {
        if (!this.Nf) {
          if ("snapshot" === ss.kind) this.progress = ss.progress, this.pending.clear(), this.recent = null;
          else if ("award" === ss.kind && this.progress) {
            const {
              award: Cs
            } = ss;
            this.progress = {
              ...this.progress,
              [Cs.skill]: Cs.after
            };
            for (const [ss, ks] of this.pending) ks.skill === Cs.skill && this.pending.delete(ss);
            const ts = Cs.after.level > Cs.before.level;
            this.recordGain(Cs.skill, Cs.amount, ts ? ++this.nextLevelUpToken : null), ts && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: Cs.skill,
              beforeLevel: Cs.before.level,
              level: Cs.after.level
            })
          } else {
            if ("rejectBlock" === ss.kind) return void this.rejectBlock(ss.position);
            if ("open" === ss.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(ss, Cs, ts) {
        if (!this.progress || this.Nf || ts) return;
        const ks = function(ss, Cs) {
          const ts = ss.split("|")[0];
          return "Air" === Cs || Cs === `Barkless ${ss}` ? Object.hasOwn(fC, ts) ? {
            skill: "foraging",
            amount: fC[ts]
          } : "Air" !== Cs ? null : Object.hasOwn(TC, ss) ? {
            skill: "mining",
            amount: TC[ss]
          } : xC(ss) ? {
            skill: "farming",
            amount: 10
          } : qC(ss) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(MC, ss) ? {
            skill: "farming",
            amount: MC[ss]
          } : Object.hasOwn(gs, ss) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(Cs, "Air");
        if (!ks) return;
        const os = ss.join(",");
        if (this.pending.has(os)) return;
        const Es = this.predictedProgress(ks.skill).totalXp + ks.amount;
        Number.isSafeInteger(Es) && (this.pending.set(os, {
          ...ks,
          expires: this.now() + 2e3
        }), this.recordGain(ks.skill, 0), this.emit())
      }
      rejectBlock(ss) {
        this.pending.delete(ss.join(",")) && this.emit()
      }
      kD() {
        if (this.Nf) return;
        let ss = !1;
        for (const [Cs, ts] of this.pending) ts.expires <= this.now() && (this.pending.delete(Cs), ss = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, ss = !0), ss && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(ss, Cs) {
        var ts, ks;
        let os = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Es = (null === (ts = this.recent) || void 0 === ts ? void 0 : ts.skill) === ss && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          Ps = (null === (ks = this.recent) || void 0 === ks ? void 0 : ks.skill) === ss && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: ss,
          confirmed: Es + Cs,
          expires: this.now() + 3e3,
          levelUpToken: null !== os && void 0 !== os ? os : Ps
        }
      }
      pendingXp(ss) {
        let Cs = 0;
        for (const ts of this.pending.values()) ts.skill === ss && (Cs += ts.amount);
        return Cs
      }
      predictedProgress(ss) {
        const Cs = this.progress[ss],
          ts = this.pendingXp(ss);
        return ts ? hC(Cs.totalXp + ts, ss) : Cs
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var ss, Cs, ts;
        const ks = this.progress ? es.map((ss => {
            const Cs = this.predictedProgress(ss);
            return {
              ...this.text(ss),
              icon: XC[ss],
              benefit: this.benefit(ss, Cs.level),
              sources: this.sources(ss),
              id: ss,
              selected: ss === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(Cs.level)
              }),
              xp: null === Cs.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(Cs.xpIntoLevel),
                target: this.number(Cs.xpForNextLevel)
              }),
              percent: null === Cs.xpForNextLevel ? 100 : Math.min(100, Cs.xpIntoLevel / Cs.xpForNextLevel * 100)
            }
          })) : [],
          os = ks.find((ss => {
            var Cs;
            return ss.id === (null === (Cs = this.recent) || void 0 === Cs ? void 0 : Cs.skill)
          })),
          Es = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: ks,
          detail: null !== (ss = ks.find((ss => ss.selected))) && void 0 !== ss ? ss : null,
          overallLevel: this.progress ? es.reduce(((ss, Cs) => ss + this.predictedProgress(Cs).level), 0) : null,
          hud: os && Es > 0 ? {
            skill: os,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(Es)
            }),
            levelUpToken: null !== (Cs = null === (ts = this.recent) || void 0 === ts ? void 0 : ts.levelUpToken) && void 0 !== Cs ? Cs : null,
            colour: SC(os.id)
          } : null
        }
      }
    }
    const JC = Math.max(1600, 600, 950) + 400,
      IC = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      YC = "skyblockQuestsView",
      dC = "skyblockQuestNotificationView";
    class eC extends hs {
      constructor(ss, Cs, ts) {
        let os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          Ps = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          Os = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(ss, os, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = Cs, this.translate = ts, this.now = Es, this.locale = Ps, this.publishNotification = Os, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var ss, Cs;
          this.selected = null !== (ss = null === (Cs = this.authoritative) || void 0 === Cs ? void 0 : Cs.trackedQuestId) && void 0 !== ss ? ss : null, this.show()
        }, this.select = ss => {
          this.selected = ss, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const ss = this.snapshot.detail;
          !this.Nf && null !== ss && void 0 !== ss && ss.canTrack && (this.trackReplyDeadline = this.now() + ks.d, this.requestTracking(ss.id), this.emit())
        }, this.viewDialogue = () => {
          const ss = this.snapshot.detail;
          var Cs;
          ss && (null === (Cs = this.onViewDialogue) || void 0 === Cs || Cs.call(this, ss.id))
        }, this.notifications = new nC(Es, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var ss, Cs;
        return null !== (ss = null === (Cs = this.authoritative) || void 0 === Cs ? void 0 : Cs.trackedQuestId) && void 0 !== ss ? ss : null
      }
      notify(ss) {
        !this.Nf && this.notifications.enqueue(ss) && this.emitNotification()
      }
      setNotificationsHeld(ss) {
        (this.notifications.setHeld(ss) || ss) && this.emitNotification()
      }
      kD() {
        var ss, Cs;
        if (this.Nf) return;
        this.notifications.kD() && this.emitNotification();
        let ts = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, ts = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, ts = !0);
        const ks = NC(this.authoritative);
        null !== ks && void 0 !== ks && null !== (ss = ks.questClock) && void 0 !== ss && ss.running && this.clockText(ks) !== (null === (Cs = this.snapshot.tracked) || void 0 === Cs ? void 0 : Cs.clock) && (ts = !0), ts && this.emit()
      }
      setTranslator(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = ss, this.locale = Cs, this.emitNotification(), this.emit()
      }
      sD(ss) {
        if (!this.Nf)
          if ("completion" === ss.kind) this.notify(ss.questCompletion);
          else if ("landmark" === ss.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: ss.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === ss.kind) {
          var Cs, ts, ks;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: ss.npcNoteTitleKey,
            textKey: ss.npcNoteTextKey,
            params: null !== (Cs = ss.npcNoteParams) && void 0 !== Cs ? Cs : {},
            nameKeys: null !== (ts = ss.npcNoteNameKeys) && void 0 !== ts ? ts : {},
            iconItem: null !== (ks = ss.npcNoteIconItem) && void 0 !== ks ? ks : null
          })
        } else if ("open" === ss.kind) this.show();
        else if ("guidance" === ss.kind) this.waypoint = ss.waypoint, this.compassTarget = ss.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === ss.kind) {
          this.authoritative = ss.snapshot, this.notifications.kD() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const Cs = this.trackedStepPulse;
          this.updateTrackedStepPulse(ss.snapshot), this.emit(), this.trackedStepPulse > Cs && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.Nf || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var ss;
        return null !== (ss = this.translateWithIcons) && void 0 !== ss ? ss : this.translate
      }
      clockText(ss) {
        const Cs = ss.questClock;
        if (!Cs) return null;
        const ts = Cs.elapsedMs + (Cs.running ? this.now() - this.receivedAt : 0);
        return void 0 === Cs.countdownFromMs ? bs(ts, !1) : bs(1e3 * Math.ceil(Math.max(0, Cs.countdownFromMs - ts) / 1e3), !1)
      }
      updateTrackedStepPulse(ss) {
        var Cs, ts, ks;
        const os = NC(ss);
        if (!os) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const Es = ss => os.subquests.filter((Cs => ss(Cs.status))).map((ss => ss.id)),
          Ps = Es((ss => "completed" === ss || "skipped" === ss)),
          Os = Es((ss => "locked" !== ss)),
          zs = (null === (Cs = this.trackedSteps) || void 0 === Cs ? void 0 : Cs.questId) === os.id && os.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (zs) {
          const ss = Ps.filter((ss => !zs.finished.has(ss))),
            Cs = Es((ss => "active" === ss || "ready" === ss)).filter((ss => !zs.unlocked.has(ss)));
          ss.length > 0 && this.trackedStepPulse++, (ss.length > 0 || Cs.length > 0) && (this.trackedChange = {
            finished: new Set(ss),
            unlocked: new Set(Cs),
            expiresAt: this.now() + JC
          })
        } else {
          var hs;
          this.trackedStepPulse = (null === (hs = this.trackedSteps) || void 0 === hs ? void 0 : hs.questId) === os.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: os.id,
          progress: os.progress,
          finished: new Set([...null !== (ts = null === zs || void 0 === zs ? void 0 : zs.finished) && void 0 !== ts ? ts : [], ...Ps]),
          unlocked: new Set([...null !== (ks = null === zs || void 0 === zs ? void 0 : zs.unlocked) && void 0 !== ks ? ks : [], ...Os])
        }
      }
      entry(ss, Cs) {
        var ts, ks;
        const os = ss.id === (null === (ts = this.authoritative) || void 0 === ts ? void 0 : ts.trackedQuestId),
          Es = null !== this.trackReplyDeadline,
          Ps = this.questTextTranslator(),
          Os = ss.subquests.map((Cs => {
            var ts, ks, Es, Os, zs, hs;
            const ps = null !== (ts = Cs.handInNpcName) && void 0 !== ts ? ts : ss.giverName,
              xs = this.translate("skyblockGame:progress", {
                current: Cs.progress.toLocaleString(this.locale),
                target: Cs.target.toLocaleString(this.locale)
              }),
              Ds = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: ps ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [Cs.status],
              qs = "active" === Cs.status || "ready" === Cs.status;
            return {
              id: Cs.id,
              name: uC(Ps, Cs.nameKey, Cs.nameParams),
              description: uC(Ps, Cs.descriptionKey, Cs.descriptionParams),
              progress: xs,
              status: Cs.status,
              statusLabel: Ds ? this.translate(Ds, {
                npc: ps
              }) : xs,
              iconItem: qs && null !== (ks = Cs.questIconItem) && void 0 !== ks ? ks : null,
              barPercent: "active" === Cs.status && Cs.showsProgressBar ? Math.min(100, 100 * Cs.progress / Cs.target) : null,
              justFinished: os && null !== (Es = null === (Os = this.trackedChange) || void 0 === Os ? void 0 : Os.finished.has(Cs.id)) && void 0 !== Es && Es,
              justUnlocked: os && null !== (zs = null === (hs = this.trackedChange) || void 0 === hs ? void 0 : hs.unlocked.has(Cs.id)) && void 0 !== zs && zs
            }
          }));
        return {
          id: ss.id,
          name: uC(Ps, ss.nameKey, ss.nameParams),
          description: uC(Ps, ss.descriptionKey, ss.descriptionParams),
          progress: Cs ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: ss.progress.toLocaleString(this.locale),
            target: ss.target.toLocaleString(this.locale)
          }),
          completed: Cs,
          tracked: os,
          selected: ss.id === this.selected,
          canTrack: !Cs && !os && !Es,
          trackLabel: this.translate(os ? "skyblockGame:trackingQuest" : Es ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== ss.id,
          subquests: Os,
          focusStep: null !== (ks = Os.find((ss => null !== ss.barPercent))) && void 0 !== ks ? ks : null,
          clock: this.clockText(ss)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs;
        const ps = [...null !== (ss = null === (Cs = this.authoritative) || void 0 === Cs ? void 0 : Cs.active) && void 0 !== ss ? ss : [], ...null !== (ts = null === (ks = this.authoritative) || void 0 === ks ? void 0 : ks.completed) && void 0 !== ts ? ts : []];
        var xs, Ds, qs, fs;
        ps.some((ss => ss.id === this.selected)) || (this.selected = null !== (xs = null !== (Ds = null === (qs = this.authoritative) || void 0 === qs ? void 0 : qs.trackedQuestId) && void 0 !== Ds ? Ds : null === (fs = ps[0]) || void 0 === fs ? void 0 : fs.id) && void 0 !== xs ? xs : null);
        const Hs = null !== (os = null === (Es = this.authoritative) || void 0 === Es ? void 0 : Es.active.map((ss => this.entry(ss, !1)))) && void 0 !== os ? os : [];
        Hs.sort(((ss, Cs) => Number(Cs.tracked) - Number(ss.tracked)));
        const Ts = null !== (Ps = null === (Os = this.authoritative) || void 0 === Os ? void 0 : Os.completed.map((ss => this.entry(ss, !0)))) && void 0 !== Ps ? Ps : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: Hs,
          completed: Ts,
          completedExpanded: this.completedExpanded,
          detail: null !== (zs = [...Hs, ...Ts].find((ss => ss.selected))) && void 0 !== zs ? zs : null,
          tracked: null !== (hs = Hs.find((ss => ss.tracked))) && void 0 !== hs ? hs : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function NC(ss) {
      var Cs;
      return null !== (Cs = null === ss || void 0 === ss ? void 0 : ss.active.find((Cs => Cs.id === ss.trackedQuestId))) && void 0 !== Cs ? Cs : null
    }
    const mC = "skyblockDungeonsView";
    class jC extends hs {
      constructor(ss, Cs) {
        let ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          ks = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = Cs, this.locale = ts, this.requestEnter = ks, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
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
            Cs = null === ss || void 0 === ss ? void 0 : ss.difficulties[this.pageIndex];
          void 0 !== Cs && null !== Cs.unlockedBoss && (this.close(), this.requestEnter(ss.id, Cs.difficulty))
        }
      }
      setTranslator(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = ss, this.locale = Cs, this.emit()
      }
      sD(ss) {
        var Cs, ts;
        if (!this.Nf) return "open" === ss.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== ss.kind ? "snapshot" === ss.kind && (this.authoritative = ss.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (Cs = null === (ts = this.pickerEntry()) || void 0 === ts ? void 0 : ts.difficulties.length) && void 0 !== Cs ? Cs : 1) - 1)), null === ss.snapshot && this.open ? this.close() : this.emit()) : this.choose(ss.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(ss) {
        var Cs;
        const ts = null === (Cs = this.authoritative) || void 0 === Cs ? void 0 : Cs.dungeons.find((Cs => Cs.id === ss));
        void 0 !== ts ? this.open && this.pickerDungeonId === ss || (this.pickerDungeonId = ss, this.pageIndex = Math.max(0, ts.difficulties.findLastIndex((ss => null !== ss.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${ss}`)
      }
      turnTo(ss) {
        var Cs, ts;
        const ks = null !== (Cs = null === (ts = this.pickerEntry()) || void 0 === ts ? void 0 : ts.difficulties.length) && void 0 !== Cs ? Cs : 0;
        ss < 0 || ss >= ks || ss === this.pageIndex || (this.pageIndex = ss, this.emit())
      }
      pickerEntry() {
        var ss, Cs;
        return null !== (ss = null === (Cs = this.authoritative) || void 0 === Cs ? void 0 : Cs.dungeons.find((ss => ss.id === this.pickerDungeonId))) && void 0 !== ss ? ss : null
      }
      difficulty(ss) {
        const Cs = ss.completions > 0,
          ts = null === ss.bestMs ? null : bs(ss.bestMs);
        return {
          difficulty: ss.difficulty,
          label: this.translate(Fs[ss.difficulty]),
          colour: Bs[ss.difficulty],
          beaten: Cs,
          bestTime: ts,
          completions: ss.completions,
          summary: Cs ? [null === ts ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: ts
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: ss.completions.toLocaleString(this.locale)
          })].filter((ss => null !== ss)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(ss) {
        const Cs = ss.difficulties.map((ss => this.difficulty(ss))),
          ts = Cs.filter((ss => ss.beaten)).length;
        return {
          id: ss.id,
          name: this.translate(ss.nameKey),
          selected: ss.id === this.selected,
          beatenSummary: `${ts} / ${Cs.length}`,
          difficulties: Cs
        }
      }
      picker() {
        const ss = this.pickerEntry();
        if (null === ss || 0 === ss.difficulties.length) return null;
        const Cs = ss.difficulties.map(((Cs, ts) => {
          var ks, os, Es, Ps;
          const Os = Cs.unlockedBoss,
            zs = null === Os ? this.lockedHint(ss, ts) : null;
          return {
            ...this.difficulty(Cs),
            unlocked: null !== Os,
            bossName: null === Os ? null : this.translate(Os.bossNameKey),
            bossMobType: null !== (ks = null === Os || void 0 === Os ? void 0 : Os.bossMobType) && void 0 !== ks ? ks : null,
            bossMobVariation: null !== (os = null === Os || void 0 === Os ? void 0 : Os.bossMobVariation) && void 0 !== os ? os : null,
            lockedHint: null !== (Es = null === zs || void 0 === zs ? void 0 : zs.text) && void 0 !== Es ? Es : null,
            lockedHintHighlight: null !== (Ps = null === zs || void 0 === zs ? void 0 : zs.highlight) && void 0 !== Ps ? Ps : null,
            current: ts === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(ss.nameKey),
          pages: Cs,
          page: Cs[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < Cs.length - 1
        }
      }
      lockedHint(ss, Cs) {
        var ts, ks, os;
        if (0 === Cs && "number" === typeof ss.combatLevelLock) {
          const Cs = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: ss.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: Cs,
            colour: SC("combat"),
            icon: XC.combat
          })
        }
        const Es = null !== (ts = null === (ks = this.authoritative) || void 0 === ks ? void 0 : ks.dungeons) && void 0 !== ts ? ts : [],
          Ps = Cs > 0 ? ss : null !== (os = Es[Es.indexOf(ss) - 1]) && void 0 !== os ? os : null,
          Os = Cs > 0 ? ss.difficulties[Cs - 1] : null === Ps || void 0 === Ps ? void 0 : Ps.difficulties[0];
        if (null === Ps || void 0 === Os) return null;
        const zs = this.translate(Ps.nameKey);
        if (null === Os.unlockedBoss) return Ps === ss ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, Os.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: zs
        }, Os.difficulty);
        const hs = this.translate(Os.unlockedBoss.bossNameKey);
        return Ps === ss ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: hs
        }, Os.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: hs,
            dungeon: zs
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(ss, Cs, ts) {
        return this.hintHighlighting(ss, Cs, "difficulty", {
          name: this.translate(Fs[ts]),
          colour: Bs[ts],
          icon: null
        })
      }
      hintHighlighting(ss, Cs, ts, ks) {
        let {
          name: os,
          colour: Es,
          icon: Ps
        } = ks;
        const Os = this.translate(ss, {
          ...Cs,
          [ts]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(ss, {
            ...Cs,
            [ts]: os
          }),
          highlight: 2 === Os.length ? {
            before: Os[0],
            name: os,
            after: Os[1],
            colour: Es,
            icon: Ps
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var ss, Cs, ts;
        const ks = null !== (ss = null === (Cs = this.authoritative) || void 0 === Cs ? void 0 : Cs.dungeons) && void 0 !== ss ? ss : [];
        var os, Es;
        ks.some((ss => ss.id === this.selected)) || (this.selected = null !== (os = null === (Es = ks[0]) || void 0 === Es ? void 0 : Es.id) && void 0 !== os ? os : null);
        const Ps = ks.map((ss => this.entry(ss)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: Ps,
          detail: null !== (ts = Ps.find((ss => ss.selected))) && void 0 !== ts ? ts : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const st = ["mining", "farming", "foraging", "fishing", "combat"],
      Ct = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      tt = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function kt() {
      for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
      return Cs.map(((ss, Cs) => ({
        amount: ss,
        coins: Ct[Cs],
        xp: tt[Cs]
      })))
    }
    const ot = kt(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      Et = kt(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      Pt = kt(50, 100, 250, 500, 1e3, 2500, 5e3),
      Ot = kt(25, 50, 100, 250, 500, 1e3),
      zt = kt(10, 25, 50, 100, 250, 500, 1e3),
      ht = kt(1, 5, 10, 25, 50);

    function pt(ss, Cs) {
      return {
        id: ss,
        category: "fishing",
        item: Cs,
        drops: [Cs],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : zt
      }
    }
    const xt = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: Et
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: Pt
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: Pt
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: Ot
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: Ot
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: Et
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: ot
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: ot
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: ot
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: Pt
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: Et
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: Et
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: Et
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: Pt
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: Pt
      }, pt("wheatfish", "Wheatfish"), pt("darter", "Darter"), pt("sunset_minnow", "Sunset Minnow"), pt("root_flounder", "Root Flounder"), pt("greenfin_loach", "Greenfin Loach"), pt("red_strongfish", "Red Strongfish"), pt("green_strongfish", "Green Strongfish"), pt("boomerang_fish", "Boomerang Fish"), pt("seahorse", "Seahorse"), pt("spined_stickleback", "Spined Stickleback"), pt("moon_strongfish", "Moon Strongfish"), pt("boulder_bass", "Boulder Bass"), pt("grass_snapper", "Grass Snapper"), pt("crystal_wheatfish", "Crystalized Wheatfish", ht), pt("moonstone_pupfish", "Moonstone Pupfish", ht), pt("reedglass_minnow", "Reedglass Minnow"), pt("mangrove_herring", "Mangrove Herring"), pt("mudline_perch", "Mudline Perch"), pt("coastal_mullet", "Coastal Mullet"), pt("reef_sardine", "Reef Sardine"), pt("root_perch", "Root Perch"), pt("driftwood_catfish", "Driftwood Catfish"), pt("aether_minnow", "Aether Minnow"), pt("needlefish", "Tri-Pointed Needlefish"), pt("threadfin_bream", "Threadfin Bream"), pt("mudbelly_tilapia", "Mudbelly Tilapia"), pt("rotslab_eel", "Rotslab Eel"), pt("polarflash_electron", "Polarflash Electron"), pt("mireback_carp", "Mireback Carp"), pt("blackwater_bream", "Blackwater Bream"), pt("stone_grouper", "Stone Grouper"), pt("shadeback_ray", "Shadeback Ray"), pt("glacial_silverfish", "Glacial Silverfish"), pt("hatchetfish", "Hatchetfish"), pt("moonlit_boomerang", "Moonlit Boomerang Fish"), pt("murkborne_ray", "Murkborne Ray"), pt("bamboo_catfish", "Bamboo Catfish"), pt("mossback_arapaima", "Mossback Arapaima"), pt("murk_stingray", "Murk Stingray"), pt("channel_sawfish", "Channel Sawfish"), pt("boned_sturgeon", "Boned Sturgeon"), pt("oarfish", "Oarfish"), pt("snakehead", "Snakehead", ht), pt("eldertide_leviathan", "Eldertide Leviathan", ht), pt("pithead", "Pithead"), pt("electric_eel", "Electric Eel"), pt("shadow_darter", "Shadow Darter"), pt("abyss_carp", "Abyss Carp"), pt("nomai_moray", "Nomai Moray"), pt("silver_dragonfish", "Silver Dragonfish"), pt("giant_moray", "Giant Moray"), pt("coelacanth", "Coelacanth", ht), pt("frost_herring", "Frost Herring"), pt("permafrost_halibut", "Permafrost Halibut"), pt("glacial_lanternfish", "Glacial Lanternfish"), pt("frozen_grenadier", "Frozen Grenadier"), pt("blackfin_icefish", "Blackfin Icefish"), pt("moonfish", "Moonfish"), pt("alpha_strongfish", "Alpha Moon Strongfish"), pt("deep_lanternfish", "Deepwater Lanternfish", ht), pt("pearlescent_moonfish", "Pearlescent Moonfish", ht), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: Et
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: Ot
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: Ot
      }],
      Dt = (new Map(xt.map((ss => [ss.id, ss]))), new Map),
      qt = new Map;
    for (const UO of xt) {
      for (const [ss, Cs] of Object.entries(null !== (ft = UO.blocks) && void 0 !== ft ? ft : {})) {
        var ft;
        Dt.set(ss, {
          collection: UO,
          amount: Cs
        })
      }
      for (const ss of null !== (Ht = UO.drops) && void 0 !== Ht ? Ht : []) {
        var Ht;
        qt.set(ss, UO)
      }
    }

    function Tt(ss, Cs) {
      let ts = 0;
      for (; ts < ss.tiers.length && Cs >= ss.tiers[ts].amount;) ts++;
      return ts
    }
    const Mt = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function wt(ss) {
      return Mt[ss - 1]
    }
    const Xt = "skyblockCollectionsView";
    class At extends hs {
      constructor(ss, Cs) {
        let ts = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          ks = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ss => ss;
        super(ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = Cs, this.locale = ts, this.itemName = ks, this.counts = null, this.category = "mining", this.selected = xt[0].id, this.snapshot = {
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
      setTranslator(ss, Cs, ts) {
        this.translate = ss, this.locale = Cs, this.itemName = ts, this.emit()
      }
      sD(ss) {
        if (!this.Nf)
          if ("collOpen" !== ss.kind) {
            (ss.collFull || null === this.counts) && (this.counts = new Map);
            for (const [Cs, ts] of ss.collCounts) this.counts.set(Cs, ts);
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
        const Cs = this.inCategory(this.category).map((ss => this.collectionView(ss))),
          ts = xt.reduce(((ss, Cs) => ss + this.tierOf(Cs)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: st.map((ss => this.categoryView(ss))),
          collections: Cs,
          detail: null !== (ss = Cs.find((ss => ss.selected))) && void 0 !== ss ? ss : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(ts)
          })
        }
      }
      categoryView(ss) {
        const Cs = this.inCategory(ss),
          ts = Cs.reduce(((ss, Cs) => ss + this.tierOf(Cs)), 0),
          ks = Cs.reduce(((ss, Cs) => ss + Cs.tiers.length), 0);
        return {
          id: ss,
          label: this.translate(`skyblockGame:${ss}`),
          icon: XC[ss],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(ts),
            target: this.number(ks)
          }),
          selected: ss === this.category
        }
      }
      collectionView(ss) {
        var Cs, ts;
        const ks = null !== (Cs = this.counts.get(ss.id)) && void 0 !== Cs ? Cs : 0,
          os = Tt(ss, ks),
          Es = null !== (ts = ss.tiers[os]) && void 0 !== ts ? ts : null,
          Ps = 0 === os ? 0 : ss.tiers[os - 1].amount;
        return {
          id: ss.id,
          name: this.itemName(ss.item),
          icon: ss.item,
          selected: ss.id === this.selected,
          locked: 0 === ks,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(ks)
          }),
          tier: 0 === os ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(os),
          percent: null === Es ? 100 : Math.min(100, (ks - Ps) / (Es.amount - Ps) * 100),
          progress: null === Es ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(ks),
            target: this.number(Es.amount)
          }),
          nextReward: null === Es ? null : this.reward(ss, Es.coins, Es.xp)
        }
      }
      reward(ss, Cs, ts) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(Cs),
          xp: this.number(ts),
          skill: this.translate(`skyblockGame:${ss.category}`)
        })
      }
      tierLabel(ss) {
        return this.translate("skyblockGame:collectionTier", {
          tier: wt(ss)
        })
      }
      tierOf(ss) {
        var Cs;
        return Tt(ss, null !== (Cs = this.counts.get(ss.id)) && void 0 !== Cs ? Cs : 0)
      }
      inCategory(ss) {
        return xt.filter((Cs => Cs.category === ss))
      }
      number(ss) {
        return ss.toLocaleString(this.locale)
      }
    }
    const St = "skyblockPortalTransitView",
      ut = "skyblockPortalArrival";
    class nt {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.vx = ss, this.storage = Cs, this.now = ts, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      sD(ss) {
        const Cs = {
          zoneNameKey: ss.transitZoneNameKey,
          variation: ss.transitZoneVariation,
          colour: ss.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(ut, Cs), this.show("departure", Cs.zoneNameKey, Cs.colour, ss.transitDurationMs, ss.transitDurationMs + 1500, (() => {
          this.storage.removeItem(ut)
        }))
      }
      resumeArrival(ss) {
        const Cs = this.storage.getItem(ut);
        this.storage.removeItem(ut), null === Cs || Cs.variation !== ss || this.now() - Cs.departedAt > 3e4 || this.show("arrival", Cs.zoneNameKey, Cs.colour, 3200, 2e4)
      }
      finishArrival(ss) {
        var Cs;
        "arrival" === (null === (Cs = this.view) || void 0 === Cs ? void 0 : Cs.phase) && this.view.token === ss && (this.clearTimer(), this.view = null, this.vx(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(ss, Cs, ts, ks, os, Es) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: ss,
          zoneNameKey: Cs,
          colour: ts,
          durationMs: ks
        }, this.vx(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.vx(null), null === Es || void 0 === Es || Es()
        }), os)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const vt = "skyblockDailyRewardView",
      lt = "skyblockDailyRewardCoin";
    class Vt {
      constructor(ss, Cs, ts, ks) {
        let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          Ps = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          Os = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          zs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.vx = ss, this.isBusy = Cs, this.holdQuestPopups = ts, this.onHeldCoinsChanged = ks, this.onCoinLanded = os, this.onStarted = Es, this.onFinished = Ps, this.onItemLanded = Os, this.now = zs, this.hO = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var ss, Cs;
        return null !== (ss = null === (Cs = this.playing) || void 0 === Cs ? void 0 : Cs.view) && void 0 !== ss ? ss : null
      }
      getHeldCoins() {
        var ss, Cs;
        let ts = 0;
        for (const ks of this.hO) ts += ks.coins;
        return ts - (null !== (ss = null === (Cs = this.playing) || void 0 === Cs ? void 0 : Cs.released) && void 0 !== ss ? ss : 0)
      }
      sD(ss) {
        "dailyRewardClaimed" !== ss.kind ? (this.queue.push(ss), this.kD()) : this.hO.push({
          coins: ss.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      kD() {
        const ss = this.now();
        if (null === this.playing) return this.releaseUnshown(ss), void this.startNext(ss);
        const Cs = this.playing,
          ts = ss - Cs.startedAt,
          ks = Cs.view.flyingCoins,
          os = function(ss, Cs) {
            let ts = 0;
            for (; ts < Cs && Ft(ts, Cs) <= ss;) ts++;
            return ts
          }(ts, ks);
        if (os !== Cs.landed) {
          for (let ss = os - Cs.landed > 2 ? os - 1 : Cs.landed; ss < os; ss++) this.onCoinLanded(ss, ks);
          Cs.landed = os, Cs.released = Math.round(Cs.view.coins * os / ks), this.onHeldCoinsChanged()
        }
        for (; Cs.itemsLanded < Cs.view.items.length && 2e3 + 160 * Cs.itemsLanded + 630 <= ts;) this.onItemLanded(Cs.itemsLanded), Cs.itemsLanded++;
        ts >= Cs.view.durationMs && (this.finish(), this.startNext(ss))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.hO = [], this.vx(null)
      }
      startNext(ss) {
        if (0 === this.queue.length || this.isBusy()) return;
        const Cs = this.queue.shift();
        this.token++;
        const ts = {
          token: this.token,
          day: Cs.dailyRewardDay,
          coins: Cs.dailyRewardCoins,
          items: Cs.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: Cs.dailyRewardDay === Vs ? 24 : 14
        };
        this.playing = {
          view: ts,
          startedAt: ss,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.vx(ts), this.onStarted(ts)
      }
      finish() {
        this.hO.shift(), this.playing = null, this.holdQuestPopups(!1), this.vx(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(ss) {
        if (this.queue.length > 0 || 0 === this.hO.length) return;
        const Cs = this.hO.length;
        this.hO = this.hO.filter((Cs => ss - Cs.receivedAt < 6e4)), this.hO.length !== Cs && this.onHeldCoinsChanged()
      }
    }

    function Gt(ss, Cs) {
      return 450 + 715 * ss / (Cs - 1)
    }

    function Ft(ss, Cs) {
      return Gt(ss, Cs) + 650
    }
    const Bt = "skyblockMailboxView";
    class bt {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.vx = ss, this.isBusy = Cs, this.onStarted = ts, this.now = ks, this.waiting = [], this.playing = null, this.token = 0, this.itemName = ss => ss
      }
      getSnapshot() {
        var ss, Cs;
        return null !== (ss = null === (Cs = this.playing) || void 0 === Cs ? void 0 : Cs.view) && void 0 !== ss ? ss : null
      }
      setItemName(ss) {
        this.itemName = ss
      }
      sD(ss) {
        this.waiting.push(...ss.mailLetters), this.kD()
      }
      kD() {
        const ss = this.now();
        null !== this.playing && ss - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.vx(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(ss)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.vx(null)
      }
      start(ss) {
        const Cs = this.waiting.slice(0, 3);
        this.token++;
        const ts = {
          token: this.token,
          letters: Cs.map((ss => this.toView(ss))),
          more: this.waiting.length - Cs.length,
          durationMs: 4500 + 700 * Cs.length
        };
        this.waiting = [], this.playing = {
          view: ts,
          startedAt: ss
        }, this.vx(ts), this.onStarted(ts)
      }
      toView(ss) {
        return {
          coins: ss.mailCoins,
          items: ss.mailItems.map((ss => {
            var Cs;
            return {
              itemName: ss.mailItemName,
              amount: ss.mailItemAmount,
              label: null !== (Cs = ss.mailItemLabel) && void 0 !== Cs ? Cs : this.itemName(ss.mailItemName)
            }
          })),
          reasonKey: ss.mailReasonKey,
          reasonParams: ss.mailReasonParams
        }
      }
    }
    const ct = "skyblockQuestGraphView",
      Kt = "skyblockDevQuestJump";

    function Rt(ss) {
      if (0 === ss.length) return "";
      const Cs = [`M ${ss[0].x} ${ss[0].y}`];
      for (let ks = 1; ks < ss.length - 1; ks++) {
        const ts = ss[ks + 1];
        Cs.push(`Q ${ss[ks].x} ${ss[ks].y} ${(ss[ks].x+ts.x)/2} ${(ss[ks].y+ts.y)/2}`)
      }
      const ts = ss[ss.length - 1];
      return Cs.push(`L ${ts.x} ${ts.y}`), Cs.join(" ")
    }

    function Lt(ss, Cs) {
      return ss < Cs ? `${ss}|${Cs}` : `${Cs}|${ss}`
    }
    class gt extends hs {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          Ps = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          Os = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(ss, ts, ks), this.translate = Cs, this.requestJump = os, this.requestArrive = Es, this.storage = Ps, this.now = Os, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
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
      sD(ss) {
        if (!this.Nf)
          if ("graph" !== ss.kind) {
            if ("jumping" === ss.kind) {
              const Cs = {
                questId: ss.graphQuestId,
                variation: ss.graphVariation,
                completes: ss.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(Kt, Cs)
            }
          } else {
            const Cs = ++this.graphCount;
            ts.e(139).then((() => ts(8342))).then((ts => {
              let {
                default: ks
              } = ts;
              this.Nf || Cs !== this.graphCount || (this.layout = function(ss, Cs, ts) {
                var ks, os;
                const Es = new ss.graphlib.Graph;
                Es.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), Es.setDefaultEdgeLabel((() => ({})));
                const Ps = new Set;
                for (const ps of Cs) Ps.add(ps.graphQuestId), Es.setNode(ps.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const Os = ts.filter((ss => Ps.has(ss.graphFromId) && Ps.has(ss.graphToId) && ss.graphFromId !== ss.graphToId)),
                  zs = new Map;
                for (const ps of [...Os].sort(((ss, Cs) => Number("awaits" === ss.graphEdgeKind) - Number("awaits" === Cs.graphEdgeKind)))) {
                  const ss = Lt(ps.graphFromId, ps.graphToId);
                  zs.has(ss) || (zs.set(ss, ps), Es.setEdge(ps.graphFromId, ps.graphToId))
                }
                ss.layout(Es);
                const hs = Es.graph();
                return {
                  width: Math.ceil(null !== (ks = hs.width) && void 0 !== ks ? ks : 0),
                  height: Math.ceil(null !== (os = hs.height) && void 0 !== os ? os : 0),
                  nodes: Cs.map((ss => {
                    var Cs, ts;
                    const ks = Es.node(ss.graphQuestId);
                    return {
                      node: ss,
                      left: (null !== (Cs = ks.x) && void 0 !== Cs ? Cs : 0) - 95,
                      top: (null !== (ts = ks.y) && void 0 !== ts ? ts : 0) - 26
                    }
                  })),
                  edges: Os.map((ss => {
                    var Cs;
                    const ts = zs.get(Lt(ss.graphFromId, ss.graphToId)),
                      ks = null !== (Cs = Es.edge(ts.graphFromId, ts.graphToId).points) && void 0 !== Cs ? Cs : [];
                    return {
                      edge: ss,
                      key: `${ss.graphFromId}|${ss.graphToId}|${ss.graphEdgeKind}`,
                      path: Rt(ts.graphFromId === ss.graphFromId ? ks : [...ks].reverse())
                    }
                  })),
                  plans: new Map(Cs.map((ss => [ss.graphQuestId, new Set([ss.graphQuestId, ...ss.graphPlanIds])])))
                }
              }(ks, ss.graphNodes, ss.graphEdges), this.show())
            })).catch((ss => {
              console.error("The quest graph could not be laid out", ss)
            }))
          }
      }
      resumeJump(ss) {
        const Cs = this.storage.getItem(Kt);
        this.storage.removeItem(Kt), null === Cs || Cs.variation !== ss || this.now() - Cs.departedAt > 6e4 || this.requestArrive(Cs.questId, Cs.completes)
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
        var ss, Cs;
        return null !== (ss = null === this.hoveredId || null === (Cs = this.layout) || void 0 === Cs ? void 0 : Cs.plans.get(this.hoveredId)) && void 0 !== ss ? ss : new Set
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
        const Cs = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: ss.width,
          height: ss.height,
          nodes: ss.nodes.map((ss => {
            let {
              node: ts,
              left: ks,
              top: os
            } = ss;
            return {
              id: ts.graphQuestId,
              name: this.translate(ts.graphNameKey),
              detail: null === ts.graphGiverName ? ts.graphZoneId : `${ts.graphGiverName} \xb7 ${ts.graphZoneId}`,
              state: ts.graphState,
              left: ks,
              top: os,
              inPlan: Cs.has(ts.graphQuestId),
              hovered: ts.graphQuestId === this.hoveredId
            }
          })),
          edges: ss.edges.map((ss => {
            let {
              edge: ts,
              key: ks,
              path: os
            } = ss;
            return {
              key: ks,
              kind: ts.graphEdgeKind,
              path: os,
              inPlan: Cs.has(ts.graphFromId) && Cs.has(ts.graphToId)
            }
          })),
          planning: Cs.size > 0
        }
      }
    }
    var Ut = ts(40135);
    const yt = 250,
      Wt = 2150,
      it = -2.8,
      rt = 2.2,
      Zt = -27,
      Qt = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      Jt = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      It = Math.round(50 + 1e3 * (Jt.delay + Jt.period / 2)),
      Yt = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      dt = Array.from({
        length: 26
      }, ((ss, Cs) => {
        const ts = 2.39996 * Cs,
          ks = .5 + .618034 * Cs % 1 * .23,
          os = Cs % 3 !== 2;
        return {
          rune: os ? Yt[7 * Cs % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(ts)*ks).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(ts)*ks).toFixed(3)})`,
            "--spin": 40 * (Cs % 5 - 2) + "deg",
            "--size": (os ? 1 + Cs % 4 * .2 : .3 + Cs % 2 * .15) + "rem",
            "--duration": `${(1.8+7*Cs%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*Cs%3).toFixed(2)}s`
          }
        }
      }));

    function et(ss, Cs) {
      return Array.from({
        length: 30 + 3 * ss + (Cs ? 10 : 0)
      }, ((ss, Cs) => {
        const ts = Cs < 4,
          ks = ts ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          os = ts ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          Es = ts ? 2.2 : .6 + Math.random(),
          Ps = ts ? .3 : Math.random() < .5 ? .16 : .24,
          Os = ts ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": ks,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${os.toFixed(2)}rem`,
          "--length": `${Es.toFixed(2)}rem`,
          "--width": `${Ps}rem`,
          "--duration": `${Math.round(Os)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function Nt(ss) {
      let {
        zeta: Cs,
        period: ts
      } = ss;
      const ks = 2 * Math.PI / ts;
      return {
        w: ks,
        decay: Cs * ks / Math.sqrt(1 - Cs * Cs)
      }
    }
    let mt = !1;

    function jt() {
      if (mt) return;
      mt = !0;
      const ss = document.createElement("style");
      ss.textContent = function() {
        const ss = Nt(Qt),
          Cs = Nt(Jt),
          ts = Cs => Math.exp(-ss.decay * Cs) * Math.sin(ss.w * Cs),
          ks = ts(Math.atan(ss.w / ss.decay) / ss.w),
          os = .25,
          Es = 2.15,
          Ps = Math.round(215),
          Os = [];
        for (let zs = 0; zs <= Ps; zs++) {
          const ss = zs / Ps * Es;
          let hs = Math.sin(Math.min(ss, os) / os * Math.PI / 2) ** 2,
            ps = 0,
            xs = 1,
            Ds = 1 - .2 * hs,
            qs = 1;
          if (ss >= os) {
            const Ps = ss - os,
              Os = Math.max(0, Ps - .05);
            hs = Math.exp(-Os / .05), ps = ts(Os + Qt.lead * (1 - Math.exp(-Os / Qt.rush))) / ks;
            const zs = Os - Jt.delay,
              fs = zs <= 0 ? 0 : 1 - Math.exp(-Cs.decay * zs) * (Math.cos(Cs.w * zs) + Cs.decay / Cs.w * Math.sin(Cs.w * zs)),
              Hs = Math.max(0, (ss - 1.77) / (Es - 1.77));
            xs = (1 + (Jt.to - 1) * fs) * (1 + .08 * Hs), Ds = 1.1 + 1.5 * Math.exp(-Ps / .07) + .3 * Math.exp(-(((1e3 * Ps - It) / 100) ** 2)) + .8 * Hs, qs = 1 - Hs ** 1.5
          }
          const fs = .15 * hs + it * ps,
            Hs = -.1 * hs + rt * ps,
            Ts = 3 * hs + Zt * ps;
          Os.push(`${(zs/Ps*100).toFixed(3)}% { opacity: ${qs.toFixed(3)}; transform: translate(${fs.toFixed(3)}rem, ${Hs.toFixed(3)}rem) rotate(${Ts.toFixed(2)}deg) scale(${xs.toFixed(3)}); filter: brightness(${Ds.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${Os.join(" ")} }`
      }(), document.head.append(ss)
    }
    const sk = "skyblockForgeView",
      Ck = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class tk extends hs {
      constructor(ss, Cs, ts, os, Es) {
        super(ss, ts, os), this.translate = Cs, this.requestForge = Es, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (ss, Cs) => {
          var ts, ks;
          null !== this.forging || (null !== (ts = this.owned[(0, Ut.s)(Cs, ss)]) && void 0 !== ts ? ts : 0) <= 0 || (this.selected[ss] = this.selected[ss] === Cs ? null : Cs, this.status = null, null === (ks = this.onPartSelected) || void 0 === ks || ks.call(this), this.emit())
        }, this.forge = ss => {
          var Cs, ts;
          const os = this.selectedParts();
          if (null === os || this.awaitingReply || null !== this.forging || !this.open) return;
          const Es = (0, Ut.p)(os);
          if (null === Es || Es.coalCost > this.coal) return;
          const Ps = this.preview(Es),
            Os = null !== (Cs = null === (ts = this.onForgeStarted) || void 0 === ts ? void 0 : ts.call(this, Ps.tier, Ps.named, ss)) && void 0 !== Cs ? Cs : () => {};
          if (this.dropArrival(), ss) {
            const ss = {
              id: ++this.forgeId,
              preview: Ps,
              timers: [],
              stopSounds: Os,
              landed: !1,
              reply: null
            };
            ss.timers.push(setTimeout((() => {
              ss.landed = !0, null !== ss.reply && (this.apply(ss.reply), ss.reply = null, this.emit())
            }), yt), setTimeout((() => {
              this.finishForge(ss)
            }), Wt)), this.forging = ss
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), ks.d), this.emit(), this.requestForge(os)
        }, this.snapshot = this.buildSnapshot()
      }
      sD(ss) {
        var Cs;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ss.forgeMessageKind) return this.dropForge(), this.apply(ss), this.status = null, this.show(), void(null === (Cs = this.onOpened) || void 0 === Cs || Cs.call(this));
        const ts = this.forging;
        if (null !== ts && null !== ss.forgeRefusalKey) this.dropForge();
        else if (null !== ts && !ts.landed) return void(ts.reply = ss);
        this.apply(ss), this.emit()
      }
      apply(ss) {
        if (this.owned = ss.forgeOwnedParts, this.coal = ss.forgeCoalOwned, this.keepSelectionOwned("open" === ss.forgeMessageKind), null !== ss.forgeForgedSwordId) {
          var Cs;
          const ts = (0, Ut.p)(ss.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (Cs = null === ts || void 0 === ts ? void 0 : ts.displayName) && void 0 !== Cs ? Cs : ""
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
        var Cs;
        this.forging = null;
        const ts = this.selectedParts(),
          ks = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: ss.id,
          sameSword: null !== ts && (null === (Cs = (0, Ut.p)(ts)) || void 0 === Cs ? void 0 : Cs.displayName) === ss.preview.name,
          timer: ks
        }, this.emit()
      }
      dropForge() {
        const ss = this.forging;
        if (null !== ss) {
          this.forging = null;
          for (const Cs of ss.timers) clearTimeout(Cs);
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
        var ss, Cs, ts;
        const ks = this.selectedParts(),
          os = null === ks ? null : (0, Ut.p)(ks),
          Es = null !== (ss = null === (Cs = this.forging) || void 0 === Cs ? void 0 : Cs.preview) && void 0 !== ss ? ss : null === os ? null : this.preview(os);
        return {
          enabled: this.received,
          open: this.open,
          slots: Ut.o.map((ss => ({
            kind: ss,
            label: this.translate(Ck[ss]),
            parts: this.partsFor(ss)
          }))),
          coalOwned: this.coal,
          preview: Es,
          unformedSword: Ut.l[null !== (ts = this.selected.Blade) && void 0 !== ts ? ts : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((ss => ss > 0)),
          canForge: null !== Es && !Es.coalShort && !this.awaitingReply && null === this.forging,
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
        const Cs = [];
        for (const ks of Ut.h) {
          var ts;
          const os = (0, Ut.s)(ks, ss),
            Es = null !== (ts = this.owned[os]) && void 0 !== ts ? ts : 0;
          Es > 0 && Cs.push({
            material: ks,
            itemName: os,
            owned: Es,
            selected: this.selected[ss] === ks,
            placeholder: !1
          })
        }
        if (0 === Cs.length) {
          const ts = Ut.h[0];
          Cs.push({
            material: ts,
            itemName: (0, Ut.s)(ts, ss),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return Cs
      }
      stats(ss) {
        const Cs = [{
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
        return ss.reachBonus > 0 && Cs.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${ss.reachBonus.toFixed(1)}`,
          better: !0
        }), ss.damageReduction > 0 && Cs.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*ss.damageReduction)}%`,
          better: !0
        }), Cs
      }
      selectedParts() {
        const {
          Blade: ss,
          Guard: Cs,
          Handle: ts
        } = this.selected;
        return null === ss || null === Cs || null === ts ? null : {
          blade: ss,
          guard: Cs,
          handle: ts
        }
      }
      keepSelectionOwned(ss) {
        for (const ts of Ut.o) {
          var Cs;
          const ks = this.selected[ts];
          if (null !== ks && (null !== (Cs = this.owned[(0, Ut.s)(ks, ts)]) && void 0 !== Cs ? Cs : 0) > 0) continue;
          if (!ss) {
            this.selected[ts] = null;
            continue
          }
          const os = [...Ut.h].reverse().find((ss => {
            var Cs;
            return (null !== (Cs = this.owned[(0, Ut.s)(ss, ts)]) && void 0 !== Cs ? Cs : 0) > 0
          }));
          this.selected[ts] = null !== os && void 0 !== os ? os : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const kk = "skyblockSmugglerView",
      Ek = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class Pk extends hs {
      constructor(ss, Cs, ts, os, Es) {
        super(ss, ts, os), this.translate = Cs, this.requestBuy = Es, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = ss => ss, this.onBought = null, this.buy = ss => {
          const Cs = this.deals[ss];
          void 0 !== Cs && !this.awaitingReply && this.open && !this.soldOut.has(ss) && this.canAfford(Cs) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), ks.d), this.emit(), this.requestBuy(this.day, ss))
        }, this.snapshot = this.buildSnapshot()
      }
      sD(ss) {
        if (this.received = !0, this.day = ss.smugglerDay, this.deals = ss.smugglerDeals, this.rivets = ss.smugglerRivetsOwned, this.crests = ss.smugglerCrestsOwned, this.soldOut = new Set(ss.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + ss.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ss.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = ss.smugglerBoughtSlot, null !== ss.smugglerBoughtSlot) {
          var Cs, ts;
          const ks = this.deals[ss.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === ks ? "" : this.dealName(ks),
              amount: String(null !== (Cs = null === ks || void 0 === ks ? void 0 : ks.smugglerDealAmount) && void 0 !== Cs ? Cs : 0)
            }
          }, this.boughtCount++, null === (ts = this.onBought) || void 0 === ts || ts.call(this)
        } else null !== ss.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: ss.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(ss, Cs, ts) {
        this.translate = ss, void 0 !== ts && (this.itemName = ts), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(ss) {
        if (null !== ss.smugglerDealUniqueName) return ss.smugglerDealUniqueName;
        const Cs = Ek[ss.smugglerDealItem];
        return void 0 === Cs ? this.itemName(ss.smugglerDealItem) : this.translate(Cs)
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
          deals: this.deals.map(((ss, Cs) => ({
            slot: Cs,
            itemName: ss.smugglerDealItem,
            displayName: this.dealName(ss),
            enchantmentTier: ss.smugglerDealEnchantmentTier,
            amount: ss.smugglerDealAmount,
            rivets: ss.smugglerDealRivets,
            crests: ss.smugglerDealCrests,
            soldOut: this.soldOut.has(Cs),
            justBought: this.boughtSlot === Cs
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
    const Ok = "skyblockPassageView",
      zk = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function hk(ss, Cs) {
      return ss(zk[Cs])
    }

    function pk(ss, Cs, ts, ks) {
      const os = Math.ceil((ts - ks) / 864e5),
        Es = hk(ss, Cs);
      return os > 1 ? ss("skyblockGame:passageNextDays", {
        phase: Es,
        days: String(os)
      }) : ss("skyblockGame:passageNextSoon", {
        phase: Es
      })
    }
    class xk extends hs {
      constructor(ss, Cs, ts, ks) {
        let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(ss, ts, ks), this.translate = Cs, this.now = os, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = ss => ss, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      sD(ss) {
        this.message = ss, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(ss, Cs, ts) {
        this.translate = ss, void 0 !== ts && (this.itemName = ts), this.emit()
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
          phaseName: hk(this.translate, ss.passagePhase),
          visitors: ss.passageVisitors.map((ss => this.describe(ss))),
          resting: this.describe(ss.passageResting),
          nextPhase: ss.passageNextPhase,
          next: pk(this.translate, ss.passageNextPhase, ss.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const Dk = "skyblockKeepersChairView";
    class qk extends hs {
      constructor(ss, Cs, ts, os, Es) {
        let Ps = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(ss, ts, os), this.translate = Cs, this.requestAim = Es, this.now = Ps, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = ss => ss, this.aim = ss => {
          !this.awaitingReply && this.open && this.atChair && ss !== this.favoured && (null === ss || this.islands.some((Cs => Cs.keepersChairIslandId === ss && Cs.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), ks.d), this.emit(), this.requestAim(ss))
        }, this.snapshot = this.buildSnapshot()
      }
      sD(ss) {
        var Cs, ts;
        this.received = !0;
        const ks = this.favoured,
          os = this.atChair;
        var Es;
        return this.islands = ss.keepersChairIslands, this.favoured = ss.keepersChairFavoured, this.passage = null !== (Cs = ss.keepersChairPassage) && void 0 !== Cs ? Cs : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (ts = ss.keepersChairAtChair) || void 0 === ts || ts, "place" === ss.keepersChairMessageKind ? (!os && this.atChair && "refused" === (null === (Es = this.status) || void 0 === Es ? void 0 : Es.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ss.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== ss.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: ss.keepersChairRefusalKey,
          island: null
        } : this.favoured !== ks && (this.status = null === this.favoured ? {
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
      setTranslator(ss, Cs, ts) {
        this.translate = ss, void 0 !== ts && (this.itemName = ts), this.emit()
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
        const Cs = this.islands.find((Cs => Cs.keepersChairIslandId === ss));
        return void 0 === Cs ? ss : this.translate(Cs.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const ss = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          Cs = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((ss => {
            const Cs = ss.keepersChairFeaturedFish;
            return {
              id: ss.keepersChairIslandId,
              name: this.translate(ss.keepersChairIslandNameKey),
              relit: ss.keepersChairIslandRelit,
              featuredFish: null === Cs ? null : {
                itemName: Cs,
                displayName: this.itemName(Cs)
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
          almanac: null === Cs ? null : {
            phase: Cs.keepersChairPassagePhase,
            phaseName: hk(this.translate, Cs.keepersChairPassagePhase),
            nextPhase: Cs.keepersChairPassageNextPhase,
            next: pk(this.translate, Cs.keepersChairPassageNextPhase, Cs.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const fk = "skyblockReachLogView",
      Hk = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      Tk = "Caught Fish",
      Mk = [1, 2, 4];

    function wk(ss, Cs) {
      return ss.map((ss => ({
        ...ss,
        reachLogPageFish: ss.reachLogPageFish.map((ss => ({
          ...ss,
          reachLogFishFresh: Cs(ss)
        })))
      })))
    }
    class Xk extends hs {
      constructor(ss, Cs, ts, os, Es) {
        super(ss, ts, os), this.translate = Cs, this.requestOpen = Es, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = ss => ss, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), ks.d), this.emit(), this.requestOpen()))
        }, this.selectPage = ss => {
          this.pages.some((Cs => Cs.reachLogIslandId === ss)) && (this.selected = ss, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      sD(ss) {
        if (this.received = !0, "status" === ss.reachLogMessageKind) return !0 === ss.reachLogNews && this.markNews(), this.serverFresh = ss.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const Cs = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== ss.reachLogMessageKind)
          if (this.pageViews = null, this.pages = wk(ss.reachLogPages, (ss => ss.reachLogFishFresh || this.heldFresh.has(ss.reachLogFishItem))), this.letGoShown = ss.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, Cs) this.showPages();
          else {
            for (const ss of this.pages)
              for (const Cs of ss.reachLogPageFish) Cs.reachLogFishFresh && this.heldFresh.add(Cs.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(ss, Cs, ts) {
        this.translate = ss, this.pageViews = null, void 0 !== ts && (this.itemName = ts), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = wk(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var ss, Cs, ts, ks;
        const os = this.pages.find((ss => ss.reachLogPageFish.some((ss => ss.reachLogFishFresh))));
        if (void 0 !== os) return os.reachLogIslandId;
        if (null !== this.selected && this.pages.some((ss => ss.reachLogIslandId === this.selected))) return this.selected;
        return null !== (ss = null !== (Cs = null === (ts = this.pages.filter((ss => ss.reachLogIslandAwake)).at(-1)) || void 0 === ts ? void 0 : ts.reachLogIslandId) && void 0 !== Cs ? Cs : null === (ks = this.pages[0]) || void 0 === ks ? void 0 : ks.reachLogIslandId) && void 0 !== ss ? ss : null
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
          var Cs;
          return {
            id: ss.reachLogIslandId,
            name: this.translate(ss.reachLogIslandNameKey),
            awake: ss.reachLogIslandAwake,
            gold: ss.reachLogPageGold,
            caught: ss.reachLogPageFish.filter((ss => ss.reachLogFishCaught && !ss.reachLogFishVisitor)).length,
            total: ss.reachLogPageFish.filter((ss => !ss.reachLogFishVisitor)).length,
            fish: ss.reachLogPageFish.map((ss => {
              const Cs = ss.reachLogFishBestKg;
              return {
                itemName: ss.reachLogFishItem,
                name: ss.reachLogFishCaught ? this.itemName(ss.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: ss.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / ss.reachLogFishChance))
                }),
                best: ss.reachLogFishCaught ? null === Cs ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: Cs.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: ss.reachLogFishMarks,
                ribbons: Mk.map((Cs => 0 !== (ss.reachLogFishRibbons & Cs))),
                glimmer: 0 !== (8 & ss.reachLogFishRibbons),
                halo: 0 !== (32 & ss.reachLogFishRibbons),
                fresh: ss.reachLogFishFresh,
                visitor: ss.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (Cs = ss.reachLogPageReturner) && void 0 !== Cs ? Cs : null)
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
    const Ak = "skyblockLampLightView";
    class Sk {
      constructor(ss, Cs, ts) {
        this.vx = ss, this.translate = Cs, this.requestCommand = ts, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.Nf = !1, this.getSnapshot = () => this.snapshot, this.setRelease = ss => {
          ss ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = ss => {
          this.send("buy", ss)
        }, this.socket = ss => {
          this.send("socket", null !== ss && void 0 !== ss ? ss : Ks)
        }, this.wearTint = ss => {
          this.send("tint", null !== ss && void 0 !== ss ? ss : Ks)
        }, this.setSituation = ss => {
          this.situation = ss, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      sD(ss) {
        if (this.message = ss, null !== ss.lampLightShop && (this.shop = ss.lampLightShop), "open" === ss.lampLightKind && (this.refusalKey = null), "reply" === ss.lampLightKind) {
          var Cs, ts;
          const Es = ss.lampLightReplyTag,
            Ps = null !== Es && Es === (null === (Cs = this.pendingOff) || void 0 === Cs ? void 0 : Cs.tag);
          var ks, os;
          if (Ps ? this.settleOff() : null !== Es && Es === (null === (ts = this.pending) || void 0 === ts ? void 0 : ts.tag) && this.settleReply(), this.refusalKey = ss.lampLightRefusalKey, null !== ss.lampLightBought && !Ps) this.sparkle = {
            id: ss.lampLightBought,
            count: (null !== (ks = null === (os = this.sparkle) || void 0 === os ? void 0 : os.count) && void 0 !== ks ? ks : 0) + 1
          }
        }
        ss.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === ss.lampLightKind && (this.lastGained = ss.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(ss) {
        ss !== this.atChair && (this.atChair = ss, ss && (this.refusalKey = null), this.emit())
      }
      setTranslator(ss, Cs) {
        this.translate = ss, this.locale = null !== Cs && void 0 !== Cs ? Cs : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.Nf = !0
      }
      send(ss, Cs) {
        var ts;
        null === this.pending && "ready" === (null === (ts = this.message) || void 0 === ts ? void 0 : ts.lampLightStatus) && this.atChair && (this.pending = this.request(ss, Cs, (() => {
          this.pending = null
        })), this.emit())
      }
      request(ss, Cs, ts) {
        const os = ++this.lastTag,
          Es = setTimeout((() => {
            ts(), this.emit()
          }), ks.d);
        return this.requestCommand({
          lampLightVerb: ss,
          lampLightChoice: Cs,
          lampLightCommandTag: os
        }), {
          tag: os,
          timeout: Es
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.Nf || (this.snapshot = this.buildSnapshot(), this.vx(this.snapshot))
      }
      formatLight(ss) {
        return Math.floor(ss).toLocaleString(this.locale)
      }
      formatPercent(ss) {
        const Cs = 100 * ss;
        return Cs >= 10 ? Math.round(Cs).toLocaleString(this.locale) : Cs.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(ss, Cs) {
        if ("bite" === ss) return this.translate("skyblockGame:lampLightBite", {
          seconds: (Cs.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === ss) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(Cs.lampLightRareChance)
        });
        if ("notice" === ss) return null === Cs.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(Cs.lampLightNoticeChance)
        });
        const ts = "meter" === ss ? Cs.lampLightMeterCatches : Cs.lampLightBloomCatches;
        return null === ts ? null : this.translate("meter" === ss ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(ts))
        })
      }
      oddsLines(ss, Cs) {
        const ts = (ss, Cs) => {
            var ts;
            return null !== (ts = {
              bite: Cs.lampLightBiteMs,
              rare: Cs.lampLightRareChance,
              meter: Cs.lampLightMeterCatches,
              bloom: Cs.lampLightBloomCatches,
              notice: Cs.lampLightNoticeChance
            } [ss]) && void 0 !== ts ? ts : 0
          },
          ks = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          os = [];
        for (const Es of ["bite", "rare", "meter", "bloom", "notice"]) {
          const Ps = this.formatOdds(Es, ss),
            Os = this.formatOdds(Es, Cs);
          if (null === Ps || null === Os || "bite" !== Es && "rare" !== Es && Ps === Os) continue;
          const zs = ts(Es, Cs) - ts(Es, ss),
            hs = ks[Es] ? zs < 0 : zs > 0;
          os.push({
            label: Es,
            before: Ps,
            after: Os,
            tone: Ps === Os ? "same" : hs ? "better" : "worse"
          })
        }
        return os
      }
      charmView(ss, Cs, ts) {
        const ks = ss.lampLightCharmId.charAt(0).toUpperCase() + ss.lampLightCharmId.slice(1),
          os = "bloom" === this.situation;
        return {
          id: ss.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${ks}`),
          effect: this.translate(`skyblockGame:lampLightCharm${ks}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(ss.lampLightCharmCost)
          }),
          owned: ss.lampLightCharmOwned,
          affordable: ts >= ss.lampLightCharmCost,
          socketed: Cs.lampLightSocketed === ss.lampLightCharmId,
          lines: this.oddsLines(os ? Cs.lampLightBareBloom : Cs.lampLightBareOpen, os ? ss.lampLightCharmBloom : ss.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var ss, Cs, ts, ks;
        const os = this.message,
          Es = "ready" === (null === os || void 0 === os ? void 0 : os.lampLightStatus) ? this.shop : null,
          Ps = null !== (ss = null === os || void 0 === os ? void 0 : os.lampLightBalance) && void 0 !== ss ? ss : 0,
          Os = this.atChair,
          zs = "loading" === (null === os || void 0 === os ? void 0 : os.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === os || void 0 === os ? void 0 : os.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          hs = "ready" !== (null === os || void 0 === os ? void 0 : os.lampLightStatus) || Os ? null !== (Cs = this.refusalKey) && void 0 !== Cs ? Cs : zs : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== os && "locked" !== os.lampLightStatus,
          status: null !== (ts = null === os || void 0 === os ? void 0 : os.lampLightStatus) && void 0 !== ts ? ts : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(Ps)
          }),
          releasing: null !== (ks = null === os || void 0 === os ? void 0 : os.lampLightReleasing) && void 0 !== ks && ks,
          gained: null === os || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === os || void 0 === os ? void 0 : os.lampLightStatus) && Os && null === this.pending,
          situation: this.situation,
          shop: null === Es ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: Es.lampLightOddsRod,
              island: this.translate(Es.lampLightIslandNameKey)
            }),
            heldRod: null !== Es.lampLightHeldRod,
            charms: Es.lampLightCharms.map((ss => this.charmView(ss, Es, Ps))),
            tints: Es.lampLightTints.map((ss => {
              const Cs = ss.lampLightTintId,
                [ts, ks, os] = ss.lampLightTintColour;
              return {
                id: Cs,
                name: this.translate(`skyblockGame:lampLightTint${Cs.charAt(0).toUpperCase()}${Cs.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(ss.lampLightTintCost)
                }),
                owned: ss.lampLightTintOwned,
                affordable: Ps >= ss.lampLightTintCost,
                wearing: Es.lampLightTint === Cs,
                colour: `rgb(${ts}, ${ks}, ${os})`
              }
            })),
            wearingIslandColours: null === Es.lampLightTint
          },
          notice: null === hs ? null : this.translate(hs),
          sparkle: this.sparkle
        }
      }
    }
    const uk = "skyblockMagmawardView";
    class nk {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.vx = ss, this.now = Cs, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = is.map((() => 0)), this.wornAt = is.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      sD(ss) {
        var Cs, ts;
        const ks = is.map(((Cs, ts) => !0 === ss.magmawardPiecesWorn[ts]));
        if (!ks.includes(!0)) return this.snapshot = null, void this.vx(null);
        const os = this.now(),
          Es = this.snapshot;
        null === Es && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const Ps = ss.magmawardFuelCarried,
          Os = !ks.includes(!1);
        let zs = null !== (Cs = null === Es || void 0 === Es ? void 0 : Es.pulse) && void 0 !== Cs ? Cs : null,
          hs = null !== (ts = null === Es || void 0 === Es ? void 0 : Es.flare) && void 0 !== ts ? ts : null;
        ss.magmawardFuelBurned ? (zs = "burn", hs = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = os, this.flareAt = os) : null !== Es && Ps > Es.fuel && (zs = "gain", this.pulseToken++, this.pulseAt = os), Os && null !== Es && !Es.fullSet && (hs = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = os, this.setLitAt = os);
        const ps = is.map(((ss, Cs) => (ks[Cs] && null !== Es && !Es.pieces[Cs].worn && (this.wornTokens[Cs]++, this.wornAt[Cs] = os), {
          itemName: ss,
          worn: ks[Cs],
          wornToken: this.wornTokens[Cs],
          justWorn: ks[Cs] && this.isPlaying(this.wornAt[Cs], os)
        })));
        this.snapshot = {
          pieces: ps,
          wornCount: ks.filter(Boolean).length,
          fullSet: Os,
          fuel: Ps,
          fuelState: Ps <= 0 ? "empty" : Ps <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, os) ? zs : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, os) ? hs : null,
          flareToken: this.flareToken,
          setLit: Os && this.isPlaying(this.setLitAt, os),
          setLitToken: this.setLitToken
        }, this.vx(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.vx(null)
      }
      isPlaying(ss, Cs) {
        return Cs - ss < 1200
      }
    }
    const vk = "skyblockGlowtideView";
    class lk {
      constructor(ss) {
        this.vx = ss, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = ss => {
          this.arrow = ss, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      sD(ss) {
        this.bloom = ss.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.vx(null))
      }
      afterRender(ss, Cs) {
        const ts = this.bloom;
        if (null === ts || null === ss) return;
        const ks = ts.glowtideBloomX - ss[0],
          os = ts.glowtideBloomZ - ss[2],
          Es = Math.hypot(ks, os),
          Ps = this.snapshot,
          Os = null !== Ps && void 0 !== Ps && Ps.inRange ? 1 : 0,
          zs = Es <= 12.5 + Os && ss[1] - ts.glowtideBloomY <= 10 + Os;
        !zs || null !== Ps && void 0 !== Ps && Ps.inRange || this.inRangeToken++;
        const hs = {
          colour: ts.glowtideBloomColour,
          inRange: zs,
          distance: Math.round(Es),
          inRangeToken: this.inRangeToken
        };
        (null === Ps || hs.colour !== Ps.colour || hs.inRange !== Ps.inRange || !zs && hs.distance !== Ps.distance) && (this.snapshot = hs, this.vx(hs));
        const ps = Ds.d.computeShortestRotation(Cs, (0, Ds._b)([ks, 0, os]));
        null === this.arrow || Math.abs(ps - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${ps}rad)`, this.arrowTurn = ps)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.vx(null)
      }
    }
    const Vk = "skyblockGlowMeterView";
    class Gk {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.vx = ss, this.now = Cs, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      sD(ss) {
        const Cs = this.now(),
          {
            glowMeterFill: ts,
            glowMeterCapacity: ks
          } = ss,
          os = ts >= ks,
          Es = this.snapshot;
        null !== Es && (os && !Es.full && (this.fullToken++, this.fullAt = Cs), Es.full && !os ? (this.burstToken++, this.burstAt = Cs) : ts > Es.fill && (this.gainToken++, this.gainAt = Cs)), this.snapshot = {
          fill: ts,
          capacity: ks,
          ratio: Math.min(1, Math.max(0, ts / ks)),
          full: os,
          rares: ss.glowMeterRares,
          ready: os && this.isPlaying(this.fullAt, Cs),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, Cs),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, Cs),
          gainToken: this.gainToken
        }, this.vx(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.vx(null)
      }
      isPlaying(ss, Cs) {
        return Cs - ss < 2e3
      }
    }
    const ak = "skyblockHushWaitView";
    class Fk {
      constructor(ss) {
        this.vx = ss, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      sD(ss) {
        let {
          hushWaitMs: Cs,
          hushWaitTotalMs: ts,
          hushWaitLines: ks
        } = ss;
        if (this.clearTimers(), this.token++, 0 === ks.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (Cs <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: ks[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const os = Math.max(null !== ts && void 0 !== ts ? ts : Cs, Cs),
          Es = os - Cs,
          Ps = ss => os * ss / ks.length,
          Os = ss => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: os,
              elapsedMs: Es,
              line: ks[ss],
              lineIndex: ss
            })
          };
        let zs = 0;
        for (; zs + 1 < ks.length && Ps(zs + 1) <= Es;) zs++;
        Os(zs);
        for (let hs = zs + 1; hs < ks.length; hs++) this.later(Ps(hs) - Es, (() => {
          Os(hs)
        }));
        this.later(Cs, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(ss) {
        this.snapshot = ss, this.vx(ss)
      }
      later(ss, Cs) {
        this.timers.push(setTimeout(Cs, ss))
      }
      clearTimers() {
        for (const ss of this.timers) clearTimeout(ss);
        this.timers = []
      }
    }
    const Bk = "skyblockTideChartsView",
      bk = 36e5,
      ck = 864e5;

    function Kk(ss, Cs, ts) {
      const [ks, os, Es, Ps] = ss.tideChartArea, Os = Math.floor(Cs), zs = Math.floor(ts);
      return Os >= ks && Os <= Es && zs >= os && zs <= Ps
    }

    function Rk(ss, Cs, ts) {
      const [ks, os, Es, Ps] = ss.tideChartWater;
      return function(ss, Cs, ts, ks, os, Es) {
        const Ps = 4 - rs(Math.floor(os) - (ss - ts), ts);
        return 5 * rs(Math.floor(Es) - (Cs - ks), ks) + Ps
      }(ks, os, Es, Ps, Cs, ts)
    }

    function Lk(ss, Cs, ts) {
      const ks = ss.tideCharts;
      for (let os = 0; os < ks.length; os++)
        if (Kk(ks[os], Cs, ts)) return ks[os];
      return null
    }

    function gk(ss, Cs, ts) {
      const ks = Math.max(0, Cs - ts);
      return ks > ck ? ss("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(ks / ck))
      }) : ks > bk ? ss("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(ks / bk))
      }) : ss("skyblockGame:tideChartsTurnSoon")
    }
    class Uk extends hs {
      constructor(ss, Cs, ts, ks) {
        let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(ss, ts, ks), this.translate = Cs, this.now = os, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.Uq = ss => {
          this.picked = ss, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      sD(ss) {
        const Cs = this.message;
        if (null !== Cs)
          for (const ks of ss.tideCharts) {
            var ts;
            const ss = Cs.tideCharts.find((ss => ss.tideChartIsland === ks.tideChartIsland)),
              os = ks.tideChartLit & ~(null !== (ts = null === ss || void 0 === ss ? void 0 : ss.tideChartLit) && void 0 !== ts ? ts : 0);
            void 0 !== ss && 0 !== os && (this.pulse = {
              island: ks.tideChartIsland,
              cells: os,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = ss, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(ss, Cs) {
        var ts;
        const ks = null === this.message || Number.isNaN(ss) ? null : Lk(this.message, ss, Cs),
          os = null !== (ts = null === ks || void 0 === ks ? void 0 : ks.tideChartIsland) && void 0 !== ts ? ts : null,
          Es = null === ks ? -1 : function(ss, Cs, ts) {
            const [ks, os, Es, Ps] = ss.tideChartWater;
            return function(ss, Cs, ts, ks, os, Es, Ps) {
              return ((os - ss) / (ts + Ps)) ** 2 + ((Es - Cs) / (ks + Ps)) ** 2 <= 1
            }(ks, os, Es, Ps, Cs, ts, 2) ? Rk(ss, Cs, ts) : -1
          }(ks, ss, Cs);
        return (os !== this.hereIsland || Es !== this.hereCell) && (this.hereIsland = os, this.hereCell = Es, null !== os && (this.lastIsland = os), !0)
      }
      afterRender(ss) {
        if (null === this.message) return;
        this.lastX = null === ss ? Number.NaN : ss[0], this.lastZ = null === ss ? Number.NaN : ss[2];
        const Cs = this.locate(this.lastX, this.lastZ),
          ts = this.expirePulses();
        (Cs || ts || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const ss = this.now();
        return !(!this.open || ss - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = ss, gk(this.translate, this.message.tideChartTurnsInMs, ss - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(ss, Cs) {
        const ts = null === this.message ? null : Lk(this.message, ss, Cs);
        if (null === ts) return;
        const ks = Rk(ts, ss, Cs);
        0 === (ts.tideChartPreBlank & 1 << ks) && (this.cast = {
          island: ts.tideChartIsland,
          cell: ks,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const ss = this.now();
        let Cs = !1;
        return 0 !== this.pulse.cells && ss - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, Cs = !0), null !== this.cast && ss - this.cast.atMs >= 1500 && (this.cast = null, Cs = !0), Cs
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
      findChart(ss, Cs) {
        var ts;
        return null !== (ts = ss.tideCharts.find((ss => ss.tideChartIsland === Cs))) && void 0 !== ts ? ts : null
      }
      describe(ss) {
        var Cs, ts, ks;
        const os = ss.tideChartIsland,
          Es = [];
        for (let qs = 0; qs < 25; qs++) {
          const Cs = 1 << qs;
          0 !== (ss.tideChartLit & Cs) ? Es.push("lit") : 0 !== (ss.tideChartClear & Cs) ? Es.push("clear") : 0 !== (ss.tideChartPreBlank & Cs) ? Es.push("shore") : Es.push("water")
        }
        const Ps = function(ss) {
            let Cs = 0;
            for (let ts = ss >>> 0; 0 !== ts; ts &= ts - 1) Cs++;
            return Cs
          }(ss.tideChartLit),
          Os = ss.tideChartInkCount,
          zs = this.translate(ss.tideChartIslandNameKey),
          hs = this.translate("skyblockGame:tideChartsLit", {
            lit: String(Ps),
            ink: String(Os)
          }),
          ps = null === ss.tideChartPictureNameKey ? null : this.translate(ss.tideChartPictureNameKey),
          xs = this.hereIsland === os && -1 !== this.hereCell ? this.hereCell : null,
          Ds = [`${zs}: ${hs}.`];
        if (null !== ps && Ds.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: ps
          })), null !== xs) {
          const ss = Math.floor(xs / 5) + 1,
            Cs = xs % 5 + 1;
          Ds.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(ss),
            column: String(Cs)
          }))
        }
        return {
          island: os,
          islandName: zs,
          cells: Es,
          hereCell: xs,
          lit: Ps,
          ink: Os,
          litText: hs,
          pictureName: ps,
          gridLabel: Ds.join(" "),
          pulseCells: this.pulse.island === os ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (Cs = this.cast) || void 0 === Cs ? void 0 : Cs.island) === os ? this.cast.cell : null,
          castToken: null !== (ts = null === (ks = this.cast) || void 0 === ks ? void 0 : ks.token) && void 0 !== ts ? ts : 0
        }
      }
      buildSnapshot() {
        var ss, Cs, ts;
        const ks = this.message;
        if (null === ks || 0 === ks.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const os = this.findChart(ks, this.hereIsland),
          Es = null !== (ss = null !== (Cs = null !== (ts = this.findChart(ks, this.open ? this.picked : null)) && void 0 !== ts ? ts : os) && void 0 !== Cs ? Cs : this.findChart(ks, this.lastIsland)) && void 0 !== ss ? ss : ks.tideCharts[0],
          Ps = null === os ? null : this.describe(os);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: Ps,
          card: Es === os ? Ps : this.describe(Es),
          turnsText: gk(this.translate, ks.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(ks.tideChartBookCount)
          }),
          tabs: ks.tideCharts.map((ss => ({
            island: ss.tideChartIsland,
            name: this.translate(ss.tideChartIslandNameKey),
            selected: ss.tideChartIsland === Es.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const yk = "skyblockRegularsView",
      Wk = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      ik = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function rk(ss, Cs) {
      return "given" === ss ? Cs.given : "owed" === ss ? Cs.owed : Cs.goal
    }
    class Zk extends hs {
      constructor(ss, Cs, ts, ks) {
        super(ss, ts, ks), this.translate = Cs, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = ss => ss, this.openIsland = ss => {
          this.selected = ss, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = ss => {
          this.selected = ss, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      sD(ss) {
        this.message = ss, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const ss = this.openedFromReachLog;
        return this.openedFromReachLog = !1, ss
      }
      setTranslator(ss, Cs, ts) {
        this.translate = ss, void 0 !== ts && (this.itemName = ts), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(ss, Cs, ts) {
        return {
          text: this.translate(rk(ss, Cs), ts),
          given: "given" === ss
        }
      }
      describeRegular(ss, Cs) {
        const ts = this.translate,
          ks = null !== ss.regularKg,
          os = ss.regularMeetings,
          Es = ks ? 0 === os ? ts("skyblockGame:regularsNotMet") : 1 === os ? ts("skyblockGame:regularsMeetingsOne") : ts("skyblockGame:regularsMeetings", {
            count: os
          }) : "";
        return {
          id: ss.regularId,
          name: ts(ss.regularNameKey),
          line: ts(ss.regularLineKey),
          itemName: ss.regularFishItem,
          fishName: this.itemName(ss.regularFishItem),
          tagged: ks,
          size: null === ss.regularKg ? ts("skyblockGame:regularsNotTagged") : ts("skyblockGame:regularsSize", {
            kg: ss.regularKg.toFixed(1)
          }),
          meetings: Es,
          chance: ts("skyblockGame:regularsChance", {
            count: ss.regularOneInCasts
          }),
          resting: ss.regularRestingToday,
          gifts: [{
            text: ts("skyblockGame:regularsGiftFlare"),
            given: os >= 3
          }, this.describeGift(ss.regularTintGift, Wk, {
            tint: ts(ss.regularTintNameKey)
          })],
          history: [...ss.regularHistory].reverse().map((ss => {
            const ks = ss.regularMeetingKg.toFixed(1),
              os = Cs - ss.regularMeetingDay;
            return os <= 0 ? ts("skyblockGame:regularsToday", {
              kg: ks
            }) : ts("skyblockGame:regularsDaysAgo", {
              days: os,
              kg: ks
            })
          }))
        }
      }
      describeIsland(ss, Cs) {
        return {
          id: ss.regularsIslandId,
          name: this.translate(ss.regularsIslandNameKey),
          charm: this.describeGift(ss.regularsCharmGift, ik, {
            charm: this.translate(ss.regularsCharmNameKey)
          }),
          regulars: ss.regularsList.map((ss => this.describeRegular(ss, Cs)))
        }
      }
      buildSnapshot() {
        var ss, Cs, ts, ks;
        const os = this.message;
        if (null === os) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const Es = os.regularsIslands.map((ss => this.describeIsland(ss, os.regularsToday))),
          Ps = null !== (ss = null !== (Cs = null === (ts = Es.find((ss => ss.id === this.selected))) || void 0 === ts ? void 0 : ts.id) && void 0 !== Cs ? Cs : null === (ks = Es[0]) || void 0 === ks ? void 0 : ks.id) && void 0 !== ss ? ss : "";
        return {
          enabled: !0,
          open: this.open,
          selected: Ps,
          islands: Es
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const Qk = "skyblockHiddenWatersView";
    class Jk {
      constructor(ss) {
        this.vx = ss, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      sD(ss) {
        this.snapshot = function(ss) {
          const [Cs, ts] = ss.hiddenWatersMapSize, ks = (ss, ks) => ({
            left: 1 - ss / Cs,
            top: ks / ts
          }), os = new Map;
          for (const [Ps, Os] of ss.hiddenWatersGlimpses) {
            var Es;
            const ss = null !== (Es = os.get(Ps)) && void 0 !== Es ? Es : [];
            ss.push(Os), os.set(Ps, ss)
          }
          return {
            found: ss.hiddenWatersFound,
            total: ss.hiddenWatersTotal,
            aspect: ts / Cs,
            pins: ss.hiddenWatersPins.map((ss => {
              let [Cs, ts] = ss;
              return ks(Cs, ts)
            })),
            islands: ss.hiddenWatersIslands.map((ss => {
              let [os, Es, Ps, Os] = ss;
              const {
                left: zs,
                top: hs
              } = ks(Ps + 1, Es);
              return {
                left: zs,
                top: hs,
                width: (Ps + 1 - os) / Cs,
                height: (Os + 1 - Es) / ts
              }
            })),
            glimpses: os
          }
        }(ss), this.vx(this.snapshot)
      }
    }
    const Ik = "skyblockDialogueView";
    class Yk extends hs {
      constructor(ss, Cs, ts, ks, os) {
        super(ss, ts, ks), this.translate = Cs, this.requestDialogue = os, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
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
      sD(ss) {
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
        const Cs = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...Cs,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const ts = this.selection;
        if ("quest" === ts.kind) {
          const ss = this.scripts.find((ss => ss.dialogueQuestId === ts.questId));
          return {
            ...Cs,
            characters: [],
            questFocus: ts.questId,
            conversations: ss ? [this.conversation(ss)] : []
          }
        }
        const ks = [];
        for (let Es = this.scripts.length - 1; Es >= 0; Es--) {
          const ss = this.scripts[Es].dialogueLines;
          for (let Cs = ss.length - 1; Cs >= 0; Cs--) ks.includes(ss[Cs].dialogueSpeakerId) || ks.push(ss[Cs].dialogueSpeakerId)
        }
        const os = null !== ts.npcId && ks.includes(ts.npcId) ? ts.npcId : null !== (ss = ks[0]) && void 0 !== ss ? ss : null;
        return {
          ...Cs,
          characters: ks.map((ss => {
            var Cs, ts;
            return {
              id: ss,
              styling: null !== (Cs = null === (ts = this.speakers.get(ss)) || void 0 === ts ? void 0 : ts.dialogueSpeakerStyling) && void 0 !== Cs ? Cs : ss,
              selected: ss === os
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((ss => ss.dialogueLines.some((ss => ss.dialogueSpeakerId === os)))).map((ss => this.conversation(ss))).reverse()
        }
      }
      conversation(ss) {
        let Cs = null;
        return {
          questId: ss.dialogueQuestId,
          questName: this.translate(ss.dialogueQuestNameKey),
          completed: ss.dialogueQuestCompleted,
          lines: ss.dialogueLines.map(((ss, ts) => {
            var ks;
            const os = ss.dialogueSpeakerId === Cs || null === (ks = this.speakers.get(ss.dialogueSpeakerId)) || void 0 === ks ? void 0 : ks.dialogueSpeakerStyling;
            return Cs = ss.dialogueSpeakerId, {
              key: ts,
              display: {
                line: {
                  translationKey: ss.dialogueLineKey,
                  params: this.params(ss.dialogueLineParams)
                },
                speakerName: os,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(ss) {
        if (void 0 !== ss) return Object.fromEntries(Object.entries(ss).map((ss => {
          let [Cs, ts] = ss;
          return [Cs, "string" === typeof ts ? ts : this.translate(ts.translationKey)]
        })))
      }
    }
    var dk = ts(685),
      ek = ts(1478),
      Nk = ts(91);
    const mk = "skyblockAutographsView";

    function jk(ss) {
      const Cs = dk.k[ss];
      return {
        label: Cs.chatTag.map((ss => ss.str)).join(""),
        icon: Cs.icon,
        colour: Cs.mainRGB
      }
    }
    class so extends hs {
      constructor(ss) {
        let Cs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = Cs, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      sD(ss) {
        this.signatures = ss.autographSignatures, ss.autographOpen ? this.show() : this.emit()
      }
      setTranslator(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = Cs, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var ss;
        const Cs = null !== (ss = this.signatures) && void 0 !== ss ? ss : [],
          ts = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          ks = [...Cs].sort(((ss, Cs) => Number(null !== Cs.autographRank) - Number(null !== ss.autographRank) || Cs.autographSignedAtMs - ss.autographSignedAtMs)).map((ss => ({
            key: `${ss.autographSignedAtMs}|${ss.autographSignerName}`,
            name: (0, ek.d)(ss.autographSignerName, !Nk.featureFlags.canSeeRealPlayerNames),
            rank: null === ss.autographRank ? null : jk(ss.autographRank),
            signedOn: ts.format(ss.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: ks,
          total: ks.length,
          rankTotal: ks.filter((ss => null !== ss.rank)).length
        }
      }
    }
    const Co = "skyblockHudView",
      to = () => {},
      ko = {
        getItem: () => null,
        setItem: to,
        removeItem: to
      };
    class oo {
      constructor(ss) {
        let {
          translate: Cs,
          translateWithIcons: ts,
          setMenuOpen: ks = to,
          dismissMenu: os = () => {
            ks(!1)
          },
          publishSkills: Es = to,
          publishQuests: Ps = to,
          publishQuestNotification: Os = to,
          publishDungeons: zs = to,
          publishCollections: hs = to,
          publishMap: ps = to,
          publishHud: Ds = to,
          publishPortalTransit: qs = to,
          publishDailyReward: fs = to,
          publishMailbox: Hs = to,
          publishQuestGraph: Ts = to,
          publishForge: Ms = to,
          publishSmuggler: ws = to,
          publishKeepersChair: Xs = to,
          publishReachLog: As = to,
          publishLampLight: Ss = to,
          publishMagmaward: ns = to,
          publishGlowtide: vs = to,
          publishGlowMeter: ls = to,
          publishHushWait: Vs = to,
          publishPassage: Gs = to,
          publishTideCharts: as = to,
          publishRegulars: Fs = to,
          publishHiddenWaters: Bs = to,
          publishDialogue: bs = to,
          publishAutographs: cs = to,
          isLoadingScreenUp: Ks = () => !1,
          onDailyRewardCoinLanded: Rs = to,
          onDailyRewardStarted: Ls = to,
          onDailyRewardFinished: gs = to,
          onDailyRewardItemLanded: Us = to,
          onMailboxStarted: ys = to,
          journeyStorage: Ws = ko,
          requestTracking: is = to,
          requestTravel: rs = to,
          requestDungeonEnter: Zs = to,
          requestQuestJump: Qs = to,
          requestQuestArrive: Is = to,
          requestForge: Ys = to,
          requestSmuggle: ds = to,
          requestKeepersChairAim: es = to,
          requestReachLogOpen: Ns = to,
          requestLampLight: ms = to,
          requestDialogue: sC = to
        } = ss;
        this.navigation = void 0, this.map = void 0, this.compass = new us, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = ss => ss, this.close = () => {
          for (const ss of this.panels) ss.close()
        }, this.setMenuOpen = ks, this.publishHud = Ds, this.portalTransit = new nt(qs, Ws), this.magmaward = new nk(ns), this.glowtide = new lk(vs), this.glowMeter = new Gk(ls), this.hushWait = new Fk(Vs), this.dailyReward = new Vt(fs, (() => Ks() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (ss => {
          this.quests.setNotificationsHeld(ss)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), Rs, Ls, gs, Us);
        const CC = ss => {
          this.panels.some((ss => ss.isOpen())) || (ss ? os() : this.setMenuOpen(!1))
        };
        this.skills = new QC(Es, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), Cs, void 0, void 0, CC), this.quests = new eC(Ps, is, Cs, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, CC, Os), this.dungeons = new jC(zs, Cs, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, CC, Zs), this.collections = new At(hs, Cs, (() => {
          this.beforePanelOpen(this.collections)
        }), CC), this.map = new xs(ps, rs, Cs, (() => {
          this.beforePanelOpen(this.map)
        }), CC), this.questGraph = new gt(Ts, Cs, (() => {
          this.beforePanelOpen(this.questGraph)
        }), CC, Qs, Is, Ws), this.forge = new tk(Ms, Cs, (() => {
          this.beforePanelOpen(this.forge)
        }), CC, Ys), this.smuggler = new Pk(ws, Cs, (() => {
          this.beforePanelOpen(this.smuggler)
        }), CC, ds), this.lampLight = new Sk(Ss, Cs, ms), this.keepersChair = new qk(Xs, Cs, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (ss => {
          this.lampLight.onChairClosed(), CC(ss)
        }), es), this.reachLog = new Xk(As, Cs, (() => {
          this.beforePanelOpen(this.reachLog)
        }), CC, Ns), this.passage = new xk(Gs, Cs, (() => {
          this.beforePanelOpen(this.passage)
        }), CC), this.tideCharts = new Uk(as, Cs, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), CC), this.regulars = new Zk(Fs, Cs, (() => {
          this.beforePanelOpen(this.regulars)
        }), (ss => {
          this.regulars.takeReturnToReachLog() && !ss && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), CC(ss)
        })), this.hiddenWaters = new Jk(Bs), this.dialogue = new Yk(bs, Cs, (() => {
          this.beforePanelOpen(this.dialogue)
        }), CC, sC), this.autographs = new so(cs, (() => {
          this.beforePanelOpen(this.autographs)
        }), CC), this.mailbox = new bt(Hs, (() => Ks() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), ys), this.quests.translateWithIcons = null !== ts && void 0 !== ts ? ts : null, this.skills.onLevelUp = ss => {
          this.quests.notify(ss)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new rC(this.map, this.quests, this.compass, Cs)
      }
      getHudSnapshot() {
        const ss = this.hudSnapshot,
          Cs = this.dailyReward.getHeldCoins();
        return null === ss || Cs <= 0 || !("hudPurseCoins" in ss) ? ss : {
          ...ss,
          hudPurseCoins: Math.max(0, ss.hudPurseCoins - Cs)
        }
      }
      receiveHud(ss) {
        this.hudSnapshot = ss, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(ss) {
        this.setMenuOpen(!0);
        const Cs = ss === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = ss;
        for (const ts of this.panels) ts === ss || Cs && ts === this.reachLog || ts.close();
        this.openingPanel = null
      }
      setTranslator(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Cs => this.resolveItemName(Cs, ss);
        this.quests.translateWithIcons = null !== ts && void 0 !== ts ? ts : null, this.navigation.setTranslator(ss, Cs), this.lampLight.setTranslator(ss, Cs), this.mailbox.setItemName(ks);
        for (const os of this.panels) os.setTranslator(ss, Cs, ks)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const ss of this.panels) ss.dispose()
      }
    }
    var Eo = ts(1325),
      Po = ts.n(Eo),
      Oo = ts(12),
      zo = ts(39694),
      ho = ts(5334),
      po = ts(2477),
      xo = ts(2295),
      Do = ts(36585),
      qo = ts(1428),
      fo = ts(1762),
      Ho = ts(1516);

    function To(ss) {
      let {
        controller: Cs,
        minimap: ts,
        children: ks
      } = ss;
      const os = (0, fo.g)(Co, Cs.getHudSnapshot()),
        [Es, Ps] = (0, vs.useState)(Cs.skills.getSnapshot().overallLevel);
      (0, fo.e)(ZC, (ss => {
        Ps(ss.overallLevel)
      }));
      const Os = (0, vs.useRef)(null);
      (0, fo.e)(lt, (ss => {
        ! function(ss, Cs) {
          if (null === ss || "function" !== typeof ss.animate) return;
          const ts = Cs ? 1.35 : 1.15;
          ss.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${ts})`
          }, {
            transform: "scale(1)"
          }], {
            duration: Cs ? 320 : 160,
            easing: "ease-out"
          }), ss.classList.toggle("Receiving", !Cs), Cs && (ss.classList.remove("Shine"), ss.offsetWidth, ss.classList.add("Shine"))
        }(Os.current, ss)
      }));
      const {
        t: zs
      } = (0, qo.F)(), {
        isTouchScreen: hs
      } = (0, Oo.j)(["isTouchScreen"]), [ps, xs] = (0, vs.useState)(null);
      return (0, ho.i)(ps, ".SkyblockRightHud"), null !== os || ts ? (0, Ho.jsx)(zo.d, {
        placement: "topRight",
        children: (0, Ho.jsxs)("div", {
          className: Po()("SkyblockRightHud", {
            TouchScreen: hs
          }),
          children: [ts, null !== os && (0, Ho.jsxs)("div", {
            ref: xs,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in os ? (0, Ho.jsx)("div", {
              className: "SkyblockHudHelp",
              children: os.hudHelpText
            }) : (0, Ho.jsxs)(Ho.Fragment, {
              children: [(0, Ho.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, Ho.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, Ho.jsx)("strong", {
                    style: {
                      color: Ds.I.cyanUiText
                    },
                    children: zs(os.hudZoneNameKey)
                  }), null !== Es && (0, Ho.jsx)("span", {
                    style: {
                      color: Ds.I.goldUiText
                    },
                    children: zs("skyblockGame:level", {
                      level: (0, Do.i)(Es)
                    })
                  })]
                }), (0, Ho.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: Os,
                  children: [(0, Ho.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, Ho.jsx)(po.c, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, Do.i)(os.hudPurseCoins)]
                })]
              }), os.hudClockText.length > 0 && (0, Ho.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, Ho.jsx)(xo.c, {
                  text: os.hudClockText
                })
              })]
            }), ks, "hudZoneNameKey" in os && (0, Ho.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var Mo = ts(41718);

    function wo(ss) {
      let {
        controller: Cs
      } = ss;
      const {
        t: ts
      } = (0, qo.F)();
      return (0, Ho.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: Cs.display.mountPlayer,
        title: ts("skyblockGame:mapYouAreHere"),
        children: (0, Ho.jsx)(Mo.c, {
          icon: "player"
        })
      })
    }
    const Xo = ts(41726),
      Ao = Object.fromEntries(Xo.keys().map((ss => [ss.replace(/^\.\/(.*)\.png$/, "$1"), Xo(ss)])));

    function So(ss, Cs) {
      var ts;
      return null !== (ts = Ao[ss]) && void 0 !== ts ? ts : Ao[Cs]
    }

    function uo(ss) {
      let {
        imageKey: Cs,
        fallbackImageKey: ts,
        geometryKey: ks,
        alt: os,
        className: Es
      } = ss;
      const [Ps, Os] = (0, vs.useState)((() => function(ss, Cs) {
        return [{
          id: 0,
          imageKey: ss,
          geometryKey: Cs,
          phase: "shown"
        }]
      }(Cs, ks))), zs = function(ss, Cs, ts) {
        const ks = ss[ss.length - 1];
        if (ks.imageKey === Cs && ks.geometryKey === ts) return ss;
        const os = {
          id: ks.id + 1,
          imageKey: Cs,
          geometryKey: ts,
          phase: "entering"
        };
        return ks.geometryKey === ts ? [{
          ...ks,
          phase: "leaving"
        }, os] : [os]
      }(Ps, Cs, ks);
      return zs !== Ps && Os(zs), (0, Ho.jsx)(Ho.Fragment, {
        children: zs.map((ss => (0, Ho.jsx)("img", {
          className: Po()("SkyblockMapTerrainImage", Es, {
            Entering: "entering" === ss.phase,
            Leaving: "leaving" === ss.phase
          }),
          src: So(ss.imageKey, ts),
          alt: "leaving" === ss.phase ? "" : os,
          onAnimationEnd: () => {
            Os((Cs => function(ss, Cs) {
              return ss.flatMap((ss => ss.id !== Cs ? [ss] : "leaving" === ss.phase ? [] : [{
                ...ss,
                phase: "shown"
              }]))
            }(Cs, ss.id)))
          }
        }, ss.id)))
      })
    }
    var no = ts(5972),
      vo = ts(1766);

    function Vo(ss) {
      if ("Tab" !== ss.key) return;
      const Cs = Array.from(ss.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        ts = Cs.indexOf(document.activeElement);
      var ks;
      if (ss.shiftKey && ts <= 0) ss.preventDefault(), null === (ks = Cs.at(-1)) || void 0 === ks || ks.focus();
      else if (!ss.shiftKey && (-1 === ts || ts === Cs.length - 1)) {
        var os;
        ss.preventDefault(), null === (os = Cs[0]) || void 0 === os || os.focus()
      }
    }

    function Go() {
      const ss = (0, vs.useRef)(null);
      return (0, vs.useCallback)((Cs => {
        var ts;
        Cs ? (ss.current = document.activeElement, Cs.focus()) : null === (ts = ss.current) || void 0 === ts || ts.focus()
      }), [])
    }

    function ao(ss) {
      let {
        percent: Cs,
        label: ts,
        levelUpToken: ks,
        colour: os
      } = ss;
      return (0, Ho.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": ts,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Cs,
        "aria-valuetext": ts,
        children: [(0, Ho.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${Cs/100})`
          }
        }), null !== ks && void 0 !== ks && (0, Ho.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": os
          }
        }, ks)]
      })
    }

    function Fo(ss) {
      let {
        mount: Cs
      } = ss;
      return (0, Ho.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: Cs,
        hidden: !0,
        children: (0, Ho.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, Ho.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, Ho.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function Bo(ss, Cs, ts, ks) {
      (0, vs.useLayoutEffect)((() => {
        const os = ss.current;
        if (!ts || null === Cs || void 0 === Cs || !Cs.local || !os) return;
        const Es = Array.from(os.querySelectorAll(".SkyblockMapNode")),
          Ps = [...Cs.points, ...Cs.portals],
          Os = () => {
            const ss = os.clientWidth,
              ts = os.clientHeight,
              Os = Es.map(((os, Es) => {
                const Os = Ps[Es];
                return {
                  id: Os.id,
                  portal: Es >= Cs.points.length,
                  x: Os.position[0] * ss / 100,
                  y: Os.position[1] * ts / 100,
                  width: os.offsetWidth / ks,
                  height: os.offsetHeight / ks
                }
              })),
              zs = new Map(Ps.map(((ss, Cs) => [ss.id, Es[Cs]])));
            for (const Cs of function(ss, Cs, ts) {
                const ks = [],
                  os = [...ss].sort(((ss, Cs) => Number(Cs.portal) - Number(ss.portal) || ss.id.localeCompare(Cs.id)));
                for (const Es of os) {
                  const ss = ss => Math.max(Es.width / 2, Math.min(Cs - Es.width / 2, ss)),
                    os = ss => Math.max(Es.height / 2, Math.min(ts - Es.height / 2, ss)),
                    Ps = [ss(Es.x)],
                    Os = [os(Es.y)];
                  for (const Cs of ks) Ps.push(ss(Cs.x - (Cs.width + Es.width) / 2 - 4), ss(Cs.x + (Cs.width + Es.width) / 2 + 4)), Os.push(os(Cs.y - (Cs.height + Es.height) / 2 - 4), os(Cs.y + (Cs.height + Es.height) / 2 + 4));
                  let zs = {
                      ...Es,
                      x: Ps[0],
                      y: Os[0]
                    },
                    hs = 1 / 0,
                    ps = 1 / 0;
                  for (const Cs of new Set(Ps))
                    for (const ss of new Set(Os)) {
                      let ts = 0;
                      for (const Ps of ks) ts += Math.max(0, (Es.width + Ps.width) / 2 + 4 - Math.abs(Cs - Ps.x)) * Math.max(0, (Es.height + Ps.height) / 2 + 4 - Math.abs(ss - Ps.y));
                      const os = (Cs - Es.x) ** 2 + (ss - Es.y) ** 2;
                      (ts < hs || ts === hs && os < ps) && (zs = {
                        ...Es,
                        x: Cs,
                        y: ss
                      }, hs = ts, ps = os)
                    }
                  ks.push(zs)
                }
                return ks
              }(Os, ss, ts)) {
              const ss = zs.get(Cs.id);
              ss.style.left = `${Cs.x}px`, ss.style.top = `${Cs.y}px`
            }
          };
        Os();
        const zs = new ResizeObserver(Os);
        zs.observe(os);
        for (const ss of Es) zs.observe(ss);
        return () => {
          zs.disconnect()
        }
      }), [ss, Cs, ts, ks])
    }
    var bo = ts(41818),
      co = ts(41828);

    function Ko(ss) {
      var Cs, ts, ks, os;
      let {
        controller: Es,
        navigation: Ps
      } = ss;
      const Os = (0, fo.g)(ps, Es.getSnapshot()),
        {
          t: zs
        } = (0, qo.F)(),
        hs = Go(),
        xs = Os.presentation,
        Ds = (0, vs.useRef)(null),
        qs = (0, vs.useRef)(null),
        fs = Boolean(Os.open && (null === xs || void 0 === xs ? void 0 : xs.local) && xs.background),
        Hs = (0, bo.b)(Ds, fs, `${Os.open}|${Os.tab}|${null===xs||void 0===xs||null===(Cs=xs.background)||void 0===Cs?void 0:Cs.geometryKey}`, null !== (ts = null === xs || void 0 === xs || null === (ks = xs.background) || void 0 === ks ? void 0 : ks.ratio) && void 0 !== ts ? ts : 2);
      if (Bo(qs, xs, Os.open, Hs.view.zoom), !xs || !Os.open) return null;
      const Ts = xs.local ? xs.background : null,
        Ms = {
          "--map-ratio": String(null !== (os = null === Ts || void 0 === Ts ? void 0 : Ts.ratio) && void 0 !== os ? os : 2),
          backgroundColor: null === Ts || void 0 === Ts ? void 0 : Ts.colour
        },
        ws = {
          "--map-zoom": String(Hs.view.zoom),
          transform: `translate(${100*Hs.view.x}%, ${100*Hs.view.y}%) scale(${Hs.view.zoom})`
        };
      return (0, Ho.jsx)(no.c, {
        show: Os.open,
        close: Es.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Ho.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: hs,
          onKeyDown: Vo,
          children: [(0, Ho.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Ho.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, Ho.jsx)("h2", {
                id: "skyblockMapTitle",
                children: zs("skyblockGame:map")
              }), xs.minimap && (0, Ho.jsx)("p", {
                children: xs.minimap.caption
              })]
            }), (0, Ho.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((ss => (0, Ho.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": ss === Os.tab ? "true" : void 0,
                className: Po()({
                  Selected: ss === Os.tab
                }),
                "aria-pressed": ss === Os.tab,
                onClick: () => {
                  Es.selectTab(ss)
                },
                children: zs("local" === ss ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, ss)))
            }), (0, Ho.jsx)(vo.e, {
              padIgnore: !0,
              onClick: Es.dismiss
            })]
          }), (0, Ho.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, Ho.jsxs)("div", {
              ref: Ds,
              className: Po()("SkyblockMapCanvas", {
                Local: xs.local,
                Overview: !xs.local,
                Zoomed: Hs.view.zoom > 1
              }),
              style: Ms,
              children: [(0, Ho.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: fs ? ws : void 0,
                children: (0, Ho.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: qs,
                  children: [Ts && (0, Ho.jsx)(uo, {
                    className: "SkyblockMapTerrain",
                    imageKey: Ts.imageKey,
                    fallbackImageKey: Ts.fallbackImageKey,
                    geometryKey: Ts.geometryKey,
                    alt: Ts.label
                  }), xs.local && (0, Ho.jsx)(Fo, {
                    mount: Ps.display.mountMapSearchArea
                  }), !xs.local && (0, Ho.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: xs.connections.map((ss => (0, Ho.jsx)("line", {
                      className: Po()({
                        Explored: ss.explored
                      }),
                      x1: ss.start[0],
                      y1: ss.start[1],
                      x2: ss.end[0],
                      y2: ss.end[1]
                    }, ss.id)))
                  }), xs.points.map((ss => {
                    const Cs = !xs.local && ss.thumbnail ? Ao[ss.thumbnail] : void 0;
                    return (0, Ho.jsxs)("div", {
                      className: Po()("SkyblockMapNode", {
                        Current: ss.current
                      }),
                      style: {
                        left: `${ss.position[0]}%`,
                        top: `${ss.position[1]}%`
                      },
                      children: [(0, Ho.jsxs)(vo.c, {
                        className: Po()("SkyblockMapPin", {
                          Unknown: !ss.visited,
                          Current: ss.current
                        }),
                        disabled: Os.pending,
                        onClick: () => {
                          Es.travel(ss.travelKind, ss.travelId)
                        },
                        children: [Cs && (0, Ho.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: Cs,
                          alt: ""
                        }), !Cs && (0, Ho.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, Ho.jsx)(Mo.c, {
                            icon: ss.icon
                          })
                        }), (0, Ho.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: ss.name
                        })]
                      }), ss.current && (0, Ho.jsx)("span", {
                        className: Po()("SkyblockMapHereBadge", {
                          Above: ss.position[1] > 50
                        }),
                        children: zs("skyblockGame:mapYouAreHere")
                      })]
                    }, ss.id)
                  })), xs.portals.map((ss => (0, Ho.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${ss.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${ss.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, Ho.jsxs)(vo.c, {
                      className: "SkyblockMapPin",
                      disabled: Os.pending,
                      onClick: () => {
                        Es.travel(ss.travelKind, ss.travelId)
                      },
                      children: [(0, Ho.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: ss.colour
                        },
                        "aria-hidden": "true",
                        children: (0, Ho.jsx)(Mo.c, {
                          icon: ss.icon
                        })
                      }), (0, Ho.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: ss.name
                      })]
                    })
                  }, ss.id))), xs.local && (0, Ho.jsx)(wo, {
                    controller: Ps
                  })]
                })
              }), fs && (0, Ho.jsx)(co.d, {
                zoom: Hs,
                zoomInLabel: zs("skyblockGame:mapZoomIn"),
                zoomOutLabel: zs("skyblockGame:mapZoomOut")
              }), (0, Ho.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: Os.feedback
              })]
            })
          }), (0, Ho.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [xs.progress && (0, Ho.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, Ho.jsx)("span", {
                children: xs.progress
              }), (0, Ho.jsx)(ao, {
                percent: xs.percent,
                label: xs.progress
              })]
            }), xs.noLandmarks && (0, Ho.jsx)("span", {
              children: zs("skyblockGame:mapNoLandmarks")
            }), xs.canTravel && (0, Ho.jsx)("span", {
              className: "SkyblockMapHint",
              children: zs("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function Ro(ss) {
      let {
        view: Cs,
        controller: ts,
        navigation: ks
      } = ss;
      const {
        t: os
      } = (0, qo.F)(), {
        isTouchScreen: Es
      } = (0, Oo.j)(["isTouchScreen"]);
      return (0, Ho.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": os("skyblockGame:mapLocal"),
        children: [Es && (0, Ho.jsx)(vo.c, {
          className: "SkyblockMinimapOpen",
          onClick: ts.showLocal,
          children: os("skyblockGame:map")
        }), (0, Ho.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: Cs.colour
          },
          children: [(0, Ho.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: ks.display.mountTerrain,
            style: {
              width: Cs.width,
              height: Cs.height
            },
            children: [(0, Ho.jsx)(uo, {
              imageKey: Cs.imageKey,
              fallbackImageKey: Cs.fallbackImageKey,
              geometryKey: Cs.geometryKey,
              alt: Cs.label
            }), (0, Ho.jsx)(Fo, {
              mount: ks.display.mountMinimapSearchArea
            }), Cs.markers.map((ss => (0, Ho.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${ss.position[0]}%`,
                top: `${ss.position[1]}%`,
                color: ss.colour
              },
              title: ss.name,
              children: (0, Ho.jsx)(Mo.c, {
                icon: ss.icon
              })
            }, ss.id)))]
          }), (0, Ho.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: os("skyblockGame:mapYouAreHere"),
            children: (0, Ho.jsx)(Mo.c, {
              icon: "player"
            })
          })]
        }), (0, Ho.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: Cs.caption
        })]
      })
    }

    function Lo(ss) {
      let {
        controller: Cs
      } = ss;
      return (0, Ho.jsxs)("div", {
        className: "SkyblockCompass",
        ref: Cs.display.mountCompass,
        children: [(0, Ho.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, Ho.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, Ho.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function go(ss) {
      let {
        controller: Cs,
        surface: ts
      } = ss;
      const {
        t: ks
      } = (0, qo.F)(), os = (0, fo.g)(ZC, Cs.getSnapshot()), Es = Go();
      return os.enabled ? (0, Ho.jsxs)(Ho.Fragment, {
        children: ["hud" === ts && (0, Ho.jsx)(zo.d, {
          placement: "statBars",
          children: os.hud && (0, Ho.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": os.hud.colour
            },
            children: [(0, Ho.jsx)(ao, {
              percent: os.hud.skill.percent,
              label: os.hud.skill.xp,
              levelUpToken: os.hud.levelUpToken,
              colour: os.hud.colour
            }), (0, Ho.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, Ho.jsxs)("span", {
                children: [os.hud.skill.label, " \xb7 ", os.hud.skill.level]
              }), (0, Ho.jsx)("span", {
                children: os.hud.gain
              })]
            })]
          })
        }), "hud" === ts && (0, Ho.jsx)(zo.d, {
          children: os.hud && (0, Ho.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, Ho.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, Ho.jsx)("strong", {
                children: os.hud.skill.label
              }), (0, Ho.jsx)("span", {
                children: os.hud.gain
              })]
            }), (0, Ho.jsx)(ao, {
              percent: os.hud.skill.percent,
              label: os.hud.skill.xp,
              levelUpToken: os.hud.levelUpToken,
              colour: os.hud.colour
            }), (0, Ho.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, Ho.jsx)("span", {
                children: os.hud.skill.level
              }), (0, Ho.jsx)("span", {
                children: os.hud.skill.xp
              })]
            })]
          })
        }), "menu" === ts && (0, Ho.jsx)(no.c, {
          show: os.open,
          close: Cs.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, Ho.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: Es,
            onKeyDown: Vo,
            children: [(0, Ho.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, Ho.jsxs)("div", {
                children: [(0, Ho.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: ks("skyblockGame:skills")
                }), (0, Ho.jsx)("p", {
                  children: ks("skyblockGame:skillsIntro")
                })]
              }), (0, Ho.jsx)(vo.e, {
                padIgnore: !0,
                onClick: Cs.dismiss
              })]
            }), (0, Ho.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, Ho.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: os.skills.map((ss => (0, Ho.jsxs)(vo.c, {
                  className: Po()("SkyblockSkillCard", {
                    Selected: ss.selected
                  }),
                  ariaPressed: ss.selected,
                  onClick: () => {
                    Cs.select(ss.id)
                  },
                  children: [(0, Ho.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, Ho.jsx)(po.c, {
                      itemName: ss.icon,
                      amount: 0
                    })
                  }), (0, Ho.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, Ho.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, Ho.jsx)("strong", {
                        children: ss.label
                      }), (0, Ho.jsx)("span", {
                        children: ss.level
                      })]
                    }), (0, Ho.jsx)(ao, {
                      percent: ss.percent,
                      label: `${ss.label}: ${ss.xp}`
                    }), (0, Ho.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: ss.xp
                    })]
                  })]
                }, ss.id)))
              }), os.detail && (0, Ho.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, Ho.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, Ho.jsx)(po.c, {
                    itemName: os.detail.icon,
                    amount: 0
                  })
                }), (0, Ho.jsx)("h3", {
                  children: os.detail.label
                }), (0, Ho.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: os.detail.level
                }), (0, Ho.jsx)("p", {
                  children: os.detail.description
                }), (0, Ho.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, Ho.jsx)("strong", {
                    children: ks("skyblockGame:currentBenefit")
                  }), (0, Ho.jsx)("span", {
                    children: os.detail.benefit
                  })]
                }), (0, Ho.jsx)(ao, {
                  percent: os.detail.percent,
                  label: os.detail.xp
                }), (0, Ho.jsx)("p", {
                  children: os.detail.xp
                }), (0, Ho.jsx)("h4", {
                  children: ks("skyblockGame:earnXp")
                }), (0, Ho.jsx)("ul", {
                  children: os.detail.sources.map((ss => (0, Ho.jsx)("li", {
                    children: ss
                  }, ss)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Uo = ts(1649),
      yo = ts(6712),
      Wo = ts(392);

    function io(ss) {
      let {
        item: Cs
      } = ss;
      return (0, Ho.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, Ho.jsx)(po.c, {
          itemName: Cs,
          amount: 0
        })
      })
    }

    function ro(ss) {
      let {
        name: Cs,
        percent: ts,
        progress: ks
      } = ss;
      return (0, Ho.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, Ho.jsx)(ao, {
          percent: ts,
          label: `${(0,Wo.wb)(Cs)}: ${ks}`
        }), (0, Ho.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: ks
        })]
      })
    }

    function Zo(ss) {
      let {
        subquests: Cs,
        showDescriptions: ts = !1
      } = ss;
      return (0, Ho.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: Cs.map((ss => {
          const Cs = ts && "completed" === ss.status,
            ks = (0, Ho.jsxs)("li", {
              className: Po()("SkyblockQuestStep", ss.status, {
                JustFinished: ss.justFinished,
                JustUnlocked: ss.justUnlocked
              }),
              tabIndex: Cs ? 0 : void 0,
              children: [null !== ss.iconItem && (0, Ho.jsx)(io, {
                item: ss.iconItem
              }), null === ss.iconItem && (0, Ho.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === ss.status ? "\u2713" : "skipped" === ss.status ? "\u2212" : "\u25cb"
              }), (0, Ho.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, Ho.jsx)("strong", {
                  children: (0, Ho.jsx)(yo.b, {
                    text: ss.name
                  })
                }), ts && !Cs && (0, Ho.jsx)("span", {
                  children: (0, Ho.jsx)(yo.b, {
                    text: ss.description
                  })
                }), null !== ss.barPercent && (0, Ho.jsx)(ro, {
                  name: ss.name,
                  percent: ss.barPercent,
                  progress: ss.progress
                }), null === ss.barPercent && !Cs && (0, Ho.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: ss.statusLabel
                })]
              })]
            }, ss.id);
          return Cs ? (0, Ho.jsx)(Uo.g, {
            delayShow: 200,
            tooltipInner: (0, Ho.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, Ho.jsx)("span", {
                children: (0, Ho.jsx)(yo.b, {
                  text: ss.description
                })
              }), (0, Ho.jsx)("strong", {
                children: ss.statusLabel
              })]
            }),
            children: ks
          }, ss.id) : ks
        }))
      })
    }

    function Qo(ss) {
      let {
        quest: Cs,
        select: ts
      } = ss;
      const {
        t: ks
      } = (0, qo.F)(), os = Cs.focusStep;
      return (0, Ho.jsxs)(vo.c, {
        className: Po()("SkyblockQuestCard", {
          Selected: Cs.selected,
          Tracked: Cs.tracked
        }),
        onClick: () => {
          ts(Cs.id)
        },
        children: [(0, Ho.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, Ho.jsx)("strong", {
            children: (0, Ho.jsx)(yo.b, {
              text: Cs.name
            })
          }), Cs.tracked && (0, Ho.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: ks("skyblockGame:currentQuest")
          })]
        }), os && (0, Ho.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== os.iconItem && (0, Ho.jsx)(io, {
            item: os.iconItem
          }), (0, Ho.jsx)(ro, {
            name: os.name,
            percent: os.barPercent,
            progress: os.progress
          })]
        }), (0, Ho.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: Cs.progress
        })]
      })
    }

    function Jo(ss) {
      let {
        controller: Cs,
        surface: ts
      } = ss;
      const ks = (0, fo.g)(YC, Cs.getSnapshot()),
        {
          t: os
        } = (0, qo.F)(),
        Es = Go();
      return ks.enabled ? (0, Ho.jsxs)(Ho.Fragment, {
        children: ["hud" === ts && (0, Ho.jsx)(Ho.Fragment, {
          children: ks.tracked && (0, Ho.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: IC,
            children: (0, Ho.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [ks.trackedStepPulse > 0 && (0, Ho.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, ks.trackedStepPulse), (0, Ho.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: os("skyblockGame:currentQuest")
              }), (0, Ho.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, Ho.jsx)("strong", {
                  children: (0, Ho.jsx)(yo.b, {
                    text: ks.tracked.name
                  })
                }), null !== ks.tracked.clock && (0, Ho.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: ks.tracked.clock
                })]
              }), (0, Ho.jsx)(Zo, {
                subquests: ks.tracked.subquests
              })]
            })
          })
        }), "menu" === ts && (0, Ho.jsx)(no.c, {
          show: ks.open,
          close: Cs.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, Ho.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: Es,
            onKeyDown: Vo,
            children: [(0, Ho.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, Ho.jsx)("div", {
                children: (0, Ho.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: os("skyblockGame:quests")
                })
              }), (0, Ho.jsx)(vo.e, {
                padIgnore: !0,
                onClick: Cs.dismiss
              })]
            }), (0, Ho.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, Ho.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, Ho.jsx)("h3", {
                  children: os("skyblockGame:current")
                }), 0 === ks.active.length && (0, Ho.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: os("skyblockGame:noActiveQuests")
                }), ks.active.map((ss => (0, Ho.jsx)(Qo, {
                  quest: ss,
                  select: Cs.select
                }, ss.id))), (0, Ho.jsx)("h3", {
                  children: (0, Ho.jsxs)("button", {
                    type: "button",
                    className: Po()("SkyblockQuestSectionToggle", {
                      Expanded: ks.completedExpanded
                    }),
                    "aria-expanded": ks.completedExpanded,
                    onClick: Cs.toggleCompleted,
                    children: [(0, Ho.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), os("skyblockGame:completed"), (0, Ho.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: ks.completed.length
                    })]
                  })
                }), ks.completedExpanded && 0 === ks.completed.length && (0, Ho.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: os("skyblockGame:noCompletedQuests")
                }), ks.completedExpanded && ks.completed.map((ss => (0, Ho.jsx)(Qo, {
                  quest: ss,
                  select: Cs.select
                }, ss.id)))]
              }), ks.detail && (0, Ho.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [ks.detail.completed && (0, Ho.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: os("skyblockGame:completedQuest")
                }), (0, Ho.jsx)("h3", {
                  children: (0, Ho.jsx)(yo.b, {
                    text: ks.detail.name
                  })
                }), (0, Ho.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, Ho.jsx)(yo.b, {
                    text: ks.detail.description
                  })
                }), (0, Ho.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [ks.detail.progress, null !== ks.detail.clock && (0, Ho.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: ks.detail.clock
                  })]
                }), (0, Ho.jsx)(Zo, {
                  subquests: ks.detail.subquests,
                  showDescriptions: !0
                }), ks.detail.tracked && (0, Ho.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: ks.detail.trackLabel
                }), !ks.detail.completed && !ks.detail.tracked && (0, Ho.jsx)(vo.h, {
                  onClick: Cs.trackSelected,
                  disabled: !ks.detail.canTrack,
                  children: ks.detail.trackLabel
                }), ks.detail.canViewDialogue && (0, Ho.jsx)(vo.c, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: Cs.viewDialogue,
                  children: os("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Io = ts(1679),
      Yo = ts(4191);

    function eo(ss, Cs, ts, ks, os) {
      const Es = ss => "linear" === os ? ss : {
          qs: os,
          point: ss
        },
        Ps = {};
      for (const [Os, zs] of ks)
        for (const [Cs, ts] of Object.entries(ss(Os, zs, Es))) Ps[Cs] ??= {
          timeline: []
        }, Ps[Cs].timeline.push(ts);
      return {
        zs: Cs,
        loop: ts,
        ps: Ps
      }
    }
    const No = .547,
      mo = .022,
      jo = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      sE = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function CE(ss, Cs, ts) {
      const {
        drop: ks = 0,
        shift: os = 0,
        torso: Es = 0,
        nod: Ps = 0,
        tilt: Os = 0,
        legs: zs = [0, 0],
        arms: hs = 0,
        spread: ps = 0
      } = Cs, xs = No * Math.cos(Es) - mo * Math.sin(Es), Ds = No * Math.sin(Es) + mo * Math.cos(Es), qs = ts([0, -ks, os]);
      return {
        LowerBody: {
          timeFraction: ss,
          position: qs,
          rotation: ts([0, 0, 0])
        },
        UpperBody: {
          timeFraction: ss,
          position: qs,
          rotation: ts([Es, 0, Os])
        },
        HeadMesh: {
          timeFraction: ss,
          position: ts([0, xs - No - ks, Ds - mo + os]),
          rotation: ts([Es + Ps, 0, Os])
        },
        LegLeftMesh: {
          timeFraction: ss,
          rotation: ts([zs[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: ss,
          rotation: ts([zs[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: ss,
          rotation: ts([hs, 0, ps])
        },
        ArmRightMesh: {
          timeFraction: ss,
          rotation: ts([hs, 0, -ps])
        }
      }
    }

    function tE(ss, Cs, ts) {
      return eo(CE, ss, Cs, ts, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function kE(ss) {
      return "number" === typeof ss ? [ss, ss] : ss
    }

    function oE(ss, Cs, ts) {
      const {
        rise: ks = 0,
        shift: os = 0,
        torso: Es = 0,
        twist: Ps = 0,
        tilt: Os = 0,
        nod: zs = 0,
        cock: hs = 0,
        arms: ps = 0,
        spread: xs = 0
      } = Cs, [Ds, qs] = kE(ps), [fs, Hs] = kE(xs);
      return {
        TorsoNode: {
          timeFraction: ss,
          position: ts([0, ks, os]),
          rotation: ts([Es, Ps, Os])
        },
        HeadMesh: {
          timeFraction: ss,
          rotation: ts([zs, 0, hs])
        },
        ArmLeftMesh: {
          timeFraction: ss,
          rotation: ts([Ds, 0, fs])
        },
        ArmRightMesh: {
          timeFraction: ss,
          rotation: ts([qs, 0, -Hs])
        }
      }
    }
    const EE = [1.0625, -1, 0];

    function PE(ss) {
      return "number" === typeof ss ? [ss, ss] : ss
    }

    function OE(ss, Cs, ts) {
      const {
        drop: ks = 0,
        shift: os = 0,
        torso: Es = 0,
        tilt: Ps = 0,
        nod: Os = 0,
        cock: zs = 0,
        legs: hs = [0, 0],
        arms: ps = 0,
        spread: xs = 0
      } = Cs, [Ds, qs] = PE(ps), [fs, Hs] = PE(xs), Ts = -Es, Ms = -Ps, [ws, Xs, As] = function(ss, Cs) {
        const [ts, ks, os] = [-EE[0], EE[1], -EE[2]], Es = ts * Math.cos(Cs) - ks * Math.sin(Cs), Ps = ts * Math.sin(Cs) + ks * Math.cos(Cs);
        return [Es - ts, -(Ps * Math.cos(ss) - os * Math.sin(ss) - ks), Ps * Math.sin(ss) + os * Math.cos(ss) - os]
      }(Ts, Ms), Ss = ts([0, -ks, os]);
      return {
        TorsoNode: {
          timeFraction: ss,
          position: ts([ws, Xs - ks, As + os]),
          rotation: ts([Ts, 0, Ms])
        },
        HeadMesh: {
          timeFraction: ss,
          rotation: ts([-Os, 0, -zs])
        },
        ArmLeftMesh: {
          timeFraction: ss,
          rotation: ts([-Ds, 0, -fs])
        },
        ArmRightMesh: {
          timeFraction: ss,
          rotation: ts([-qs, 0, Hs])
        },
        LegLeftMesh: {
          timeFraction: ss,
          position: Ss,
          rotation: ts([-hs[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: ss,
          position: Ss,
          rotation: ts([-hs[1], 0, 0])
        }
      }
    }
    var zE = ts(40230),
      hE = ts(41576),
      pE = ts(41834);

    function xE(ss, Cs, ts) {
      var ks, os;
      const Es = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return ss + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - ss) * ts
        },
        [Ps, Os] = null !== (ks = ss.legs) && void 0 !== ks ? ks : [0, 0],
        [zs, hs] = null !== (os = Cs.legs) && void 0 !== os ? os : [0, 0];
      return {
        drop: Es(ss.drop, Cs.drop),
        shift: Es(ss.shift, Cs.shift),
        torso: Es(ss.torso, Cs.torso),
        nod: Es(ss.nod, Cs.nod),
        tilt: Es(ss.tilt, Cs.tilt),
        legs: [Es(Ps, zs), Es(Os, hs)],
        arms: Es(ss.arms, Cs.arms),
        spread: Es(ss.spread, Cs.spread)
      }
    }
    const DE = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      qE = tE(4400, !0, [
        [0, DE],
        [.16, {
          ...DE,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, DE],
        [.44, {
          ...DE,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, xE(DE, jo, .7)],
        [.66, xE(DE, jo, .78)],
        [.74, xE(DE, sE, .65)],
        [.86, {
          ...DE,
          drop: .14
        }],
        [1, DE]
      ], "catmull-rom-spline"),
      fE = {
        ...DE,
        drop: .14,
        torso: .3,
        spread: .4
      },
      HE = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      TE = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      ME = {
        caveGolem: qE,
        magmaGolem: tE(3600, !0, [
          [0, fE],
          [.12, {
            ...fE,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...fE,
            tilt: -.08
          }],
          [.4, {
            ...fE,
            tilt: .06,
            drop: .11
          }],
          [.52, xE(fE, jo, .9)],
          [.62, xE(fE, sE, .8)],
          [.7, xE(fE, sE, .45)],
          [.78, xE(fE, sE, .85)],
          [.9, {
            ...fE,
            drop: .17
          }],
          [1, fE]
        ], "catmull-rom-spline"),
        frostWraith: function(ss, Cs, ts) {
          return eo(oE, ss, Cs, ts, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, HE],
          [.14, {
            ...HE,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...HE,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...HE,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...HE,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...HE,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...HE,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...HE,
            rise: .16,
            tilt: -.04
          }],
          [1, HE]
        ], "catmull-rom-spline"),
        tikiTerror: function(ss, Cs, ts) {
          return eo(OE, ss, Cs, ts, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, TE],
          [.16, {
            ...TE,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, TE],
          [.44, {
            ...TE,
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
            ...TE,
            drop: .1
          }],
          [1, TE]
        ], "catmull-rom-spline")
      },
      wE = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      XE = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      AE = Object.fromEntries(Object.entries(ME).map((ss => {
        let [Cs, ts] = ss;
        return [Cs, (0, pE.e)((0, zE.h)(ts), Cs)]
      })));

    function SE(ss) {
      const Cs = function(ss) {
        var Cs;
        const ts = (0, hE.f)(ss).poseRig;
        return null !== (Cs = XE[ss]) && void 0 !== Cs ? Cs : void 0 === ts ? null : wE[ts]
      }(ss);
      return null === Cs ? null : AE[Cs]
    }

    function uE(ss) {
      return {
        "--difficulty-colour": ss
      }
    }
    const nE = (0, vs.lazy)((() => (0, Yo.d)(ts.e(248).then((() => ts(56443))), (ss => ss.MobPreview))));

    function vE(ss) {
      var Cs, ts, ks;
      let {
        picker: os,
        controller: Es
      } = ss;
      const {
        t: Ps
      } = (0, qo.F)(), Os = Go(), {
        page: zs
      } = os;
      return (0, Ho.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: Os,
        onKeyDown: ss => {
          "ArrowLeft" === ss.key ? (ss.preventDefault(), ss.stopPropagation(), Es.previous()) : "ArrowRight" === ss.key ? (ss.preventDefault(), ss.stopPropagation(), Es.next()) : Vo(ss)
        },
        style: uE(zs.colour),
        children: [(0, Ho.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, Ho.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: os.dungeonName
          }), (0, Ho.jsx)(vo.e, {
            padIgnore: !0,
            onClick: Es.dismiss
          })]
        }), (0, Ho.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, Ho.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, Ho.jsx)(vo.c, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !os.canPrevious,
              onClick: Es.previous,
              children: (0, Ho.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, Ho.jsx)(Io.c, {
                  name: "angle-up"
                })
              })
            }), (0, Ho.jsxs)("div", {
              className: Po()("SkyblockBossPickerBoss", {
                Locked: !zs.unlocked
              }),
              children: [null !== zs.bossMobType && (0, Ho.jsx)(vs.Suspense, {
                fallback: (0, Ho.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, Ho.jsx)(nE, {
                  className: "SkyblockBossPickerModel",
                  mobType: zs.bossMobType,
                  variation: zs.bossMobVariation,
                  animation: null !== (Cs = SE(zs.bossMobType)) && void 0 !== Cs ? Cs : void 0
                })
              }), null === zs.bossMobType && (0, Ho.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, Ho.jsx)(vo.c, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !os.canNext,
              onClick: Es.next,
              children: (0, Ho.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, Ho.jsx)(Io.c, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, Ho.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, Ho.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [zs.beaten && (0, Ho.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), zs.label]
            }), (0, Ho.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (ts = zs.bossName) && void 0 !== ts ? ts : "???"
            }), (0, Ho.jsxs)("span", {
              className: Po()("SkyblockBossPickerRecord", {
                Locked: null !== zs.lockedHint
              }),
              children: [null !== zs.lockedHintHighlight && (0, Ho.jsxs)(Ho.Fragment, {
                children: [zs.lockedHintHighlight.before, (0, Ho.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: uE(zs.lockedHintHighlight.colour),
                  children: [null !== zs.lockedHintHighlight.icon && (0, Ho.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, Ho.jsx)(po.c, {
                      itemName: zs.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), zs.lockedHintHighlight.name]
                }), zs.lockedHintHighlight.after]
              }), null === zs.lockedHintHighlight && (null !== (ks = zs.lockedHint) && void 0 !== ks ? ks : zs.summary)]
            })]
          }), (0, Ho.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: os.pages.map((ss => (0, Ho.jsx)("span", {
              className: Po()("SkyblockBossPickerDot", {
                Current: ss.current,
                Locked: !ss.unlocked
              }),
              style: uE(ss.colour)
            }, ss.difficulty)))
          }), (0, Ho.jsx)(vo.o, {
            className: "SkyblockBossPickerFight",
            disabled: !zs.unlocked,
            onClick: Es.enter,
            children: Ps("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function lE(ss) {
      let {
        dungeon: Cs,
        select: ts
      } = ss;
      return (0, Ho.jsxs)(vo.c, {
        className: Po()("SkyblockDungeonCard", {
          Selected: Cs.selected
        }),
        onClick: () => {
          ts(Cs.id)
        },
        children: [(0, Ho.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, Ho.jsx)("strong", {
            children: Cs.name
          }), (0, Ho.jsx)("span", {
            children: Cs.beatenSummary
          })]
        }), (0, Ho.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: Cs.difficulties.map((ss => (0, Ho.jsxs)("span", {
            className: Po()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: ss.beaten
            }),
            style: uE(ss.colour),
            title: ss.summary,
            children: [ss.beaten && (0, Ho.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), ss.label]
          }, ss.difficulty)))
        })]
      })
    }

    function VE(ss) {
      let {
        controller: Cs
      } = ss;
      const ts = (0, fo.g)(mC, Cs.getSnapshot()),
        {
          t: ks
        } = (0, qo.F)(),
        os = Go();
      return ts.enabled ? (0, Ho.jsxs)(no.c, {
        show: ts.open,
        close: Cs.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [ts.picker && (0, Ho.jsx)(vE, {
          picker: ts.picker,
          controller: Cs
        }), !ts.picker && (0, Ho.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: os,
          onKeyDown: Vo,
          children: [(0, Ho.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Ho.jsxs)("div", {
              children: [(0, Ho.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: ks("skyblockGame:dungeons")
              }), (0, Ho.jsx)("p", {
                children: ks("skyblockGame:dungeonsIntro")
              })]
            }), (0, Ho.jsx)(vo.e, {
              padIgnore: !0,
              onClick: Cs.dismiss
            })]
          }), (0, Ho.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, Ho.jsx)("div", {
              className: "SkyblockDungeonList",
              children: ts.dungeons.map((ss => (0, Ho.jsx)(lE, {
                dungeon: ss,
                select: Cs.select
              }, ss.id)))
            }), ts.detail && (0, Ho.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, Ho.jsx)("h3", {
                children: ts.detail.name
              }), (0, Ho.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: ts.detail.difficulties.map((ss => (0, Ho.jsxs)("li", {
                  className: Po()("SkyblockDungeonRecord", {
                    Beaten: ss.beaten
                  }),
                  children: [(0, Ho.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: uE(ss.colour),
                    children: [ss.beaten && (0, Ho.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), ss.label]
                  }), (0, Ho.jsx)("span", {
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

    function GE(ss) {
      let {
        collection: Cs,
        select: ts
      } = ss;
      return (0, Ho.jsxs)(vo.c, {
        className: Po()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: Cs.selected,
          Locked: Cs.locked
        }),
        ariaPressed: Cs.selected,
        onClick: () => {
          ts(Cs.id)
        },
        children: [(0, Ho.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, Ho.jsx)(po.c, {
            itemName: Cs.icon,
            amount: 0
          })
        }), (0, Ho.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, Ho.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, Ho.jsx)("strong", {
              children: Cs.name
            }), (0, Ho.jsx)("span", {
              children: Cs.tier
            })]
          }), (0, Ho.jsx)(ao, {
            percent: Cs.percent,
            label: `${Cs.name}: ${Cs.progress}`
          }), (0, Ho.jsx)("span", {
            className: "SkyblockSkillXp",
            children: Cs.progress
          })]
        })]
      })
    }

    function aE(ss) {
      let {
        collection: Cs
      } = ss;
      const {
        t: ts
      } = (0, qo.F)();
      return (0, Ho.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, Ho.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, Ho.jsx)(po.c, {
            itemName: Cs.icon,
            amount: 0
          })
        }), (0, Ho.jsx)("h3", {
          children: Cs.name
        }), (0, Ho.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: Cs.tier
        }), (0, Ho.jsx)("p", {
          children: Cs.locked ? ts("skyblockGame:collectionLocked") : Cs.count
        }), null !== Cs.nextReward && (0, Ho.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, Ho.jsx)("strong", {
            children: ts("skyblockGame:collectionNextReward")
          }), (0, Ho.jsx)("span", {
            children: Cs.nextReward
          })]
        }), (0, Ho.jsx)(ao, {
          percent: Cs.percent,
          label: Cs.progress
        }), (0, Ho.jsx)("p", {
          children: Cs.progress
        })]
      })
    }

    function FE(ss) {
      let {
        controller: Cs
      } = ss;
      const ts = (0, fo.g)(Xt, Cs.getSnapshot()),
        {
          t: ks
        } = (0, qo.F)(),
        os = Go();
      return ts.enabled ? (0, Ho.jsx)(no.c, {
        show: ts.open,
        close: Cs.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Ho.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: os,
          onKeyDown: Vo,
          children: [(0, Ho.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Ho.jsxs)("div", {
              children: [(0, Ho.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: ks("skyblockGame:collections")
              }), (0, Ho.jsxs)("p", {
                children: [ks("skyblockGame:collectionsIntro"), " ", ts.tiersUnlocked]
              })]
            }), (0, Ho.jsx)(vo.e, {
              padIgnore: !0,
              onClick: Cs.dismiss
            })]
          }), (0, Ho.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: ts.categories.map((ss => (0, Ho.jsxs)(vo.c, {
              className: Po()("SkyblockCollectionCategory", {
                Selected: ss.selected
              }),
              ariaPressed: ss.selected,
              padTabSelected: ss.selected,
              onClick: () => {
                Cs.selectCategory(ss.id)
              },
              children: [(0, Ho.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, Ho.jsx)(po.c, {
                  itemName: ss.icon,
                  amount: 0
                })
              }), (0, Ho.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, Ho.jsx)("strong", {
                  children: ss.label
                }), (0, Ho.jsx)("span", {
                  children: ss.tiers
                })]
              })]
            }, ss.id)))
          }), (0, Ho.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, Ho.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: ts.collections.map((ss => (0, Ho.jsx)(GE, {
                collection: ss,
                select: Cs.select
              }, ss.id)))
            }), ts.detail && (0, Ho.jsx)(aE, {
              collection: ts.detail
            })]
          })]
        })
      }) : null
    }
    const BE = ["completed", "active", "available", "locked"],
      bE = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function cE(ss) {
      let {
        controller: Cs
      } = ss;
      const ts = (0, fo.g)(ct, Cs.getSnapshot()),
        {
          t: ks
        } = (0, qo.F)(),
        os = Go();
      return ts.enabled ? (0, Ho.jsx)(no.c, {
        show: ts.open,
        close: Cs.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Ho.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: os,
          onKeyDown: Vo,
          children: [(0, Ho.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Ho.jsxs)("div", {
              children: [(0, Ho.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: ks("skyblockDevQuests:title")
              }), (0, Ho.jsx)("p", {
                children: ks("skyblockDevQuests:intro")
              })]
            }), (0, Ho.jsx)(vo.e, {
              onClick: Cs.dismiss
            })]
          }), (0, Ho.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [BE.map((ss => (0, Ho.jsx)("span", {
              className: Po()("SkyblockQuestGraphLegendState", ss),
              children: ks(`skyblockDevQuests:state_${ss}`)
            }, ss))), bE.map((ss => (0, Ho.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, Ho.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, Ho.jsx)("line", {
                  className: Po()("SkyblockQuestGraphEdge", ss),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), ks(`skyblockDevQuests:edge_${ss}`)]
            }, ss)))]
          }), (0, Ho.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, Ho.jsxs)("div", {
              className: Po()("SkyblockQuestGraphCanvas", {
                Planning: ts.planning
              }),
              style: {
                width: ts.width,
                height: ts.height
              },
              children: [(0, Ho.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: ts.width,
                height: ts.height,
                "aria-hidden": "true",
                children: [(0, Ho.jsx)("defs", {
                  children: (0, Ho.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, Ho.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), ts.edges.map((ss => (0, Ho.jsx)("path", {
                  className: Po()("SkyblockQuestGraphEdge", ss.kind, {
                    InPlan: ss.inPlan
                  }),
                  d: ss.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, ss.key)))]
              }), ts.nodes.map((ss => (0, Ho.jsxs)("button", {
                type: "button",
                className: Po()("SkyblockQuestGraphNode", ss.state, {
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
                  Cs.hover(ss.id)
                },
                onMouseLeave: () => {
                  Cs.hover(null)
                },
                onFocus: () => {
                  Cs.hover(ss.id)
                },
                onBlur: () => {
                  Cs.hover(null)
                },
                onClick: () => {
                  Cs.jump(ss.id)
                },
                children: [(0, Ho.jsx)("strong", {
                  children: ss.name
                }), (0, Ho.jsx)("span", {
                  children: ss.detail
                })]
              }, ss.id)))]
            })
          })]
        })
      }) : null
    }
    const KE = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      RE = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${It}ms`,
        "--forge-duration": "2150ms"
      },
      LE = Array.from({
        length: 18
      }, ((ss, Cs) => ({
        "--ember-left": `${(4+92*(.618034*Cs%1)).toFixed(1)}%`,
        "--ember-size": 3 + Cs % 3 * 2 + "px",
        "--ember-drift": 14 * (Cs % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*Cs%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*Cs%8).toFixed(2)}s`
      })));

    function gE(ss) {
      if (ss.style.removeProperty("--part-size"), null === ss.parentElement || "wrap" === getComputedStyle(ss.parentElement).flexWrap) return;
      const Cs = [...ss.children],
        ts = getComputedStyle(ss),
        ks = parseFloat(ts.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        os = (ss.clientHeight - parseFloat(ts.rowGap) * (Cs.length - 1)) / Cs.length,
        Es = Cs.map((ss => {
          const Cs = getComputedStyle(ss),
            ts = ss.querySelector("h3"),
            Es = ss.querySelector(".SkyblockForgeParts");
          if (null === ts || null === Es) return ks;
          const Ps = os - parseFloat(Cs.paddingTop) - parseFloat(Cs.paddingBottom) - ts.offsetHeight - parseFloat(getComputedStyle(ts).marginBottom),
            Os = parseFloat(getComputedStyle(Es).columnGap),
            zs = Es.children.length;
          let hs = 0;
          for (let ks = 1; ks <= zs; ks++) {
            const ss = Math.ceil(zs / ks);
            hs = Math.max(hs, Math.min((Es.clientWidth - Os * (ks - 1)) / ks, (Ps - Os * (ss - 1)) / ss))
          }
          return hs
        }));
      ss.style.setProperty("--part-size", `${Math.floor(Math.max(ks,Math.min(...Es)))}px`)
    }

    function UE(ss) {
      var Cs, ts, ks, os, Es;
      let {
        controller: Ps
      } = ss;
      const Os = (0, fo.g)(sk, Ps.getSnapshot()),
        {
          t: zs
        } = (0, qo.F)(),
        hs = Go(),
        ps = function() {
          const ss = (0, vs.useRef)(null),
            Cs = (0, vs.useRef)(null);
          return (0, vs.useLayoutEffect)((() => {
            null !== ss.current && gE(ss.current)
          })), (0, vs.useCallback)((ts => {
            var ks;
            null === (ks = Cs.current) || void 0 === ks || ks.disconnect(), Cs.current = null, ss.current = ts, null !== ts && (Cs.current = new ResizeObserver((() => {
              gE(ts)
            })), Cs.current.observe(ts))
          }), [])
        }(),
        xs = function(ss) {
          const Cs = (0, vs.useRef)(null);
          return (0, vs.useLayoutEffect)((() => {
            const ss = Cs.current;
            if (null !== ss) {
              ss.style.removeProperty("font-size");
              for (let Cs = 1.7; Cs > 1.1 && ss.scrollWidth > ss.clientWidth; Cs -= .1) ss.style.fontSize = Cs - .1 + "rem"
            }
          }), [ss]), (0, vs.useCallback)((ss => {
            Cs.current = ss
          }), [])
        }(null === (Cs = Os.preview) || void 0 === Cs ? void 0 : Cs.name),
        qs = (0, vs.useRef)(null),
        fs = (0, vs.useRef)({}),
        Hs = Os.forging,
        Ts = null !== (ts = null === Hs || void 0 === Hs ? void 0 : Hs.preview.tier) && void 0 !== ts ? ts : 0,
        Ms = null !== (ks = null === Hs || void 0 === Hs ? void 0 : Hs.preview.named) && void 0 !== ks && ks,
        ws = (0, vs.useMemo)((() => {
          return null === Hs ? null : {
            flames: (ss = Ts, Cs = Ms, Array.from({
              length: 26 + 6 * ss + (Cs ? 20 : 0)
            }, ((ss, Cs) => {
              const ts = Cs < 6,
                ks = Math.random() * Math.PI * 2,
                os = ts ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                Es = Math.cos(ks) * os,
                Ps = Math.sin(ks) * os - 2 - 3 * Math.random(),
                Os = Math.random(),
                [zs, hs, ps] = ts ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : Os < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : Os < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [Os < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": zs,
                "--x0": `${(.15*Es).toFixed(2)}rem`,
                "--y0": `${(.15*Ps).toFixed(2)}rem`,
                "--x": `${Es.toFixed(2)}rem`,
                "--y": `${Ps.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${hs.toFixed(2)}rem`,
                "--duration": `${Math.round(ps)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: et(Ts, Ms)
          };
          var ss, Cs
        }), [null === Hs || void 0 === Hs ? void 0 : Hs.id]);
      if (!Os.enabled) return null;
      const Xs = Os.preview,
        As = Os.arriving,
        Ss = null !== As && !As.sameSword,
        us = null !== Xs && (0, Ho.jsx)(po.c, {
          itemName: Xs.baseSword,
          amount: 0,
          enchantmentTier: Xs.enchantmentTier
        });
      return (0, Ho.jsx)(no.c, {
        show: Os.open,
        close: Ps.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Ho.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: hs,
          onKeyDown: Vo,
          children: [(0, Ho.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: LE.map(((ss, Cs) => (0, Ho.jsx)("span", {
              style: ss
            }, Cs)))
          }), (0, Ho.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Ho.jsxs)("div", {
              children: [(0, Ho.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: zs("skyblockGame:forgeTitle")
              }), (0, Ho.jsx)("p", {
                children: zs("skyblockGame:forgeIntro")
              })]
            }), (0, Ho.jsx)(vo.e, {
              onClick: Ps.dismiss
            })]
          }), (0, Ho.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, Ho.jsx)("div", {
              ref: ps,
              className: Po()("SkyblockForgeSlots", {
                Locked: null !== Hs
              }),
              children: Os.slots.map((ss => (0, Ho.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, Ho.jsx)("h3", {
                  children: ss.label
                }), (0, Ho.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: ss.parts.map((Cs => (0, Ho.jsx)("button", {
                    type: "button",
                    className: Po()("SkyblockForgePart", {
                      Selected: Cs.selected,
                      Missing: Cs.placeholder
                    }),
                    disabled: Cs.placeholder,
                    title: Cs.placeholder ? zs("skyblockGame:forgePickParts") : Cs.itemName,
                    "aria-pressed": Cs.selected,
                    onClick: () => {
                      Ps.select(ss.kind, Cs.material)
                    },
                    children: (0, Ho.jsx)(po.c, {
                      itemName: Cs.itemName,
                      amount: Cs.owned
                    })
                  }, Cs.material)))
                })]
              }, ss.kind)))
            }), (0, Ho.jsxs)("div", {
              className: Po()("SkyblockForgeAnvil", {
                Named: null === Xs || void 0 === Xs ? void 0 : Xs.named
              }),
              style: {
                "--tier": null === Xs ? "transparent" : Ds.Eb[Xs.enchantmentTier]
              },
              children: [(0, Ho.jsxs)("div", {
                className: Po()("SkyblockForgeAltar", {
                  Forging: null !== Hs
                }),
                style: null === Hs ? void 0 : RE,
                children: [(0, Ho.jsxs)("div", {
                  className: Po()("SkyblockForgeMount", {
                    Arrive: null !== As
                  }),
                  children: [null === Xs && (0, Ho.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, Ho.jsx)(po.c, {
                      itemName: Os.unformedSword,
                      amount: 0
                    })
                  }), null !== Xs && (0, Ho.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== Xs && null === Hs && (0, Ho.jsx)("div", {
                    ref: qs,
                    className: "SkyblockForgeFloat",
                    children: (0, Ho.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: us
                    })
                  }), null !== Xs && (0, Ho.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: dt.map(((ss, Cs) => (0, Ho.jsx)("span", {
                      className: Po()({
                        Rune: "" !== ss.rune
                      }),
                      style: ss.style,
                      children: ss.rune
                    }, Cs)))
                  }), null !== Hs && null !== ws && (0, Ho.jsxs)(Ho.Fragment, {
                    children: [(0, Ho.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, Ho.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: ws.flames.map(((ss, Cs) => (0, Ho.jsx)("span", {
                        style: ss
                      }, Cs)))
                    }), (0, Ho.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: fs.current,
                      children: (0, Ho.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: us
                      })
                    }), (0, Ho.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, Ho.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (Ts >= 4 || Ms) && (0, Ho.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, Ho.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: ws.sparks.map(((ss, Cs) => (0, Ho.jsx)("span", {
                        style: ss
                      }, Cs)))
                    }), (0, Ho.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, Ho.jsx)("p", {
                  className: Po()("SkyblockForgeStatus", null === (os = Os.status) || void 0 === os ? void 0 : os.tone),
                  children: null === (Es = Os.status) || void 0 === Es ? void 0 : Es.text
                })]
              }), null === Xs && (0, Ho.jsx)("p", {
                className: Po()("SkyblockForgeName Waiting", {
                  ArriveText: Ss
                }),
                children: zs(Os.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== Xs && (0, Ho.jsx)("h3", {
                ref: xs,
                className: Po()("SkyblockForgeName", {
                  ArriveText: Ss
                }),
                title: Xs.name,
                children: Xs.name
              }), (null === Xs || void 0 === Xs ? void 0 : Xs.named) && (0, Ho.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: zs("skyblockGame:forgeSecret")
              }), (0, Ho.jsxs)(vo.o, {
                className: "SkyblockForgeButton",
                disabled: !Os.canForge,
                title: null === Xs ? void 0 : zs("skyblockGame:forgeCoalOwned", {
                  owned: String(Os.coalOwned)
                }),
                onClick: () => {
                  fs.current = function(ss) {
                    const Cs = null === ss ? "none" : getComputedStyle(ss).transform,
                      ts = new DOMMatrixReadOnly("none" === Cs ? void 0 : Cs);
                    return {
                      "--settle-y": `${ts.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(ts.b,ts.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(qs.current), jt(), Ps.forge(!(0, KC.b)())
                },
                children: [zs("skyblockGame:forgeButton"), null !== Xs && (0, Ho.jsxs)("span", {
                  className: Po()("SkyblockForgeCost", {
                    Short: Xs.coalShort
                  }),
                  children: [(0, Ho.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, Ho.jsx)(po.c, {
                      itemName: Ut.e,
                      amount: 0
                    })
                  }), Xs.coalCost]
                })]
              })]
            }), (0, Ho.jsxs)("div", {
              className: Po()("SkyblockForgeDetails", {
                Named: null === Xs || void 0 === Xs ? void 0 : Xs.named
              }),
              children: [(0, Ho.jsx)("p", {
                className: Po()("SkyblockForgeLore", {
                  ArriveText: Ss
                }),
                title: null === Xs || void 0 === Xs ? void 0 : Xs.lore,
                children: null === Xs || void 0 === Xs ? void 0 : Xs.lore
              }), (0, Ho.jsxs)("dl", {
                className: Po()("SkyblockForgeStats", {
                  ArriveText: Ss
                }),
                children: [null === Xs && KE.map((ss => (0, Ho.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, Ho.jsx)("dt", {
                    children: zs(ss)
                  }), (0, Ho.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, ss))), null === Xs || void 0 === Xs ? void 0 : Xs.stats.map((ss => (0, Ho.jsxs)("div", {
                  className: Po()("SkyblockForgeStat", {
                    Better: ss.better
                  }),
                  children: [(0, Ho.jsx)("dt", {
                    children: ss.label
                  }), (0, Ho.jsx)("dd", {
                    children: ss.value
                  })]
                }, ss.label)))]
              }), (0, Ho.jsx)("ul", {
                className: Po()("SkyblockForgeEffects", {
                  ArriveText: Ss
                }),
                children: null === Xs || void 0 === Xs ? void 0 : Xs.effects.map((ss => (0, Ho.jsx)("li", {
                  children: ss
                }, ss)))
              })]
            })]
          })]
        })
      })
    }
    var yE = ts(41836);

    function WE(ss) {
      let {
        itemName: Cs,
        amount: ts,
        owned: ks
      } = ss;
      return (0, Ho.jsxs)("span", {
        className: Po()("SmugglerPackPrice", {
          Short: ts > ks
        }),
        children: [(0, Ho.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, Ho.jsx)(po.c, {
            itemName: Cs,
            amount: 0
          })
        }), (0, Ho.jsx)("span", {
          children: (0, Do.i)(ts)
        })]
      })
    }

    function iE(ss, Cs) {
      return Cs.justBought ? ss.justBought : Cs.soldOut ? ss.soldOut : ss.buy
    }

    function rE(ss) {
      let {
        keys: Cs,
        deal: ts,
        pending: ks,
        boughtCount: os,
        onBuy: Es
      } = ss;
      const {
        t: Ps
      } = (0, qo.F)(), Os = function(ss) {
        return ss.prices.every((ss => {
          let {
            amount: Cs,
            owned: ts
          } = ss;
          return Cs <= ts
        }))
      }(ts);
      return (0, Ho.jsxs)("div", {
        className: Po()("SmugglerPackPocket", {
          Bought: ts.justBought,
          Unaffordable: !Os,
          SoldOut: ts.soldOut && !ts.justBought
        }),
        children: [(0, Ho.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, Ho.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, Ho.jsx)(po.c, {
            itemName: ts.itemName,
            amount: 0,
            enchantmentTier: ts.enchantmentTier
          }), ts.amount > 1 && (0, Ho.jsx)("span", {
            className: "SmugglerPackAmount",
            children: Ps(Cs.amount, {
              amount: ts.amount
            })
          })]
        }), (0, Ho.jsx)("h3", {
          children: ts.displayName
        }), (0, Ho.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, Ho.jsx)("div", {
            className: "SmugglerPackPrices",
            children: ts.prices.map((ss => (0, Ho.jsx)(WE, {
              ...ss
            }, ss.itemName)))
          }), (0, Ho.jsx)(vo.c, {
            className: "SmugglerPackBuy",
            disabled: ts.soldOut || !Os || ks,
            onClick: () => {
              Es(ts.slot)
            },
            children: Ps(iE(Cs, ts))
          })]
        })]
      }, ts.justBought ? os : 0)
    }

    function ZE(ss) {
      let {
        keys: Cs,
        open: ts,
        onDismiss: ks,
        wallet: os,
        deals: Es,
        rotatesAtMs: Ps,
        status: Os,
        pending: zs,
        boughtCount: hs,
        onBuy: ps,
        panelRef: xs,
        onKeyDown: Ds
      } = ss;
      const {
        t: qs
      } = (0, qo.F)(), fs = (0, yE.e)(Cs, Ps, ts);
      return (0, Ho.jsx)(no.c, {
        show: ts,
        close: ks,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, Ho.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: xs,
          onKeyDown: Ds,
          children: [(0, Ho.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, Ho.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, Ho.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, Ho.jsxs)("div", {
              children: [(0, Ho.jsx)("h2", {
                id: "smugglerPackTitle",
                children: qs(Cs.title)
              }), (0, Ho.jsx)("p", {
                children: qs(Cs.intro)
              })]
            }), (0, Ho.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, Ho.jsx)("div", {
                className: "SmugglerPackWallet",
                children: os.map((ss => {
                  let {
                    itemName: Cs,
                    amount: ts
                  } = ss;
                  return (0, Ho.jsx)(WE, {
                    itemName: Cs,
                    amount: ts,
                    owned: ts
                  }, Cs)
                }))
              }), (0, Ho.jsx)(vo.e, {
                onClick: ks
              })]
            })]
          }), (0, Ho.jsx)("div", {
            className: "SmugglerPackPockets",
            children: Es.map((ss => (0, Ho.jsx)(rE, {
              keys: Cs,
              deal: ss,
              pending: zs,
              boughtCount: hs,
              onBuy: ps
            }, ss.slot)))
          }), (0, Ho.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, Ho.jsx)("span", {
              className: "SmugglerPackRotates",
              children: fs
            }), null !== Os && (0, Ho.jsx)("span", {
              className: Po()("SmugglerPackStatus", Os.tone),
              children: Os.text
            })]
          })]
        })
      })
    }
    const QE = "Doom Rivet",
      JE = "Doom Crest",
      IE = {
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

    function YE(ss) {
      let {
        controller: Cs
      } = ss;
      const ts = (0, fo.g)(kk, Cs.getSnapshot()),
        ks = Go();
      return ts.enabled ? (0, Ho.jsx)(ZE, {
        keys: IE,
        open: ts.open,
        onDismiss: Cs.dismiss,
        wallet: [{
          itemName: QE,
          amount: ts.rivetsOwned
        }, {
          itemName: JE,
          amount: ts.crestsOwned
        }],
        deals: ts.deals.map((ss => ({
          ...ss,
          prices: [{
            itemName: QE,
            amount: ss.rivets,
            owned: ts.rivetsOwned
          }, {
            itemName: JE,
            amount: ss.crests,
            owned: ts.crestsOwned
          }].filter((ss => {
            let {
              amount: Cs
            } = ss;
            return Cs > 0
          }))
        }))),
        rotatesAtMs: ts.rotatesAtMs,
        status: ts.status,
        pending: ts.pending,
        boughtCount: ts.boughtCount,
        onBuy: Cs.buy,
        panelRef: ks,
        onKeyDown: Vo
      }) : null
    }

    function dE(ss) {
      let {
        phase: Cs,
        className: ts
      } = ss;
      return (0, Ho.jsx)("span", {
        className: Po()("SkyblockMoon", `Moon-${Cs}`, ts),
        "aria-hidden": "true"
      })
    }

    function eE(ss) {
      let {
        controller: Cs
      } = ss;
      const ts = (0, fo.g)(Ok, Cs.getSnapshot()),
        {
          t: ks
        } = (0, qo.F)();
      return ts.enabled ? (0, Ho.jsx)(zo.d, {
        placement: "statBars",
        children: (0, Ho.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: Po()("SkyblockPassageChip", ts.open && "Open"),
          "aria-label": ks("skyblockGame:passageChipLabel", {
            phase: ts.phaseName
          }),
          title: ks("skyblockGame:passageChipLabel", {
            phase: ts.phaseName
          }),
          onMouseDown: ss => {
            ss.preventDefault()
          },
          onClick: Cs.toggle,
          children: (0, Ho.jsx)(dE, {
            phase: ts.phase
          }, ts.phase)
        })
      }) : null
    }

    function NE(ss) {
      let {
        fish: Cs
      } = ss;
      return (0, Ho.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, Ho.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, Ho.jsx)(po.c, {
            itemName: Cs.itemName,
            amount: 0
          })
        }), (0, Ho.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, Ho.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: Cs.displayName
          }), (0, Ho.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: Cs.where
          })]
        })]
      })
    }

    function mE(ss) {
      let {
        controller: Cs
      } = ss;
      const ts = (0, fo.g)(Ok, Cs.getSnapshot()),
        {
          t: ks
        } = (0, qo.F)(),
        os = Go();
      return ts.enabled ? (0, Ho.jsx)(no.c, {
        show: ts.open,
        close: Cs.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Ho.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: os,
          onKeyDown: Vo,
          children: [(0, Ho.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, Ho.jsx)(dE, {
              phase: ts.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, Ho.jsxs)("div", {
              children: [(0, Ho.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: ks("skyblockGame:passageTitle")
              }), (0, Ho.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: ts.phaseName
              })]
            }), (0, Ho.jsx)(vo.e, {
              padIgnore: !0,
              onClick: Cs.dismiss
            })]
          }), (0, Ho.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: ks("skyblockGame:passageIntro")
          }), (0, Ho.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, Ho.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, Ho.jsx)("h3", {
                children: ks("skyblockGame:passageVisiting")
              }), (0, Ho.jsx)("ul", {
                className: "SkyblockPassageList",
                children: ts.visitors.map((ss => (0, Ho.jsx)(NE, {
                  fish: ss
                }, ss.itemName)))
              })]
            }), (0, Ho.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== ts.resting && (0, Ho.jsxs)(Ho.Fragment, {
                children: [(0, Ho.jsx)("h3", {
                  children: ks("skyblockGame:passageResting")
                }), (0, Ho.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, Ho.jsx)(NE, {
                    fish: ts.resting
                  })
                })]
              }), (0, Ho.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, Ho.jsx)(dE, {
                  phase: ts.nextPhase
                }), (0, Ho.jsx)("span", {
                  children: ts.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function jE() {
      return (0, Ho.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((ss => (0, Ho.jsx)("i", {
          style: {
            "--sparkle-index": ss
          }
        }, ss)))
      })
    }

    function sP(ss) {
      var Cs;
      let {
        charm: ts,
        view: ks,
        controller: os
      } = ss;
      const {
        t: Es
      } = (0, qo.F)(), Ps = ks.shop, Os = (null === (Cs = ks.sparkle) || void 0 === Cs ? void 0 : Cs.id) === ts.id;
      return (0, Ho.jsxs)("li", {
        className: Po()("SkyblockLampLightCharm", ts.owned && "Owned", ts.socketed && "Socketed"),
        children: [Os && (0, Ho.jsx)(jE, {}, ks.sparkle.count), (0, Ho.jsx)("h4", {
          children: ts.name
        }), (0, Ho.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: ts.effect
        }), (0, Ho.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: ts.lines.map((ss => (0, Ho.jsxs)("li", {
            className: Po()("SkyblockLampLightOddsLine", "better" === ss.tone ? "Better" : "worse" === ss.tone ? "Worse" : "Same"),
            children: [(0, Ho.jsx)("span", {
              className: "Before",
              children: ss.before
            }), (0, Ho.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, Ho.jsx)("span", {
              className: "After",
              children: ss.after
            })]
          }, ss.label)))
        }), (0, Ho.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: ts.owned ? ts.socketed ? (0, Ho.jsxs)(Ho.Fragment, {
            children: [(0, Ho.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: Es("skyblockGame:lampLightSocketed")
            }), (0, Ho.jsx)(vo.P, {
              disabled: !ks.canCommand,
              ariaLabel: Es("skyblockGame:lampLightRemoveLabel", {
                charm: ts.name
              }),
              onClick: () => {
                os.socket(null)
              },
              children: Es("skyblockGame:lampLightRemove")
            })]
          }) : (0, Ho.jsx)(vo.c, {
            disabled: !ks.canCommand || !Ps.heldRod,
            ariaLabel: Es("skyblockGame:lampLightSocketLabel", {
              charm: ts.name
            }),
            onClick: () => {
              os.socket(ts.id)
            },
            children: Es("skyblockGame:lampLightSocket")
          }) : (0, Ho.jsx)(vo.c, {
            disabled: !ks.canCommand || !ts.affordable,
            ariaLabel: Es("skyblockGame:lampLightBuyLabel", {
              item: ts.name,
              cost: ts.cost
            }),
            onClick: () => {
              os.buy(ts.id)
            },
            children: ts.cost
          })
        })]
      })
    }

    function CP(ss) {
      var Cs;
      let {
        tint: ts,
        view: ks,
        controller: os
      } = ss;
      const {
        t: Es
      } = (0, qo.F)();
      return (0, Ho.jsxs)("li", {
        className: Po()("SkyblockLampLightTint", ts.wearing && "Wearing"),
        style: {
          "--tint-colour": ts.colour
        },
        children: [(null === (Cs = ks.sparkle) || void 0 === Cs ? void 0 : Cs.id) === ts.id && (0, Ho.jsx)(jE, {}, ks.sparkle.count), (0, Ho.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, Ho.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: ts.name
        }), ts.wearing ? (0, Ho.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: Es("skyblockGame:lampLightWearing")
        }) : (0, Ho.jsx)(vo.c, {
          disabled: !ks.canCommand || !ts.owned && !ts.affordable,
          ariaLabel: ts.owned ? Es("skyblockGame:lampLightWearLabel", {
            tint: ts.name
          }) : Es("skyblockGame:lampLightBuyLabel", {
            item: ts.name,
            cost: ts.cost
          }),
          onClick: () => {
            ts.owned ? os.wearTint(ts.id) : os.buy(ts.id)
          },
          children: ts.owned ? Es("skyblockGame:lampLightWear") : ts.cost
        })]
      })
    }

    function tP(ss) {
      let {
        controller: Cs
      } = ss;
      const ts = (0, fo.g)(Ak, Cs.getSnapshot()),
        {
          t: ks
        } = (0, qo.F)(),
        os = ts.shop;
      return (0, Ho.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, Ho.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, Ho.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: ts.balance
          }), (0, Ho.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": ts.releasing,
            className: Po()("SkyblockLampLightSwitch", ts.releasing && "On"),
            disabled: ts.releasing ? "ready" !== ts.status : !ts.canCommand,
            onClick: () => {
              Cs.setRelease(!ts.releasing)
            },
            children: [(0, Ho.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, Ho.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), ks("skyblockGame:lampLightRelease")]
          }), (0, Ho.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: ks("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== ts.notice && (0, Ho.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: ts.notice
        }), null !== os && (0, Ho.jsxs)(Ho.Fragment, {
          children: [(0, Ho.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, Ho.jsx)("h3", {
              children: ks("skyblockGame:lampLightCharms")
            }), (0, Ho.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: os.oddsFor
            }), (0, Ho.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((ss => (0, Ho.jsx)("button", {
                type: "button",
                "aria-pressed": ts.situation === ss,
                className: Po()("SkyblockLampLightSituation", ts.situation === ss && "Selected"),
                onClick: () => {
                  Cs.setSituation(ss)
                },
                children: ks("open" === ss ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, ss)))
            })]
          }), !os.heldRod && (0, Ho.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: ks("skyblockGame:lampLightHoldRod")
          }), (0, Ho.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: os.charms.map((ss => (0, Ho.jsx)(sP, {
              charm: ss,
              view: ts,
              controller: Cs
            }, ss.id)))
          }), (0, Ho.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, Ho.jsx)("h3", {
              children: ks("skyblockGame:lampLightTints")
            })
          }), (0, Ho.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, Ho.jsxs)("li", {
              className: Po()("SkyblockLampLightTint", "Islands", os.wearingIslandColours && "Wearing"),
              children: [(0, Ho.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, Ho.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: ks("skyblockGame:lampLightIslandColours")
              }), os.wearingIslandColours ? (0, Ho.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: ks("skyblockGame:lampLightWearing")
              }) : (0, Ho.jsx)(vo.c, {
                disabled: !ts.canCommand,
                ariaLabel: ks("skyblockGame:lampLightWearLabel", {
                  tint: ks("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  Cs.wearTint(null)
                },
                children: ks("skyblockGame:lampLightWear")
              })]
            }), os.tints.map((ss => (0, Ho.jsx)(CP, {
              tint: ss,
              view: ts,
              controller: Cs
            }, ss.id)))]
          })]
        })]
      })
    }

    function kP(ss) {
      let {
        controller: Cs
      } = ss;
      const ts = (0, fo.g)(Ak, Cs.getSnapshot()),
        {
          t: ks
        } = (0, qo.F)();
      return ts.releasing ? (0, Ho.jsx)(zo.d, {
        children: (0, Ho.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            Cs.setRelease(!1)
          },
          children: [(0, Ho.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, Ho.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [ks("skyblockGame:lampLightReleasing"), " \xb7 ", ts.balance]
          }), (0, Ho.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: ks("skyblockGame:lampLightKeepCatches")
          }), null !== ts.gained && (0, Ho.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: ts.gained.text
          }, ts.gained.count)]
        })
      }) : null
    }

    function oP(ss) {
      let {
        island: Cs,
        view: ts,
        aim: ks
      } = ss;
      const {
        t: os
      } = (0, qo.F)(), Es = Cs.featuredFish;
      return (0, Ho.jsxs)("li", {
        className: Po()("SkyblockKeepersChairIsland", `Island-${Cs.id}`, Cs.favoured && "Aimed", !Cs.relit && "Dark"),
        children: [(0, Ho.jsx)("h3", {
          children: Cs.name
        }), Cs.relit && null !== Es ? (0, Ho.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, Ho.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: os("skyblockGame:keepersChairTideNotice")
          }), (0, Ho.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, Ho.jsx)(po.c, {
              itemName: Es.itemName,
              amount: 0
            })
          }), (0, Ho.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: Es.displayName
          })]
        }) : (0, Ho.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, Ho.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: os("skyblockGame:keepersChairDark")
          })
        }), Cs.relit && (Cs.favoured ? (0, Ho.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: os("skyblockGame:keepersChairAimed")
        }) : (0, Ho.jsx)(vo.c, {
          className: "SkyblockKeepersChairAim",
          disabled: !ts.canAim,
          ariaLabel: os("skyblockGame:keepersChairAimLabel", {
            island: Cs.name
          }),
          onClick: () => {
            ks(Cs.id)
          },
          children: os("skyblockGame:keepersChairAim")
        }))]
      }, Cs.favoured ? ts.aimedCount : 0)
    }

    function EP(ss) {
      let {
        controller: Cs,
        lampLight: ts
      } = ss;
      const ks = (0, fo.g)(Dk, Cs.getSnapshot()),
        os = (0, fo.g)(Ak, ts.getSnapshot()),
        [Es, Ps] = (0, vs.useState)("lamp"),
        {
          t: Os
        } = (0, qo.F)(),
        zs = Go();
      if (!ks.enabled) return null;
      const hs = "light" === Es && os.enabled;
      return (0, Ho.jsx)(no.c, {
        show: ks.open,
        close: Cs.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Ho.jsxs)("section", {
          className: Po()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", hs && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: zs,
          onKeyDown: Vo,
          children: [(0, Ho.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, Ho.jsxs)("div", {
              children: [(0, Ho.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: Os("skyblockGame:keepersChairTitle")
              }), (0, Ho.jsx)("p", {
                children: Os(hs ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, Ho.jsx)(vo.e, {
              padIgnore: !0,
              ariaLabel: Os("skyblockGame:keepersChairClose"),
              onClick: Cs.dismiss
            })]
          }), os.enabled && (0, Ho.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((ss => (0, Ho.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === ss === hs,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === ss === hs ? "true" : void 0,
              className: Po()("SkyblockKeepersChairTab", "light" === ss === hs && "Selected"),
              onClick: () => {
                Ps(ss)
              },
              children: [Os("lamp" === ss ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === ss && (0, Ho.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: os.balance
              })]
            }, ss)))
          }), hs ? (0, Ho.jsx)(tP, {
            controller: ts
          }) : (0, Ho.jsx)(PP, {
            view: ks,
            controller: Cs
          })]
        })
      })
    }

    function PP(ss) {
      let {
        view: Cs,
        controller: ts
      } = ss;
      const {
        t: ks
      } = (0, qo.F)();
      return (0, Ho.jsxs)(Ho.Fragment, {
        children: [(0, Ho.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: Cs.islands.map((ss => (0, Ho.jsx)(oP, {
            island: ss,
            view: Cs,
            aim: ts.aim
          }, ss.id)))
        }), null !== Cs.almanac && (0, Ho.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, Ho.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: ks("skyblockGame:passageTitle")
          }), (0, Ho.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, Ho.jsx)(dE, {
              phase: Cs.almanac.phase
            }), Cs.almanac.phaseName]
          }), (0, Ho.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, Ho.jsx)(dE, {
              phase: Cs.almanac.nextPhase
            }), Cs.almanac.next]
          })]
        }), (0, Ho.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, Ho.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: ks("skyblockGame:keepersChairFavour")
          }), Cs.aimed && (0, Ho.jsx)(vo.P, {
            className: "SkyblockKeepersChairRest",
            disabled: !Cs.canAim,
            onClick: () => {
              ts.aim(null)
            },
            children: ks("skyblockGame:keepersChairRest")
          })]
        }), null !== Cs.status && (0, Ho.jsx)("p", {
          className: Po()("SkyblockKeepersChairStatus", "refused" === Cs.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: Cs.status.text
        })]
      })
    }

    function OP(ss) {
      let {
        controller: Cs
      } = ss;
      const {
        t: ts
      } = (0, qo.F)(), ks = (0, fo.g)(fk, Cs.getSnapshot());
      if (!ks.enabled) return null;
      const os = ks.freshCount > 0 ? ts("skyblockGame:reachLogOpenNews", {
        count: ks.freshCount
      }) : ts("skyblockGame:reachLogOpen");
      return (0, Ho.jsx)(zo.d, {
        placement: "statBars",
        children: (0, Ho.jsxs)("button", {
          type: "button",
          className: Po()("SkyblockReachLogButton", ks.freshCount > 0 && "HasNews", ks.pending && "Pending"),
          "aria-label": os,
          title: os,
          onClick: Cs.ask,
          children: [ks.news && (0, Ho.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${ks.newsToken}`), (0, Ho.jsx)("span", {
            className: Po()("SkyblockReachLogIcon", ks.news && "Jump"),
            "aria-hidden": "true",
            children: (0, Ho.jsx)(po.c, {
              itemName: Tk,
              amount: 0
            })
          }, `icon:${ks.newsToken}`), ks.freshCount > 0 && (0, Ho.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: ks.freshCount
          })]
        })
      })
    }

    function zP(ss) {
      let {
        gift: Cs
      } = ss;
      return (0, Ho.jsx)("li", {
        className: Po()("SkyblockRegularsGift", Cs.given && "Given"),
        children: Cs.text
      })
    }

    function hP(ss) {
      let {
        regular: Cs
      } = ss;
      const {
        t: ts
      } = (0, qo.F)();
      return (0, Ho.jsxs)("li", {
        className: Po()("SkyblockRegularsCard", Cs.tagged ? "Tagged" : "Untagged", Cs.resting && "Resting"),
        children: [(0, Ho.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, Ho.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: Cs.fishName,
            children: (0, Ho.jsx)(po.c, {
              itemName: Cs.itemName,
              amount: 0
            })
          }), (0, Ho.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, Ho.jsx)("h3", {
              children: Cs.name
            }), (0, Ho.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: Cs.fishName
            })]
          })]
        }), (0, Ho.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: Cs.line
        }), (0, Ho.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, Ho.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: Cs.size
          }), Cs.tagged && (0, Ho.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: Cs.resting ? ts("skyblockGame:regularsResting") : Cs.meetings
          })]
        }), (0, Ho.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: Cs.chance
        }), (0, Ho.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: Cs.gifts.map((ss => (0, Ho.jsx)(zP, {
            gift: ss
          }, ss.text)))
        }), Cs.history.length > 0 && (0, Ho.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: Cs.history.map(((ss, Cs) => (0, Ho.jsx)("li", {
            children: ss
          }, Cs)))
        })]
      })
    }

    function pP(ss) {
      let {
        controller: Cs,
        island: ts
      } = ss;
      const {
        t: ks
      } = (0, qo.F)(), os = (0, fo.g)(yk, Cs.getSnapshot()), Es = os.islands.find((ss => ss.id === ts));
      if (!os.enabled || void 0 === Es) return null;
      const Ps = ks("skyblockGame:regularsOpen");
      return (0, Ho.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": Ps,
        title: Ps,
        onClick: () => {
          Cs.openIsland(ts)
        },
        children: [(0, Ho.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: ks("skyblockGame:regularsTitle")
        }), Es.regulars.map((ss => (0, Ho.jsx)("span", {
          className: Po()("SkyblockRegularsStripIcon", ss.tagged && "Tagged"),
          title: ss.name,
          children: (0, Ho.jsx)(po.c, {
            itemName: ss.itemName,
            amount: 0
          })
        }, ss.id)))]
      })
    }

    function xP(ss) {
      var Cs;
      let {
        controller: ts
      } = ss;
      const ks = (0, fo.g)(yk, ts.getSnapshot()),
        {
          t: os
        } = (0, qo.F)(),
        Es = Go();
      if (!ks.enabled) return null;
      const Ps = null !== (Cs = ks.islands.find((ss => ss.id === ks.selected))) && void 0 !== Cs ? Cs : null;
      return (0, Ho.jsx)(no.c, {
        show: ks.open,
        close: ts.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Ho.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: Es,
          onKeyDown: Vo,
          children: [(0, Ho.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, Ho.jsxs)("div", {
              children: [(0, Ho.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: os("skyblockGame:regularsTitle")
              }), (0, Ho.jsx)("p", {
                children: os("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, Ho.jsx)(vo.e, {
              padIgnore: !0,
              onClick: ts.dismiss
            })]
          }), (0, Ho.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ks.islands.map((ss => {
              const Cs = ss.id === ks.selected;
              return (0, Ho.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": Cs,
                "data-pad-tab": !0,
                "data-pad-selected": Cs ? "true" : void 0,
                className: Po()("SkyblockReachLogTab", `Island-${ss.id}`, Cs && "Selected", ss.charm.given && "GoldPage"),
                onClick: () => {
                  ts.selectIsland(ss.id)
                },
                children: (0, Ho.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: ss.name
                })
              }, ss.id)
            }))
          }), (0, Ho.jsxs)("div", {
            className: Po()("SkyblockRegularsPage", null !== Ps && `Island-${Ps.id}`),
            role: "tabpanel",
            children: [(0, Ho.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: os("skyblockGame:regularsHow")
            }), null !== Ps && (0, Ho.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: Ps.regulars.map((ss => (0, Ho.jsx)(hP, {
                regular: ss
              }, ss.id)))
            })]
          }), null !== Ps && (0, Ho.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, Ho.jsx)("span", {
              className: Po()("SkyblockRegularsCharm", Ps.charm.given && "Given"),
              children: Ps.charm.text
            })
          })]
        })
      })
    }
    const DP = [{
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
      qP = Array.from({
        length: 6
      }, ((ss, Cs) => ({
        "--x": `${(88*(.618034*Cs%1)).toFixed(1)}%`,
        "--y": `${(10+37*Cs%70).toFixed(1)}%`,
        "--size": 7 + Cs % 3 * 3 + "rem",
        "--drift-x": 3 * (Cs % 3 - 1) + "rem",
        "--drift-y": 2 * (Cs % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + Cs % 4 * 3 + "s",
        "--delay": 2.5 * -Cs + "s"
      }))),
      fP = Array.from({
        length: 14
      }, ((ss, Cs) => ({
        "--left": `${(3+94*((.618034*Cs+.3)%1)).toFixed(1)}%`,
        "--size": 4 + Cs % 4 * 2 + "px",
        "--sway": Cs % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*Cs%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*Cs%12).toFixed(2)}s`
      }))),
      HP = (0, vs.memo)((function(ss) {
        let {
          island: Cs
        } = ss;
        return (0, Ho.jsxs)("div", {
          className: Po()("SkyblockReachLogDepths", null !== Cs && `Island-${Cs}`),
          "aria-hidden": "true",
          children: [DP.map(((ss, Cs) => (0, Ho.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: ss
          }, `shaft${Cs}`))), qP.map(((ss, Cs) => (0, Ho.jsx)("span", {
            className: Po()("SkyblockReachLogMote", Cs % 2 === 1 && "Violet"),
            style: ss
          }, `mote${Cs}`))), fP.map(((ss, Cs) => (0, Ho.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: ss
          }, `bubble${Cs}`)))]
        })
      })),
      TP = 100;

    function MP(ss) {
      let {
        view: Cs
      } = ss;
      const {
        t: ts
      } = (0, qo.F)();
      if (null === Cs || 0 === Cs.total) return null;
      const ks = TP * Cs.aspect,
        os = ts("skyblockGame:hiddenWatersCount", {
          found: Cs.found,
          total: Cs.total
        });
      return (0, Ho.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${ts("skyblockGame:hiddenWatersTitle")}: ${os}`,
        children: [(0, Ho.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${ks}`,
          "aria-hidden": "true",
          children: [Cs.islands.map(((ss, Cs) => (0, Ho.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (ss.left + ss.width / 2) * TP,
            cy: (ss.top + ss.height / 2) * ks,
            rx: ss.width / 2 * TP,
            ry: ss.height / 2 * ks
          }, Cs))), Cs.pins.map(((ss, Cs) => (0, Ho.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: ss.left * TP,
            cy: ss.top * ks,
            r: 13
          }, Cs)))]
        }), (0, Ho.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, Ho.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: ts("skyblockGame:hiddenWatersTitle")
          }), (0, Ho.jsx)("span", {
            className: Cs.found === Cs.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: os
          })]
        })]
      })
    }

    function wP(ss) {
      let {
        view: Cs,
        island: ts
      } = ss;
      const {
        t: ks
      } = (0, qo.F)(), os = null === Cs || void 0 === Cs ? void 0 : Cs.glimpses.get(ts);
      return void 0 === os || 0 === os.length ? null : (0, Ho.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, Ho.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: ks("skyblockGame:hiddenWatersGlimpsed")
        }), (0, Ho.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: os.map((ss => (0, Ho.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, Ho.jsx)(po.c, {
              itemName: ss,
              amount: 0
            })
          }, ss)))
        })]
      })
    }
    const XP = ["Bronze", "Silver", "Gold"],
      AP = [{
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
      SP = AP.slice(0, 2);

    function uP(ss) {
      return ss ? AP : SP
    }

    function nP(ss) {
      let {
        fish: Cs,
        letGoShown: ts
      } = ss;
      const {
        t: ks
      } = (0, qo.F)();
      return (0, Ho.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [XP.map(((ss, ts) => {
          const os = ts < Cs.marks;
          return (0, Ho.jsx)("span", {
            className: Po()("SkyblockReachLogPip", ss, os && "Earned", os && Cs.fresh && ts === Cs.marks - 1 && "Newest"),
            title: ks(Hk[ts])
          }, ss)
        })), (0, Ho.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), uP(ts).map(((ss, ts) => (0, Ho.jsx)("span", {
          className: Po()("SkyblockReachLogRibbon", ss.className, !0 === Cs.ribbons[ts] && "Earned"),
          title: ks(ss.titleKey)
        }, ss.className)))]
      })
    }

    function vP(ss) {
      let {
        letGoShown: Cs,
        haloShown: ts
      } = ss;
      const {
        t: ks
      } = (0, qo.F)();
      return (0, Ho.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, Ho.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: ks("skyblockGame:reachLogMarks"),
          children: [(0, Ho.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), ks("skyblockGame:reachLogLegendMarks")]
        }), uP(Cs).map((ss => (0, Ho.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: ks(ss.titleKey),
          children: [(0, Ho.jsx)("span", {
            className: Po()("SkyblockReachLogRibbon", ss.className, "Earned")
          }), ks(ss.legendKey)]
        }, ss.className))), (0, Ho.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: ks("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, Ho.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), ks("skyblockGame:reachLogLegendGlimmer")]
        }), ts && (0, Ho.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: ks("skyblockGame:reachLogHaloTitle"),
          children: [(0, Ho.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), ks("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function lP(ss) {
      let {
        returner: Cs
      } = ss;
      return (0, Ho.jsxs)("div", {
        className: Po()("SkyblockReachLogReturner", Cs.back && "Back"),
        children: [(0, Ho.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, Ho.jsx)(po.c, {
            itemName: Cs.itemName,
            amount: 0
          })
        }), (0, Ho.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: Cs.line
        })]
      })
    }

    function VP(ss) {
      let {
        fish: Cs,
        letGoShown: ts
      } = ss;
      const {
        t: ks
      } = (0, qo.F)();
      return (0, Ho.jsxs)("li", {
        className: Po()("SkyblockReachLogCard", Cs.caught ? "Caught" : "Unknown", Cs.marks >= 3 && "GoldCard", Cs.fresh && "Fresh", Cs.visitor && "Visitor"),
        children: [Cs.visitor && (0, Ho.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: ks("skyblockGame:reachLogVisitor")
        }), Cs.fresh && Array.from({
          length: 4
        }, ((ss, Cs) => (0, Ho.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, Cs))), (0, Ho.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [Cs.halo && (0, Ho.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: ks("skyblockGame:reachLogHaloTitle")
          }), (0, Ho.jsx)(po.c, {
            itemName: Cs.itemName,
            amount: 0
          }), Cs.glimmer && (0, Ho.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: ks("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, Ho.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: Cs.name
        }), (0, Ho.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: Cs.chance
        }), (0, Ho.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: Cs.best
        }), (0, Ho.jsx)(nP, {
          fish: Cs,
          letGoShown: ts
        })]
      })
    }

    function GP(ss) {
      let {
        page: Cs,
        letGoShown: ts,
        hiddenWaters: ks
      } = ss;
      const {
        t: os
      } = (0, qo.F)();
      return Cs.awake ? (0, Ho.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: Cs.fish.map((ss => (0, Ho.jsx)(VP, {
          fish: ss,
          letGoShown: ts
        }, ss.itemName)))
      }) : (0, Ho.jsxs)(Ho.Fragment, {
        children: [(0, Ho.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: os("skyblockGame:reachLogAsleep")
        }), (0, Ho.jsx)(wP, {
          view: ks,
          island: Cs.id
        })]
      })
    }

    function aP(ss) {
      var Cs, ts;
      let {
        controller: ks,
        regulars: os,
        hiddenWaters: Es
      } = ss;
      const Ps = (0, fo.g)(fk, ks.getSnapshot()),
        Os = function(ss) {
          return (0, fo.g)(Qk, ss.getSnapshot())
        }(Es),
        zs = (0, fo.g)(yk, os.getSnapshot()),
        {
          t: hs
        } = (0, qo.F)(),
        ps = Go();
      if (!Ps.enabled) return null;
      const xs = null !== (Cs = Ps.pages.find((ss => ss.id === Ps.selected))) && void 0 !== Cs ? Cs : null;
      return (0, Ho.jsx)(no.c, {
        show: Ps.open,
        close: ks.dismiss,
        togglePointerLock: !1,
        className: Po()("SkyblockSkillsOverlay", zs.open && "SkyblockReachLogUnderLedger"),
        children: (0, Ho.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: ps,
          onKeyDown: Vo,
          children: [(0, Ho.jsx)(HP, {
            island: null !== (ts = null === xs || void 0 === xs ? void 0 : xs.id) && void 0 !== ts ? ts : null
          }), (0, Ho.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, Ho.jsxs)("div", {
              children: [(0, Ho.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: hs("skyblockGame:reachLogTitle")
              }), (0, Ho.jsx)("p", {
                children: hs("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, Ho.jsx)(MP, {
              view: Os
            }), (0, Ho.jsx)(vo.e, {
              padIgnore: !0,
              onClick: ks.dismiss
            })]
          }), (0, Ho.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: Ps.pages.map((ss => {
              const Cs = ss.id === Ps.selected,
                ts = ss.fish.some((ss => ss.fresh));
              return (0, Ho.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": Cs,
                "data-pad-tab": !0,
                "data-pad-selected": Cs ? "true" : void 0,
                className: Po()("SkyblockReachLogTab", `Island-${ss.id}`, Cs && "Selected", !ss.awake && "Asleep", ss.gold && "GoldPage", ts && "HasNews"),
                onClick: () => {
                  ks.selectPage(ss.id)
                },
                children: [(0, Ho.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: ss.name
                }), ss.awake && (0, Ho.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: hs("skyblockGame:reachLogCaughtCount", {
                    caught: ss.caught,
                    total: ss.total
                  })
                })]
              }, ss.id)
            }))
          }), (0, Ho.jsxs)("div", {
            className: Po()("SkyblockReachLogPage", null !== xs && `Island-${xs.id}`),
            role: "tabpanel",
            children: [null !== xs && (0, Ho.jsx)(GP, {
              page: xs,
              letGoShown: Ps.letGoShown,
              hiddenWaters: Os
            }), !0 === (null === xs || void 0 === xs ? void 0 : xs.awake) && null !== xs.returner && (0, Ho.jsx)(lP, {
              returner: xs.returner
            }), !0 === (null === xs || void 0 === xs ? void 0 : xs.awake) && (0, Ho.jsx)(pP, {
              controller: os,
              island: xs.id
            })]
          }), (0, Ho.jsx)("footer", {
            className: Po()("SkyblockReachLogFooter", null !== xs && `Island-${xs.id}`, !0 === (null === xs || void 0 === xs ? void 0 : xs.gold) && "GoldPage"),
            children: !0 === (null === xs || void 0 === xs ? void 0 : xs.gold) ? (0, Ho.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: hs("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, Ho.jsxs)(Ho.Fragment, {
              children: [(0, Ho.jsx)(vP, {
                letGoShown: Ps.letGoShown,
                haloShown: !0 === (null === xs || void 0 === xs ? void 0 : xs.fish.some((ss => ss.halo)))
              }), (0, Ho.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: hs("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var FP = ts(6708);

    function BP(ss) {
      let {
        conversation: Cs,
        completedLabel: ts
      } = ss;
      return (0, Ho.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, Ho.jsxs)("header", {
          children: [(0, Ho.jsx)("h3", {
            children: Cs.questName
          }), Cs.completed && (0, Ho.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: ts
          })]
        }), Cs.lines.map((ss => (0, Ho.jsx)(FP.e, {
          display: ss.display
        }, ss.key)))]
      })
    }

    function bP(ss) {
      let {
        controller: Cs
      } = ss;
      const {
        t: ts
      } = (0, qo.F)(), ks = (0, fo.g)(Ik, Cs.getSnapshot()), os = Go();
      if (!ks.enabled) return null;
      const Es = !ks.loading && 0 === ks.conversations.length;
      return (0, Ho.jsx)(no.c, {
        show: ks.open,
        close: Cs.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Ho.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: os,
          onKeyDown: Vo,
          children: [(0, Ho.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Ho.jsxs)("div", {
              children: [(0, Ho.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: ts("skyblockDialogue:title")
              }), (0, Ho.jsx)("p", {
                children: ts("skyblockDialogue:intro")
              })]
            }), (0, Ho.jsx)(vo.e, {
              padIgnore: !0,
              onClick: Cs.dismiss
            })]
          }), (0, Ho.jsxs)("div", {
            className: Po()("SkyblockDialogueBody", {
              SingleColumn: null !== ks.questFocus || 0 === ks.characters.length
            }),
            children: [null === ks.questFocus && ks.characters.length > 0 && (0, Ho.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: ks.characters.map((ss => (0, Ho.jsx)(vo.c, {
                className: Po()("SkyblockDialogueCharacter", {
                  Selected: ss.selected
                }),
                onClick: () => {
                  Cs.selectCharacter(ss.id)
                },
                children: (0, Ho.jsx)(xo.c, {
                  text: ss.styling
                })
              }, ss.id)))
            }), (0, Ho.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== ks.questFocus && (0, Ho.jsx)(vo.c, {
                className: "SkyblockDialogueBack",
                onClick: Cs.showCharacters,
                children: ts("skyblockDialogue:allCharacters")
              }), ks.loading && (0, Ho.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: ts("skyblockDialogue:loading")
              }), Es && (0, Ho.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: ts(null === ks.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), ks.conversations.map((ss => (0, Ho.jsx)(BP, {
                conversation: ss,
                completedLabel: ks.completedLabel
              }, ss.questId)))]
            })]
          })]
        })
      })
    }

    function cP(ss) {
      let {
        controller: Cs
      } = ss;
      const ts = (0, fo.g)(mk, Cs.getSnapshot()),
        {
          t: ks
        } = (0, qo.F)(),
        os = Go();
      return ts.enabled ? (0, Ho.jsx)(no.c, {
        show: ts.open,
        close: Cs.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Ho.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: os,
          onKeyDown: Vo,
          children: [(0, Ho.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Ho.jsxs)("div", {
              children: [(0, Ho.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: ks("skyblockGame:autographBook")
              }), (0, Ho.jsx)("p", {
                children: ks("skyblockGame:autographBookIntro")
              })]
            }), (0, Ho.jsx)(vo.e, {
              padIgnore: !0,
              onClick: Cs.dismiss
            })]
          }), (0, Ho.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, Ho.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, Ho.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, Ho.jsx)("strong", {
                  children: ts.total
                }), (0, Ho.jsx)("span", {
                  children: ks("skyblockGame:autographTotal")
                })]
              }), (0, Ho.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, Ho.jsx)("strong", {
                  children: ts.rankTotal
                }), (0, Ho.jsx)("span", {
                  children: ks("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === ts.entries.length ? (0, Ho.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: ks("skyblockGame:autographBookEmpty")
            }) : (0, Ho.jsx)("ul", {
              className: "SkyblockAutographList",
              children: ts.entries.map((ss => (0, Ho.jsxs)("li", {
                className: Po()("SkyblockAutograph", {
                  Ranked: null !== ss.rank
                }),
                style: null === ss.rank ? void 0 : {
                  color: ss.rank.colour
                },
                children: [null !== ss.rank && (0, Ho.jsx)(Io.c, {
                  className: "SkyblockAutographRankIcon",
                  name: ss.rank.icon,
                  kit: (0, Io.f)(ss.rank.icon)
                }), (0, Ho.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, Ho.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: ss.name
                  }), (0, Ho.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== ss.rank && (0, Ho.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: ss.rank.label
                    }), (0, Ho.jsx)("span", {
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
    const KP = (0, vs.memo)((function(ss) {
        let {
          controller: Cs
        } = ss;
        return (0, Ho.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: Cs.display.mountWaypoint,
          children: [(0, Ho.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, Ho.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, Ho.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, Ho.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, Ho.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, Ho.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      RP = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function LP(ss) {
      return "next" === ss.phase ? "\u2192" : RP[ss.kind]
    }
    const gP = (0, vs.memo)((function(ss) {
      let {
        controller: Cs,
        display: ts
      } = ss;
      const ks = (0, fo.g)(dC, Cs.getNotificationSnapshot()),
        [os, Es] = (0, vs.useState)(!1);
      return (0, fo.e)("qteStateUpdated", (ss => {
        Es(ss.isActive)
      })), (0, Ho.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (os ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [ks && (0, Ho.jsxs)("div", {
          className: `SkyblockQuestNotification ${ks.kind} ${ks.phase}`,
          style: {
            "--quest-notification-duration": `${ks.durationMs}ms`,
            ...ks.accent && {
              "--quest-notification-accent": ks.accent
            }
          },
          children: [(0, Ho.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (ks.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, Ho.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: LP(ks)
            }), ks.iconItem && (0, Ho.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, Ho.jsx)(po.c, {
                itemName: ks.iconItem,
                amount: 0
              })
            })]
          }), (0, Ho.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, Ho.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: ks.title
            }), (0, Ho.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, Ho.jsx)(yo.b, {
                text: ks.name
              })
            }), ks.description && (0, Ho.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, Ho.jsx)(yo.b, {
                text: ks.description
              })
            }), ks.reward && (0, Ho.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, Ho.jsx)(yo.b, {
                text: ks.reward
              })
            })]
          })]
        }, ks.token), (null === ks || void 0 === ks ? void 0 : ks.waypointNameKey) && (0, Ho.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": ks.waypointNameKey,
          "data-notification-token": ks.token,
          ref: ts.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${ks.token}`)]
      })
    }));

    function UP(ss) {
      const Cs = parseInt(ss.replace("#", ""), 16);
      return `${Cs>>16&255}, ${Cs>>8&255}, ${255&Cs}`
    }
    const yP = (0, vs.memo)((function(ss) {
      let {
        controller: Cs
      } = ss;
      const {
        t: ts
      } = (0, qo.F)(), ks = (0, fo.g)(St, Cs.getSnapshot());
      if (!ks) return null;
      const os = "arrival" === ks.phase;
      return (0, Ho.jsxs)("div", {
        className: Po()("SkyblockPortalTransit", {
          Departure: !os,
          Arrival: os
        }),
        style: {
          "--portal-rgb": UP(ks.colour),
          "--portal-duration": `${ks.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Ho.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, Ho.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            Cs.finishArrival(ks.token)
          }
        }), (0, Ho.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, Ho.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !os && (0, Ho.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: ts("skyblockGame:portalTransitHeading")
          }), (0, Ho.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: ts(ks.zoneNameKey)
          })]
        })]
      }, ks.token)
    }));

    function WP() {
      const ss = document.querySelector(".SkyblockHudCoins"),
        Cs = null === ss || void 0 === ss ? void 0 : ss.getBoundingClientRect();
      return Cs && Cs.width > 0 ? {
        x: Cs.left + Math.min(Cs.width, 24) / 2,
        y: Cs.top + Cs.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function iP(ss) {
      return {
        x: ss.left + ss.width / 2,
        y: ss.top + ss.height / 2
      }
    }

    function rP() {
      var ss;
      const Cs = null === (ss = document.querySelector(".HotBar")) || void 0 === ss ? void 0 : ss.getBoundingClientRect();
      return Cs && Cs.width > 0 ? iP(Cs) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function ZP(ss) {
      let {
        items: Cs,
        origins: ts,
        target: ks
      } = ss;
      return (0, Ho.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: Cs.map(((ss, Cs) => {
          const os = ts[Cs];
          return (0, Ho.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${os.x}px`,
              top: `${os.y}px`,
              "--item-dx": ks.x - os.x + "px",
              "--item-dy": ks.y - os.y + "px",
              "--item-delay": 2e3 + 160 * Cs + "ms",
              "--item-flight": "700ms"
            },
            children: (0, Ho.jsx)(po.c, {
              itemName: ss.dailyRewardItemName,
              amount: 0
            })
          }, ss.dailyRewardItemName)
        }))
      })
    }

    function QP(ss, Cs) {
      const ts = -Math.PI / 2 + 1.25 * (ss / (Cs - 1) * 2 - 1),
        ks = 70 + ss % 3 * 22;
      return {
        x: Math.cos(ts) * ks,
        y: Math.sin(ts) * ks * .7
      }
    }

    function JP(ss) {
      let {
        origin: Cs,
        target: ts,
        count: ks
      } = ss;
      const os = [];
      for (let Es = 0; Es < ks; Es++) {
        const ss = QP(Es, ks);
        os.push((0, Ho.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${Cs.x}px`,
            top: `${Cs.y}px`,
            "--coin-bx": `${ss.x}px`,
            "--coin-by": `${ss.y}px`,
            "--coin-dx": ts.x - Cs.x + "px",
            "--coin-dy": ts.y - Cs.y + "px",
            "--coin-delay": `${Gt(Es,ks)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, Ho.jsx)(po.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, Es))
      }
      return (0, Ho.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: os
      })
    }

    function IP(ss) {
      let {
        day: Cs
      } = ss;
      const ts = ls[Cs - 1];
      return (0, Ho.jsxs)(Ho.Fragment, {
        children: [(0, Ho.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, Ho.jsx)(po.c, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, Do.i)(ts.dailyRewardCoins)]
        }), ts.dailyRewardItems.map((ss => (0, Ho.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, Ho.jsx)(po.c, {
            itemName: ss.dailyRewardItemName,
            amount: 0
          }), "\xd7", ss.dailyRewardItemAmount]
        }, ss.dailyRewardItemName)))]
      })
    }

    function YP(ss) {
      let {
        day: Cs
      } = ss;
      const ts = Gs(Cs);
      return (0, Ho.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: ls.map(((ss, ks) => {
          const os = ks + 1;
          return (0, Ho.jsxs)("li", {
            className: Po()("SkyblockDailyRewardTile", {
              Claimed: os < Cs && os !== ts,
              Today: os === Cs,
              Tomorrow: os === ts,
              Jackpot: os === Vs
            }),
            children: [(0, Ho.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: os
            }), (0, Ho.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, Ho.jsx)(po.c, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, Do.i)(ss.dailyRewardCoins)]
            }), ss.dailyRewardItems.map((ss => (0, Ho.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, Ho.jsx)(po.c, {
                itemName: ss.dailyRewardItemName,
                amount: 0
              }), "\xd7", ss.dailyRewardItemAmount]
            }, ss.dailyRewardItemName)))]
          }, os)
        }))
      })
    }

    function dP(ss) {
      let {
        view: Cs
      } = ss;
      const {
        t: ts
      } = (0, qo.F)(), ks = (0, vs.useRef)(null), os = (0, vs.useRef)(null), [Es, Ps] = (0, vs.useState)(null);
      (0, vs.useLayoutEffect)((() => {
        var ss;
        const Cs = null === (ss = ks.current) || void 0 === ss ? void 0 : ss.getBoundingClientRect();
        if (Cs) {
          var ts, Es;
          const ss = Array.from(null !== (ts = null === (Es = os.current) || void 0 === Es ? void 0 : Es.children) && void 0 !== ts ? ts : [], (ss => iP(ss.getBoundingClientRect())));
          Ps({
            origin: iP(Cs),
            target: WP(),
            itemOrigins: ss,
            itemTarget: rP()
          })
        }
      }), []);
      const Os = Gs(Cs.day),
        zs = function(ss, Cs) {
          const [ts, ks] = (0, vs.useState)((() => (0, KC.b)() ? ss : 0));
          return (0, vs.useEffect)((() => {
            if ((0, KC.b)()) return;
            const ts = performance.now();
            let os = 0;
            const Es = Ps => {
              const Os = Math.min(Math.max((Ps - ts) / Cs, 0), 1);
              ks(Math.round(ss * (1 - (1 - Os) ** 3))), Os < 1 && (os = requestAnimationFrame(Es))
            };
            return os = requestAnimationFrame(Es), () => {
              cancelAnimationFrame(os)
            }
          }), [ss, Cs]), ts
        }(Cs.coins, 450);
      return (0, Ho.jsxs)("div", {
        className: Po()("SkyblockDailyReward", {
          Jackpot: Cs.day === Vs
        }),
        style: {
          "--daily-duration": `${Cs.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Ho.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, Ho.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, Ho.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, Ho.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: ts("skyblockGame:dailyRewardTitle")
            }), (0, Ho.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: ts("skyblockGame:dailyRewardDay", {
                day: String(Cs.day)
              })
            })]
          }), (0, Ho.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: ks,
            children: [(0, Ho.jsx)(po.c, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, Ho.jsxs)("span", {
              children: ["+", (0, Do.i)(zs)]
            })]
          }), Cs.items.length > 0 && (0, Ho.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: os,
            children: Cs.items.map((ss => (0, Ho.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, Ho.jsx)(po.c, {
                itemName: ss.dailyRewardItemName,
                amount: 0
              }), "\xd7", ss.dailyRewardItemAmount]
            }, ss.dailyRewardItemName)))
          }), (0, Ho.jsx)(YP, {
            day: Cs.day
          }), (0, Ho.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [ts("skyblockGame:dailyRewardComeBack"), (0, Ho.jsx)(IP, {
              day: Os
            })]
          })]
        }), null !== Es && (0, Ho.jsx)(JP, {
          origin: Es.origin,
          target: Es.target,
          count: Cs.flyingCoins
        }), null !== Es && Es.itemOrigins.length === Cs.items.length && (0, Ho.jsx)(ZP, {
          items: Cs.items,
          origins: Es.itemOrigins,
          target: Es.itemTarget
        })]
      })
    }
    const eP = (0, vs.memo)((function(ss) {
        let {
          controller: Cs
        } = ss;
        const ts = (0, fo.g)(vt, Cs.getSnapshot());
        return ts ? (0, Ho.jsx)(dP, {
          view: ts
        }, ts.token) : null
      })),
      NP = "Gold Coin";

    function mP(ss) {
      return 650 + 220 * ss
    }

    function jP(ss) {
      return {
        "--letter-delay": `${mP(ss)}ms`,
        "--letter-land": `${mP(ss)+300}ms`
      }
    }

    function sO(ss) {
      let {
        letterCount: Cs
      } = ss;
      return (0, Ho.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, Ho.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, Ho.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, Ho.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: Cs
        }, ((ss, Cs) => (0, Ho.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: jP(Cs),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, Cs)))]
      })
    }

    function CO(ss) {
      var Cs, ts, ks;
      let {
        letter: os,
        index: Es
      } = ss;
      const {
        t: Ps
      } = (0, qo.F)(), Os = null !== (Cs = null === (ts = os.items[0]) || void 0 === ts ? void 0 : ts.itemName) && void 0 !== Cs ? Cs : NP;
      return (0, Ho.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: jP(Es),
        children: [(0, Ho.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, Ho.jsx)(po.c, {
            itemName: Os,
            amount: 0
          })
        }), (0, Ho.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: Ps(os.reasonKey, null !== (ks = os.reasonParams) && void 0 !== ks ? ks : void 0)
        }), (0, Ho.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [os.coins > 0 && (0, Ho.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, Ho.jsx)(po.c, {
              itemName: NP,
              amount: 0
            }), "+", (0, Do.i)(os.coins)]
          }), os.items.map(((ss, Cs) => (0, Ho.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, Ho.jsx)(po.c, {
              itemName: ss.itemName,
              amount: 0
            }), ss.label, " \xd7", ss.amount]
          }, Cs)))]
        })]
      })
    }

    function tO(ss) {
      let {
        view: Cs
      } = ss;
      const {
        t: ts
      } = (0, qo.F)();
      return (0, Ho.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${Cs.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${mP(Cs.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, Ho.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, Ho.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, Ho.jsx)(sO, {
              letterCount: Cs.letters.length
            }), (0, Ho.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: ts("skyblockGame:mailboxTitle")
            })]
          }), (0, Ho.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: Cs.letters.map(((ss, Cs) => (0, Ho.jsx)(CO, {
              letter: ss,
              index: Cs
            }, Cs)))
          }), Cs.more > 0 && (0, Ho.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: ts("skyblockGame:mailboxMore", {
              count: String(Cs.more)
            })
          })]
        })
      })
    }
    const kO = (0, vs.memo)((function(ss) {
      let {
        controller: Cs
      } = ss;
      const ts = (0, fo.g)(Bt, Cs.getSnapshot());
      return ts ? (0, Ho.jsx)(tO, {
        view: ts
      }, ts.token) : null
    }));

    function oO(ss) {
      let {
        controller: Cs
      } = ss;
      const {
        t: ts
      } = (0, qo.F)(), ks = (0, fo.g)(uk, Cs.getSnapshot());
      if (null === ks) return null;
      const os = ks.fullSet ? "empty" === ks.fuelState ? {
        text: ts("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: ts("skyblockGame:magmawardHudFullSet", {
          worn: String(ks.wornCount)
        }),
        tone: "partial"
      };
      return (0, Ho.jsx)(zo.d, {
        placement: "statBars",
        children: (0, Ho.jsxs)("div", {
          className: Po()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${ks.fuelState}`, {
            "SkyblockMagmawardHud-partial": !ks.fullSet,
            "SkyblockMagmawardHud-armed": ks.fullSet && "empty" !== ks.fuelState
          }),
          children: [null !== ks.flare && (0, Ho.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${ks.flare}`
          }, `flare:${ks.flareToken}`), (0, Ho.jsx)("div", {
            className: Po()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: ks.setLit
            }),
            children: ks.pieces.map(((ss, Cs) => (0, Ho.jsx)("div", {
              className: Po()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: ss.worn,
                SkyblockMagmawardPieceJustWorn: ss.justWorn
              }),
              children: (0, Ho.jsx)(po.c, {
                itemName: ss.itemName,
                amount: 0
              })
            }, `${Cs}:${ss.wornToken}`)))
          }, `pieces:${ks.setLitToken}`), (0, Ho.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, Ho.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, Ho.jsxs)("div", {
              className: Po()("SkyblockMagmawardFuelCounter", ks.pulse && `SkyblockMagmawardFuelCounter-${ks.pulse}`),
              children: [(0, Ho.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, Ho.jsx)(po.c, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, Ho.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: ks.fuel
              })]
            }, `counter:${ks.pulseToken}`), "burn" === ks.pulse && (0, Ho.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${ks.pulseToken}`)]
          }), os && (0, Ho.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${os.tone} SmallTextBold`,
            children: os.text
          })]
        })
      })
    }

    function EO(ss) {
      let {
        controller: Cs
      } = ss;
      const {
        t: ts,
        selectedLanguage: ks
      } = (0, qo.F)(), os = (0, fo.g)(vk, Cs.getSnapshot());
      return null === os ? null : (0, Ho.jsx)(zo.d, {
        placement: "statBars",
        children: (0, Ho.jsxs)("div", {
          className: Po()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: os.inRange
          }),
          style: {
            "--glowtide-colour": os.colour
          },
          "aria-label": ts("skyblockGame:glowtideChipLabel"),
          children: [(0, Ho.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), os.inRange ? (0, Ho.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: ts("skyblockGame:glowtideChipInRange")
          }, `call:${os.inRangeToken}`) : (0, Ho.jsxs)(Ho.Fragment, {
            children: [(0, Ho.jsx)("div", {
              ref: Cs.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, Ho.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: ts("skyblockGame:waypointDistance", {
                distance: Ss(os.distance, ks.code)
              })
            })]
          })]
        })
      })
    }

    function PO(ss) {
      let {
        controller: Cs
      } = ss;
      const {
        t: ts
      } = (0, qo.F)(), ks = (0, fo.g)(Vk, Cs.getSnapshot());
      return null === ks ? null : (0, Ho.jsx)(zo.d, {
        placement: "statBars",
        children: (0, Ho.jsxs)("div", {
          className: Po()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: ks.full
          }),
          "aria-label": ts("skyblockGame:glowMeterLabel", {
            fill: String(ks.fill),
            capacity: String(ks.capacity)
          }),
          children: [ks.burst && (0, Ho.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${ks.burstToken}`), (0, Ho.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, Ho.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${ks.ratio})`
              }
            }), ks.gained && (0, Ho.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${ks.gainToken}`), ks.full && Array.from({
              length: 5
            }, ((ss, Cs) => (0, Ho.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, Cs)))]
          }), ks.full && ks.rares.map((ss => (0, Ho.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, Ho.jsx)(po.c, {
              itemName: ss,
              amount: 0
            })
          }, ss))), ks.ready && (0, Ho.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, Ho.jsx)("span", {
              children: ts("skyblockGame:glowMeterReady")
            })
          }, `ready:${ks.fullToken}`)]
        })
      })
    }

    function OO(ss) {
      let {
        controller: Cs
      } = ss;
      const {
        t: ts
      } = (0, qo.F)(), ks = (0, fo.g)(ak, Cs.getSnapshot());
      if (null === ks) return null;
      const os = "waiting" === ks.phase,
        Es = {
          animationDuration: `${ks.waitMs}ms`,
          animationDelay: -ks.elapsedMs + "ms"
        },
        Ps = os ? void 0 : {
          animationDuration: `${ks.waitMs}ms`
        };
      return (0, Ho.jsxs)("div", {
        className: os ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [os && (0, Ho.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((ss, Cs) => (0, Ho.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, Cs))), (0, Ho.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: Es
          }), (0, Ho.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, Ho.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, Ho.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: Es
            })]
          }), (0, Ho.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, Ho.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: Ps,
          children: ts(ks.line)
        }, ks.lineIndex)]
      }, ks.token)
    }

    function zO(ss) {
      let {
        chart: Cs,
        showHere: ts,
        className: ks
      } = ss;
      return (0, Ho.jsx)("div", {
        className: Po()("SkyblockTideChartGrid", ks, null !== Cs.pictureName && "Complete"),
        "aria-hidden": "true",
        children: Cs.cells.map(((ss, ks) => {
          const os = 0 !== (Cs.pulseCells & 1 << ks),
            Es = Cs.castCell === ks;
          return (0, Ho.jsx)("span", {
            className: Po()("SkyblockTideChartCell", `Cell-${ss}`, os && "Pulse", Es && "Cast", ts && Cs.hereCell === ks && "Here")
          }, `${ks}:${os?`p${Cs.pulseToken}`:""}:${Es?`c${Cs.castToken}`:""}`)
        }))
      })
    }

    function hO(ss) {
      let {
        controller: Cs
      } = ss;
      const ts = (0, fo.g)(Bk, Cs.getSnapshot()),
        {
          t: ks
        } = (0, qo.F)(),
        os = ts.chip;
      if (!ts.enabled || null === os) return null;
      const Es = ks("skyblockGame:tideChartsChipLabel", {
        island: os.islandName,
        lit: String(os.lit),
        ink: String(os.ink)
      });
      return (0, Ho.jsx)(zo.d, {
        placement: "statBars",
        children: (0, Ho.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: Po()("SkyblockTideChartsChip", ts.open && "Open", null !== os.pictureName && "Complete"),
          "aria-label": Es,
          title: Es,
          onMouseDown: ss => {
            ss.preventDefault()
          },
          onClick: Cs.toggle,
          children: [(0, Ho.jsx)(zO, {
            chart: os,
            showHere: !1,
            className: "Mini"
          }), (0, Ho.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [os.lit, "/", os.ink]
          })]
        })
      })
    }

    function pO(ss) {
      let {
        controller: Cs
      } = ss;
      const ts = (0, fo.g)(Bk, Cs.getSnapshot()),
        {
          t: ks
        } = (0, qo.F)(),
        os = Go(),
        Es = ts.card;
      return ts.enabled && null !== Es ? (0, Ho.jsx)(no.c, {
        show: ts.open,
        close: Cs.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Ho.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: os,
          onKeyDown: Vo,
          children: [(0, Ho.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, Ho.jsxs)("div", {
              children: [(0, Ho.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: ks("skyblockGame:tideChartsTitle")
              }), (0, Ho.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: ks("skyblockGame:tideChartsIntro")
              })]
            }), (0, Ho.jsx)(vo.e, {
              padIgnore: !0,
              ariaLabel: ks("skyblockGame:tideChartsClose"),
              onClick: Cs.dismiss
            })]
          }), ts.tabs.length > 1 && (0, Ho.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": ks("skyblockGame:tideChartsIslands"),
            children: ts.tabs.map((ss => (0, Ho.jsx)("button", {
              type: "button",
              className: Po()("SkyblockTideChartsTab", ss.selected && "Selected"),
              "aria-pressed": ss.selected,
              onClick: () => {
                Cs.Uq(ss.island)
              },
              children: ss.name
            }, ss.island)))
          }), (0, Ho.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, Ho.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": Es.gridLabel,
              children: (0, Ho.jsx)(zO, {
                chart: Es,
                showHere: !0,
                className: "Large"
              })
            }), (0, Ho.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, Ho.jsx)("h3", {
                children: Es.islandName
              }), (0, Ho.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: Es.litText
              }), null === Es.pictureName ? (0, Ho.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: ks("skyblockGame:tideChartsPictureHidden")
              }) : (0, Ho.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: ks("skyblockGame:tideChartsPictureRevealed", {
                  picture: Es.pictureName
                })
              }, Es.pictureName), (0, Ho.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, Ho.jsxs)("li", {
                  children: [(0, Ho.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), ks("skyblockGame:tideChartsLegendLit")]
                }), (0, Ho.jsxs)("li", {
                  children: [(0, Ho.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), ks("skyblockGame:tideChartsLegendClear")]
                }), null !== Es.hereCell && (0, Ho.jsxs)("li", {
                  children: [(0, Ho.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), ks("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, Ho.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, Ho.jsx)("span", {
                  children: ts.turnsText
                }), (0, Ho.jsx)("span", {
                  children: ts.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function xO(ss) {
      var Cs;
      let {
        controller: ts
      } = ss;
      const {
        selectedLanguage: ks
      } = (0, qo.F)(), os = ks.code;
      (0, vs.useEffect)((() => {
        ts.setTranslator(((ss, Cs) => (0, qo.z)(os, ss, Cs)), os, ((ss, Cs) => (0, qo.v)(os, ss, Cs)))
      }), [ts, os]);
      const Es = (0, fo.g)(ps, ts.map.getSnapshot()),
        {
          openInGameMenuName: Ps
        } = (0, Oo.j)(["openInGameMenuName"]);
      return (0, Ho.jsxs)(Ho.Fragment, {
        children: [(0, Ho.jsx)(gP, {
          controller: ts.quests,
          display: ts.navigation.display
        }), Es.enabled && !Ps && (0, Ho.jsx)(Lo, {
          controller: ts.navigation
        }), (0, Ho.jsx)(To, {
          controller: ts,
          minimap: Es.enabled && (null === (Cs = Es.presentation) || void 0 === Cs ? void 0 : Cs.minimap) && (0, Ho.jsx)(Ro, {
            view: Es.presentation.minimap,
            navigation: ts.navigation,
            controller: ts.map
          }),
          children: (0, Ho.jsx)(Jo, {
            controller: ts.quests,
            surface: "hud"
          })
        }), (0, Ho.jsx)(KP, {
          controller: ts.navigation
        }), (0, Ho.jsx)(yP, {
          controller: ts.portalTransit
        }), (0, Ho.jsx)(eP, {
          controller: ts.dailyReward
        }), (0, Ho.jsx)(kO, {
          controller: ts.mailbox
        }), (0, Ho.jsx)(oO, {
          controller: ts.magmaward
        }), (0, Ho.jsx)(EO, {
          controller: ts.glowtide
        }), (0, Ho.jsx)(eE, {
          controller: ts.passage
        }), (0, Ho.jsx)(hO, {
          controller: ts.tideCharts
        }), (0, Ho.jsx)(PO, {
          controller: ts.glowMeter
        }), (0, Ho.jsx)(OP, {
          controller: ts.reachLog
        }), (0, Ho.jsx)(OO, {
          controller: ts.hushWait
        }), (0, Ho.jsx)(kP, {
          controller: ts.lampLight
        }), (0, Ho.jsx)(go, {
          controller: ts.skills,
          surface: "hud"
        })]
      })
    }

    function DO(ss) {
      let {
        controller: Cs
      } = ss;
      return (0, Ho.jsxs)(Ho.Fragment, {
        children: [(0, Ho.jsx)(Ko, {
          controller: Cs.map,
          navigation: Cs.navigation
        }), (0, Ho.jsx)(go, {
          controller: Cs.skills,
          surface: "menu"
        }), (0, Ho.jsx)(Jo, {
          controller: Cs.quests,
          surface: "menu"
        }), (0, Ho.jsx)(VE, {
          controller: Cs.dungeons
        }), (0, Ho.jsx)(FE, {
          controller: Cs.collections
        }), (0, Ho.jsx)(cE, {
          controller: Cs.questGraph
        }), (0, Ho.jsx)(UE, {
          controller: Cs.forge
        }), (0, Ho.jsx)(YE, {
          controller: Cs.smuggler
        }), (0, Ho.jsx)(EP, {
          controller: Cs.keepersChair,
          lampLight: Cs.lampLight
        }), (0, Ho.jsx)(aP, {
          controller: Cs.reachLog,
          regulars: Cs.regulars,
          hiddenWaters: Cs.hiddenWaters
        }), (0, Ho.jsx)(xP, {
          controller: Cs.regulars
        }), (0, Ho.jsx)(mE, {
          controller: Cs.passage
        }), (0, Ho.jsx)(pO, {
          controller: Cs.tideCharts
        }), (0, Ho.jsx)(bP, {
          controller: Cs.dialogue
        }), (0, Ho.jsx)(cP, {
          controller: Cs.autographs
        })]
      })
    }
    var qO = ts(39381);
    const fO = yt + It;

    function HO(ss, Cs) {
      const ts = [{
        sound: "rpgKnifeSlice1",
        beat: yt,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: yt,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: yt,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: yt,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: yt,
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
        Uq: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: fO + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        Uq: !0,
        beat: fO + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: fO + 60,
        lead: 180,
        volume: .5 + .06 * ss,
        rate: .82 + .07 * ss
      }];
      return ss >= 4 && ts.push({
        sound: "exp_levelup",
        beat: fO + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), Cs && ts.push({
        sound: "trumpetFlare",
        beat: fO + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), ts.push({
        sound: "harp_pling",
        beat: Wt,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), ts
    }
    class TO {
      constructor(ss) {
        this.deps = ss, this.pending = new Map, this.localHook = null
      }
      hookWaiting(ss, Cs) {
        this.pending.delete(ss);
        const ts = this.deps.now();
        if (null === Cs) {
          var ks;
          if ((null === (ks = this.localHook) || void 0 === ks ? void 0 : ks.hookId) === ss) {
            const ss = ts >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(ss)
          }
          return
        }
        const os = ts + Cs;
        this.settle(ss, os) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(ss, {
          untilMs: ts + 1e3,
          biteAtMs: os
        }))
      }
      getLocalHook() {
        var ss, Cs;
        return null !== (ss = null === (Cs = this.localHook) || void 0 === Cs ? void 0 : Cs.hookId) && void 0 !== ss ? ss : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const ss = this.deps.now();
        for (const [Cs, {
            untilMs: ts,
            biteAtMs: ks
          }] of this.pending)(this.settle(Cs, ks) || ss > ts) && this.pending.delete(Cs)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(ss, Cs) {
        const ts = this.deps.getLineOwner(ss);
        if (null === ts) return !1;
        if (!this.deps.isLocalPlayer(ts)) return !0;
        if (this.localHook = {
            hookId: ss,
            biteAtMs: Cs
          }, !this.deps.isHushWaiting()) {
          const [Cs, ts] = this.deps.getHookPosition(ss);
          this.deps.onCastLanded(Cs, ts)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var MO = ts(3402);
    const wO = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      XO = {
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
    class AO {
      constructor(ss) {
        this.deps = ss, this.tell = null
      }
      receiveTell(ss) {
        let {
          biteTellTier: Cs
        } = ss;
        this.tell = {
          tier: Cs,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(ss) {
        const Cs = this.tell;
        if (this.tell = null, !ss) return;
        const ts = null !== Cs && this.deps.now() - Cs.atMs <= 3e3 ? Cs.tier : 0;
        this.deps.vibrate(wO[ts])
      }
      burstAtHook() {
        const ss = this.tell,
          Cs = this.deps.getLocalHookPosition();
        null === ss || ss.burst || null === Cs || (ss.burst = !0, this.deps.playParticles(function(ss, Cs) {
          let [ts, ks, os] = Cs;
          const {
            count: Es,
            rise: Ps,
            colour: Os
          } = XO[ss], [zs, hs, ps] = Os;
          return {
            texture: "glint",
            pos1: [ts - .3, ks, os - .3],
            pos2: [ts + .3, ks + .2, os + .3],
            dir1: [-.6, Ps, -.6],
            dir2: [.6, 1.4 * Ps, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: Es,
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
              minColor: [zs, hs, ps, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [zs, hs, ps, 0],
              maxColor: [zs, hs, ps, 0]
            }],
            blendMode: MO.g.Add,
            hideDist: 48
          }
        }(ss.tier, Cs)))
      }
    }
    var SO = ts(1464),
      uO = ts(2354),
      nO = ts(21),
      vO = ts(41839),
      lO = ts(831);
    const VO = lO.f.yM * lO.f.playerEyeToHeightRatio;
    class GO {
      constructor(ss) {
        this.host = ss, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      sD(ss) {
        this.lava = ss, this.nextUpdateAt = 0
      }
      kD() {
        var ss;
        const Cs = this.host.now();
        if (Cs < this.nextUpdateAt) return;
        this.nextUpdateAt = Cs + 250;
        const ts = this.host.playerPosition(),
          ks = ts && this.findNearest([ts[0], ts[1] + VO, ts[2]]);
        if (!ks || ks.distance >= 40) return void this.stop();
        const os = .5 * Math.min(1, (40 - ks.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(os) : this.loop = this.host.play("lavaFlow", os, ks.position, 40 + VO, 9, !0), null === (ss = this.loop) || void 0 === ss || ss.setPosition(ks.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var ss;
        null === (ss = this.loop) || void 0 === ss || ss.stop(), this.loop = null
      }
      findNearest(ss) {
        let Cs = -1,
          ts = 1 / 0;
        for (let ks = 0; ks < this.lava.length; ks += 3) {
          const os = this.lava[ks] - ss[0],
            Es = this.lava[ks + 1] - ss[1],
            Ps = this.lava[ks + 2] - ss[2],
            Os = os * os + Es * Es + Ps * Ps;
          Os < ts && (ts = Os, Cs = ks)
        }
        return Cs < 0 ? null : {
          position: [this.lava[Cs], this.lava[Cs + 1], this.lava[Cs + 2]],
          distance: Math.sqrt(ts)
        }
      }
    }
    var aO = ts(2472),
      FO = ts(41845);
    const BO = {
      "Grey Portal": "Gray"
    };
    for (const UO of Ds.ed) BO[`${UO} Portal`] = UO;
    const bO = Object.keys(BO),
      cO = Object.fromEntries(bO.map((ss => [ss, (0, Ds._)(Ds.I[`${(0,Ds.Xe)(BO[ss])}Team`])])));
    Object.fromEntries(bO.map((ss => [ss, Ds.I[`${(0,Ds.Xe)(BO[ss])}UiText`]])));
    class KO {
      constructor(ss, Cs) {
        this.presentation = ss, this.portal = Cs, this.unlocked = void 0
      }
      sD(ss) {
        const Cs = !1 === this.unlocked && ss;
        this.unlocked = ss, this.kD();
        const {
          min: ts,
          max: ks,
          unlockedBlock: os
        } = this.portal;
        if (Cs && this.presentation.hasChunk(...ts)) {
          const [ss, Cs, Es] = cO[os];
          this.presentation.playParticles({
            pos1: [...ts],
            pos2: ks.map((ss => ss + 1)),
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
              minColor: [ss, Cs, Es, 1],
              maxColor: [Math.min(255, ss + 55), Math.min(255, Cs + 55), Math.min(255, Es + 90), 1]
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
      kD() {
        var ss;
        const Cs = this.unlocked ? this.portal.unlockedBlock : null !== (ss = this.portal.lockedBlock) && void 0 !== ss ? ss : "Light Gray Portal",
          {
            min: ts,
            max: ks
          } = this.portal;
        for (let os = ts[0]; os <= ks[0]; os++)
          for (let ss = ts[1]; ss <= ks[1]; ss++)
            for (let Es = ts[2]; Es <= ks[2]; Es++) this.presentation.hasChunk(os, ss, Es) && this.presentation.Av(os, ss, Es) !== Cs && this.presentation.OM(os, ss, Es, Cs)
      }
    }
    var RO = ts(41714);
    ts(41695);
    const LO = {
        farming_1: {
          raises: ss => "NPC" === ss.type && "chef" === ss.variation,
          rise: .4
        },
        fishing_1: {
          raises: ss => "Draugr Warper" === ss.type,
          rise: .4
        }
      },
      gO = (ss, Cs, ts, ks) => {
        let {
          localPlayerId: Es
        } = ks;
        const Ps = new oo({
          translate: (ss, Cs) => (0, qo.z)(SO.g.get().getCurrentLanguageCode(), ss, Cs),
          translateWithIcons: (ss, Cs) => (0, qo.v)(SO.g.get().getCurrentLanguageCode(), ss, Cs),
          setMenuOpen: ss => {
            ss ? (0, Is.F)() : (0, Is.o)()
          },
          dismissMenu: Is.r,
          publishSkills: ss => {
            Ys.j.vx(ZC, ss, !0)
          },
          publishQuests: ss => {
            Ys.j.vx(YC, ss, !0)
          },
          publishQuestNotification: ss => {
            Ys.j.vx(dC, ss, !0)
          },
          publishDungeons: ss => {
            Ys.j.vx(mC, ss, !0)
          },
          publishCollections: ss => {
            Ys.j.vx(Xt, ss, !0)
          },
          publishMap: ss => {
            Ys.j.vx(ps, ss, !0)
          },
          publishHud: ss => {
            Ys.j.vx(Co, ss, !0)
          },
          publishPortalTransit: ss => {
            Ys.j.vx(St, ss, !0)
          },
          isLoadingScreenUp: () => Oo.c.get("loadingOverlayVisible"),
          publishDailyReward: ss => {
            Ys.j.vx(vt, ss, !0)
          },
          publishMailbox: ss => {
            Ys.j.vx(Bt, ss, !0)
          },
          publishQuestGraph: ss => {
            Ys.j.vx(ct, ss, !0)
          },
          publishForge: ss => {
            Ys.j.vx(sk, ss, !0)
          },
          publishSmuggler: ss => {
            Ys.j.vx(kk, ss, !0)
          },
          publishKeepersChair: ss => {
            Ys.j.vx(Dk, ss, !0)
          },
          publishReachLog: ss => {
            Ys.j.vx(fk, ss, !0)
          },
          publishLampLight: ss => {
            Ys.j.vx(Ak, ss, !0)
          },
          publishMagmaward: ss => {
            Ys.j.vx(uk, ss, !0)
          },
          publishGlowtide: ss => {
            Ys.j.vx(vk, ss, !0)
          },
          publishGlowMeter: ss => {
            Ys.j.vx(Vk, ss, !0)
          },
          publishHushWait: ss => {
            Ys.j.vx(ak, ss, !0)
          },
          publishPassage: ss => {
            Ys.j.vx(Ok, ss, !0)
          },
          publishTideCharts: ss => {
            Ys.j.vx(Bk, ss, !0)
          },
          publishRegulars: ss => {
            Ys.j.vx(yk, ss, !0)
          },
          publishHiddenWaters: ss => {
            Ys.j.vx(Qk, ss, !0)
          },
          publishDialogue: ss => {
            Ys.j.vx(Ik, ss, !0)
          },
          publishAutographs: ss => {
            Ys.j.vx(mk, ss, !0)
          },
          onDailyRewardStarted: ss => {
            Bs.playSound(Es, ss.day === Vs ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (ss, Cs) => {
            Bs.playSound(Es, "exp_collect", .35, 1 + .6 * ss / (Cs - 1)), Ys.j.vx(lt, ss === Cs - 1)
          },
          onDailyRewardItemLanded: ss => {
            Bs.playSound(Es, "pickUp", .6, 1 + .15 * ss)
          },
          onMailboxStarted: () => {
            Bs.playSound(Es, "rpgMetalClick", .6, 1), Bs.playSound(Es, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            Bs.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: nO.m,
          requestTracking: ss => {
            Bs.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: ss
            })
          },
          requestDungeonEnter: (ss, Cs) => {
            Bs.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: ss,
              dungeonEnterDifficulty: Cs
            })
          },
          requestQuestJump: ss => {
            Bs.sendMessageToServer(cs, {
              devQuestsAction: "jump",
              devQuestsQuestId: ss
            })
          },
          requestQuestArrive: (ss, Cs) => {
            Bs.sendMessageToServer(cs, {
              devQuestsAction: "arrive",
              devQuestsQuestId: ss,
              devQuestsCompletes: Cs
            })
          },
          requestForge: ss => {
            let {
              blade: Cs,
              guard: ts,
              handle: ks
            } = ss;
            Bs.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: Cs,
              forgeGuard: ts,
              forgeHandle: ks
            })
          },
          requestDialogue: () => {
            Bs.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (ss, Cs) => {
            Bs.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: ss,
              smugglerSlot: Cs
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
        let Os, zs, hs, xs, qs, fs, Xs, As, Ss, us, ls, Gs, Fs, Bs, bs = null;
        const Ks = LO[null !== ts && void 0 !== ts ? ts : ""],
          Us = (ss, Cs) => {
            null !== Ks && void 0 !== Ks && Ks.raises(Cs) && Bs.setNametagOffset(ss, Ks.rise)
          },
          is = new AO({
            getLocalHookPosition: () => {
              const ss = rs.getLocalHook();
              return null !== ss && Bs.checkValid(ss) ? Bs.cV(ss) : null
            },
            playParticles: ss => {
              Bs.playParticleEffect(ss)
            },
            vibrate: ss => {
              ds.e.play("fishBite", ss)
            },
            now: () => performance.now()
          }),
          rs = new TO({
            getLineOwner: ss => Bs.checkValid(ss) ? Bs.getLineOwner(ss) : null,
            isLocalPlayer: ss => Bs.isLocalPlayer(ss),
            getHookPosition: ss => {
              const [Cs, , ts] = Bs.cV(ss);
              return [Cs, ts]
            },
            isHushWaiting: () => {
              var ss;
              return "waiting" === (null === (ss = Ps.hushWait.getSnapshot()) || void 0 === ss ? void 0 : ss.phase)
            },
            onCastLanded: (ss, Cs) => {
              Ps.tideCharts.castLanded(ss, Cs)
            },
            onLocalHookSettled: () => {
              is.onLocalHookSettled()
            },
            onLocalWaitEnded: ss => {
              is.onLocalWaitEnded(ss)
            },
            now: () => performance.now()
          }),
          es = new GO({
            now: () => performance.now(),
            playerPosition: () => Bs.checkValid(Es) ? Bs.cV(Es) : null,
            play: (ss, Cs, ts, ks, os, Ps) => Bs.playSound(Es, ss, Cs, 1, {
              TP: ts,
              maxHearDist: ks,
              refDistance: os
            }, Ps)
          }),
          Ns = new Map;
        let ms;
        return {
          onCreate: ss => {
            Bs = ss, bs = new FO.SkyblockEntityFacing(ss, Ks ? Us : null), Ps.portalTransit.resumeArrival(null !== ts && void 0 !== ts ? ts : null), (null !== ts && void 0 !== ts ? ts : os) === os && (ms = Ys.j.subscribe("toggleMenu", (ss => {
              "inventory|Workbench" === ss && "cross_to_hub" === Ps.quests.getTrackedQuestId() && Bs.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [ks, os] of Object.entries(null !== (Cs = Rs[null !== ts && void 0 !== ts ? ts : ""]) && void 0 !== Cs ? Cs : {})) {
              var Cs;
              Ns.set(ks, new KO({
                hasChunk: (Cs, ts, ks) => ss.isBlockInLoadedChunk(Cs, ts, ks),
                Av: (Cs, ts, ks) => ss.blockIdToBlockName(ss.getBlockId(Cs, ts, ks)),
                OM: (Cs, ts, ks, os) => {
                  ss.OM(Cs, ts, ks, os)
                },
                playParticles: Cs => {
                  ss.playParticleEffect(Cs)
                }
              }, os))
            }
            Fs = (0, aO.h)((ss => (0, GC.f)(ss) ? (0, GC.c)(ss) : null)), Ps.resolveItemName = (Cs, ts) => {
              const ks = ss.getItemStat(Es, Cs, "displayName");
              return ks && "object" === typeof ks && "translationKey" in ks ? ts(ks.translationKey, (0, qo.s)(ks.params, uO.c.shown)) : "string" === typeof ks ? ts(ks) : Cs
            }, Ps.quests.notifications.onShown = ss => {
              "quest" === ss ? Bs.playSound(Es, "magicAccent1", 1, 1) : "skillLevel" === ss ? Bs.playSound(Es, "magicAccent1", 1, .6) : "landmark" === ss ? Bs.playSound(Es, "trumpetFlare", 1, .6) : "npcNote" === ss ? Bs.playSound(Es, "magicAccent2", .8, 1.1) : "started" === ss ? Bs.playSound(Es, (0, qO.f)("bigDrumSwish"), 1, 1) : Bs.playSound(Es, (0, qO.f)("rpgHandleSmallLeather"), 1, 1)
            }, Ps.forge.onPartSelected = () => {
              Bs.playSound(Es, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, Ps.forge.onOpened = () => {
              ! function(ss) {
                ss.preloadSounds(HO(4, !0).map((ss => ss.sound)))
              }(ss)
            }, Ps.forge.onForgeStarted = (Cs, ts, ks) => function(ss, Cs, ts, ks, os) {
              const Es = [],
                Ps = [],
                Os = ts => {
                  const ks = ss.playSound(Cs, ts.Uq ? (0, qO.f)(ts.sound) : ts.sound, ts.volume, ts.rate);
                  ks && (Ps.push(ks), void 0 !== ts.cutAfter && Es.push(setTimeout((() => {
                    ks.fade(ks.getVolume(), 0, 300)
                  }), ts.cutAfter)))
                };
              for (const zs of HO(ts, ks)) os ? Es.push(setTimeout((() => {
                Os(zs)
              }), Math.max(0, zs.beat - zs.lead / zs.rate))) : zs.beat !== yt && "magicAccent2" !== zs.sound && "trumpetFlare" !== zs.sound || Os(zs);
              return () => {
                for (const ss of Es) clearTimeout(ss);
                for (const ss of Ps) ss.fade(ss.getVolume(), 0, 120)
              }
            }(ss, Es, Cs, ts, ks), Ps.smuggler.onBought = () => {
              (0, vO.e)(Bs, Es)
            }, Ps.compass.register(new Hs(Ps.map, !0)), Ps.compass.register(new Hs(Ps.map, !1)), Ps.compass.register(new Ms(Ps.map)), Ps.compass.register(new ws((() => Ps.quests.getSnapshot().compassTarget)));
            for (const ts of ["enemy", "npc"]) Ps.compass.register(new Ts(Ps.map, ts, (Cs => ss.checkValid(Cs) ? ss.cV(Cs) : void 0), (Cs => ss.isAlive(Cs))))
          },
          onAfterRender: (ss, Cs) => {
            const ts = Bs.checkValid(Es) ? Bs.cV(Es) : null;
            Ps.navigation.afterRender(ts, performance.now(), Cs), Ps.glowtide.afterRender(ts, Cs.cameraHeading), Ps.tideCharts.afterRender(ts), rs.afterRender()
          },
          onClose: () => {
            var ss, Cs, ts, ks, os, Es, ps, Ds, fs, Hs, Ts, Ms, ws, ns, vs;
            ms && Ys.j.unsubscribe(ms), null === (ss = Fs) || void 0 === ss || ss(), es.dispose(), null === (Cs = bs) || void 0 === Cs || Cs.dispose(), rs.dispose(), Ps.dispose(), null === (ts = Os) || void 0 === ts || ts(), null === (ks = zs) || void 0 === ks || ks(), null === (os = hs) || void 0 === os || os(), null === (Es = xs) || void 0 === Es || Es(), null === (ps = qs) || void 0 === ps || ps(), null === (Ds = Xs) || void 0 === Ds || Ds(), null === (fs = undefined) || void 0 === fs || fs(), null === (Hs = As) || void 0 === Hs || Hs(), null === (Ts = Ss) || void 0 === Ts || Ts(), null === (Ms = us) || void 0 === Ms || Ms(), null === (ws = ls) || void 0 === ws || ws(), null === (ns = undefined) || void 0 === ns || ns(), null === (vs = Gs) || void 0 === vs || vs()
          },
          onPlayerChangeBlock: (ss, Cs, ks, os, Os, zs) => {
            if (ss === Es && "Air" === zs) {
              const ss = Bs.getClientOption(Es, "creative");
              Ps.skills.predictBlock([Cs, ks, os], Os, ss);
              const zs = function(ss, Cs) {
                  if ("hub" === Cs || "farming_1" === Cs || "mining_1" === Cs) return !ys.has(ss) || "hub" !== Cs && "mining_1" !== Cs ? Object.hasOwn(gs, ss) ? gs[ss] : void 0 : Ls
                }(Os, ts),
                hs = ("hub" === ts || "mining_1" === ts) && (Ds.Sd.some((ss => ss === Os)) || Object.hasOwn(Ws, Os) || "mining_1" === ts && "Block of Coal" === Os);
              ss || void 0 === zs && !hs || Bs.OM(Cs, ks, os, null !== zs && void 0 !== zs ? zs : Ls)
            }
          },
          onPlayerAttackEntity: (ss, Cs) => {
            if (ss !== Es || "Player" !== Bs.getEntityType(Cs)) return;
            const [ts, ks, os] = Bs.cV(Cs);
            Bs.burstParticlePreset("critical", [ts, ks + 1, os], 10)
          },
          onChangeBlockFail: ss => {
            for (const {
                zt: Cs
              }
              of ss) Ps.skills.rejectBlock(Cs)
          },
          onReceivedMessageFromServer: (ss, Cs) => {
            if ("skyblockGatedPortal" === ss) {
              var ts;
              const [ss, ks] = Cs;
              return void(null === (ts = Ns.get(ss)) || void 0 === ts || ts.sD(ks))
            }
            if ("skyblockDailyReward" === ss) return void Ps.dailyReward.sD(Cs);
            if ("skyblockMailbox" === ss) return void Ps.mailbox.sD(Cs);
            if ("skyblockPortalTransit" === ss) return void Ps.portalTransit.sD(Cs);
            if ("skyblockLava" === ss) return void es.sD(Cs);
            if ("skyblockForge" === ss) return void Ps.forge.sD(Cs);
            if ("skyblockMagmaward" === ss) return void Ps.magmaward.sD(Cs);
            if ("skyblockGlowtide" === ss) return void Ps.glowtide.sD(Cs);
            if ("skyblockGlowMeter" === ss) return void Ps.glowMeter.sD(Cs);
            if ("skyblockHushWait" === ss) return void Ps.hushWait.sD(Cs);
            if ("skyblockPassage" === ss) {
              const ss = Cs;
              return Ps.passage.sD(ss), Ps.reachLog.receivePassagePhase(ss.passagePhase), us ??= (0, ns.x)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: Ps.passage.show
              }), void Ps.keepersChair.receivePassage({
                keepersChairPassagePhase: ss.passagePhase,
                keepersChairPassageNextPhase: ss.passageNextPhase,
                keepersChairPassageTurnsInMs: ss.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === ss) {
              const ss = Cs;
              return Ps.tideCharts.sD(ss), void(ss.tideCharts.length > 0 && (ls ??= (0, ns.x)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: Ps.tideCharts.show
              })))
            }
            if (ss === Zs.F) {
              var ks;
              const {
                hookId: ss,
                waiting: ts
              } = Cs;
              return void rs.hookWaiting(ss, null !== (ks = null === ts || void 0 === ts ? void 0 : ts.remainingMs) && void 0 !== ks ? ks : null)
            }
            if ("skyblockBiteTell" === ss) return void is.receiveTell(Cs);
            if ("skyblockSmuggler" === ss) return void Ps.smuggler.sD(Cs);
            if ("skyblockKeepersChair" === ss) return Ps.keepersChair.sD(Cs), void Ps.lampLight.setAtChair(Ps.keepersChair.isAtChair());
            if ("skyblockLampLight" === ss) {
              const ss = Cs;
              var os;
              if (Ps.lampLight.sD(ss), ss.lampLightReleasing) Ss ??= (0, ns.x)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  Ps.lampLight.setRelease(!1)
                }
              });
              else null === (os = Ss) || void 0 === os || os(), Ss = void 0;
              return
            }
            if ("skyblockRegulars" === ss) return void Ps.regulars.sD(Cs);
            if ("skyblockHiddenWaters" === ss) return void Ps.hiddenWaters.sD(Cs);
            if ("skyblockReachLog" === ss) return Ps.reachLog.sD(Cs), void(As ??= (0, ns.x)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: Tk
              },
              onClick: Ps.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === ss) {
              for (const [ss, ts, ks, os] of Cs) Bs.OM(ss, ts, ks, os);
              return
            }
            if ("skyblockHud" === ss) Ps.receiveHud(Cs);
            else if ("skyblockMap" === ss) Ps.map.sD(Cs);
            else if (ss === Qs.g) Ps.skills.sD(Cs);
            else if (ss === as && "dialogue" === Cs.kind) Ps.dialogue.sD(Cs);
            else if (ss === as) Ps.quests.sD(Cs);
            else if ("skyblockDungeons" === ss) Ps.dungeons.sD(Cs);
            else if ("sbCollections" === ss) Ps.collections.sD(Cs);
            else if ("skyblockQuestGraph" === ss) Ps.questGraph.sD(Cs);
            else {
              if ("skyblockAutographs" !== ss) return;
              Ps.autographs.sD(Cs)
            }
            if (!zs && Ps.map.getSnapshot().enabled) {
              const ss = (0, ns.x)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: Ps.map.show
                }),
                Cs = (0, Is.L)(Ps.map.show);
              zs = () => {
                ss(), Cs()
              }
            }!hs && Ps.skills.getSnapshot().enabled && (hs = (0, ns.x)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: Ps.skills.show
            })), !Xs && Ps.collections.getSnapshot().enabled && (Xs = (0, ns.x)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: Ps.collections.show
            })), !xs && Ps.quests.getSnapshot().enabled && (xs = (0, ns.x)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: Ps.quests.show
            })), !Gs && Ps.autographs.getSnapshot().enabled && (Gs = (0, ns.x)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: Ps.autographs.show
            }));
            const Es = Ps.dungeons.getSnapshot().enabled;
            var ps;
            (hs || xs || Es) && fs !== Es && (fs = Es, null === (ps = qs) || void 0 === ps || ps(), qs = (0, ns.x)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: RO
              },
              disabled: !Es,
              panel: !0,
              onClick: Ps.dungeons.show
            }));
            Os || (Os = (0, Is.S)((0, vs.createElement)(xO, {
              controller: Ps
            }), {
              content: (0, vs.createElement)(DO, {
                controller: Ps
              }),
              onClose: Ps.close
            }))
          },
          kD: () => {
            var ss;
            for (const Cs of Ns.values()) Cs.kD();
            es.kD(), null === (ss = bs) || void 0 === ss || ss.kD(), Ps.skills.kD(), Ps.quests.kD(), Ps.dailyReward.kD(), Ps.mailbox.kD(), Ps.map.kD()
          }
        }
      }
  },
  41670: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es,
      d: () => os
    });
    var ks = ts(404);
    const os = (0, ks._b)([0, 0, -1]),
      Es = [{
        name: "S",
        bearing: (0, ks._b)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, ks._b)([-1, 0, 0])
      }, {
        name: "N",
        bearing: os
      }, {
        name: "W",
        bearing: (0, ks._b)([1, 0, 0])
      }]
  },
  41664: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os,
      g: () => Es
    });
    var ks = ts(41670);

    function os(ss, Cs, ts) {
      return [100 * (ts.mapMaxX - ss) / (ts.mapMaxX - ts.mapMinX), 100 * (Cs - ts.mapMinZ) / (ts.mapMaxZ - ts.mapMinZ)]
    }

    function Es(ss, Cs, ts, Es) {
      const [Ps, Os] = os(ss, Cs, Es), zs = ks.d - ts;
      return {
        rotation: zs,
        transform: `rotate(${zs}rad) translate(-${Ps}%, -${Os}%)`
      }
    }
  },
  39272: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => os,
      g: () => ks
    });
    const ks = "skyblockSkills",
      os = "skills_test_gym"
  },
  41726: (ss, Cs, ts) => {
    var ks = {
      "./combat_1.png": 41734,
      "./dungeon_crumbling_crypt.png": 41738,
      "./dungeon_frozen_hollow.png": 41742,
      "./dungeon_wildwood_grove.png": 41750,
      "./dungeons.png": 41756,
      "./farming_1.png": 41765,
      "./fishing_1.png": 41770,
      "./hub.png": 41775,
      "./island.png": 41782,
      "./mining_1.png": 41785,
      "./mining_1_bridge.png": 41793,
      "./mining_1_gallery.png": 41801,
      "./mining_1_hollow.png": 41807,
      "./mining_1_village.png": 41813
    };

    function os(ss) {
      var Cs = Es(ss);
      return ts(Cs)
    }

    function Es(ss) {
      if (!ts.o(ks, ss)) {
        var Cs = new Error("Cannot find module '" + ss + "'");
        throw Cs.code = "MODULE_NOT_FOUND", Cs
      }
      return ks[ss]
    }
    os.keys = function() {
      return Object.keys(ks)
    }, os.resolve = Es, ss.exports = os, os.id = 41726
  },
  41734: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  41738: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  41742: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  41750: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  41756: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  41765: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  41770: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  41775: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  41782: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  41785: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  41793: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  41801: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  41807: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  41813: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);