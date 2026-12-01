export const id = 265;
export const ids = [63, 265];
export const modules = {
  40987: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr,
      f: () => Kr
    });
    const pr = new WeakMap;

    function sr(rr, Lr) {
      return pr.set(rr, Lr), rr
    }

    function Kr(rr) {
      var Lr;
      return null !== (Lr = pr.get(rr)) && void 0 !== Lr ? Lr : null
    }
  },
  40816: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr
    });
    class pr {
      constructor(rr, Lr, tr) {
        this.qN = rr, this.beforeOpen = Lr, this.afterClose = tr, this.open = !1, this.oB = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.oB && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(rr) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(rr)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.oB = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.oB || (this.snapshot = this.buildSnapshot(), this.qN(this.snapshot))
      }
    }
  },
  41006: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      SkyblockEntityFacing: () => br,
      needsSkyblockEntityFacing: () => Cr
    });
    var pr = tr(667),
      sr = tr(3190),
      Kr = tr(41008);

    function Cr(rr, Lr) {
      if (rr.metaInfo === pr.e || "Iron Guardian" === rr.type || "Gold Guardian" === rr.type) return !0;
      if ("Pig" === rr.type) return "sitting" === rr.pose;
      if ("Person" !== rr.meshKind || void 0 === rr.meshOpts) return !1;
      let tr = null === Lr || void 0 === Lr ? void 0 : Lr.get(rr.meshOpts);
      if (void 0 === tr) {
        var Kr, Cr;
        const pr = (0, sr.h)(rr);
        tr = !1, "pig_napoleon" === (null === pr || void 0 === pr || null === (Kr = pr.opts.textures) || void 0 === Kr ? void 0 : Kr.head) ? tr = !0 : "npc_pig_head" === (null === pr || void 0 === pr || null === (Cr = pr.opts.textures) || void 0 === Cr ? void 0 : Cr.head) && (tr = "sitting" === pr.opts.pose || "sitting"), Lr && (Lr.size >= 256 && Lr.clear(), Lr.set(rr.meshOpts, tr))
      }
      return "sitting" === tr ? "sitting" === rr.pose : tr
    }(0, Kr.g)("skyblock", ((rr, Lr) => {
      Lr.setFacingTolerance(Cr(rr) ? 0 : null)
    }));
    class br {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = rr, this.alsoVisit = Lr, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = rr => {
          var Lr;
          const tr = this.api.getEntityInfo(rr);
          tr && (Cr(tr, this.meshFacingCache) && (this.api.setFacingTolerance(rr, 0), this.nextFacing.add(rr)), null === (Lr = this.alsoVisit) || void 0 === Lr || Lr.call(this, rr, tr))
        }
      }
      ON() {
        const {
          api: rr
        } = this, Lr = this.nextFacing;
        rr.forEachEntity(this.visit);
        for (const tr of this.facing) Lr.has(tr) || rr.setFacingTolerance(tr, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = Lr
      }
      dispose() {
        for (const rr of this.facing) this.api.setFacingTolerance(rr, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  40803: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => Pb
    });
    const pr = "island";
    var sr = tr(40806);

    function Kr(rr, Lr, tr) {
      const Kr = "local" === Lr,
        br = rr.background,
        kr = Lr => br ? (0, sr.b)(Lr[0] - rr.mapOrigin[0], Lr[2] - rr.mapOrigin[2], br.bounds) : [50, 50],
        Sr = (rr.insideDungeon ? [] : rr.landmarks).map((rr => {
          var Lr, pr;
          return {
            id: rr.id,
            name: tr(rr.visited && rr.nameKey ? null !== (Lr = rr.mapLabelKey) && void 0 !== Lr ? Lr : rr.nameKey : "skyblockGame:mapUnknown"),
            icon: rr.visited && null !== (pr = rr.icon) && void 0 !== pr ? pr : "unknown",
            visited: rr.visited,
            current: !1,
            position: kr(rr.position),
            travelKind: "landmark",
            travelId: rr.id
          }
        })),
        Rr = rr.zones.map((Lr => {
          var pr;
          return {
            id: Lr.id,
            name: tr(Lr.visited && Lr.nameKey ? Lr.nameKey : "skyblockGame:mapUnknown"),
            icon: Lr.visited && null !== (pr = Lr.icon) && void 0 !== pr ? pr : "unknown",
            visited: Lr.visited,
            current: Lr.id === rr.zoneId,
            position: Lr.position,
            thumbnail: Lr.visited ? Lr.id : void 0,
            travelKind: "zone",
            travelId: Lr.id
          }
        })),
        Nr = rr.insideDungeon || !br ? [] : rr.portals.map((rr => {
          var Lr;
          return {
            id: rr.id,
            name: tr(null !== (Lr = rr.nameKey) && void 0 !== Lr ? Lr : "skyblockGame:mapUnknown"),
            icon: rr.visited ? "dungeons" === rr.destination ? "portal_orange" : "portal" : "unknown",
            visited: rr.visited,
            current: !1,
            position: kr(rr.position),
            colour: rr.colour,
            travelKind: "zone",
            travelId: rr.destination
          }
        })),
        yr = Kr ? Sr : Rr,
        qr = yr.filter((rr => rr.visited)).length,
        Br = br ? (br.bounds.mapMaxX - br.bounds.mapMinX) / (br.bounds.mapMaxZ - br.bounds.mapMinZ) : 2,
        ar = br ? JSON.stringify([br.bounds, rr.mapOrigin]) : "";
      return {
        local: Kr,
        points: yr,
        portals: Kr ? Nr : [],
        progress: yr.length ? tr("skyblockGame:mapDiscovered", {
          current: String(qr),
          total: String(yr.length)
        }) : null,
        percent: yr.length ? 100 * qr / yr.length : 0,
        canTravel: [...yr, ...Kr ? Nr : []].some((rr => rr.visited && !rr.current)),
        noLandmarks: Kr && !rr.insideDungeon && 0 === Sr.length,
        background: br ? {
          imageKey: br.imageKey,
          fallbackImageKey: rr.zoneId,
          geometryKey: ar,
          label: tr(br.labelKey),
          colour: br.backgroundColour,
          ratio: Br
        } : null,
        connections: Cr(rr.zones),
        minimap: br ? {
          imageKey: br.imageKey,
          fallbackImageKey: rr.zoneId,
          geometryKey: ar,
          label: tr(br.labelKey),
          colour: br.backgroundColour,
          caption: tr(rr.zoneId === pr ? "skyblockGame:zoneIsland" : br.labelKey),
          width: (br.bounds.mapMaxX - br.bounds.mapMinX) / br.minimapSpan * 100 + "%",
          height: (br.bounds.mapMaxZ - br.bounds.mapMinZ) / br.minimapSpan * 100 + "%",
          markers: [...Sr, ...Nr]
        } : null
      }
    }

    function Cr(rr) {
      const Lr = new Set;
      return rr.flatMap((tr => tr.connections.flatMap((pr => {
        const sr = rr.find((rr => rr.id === pr)),
          Kr = [tr.id, pr].sort().join("|");
        return !sr || Lr.has(Kr) ? [] : (Lr.add(Kr), [{
          id: `${tr.id}-${pr}`,
          start: tr.position,
          end: sr.position,
          explored: tr.visited && sr.visited
        }])
      }))))
    }
    var br = tr(40816);
    class kr extends br.e {}
    const Sr = "skyblockMapView";
    class Rr extends kr {
      constructor(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(rr, pr, sr), this.requestTravel = Lr, this.translate = tr, this.now = Kr, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = rr => {
          this.tab = rr, this.feedbackKey = "", this.emit()
        }, this.travel = (rr, Lr) => {
          if (!this.map || this.pending || this.oB) return;
          const tr = ("zone" === rr ? this.map.zones : this.map.landmarks).find((rr => rr.id === Lr));
          if (tr) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in tr && !tr.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (tr.visited)
              if ("zone" === rr && Lr === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const tr = ++this.nextRequestId;
                this.pending = {
                  requestId: tr,
                  expiresAt: this.now() + 1e4
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  kind: rr,
                  id: Lr,
                  requestId: tr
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
      setTranslator(rr) {
        this.translate = rr, this.emit()
      }
      WN(rr) {
        var Lr;
        if (!this.oB)
          if ("entities" !== rr.kind)
            if ("open" !== rr.kind) {
              var tr, pr;
              if ("snapshot" === rr.kind)(null === (tr = rr.snapshot) || void 0 === tr ? void 0 : tr.zoneId) !== (null === (pr = this.map) || void 0 === pr ? void 0 : pr.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = rr.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === rr.kind) {
                var sr;
                rr.requestId === (null === (sr = this.pending) || void 0 === sr ? void 0 : sr.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (rr.requestId === (null === (Lr = this.pending) || void 0 === Lr ? void 0 : Lr.requestId)) {
                var Kr;
                this.pending = null, this.feedbackKey = null !== (Kr = rr.errorKey) && void 0 !== Kr ? Kr : "", null === rr.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = rr.entities
      }
      ON() {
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
          presentation: this.map ? Kr(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var Nr = tr(388);
    const yr = 67.5 * Math.PI / 180;

    function qr(rr, Lr) {
      const tr = Math.abs(rr);
      if (tr > yr || Lr.trackHalfWidth <= 0) return null;
      const pr = Lr.trackHalfWidth,
        sr = Lr.screenHalfWidth / (Lr.tanHalfFovX * Math.max(.5, Math.cos(Lr.pitch))),
        Kr = Math.min(Math.atan(.6 * pr / sr), .75 * yr),
        Cr = sr * Math.tan(Kr);
      let br;
      if (tr <= Kr) br = sr * Math.tan(tr);
      else {
        const rr = yr - Kr,
          Lr = Math.max(0, sr * rr / (Math.cos(Kr) ** 2 * (pr - Cr)) - 1),
          kr = (tr - Kr) / rr;
        br = Cr + (pr - Cr) * (1 + Lr) * kr / (1 + Lr * kr)
      }
      return 50 + Math.sign(rr) * br * 50 / pr
    }
    class Br {
      constructor(rr, Lr) {
        this.map = rr, this.visited = Lr, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = Lr ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const rr = this.map.getSnapshot().map;
        return !rr || rr.insideDungeon ? [] : rr.landmarks.filter((rr => rr.visited === this.visited)).map((rr => {
          var Lr, tr;
          return {
            id: `landmark:${rr.id}`,
            position: rr.position,
            icon: null !== (Lr = rr.icon) && void 0 !== Lr ? Lr : "unknown",
            nameKey: null !== (tr = rr.nameKey) && void 0 !== tr ? tr : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class ar {
      constructor(rr, Lr, tr, pr) {
        this.map = rr, this.kind = Lr, this.position = tr, this.alive = pr, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = Lr, this.range = "enemy" === Lr ? 48 : 64, this.limit = 12
      }
      ZH(rr) {
        if ("enemy" !== this.kind || this.alive(rr.VK)) return this.position(rr.VK)
      }
      getPoints() {
        const rr = [];
        for (const pr of this.map.getEntities()) {
          if (pr.kind !== this.kind || "enemy" === this.kind && !this.alive(pr.compassEntityId)) continue;
          const sr = this.position(pr.compassEntityId);
          var Lr, tr;
          if (sr) rr.push({
            id: `${this.kind}:${pr.compassEntityId}`,
            VK: pr.compassEntityId,
            kind: this.kind,
            icon: null !== (Lr = pr.icon) && void 0 !== Lr ? Lr : pr.npcSkin ? `npc_${pr.npcSkin}` : this.kind,
            displayName: pr.displayName,
            position: sr,
            nameKey: null !== (tr = pr.nameKey) && void 0 !== tr ? tr : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return rr
      }
    }
    class er {
      constructor(rr) {
        this.map = rr, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const rr = this.map.getSnapshot().map;
        return !rr || rr.insideDungeon ? [] : rr.portals.map((rr => {
          var Lr;
          return {
            id: "portal:" + rr.id,
            kind: "portal",
            position: rr.position,
            nameKey: null !== (Lr = rr.nameKey) && void 0 !== Lr ? Lr : "skyblockGame:compassUnvisitedZone",
            icon: rr.visited ? "dungeons" === rr.destination ? "portal_orange" : "portal" : "unknown",
            colour: rr.colour
          }
        }))
      }
    }
    class Zr {
      constructor(rr) {
        this.target = rr, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const rr = this.target();
        return rr ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: rr.position,
          nameKey: rr.nameKey
        }] : []
      }
    }

    function vr(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rr.position;
      const sr = pr[0] - Lr[0],
        Kr = pr[2] - Lr[2];
      return {
        ...rr,
        position: pr,
        offset: Nr.d.computeShortestRotation(tr, (0, Nr.Ub)([sr, 0, Kr])),
        distance: Math.hypot(sr, pr[1] - Lr[1], Kr)
      }
    }
    let wr;

    function xr(rr, Lr) {
      var tr;
      return (null === (tr = wr) || void 0 === tr ? void 0 : tr.locale) !== Lr && (wr = {
        locale: Lr,
        near: new Intl.NumberFormat(Lr, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(Lr, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (rr < 10 ? wr.near : wr.far).format(rr)
    }
    class jr {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(rr) {
        return this.providers.set(rr.id, rr), this.refreshAt = 0, () => {
          this.providers.get(rr.id) === rr && (this.providers.delete(rr.id), this.refreshAt = 0)
        }
      }
      frame(rr, Lr, tr) {
        if (tr >= this.refreshAt) {
          this.refreshAt = tr + 200, this.candidates = [];
          for (const Lr of this.providers.values()) {
            if (!Lr.enabled) continue;
            const tr = Lr.getPoints().map((Lr => {
              const tr = Lr.position;
              return {
                point: Lr,
                distance: Math.hypot(tr[0] - rr[0], tr[1] - rr[1], tr[2] - rr[2])
              }
            })).filter((rr => rr.distance <= Lr.range)).sort(((rr, Lr) => rr.distance - Lr.distance)).slice(0, Lr.limit);
            for (const {
                point: rr
              }
              of tr) this.candidates.push({
              provider: Lr,
              point: rr
            })
          }
        }
        const pr = [];
        for (const {
            point: sr,
            provider: Kr
          }
          of this.candidates) {
          if (!Kr.enabled) continue;
          const tr = Kr.ZH ? Kr.ZH(sr) : sr.position;
          if (tr) {
            const Kr = vr(sr, rr, Lr, tr);
            Math.abs(Kr.offset) <= yr && pr.push(Kr)
          }
        }
        return pr
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var gr = tr(3677),
      cr = tr(72);
    const lr = [{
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
      fr = lr.length;

    function ur(rr) {
      return rr >= fr ? 1 : rr + 1
    }
    const Hr = "skyblockQuests",
      Er = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      Yr = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function Fr(rr) {
      let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const tr = Math.max(0, Math.floor(rr)),
        pr = Math.floor(tr % 1e3 / 100),
        sr = Math.floor(tr / 1e3),
        Kr = sr % 60,
        Cr = Math.floor(sr / 60),
        br = Cr % 60,
        kr = Math.floor(Cr / 60),
        Sr = rr => rr < 10 ? `0${rr}` : String(rr),
        Rr = Lr ? `.${pr}` : "";
      return kr > 0 ? `${kr}:${Sr(br)}:${Sr(Kr)}${Rr}` : `${br}:${Sr(Kr)}${Rr}`
    }
    const ir = "devquests",
      nr = "none",
      Dr = {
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
      Tr = "Compressed Messy Stone",
      Jr = {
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
      Wr = ["Stone", "Diorite", "Andesite", "Granite"],
      Pr = new Set(Wr),
      or = (Object.keys(Jr), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const Or = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function Ar(rr, Lr) {
      const tr = Math.floor(5 * rr / (2 * Lr + 1));
      return Math.min(4, Math.max(0, tr))
    }
    var dr = tr(1378);
    var Ir = tr(38520);
    var Xr = tr(3672),
      Mr = tr(33),
      hr = tr(10297);
    const mr = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      Gr = 1e3;

    function Qr(rr) {
      return Math.max(0, rr)
    }

    function Vr(rr) {
      return 1 + .01 * Qr(rr)
    }

    function zr(rr) {
      return 1 + .005 * Qr(rr)
    }

    function Ur(rr) {
      return 1 + .005 * Qr(rr)
    }

    function rL(rr) {
      return .01 * Qr(rr)
    }

    function LL(rr) {
      return 150 / (150 + Qr(rr))
    }

    function tL(rr) {
      return 1 + .002 * Qr(rr)
    }

    function pL(rr) {
      return Math.round(10 * rr) / 10
    }

    function sL(rr, Lr) {
      switch (rr) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: pL(100 * (zr(Lr) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: pL(100 * (Vr(Lr) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: pL(100 * (Ur(Lr) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: pL(100 * rL(Lr))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: pL(100 * (1 - LL(Lr)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: pL(100 * (tL(Lr) - 1))
          }
      }
    }

    function KL(rr) {
      return "farming" === rr ? 200 : 100
    }

    function CL(rr, Lr) {
      if (!Number.isSafeInteger(rr) || rr < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const tr = KL(Lr),
        pr = rr => function(rr, Lr) {
          return KL(rr) * Lr * (Lr + 1) / 2
        }(Lr, rr);
      let sr = Math.min(Gr, Math.floor((Math.sqrt(8 * rr / tr + 1) - 1) / 2));
      return sr < Gr && pr(sr + 1) <= rr ? sr++ : pr(sr) > rr && sr--, {
        totalXp: rr,
        level: sr,
        xpIntoLevel: rr - pr(sr),
        xpForNextLevel: sr === Gr ? null : tr * (sr + 1)
      }
    }
    const bL = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function kL(rr) {
      return bL.has(rr)
    }
    const SL = new Set(Nr.Hb);

    function RL(rr) {
      return SL.has(rr)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const NL = {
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
      yL = {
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
      qL = {
        ...yL,
        ...Object.fromEntries(Object.entries(or).map((rr => {
          let [Lr, tr] = rr;
          return [Lr, 9 * yL[tr]]
        })))
      },
      BL = {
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
      aL = {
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
    const eL = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      ZL = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function vL(rr) {
      return `rgb(${ZL[rr].join(", ")})`
    }

    function wL(rr, Lr, tr) {
      if (!tr) return rr(Lr);
      const pr = {};
      for (const [sr, Kr] of Object.entries(tr)) pr[sr] = "string" === typeof Kr ? Kr : rr(Kr.translationKey);
      return rr(Lr, pr)
    }
    class xL {
      constructor(rr, Lr) {
        this.now = rr, this.getJournal = Lr, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.QS = !1, this.onShown = () => {}
      }
      enqueue(rr) {
        const Lr = jL(rr);
        if (Lr) this.pending.push(rr);
        else {
          const Lr = this.pending.findIndex(jL);
          this.pending.splice(-1 === Lr ? this.pending.length : Lr, 0, rr)
        }
        return (null === this.current || null !== this.followUp && !Lr) && (this.advance(), !0)
      }
      setHeld(rr) {
        return this.QS = rr, !rr && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      ON() {
        const rr = this.getJournal(),
          Lr = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === Lr ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === Lr || void 0 === Lr ? void 0 : Lr.kind) && rr && rr.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === Lr || void 0 === Lr ? void 0 : Lr.kind)) {
          const rr = this.findFollowUp(this.current);
          if ("step" !== (null === rr || void 0 === rr ? void 0 : rr.kind) || rr.questId !== Lr.questId || rr.step.id !== Lr.step.id) return this.showFollowUp(rr, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(rr, Lr, tr) {
        var pr, sr, Kr, Cr;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, rr, tr);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, rr);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, rr, Lr);
        const {
          questCompletionKind: br,
          questCompletionNameKey: kr
        } = this.current, Sr = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, Rr = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, Nr = "step" === (null === (pr = this.followUp) || void 0 === pr ? void 0 : pr.kind) ? this.followUp : null, yr = "explore" === (null === (sr = this.followUp) || void 0 === sr ? void 0 : sr.kind);
        let qr;
        return qr = yr ? rr("skyblockGame:questExploreTitle") : null !== Nr ? "quest" === br ? rr("skyblockGame:questNextQuestTitle", {
          quest: rr(Nr.questNameKey)
        }) : rr("skyblockGame:questNextStepTitle") : rr("started" === br ? "skyblockGame:questStartedTitle" : "quest" === br ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? br : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: qr,
          name: yr ? Lr("skyblockGame:questExploreName") : null !== Nr ? wL(Lr, Nr.step.nameKey, Nr.step.nameParams) : wL(Lr, kr, Sr),
          description: yr ? Lr("skyblockGame:questExploreDescription") : null === Nr ? null : wL(Lr, Nr.step.descriptionKey, Nr.step.descriptionParams),
          reward: null === this.followUp && Rr > 0 ? Lr("skyblockGame:questCoinRewardSuffix", {
            amount: Rr.toLocaleString(tr)
          }) : null,
          iconItem: null !== (Kr = null === Nr || void 0 === Nr ? void 0 : Nr.step.questIconItem) && void 0 !== Kr ? Kr : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== Nr && (null === (Cr = this.getJournal()) || void 0 === Cr ? void 0 : Cr.trackedQuestId) === Nr.questId ? Nr.step.nameKey : null
        }
      }
      getSkillLevelView(rr, Lr, tr) {
        let {
          skill: pr,
          beforeLevel: sr,
          level: Kr
        } = rr;
        const Cr = sL(pr, sr),
          br = sL(pr, Kr);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: Lr(`skyblockGame:${pr}`),
          name: Lr("skyblockGame:skillLevelUp", {
            to: Kr.toLocaleString(tr)
          }),
          description: Cr.percent === br.percent ? null : Lr(`${br.translationKey}Change`, {
            before: Cr.percent.toLocaleString(tr),
            after: br.percent.toLocaleString(tr)
          }),
          reward: null,
          iconItem: eL[pr],
          accent: vL(pr),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(rr, Lr) {
        let {
          landmarkNameKey: tr
        } = rr;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: Lr("skyblockGame:landmarkDiscovered"),
          name: Lr(tr),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(rr, Lr, tr) {
        let {
          titleKey: pr,
          textKey: sr,
          params: Kr = {},
          nameKeys: Cr = {},
          iconItem: br = null
        } = rr;
        const kr = {
          ...Kr
        };
        for (const [Sr, Rr] of Object.entries(Cr)) kr[Sr] = Lr(Rr);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: Lr(pr),
          name: tr(sr, kr),
          description: null,
          reward: null,
          iconItem: br,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var rr;
        if (null !== this.followUp) return 5600;
        switch (null === (rr = this.current) || void 0 === rr ? void 0 : rr.questCompletionKind) {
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
      showFollowUp(rr, Lr) {
        null === rr || this.QS ? this.advance() : (this.followUp = rr, this.token++, this.shownAt = this.now(), this.expiresAt = null !== Lr && void 0 !== Lr ? Lr : this.shownAt + this.durationMs())
      }
      findFollowUp(rr) {
        var Lr;
        const tr = this.getJournal();
        if (!tr || this.hasPendingQuestPopup() || jL(rr)) return null;
        const pr = "started" === rr.questCompletionKind ? tr.active.some((Lr => Lr.id === rr.questCompletionQuestId)) : "quest" === rr.questCompletionKind ? tr.completed.some((Lr => Lr.id === rr.questCompletionQuestId)) : [...tr.active, ...tr.completed].some((Lr => Lr.id === rr.questCompletionQuestId && Lr.subquests.some((Lr => Lr.id === rr.questCompletionStepId && "completed" === Lr.status))));
        if (!pr) return null;
        if ("quest" === rr.questCompletionKind && 0 === tr.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const sr = tr.active.find((rr => rr.id === tr.trackedQuestId)),
          Kr = null !== (Lr = null === sr || void 0 === sr ? void 0 : sr.subquests.find((rr => "ready" === rr.status))) && void 0 !== Lr ? Lr : null === sr || void 0 === sr ? void 0 : sr.subquests.find((rr => "active" === rr.status));
        return Kr ? {
          kind: "step",
          questId: sr.id,
          questNameKey: sr.nameKey,
          step: Kr
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((rr => !jL(rr)))
      }
      advance() {
        var rr;
        this.current = this.QS ? null : null !== (rr = this.pending.shift()) && void 0 !== rr ? rr : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function jL(rr) {
      return gL(rr.questCompletionKind)
    }

    function gL(rr) {
      return "skillLevel" === rr || "landmark" === rr || "npcNote" === rr
    }
    var cL = tr(40825),
      lL = tr(40834),
      fL = tr(40794),
      uL = tr(3208);
    const HL = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function EL(rr) {
      const Lr = new uL.k(rr);
      return {
        radius: 45,
        squareness: 3,
        wobbles: HL.map((rr => {
          let {
            lobes: tr,
            amount: pr
          } = rr;
          return {
            lobes: tr[Math.floor(Lr.next() * tr.length)],
            amount: pr[0] + Lr.next() * (pr[1] - pr[0]),
            phase: 2 * Lr.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function YL(rr) {
      let {
        radius: Lr,
        squareness: tr,
        wobbles: pr,
        samples: sr
      } = rr;
      const Kr = [];
      for (let Cr = 0; Cr < sr; Cr++) {
        const rr = 2 * Math.PI * Cr / sr,
          br = Math.cos(rr),
          kr = Math.sin(rr),
          Sr = Lr * (Math.abs(br) ** tr + Math.abs(kr) ** tr) ** (-1 / tr) * pr.reduce(((Lr, tr) => {
            let {
              lobes: pr,
              amount: sr,
              phase: Kr
            } = tr;
            return Lr + sr * Math.sin(pr * rr + Kr)
          }), 1);
        Kr.push(`${(50+Sr*br).toFixed(2)} ${(50+Sr*kr).toFixed(2)}`)
      }
      return `M${Kr.join("L")}Z`
    }
    var FL = tr(2441),
      iL = tr(4648);
    const nL = ".InGameHeaderContainer, .TopRightElementsLeft > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class DL {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.oB = !1, this.mountCompass = rr => {
          var Lr;
          if (null === (Lr = this.stopLayout) || void 0 === Lr || Lr.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, this.compassTop = null, !rr || this.oB) return;
          const tr = rr.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: rr,
            track: tr,
            label: rr.querySelector(".SkyblockCompassLabel")
          }, tr.replaceChildren();
          for (let Kr = 0; Kr < 4; Kr++) {
            const rr = document.createElement("span");
            rr.className = "SkyblockCompassCardinal", tr.appendChild(rr), this.cardinals.push(rr)
          }
          const pr = (0, fL.c)(nL, [rr], this.layout);
          this.render(this.frame);
          const sr = FL.e.add(rr);
          this.stopLayout = () => {
            pr(), sr(), tr.replaceChildren()
          }
        }, this.mountTerrain = rr => {
          this.terrain = this.oB ? null : rr, this.render(this.frame)
        }, this.mountMinimapSearchArea = rr => {
          this.mountSearchArea("minimap", rr)
        }, this.mountMapSearchArea = rr => {
          this.mountSearchArea("map", rr)
        }, this.mountPlayer = rr => {
          this.player = this.oB ? null : rr, this.render(this.frame)
        }, this.mountWaypoint = rr => {
          var Lr, tr;
          if (null === (Lr = this.stopWaypoint) || void 0 === Lr || Lr.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !rr || this.oB) return;
          const pr = rr.querySelector(".SkyblockQuestWaypointMarker");
          pr.replaceChildren((0, lL.d)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: rr,
            marker: pr,
            clip: rr.querySelector(".SkyblockQuestWaypointTextClip"),
            text: rr.querySelector(".SkyblockQuestWaypointText"),
            label: rr.querySelector(".SkyblockQuestWaypointLabel"),
            distance: rr.querySelector(".SkyblockQuestWaypointDistance"),
            hint: rr.querySelector(".SkyblockQuestWaypointHint")
          };
          const sr = () => {
              this.waypointMarkerSize = {
                width: pr.offsetWidth,
                height: pr.offsetHeight
              }, this.waypointInset = {
                x: pr.offsetWidth / 2 + 8,
                top: pr.offsetHeight + 8,
                bottom: 8
              }
            },
            Kr = new ResizeObserver((() => {
              sr(), this.render(this.frame)
            }));
          Kr.observe(pr, {
            box: "border-box"
          });
          const Cr = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", Cr), null === (tr = window.visualViewport) || void 0 === tr || tr.addEventListener("resize", Cr), this.stopWaypoint = () => {
            var rr;
            Kr.disconnect(), window.removeEventListener("resize", Cr), null === (rr = window.visualViewport) || void 0 === rr || rr.removeEventListener("resize", Cr)
          }, Cr(), sr(), this.render(this.frame)
        }, this.mountWaypointOrigin = rr => {
          var Lr;
          if (null === (Lr = this.stopWaypointOrigin) || void 0 === Lr || Lr.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = rr && !this.oB ? Number(rr.dataset.notificationToken) : null, rr && !this.oB && !(0, iL.e)()) {
            const Lr = {
              nameKey: rr.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = Lr;
            const tr = () => {
                const tr = rr.getBoundingClientRect();
                Lr.x = (tr.left + tr.width / 2) / window.innerWidth * 100, Lr.y = (tr.top + tr.height / 2) / window.innerHeight * 100
              },
              pr = new ResizeObserver(tr);
            pr.observe(rr.parentElement), pr.observe(rr), window.addEventListener("resize", tr), this.stopWaypointOrigin = () => {
              pr.disconnect(), window.removeEventListener("resize", tr)
            }, tr()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const rr = this.compass.root,
            Lr = getComputedStyle(rr),
            tr = getComputedStyle(document.documentElement),
            pr = parseFloat(tr.fontSize),
            sr = parseFloat(Lr.getPropertyValue("--compass-icon-size")) * pr,
            Kr = "1" === Lr.getPropertyValue("--compass-fit-top").trim(),
            Cr = Kr ? 1 : 8,
            br = Array.from(document.querySelectorAll(nL), (rr => {
              var Lr;
              return (null !== (Lr = rr.querySelector(".MiddleTextTop")) && void 0 !== Lr ? Lr : rr).getBoundingClientRect()
            })).filter((rr => rr.width > 0 && rr.height > 0));
          let kr = (parseFloat(tr.getPropertyValue("--notchTop")) || 0) + Cr,
            Sr = "";
          if (Kr) {
            const Lr = window.innerWidth / 2,
              tr = rr.getBoundingClientRect().height,
              Kr = [kr, ...br.map((rr => Math.max(kr, rr.bottom + Cr)))].sort(((rr, Lr) => rr - Lr));
            for (const rr of Kr) {
              let Kr = Lr - 8;
              for (const pr of br) pr.bottom + Cr <= rr || pr.top >= rr + tr + Cr || (Kr = Math.min(Kr, pr.right <= Lr ? Lr - pr.right - 8 : pr.left - Lr - 8));
              const Rr = 2 * Kr - sr;
              if (Rr >= 16 * pr) {
                Sr = `${Rr}px`, kr = rr;
                break
              }
            }
          }
          rr.style.maxWidth !== Sr && (rr.style.maxWidth = Sr);
          const Rr = rr.getBoundingClientRect(),
            Nr = this.compassSize.trackHalfWidth;
          if (Rr.width > 0) {
            const rr = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: rr.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * sr / rr.width
          }
          if (!Sr)
            for (const yr of br) yr.right > Rr.left - 8 && yr.left < Rr.right + 8 && (kr = Math.max(kr, yr.bottom + Cr));
          this.compassTop !== kr && (this.compassTop = kr, rr.style.top = `${kr}px`, FL.e.changed()), this.compassSize.trackHalfWidth !== Nr && this.render(this.frame)
        }
      }
      mountSearchArea(rr, Lr) {
        this.searchAreas[rr] = this.oB ? null : Lr, this.render(this.frame)
      }
      render(rr) {
        if (this.oB) return;
        if (this.frame = rr, this.compass && (TL(this.compass.root, !rr), rr)) {
          const Lr = this.compassSize.trackHalfWidth / 50;
          rr.compass.cardinals.forEach(((rr, tr) => {
            const pr = this.cardinals[tr];
            pr.textContent !== rr.name && (pr.textContent = rr.name), TL(pr, rr.hidden), pr.style.translate = rr.left * Lr + "px"
          }));
          const tr = new Set;
          rr.compass.markers.forEach(((pr, sr) => {
            var Kr;
            tr.add(pr.id);
            let Cr = this.markers.get(pr.id);
            Cr || (Cr = document.createElement("span"), Cr.className = "SkyblockCompassMarker", this.markers.set(pr.id, Cr), this.compass.track.appendChild(Cr)), Cr.dataset.icon !== pr.icon && (Cr.dataset.icon = pr.icon, Cr.replaceChildren((0, lL.d)(pr.icon))), Cr.style.color = null !== (Kr = pr.colour) && void 0 !== Kr ? Kr : "", Cr.style.translate = pr.left * Lr + "px", Cr.style.zIndex = String(rr.compass.markers.length - sr), Cr.title !== pr.name && (Cr.title = pr.name)
          }));
          for (const [rr, pr] of this.markers) tr.has(rr) || (pr.remove(), this.markers.delete(rr));
          this.compass.label.textContent !== rr.compass.label && (this.compass.label.textContent = rr.compass.label)
        }
        this.terrain && (TL(this.terrain, !(null !== rr && void 0 !== rr && rr.minimap)), null !== rr && void 0 !== rr && rr.minimap && (this.terrain.style.transform = rr.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", rr.minimap.iconRotation)));
        const Lr = null === rr || void 0 === rr ? void 0 : rr.searchArea;
        for (const tr of [this.searchAreas.minimap, this.searchAreas.map])
          if (tr && (TL(tr, !Lr), Lr)) {
            if (this.searchAreaPath.seed !== Lr.shapeSeed && (this.searchAreaPath = {
                seed: Lr.shapeSeed,
                d: YL(EL(Lr.shapeSeed))
              }), tr.dataset.shapeSeed !== Lr.shapeSeed) {
              tr.dataset.shapeSeed = Lr.shapeSeed;
              for (const rr of tr.querySelectorAll("path")) rr.setAttribute("d", this.searchAreaPath.d)
            }
            tr.style.left = `${Lr.left}%`, tr.style.top = `${Lr.top}%`, tr.style.width = `${Lr.width}%`, tr.style.height = `${Lr.height}%`
          } if (this.player && (TL(this.player, !(null !== rr && void 0 !== rr && rr.player) || rr.player.hidden), null !== rr && void 0 !== rr && rr.player && (this.player.style.left = `${rr.player.left}%`, this.player.style.top = `${rr.player.top}%`, this.player.style.setProperty("--map-player-rotation", rr.player.rotation))), this.waypoint) {
          const {
            root: Lr,
            marker: tr,
            clip: pr,
            text: sr,
            label: Kr,
            distance: Cr,
            hint: br
          } = this.waypoint, kr = !(null !== rr && void 0 !== rr && rr.waypoint) || null !== rr.waypoint.popupToken && rr.waypoint.popupToken !== this.waypointOriginToken;
          TL(Lr, kr);
          let Sr = 1;
          const Rr = this.waypointLaunch;
          if (!kr && Rr && rr.waypoint.nameKey === Rr.nameKey) {
            const rr = performance.now();
            Rr.startedAt ??= rr, Sr = Math.min(1, Math.max(0, (rr - Rr.startedAt - 450) / 1e3)), tr.style.opacity = String(Math.min(1, (rr - Rr.startedAt) / 150)), 1 === Sr && (this.waypointLaunch = null)
          } else tr.style.opacity = "", Rr && null !== Rr.startedAt && (this.waypointLaunch = null);
          if (Lr.classList.toggle("Launching", Sr < 1), null !== rr && void 0 !== rr && rr.waypoint) {
            const Lr = this.waypointInset,
              kr = "quest_talk" === rr.waypoint.markerIcon ? function(rr, Lr, tr) {
                if (!rr.text || null === rr.blockHeight || 0 === rr.nearness) return rr;
                const pr = rr.blockHeight / 100 * tr.height,
                  sr = -rr.nearness * (JL * pr + Lr.width / 2),
                  Kr = rr.nearness * (WL * pr + Lr.height / 2);
                return {
                  ...rr,
                  text: {
                    x: rr.text.x + sr / tr.width * 100,
                    y: rr.text.y + Kr / tr.height * 100
                  }
                }
              }(rr.waypoint, this.waypointMarkerSize, this.viewport) : rr.waypoint,
              Nr = (0, cL.e)(kr, Lr, this.viewport),
              yr = Sr * Sr * (3 - 2 * Sr),
              qr = Sr < 1 ? Rr.x + (Nr.x - Rr.x) * yr : Nr.x,
              Br = Sr < 1 ? Rr.y + (Nr.y - Rr.y) * yr : Nr.y;
            tr.style.translate = `${qr}vw ${Br}vh`, pr.style.clipPath = `inset(${Lr.top}px ${Lr.x}px ${Lr.bottom}px)`, TL(sr, Sr < 1 || !rr.waypoint.text), sr.style.opacity = String(1 - rr.waypoint.nearness), rr.waypoint.text && (sr.style.translate = `${rr.waypoint.text.x}vw ${rr.waypoint.text.y}vh`), Kr.textContent !== rr.waypoint.name && (Kr.textContent = rr.waypoint.name), this.markerIcon !== rr.waypoint.markerIcon && (this.markerIcon = rr.waypoint.markerIcon, tr.replaceChildren((0, lL.d)(this.markerIcon))), Cr.textContent !== rr.waypoint.distance && (Cr.textContent = rr.waypoint.distance), TL(br, null === rr.waypoint.hint), null !== rr.waypoint.hint && br.textContent !== rr.waypoint.hint && (br.textContent = rr.waypoint.hint)
          }
        }
      }
      dispose() {
        var rr, Lr;
        this.mountWaypointOrigin(null), this.render(null), null === (rr = this.stopLayout) || void 0 === rr || rr.call(this), this.stopLayout = null, null === (Lr = this.stopWaypoint) || void 0 === Lr || Lr.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.oB = !0
      }
    }

    function TL(rr, Lr) {
      rr.hidden !== Lr && (rr.hidden = Lr)
    }
    const JL = .55,
      WL = .6;
    var PL = tr(40813);
    const oL = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class OL {
      constructor(rr, Lr, tr, pr) {
        this.map = rr, this.quests = Lr, this.compass = tr, this.display = new DL, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.oB = !1, this.snapshot = null, this.texts = new Map, this.translate = pr
      }
      setTranslator(rr, Lr) {
        this.translate = rr, this.locale = Lr, this.metresFormat = new Intl.NumberFormat(Lr), this.texts.clear()
      }
      translateCached(rr, Lr) {
        const tr = void 0 === Lr ? rr : `${rr} ${Lr}`;
        let pr = this.texts.get(tr);
        return void 0 === pr && (this.texts.size >= 500 && this.texts.clear(), pr = this.translate(rr, void 0 === Lr ? void 0 : {
          distance: Lr
        }), this.texts.set(tr, pr)), pr
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(rr, Lr, tr) {
        if (this.oB) return;
        if (!rr) return this.snapshot = null, void this.display.render(null);
        const pr = this.map.getSnapshot().map,
          Kr = tr.cameraHeading,
          Cr = {
            ...this.display.compassSize,
            tanHalfFovX: tr.tanHalfFovX,
            pitch: tr.cameraPitch
          },
          br = [];
        if (pr)
          for (const sr of this.compass.frame(rr, Kr, Lr)) {
            const rr = qr(sr.offset, Cr);
            null !== rr && br.push({
              ...sr,
              left: rr
            })
          }
        const kr = function(rr, Lr) {
            const tr = [],
              pr = rr => "quest" === rr.kind ? rr.distance - 1 : rr.distance,
              sr = [...rr].sort(((rr, Lr) => pr(rr) - pr(Lr) || rr.id.localeCompare(Lr.id)));
            for (const Kr of sr) {
              let rr = !1;
              if ("quest" !== Kr.kind)
                for (const pr of tr)
                  if (Math.abs(pr.left - Kr.left) < Lr) {
                    rr = !0;
                    break
                  } rr || tr.push(Kr)
            }
            return tr
          }(br, this.display.compassSpacing),
          Sr = function(rr) {
            let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              tr = null;
            for (const pr of rr) Math.abs(pr.offset) <= Lr && (!tr || pr.distance < tr.distance || pr.distance === tr.distance && Math.abs(pr.offset) < Math.abs(tr.offset)) && (tr = pr);
            return tr
          }(kr),
          Rr = rr => {
            var Lr;
            return null !== (Lr = rr.displayName) && void 0 !== Lr ? Lr : this.translateCached(rr.nameKey)
          },
          yr = {
            compass: {
              markers: kr.map((rr => ({
                id: rr.id,
                icon: rr.icon,
                colour: rr.colour,
                name: Rr(rr),
                left: rr.left
              }))),
              cardinals: PL.c.map((rr => {
                let {
                  name: Lr,
                  bearing: tr
                } = rr;
                const pr = qr(Nr.d.computeShortestRotation(Kr, tr), Cr);
                return {
                  name: Lr,
                  left: null !== pr && void 0 !== pr ? pr : 0,
                  hidden: null === pr
                }
              })),
              label: Sr ? `${Rr(Sr)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",xr(Sr.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== pr && void 0 !== pr && pr.background) {
          const Lr = rr[0] - pr.mapOrigin[0],
            tr = rr[2] - pr.mapOrigin[2],
            {
              rotation: Cr,
              transform: br
            } = (0, sr.d)(Lr, tr, Kr, pr.background.bounds);
          yr.minimap = {
            transform: br,
            iconRotation: -Cr + "rad"
          };
          const [kr, Sr] = (0, sr.b)(Lr, tr, pr.background.bounds);
          yr.player = {
            left: kr,
            top: Sr,
            hidden: kr < 0 || Sr < 0 || kr > 100 || Sr > 100,
            rotation: -Cr + "rad"
          }
        }
        const {
          waypoint: Br
        } = this.quests.getSnapshot();
        if ("search" === (null === Br || void 0 === Br ? void 0 : Br.questMarkerIcon) && null !== pr && void 0 !== pr && pr.background) {
          const {
            bounds: rr
          } = pr.background, [Lr, tr] = (0, sr.b)(Br.position[0] - pr.mapOrigin[0], Br.position[2] - pr.mapOrigin[2], rr);
          yr.searchArea = {
            left: Lr,
            top: tr,
            width: 6400 / (rr.mapMaxX - rr.mapMinX),
            height: 6400 / (rr.mapMaxZ - rr.mapMinZ),
            shapeSeed: Br.nameKey
          }
        }
        const ar = this.quests.getNotificationSnapshot(),
          er = "completion" === (null === ar || void 0 === ar ? void 0 : ar.phase) && !gL(ar.kind);
        if (Br && !er) {
          const Lr = Math.hypot(...Br.position.map(((Lr, tr) => Lr - rr[tr]))),
            pr = Math.round(Lr),
            sr = "talk" === Br.questMarkerIcon ? Math.min(1, Math.max(0, (10 - Lr) / 5)) : 0,
            Kr = tr.projectWorldPosToViewport(Br.position),
            Cr = Kr && tr.projectWorldPosToViewport([Br.position[0], Br.position[1] - 1, Br.position[2]]);
          yr.waypoint = {
            ...tr.projectWorldPosToScreenPos(Br.position),
            text: Kr,
            nearness: sr * sr * (3 - 2 * sr),
            blockHeight: Kr && Cr ? Cr.y - Kr.y : null,
            name: this.translateCached(Br.nameKey),
            nameKey: Br.nameKey,
            markerIcon: Br.questMarkerIcon ? oL[Br.questMarkerIcon] : "quest",
            popupToken: (null === ar || void 0 === ar ? void 0 : ar.waypointNameKey) === Br.nameKey ? ar.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(pr)),
            hint: "search" === Br.questMarkerIcon && Math.hypot(Br.position[0] - rr[0], Br.position[2] - rr[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = yr, this.display.render(yr)
      }
      dispose() {
        this.oB = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const AL = "skyblockSkillsView";
    class dL extends kr {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          tr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rr => rr,
          pr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          sr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : rr => rr;
        super(rr, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = Lr, this.translate = tr, this.locale = pr, this.itemName = sr, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = rr => {
          this.selected = rr, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(rr, Lr, tr) {
        this.translate = rr, Lr !== this.locale && (this.numberFormat = new Intl.NumberFormat(Lr)), this.locale = Lr, this.itemName = tr, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(rr) {
        let Lr = this.skillText.get(rr);
        return Lr || (Lr = {
          label: this.translate(`skyblockGame:${rr}`),
          description: this.translate(`skyblockGame:${rr}Description`)
        }, this.skillText.set(rr, Lr)), Lr
      }
      sources(rr) {
        if ("mining" === rr || "fishing" === rr) return this.buildSources(rr);
        let Lr = this.sourceText.get(rr);
        return Lr || (Lr = this.buildSources(rr), this.sourceText.set(rr, Lr)), Lr
      }
      buildSources(rr) {
        const Lr = this.translate;
        return "exploration" === rr ? [Lr("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), Lr("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === rr ? [Lr("skyblockGame:logSource", {
          xp: this.number(NL["Maple Log"])
        })] : "combat" === rr ? [Lr("skyblockGame:creatureKillSource"), Lr("skyblockGame:noEnvironmentalXp")] : "farming" === rr ? [Lr("skyblockGame:cropSource", {
          xp: this.number(BL["Wheat|FreshlyGrown"])
        }), Lr("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), Lr("skyblockGame:noYoungCropXp")] : Object.entries("mining" === rr ? qL : aL).map((rr => {
          let [tr, pr] = rr;
          return Lr("skyblockGame:itemXpSource", {
            item: this.itemName(tr),
            xp: this.number(pr)
          })
        }))
      }
      number(rr) {
        return this.numberFormat.format(rr)
      }
      benefit(rr, Lr) {
        const tr = sL(rr, Lr);
        return this.translate(tr.translationKey, {
          bonus: this.number(tr.percent)
        })
      }
      WN(rr) {
        if (!this.oB) {
          if ("snapshot" === rr.kind) this.progress = rr.progress, this.pending.clear(), this.recent = null;
          else if ("award" === rr.kind && this.progress) {
            const {
              award: Lr
            } = rr;
            this.progress = {
              ...this.progress,
              [Lr.skill]: Lr.after
            };
            for (const [rr, pr] of this.pending) pr.skill === Lr.skill && this.pending.delete(rr);
            const tr = Lr.after.level > Lr.before.level;
            this.recordGain(Lr.skill, Lr.amount, tr ? ++this.nextLevelUpToken : null), tr && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: Lr.skill,
              beforeLevel: Lr.before.level,
              level: Lr.after.level
            })
          } else {
            if ("rejectBlock" === rr.kind) return void this.rejectBlock(rr.position);
            if ("open" === rr.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(rr, Lr, tr) {
        if (!this.progress || this.oB || tr) return;
        const pr = function(rr, Lr) {
          const tr = rr.split("|")[0];
          return "Air" === Lr || Lr === `Barkless ${rr}` ? Object.hasOwn(NL, tr) ? {
            skill: "foraging",
            amount: NL[tr]
          } : "Air" !== Lr ? null : Object.hasOwn(qL, rr) ? {
            skill: "mining",
            amount: qL[rr]
          } : kL(rr) ? {
            skill: "farming",
            amount: 10
          } : RL(rr) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(BL, rr) ? {
            skill: "farming",
            amount: BL[rr]
          } : Object.hasOwn(Jr, rr) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(Lr, "Air");
        if (!pr) return;
        const sr = rr.join(",");
        if (this.pending.has(sr)) return;
        const Kr = this.predictedProgress(pr.skill).totalXp + pr.amount;
        Number.isSafeInteger(Kr) && (this.pending.set(sr, {
          ...pr,
          expires: this.now() + 2e3
        }), this.recordGain(pr.skill, 0), this.emit())
      }
      rejectBlock(rr) {
        this.pending.delete(rr.join(",")) && this.emit()
      }
      ON() {
        if (this.oB) return;
        let rr = !1;
        for (const [Lr, tr] of this.pending) tr.expires <= this.now() && (this.pending.delete(Lr), rr = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, rr = !0), rr && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(rr, Lr) {
        var tr, pr;
        let sr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Kr = (null === (tr = this.recent) || void 0 === tr ? void 0 : tr.skill) === rr && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          Cr = (null === (pr = this.recent) || void 0 === pr ? void 0 : pr.skill) === rr && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: rr,
          confirmed: Kr + Lr,
          expires: this.now() + 3e3,
          levelUpToken: null !== sr && void 0 !== sr ? sr : Cr
        }
      }
      pendingXp(rr) {
        let Lr = 0;
        for (const tr of this.pending.values()) tr.skill === rr && (Lr += tr.amount);
        return Lr
      }
      predictedProgress(rr) {
        const Lr = this.progress[rr],
          tr = this.pendingXp(rr);
        return tr ? CL(Lr.totalXp + tr, rr) : Lr
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var rr, Lr, tr;
        const pr = this.progress ? mr.map((rr => {
            const Lr = this.predictedProgress(rr);
            return {
              ...this.text(rr),
              icon: eL[rr],
              benefit: this.benefit(rr, Lr.level),
              sources: this.sources(rr),
              id: rr,
              selected: rr === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(Lr.level)
              }),
              xp: null === Lr.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(Lr.xpIntoLevel),
                target: this.number(Lr.xpForNextLevel)
              }),
              percent: null === Lr.xpForNextLevel ? 100 : Math.min(100, Lr.xpIntoLevel / Lr.xpForNextLevel * 100)
            }
          })) : [],
          sr = pr.find((rr => {
            var Lr;
            return rr.id === (null === (Lr = this.recent) || void 0 === Lr ? void 0 : Lr.skill)
          })),
          Kr = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: pr,
          detail: null !== (rr = pr.find((rr => rr.selected))) && void 0 !== rr ? rr : null,
          overallLevel: this.progress ? mr.reduce(((rr, Lr) => rr + this.predictedProgress(Lr).level), 0) : null,
          hud: sr && Kr > 0 ? {
            skill: sr,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(Kr)
            }),
            levelUpToken: null !== (Lr = null === (tr = this.recent) || void 0 === tr ? void 0 : tr.levelUpToken) && void 0 !== Lr ? Lr : null,
            colour: vL(sr.id)
          } : null
        }
      }
    }
    const IL = Math.max(1600, 600, 950) + 400,
      XL = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      ML = "skyblockQuestsView",
      hL = "skyblockQuestNotificationView";
    class mL extends kr {
      constructor(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          Cr = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(rr, pr, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = Lr, this.translate = tr, this.now = sr, this.locale = Kr, this.publishNotification = Cr, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackAvailableAt = 0, this.waitingForTrack = !1, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var rr, Lr;
          this.selected = null !== (rr = null === (Lr = this.authoritative) || void 0 === Lr ? void 0 : Lr.trackedQuestId) && void 0 !== rr ? rr : null, this.show()
        }, this.select = rr => {
          this.selected = rr, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const rr = this.snapshot.detail;
          !this.oB && null !== rr && void 0 !== rr && rr.canTrack && this.now() >= this.trackAvailableAt && (this.trackAvailableAt = this.now() + 2500, this.waitingForTrack = !0, this.requestTracking(rr.id), this.emit())
        }, this.viewDialogue = () => {
          const rr = this.snapshot.detail;
          var Lr;
          rr && (null === (Lr = this.onViewDialogue) || void 0 === Lr || Lr.call(this, rr.id))
        }, this.notifications = new xL(sr, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var rr, Lr;
        return null !== (rr = null === (Lr = this.authoritative) || void 0 === Lr ? void 0 : Lr.trackedQuestId) && void 0 !== rr ? rr : null
      }
      notify(rr) {
        !this.oB && this.notifications.enqueue(rr) && this.emitNotification()
      }
      setNotificationsHeld(rr) {
        (this.notifications.setHeld(rr) || rr) && this.emitNotification()
      }
      ON() {
        var rr, Lr;
        if (this.oB) return;
        this.notifications.ON() && this.emitNotification();
        let tr = !1;
        this.trackAvailableAt && this.now() >= this.trackAvailableAt && (this.trackAvailableAt = 0, this.waitingForTrack = !1, tr = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, tr = !0);
        const pr = GL(this.authoritative);
        null !== pr && void 0 !== pr && null !== (rr = pr.questClock) && void 0 !== rr && rr.running && this.clockText(pr) !== (null === (Lr = this.snapshot.tracked) || void 0 === Lr ? void 0 : Lr.clock) && (tr = !0), tr && this.emit()
      }
      setTranslator(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = rr, this.locale = Lr, this.emitNotification(), this.emit()
      }
      WN(rr) {
        if (!this.oB)
          if ("completion" === rr.kind) this.notify(rr.questCompletion);
          else if ("landmark" === rr.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: rr.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === rr.kind) {
          var Lr, tr, pr;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: rr.npcNoteTitleKey,
            textKey: rr.npcNoteTextKey,
            params: null !== (Lr = rr.npcNoteParams) && void 0 !== Lr ? Lr : {},
            nameKeys: null !== (tr = rr.npcNoteNameKeys) && void 0 !== tr ? tr : {},
            iconItem: null !== (pr = rr.npcNoteIconItem) && void 0 !== pr ? pr : null
          })
        } else if ("open" === rr.kind) this.show();
        else if ("guidance" === rr.kind) this.waypoint = rr.waypoint, this.compassTarget = rr.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === rr.kind) {
          this.authoritative = rr.snapshot, this.notifications.ON() && this.emitNotification(), this.receivedAt = this.now(), this.waitingForTrack = !1;
          const Lr = this.trackedStepPulse;
          this.updateTrackedStepPulse(rr.snapshot), this.emit(), this.trackedStepPulse > Lr && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackAvailableAt = 0, this.waitingForTrack = !1, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.oB || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var rr;
        return null !== (rr = this.translateWithIcons) && void 0 !== rr ? rr : this.translate
      }
      clockText(rr) {
        const Lr = rr.questClock;
        if (!Lr) return null;
        const tr = Lr.elapsedMs + (Lr.running ? this.now() - this.receivedAt : 0);
        return void 0 === Lr.countdownFromMs ? Fr(tr, !1) : Fr(1e3 * Math.ceil(Math.max(0, Lr.countdownFromMs - tr) / 1e3), !1)
      }
      updateTrackedStepPulse(rr) {
        var Lr, tr, pr;
        const sr = GL(rr);
        if (!sr) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const Kr = rr => sr.subquests.filter((Lr => rr(Lr.status))).map((rr => rr.id)),
          Cr = Kr((rr => "completed" === rr || "skipped" === rr)),
          br = Kr((rr => "locked" !== rr)),
          kr = (null === (Lr = this.trackedSteps) || void 0 === Lr ? void 0 : Lr.questId) === sr.id && sr.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (kr) {
          const rr = Cr.filter((rr => !kr.finished.has(rr))),
            Lr = Kr((rr => "active" === rr || "ready" === rr)).filter((rr => !kr.unlocked.has(rr)));
          rr.length > 0 && this.trackedStepPulse++, (rr.length > 0 || Lr.length > 0) && (this.trackedChange = {
            finished: new Set(rr),
            unlocked: new Set(Lr),
            expiresAt: this.now() + IL
          })
        } else {
          var Sr;
          this.trackedStepPulse = (null === (Sr = this.trackedSteps) || void 0 === Sr ? void 0 : Sr.questId) === sr.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: sr.id,
          progress: sr.progress,
          finished: new Set([...null !== (tr = null === kr || void 0 === kr ? void 0 : kr.finished) && void 0 !== tr ? tr : [], ...Cr]),
          unlocked: new Set([...null !== (pr = null === kr || void 0 === kr ? void 0 : kr.unlocked) && void 0 !== pr ? pr : [], ...br])
        }
      }
      entry(rr, Lr) {
        var tr, pr;
        const sr = rr.id === (null === (tr = this.authoritative) || void 0 === tr ? void 0 : tr.trackedQuestId),
          Kr = this.now() < this.trackAvailableAt,
          Cr = this.questTextTranslator(),
          br = rr.subquests.map((Lr => {
            var tr, pr, Kr, br, kr, Sr;
            const Rr = null !== (tr = Lr.handInNpcName) && void 0 !== tr ? tr : rr.giverName,
              Nr = this.translate("skyblockGame:progress", {
                current: Lr.progress.toLocaleString(this.locale),
                target: Lr.target.toLocaleString(this.locale)
              }),
              yr = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: Rr ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [Lr.status],
              qr = "active" === Lr.status || "ready" === Lr.status;
            return {
              id: Lr.id,
              name: wL(Cr, Lr.nameKey, Lr.nameParams),
              description: wL(Cr, Lr.descriptionKey, Lr.descriptionParams),
              progress: Nr,
              status: Lr.status,
              statusLabel: yr ? this.translate(yr, {
                npc: Rr
              }) : Nr,
              iconItem: qr && null !== (pr = Lr.questIconItem) && void 0 !== pr ? pr : null,
              barPercent: "active" === Lr.status && Lr.showsProgressBar ? Math.min(100, 100 * Lr.progress / Lr.target) : null,
              justFinished: sr && null !== (Kr = null === (br = this.trackedChange) || void 0 === br ? void 0 : br.finished.has(Lr.id)) && void 0 !== Kr && Kr,
              justUnlocked: sr && null !== (kr = null === (Sr = this.trackedChange) || void 0 === Sr ? void 0 : Sr.unlocked.has(Lr.id)) && void 0 !== kr && kr
            }
          }));
        return {
          id: rr.id,
          name: wL(Cr, rr.nameKey, rr.nameParams),
          description: wL(Cr, rr.descriptionKey, rr.descriptionParams),
          progress: Lr ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: rr.progress.toLocaleString(this.locale),
            target: rr.target.toLocaleString(this.locale)
          }),
          completed: Lr,
          tracked: sr,
          selected: rr.id === this.selected,
          canTrack: !Lr && !sr && !Kr,
          trackLabel: this.translate(sr ? "skyblockGame:trackingQuest" : this.waitingForTrack ? "skyblockGame:updating" : Kr ? "skyblockGame:pleaseWait" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== rr.id,
          subquests: br,
          focusStep: null !== (pr = br.find((rr => null !== rr.barPercent))) && void 0 !== pr ? pr : null,
          clock: this.clockText(rr)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr;
        const Rr = [...null !== (rr = null === (Lr = this.authoritative) || void 0 === Lr ? void 0 : Lr.active) && void 0 !== rr ? rr : [], ...null !== (tr = null === (pr = this.authoritative) || void 0 === pr ? void 0 : pr.completed) && void 0 !== tr ? tr : []];
        var Nr, yr, qr, Br;
        Rr.some((rr => rr.id === this.selected)) || (this.selected = null !== (Nr = null !== (yr = null === (qr = this.authoritative) || void 0 === qr ? void 0 : qr.trackedQuestId) && void 0 !== yr ? yr : null === (Br = Rr[0]) || void 0 === Br ? void 0 : Br.id) && void 0 !== Nr ? Nr : null);
        const ar = null !== (sr = null === (Kr = this.authoritative) || void 0 === Kr ? void 0 : Kr.active.map((rr => this.entry(rr, !1)))) && void 0 !== sr ? sr : [];
        ar.sort(((rr, Lr) => Number(Lr.tracked) - Number(rr.tracked)));
        const er = null !== (Cr = null === (br = this.authoritative) || void 0 === br ? void 0 : br.completed.map((rr => this.entry(rr, !0)))) && void 0 !== Cr ? Cr : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: ar,
          completed: er,
          completedExpanded: this.completedExpanded,
          detail: null !== (kr = [...ar, ...er].find((rr => rr.selected))) && void 0 !== kr ? kr : null,
          tracked: null !== (Sr = ar.find((rr => rr.tracked))) && void 0 !== Sr ? Sr : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function GL(rr) {
      var Lr;
      return null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.active.find((Lr => Lr.id === rr.trackedQuestId))) && void 0 !== Lr ? Lr : null
    }
    const QL = "skyblockDungeonsView";
    class VL extends kr {
      constructor(rr, Lr) {
        let tr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          pr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(rr, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = Lr, this.locale = tr, this.requestEnter = pr, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = rr => {
          this.selected = rr, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const rr = this.pickerEntry(),
            Lr = null === rr || void 0 === rr ? void 0 : rr.difficulties[this.pageIndex];
          void 0 !== Lr && null !== Lr.unlockedBoss && (this.close(), this.requestEnter(rr.id, Lr.difficulty))
        }
      }
      setTranslator(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = rr, this.locale = Lr, this.emit()
      }
      WN(rr) {
        var Lr, tr;
        if (!this.oB) return "open" === rr.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== rr.kind ? "snapshot" === rr.kind && (this.authoritative = rr.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (Lr = null === (tr = this.pickerEntry()) || void 0 === tr ? void 0 : tr.difficulties.length) && void 0 !== Lr ? Lr : 1) - 1)), null === rr.snapshot && this.open ? this.close() : this.emit()) : this.choose(rr.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(rr) {
        var Lr;
        const tr = null === (Lr = this.authoritative) || void 0 === Lr ? void 0 : Lr.dungeons.find((Lr => Lr.id === rr));
        void 0 !== tr ? this.open && this.pickerDungeonId === rr || (this.pickerDungeonId = rr, this.pageIndex = Math.max(0, tr.difficulties.findLastIndex((rr => null !== rr.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${rr}`)
      }
      turnTo(rr) {
        var Lr, tr;
        const pr = null !== (Lr = null === (tr = this.pickerEntry()) || void 0 === tr ? void 0 : tr.difficulties.length) && void 0 !== Lr ? Lr : 0;
        rr < 0 || rr >= pr || rr === this.pageIndex || (this.pageIndex = rr, this.emit())
      }
      pickerEntry() {
        var rr, Lr;
        return null !== (rr = null === (Lr = this.authoritative) || void 0 === Lr ? void 0 : Lr.dungeons.find((rr => rr.id === this.pickerDungeonId))) && void 0 !== rr ? rr : null
      }
      difficulty(rr) {
        const Lr = rr.completions > 0,
          tr = null === rr.bestMs ? null : Fr(rr.bestMs);
        return {
          difficulty: rr.difficulty,
          label: this.translate(Er[rr.difficulty]),
          colour: Yr[rr.difficulty],
          beaten: Lr,
          bestTime: tr,
          completions: rr.completions,
          summary: Lr ? [null === tr ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: tr
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: rr.completions.toLocaleString(this.locale)
          })].filter((rr => null !== rr)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(rr) {
        const Lr = rr.difficulties.map((rr => this.difficulty(rr))),
          tr = Lr.filter((rr => rr.beaten)).length;
        return {
          id: rr.id,
          name: this.translate(rr.nameKey),
          selected: rr.id === this.selected,
          beatenSummary: `${tr} / ${Lr.length}`,
          difficulties: Lr
        }
      }
      picker() {
        const rr = this.pickerEntry();
        if (null === rr || 0 === rr.difficulties.length) return null;
        const Lr = rr.difficulties.map(((Lr, tr) => {
          var pr, sr, Kr, Cr;
          const br = Lr.unlockedBoss,
            kr = null === br ? this.lockedHint(rr, tr) : null;
          return {
            ...this.difficulty(Lr),
            unlocked: null !== br,
            bossName: null === br ? null : this.translate(br.bossNameKey),
            bossMobType: null !== (pr = null === br || void 0 === br ? void 0 : br.bossMobType) && void 0 !== pr ? pr : null,
            bossMobVariation: null !== (sr = null === br || void 0 === br ? void 0 : br.bossMobVariation) && void 0 !== sr ? sr : null,
            lockedHint: null !== (Kr = null === kr || void 0 === kr ? void 0 : kr.text) && void 0 !== Kr ? Kr : null,
            lockedHintHighlight: null !== (Cr = null === kr || void 0 === kr ? void 0 : kr.highlight) && void 0 !== Cr ? Cr : null,
            current: tr === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(rr.nameKey),
          pages: Lr,
          page: Lr[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < Lr.length - 1
        }
      }
      lockedHint(rr, Lr) {
        var tr, pr, sr;
        if (0 === Lr && "number" === typeof rr.combatLevelLock) {
          const Lr = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: rr.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: Lr,
            colour: vL("combat"),
            icon: eL.combat
          })
        }
        const Kr = null !== (tr = null === (pr = this.authoritative) || void 0 === pr ? void 0 : pr.dungeons) && void 0 !== tr ? tr : [],
          Cr = Lr > 0 ? rr : null !== (sr = Kr[Kr.indexOf(rr) - 1]) && void 0 !== sr ? sr : null,
          br = Lr > 0 ? rr.difficulties[Lr - 1] : null === Cr || void 0 === Cr ? void 0 : Cr.difficulties[0];
        if (null === Cr || void 0 === br) return null;
        const kr = this.translate(Cr.nameKey);
        if (null === br.unlockedBoss) return Cr === rr ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, br.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: kr
        }, br.difficulty);
        const Sr = this.translate(br.unlockedBoss.bossNameKey);
        return Cr === rr ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: Sr
        }, br.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: Sr,
            dungeon: kr
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(rr, Lr, tr) {
        return this.hintHighlighting(rr, Lr, "difficulty", {
          name: this.translate(Er[tr]),
          colour: Yr[tr],
          icon: null
        })
      }
      hintHighlighting(rr, Lr, tr, pr) {
        let {
          name: sr,
          colour: Kr,
          icon: Cr
        } = pr;
        const br = this.translate(rr, {
          ...Lr,
          [tr]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(rr, {
            ...Lr,
            [tr]: sr
          }),
          highlight: 2 === br.length ? {
            before: br[0],
            name: sr,
            after: br[1],
            colour: Kr,
            icon: Cr
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var rr, Lr, tr;
        const pr = null !== (rr = null === (Lr = this.authoritative) || void 0 === Lr ? void 0 : Lr.dungeons) && void 0 !== rr ? rr : [];
        var sr, Kr;
        pr.some((rr => rr.id === this.selected)) || (this.selected = null !== (sr = null === (Kr = pr[0]) || void 0 === Kr ? void 0 : Kr.id) && void 0 !== sr ? sr : null);
        const Cr = pr.map((rr => this.entry(rr)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: Cr,
          detail: null !== (tr = Cr.find((rr => rr.selected))) && void 0 !== tr ? tr : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const zL = ["mining", "farming", "foraging", "fishing", "combat"],
      UL = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      rt = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function Lt() {
      for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
      return Lr.map(((rr, Lr) => ({
        amount: rr,
        coins: UL[Lr],
        xp: rt[Lr]
      })))
    }
    const tt = Lt(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      pt = Lt(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      st = Lt(50, 100, 250, 500, 1e3, 2500, 5e3),
      Kt = Lt(25, 50, 100, 250, 500, 1e3),
      Ct = Lt(10, 25, 50, 100, 250, 500, 1e3),
      bt = Lt(1, 5, 10, 25, 50);

    function kt(rr, Lr) {
      return {
        id: rr,
        category: "fishing",
        item: Lr,
        drops: [Lr],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ct
      }
    }
    const St = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: pt
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: st
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: st
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: Kt
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: Kt
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: pt
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: tt
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: tt
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: tt
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: st
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: pt
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: pt
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: pt
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: st
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: st
      }, kt("wheatfish", "Wheatfish"), kt("darter", "Darter"), kt("sunset_minnow", "Sunset Minnow"), kt("root_flounder", "Root Flounder"), kt("greenfin_loach", "Greenfin Loach"), kt("red_strongfish", "Red Strongfish"), kt("green_strongfish", "Green Strongfish"), kt("boomerang_fish", "Boomerang Fish"), kt("seahorse", "Seahorse"), kt("spined_stickleback", "Spined Stickleback"), kt("moon_strongfish", "Moon Strongfish"), kt("boulder_bass", "Boulder Bass"), kt("grass_snapper", "Grass Snapper"), kt("crystal_wheatfish", "Crystalized Wheatfish", bt), kt("moonstone_pupfish", "Moonstone Pupfish", bt), kt("reedglass_minnow", "Reedglass Minnow"), kt("mangrove_herring", "Mangrove Herring"), kt("mudline_perch", "Mudline Perch"), kt("coastal_mullet", "Coastal Mullet"), kt("reef_sardine", "Reef Sardine"), kt("root_perch", "Root Perch"), kt("driftwood_catfish", "Driftwood Catfish"), kt("aether_minnow", "Aether Minnow"), kt("needlefish", "Tri-Pointed Needlefish"), kt("threadfin_bream", "Threadfin Bream"), kt("mudbelly_tilapia", "Mudbelly Tilapia"), kt("rotslab_eel", "Rotslab Eel"), kt("polarflash_electron", "Polarflash Electron"), kt("mireback_carp", "Mireback Carp"), kt("blackwater_bream", "Blackwater Bream"), kt("stone_grouper", "Stone Grouper"), kt("shadeback_ray", "Shadeback Ray"), kt("glacial_silverfish", "Glacial Silverfish"), kt("hatchetfish", "Hatchetfish"), kt("moonlit_boomerang", "Moonlit Boomerang Fish"), kt("murkborne_ray", "Murkborne Ray"), kt("bamboo_catfish", "Bamboo Catfish"), kt("mossback_arapaima", "Mossback Arapaima"), kt("murk_stingray", "Murk Stingray"), kt("channel_sawfish", "Channel Sawfish"), kt("boned_sturgeon", "Boned Sturgeon"), kt("oarfish", "Oarfish"), kt("snakehead", "Snakehead", bt), kt("eldertide_leviathan", "Eldertide Leviathan", bt), kt("pithead", "Pithead"), kt("electric_eel", "Electric Eel"), kt("shadow_darter", "Shadow Darter"), kt("abyss_carp", "Abyss Carp"), kt("nomai_moray", "Nomai Moray"), kt("silver_dragonfish", "Silver Dragonfish"), kt("giant_moray", "Giant Moray"), kt("coelacanth", "Coelacanth", bt), kt("frost_herring", "Frost Herring"), kt("permafrost_halibut", "Permafrost Halibut"), kt("glacial_lanternfish", "Glacial Lanternfish"), kt("frozen_grenadier", "Frozen Grenadier"), kt("blackfin_icefish", "Blackfin Icefish"), kt("moonfish", "Moonfish"), kt("alpha_strongfish", "Alpha Moon Strongfish"), kt("deep_lanternfish", "Deepwater Lanternfish", bt), kt("pearlescent_moonfish", "Pearlescent Moonfish", bt), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: pt
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: Kt
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: Kt
      }],
      Rt = (new Map(St.map((rr => [rr.id, rr]))), new Map),
      Nt = new Map;
    for (const ob of St) {
      for (const [rr, Lr] of Object.entries(null !== (yt = ob.blocks) && void 0 !== yt ? yt : {})) {
        var yt;
        Rt.set(rr, {
          collection: ob,
          amount: Lr
        })
      }
      for (const rr of null !== (qt = ob.drops) && void 0 !== qt ? qt : []) {
        var qt;
        Nt.set(rr, ob)
      }
    }

    function Bt(rr, Lr) {
      let tr = 0;
      for (; tr < rr.tiers.length && Lr >= rr.tiers[tr].amount;) tr++;
      return tr
    }
    const et = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function Zt(rr) {
      return et[rr - 1]
    }
    const vt = "skyblockCollectionsView";
    class wt extends kr {
      constructor(rr, Lr) {
        let tr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          pr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : rr => rr;
        super(rr, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = Lr, this.locale = tr, this.itemName = pr, this.counts = null, this.category = "mining", this.selected = St[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = rr => {
          this.category = rr, this.selected = this.inCategory(rr)[0].id, this.emit()
        }, this.select = rr => {
          this.selected = rr, this.emit()
        }
      }
      setTranslator(rr, Lr, tr) {
        this.translate = rr, this.locale = Lr, this.itemName = tr, this.emit()
      }
      WN(rr) {
        if (!this.oB)
          if ("collOpen" !== rr.kind) {
            (rr.collFull || null === this.counts) && (this.counts = new Map);
            for (const [Lr, tr] of rr.collCounts) this.counts.set(Lr, tr);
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
        var rr;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const Lr = this.inCategory(this.category).map((rr => this.collectionView(rr))),
          tr = St.reduce(((rr, Lr) => rr + this.tierOf(Lr)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: zL.map((rr => this.categoryView(rr))),
          collections: Lr,
          detail: null !== (rr = Lr.find((rr => rr.selected))) && void 0 !== rr ? rr : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(tr)
          })
        }
      }
      categoryView(rr) {
        const Lr = this.inCategory(rr),
          tr = Lr.reduce(((rr, Lr) => rr + this.tierOf(Lr)), 0),
          pr = Lr.reduce(((rr, Lr) => rr + Lr.tiers.length), 0);
        return {
          id: rr,
          label: this.translate(`skyblockGame:${rr}`),
          icon: eL[rr],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(tr),
            target: this.number(pr)
          }),
          selected: rr === this.category
        }
      }
      collectionView(rr) {
        var Lr, tr;
        const pr = null !== (Lr = this.counts.get(rr.id)) && void 0 !== Lr ? Lr : 0,
          sr = Bt(rr, pr),
          Kr = null !== (tr = rr.tiers[sr]) && void 0 !== tr ? tr : null,
          Cr = 0 === sr ? 0 : rr.tiers[sr - 1].amount;
        return {
          id: rr.id,
          name: this.itemName(rr.item),
          icon: rr.item,
          selected: rr.id === this.selected,
          locked: 0 === pr,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(pr)
          }),
          tier: 0 === sr ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(sr),
          percent: null === Kr ? 100 : Math.min(100, (pr - Cr) / (Kr.amount - Cr) * 100),
          progress: null === Kr ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(pr),
            target: this.number(Kr.amount)
          }),
          nextReward: null === Kr ? null : this.reward(rr, Kr.coins, Kr.xp)
        }
      }
      reward(rr, Lr, tr) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(Lr),
          xp: this.number(tr),
          skill: this.translate(`skyblockGame:${rr.category}`)
        })
      }
      tierLabel(rr) {
        return this.translate("skyblockGame:collectionTier", {
          tier: Zt(rr)
        })
      }
      tierOf(rr) {
        var Lr;
        return Bt(rr, null !== (Lr = this.counts.get(rr.id)) && void 0 !== Lr ? Lr : 0)
      }
      inCategory(rr) {
        return St.filter((Lr => Lr.category === rr))
      }
      number(rr) {
        return rr.toLocaleString(this.locale)
      }
    }
    const xt = "skyblockPortalTransitView",
      jt = "skyblockPortalArrival";
    class gt {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.qN = rr, this.storage = Lr, this.now = tr, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      WN(rr) {
        const Lr = {
          zoneNameKey: rr.transitZoneNameKey,
          variation: rr.transitZoneVariation,
          colour: rr.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(jt, Lr), this.show("departure", Lr.zoneNameKey, Lr.colour, rr.transitDurationMs, rr.transitDurationMs + 1500, (() => {
          this.storage.removeItem(jt)
        }))
      }
      resumeArrival(rr) {
        const Lr = this.storage.getItem(jt);
        this.storage.removeItem(jt), null === Lr || Lr.variation !== rr || this.now() - Lr.departedAt > 3e4 || this.show("arrival", Lr.zoneNameKey, Lr.colour, 3200, 2e4)
      }
      finishArrival(rr) {
        var Lr;
        "arrival" === (null === (Lr = this.view) || void 0 === Lr ? void 0 : Lr.phase) && this.view.token === rr && (this.clearTimer(), this.view = null, this.qN(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(rr, Lr, tr, pr, sr, Kr) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: rr,
          zoneNameKey: Lr,
          colour: tr,
          durationMs: pr
        }, this.qN(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.qN(null), null === Kr || void 0 === Kr || Kr()
        }), sr)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const ct = "skyblockDailyRewardView",
      lt = "skyblockDailyRewardCoin";
    class ft {
      constructor(rr, Lr, tr, pr) {
        let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          Cr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          br = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          kr = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.qN = rr, this.isBusy = Lr, this.holdQuestPopups = tr, this.onHeldCoinsChanged = pr, this.onCoinLanded = sr, this.onStarted = Kr, this.onFinished = Cr, this.onItemLanded = br, this.now = kr, this.QS = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var rr, Lr;
        return null !== (rr = null === (Lr = this.playing) || void 0 === Lr ? void 0 : Lr.view) && void 0 !== rr ? rr : null
      }
      getHeldCoins() {
        var rr, Lr;
        let tr = 0;
        for (const pr of this.QS) tr += pr.coins;
        return tr - (null !== (rr = null === (Lr = this.playing) || void 0 === Lr ? void 0 : Lr.released) && void 0 !== rr ? rr : 0)
      }
      WN(rr) {
        "dailyRewardClaimed" !== rr.kind ? (this.queue.push(rr), this.ON()) : this.QS.push({
          coins: rr.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      ON() {
        const rr = this.now();
        if (null === this.playing) return this.releaseUnshown(rr), void this.startNext(rr);
        const Lr = this.playing,
          tr = rr - Lr.startedAt,
          pr = Lr.view.flyingCoins,
          sr = function(rr, Lr) {
            let tr = 0;
            for (; tr < Lr && Ht(tr, Lr) <= rr;) tr++;
            return tr
          }(tr, pr);
        if (sr !== Lr.landed) {
          for (let rr = sr - Lr.landed > 2 ? sr - 1 : Lr.landed; rr < sr; rr++) this.onCoinLanded(rr, pr);
          Lr.landed = sr, Lr.released = Math.round(Lr.view.coins * sr / pr), this.onHeldCoinsChanged()
        }
        for (; Lr.itemsLanded < Lr.view.items.length && 2e3 + 160 * Lr.itemsLanded + 630 <= tr;) this.onItemLanded(Lr.itemsLanded), Lr.itemsLanded++;
        tr >= Lr.view.durationMs && (this.finish(), this.startNext(rr))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.QS = [], this.qN(null)
      }
      startNext(rr) {
        if (0 === this.queue.length || this.isBusy()) return;
        const Lr = this.queue.shift();
        this.token++;
        const tr = {
          token: this.token,
          day: Lr.dailyRewardDay,
          coins: Lr.dailyRewardCoins,
          items: Lr.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: Lr.dailyRewardDay === fr ? 24 : 14
        };
        this.playing = {
          view: tr,
          startedAt: rr,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.qN(tr), this.onStarted(tr)
      }
      finish() {
        this.QS.shift(), this.playing = null, this.holdQuestPopups(!1), this.qN(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(rr) {
        if (this.queue.length > 0 || 0 === this.QS.length) return;
        const Lr = this.QS.length;
        this.QS = this.QS.filter((Lr => rr - Lr.receivedAt < 6e4)), this.QS.length !== Lr && this.onHeldCoinsChanged()
      }
    }

    function ut(rr, Lr) {
      return 450 + 715 * rr / (Lr - 1)
    }

    function Ht(rr, Lr) {
      return ut(rr, Lr) + 650
    }
    const Et = "skyblockMailboxView";
    class Yt {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.qN = rr, this.isBusy = Lr, this.onStarted = tr, this.now = pr, this.waiting = [], this.playing = null, this.token = 0, this.itemName = rr => rr
      }
      getSnapshot() {
        var rr, Lr;
        return null !== (rr = null === (Lr = this.playing) || void 0 === Lr ? void 0 : Lr.view) && void 0 !== rr ? rr : null
      }
      setItemName(rr) {
        this.itemName = rr
      }
      WN(rr) {
        this.waiting.push(...rr.mailLetters), this.ON()
      }
      ON() {
        const rr = this.now();
        null !== this.playing && rr - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.qN(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(rr)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.qN(null)
      }
      start(rr) {
        const Lr = this.waiting.slice(0, 3);
        this.token++;
        const tr = {
          token: this.token,
          letters: Lr.map((rr => this.toView(rr))),
          more: this.waiting.length - Lr.length,
          durationMs: 4500 + 700 * Lr.length
        };
        this.waiting = [], this.playing = {
          view: tr,
          startedAt: rr
        }, this.qN(tr), this.onStarted(tr)
      }
      toView(rr) {
        return {
          coins: rr.mailCoins,
          items: rr.mailItems.map((rr => {
            var Lr;
            return {
              itemName: rr.mailItemName,
              amount: rr.mailItemAmount,
              label: null !== (Lr = rr.mailItemLabel) && void 0 !== Lr ? Lr : this.itemName(rr.mailItemName)
            }
          })),
          reasonKey: rr.mailReasonKey,
          reasonParams: rr.mailReasonParams
        }
      }
    }
    const Ft = "skyblockQuestGraphView",
      it = "skyblockDevQuestJump";

    function nt(rr) {
      if (0 === rr.length) return "";
      const Lr = [`M ${rr[0].x} ${rr[0].y}`];
      for (let pr = 1; pr < rr.length - 1; pr++) {
        const tr = rr[pr + 1];
        Lr.push(`Q ${rr[pr].x} ${rr[pr].y} ${(rr[pr].x+tr.x)/2} ${(rr[pr].y+tr.y)/2}`)
      }
      const tr = rr[rr.length - 1];
      return Lr.push(`L ${tr.x} ${tr.y}`), Lr.join(" ")
    }

    function Dt(rr, Lr) {
      return rr < Lr ? `${rr}|${Lr}` : `${Lr}|${rr}`
    }
    class Tt extends kr {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          Cr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          br = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(rr, tr, pr), this.translate = Lr, this.requestJump = sr, this.requestArrive = Kr, this.storage = Cr, this.now = br, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = rr => {
          rr !== this.hoveredId && (this.hoveredId = rr, this.emit())
        }, this.jump = rr => {
          this.close(), this.requestJump(rr)
        }
      }
      WN(rr) {
        if (!this.oB)
          if ("graph" !== rr.kind) {
            if ("jumping" === rr.kind) {
              const Lr = {
                questId: rr.graphQuestId,
                variation: rr.graphVariation,
                completes: rr.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(it, Lr)
            }
          } else {
            const Lr = ++this.graphCount;
            tr.e(135).then((() => tr(7701))).then((tr => {
              let {
                default: pr
              } = tr;
              this.oB || Lr !== this.graphCount || (this.layout = function(rr, Lr, tr) {
                var pr, sr;
                const Kr = new rr.graphlib.Graph;
                Kr.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), Kr.setDefaultEdgeLabel((() => ({})));
                const Cr = new Set;
                for (const Rr of Lr) Cr.add(Rr.graphQuestId), Kr.setNode(Rr.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const br = tr.filter((rr => Cr.has(rr.graphFromId) && Cr.has(rr.graphToId) && rr.graphFromId !== rr.graphToId)),
                  kr = new Map;
                for (const Rr of [...br].sort(((rr, Lr) => Number("awaits" === rr.graphEdgeKind) - Number("awaits" === Lr.graphEdgeKind)))) {
                  const rr = Dt(Rr.graphFromId, Rr.graphToId);
                  kr.has(rr) || (kr.set(rr, Rr), Kr.setEdge(Rr.graphFromId, Rr.graphToId))
                }
                rr.layout(Kr);
                const Sr = Kr.graph();
                return {
                  width: Math.ceil(null !== (pr = Sr.width) && void 0 !== pr ? pr : 0),
                  height: Math.ceil(null !== (sr = Sr.height) && void 0 !== sr ? sr : 0),
                  nodes: Lr.map((rr => {
                    var Lr, tr;
                    const pr = Kr.node(rr.graphQuestId);
                    return {
                      node: rr,
                      left: (null !== (Lr = pr.x) && void 0 !== Lr ? Lr : 0) - 95,
                      top: (null !== (tr = pr.y) && void 0 !== tr ? tr : 0) - 26
                    }
                  })),
                  edges: br.map((rr => {
                    var Lr;
                    const tr = kr.get(Dt(rr.graphFromId, rr.graphToId)),
                      pr = null !== (Lr = Kr.edge(tr.graphFromId, tr.graphToId).points) && void 0 !== Lr ? Lr : [];
                    return {
                      edge: rr,
                      key: `${rr.graphFromId}|${rr.graphToId}|${rr.graphEdgeKind}`,
                      path: nt(tr.graphFromId === rr.graphFromId ? pr : [...pr].reverse())
                    }
                  })),
                  plans: new Map(Lr.map((rr => [rr.graphQuestId, new Set([rr.graphQuestId, ...rr.graphPlanIds])])))
                }
              }(pr, rr.graphNodes, rr.graphEdges), this.show())
            })).catch((rr => {
              console.error("The quest graph could not be laid out", rr)
            }))
          }
      }
      resumeJump(rr) {
        const Lr = this.storage.getItem(it);
        this.storage.removeItem(it), null === Lr || Lr.variation !== rr || this.now() - Lr.departedAt > 6e4 || this.requestArrive(Lr.questId, Lr.completes)
      }
      setTranslator(rr) {
        this.translate = rr, this.emit()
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
        var rr, Lr;
        return null !== (rr = null === this.hoveredId || null === (Lr = this.layout) || void 0 === Lr ? void 0 : Lr.plans.get(this.hoveredId)) && void 0 !== rr ? rr : new Set
      }
      buildSnapshot() {
        const rr = this.layout;
        if (null === rr) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const Lr = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: rr.width,
          height: rr.height,
          nodes: rr.nodes.map((rr => {
            let {
              node: tr,
              left: pr,
              top: sr
            } = rr;
            return {
              id: tr.graphQuestId,
              name: this.translate(tr.graphNameKey),
              detail: null === tr.graphGiverName ? tr.graphZoneId : `${tr.graphGiverName} \xb7 ${tr.graphZoneId}`,
              state: tr.graphState,
              left: pr,
              top: sr,
              inPlan: Lr.has(tr.graphQuestId),
              hovered: tr.graphQuestId === this.hoveredId
            }
          })),
          edges: rr.edges.map((rr => {
            let {
              edge: tr,
              key: pr,
              path: sr
            } = rr;
            return {
              key: pr,
              kind: tr.graphEdgeKind,
              path: sr,
              inPlan: Lr.has(tr.graphFromId) && Lr.has(tr.graphToId)
            }
          })),
          planning: Lr.size > 0
        }
      }
    }
    var Jt = tr(39244);
    const Wt = 250,
      Pt = 2150,
      ot = -2.8,
      Ot = 2.2,
      At = -27,
      dt = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      It = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      Xt = Math.round(50 + 1e3 * (It.delay + It.period / 2)),
      Mt = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      ht = Array.from({
        length: 26
      }, ((rr, Lr) => {
        const tr = 2.39996 * Lr,
          pr = .5 + .618034 * Lr % 1 * .23,
          sr = Lr % 3 !== 2;
        return {
          rune: sr ? Mt[7 * Lr % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(tr)*pr).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(tr)*pr).toFixed(3)})`,
            "--spin": 40 * (Lr % 5 - 2) + "deg",
            "--size": (sr ? 1 + Lr % 4 * .2 : .3 + Lr % 2 * .15) + "rem",
            "--duration": `${(1.8+7*Lr%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*Lr%3).toFixed(2)}s`
          }
        }
      }));

    function mt(rr, Lr) {
      return Array.from({
        length: 30 + 3 * rr + (Lr ? 10 : 0)
      }, ((rr, Lr) => {
        const tr = Lr < 4,
          pr = tr ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          sr = tr ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          Kr = tr ? 2.2 : .6 + Math.random(),
          Cr = tr ? .3 : Math.random() < .5 ? .16 : .24,
          br = tr ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": pr,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${sr.toFixed(2)}rem`,
          "--length": `${Kr.toFixed(2)}rem`,
          "--width": `${Cr}rem`,
          "--duration": `${Math.round(br)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function Gt(rr) {
      let {
        zeta: Lr,
        period: tr
      } = rr;
      const pr = 2 * Math.PI / tr;
      return {
        w: pr,
        decay: Lr * pr / Math.sqrt(1 - Lr * Lr)
      }
    }
    let Qt = !1;

    function Vt() {
      if (Qt) return;
      Qt = !0;
      const rr = document.createElement("style");
      rr.textContent = function() {
        const rr = Gt(dt),
          Lr = Gt(It),
          tr = Lr => Math.exp(-rr.decay * Lr) * Math.sin(rr.w * Lr),
          pr = tr(Math.atan(rr.w / rr.decay) / rr.w),
          sr = .25,
          Kr = 2.15,
          Cr = Math.round(215),
          br = [];
        for (let kr = 0; kr <= Cr; kr++) {
          const rr = kr / Cr * Kr;
          let Sr = Math.sin(Math.min(rr, sr) / sr * Math.PI / 2) ** 2,
            Rr = 0,
            Nr = 1,
            yr = 1 - .2 * Sr,
            qr = 1;
          if (rr >= sr) {
            const Cr = rr - sr,
              br = Math.max(0, Cr - .05);
            Sr = Math.exp(-br / .05), Rr = tr(br + dt.lead * (1 - Math.exp(-br / dt.rush))) / pr;
            const kr = br - It.delay,
              Br = kr <= 0 ? 0 : 1 - Math.exp(-Lr.decay * kr) * (Math.cos(Lr.w * kr) + Lr.decay / Lr.w * Math.sin(Lr.w * kr)),
              ar = Math.max(0, (rr - 1.77) / (Kr - 1.77));
            Nr = (1 + (It.to - 1) * Br) * (1 + .08 * ar), yr = 1.1 + 1.5 * Math.exp(-Cr / .07) + .3 * Math.exp(-(((1e3 * Cr - Xt) / 100) ** 2)) + .8 * ar, qr = 1 - ar ** 1.5
          }
          const Br = .15 * Sr + ot * Rr,
            ar = -.1 * Sr + Ot * Rr,
            er = 3 * Sr + At * Rr;
          br.push(`${(kr/Cr*100).toFixed(3)}% { opacity: ${qr.toFixed(3)}; transform: translate(${Br.toFixed(3)}rem, ${ar.toFixed(3)}rem) rotate(${er.toFixed(2)}deg) scale(${Nr.toFixed(3)}); filter: brightness(${yr.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${br.join(" ")} }`
      }(), document.head.append(rr)
    }
    const zt = "skyblockForgeView",
      Ut = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class rp extends kr {
      constructor(rr, Lr, tr, pr, sr) {
        super(rr, tr, pr), this.translate = Lr, this.requestForge = sr, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.pacing = null, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (rr, Lr) => {
          var tr, pr;
          null !== this.forging || (null !== (tr = this.owned[(0, Jt.n)(Lr, rr)]) && void 0 !== tr ? tr : 0) <= 0 || (this.selected[rr] = this.selected[rr] === Lr ? null : Lr, this.status = null, null === (pr = this.onPartSelected) || void 0 === pr || pr.call(this), this.emit())
        }, this.forge = rr => {
          var Lr, tr;
          const pr = this.selectedParts();
          if (null === pr || this.isPending() || !this.open) return;
          const sr = (0, Jt.l)(pr);
          if (null === sr || sr.coalCost > this.coal) return;
          const Kr = this.preview(sr),
            Cr = null !== (Lr = null === (tr = this.onForgeStarted) || void 0 === tr ? void 0 : tr.call(this, Kr.tier, Kr.named, rr)) && void 0 !== Lr ? Lr : () => {};
          if (this.dropArrival(), rr) {
            const rr = {
              id: ++this.forgeId,
              preview: Kr,
              timers: [],
              stopSounds: Cr,
              landed: !1,
              reply: null
            };
            rr.timers.push(setTimeout((() => {
              rr.landed = !0, null !== rr.reply && (this.apply(rr.reply), rr.reply = null, this.emit())
            }), Wt), setTimeout((() => {
              this.finishForge(rr)
            }), Pt)), this.forging = rr
          }
          this.awaitingReply = !0, this.pacing = setTimeout((() => {
            this.pacing = null, this.emit()
          }), 2500), this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestForge(pr)
        }, this.snapshot = this.buildSnapshot()
      }
      WN(rr) {
        var Lr;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === rr.forgeMessageKind) return this.dropForge(), this.apply(rr), this.status = null, this.show(), void(null === (Lr = this.onOpened) || void 0 === Lr || Lr.call(this));
        const tr = this.forging;
        if (null !== tr && null !== rr.forgeRefusalKey) this.dropForge();
        else if (null !== tr && !tr.landed) return void(tr.reply = rr);
        this.apply(rr), this.emit()
      }
      apply(rr) {
        if (this.owned = rr.forgeOwnedParts, this.coal = rr.forgeCoalOwned, this.keepSelectionOwned("open" === rr.forgeMessageKind), null !== rr.forgeForgedSwordId) {
          var Lr;
          const tr = (0, Jt.l)(rr.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (Lr = null === tr || void 0 === tr ? void 0 : tr.displayName) && void 0 !== Lr ? Lr : ""
            }
          }
        } else null !== rr.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: rr.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(rr) {
        this.translate = rr, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(rr) {
        var Lr;
        this.forging = null;
        const tr = this.selectedParts(),
          pr = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: rr.id,
          sameSword: null !== tr && (null === (Lr = (0, Jt.l)(tr)) || void 0 === Lr ? void 0 : Lr.displayName) === rr.preview.name,
          timer: pr
        }, this.emit()
      }
      dropForge() {
        const rr = this.forging;
        if (null !== rr) {
          this.forging = null;
          for (const Lr of rr.timers) clearTimeout(Lr);
          rr.stopSounds(), null !== rr.reply && this.apply(rr.reply)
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
        var rr, Lr, tr;
        const pr = this.selectedParts(),
          sr = null === pr ? null : (0, Jt.l)(pr),
          Kr = null !== (rr = null === (Lr = this.forging) || void 0 === Lr ? void 0 : Lr.preview) && void 0 !== rr ? rr : null === sr ? null : this.preview(sr);
        return {
          enabled: this.received,
          open: this.open,
          slots: Jt.j.map((rr => ({
            kind: rr,
            label: this.translate(Ut[rr]),
            parts: this.partsFor(rr)
          }))),
          coalOwned: this.coal,
          preview: Kr,
          unformedSword: Jt.h[null !== (tr = this.selected.Blade) && void 0 !== tr ? tr : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((rr => rr > 0)),
          canForge: null !== Kr && !Kr.coalShort && !this.isPending(),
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
      preview(rr) {
        return {
          name: rr.displayName,
          lore: rr.lore,
          baseSword: rr.baseSword,
          enchantmentTier: rr.enchantmentTier,
          tier: Number(rr.enchantmentTier.slice(-1)),
          named: rr.named,
          stats: this.stats(rr),
          effects: rr.effects,
          coalCost: rr.coalCost,
          coalShort: null === this.forging && rr.coalCost > this.coal
        }
      }
      partsFor(rr) {
        const Lr = [];
        for (const pr of Jt.f) {
          var tr;
          const sr = (0, Jt.n)(pr, rr),
            Kr = null !== (tr = this.owned[sr]) && void 0 !== tr ? tr : 0;
          Kr > 0 && Lr.push({
            material: pr,
            itemName: sr,
            owned: Kr,
            selected: this.selected[rr] === pr,
            placeholder: !1
          })
        }
        if (0 === Lr.length) {
          const tr = Jt.f[0];
          Lr.push({
            material: tr,
            itemName: (0, Jt.n)(tr, rr),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return Lr
      }
      stats(rr) {
        const Lr = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${rr.powerMultiplier.toFixed(2)}`,
          better: rr.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${rr.damageMultiplier.toFixed(2)}`,
          better: rr.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/rr.cooldownMultiplier).toFixed(2)}`,
          better: rr.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${rr.knockbackMultiplier.toFixed(2)}`,
          better: rr.knockbackMultiplier > 1
        }];
        return rr.reachBonus > 0 && Lr.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${rr.reachBonus.toFixed(1)}`,
          better: !0
        }), rr.damageReduction > 0 && Lr.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*rr.damageReduction)}%`,
          better: !0
        }), Lr
      }
      selectedParts() {
        const {
          Blade: rr,
          Guard: Lr,
          Handle: tr
        } = this.selected;
        return null === rr || null === Lr || null === tr ? null : {
          blade: rr,
          guard: Lr,
          handle: tr
        }
      }
      keepSelectionOwned(rr) {
        for (const tr of Jt.j) {
          var Lr;
          const pr = this.selected[tr];
          if (null !== pr && (null !== (Lr = this.owned[(0, Jt.n)(pr, tr)]) && void 0 !== Lr ? Lr : 0) > 0) continue;
          if (!rr) {
            this.selected[tr] = null;
            continue
          }
          const sr = [...Jt.f].reverse().find((rr => {
            var Lr;
            return (null !== (Lr = this.owned[(0, Jt.n)(rr, tr)]) && void 0 !== Lr ? Lr : 0) > 0
          }));
          this.selected[tr] = null !== sr && void 0 !== sr ? sr : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), null !== this.pacing && (clearTimeout(this.pacing), this.pacing = null), super.dispose()
      }
    }
    const Lp = "skyblockSmugglerView",
      tp = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class pp extends kr {
      constructor(rr, Lr, tr, pr, sr) {
        super(rr, tr, pr), this.translate = Lr, this.requestBuy = sr, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.pacing = null, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = rr => rr, this.onBought = null, this.buy = rr => {
          const Lr = this.deals[rr];
          void 0 !== Lr && !this.isPending() && this.open && !this.soldOut.has(rr) && this.canAfford(Lr) && (this.awaitingReply = !0, this.pacing = setTimeout((() => {
            this.pacing = null, this.emit()
          }), 2500), this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestBuy(this.day, rr))
        }, this.snapshot = this.buildSnapshot()
      }
      WN(rr) {
        if (this.received = !0, this.day = rr.smugglerDay, this.deals = rr.smugglerDeals, this.rivets = rr.smugglerRivetsOwned, this.crests = rr.smugglerCrestsOwned, this.soldOut = new Set(rr.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + rr.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === rr.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = rr.smugglerBoughtSlot, null !== rr.smugglerBoughtSlot) {
          var Lr, tr;
          const pr = this.deals[rr.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === pr ? "" : this.dealName(pr),
              amount: String(null !== (Lr = null === pr || void 0 === pr ? void 0 : pr.smugglerDealAmount) && void 0 !== Lr ? Lr : 0)
            }
          }, this.boughtCount++, null === (tr = this.onBought) || void 0 === tr || tr.call(this)
        } else null !== rr.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: rr.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(rr, Lr, tr) {
        this.translate = rr, void 0 !== tr && (this.itemName = tr), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(rr) {
        if (null !== rr.smugglerDealUniqueName) return rr.smugglerDealUniqueName;
        const Lr = tp[rr.smugglerDealItem];
        return void 0 === Lr ? this.itemName(rr.smugglerDealItem) : this.translate(Lr)
      }
      canAfford(rr) {
        return rr.smugglerDealRivets <= this.rivets && rr.smugglerDealCrests <= this.crests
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
          deals: this.deals.map(((rr, Lr) => ({
            slot: Lr,
            itemName: rr.smugglerDealItem,
            displayName: this.dealName(rr),
            enchantmentTier: rr.smugglerDealEnchantmentTier,
            amount: rr.smugglerDealAmount,
            rivets: rr.smugglerDealRivets,
            crests: rr.smugglerDealCrests,
            soldOut: this.soldOut.has(Lr),
            justBought: this.boughtSlot === Lr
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
    const sp = "skyblockPassageView",
      Kp = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function Cp(rr, Lr) {
      return rr(Kp[Lr])
    }

    function bp(rr, Lr, tr, pr) {
      const sr = Math.ceil((tr - pr) / 864e5),
        Kr = Cp(rr, Lr);
      return sr > 1 ? rr("skyblockGame:passageNextDays", {
        phase: Kr,
        days: String(sr)
      }) : rr("skyblockGame:passageNextSoon", {
        phase: Kr
      })
    }
    class kp extends kr {
      constructor(rr, Lr, tr, pr) {
        let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(rr, tr, pr), this.translate = Lr, this.now = sr, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = rr => rr, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      WN(rr) {
        this.message = rr, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(rr, Lr, tr) {
        this.translate = rr, void 0 !== tr && (this.itemName = tr), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(rr) {
        return {
          itemName: rr.passageFish,
          displayName: this.itemName(rr.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(rr.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const rr = this.message;
        return null === rr ? {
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
          phase: rr.passagePhase,
          phaseName: Cp(this.translate, rr.passagePhase),
          visitors: rr.passageVisitors.map((rr => this.describe(rr))),
          resting: this.describe(rr.passageResting),
          nextPhase: rr.passageNextPhase,
          next: bp(this.translate, rr.passageNextPhase, rr.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    var Sp = tr(40872);
    const Rp = "skyblockKeepersChairView";
    class Np extends kr {
      constructor(rr, Lr, tr, pr, sr) {
        let Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          Cr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : new Sp.c;
        super(rr, tr, pr), this.translate = Lr, this.requestAim = sr, this.now = Kr, this.pacer = Cr, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.unsubscribePacer = void 0, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = rr => rr, this.aim = rr => {
          !this.awaitingReply && this.open && this.atChair && rr !== this.favoured && (null === rr || this.islands.some((Lr => Lr.keepersChairIslandId === rr && Lr.keepersChairIslandRelit))) && this.pacer.tryStart() && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestAim(null !== rr && void 0 !== rr ? rr : "none"))
        }, this.snapshot = this.buildSnapshot(), this.unsubscribePacer = Cr.subscribe((() => {
          this.emit()
        }))
      }
      WN(rr) {
        var Lr, tr;
        this.received = !0;
        const pr = this.favoured,
          sr = this.atChair;
        var Kr;
        return this.islands = rr.keepersChairIslands, this.favoured = rr.keepersChairFavoured, this.passage = null !== (Lr = rr.keepersChairPassage) && void 0 !== Lr ? Lr : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (tr = rr.keepersChairAtChair) || void 0 === tr || tr, "place" === rr.keepersChairMessageKind ? (!sr && this.atChair && "refused" === (null === (Kr = this.status) || void 0 === Kr ? void 0 : Kr.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === rr.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== rr.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: rr.keepersChairRefusalKey,
          island: null
        } : this.favoured !== pr && (this.status = null === this.favoured ? {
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
      receivePassage(rr) {
        this.received && (this.passage = rr, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(rr, Lr, tr) {
        this.translate = rr, void 0 !== tr && (this.itemName = tr), this.emit()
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
      islandName(rr) {
        const Lr = this.islands.find((Lr => Lr.keepersChairIslandId === rr));
        return void 0 === Lr ? rr : this.translate(Lr.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const rr = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          Lr = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((rr => {
            const Lr = rr.keepersChairFeaturedFish;
            return {
              id: rr.keepersChairIslandId,
              name: this.translate(rr.keepersChairIslandNameKey),
              relit: rr.keepersChairIslandRelit,
              featuredFish: null === Lr ? null : {
                itemName: Lr,
                displayName: this.itemName(Lr)
              },
              favoured: rr.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.isPending(),
          status: null === rr ? null : {
            tone: rr.tone,
            text: this.translate(rr.key, null === rr.island ? void 0 : {
              island: this.islandName(rr.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === Lr ? null : {
            phase: Lr.keepersChairPassagePhase,
            phaseName: Cp(this.translate, Lr.keepersChairPassagePhase),
            nextPhase: Lr.keepersChairPassageNextPhase,
            next: bp(this.translate, Lr.keepersChairPassageNextPhase, Lr.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), this.unsubscribePacer(), super.dispose()
      }
    }
    const yp = "skyblockReachLogView",
      qp = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      Bp = "Caught Fish",
      ap = [1, 2, 4];

    function ep(rr, Lr) {
      return rr.map((rr => ({
        ...rr,
        reachLogPageFish: rr.reachLogPageFish.map((rr => ({
          ...rr,
          reachLogFishFresh: Lr(rr)
        })))
      })))
    }
    class Zp extends kr {
      constructor(rr, Lr, tr, pr, sr) {
        let Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : new Sp.c;
        super(rr, tr, pr), this.translate = Lr, this.requestOpen = sr, this.pacer = Kr, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.unsubscribePacer = void 0, this.itemName = rr => rr, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : this.pacer.tryStart() && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestOpen()))
        }, this.selectPage = rr => {
          this.pages.some((Lr => Lr.reachLogIslandId === rr)) && (this.selected = rr, this.emit())
        }, this.snapshot = this.buildSnapshot(), this.unsubscribePacer = Kr.subscribe((() => {
          this.emit()
        }))
      }
      WN(rr) {
        if (this.received = !0, "status" === rr.reachLogMessageKind) return !0 === rr.reachLogNews && this.markNews(), this.serverFresh = rr.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const Lr = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== rr.reachLogMessageKind)
          if (this.pageViews = null, this.pages = ep(rr.reachLogPages, (rr => rr.reachLogFishFresh || this.heldFresh.has(rr.reachLogFishItem))), this.letGoShown = rr.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, Lr) this.showPages();
          else {
            for (const rr of this.pages)
              for (const Lr of rr.reachLogPageFish) Lr.reachLogFishFresh && this.heldFresh.add(Lr.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(rr, Lr, tr) {
        this.translate = rr, this.pageViews = null, void 0 !== tr && (this.itemName = tr), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = ep(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var rr, Lr, tr, pr;
        const sr = this.pages.find((rr => rr.reachLogPageFish.some((rr => rr.reachLogFishFresh))));
        if (void 0 !== sr) return sr.reachLogIslandId;
        if (null !== this.selected && this.pages.some((rr => rr.reachLogIslandId === this.selected))) return this.selected;
        return null !== (rr = null !== (Lr = null === (tr = this.pages.filter((rr => rr.reachLogIslandAwake)).at(-1)) || void 0 === tr ? void 0 : tr.reachLogIslandId) && void 0 !== Lr ? Lr : null === (pr = this.pages[0]) || void 0 === pr ? void 0 : pr.reachLogIslandId) && void 0 !== rr ? rr : null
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
        return this.pages.map((rr => {
          var Lr;
          return {
            id: rr.reachLogIslandId,
            name: this.translate(rr.reachLogIslandNameKey),
            awake: rr.reachLogIslandAwake,
            gold: rr.reachLogPageGold,
            caught: rr.reachLogPageFish.filter((rr => rr.reachLogFishCaught && !rr.reachLogFishVisitor)).length,
            total: rr.reachLogPageFish.filter((rr => !rr.reachLogFishVisitor)).length,
            fish: rr.reachLogPageFish.map((rr => {
              const Lr = rr.reachLogFishBestKg;
              return {
                itemName: rr.reachLogFishItem,
                name: rr.reachLogFishCaught ? this.itemName(rr.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: rr.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / rr.reachLogFishChance))
                }),
                best: rr.reachLogFishCaught ? null === Lr ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: Lr.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: rr.reachLogFishMarks,
                ribbons: ap.map((Lr => 0 !== (rr.reachLogFishRibbons & Lr))),
                glimmer: 0 !== (8 & rr.reachLogFishRibbons),
                halo: 0 !== (32 & rr.reachLogFishRibbons),
                fresh: rr.reachLogFishFresh,
                visitor: rr.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (Lr = rr.reachLogPageReturner) && void 0 !== Lr ? Lr : null)
          }
        }))
      }
      buildReturner(rr) {
        return null === rr ? null : {
          itemName: rr.reachLogReturnerFishItem,
          line: this.translate(rr.reachLogReturnerLineKey, {
            name: this.translate(rr.reachLogReturnerNameKey),
            trinket: this.translate(rr.reachLogReturnerTrinketKey)
          }),
          back: rr.reachLogReturnerBack
        }
      }
      receivePassagePhase(rr) {
        null !== this.passagePhase && this.passagePhase !== rr && (this.pagesCurrent = !1), this.passagePhase = rr
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), this.unsubscribePacer(), super.dispose()
      }
    }
    const vp = "skyblockLampLightView";
    class wp {
      constructor(rr, Lr, tr, pr) {
        this.qN = rr, this.translate = Lr, this.requestCommand = tr, this.pacer = pr, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.awaitingTag = null, this.awaitingOff = !1, this.offQueued = !1, this.offTag = null, this.lastTag = 0, this.replyTimeout = null, this.offTimeout = null, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.oB = !1, this.unsubscribePacer = void 0, this.removePriority = void 0, this.getSnapshot = () => this.snapshot, this.setRelease = rr => {
          rr ? this.send("release on") : this.awaitingOff || (this.awaitingOff = !0, this.offQueued = !0, this.sendQueuedOff(), this.emit())
        }, this.buy = rr => {
          this.send(`buy ${rr}`)
        }, this.socket = rr => {
          this.send(`socket ${null!==rr&&void 0!==rr?rr:nr}`)
        }, this.wearTint = rr => {
          this.send(`tint ${null!==rr&&void 0!==rr?rr:nr}`)
        }, this.setSituation = rr => {
          this.situation = rr, this.emit()
        }, this.snapshot = this.buildSnapshot(), this.unsubscribePacer = pr.subscribe((() => {
          this.sendQueuedOff(), this.emit()
        })), this.removePriority = pr.addPriority({
          waiting: () => this.offQueued,
          flush: () => {
            this.sendQueuedOff()
          }
        })
      }
      WN(rr) {
        if (this.message = rr, null !== rr.lampLightShop && (this.shop = rr.lampLightShop), "open" === rr.lampLightKind && (this.refusalKey = null), "reply" === rr.lampLightKind) {
          var Lr;
          const sr = null !== (Lr = rr.lampLightReplyTag) && void 0 !== Lr ? Lr : null,
            Kr = null !== sr && sr === this.offTag;
          var tr, pr;
          if (Kr ? this.settleOff() : null !== sr && sr !== this.awaitingTag || this.settleReply(), this.refusalKey = rr.lampLightRefusalKey, null !== rr.lampLightBought && !Kr) this.sparkle = {
            id: rr.lampLightBought,
            count: (null !== (tr = null === (pr = this.sparkle) || void 0 === pr ? void 0 : pr.count) && void 0 !== tr ? tr : 0) + 1
          }
        }
        rr.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === rr.lampLightKind && (this.lastGained = rr.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(rr) {
        rr !== this.atChair && (this.atChair = rr, rr && (this.refusalKey = null), this.emit())
      }
      setTranslator(rr, Lr) {
        this.translate = rr, this.locale = null !== Lr && void 0 !== Lr ? Lr : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.clearReplyTimeout(), this.settleOff(), this.unsubscribePacer(), this.removePriority(), this.message = null, this.shop = null, this.emit(), this.oB = !0
      }
      send(rr) {
        var Lr;
        if (null !== this.awaitingTag || "ready" !== (null === (Lr = this.message) || void 0 === Lr ? void 0 : Lr.lampLightStatus) || !this.atChair) return;
        if (this.sendQueuedOff(), this.offQueued || !this.pacer.tryStart()) return;
        const tr = this.nextTag();
        this.awaitingTag = tr, this.replyTimeout = setTimeout((() => {
          this.replyTimeout = null, this.awaitingTag = null, this.emit()
        }), 8e3), this.requestCommand(`lamplight-${rr} ${tr}`), this.emit()
      }
      sendQueuedOff() {
        if (!this.offQueued || !this.pacer.canSendPriority()) return;
        this.offQueued = !1;
        const rr = this.nextTag();
        this.offTag = rr, this.pacer.start(), this.offTimeout = setTimeout((() => {
          this.offTimeout = null, this.awaitingOff = !1, this.offTag = null, this.emit()
        }), 8e3), this.requestCommand(`lamplight-release off ${rr}`)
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
        this.oB || (this.snapshot = this.buildSnapshot(), this.qN(this.snapshot))
      }
      formatLight(rr) {
        return Math.floor(rr).toLocaleString(this.locale)
      }
      formatPercent(rr) {
        const Lr = 100 * rr;
        return Lr >= 10 ? Math.round(Lr).toLocaleString(this.locale) : Lr.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(rr, Lr) {
        if ("bite" === rr) return this.translate("skyblockGame:lampLightBite", {
          seconds: (Lr.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === rr) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(Lr.lampLightRareChance)
        });
        if ("notice" === rr) return null === Lr.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(Lr.lampLightNoticeChance)
        });
        const tr = "meter" === rr ? Lr.lampLightMeterCatches : Lr.lampLightBloomCatches;
        return null === tr ? null : this.translate("meter" === rr ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(tr))
        })
      }
      oddsLines(rr, Lr) {
        const tr = (rr, Lr) => {
            var tr;
            return null !== (tr = {
              bite: Lr.lampLightBiteMs,
              rare: Lr.lampLightRareChance,
              meter: Lr.lampLightMeterCatches,
              bloom: Lr.lampLightBloomCatches,
              notice: Lr.lampLightNoticeChance
            } [rr]) && void 0 !== tr ? tr : 0
          },
          pr = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          sr = [];
        for (const Kr of ["bite", "rare", "meter", "bloom", "notice"]) {
          const Cr = this.formatOdds(Kr, rr),
            br = this.formatOdds(Kr, Lr);
          if (null === Cr || null === br || "bite" !== Kr && "rare" !== Kr && Cr === br) continue;
          const kr = tr(Kr, Lr) - tr(Kr, rr),
            Sr = pr[Kr] ? kr < 0 : kr > 0;
          sr.push({
            label: Kr,
            before: Cr,
            after: br,
            tone: Cr === br ? "same" : Sr ? "better" : "worse"
          })
        }
        return sr
      }
      charmView(rr, Lr, tr) {
        const pr = rr.lampLightCharmId.charAt(0).toUpperCase() + rr.lampLightCharmId.slice(1),
          sr = "bloom" === this.situation;
        return {
          id: rr.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${pr}`),
          effect: this.translate(`skyblockGame:lampLightCharm${pr}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(rr.lampLightCharmCost)
          }),
          owned: rr.lampLightCharmOwned,
          affordable: tr >= rr.lampLightCharmCost,
          socketed: Lr.lampLightSocketed === rr.lampLightCharmId,
          lines: this.oddsLines(sr ? Lr.lampLightBareBloom : Lr.lampLightBareOpen, sr ? rr.lampLightCharmBloom : rr.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var rr, Lr, tr, pr;
        const sr = this.message,
          Kr = "ready" === (null === sr || void 0 === sr ? void 0 : sr.lampLightStatus) ? this.shop : null,
          Cr = null !== (rr = null === sr || void 0 === sr ? void 0 : sr.lampLightBalance) && void 0 !== rr ? rr : 0,
          br = this.atChair,
          kr = "loading" === (null === sr || void 0 === sr ? void 0 : sr.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === sr || void 0 === sr ? void 0 : sr.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          Sr = "ready" !== (null === sr || void 0 === sr ? void 0 : sr.lampLightStatus) || br ? null !== (Lr = this.refusalKey) && void 0 !== Lr ? Lr : kr : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== sr && "locked" !== sr.lampLightStatus,
          status: null !== (tr = null === sr || void 0 === sr ? void 0 : sr.lampLightStatus) && void 0 !== tr ? tr : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(Cr)
          }),
          releasing: null !== (pr = null === sr || void 0 === sr ? void 0 : sr.lampLightReleasing) && void 0 !== pr && pr,
          gained: null === sr || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === sr || void 0 === sr ? void 0 : sr.lampLightStatus) && br && !this.isPending(),
          situation: this.situation,
          shop: null === Kr ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: Kr.lampLightOddsRod,
              island: this.translate(Kr.lampLightIslandNameKey)
            }),
            heldRod: null !== Kr.lampLightHeldRod,
            charms: Kr.lampLightCharms.map((rr => this.charmView(rr, Kr, Cr))),
            tints: Kr.lampLightTints.map((rr => {
              const Lr = rr.lampLightTintId,
                [tr, pr, sr] = rr.lampLightTintColour;
              return {
                id: Lr,
                name: this.translate(`skyblockGame:lampLightTint${Lr.charAt(0).toUpperCase()}${Lr.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(rr.lampLightTintCost)
                }),
                owned: rr.lampLightTintOwned,
                affordable: Cr >= rr.lampLightTintCost,
                wearing: Kr.lampLightTint === Lr,
                colour: `rgb(${tr}, ${pr}, ${sr})`
              }
            })),
            wearingIslandColours: null === Kr.lampLightTint
          },
          notice: null === Sr ? null : this.translate(Sr),
          sparkle: this.sparkle
        }
      }
    }
    const xp = "skyblockMagmawardView";
    class jp {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.qN = rr, this.now = Lr, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = Or.map((() => 0)), this.wornAt = Or.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      WN(rr) {
        var Lr, tr;
        const pr = Or.map(((Lr, tr) => !0 === rr.magmawardPiecesWorn[tr]));
        if (!pr.includes(!0)) return this.snapshot = null, void this.qN(null);
        const sr = this.now(),
          Kr = this.snapshot;
        null === Kr && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const Cr = rr.magmawardFuelCarried,
          br = !pr.includes(!1);
        let kr = null !== (Lr = null === Kr || void 0 === Kr ? void 0 : Kr.pulse) && void 0 !== Lr ? Lr : null,
          Sr = null !== (tr = null === Kr || void 0 === Kr ? void 0 : Kr.flare) && void 0 !== tr ? tr : null;
        rr.magmawardFuelBurned ? (kr = "burn", Sr = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = sr, this.flareAt = sr) : null !== Kr && Cr > Kr.fuel && (kr = "gain", this.pulseToken++, this.pulseAt = sr), br && null !== Kr && !Kr.fullSet && (Sr = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = sr, this.setLitAt = sr);
        const Rr = Or.map(((rr, Lr) => (pr[Lr] && null !== Kr && !Kr.pieces[Lr].worn && (this.wornTokens[Lr]++, this.wornAt[Lr] = sr), {
          itemName: rr,
          worn: pr[Lr],
          wornToken: this.wornTokens[Lr],
          justWorn: pr[Lr] && this.isPlaying(this.wornAt[Lr], sr)
        })));
        this.snapshot = {
          pieces: Rr,
          wornCount: pr.filter(Boolean).length,
          fullSet: br,
          fuel: Cr,
          fuelState: Cr <= 0 ? "empty" : Cr <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, sr) ? kr : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, sr) ? Sr : null,
          flareToken: this.flareToken,
          setLit: br && this.isPlaying(this.setLitAt, sr),
          setLitToken: this.setLitToken
        }, this.qN(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.qN(null)
      }
      isPlaying(rr, Lr) {
        return Lr - rr < 1200
      }
    }
    const gp = "skyblockGlowtideView";
    class cp {
      constructor(rr) {
        this.qN = rr, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = rr => {
          this.arrow = rr, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      WN(rr) {
        this.bloom = rr.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.qN(null))
      }
      afterRender(rr, Lr) {
        const tr = this.bloom;
        if (null === tr || null === rr) return;
        const pr = tr.glowtideBloomX - rr[0],
          sr = tr.glowtideBloomZ - rr[2],
          Kr = Math.hypot(pr, sr),
          Cr = this.snapshot,
          br = null !== Cr && void 0 !== Cr && Cr.inRange ? 1 : 0,
          kr = Kr <= 12.5 + br && rr[1] - tr.glowtideBloomY <= 10 + br;
        !kr || null !== Cr && void 0 !== Cr && Cr.inRange || this.inRangeToken++;
        const Sr = {
          colour: tr.glowtideBloomColour,
          inRange: kr,
          distance: Math.round(Kr),
          inRangeToken: this.inRangeToken
        };
        (null === Cr || Sr.colour !== Cr.colour || Sr.inRange !== Cr.inRange || !kr && Sr.distance !== Cr.distance) && (this.snapshot = Sr, this.qN(Sr));
        const Rr = Nr.d.computeShortestRotation(Lr, (0, Nr.Ub)([pr, 0, sr]));
        null === this.arrow || Math.abs(Rr - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${Rr}rad)`, this.arrowTurn = Rr)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.qN(null)
      }
    }
    const lp = "skyblockGlowMeterView";
    class fp {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.qN = rr, this.now = Lr, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      WN(rr) {
        const Lr = this.now(),
          {
            glowMeterFill: tr,
            glowMeterCapacity: pr
          } = rr,
          sr = tr >= pr,
          Kr = this.snapshot;
        null !== Kr && (sr && !Kr.full && (this.fullToken++, this.fullAt = Lr), Kr.full && !sr ? (this.burstToken++, this.burstAt = Lr) : tr > Kr.fill && (this.gainToken++, this.gainAt = Lr)), this.snapshot = {
          fill: tr,
          Ky: pr,
          ratio: Math.min(1, Math.max(0, tr / pr)),
          full: sr,
          rares: rr.glowMeterRares,
          ready: sr && this.isPlaying(this.fullAt, Lr),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, Lr),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, Lr),
          gainToken: this.gainToken
        }, this.qN(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.qN(null)
      }
      isPlaying(rr, Lr) {
        return Lr - rr < 2e3
      }
    }
    const Hp = "skyblockHushWaitView";
    class Ep {
      constructor(rr) {
        this.qN = rr, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      WN(rr) {
        let {
          hushWaitMs: Lr,
          hushWaitTotalMs: tr,
          hushWaitLines: pr
        } = rr;
        if (this.clearTimers(), this.token++, 0 === pr.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (Lr <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: pr[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const sr = Math.max(null !== tr && void 0 !== tr ? tr : Lr, Lr),
          Kr = sr - Lr,
          Cr = rr => sr * rr / pr.length,
          br = rr => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: sr,
              elapsedMs: Kr,
              line: pr[rr],
              lineIndex: rr
            })
          };
        let kr = 0;
        for (; kr + 1 < pr.length && Cr(kr + 1) <= Kr;) kr++;
        br(kr);
        for (let Sr = kr + 1; Sr < pr.length; Sr++) this.later(Cr(Sr) - Kr, (() => {
          br(Sr)
        }));
        this.later(Lr, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(rr) {
        this.snapshot = rr, this.qN(rr)
      }
      later(rr, Lr) {
        this.timers.push(setTimeout(Lr, rr))
      }
      clearTimers() {
        for (const rr of this.timers) clearTimeout(rr);
        this.timers = []
      }
    }
    const Yp = "skyblockTideChartsView",
      Fp = 36e5,
      ip = 864e5;

    function np(rr, Lr, tr) {
      const [pr, sr, Kr, Cr] = rr.tideChartArea, br = Math.floor(Lr), kr = Math.floor(tr);
      return br >= pr && br <= Kr && kr >= sr && kr <= Cr
    }

    function Dp(rr, Lr, tr) {
      const [pr, sr, Kr, Cr] = rr.tideChartWater;
      return function(rr, Lr, tr, pr, sr, Kr) {
        const Cr = 4 - Ar(Math.floor(sr) - (rr - tr), tr);
        return 5 * Ar(Math.floor(Kr) - (Lr - pr), pr) + Cr
      }(pr, sr, Kr, Cr, Lr, tr)
    }

    function Tp(rr, Lr, tr) {
      const pr = rr.tideCharts;
      for (let sr = 0; sr < pr.length; sr++)
        if (np(pr[sr], Lr, tr)) return pr[sr];
      return null
    }

    function Jp(rr, Lr, tr) {
      const pr = Math.max(0, Lr - tr);
      return pr > ip ? rr("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(pr / ip))
      }) : pr > Fp ? rr("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(pr / Fp))
      }) : rr("skyblockGame:tideChartsTurnSoon")
    }
    class Wp extends kr {
      constructor(rr, Lr, tr, pr) {
        let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(rr, tr, pr), this.translate = Lr, this.now = sr, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.iq = rr => {
          this.picked = rr, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      WN(rr) {
        const Lr = this.message;
        if (null !== Lr)
          for (const pr of rr.tideCharts) {
            var tr;
            const rr = Lr.tideCharts.find((rr => rr.tideChartIsland === pr.tideChartIsland)),
              sr = pr.tideChartLit & ~(null !== (tr = null === rr || void 0 === rr ? void 0 : rr.tideChartLit) && void 0 !== tr ? tr : 0);
            void 0 !== rr && 0 !== sr && (this.pulse = {
              island: pr.tideChartIsland,
              cells: sr,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = rr, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(rr, Lr) {
        var tr;
        const pr = null === this.message || Number.isNaN(rr) ? null : Tp(this.message, rr, Lr),
          sr = null !== (tr = null === pr || void 0 === pr ? void 0 : pr.tideChartIsland) && void 0 !== tr ? tr : null,
          Kr = null === pr ? -1 : function(rr, Lr, tr) {
            const [pr, sr, Kr, Cr] = rr.tideChartWater;
            return function(rr, Lr, tr, pr, sr, Kr, Cr) {
              return ((sr - rr) / (tr + Cr)) ** 2 + ((Kr - Lr) / (pr + Cr)) ** 2 <= 1
            }(pr, sr, Kr, Cr, Lr, tr, 2) ? Dp(rr, Lr, tr) : -1
          }(pr, rr, Lr);
        return (sr !== this.hereIsland || Kr !== this.hereCell) && (this.hereIsland = sr, this.hereCell = Kr, null !== sr && (this.lastIsland = sr), !0)
      }
      afterRender(rr) {
        if (null === this.message) return;
        this.lastX = null === rr ? Number.NaN : rr[0], this.lastZ = null === rr ? Number.NaN : rr[2];
        const Lr = this.locate(this.lastX, this.lastZ),
          tr = this.expirePulses();
        (Lr || tr || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const rr = this.now();
        return !(!this.open || rr - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = rr, Jp(this.translate, this.message.tideChartTurnsInMs, rr - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(rr, Lr) {
        const tr = null === this.message ? null : Tp(this.message, rr, Lr);
        if (null === tr) return;
        const pr = Dp(tr, rr, Lr);
        0 === (tr.tideChartPreBlank & 1 << pr) && (this.cast = {
          island: tr.tideChartIsland,
          cell: pr,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const rr = this.now();
        let Lr = !1;
        return 0 !== this.pulse.cells && rr - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, Lr = !0), null !== this.cast && rr - this.cast.atMs >= 1500 && (this.cast = null, Lr = !0), Lr
      }
      setTranslator(rr) {
        this.translate = rr, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(rr, Lr) {
        var tr;
        return null !== (tr = rr.tideCharts.find((rr => rr.tideChartIsland === Lr))) && void 0 !== tr ? tr : null
      }
      describe(rr) {
        var Lr, tr, pr;
        const sr = rr.tideChartIsland,
          Kr = [];
        for (let qr = 0; qr < 25; qr++) {
          const Lr = 1 << qr;
          0 !== (rr.tideChartLit & Lr) ? Kr.push("lit") : 0 !== (rr.tideChartClear & Lr) ? Kr.push("clear") : 0 !== (rr.tideChartPreBlank & Lr) ? Kr.push("shore") : Kr.push("water")
        }
        const Cr = function(rr) {
            let Lr = 0;
            for (let tr = rr >>> 0; 0 !== tr; tr &= tr - 1) Lr++;
            return Lr
          }(rr.tideChartLit),
          br = rr.tideChartInkCount,
          kr = this.translate(rr.tideChartIslandNameKey),
          Sr = this.translate("skyblockGame:tideChartsLit", {
            lit: String(Cr),
            ink: String(br)
          }),
          Rr = null === rr.tideChartPictureNameKey ? null : this.translate(rr.tideChartPictureNameKey),
          Nr = this.hereIsland === sr && -1 !== this.hereCell ? this.hereCell : null,
          yr = [`${kr}: ${Sr}.`];
        if (null !== Rr && yr.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: Rr
          })), null !== Nr) {
          const rr = Math.floor(Nr / 5) + 1,
            Lr = Nr % 5 + 1;
          yr.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(rr),
            column: String(Lr)
          }))
        }
        return {
          island: sr,
          islandName: kr,
          cells: Kr,
          hereCell: Nr,
          lit: Cr,
          ink: br,
          litText: Sr,
          pictureName: Rr,
          gridLabel: yr.join(" "),
          pulseCells: this.pulse.island === sr ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (Lr = this.cast) || void 0 === Lr ? void 0 : Lr.island) === sr ? this.cast.cell : null,
          castToken: null !== (tr = null === (pr = this.cast) || void 0 === pr ? void 0 : pr.token) && void 0 !== tr ? tr : 0
        }
      }
      buildSnapshot() {
        var rr, Lr, tr;
        const pr = this.message;
        if (null === pr || 0 === pr.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const sr = this.findChart(pr, this.hereIsland),
          Kr = null !== (rr = null !== (Lr = null !== (tr = this.findChart(pr, this.open ? this.picked : null)) && void 0 !== tr ? tr : sr) && void 0 !== Lr ? Lr : this.findChart(pr, this.lastIsland)) && void 0 !== rr ? rr : pr.tideCharts[0],
          Cr = null === sr ? null : this.describe(sr);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: Cr,
          card: Kr === sr ? Cr : this.describe(Kr),
          turnsText: Jp(this.translate, pr.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(pr.tideChartBookCount)
          }),
          tabs: pr.tideCharts.map((rr => ({
            island: rr.tideChartIsland,
            name: this.translate(rr.tideChartIslandNameKey),
            selected: rr.tideChartIsland === Kr.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const Pp = "skyblockRegularsView",
      op = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      Op = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function Ap(rr, Lr) {
      return "given" === rr ? Lr.given : "owed" === rr ? Lr.owed : Lr.goal
    }
    class dp extends kr {
      constructor(rr, Lr, tr, pr) {
        super(rr, tr, pr), this.translate = Lr, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = rr => rr, this.openIsland = rr => {
          this.selected = rr, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = rr => {
          this.selected = rr, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      WN(rr) {
        this.message = rr, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const rr = this.openedFromReachLog;
        return this.openedFromReachLog = !1, rr
      }
      setTranslator(rr, Lr, tr) {
        this.translate = rr, void 0 !== tr && (this.itemName = tr), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(rr, Lr, tr) {
        return {
          text: this.translate(Ap(rr, Lr), tr),
          given: "given" === rr
        }
      }
      describeRegular(rr, Lr) {
        const tr = this.translate,
          pr = null !== rr.regularKg,
          sr = rr.regularMeetings,
          Kr = pr ? 0 === sr ? tr("skyblockGame:regularsNotMet") : 1 === sr ? tr("skyblockGame:regularsMeetingsOne") : tr("skyblockGame:regularsMeetings", {
            count: sr
          }) : "";
        return {
          id: rr.regularId,
          name: tr(rr.regularNameKey),
          line: tr(rr.regularLineKey),
          itemName: rr.regularFishItem,
          fishName: this.itemName(rr.regularFishItem),
          tagged: pr,
          size: null === rr.regularKg ? tr("skyblockGame:regularsNotTagged") : tr("skyblockGame:regularsSize", {
            kg: rr.regularKg.toFixed(1)
          }),
          meetings: Kr,
          chance: tr("skyblockGame:regularsChance", {
            count: rr.regularOneInCasts
          }),
          resting: rr.regularRestingToday,
          gifts: [{
            text: tr("skyblockGame:regularsGiftFlare"),
            given: sr >= 3
          }, this.describeGift(rr.regularTintGift, op, {
            tint: tr(rr.regularTintNameKey)
          })],
          history: [...rr.regularHistory].reverse().map((rr => {
            const pr = rr.regularMeetingKg.toFixed(1),
              sr = Lr - rr.regularMeetingDay;
            return sr <= 0 ? tr("skyblockGame:regularsToday", {
              kg: pr
            }) : tr("skyblockGame:regularsDaysAgo", {
              days: sr,
              kg: pr
            })
          }))
        }
      }
      describeIsland(rr, Lr) {
        return {
          id: rr.regularsIslandId,
          name: this.translate(rr.regularsIslandNameKey),
          charm: this.describeGift(rr.regularsCharmGift, Op, {
            charm: this.translate(rr.regularsCharmNameKey)
          }),
          regulars: rr.regularsList.map((rr => this.describeRegular(rr, Lr)))
        }
      }
      buildSnapshot() {
        var rr, Lr, tr, pr;
        const sr = this.message;
        if (null === sr) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const Kr = sr.regularsIslands.map((rr => this.describeIsland(rr, sr.regularsToday))),
          Cr = null !== (rr = null !== (Lr = null === (tr = Kr.find((rr => rr.id === this.selected))) || void 0 === tr ? void 0 : tr.id) && void 0 !== Lr ? Lr : null === (pr = Kr[0]) || void 0 === pr ? void 0 : pr.id) && void 0 !== rr ? rr : "";
        return {
          enabled: !0,
          open: this.open,
          selected: Cr,
          islands: Kr
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const Ip = "skyblockHiddenWatersView";
    class Xp {
      constructor(rr) {
        this.qN = rr, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      WN(rr) {
        this.snapshot = function(rr) {
          const [Lr, tr] = rr.hiddenWatersMapSize, pr = (rr, pr) => ({
            left: 1 - rr / Lr,
            top: pr / tr
          }), sr = new Map;
          for (const [Cr, br] of rr.hiddenWatersGlimpses) {
            var Kr;
            const rr = null !== (Kr = sr.get(Cr)) && void 0 !== Kr ? Kr : [];
            rr.push(br), sr.set(Cr, rr)
          }
          return {
            found: rr.hiddenWatersFound,
            total: rr.hiddenWatersTotal,
            aspect: tr / Lr,
            pins: rr.hiddenWatersPins.map((rr => {
              let [Lr, tr] = rr;
              return pr(Lr, tr)
            })),
            islands: rr.hiddenWatersIslands.map((rr => {
              let [sr, Kr, Cr, br] = rr;
              const {
                left: kr,
                top: Sr
              } = pr(Cr + 1, Kr);
              return {
                left: kr,
                top: Sr,
                width: (Cr + 1 - sr) / Lr,
                height: (br + 1 - Kr) / tr
              }
            })),
            glimpses: sr
          }
        }(rr), this.qN(this.snapshot)
      }
    }
    const Mp = "skyblockDialogueView";
    class hp extends kr {
      constructor(rr, Lr, tr, pr, sr) {
        let Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(rr, tr, pr), this.translate = Lr, this.requestDialogue = sr, this.now = Kr, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.requestAvailableAt = 0, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.request(), this.show()
        }, this.showQuest = rr => {
          this.selection = {
            kind: "quest",
            questId: rr
          }, this.request(), this.show()
        }, this.selectCharacter = rr => {
          this.selection = {
            kind: "character",
            npcId: rr
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      WN(rr) {
        this.received = !0, this.scripts = rr.questDialogueScripts, this.speakers = new Map(rr.questDialogueSpeakers.map((rr => [rr.dialogueSpeakerId, rr]))), this.emit()
      }
      setTranslator(rr) {
        this.translate = rr, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      request() {
        const rr = this.now();
        rr >= this.requestAvailableAt && (this.requestAvailableAt = rr + 3e3, this.requestDialogue())
      }
      buildSnapshot() {
        var rr;
        const Lr = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...Lr,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const tr = this.selection;
        if ("quest" === tr.kind) {
          const rr = this.scripts.find((rr => rr.dialogueQuestId === tr.questId));
          return {
            ...Lr,
            characters: [],
            questFocus: tr.questId,
            conversations: rr ? [this.conversation(rr)] : []
          }
        }
        const pr = [];
        for (let Kr = this.scripts.length - 1; Kr >= 0; Kr--) {
          const rr = this.scripts[Kr].dialogueLines;
          for (let Lr = rr.length - 1; Lr >= 0; Lr--) pr.includes(rr[Lr].dialogueSpeakerId) || pr.push(rr[Lr].dialogueSpeakerId)
        }
        const sr = null !== tr.npcId && pr.includes(tr.npcId) ? tr.npcId : null !== (rr = pr[0]) && void 0 !== rr ? rr : null;
        return {
          ...Lr,
          characters: pr.map((rr => {
            var Lr, tr;
            return {
              id: rr,
              styling: null !== (Lr = null === (tr = this.speakers.get(rr)) || void 0 === tr ? void 0 : tr.dialogueSpeakerStyling) && void 0 !== Lr ? Lr : rr,
              selected: rr === sr
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((rr => rr.dialogueLines.some((rr => rr.dialogueSpeakerId === sr)))).map((rr => this.conversation(rr))).reverse()
        }
      }
      conversation(rr) {
        let Lr = null;
        return {
          questId: rr.dialogueQuestId,
          questName: this.translate(rr.dialogueQuestNameKey),
          completed: rr.dialogueQuestCompleted,
          lines: rr.dialogueLines.map(((rr, tr) => {
            var pr;
            const sr = rr.dialogueSpeakerId === Lr || null === (pr = this.speakers.get(rr.dialogueSpeakerId)) || void 0 === pr ? void 0 : pr.dialogueSpeakerStyling;
            return Lr = rr.dialogueSpeakerId, {
              key: tr,
              display: {
                line: {
                  translationKey: rr.dialogueLineKey,
                  params: this.params(rr.dialogueLineParams)
                },
                speakerName: sr,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(rr) {
        if (void 0 !== rr) return Object.fromEntries(Object.entries(rr).map((rr => {
          let [Lr, tr] = rr;
          return [Lr, "string" === typeof tr ? tr : this.translate(tr.translationKey)]
        })))
      }
    }
    var mp = tr(655),
      Gp = tr(1407),
      Qp = tr(107);
    const Vp = "skyblockAutographsView";

    function zp(rr) {
      const Lr = mp.n[rr];
      return {
        label: Lr.chatTag.map((rr => rr.str)).join(""),
        icon: Lr.icon,
        colour: Lr.mainRGB
      }
    }
    class Up extends kr {
      constructor(rr) {
        let Lr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(rr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = Lr, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      WN(rr) {
        this.signatures = rr.autographSignatures, rr.autographOpen ? this.show() : this.emit()
      }
      setTranslator(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = Lr, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var rr;
        const Lr = null !== (rr = this.signatures) && void 0 !== rr ? rr : [],
          tr = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          pr = [...Lr].sort(((rr, Lr) => Number(null !== Lr.autographRank) - Number(null !== rr.autographRank) || Lr.autographSignedAtMs - rr.autographSignedAtMs)).map((rr => ({
            key: `${rr.autographSignedAtMs}|${rr.autographSignerName}`,
            name: (0, Gp.c)(rr.autographSignerName, !Qp.featureFlags.canSeeRealPlayerNames),
            rank: null === rr.autographRank ? null : zp(rr.autographRank),
            signedOn: tr.format(rr.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: pr,
          total: pr.length,
          rankTotal: pr.filter((rr => null !== rr.rank)).length
        }
      }
    }
    const rs = "skyblockHudView",
      Ls = () => {},
      ts = {
        getItem: () => null,
        setItem: Ls,
        removeItem: Ls
      };
    class ps {
      constructor(rr) {
        let {
          translate: Lr,
          translateWithIcons: tr,
          setMenuOpen: pr = Ls,
          dismissMenu: sr = () => {
            pr(!1)
          },
          publishSkills: Kr = Ls,
          publishQuests: Cr = Ls,
          publishQuestNotification: br = Ls,
          publishDungeons: kr = Ls,
          publishCollections: Sr = Ls,
          publishMap: Nr = Ls,
          publishHud: yr = Ls,
          publishPortalTransit: qr = Ls,
          publishDailyReward: Br = Ls,
          publishMailbox: ar = Ls,
          publishQuestGraph: er = Ls,
          publishForge: Zr = Ls,
          publishSmuggler: vr = Ls,
          publishKeepersChair: wr = Ls,
          publishReachLog: xr = Ls,
          publishLampLight: gr = Ls,
          publishMagmaward: cr = Ls,
          publishGlowtide: lr = Ls,
          publishGlowMeter: fr = Ls,
          publishHushWait: ur = Ls,
          publishPassage: Hr = Ls,
          publishTideCharts: Er = Ls,
          publishRegulars: Yr = Ls,
          publishHiddenWaters: Fr = Ls,
          publishDialogue: ir = Ls,
          publishAutographs: nr = Ls,
          isLoadingScreenUp: Dr = () => !1,
          onDailyRewardCoinLanded: Tr = Ls,
          onDailyRewardStarted: Jr = Ls,
          onDailyRewardFinished: Wr = Ls,
          onDailyRewardItemLanded: Pr = Ls,
          onMailboxStarted: or = Ls,
          journeyStorage: Or = ts,
          requestTracking: Ar = Ls,
          requestTravel: dr = Ls,
          requestDungeonEnter: Ir = Ls,
          requestQuestJump: Xr = Ls,
          requestQuestArrive: Mr = Ls,
          requestForge: hr = Ls,
          requestSmuggle: mr = Ls,
          requestKeepersChairAim: Gr = Ls,
          requestReachLogOpen: Qr = Ls,
          requestLampLight: Vr = Ls,
          requestDialogue: zr = Ls
        } = rr;
        this.navigation = void 0, this.map = void 0, this.compass = new jr, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.commandPacer = new Sp.c, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = rr => rr, this.close = () => {
          for (const rr of this.panels) rr.close()
        }, this.setMenuOpen = pr, this.publishHud = yr, this.portalTransit = new gt(qr, Or), this.magmaward = new jp(cr), this.glowtide = new cp(lr), this.glowMeter = new fp(fr), this.hushWait = new Ep(ur), this.dailyReward = new ft(Br, (() => Dr() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (rr => {
          this.quests.setNotificationsHeld(rr)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), Tr, Jr, Wr, Pr);
        const Ur = rr => {
          this.panels.some((rr => rr.isOpen())) || (rr ? sr() : this.setMenuOpen(!1))
        };
        this.skills = new dL(Kr, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), Lr, void 0, void 0, Ur), this.quests = new mL(Cr, Ar, Lr, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, Ur, br), this.dungeons = new VL(kr, Lr, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, Ur, Ir), this.collections = new wt(Sr, Lr, (() => {
          this.beforePanelOpen(this.collections)
        }), Ur), this.map = new Rr(Nr, dr, Lr, (() => {
          this.beforePanelOpen(this.map)
        }), Ur), this.questGraph = new Tt(er, Lr, (() => {
          this.beforePanelOpen(this.questGraph)
        }), Ur, Xr, Mr, Or), this.forge = new rp(Zr, Lr, (() => {
          this.beforePanelOpen(this.forge)
        }), Ur, hr), this.smuggler = new pp(vr, Lr, (() => {
          this.beforePanelOpen(this.smuggler)
        }), Ur, mr), this.lampLight = new wp(gr, Lr, Vr, this.commandPacer), this.keepersChair = new Np(wr, Lr, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (rr => {
          this.lampLight.onChairClosed(), Ur(rr)
        }), Gr, Date.now, this.commandPacer), this.reachLog = new Zp(xr, Lr, (() => {
          this.beforePanelOpen(this.reachLog)
        }), Ur, Qr, this.commandPacer), this.passage = new kp(Hr, Lr, (() => {
          this.beforePanelOpen(this.passage)
        }), Ur), this.tideCharts = new Wp(Er, Lr, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), Ur), this.regulars = new dp(Yr, Lr, (() => {
          this.beforePanelOpen(this.regulars)
        }), (rr => {
          this.regulars.takeReturnToReachLog() && !rr && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), Ur(rr)
        })), this.hiddenWaters = new Xp(Fr), this.dialogue = new hp(ir, Lr, (() => {
          this.beforePanelOpen(this.dialogue)
        }), Ur, zr), this.autographs = new Up(nr, (() => {
          this.beforePanelOpen(this.autographs)
        }), Ur), this.mailbox = new Yt(ar, (() => Dr() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), or), this.quests.translateWithIcons = null !== tr && void 0 !== tr ? tr : null, this.skills.onLevelUp = rr => {
          this.quests.notify(rr)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new OL(this.map, this.quests, this.compass, Lr)
      }
      getHudSnapshot() {
        const rr = this.hudSnapshot,
          Lr = this.dailyReward.getHeldCoins();
        return null === rr || Lr <= 0 || !("hudPurseCoins" in rr) ? rr : {
          ...rr,
          hudPurseCoins: Math.max(0, rr.hudPurseCoins - Lr)
        }
      }
      receiveHud(rr) {
        this.hudSnapshot = rr, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(rr) {
        this.setMenuOpen(!0);
        const Lr = rr === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = rr;
        for (const tr of this.panels) tr === rr || Lr && tr === this.reachLog || tr.close();
        this.openingPanel = null
      }
      setTranslator(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Lr => this.resolveItemName(Lr, rr);
        this.quests.translateWithIcons = null !== tr && void 0 !== tr ? tr : null, this.navigation.setTranslator(rr, Lr), this.lampLight.setTranslator(rr, Lr), this.mailbox.setItemName(pr);
        for (const sr of this.panels) sr.setTranslator(rr, Lr, pr)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose(), this.commandPacer.dispose();
        for (const rr of this.panels) rr.dispose()
      }
    }
    var ss = tr(1218),
      Ks = tr.n(ss),
      Cs = tr(26),
      bs = tr(38839),
      ks = tr(4970),
      Ss = tr(2444),
      Rs = tr(2227),
      Ns = tr(2207),
      ys = tr(35988),
      qs = tr(1317),
      Bs = tr(1669),
      as = tr(1423);

    function es(rr) {
      let {
        controller: Lr,
        minimap: tr,
        children: pr
      } = rr;
      const sr = (0, Bs.g)(rs, Lr.getHudSnapshot()),
        [Kr, Cr] = (0, cr.useState)(Lr.skills.getSnapshot().overallLevel);
      (0, Bs.d)(AL, (rr => {
        Cr(rr.overallLevel)
      }));
      const br = (0, cr.useRef)(null);
      (0, Bs.d)(lt, (rr => {
        ! function(rr, Lr) {
          if (null === rr || "function" !== typeof rr.animate) return;
          const tr = Lr ? 1.35 : 1.15;
          rr.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${tr})`
          }, {
            transform: "scale(1)"
          }], {
            duration: Lr ? 320 : 160,
            easing: "ease-out"
          }), rr.classList.toggle("Receiving", !Lr), Lr && (rr.classList.remove("Shine"), rr.offsetWidth, rr.classList.add("Shine"))
        }(br.current, rr)
      }));
      const {
        t: kr
      } = (0, qs.z)(), {
        isTouchScreen: Sr
      } = (0, Cs.q)(["isTouchScreen"]), [Rr, yr] = (0, cr.useState)(null);
      return (0, ks.o)(Rr, ".SkyblockRightHud"), (0, Ss.f)(Ss.e, Rr, {
        placement: Boolean(tr)
      }), (0, FL.f)(Rr, {
        edge: "right",
        placement: Boolean(tr)
      }), null !== sr || tr ? (0, as.jsx)(bs.g, {
        placement: "topRight",
        children: (0, as.jsxs)("div", {
          className: Ks()("SkyblockRightHud", {
            TouchScreen: Sr
          }),
          children: [tr, null !== sr && (0, as.jsxs)("div", {
            ref: yr,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in sr ? (0, as.jsx)("div", {
              className: "SkyblockHudHelp",
              children: sr.hudHelpText
            }) : (0, as.jsxs)(as.Fragment, {
              children: [(0, as.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, as.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, as.jsx)("strong", {
                    style: {
                      color: Nr.P.cyanUiText
                    },
                    children: kr(sr.hudZoneNameKey)
                  }), null !== Kr && (0, as.jsx)("span", {
                    style: {
                      color: Nr.P.goldUiText
                    },
                    children: kr("skyblockGame:level", {
                      level: (0, ys.f)(Kr)
                    })
                  })]
                }), (0, as.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: br,
                  children: [(0, as.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, as.jsx)(Rs.b, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, ys.f)(sr.hudPurseCoins)]
                })]
              }), sr.hudClockText.length > 0 && (0, as.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, as.jsx)(Ns.c, {
                  text: sr.hudClockText
                })
              })]
            }), pr, "hudZoneNameKey" in sr && (0, as.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var Zs = tr(40879);

    function vs(rr) {
      let {
        controller: Lr
      } = rr;
      const {
        t: tr
      } = (0, qs.z)();
      return (0, as.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: Lr.display.mountPlayer,
        title: tr("skyblockGame:mapYouAreHere"),
        children: (0, as.jsx)(Zs.c, {
          icon: "player"
        })
      })
    }
    const ws = tr(40884),
      xs = Object.fromEntries(ws.keys().map((rr => [rr.replace(/^\.\/(.*)\.png$/, "$1"), ws(rr)])));

    function gs(rr, Lr) {
      var tr;
      return null !== (tr = xs[rr]) && void 0 !== tr ? tr : xs[Lr]
    }

    function cs(rr) {
      let {
        imageKey: Lr,
        fallbackImageKey: tr,
        geometryKey: pr,
        alt: sr,
        className: Kr
      } = rr;
      const [Cr, br] = (0, cr.useState)((() => function(rr, Lr) {
        return [{
          id: 0,
          imageKey: rr,
          geometryKey: Lr,
          phase: "shown"
        }]
      }(Lr, pr))), kr = function(rr, Lr, tr) {
        const pr = rr[rr.length - 1];
        if (pr.imageKey === Lr && pr.geometryKey === tr) return rr;
        const sr = {
          id: pr.id + 1,
          imageKey: Lr,
          geometryKey: tr,
          phase: "entering"
        };
        return pr.geometryKey === tr ? [{
          ...pr,
          phase: "leaving"
        }, sr] : [sr]
      }(Cr, Lr, pr);
      return kr !== Cr && br(kr), (0, as.jsx)(as.Fragment, {
        children: kr.map((rr => (0, as.jsx)("img", {
          className: Ks()("SkyblockMapTerrainImage", Kr, {
            Entering: "entering" === rr.phase,
            Leaving: "leaving" === rr.phase
          }),
          src: gs(rr.imageKey, tr),
          alt: "leaving" === rr.phase ? "" : sr,
          onAnimationEnd: () => {
            br((Lr => function(rr, Lr) {
              return rr.flatMap((rr => rr.id !== Lr ? [rr] : "leaving" === rr.phase ? [] : [{
                ...rr,
                phase: "shown"
              }]))
            }(Lr, rr.id)))
          }
        }, rr.id)))
      })
    }
    var ls = tr(5671),
      fs = tr(1678);

    function us(rr) {
      if ("Tab" !== rr.key) return;
      const Lr = Array.from(rr.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        tr = Lr.indexOf(document.activeElement);
      var pr;
      if (rr.shiftKey && tr <= 0) rr.preventDefault(), null === (pr = Lr.at(-1)) || void 0 === pr || pr.focus();
      else if (!rr.shiftKey && (-1 === tr || tr === Lr.length - 1)) {
        var sr;
        rr.preventDefault(), null === (sr = Lr[0]) || void 0 === sr || sr.focus()
      }
    }

    function Hs() {
      const rr = (0, cr.useRef)(null);
      return (0, cr.useCallback)((Lr => {
        var tr;
        Lr ? (rr.current = document.activeElement, Lr.focus()) : null === (tr = rr.current) || void 0 === tr || tr.focus()
      }), [])
    }

    function Es(rr) {
      let {
        percent: Lr,
        label: tr,
        levelUpToken: pr,
        colour: sr
      } = rr;
      return (0, as.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": tr,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Lr,
        "aria-valuetext": tr,
        children: [(0, as.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${Lr/100})`
          }
        }), null !== pr && void 0 !== pr && (0, as.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": sr
          }
        }, pr)]
      })
    }

    function Ys(rr) {
      let {
        mount: Lr
      } = rr;
      return (0, as.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: Lr,
        hidden: !0,
        children: (0, as.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, as.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, as.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function Fs(rr, Lr, tr, pr) {
      (0, cr.useLayoutEffect)((() => {
        const sr = rr.current;
        if (!tr || null === Lr || void 0 === Lr || !Lr.local || !sr) return;
        const Kr = Array.from(sr.querySelectorAll(".SkyblockMapNode")),
          Cr = [...Lr.points, ...Lr.portals],
          br = () => {
            const rr = sr.clientWidth,
              tr = sr.clientHeight,
              br = Kr.map(((sr, Kr) => {
                const br = Cr[Kr];
                return {
                  id: br.id,
                  portal: Kr >= Lr.points.length,
                  x: br.position[0] * rr / 100,
                  y: br.position[1] * tr / 100,
                  width: sr.offsetWidth / pr,
                  height: sr.offsetHeight / pr
                }
              })),
              kr = new Map(Cr.map(((rr, Lr) => [rr.id, Kr[Lr]])));
            for (const Lr of function(rr, Lr, tr) {
                const pr = [],
                  sr = [...rr].sort(((rr, Lr) => Number(Lr.portal) - Number(rr.portal) || rr.id.localeCompare(Lr.id)));
                for (const Kr of sr) {
                  const rr = rr => Math.max(Kr.width / 2, Math.min(Lr - Kr.width / 2, rr)),
                    sr = rr => Math.max(Kr.height / 2, Math.min(tr - Kr.height / 2, rr)),
                    Cr = [rr(Kr.x)],
                    br = [sr(Kr.y)];
                  for (const Lr of pr) Cr.push(rr(Lr.x - (Lr.width + Kr.width) / 2 - 4), rr(Lr.x + (Lr.width + Kr.width) / 2 + 4)), br.push(sr(Lr.y - (Lr.height + Kr.height) / 2 - 4), sr(Lr.y + (Lr.height + Kr.height) / 2 + 4));
                  let kr = {
                      ...Kr,
                      x: Cr[0],
                      y: br[0]
                    },
                    Sr = 1 / 0,
                    Rr = 1 / 0;
                  for (const Lr of new Set(Cr))
                    for (const rr of new Set(br)) {
                      let tr = 0;
                      for (const Cr of pr) tr += Math.max(0, (Kr.width + Cr.width) / 2 + 4 - Math.abs(Lr - Cr.x)) * Math.max(0, (Kr.height + Cr.height) / 2 + 4 - Math.abs(rr - Cr.y));
                      const sr = (Lr - Kr.x) ** 2 + (rr - Kr.y) ** 2;
                      (tr < Sr || tr === Sr && sr < Rr) && (kr = {
                        ...Kr,
                        x: Lr,
                        y: rr
                      }, Sr = tr, Rr = sr)
                    }
                  pr.push(kr)
                }
                return pr
              }(br, rr, tr)) {
              const rr = kr.get(Lr.id);
              rr.style.left = `${Lr.x}px`, rr.style.top = `${Lr.y}px`
            }
          };
        br();
        const kr = new ResizeObserver(br);
        kr.observe(sr);
        for (const rr of Kr) kr.observe(rr);
        return () => {
          kr.disconnect()
        }
      }), [rr, Lr, tr, pr])
    }
    var is = tr(40970),
      ns = tr(40983);

    function Ds(rr) {
      var Lr, tr, pr, sr;
      let {
        controller: Kr,
        navigation: Cr
      } = rr;
      const br = (0, Bs.g)(Sr, Kr.getSnapshot()),
        {
          t: kr
        } = (0, qs.z)(),
        Rr = Hs(),
        Nr = br.presentation,
        yr = (0, cr.useRef)(null),
        qr = (0, cr.useRef)(null),
        Br = Boolean(br.open && (null === Nr || void 0 === Nr ? void 0 : Nr.local) && Nr.background),
        ar = (0, is.b)(yr, Br, `${br.open}|${br.tab}|${null===Nr||void 0===Nr||null===(Lr=Nr.background)||void 0===Lr?void 0:Lr.geometryKey}`, null !== (tr = null === Nr || void 0 === Nr || null === (pr = Nr.background) || void 0 === pr ? void 0 : pr.ratio) && void 0 !== tr ? tr : 2);
      if (Fs(qr, Nr, br.open, ar.view.zoom), !Nr || !br.open) return null;
      const er = Nr.local ? Nr.background : null,
        Zr = {
          "--map-ratio": String(null !== (sr = null === er || void 0 === er ? void 0 : er.ratio) && void 0 !== sr ? sr : 2),
          backgroundColor: null === er || void 0 === er ? void 0 : er.colour
        },
        vr = {
          "--map-zoom": String(ar.view.zoom),
          transform: `translate(${100*ar.view.x}%, ${100*ar.view.y}%) scale(${ar.view.zoom})`
        };
      return (0, as.jsx)(ls.d, {
        show: br.open,
        close: Kr.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, as.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: Rr,
          onKeyDown: us,
          children: [(0, as.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, as.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, as.jsx)("h2", {
                id: "skyblockMapTitle",
                children: kr("skyblockGame:map")
              }), Nr.minimap && (0, as.jsx)("p", {
                children: Nr.minimap.caption
              })]
            }), (0, as.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((rr => (0, as.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": rr === br.tab ? "true" : void 0,
                className: Ks()({
                  Selected: rr === br.tab
                }),
                "aria-pressed": rr === br.tab,
                onClick: () => {
                  Kr.selectTab(rr)
                },
                children: kr("local" === rr ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, rr)))
            }), (0, as.jsx)(fs.i, {
              padIgnore: !0,
              onClick: Kr.dismiss
            })]
          }), (0, as.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, as.jsxs)("div", {
              ref: yr,
              className: Ks()("SkyblockMapCanvas", {
                Local: Nr.local,
                Overview: !Nr.local,
                Zoomed: ar.view.zoom > 1
              }),
              style: Zr,
              children: [(0, as.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: Br ? vr : void 0,
                children: (0, as.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: qr,
                  children: [er && (0, as.jsx)(cs, {
                    className: "SkyblockMapTerrain",
                    imageKey: er.imageKey,
                    fallbackImageKey: er.fallbackImageKey,
                    geometryKey: er.geometryKey,
                    alt: er.label
                  }), Nr.local && (0, as.jsx)(Ys, {
                    mount: Cr.display.mountMapSearchArea
                  }), !Nr.local && (0, as.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: Nr.connections.map((rr => (0, as.jsx)("line", {
                      className: Ks()({
                        Explored: rr.explored
                      }),
                      x1: rr.start[0],
                      y1: rr.start[1],
                      x2: rr.end[0],
                      y2: rr.end[1]
                    }, rr.id)))
                  }), Nr.points.map((rr => {
                    const Lr = !Nr.local && rr.thumbnail ? xs[rr.thumbnail] : void 0;
                    return (0, as.jsxs)("div", {
                      className: Ks()("SkyblockMapNode", {
                        Current: rr.current
                      }),
                      style: {
                        left: `${rr.position[0]}%`,
                        top: `${rr.position[1]}%`
                      },
                      children: [(0, as.jsxs)(fs.d, {
                        className: Ks()("SkyblockMapPin", {
                          Unknown: !rr.visited,
                          Current: rr.current
                        }),
                        disabled: br.pending,
                        onClick: () => {
                          Kr.travel(rr.travelKind, rr.travelId)
                        },
                        children: [Lr && (0, as.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: Lr,
                          alt: ""
                        }), !Lr && (0, as.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, as.jsx)(Zs.c, {
                            icon: rr.icon
                          })
                        }), (0, as.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: rr.name
                        })]
                      }), rr.current && (0, as.jsx)("span", {
                        className: Ks()("SkyblockMapHereBadge", {
                          Above: rr.position[1] > 50
                        }),
                        children: kr("skyblockGame:mapYouAreHere")
                      })]
                    }, rr.id)
                  })), Nr.portals.map((rr => (0, as.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${rr.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${rr.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, as.jsxs)(fs.d, {
                      className: "SkyblockMapPin",
                      disabled: br.pending,
                      onClick: () => {
                        Kr.travel(rr.travelKind, rr.travelId)
                      },
                      children: [(0, as.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: rr.colour
                        },
                        "aria-hidden": "true",
                        children: (0, as.jsx)(Zs.c, {
                          icon: rr.icon
                        })
                      }), (0, as.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: rr.name
                      })]
                    })
                  }, rr.id))), Nr.local && (0, as.jsx)(vs, {
                    controller: Cr
                  })]
                })
              }), Br && (0, as.jsx)(ns.d, {
                zoom: ar,
                zoomInLabel: kr("skyblockGame:mapZoomIn"),
                zoomOutLabel: kr("skyblockGame:mapZoomOut")
              }), (0, as.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: br.feedback
              })]
            })
          }), (0, as.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [Nr.progress && (0, as.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, as.jsx)("span", {
                children: Nr.progress
              }), (0, as.jsx)(Es, {
                percent: Nr.percent,
                label: Nr.progress
              })]
            }), Nr.noLandmarks && (0, as.jsx)("span", {
              children: kr("skyblockGame:mapNoLandmarks")
            }), Nr.canTravel && (0, as.jsx)("span", {
              className: "SkyblockMapHint",
              children: kr("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function Ts(rr) {
      let {
        view: Lr,
        controller: tr,
        navigation: pr
      } = rr;
      const {
        t: sr
      } = (0, qs.z)(), {
        isTouchScreen: Kr
      } = (0, Cs.q)(["isTouchScreen"]);
      return (0, as.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": sr("skyblockGame:mapLocal"),
        children: [Kr && (0, as.jsx)(fs.d, {
          className: "SkyblockMinimapOpen",
          onClick: tr.showLocal,
          children: sr("skyblockGame:map")
        }), (0, as.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: Lr.colour
          },
          children: [(0, as.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: pr.display.mountTerrain,
            style: {
              width: Lr.width,
              height: Lr.height
            },
            children: [(0, as.jsx)(cs, {
              imageKey: Lr.imageKey,
              fallbackImageKey: Lr.fallbackImageKey,
              geometryKey: Lr.geometryKey,
              alt: Lr.label
            }), (0, as.jsx)(Ys, {
              mount: pr.display.mountMinimapSearchArea
            }), Lr.markers.map((rr => (0, as.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${rr.position[0]}%`,
                top: `${rr.position[1]}%`,
                color: rr.colour
              },
              title: rr.name,
              children: (0, as.jsx)(Zs.c, {
                icon: rr.icon
              })
            }, rr.id)))]
          }), (0, as.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: sr("skyblockGame:mapYouAreHere"),
            children: (0, as.jsx)(Zs.c, {
              icon: "player"
            })
          })]
        }), (0, as.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: Lr.caption
        })]
      })
    }

    function Ws(rr) {
      let {
        controller: Lr
      } = rr;
      return (0, as.jsxs)("div", {
        className: "SkyblockCompass",
        ref: Lr.display.mountCompass,
        children: [(0, as.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, as.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, as.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function Ps(rr) {
      let {
        controller: Lr,
        surface: tr
      } = rr;
      const {
        t: pr
      } = (0, qs.z)(), sr = (0, Bs.g)(AL, Lr.getSnapshot()), Kr = Hs();
      return sr.enabled ? (0, as.jsxs)(as.Fragment, {
        children: ["hud" === tr && (0, as.jsx)(bs.g, {
          placement: "statBars",
          children: sr.hud && (0, as.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": sr.hud.colour
            },
            children: [(0, as.jsx)(Es, {
              percent: sr.hud.skill.percent,
              label: sr.hud.skill.xp,
              levelUpToken: sr.hud.levelUpToken,
              colour: sr.hud.colour
            }), (0, as.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, as.jsxs)("span", {
                children: [sr.hud.skill.label, " \xb7 ", sr.hud.skill.level]
              }), (0, as.jsx)("span", {
                children: sr.hud.gain
              })]
            })]
          })
        }), "hud" === tr && (0, as.jsx)(bs.g, {
          children: sr.hud && (0, as.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, as.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, as.jsx)("strong", {
                children: sr.hud.skill.label
              }), (0, as.jsx)("span", {
                children: sr.hud.gain
              })]
            }), (0, as.jsx)(Es, {
              percent: sr.hud.skill.percent,
              label: sr.hud.skill.xp,
              levelUpToken: sr.hud.levelUpToken,
              colour: sr.hud.colour
            }), (0, as.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, as.jsx)("span", {
                children: sr.hud.skill.level
              }), (0, as.jsx)("span", {
                children: sr.hud.skill.xp
              })]
            })]
          })
        }), "menu" === tr && (0, as.jsx)(ls.d, {
          show: sr.open,
          close: Lr.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, as.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: Kr,
            onKeyDown: us,
            children: [(0, as.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, as.jsxs)("div", {
                children: [(0, as.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: pr("skyblockGame:skills")
                }), (0, as.jsx)("p", {
                  children: pr("skyblockGame:skillsIntro")
                })]
              }), (0, as.jsx)(fs.i, {
                padIgnore: !0,
                onClick: Lr.dismiss
              })]
            }), (0, as.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, as.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: sr.skills.map((rr => (0, as.jsxs)(fs.d, {
                  className: Ks()("SkyblockSkillCard", {
                    Selected: rr.selected
                  }),
                  ariaPressed: rr.selected,
                  onClick: () => {
                    Lr.select(rr.id)
                  },
                  children: [(0, as.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, as.jsx)(Rs.b, {
                      itemName: rr.icon,
                      amount: 0
                    })
                  }), (0, as.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, as.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, as.jsx)("strong", {
                        children: rr.label
                      }), (0, as.jsx)("span", {
                        children: rr.level
                      })]
                    }), (0, as.jsx)(Es, {
                      percent: rr.percent,
                      label: `${rr.label}: ${rr.xp}`
                    }), (0, as.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: rr.xp
                    })]
                  })]
                }, rr.id)))
              }), sr.detail && (0, as.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, as.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, as.jsx)(Rs.b, {
                    itemName: sr.detail.icon,
                    amount: 0
                  })
                }), (0, as.jsx)("h3", {
                  children: sr.detail.label
                }), (0, as.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: sr.detail.level
                }), (0, as.jsx)("p", {
                  children: sr.detail.description
                }), (0, as.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, as.jsx)("strong", {
                    children: pr("skyblockGame:currentBenefit")
                  }), (0, as.jsx)("span", {
                    children: sr.detail.benefit
                  })]
                }), (0, as.jsx)(Es, {
                  percent: sr.detail.percent,
                  label: sr.detail.xp
                }), (0, as.jsx)("p", {
                  children: sr.detail.xp
                }), (0, as.jsx)("h4", {
                  children: pr("skyblockGame:earnXp")
                }), (0, as.jsx)("ul", {
                  children: sr.detail.sources.map((rr => (0, as.jsx)("li", {
                    children: rr
                  }, rr)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var os = tr(1595),
      Os = tr(6111),
      As = tr(375);

    function ds(rr) {
      let {
        item: Lr
      } = rr;
      return (0, as.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, as.jsx)(Rs.b, {
          itemName: Lr,
          amount: 0
        })
      })
    }

    function Is(rr) {
      let {
        name: Lr,
        percent: tr,
        progress: pr
      } = rr;
      return (0, as.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, as.jsx)(Es, {
          percent: tr,
          label: `${(0,As.qb)(Lr)}: ${pr}`
        }), (0, as.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: pr
        })]
      })
    }

    function Xs(rr) {
      let {
        subquests: Lr,
        showDescriptions: tr = !1
      } = rr;
      return (0, as.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: Lr.map((rr => {
          const Lr = tr && "completed" === rr.status,
            pr = (0, as.jsxs)("li", {
              className: Ks()("SkyblockQuestStep", rr.status, {
                JustFinished: rr.justFinished,
                JustUnlocked: rr.justUnlocked
              }),
              tabIndex: Lr ? 0 : void 0,
              children: [null !== rr.iconItem && (0, as.jsx)(ds, {
                item: rr.iconItem
              }), null === rr.iconItem && (0, as.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === rr.status ? "\u2713" : "skipped" === rr.status ? "\u2212" : "\u25cb"
              }), (0, as.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, as.jsx)("strong", {
                  children: (0, as.jsx)(Os.d, {
                    text: rr.name
                  })
                }), tr && !Lr && (0, as.jsx)("span", {
                  children: (0, as.jsx)(Os.d, {
                    text: rr.description
                  })
                }), null !== rr.barPercent && (0, as.jsx)(Is, {
                  name: rr.name,
                  percent: rr.barPercent,
                  progress: rr.progress
                }), null === rr.barPercent && !Lr && (0, as.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: rr.statusLabel
                })]
              })]
            }, rr.id);
          return Lr ? (0, as.jsx)(os.i, {
            delayShow: 200,
            tooltipInner: (0, as.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, as.jsx)("span", {
                children: (0, as.jsx)(Os.d, {
                  text: rr.description
                })
              }), (0, as.jsx)("strong", {
                children: rr.statusLabel
              })]
            }),
            children: pr
          }, rr.id) : pr
        }))
      })
    }

    function Ms(rr) {
      let {
        quest: Lr,
        select: tr
      } = rr;
      const {
        t: pr
      } = (0, qs.z)(), sr = Lr.focusStep;
      return (0, as.jsxs)(fs.d, {
        className: Ks()("SkyblockQuestCard", {
          Selected: Lr.selected,
          Tracked: Lr.tracked
        }),
        onClick: () => {
          tr(Lr.id)
        },
        children: [(0, as.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, as.jsx)("strong", {
            children: (0, as.jsx)(Os.d, {
              text: Lr.name
            })
          }), Lr.tracked && (0, as.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: pr("skyblockGame:currentQuest")
          })]
        }), sr && (0, as.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== sr.iconItem && (0, as.jsx)(ds, {
            item: sr.iconItem
          }), (0, as.jsx)(Is, {
            name: sr.name,
            percent: sr.barPercent,
            progress: sr.progress
          })]
        }), (0, as.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: Lr.progress
        })]
      })
    }

    function hs(rr) {
      let {
        controller: Lr,
        surface: tr
      } = rr;
      const pr = (0, Bs.g)(ML, Lr.getSnapshot()),
        {
          t: sr
        } = (0, qs.z)(),
        Kr = Hs();
      return pr.enabled ? (0, as.jsxs)(as.Fragment, {
        children: ["hud" === tr && (0, as.jsx)(as.Fragment, {
          children: pr.tracked && (0, as.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: XL,
            children: (0, as.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [pr.trackedStepPulse > 0 && (0, as.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, pr.trackedStepPulse), (0, as.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: sr("skyblockGame:currentQuest")
              }), (0, as.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, as.jsx)("strong", {
                  children: (0, as.jsx)(Os.d, {
                    text: pr.tracked.name
                  })
                }), null !== pr.tracked.clock && (0, as.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: pr.tracked.clock
                })]
              }), (0, as.jsx)(Xs, {
                subquests: pr.tracked.subquests
              })]
            })
          })
        }), "menu" === tr && (0, as.jsx)(ls.d, {
          show: pr.open,
          close: Lr.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, as.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: Kr,
            onKeyDown: us,
            children: [(0, as.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, as.jsx)("div", {
                children: (0, as.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: sr("skyblockGame:quests")
                })
              }), (0, as.jsx)(fs.i, {
                padIgnore: !0,
                onClick: Lr.dismiss
              })]
            }), (0, as.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, as.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, as.jsx)("h3", {
                  children: sr("skyblockGame:current")
                }), 0 === pr.active.length && (0, as.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: sr("skyblockGame:noActiveQuests")
                }), pr.active.map((rr => (0, as.jsx)(Ms, {
                  quest: rr,
                  select: Lr.select
                }, rr.id))), (0, as.jsx)("h3", {
                  children: (0, as.jsxs)("button", {
                    type: "button",
                    className: Ks()("SkyblockQuestSectionToggle", {
                      Expanded: pr.completedExpanded
                    }),
                    "aria-expanded": pr.completedExpanded,
                    onClick: Lr.toggleCompleted,
                    children: [(0, as.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), sr("skyblockGame:completed"), (0, as.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: pr.completed.length
                    })]
                  })
                }), pr.completedExpanded && 0 === pr.completed.length && (0, as.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: sr("skyblockGame:noCompletedQuests")
                }), pr.completedExpanded && pr.completed.map((rr => (0, as.jsx)(Ms, {
                  quest: rr,
                  select: Lr.select
                }, rr.id)))]
              }), pr.detail && (0, as.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [pr.detail.completed && (0, as.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: sr("skyblockGame:completedQuest")
                }), (0, as.jsx)("h3", {
                  children: (0, as.jsx)(Os.d, {
                    text: pr.detail.name
                  })
                }), (0, as.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, as.jsx)(Os.d, {
                    text: pr.detail.description
                  })
                }), (0, as.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [pr.detail.progress, null !== pr.detail.clock && (0, as.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: pr.detail.clock
                  })]
                }), (0, as.jsx)(Xs, {
                  subquests: pr.detail.subquests,
                  showDescriptions: !0
                }), pr.detail.tracked && (0, as.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: pr.detail.trackLabel
                }), !pr.detail.completed && !pr.detail.tracked && (0, as.jsx)(fs.j, {
                  onClick: Lr.trackSelected,
                  disabled: !pr.detail.canTrack,
                  children: pr.detail.trackLabel
                }), pr.detail.canViewDialogue && (0, as.jsx)(fs.d, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: Lr.viewDialogue,
                  children: sr("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var ms = tr(1554),
      Gs = tr(3966);

    function Qs(rr, Lr, tr, pr, sr) {
      const Kr = rr => "linear" === sr ? rr : {
          RC: sr,
          point: rr
        },
        Cr = {};
      for (const [br, kr] of pr)
        for (const [Lr, tr] of Object.entries(rr(br, kr, Kr))) Cr[Lr] ??= {
          timeline: []
        }, Cr[Lr].timeline.push(tr);
      return {
        KC: Lr,
        loop: tr,
        bC: Cr
      }
    }
    const Vs = .547,
      zs = .022,
      Us = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      rK = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function LK(rr, Lr, tr) {
      const {
        drop: pr = 0,
        shift: sr = 0,
        torso: Kr = 0,
        nod: Cr = 0,
        tilt: br = 0,
        legs: kr = [0, 0],
        arms: Sr = 0,
        spread: Rr = 0
      } = Lr, Nr = Vs * Math.cos(Kr) - zs * Math.sin(Kr), yr = Vs * Math.sin(Kr) + zs * Math.cos(Kr), qr = tr([0, -pr, sr]);
      return {
        LowerBody: {
          timeFraction: rr,
          position: qr,
          rotation: tr([0, 0, 0])
        },
        UpperBody: {
          timeFraction: rr,
          position: qr,
          rotation: tr([Kr, 0, br])
        },
        HeadMesh: {
          timeFraction: rr,
          position: tr([0, Nr - Vs - pr, yr - zs + sr]),
          rotation: tr([Kr + Cr, 0, br])
        },
        LegLeftMesh: {
          timeFraction: rr,
          rotation: tr([kr[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: rr,
          rotation: tr([kr[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: rr,
          rotation: tr([Sr, 0, Rr])
        },
        ArmRightMesh: {
          timeFraction: rr,
          rotation: tr([Sr, 0, -Rr])
        }
      }
    }

    function tK(rr, Lr, tr) {
      return Qs(LK, rr, Lr, tr, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function pK(rr) {
      return "number" === typeof rr ? [rr, rr] : rr
    }

    function sK(rr, Lr, tr) {
      const {
        rise: pr = 0,
        shift: sr = 0,
        torso: Kr = 0,
        twist: Cr = 0,
        tilt: br = 0,
        nod: kr = 0,
        cock: Sr = 0,
        arms: Rr = 0,
        spread: Nr = 0
      } = Lr, [yr, qr] = pK(Rr), [Br, ar] = pK(Nr);
      return {
        TorsoNode: {
          timeFraction: rr,
          position: tr([0, pr, sr]),
          rotation: tr([Kr, Cr, br])
        },
        HeadMesh: {
          timeFraction: rr,
          rotation: tr([kr, 0, Sr])
        },
        ArmLeftMesh: {
          timeFraction: rr,
          rotation: tr([yr, 0, Br])
        },
        ArmRightMesh: {
          timeFraction: rr,
          rotation: tr([qr, 0, -ar])
        }
      }
    }
    const KK = [1.0625, -1, 0];

    function CK(rr) {
      return "number" === typeof rr ? [rr, rr] : rr
    }

    function bK(rr, Lr, tr) {
      const {
        drop: pr = 0,
        shift: sr = 0,
        torso: Kr = 0,
        tilt: Cr = 0,
        nod: br = 0,
        cock: kr = 0,
        legs: Sr = [0, 0],
        arms: Rr = 0,
        spread: Nr = 0
      } = Lr, [yr, qr] = CK(Rr), [Br, ar] = CK(Nr), er = -Kr, Zr = -Cr, [vr, wr, xr] = function(rr, Lr) {
        const [tr, pr, sr] = [-KK[0], KK[1], -KK[2]], Kr = tr * Math.cos(Lr) - pr * Math.sin(Lr), Cr = tr * Math.sin(Lr) + pr * Math.cos(Lr);
        return [Kr - tr, -(Cr * Math.cos(rr) - sr * Math.sin(rr) - pr), Cr * Math.sin(rr) + sr * Math.cos(rr) - sr]
      }(er, Zr), jr = tr([0, -pr, sr]);
      return {
        TorsoNode: {
          timeFraction: rr,
          position: tr([vr, wr - pr, xr + sr]),
          rotation: tr([er, 0, Zr])
        },
        HeadMesh: {
          timeFraction: rr,
          rotation: tr([-br, 0, -kr])
        },
        ArmLeftMesh: {
          timeFraction: rr,
          rotation: tr([-yr, 0, -Br])
        },
        ArmRightMesh: {
          timeFraction: rr,
          rotation: tr([-qr, 0, ar])
        },
        LegLeftMesh: {
          timeFraction: rr,
          position: jr,
          rotation: tr([-Sr[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: rr,
          position: jr,
          rotation: tr([-Sr[1], 0, 0])
        }
      }
    }
    var kK = tr(39351),
      SK = tr(40730),
      RK = tr(40987);

    function NK(rr, Lr, tr) {
      var pr, sr;
      const Kr = function() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return rr + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - rr) * tr
        },
        [Cr, br] = null !== (pr = rr.legs) && void 0 !== pr ? pr : [0, 0],
        [kr, Sr] = null !== (sr = Lr.legs) && void 0 !== sr ? sr : [0, 0];
      return {
        drop: Kr(rr.drop, Lr.drop),
        shift: Kr(rr.shift, Lr.shift),
        torso: Kr(rr.torso, Lr.torso),
        nod: Kr(rr.nod, Lr.nod),
        tilt: Kr(rr.tilt, Lr.tilt),
        legs: [Kr(Cr, kr), Kr(br, Sr)],
        arms: Kr(rr.arms, Lr.arms),
        spread: Kr(rr.spread, Lr.spread)
      }
    }
    const yK = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      qK = tK(4400, !0, [
        [0, yK],
        [.16, {
          ...yK,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, yK],
        [.44, {
          ...yK,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, NK(yK, Us, .7)],
        [.66, NK(yK, Us, .78)],
        [.74, NK(yK, rK, .65)],
        [.86, {
          ...yK,
          drop: .14
        }],
        [1, yK]
      ], "catmull-rom-spline"),
      BK = {
        ...yK,
        drop: .14,
        torso: .3,
        spread: .4
      },
      aK = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      eK = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      ZK = {
        caveGolem: qK,
        magmaGolem: tK(3600, !0, [
          [0, BK],
          [.12, {
            ...BK,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...BK,
            tilt: -.08
          }],
          [.4, {
            ...BK,
            tilt: .06,
            drop: .11
          }],
          [.52, NK(BK, Us, .9)],
          [.62, NK(BK, rK, .8)],
          [.7, NK(BK, rK, .45)],
          [.78, NK(BK, rK, .85)],
          [.9, {
            ...BK,
            drop: .17
          }],
          [1, BK]
        ], "catmull-rom-spline"),
        frostWraith: function(rr, Lr, tr) {
          return Qs(sK, rr, Lr, tr, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, aK],
          [.14, {
            ...aK,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...aK,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...aK,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...aK,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...aK,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...aK,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...aK,
            rise: .16,
            tilt: -.04
          }],
          [1, aK]
        ], "catmull-rom-spline"),
        tikiTerror: function(rr, Lr, tr) {
          return Qs(bK, rr, Lr, tr, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, eK],
          [.16, {
            ...eK,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, eK],
          [.44, {
            ...eK,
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
            ...eK,
            drop: .1
          }],
          [1, eK]
        ], "catmull-rom-spline")
      },
      vK = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      wK = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      xK = Object.fromEntries(Object.entries(ZK).map((rr => {
        let [Lr, tr] = rr;
        return [Lr, (0, RK.e)((0, kK.f)(tr), Lr)]
      })));

    function jK(rr) {
      const Lr = function(rr) {
        var Lr;
        const tr = (0, SK.c)(rr).poseRig;
        return null !== (Lr = wK[rr]) && void 0 !== Lr ? Lr : void 0 === tr ? null : vK[tr]
      }(rr);
      return null === Lr ? null : xK[Lr]
    }

    function gK(rr) {
      return {
        "--difficulty-colour": rr
      }
    }
    const cK = (0, cr.lazy)((() => (0, Gs.b)(tr.e(243).then((() => tr(54830))), (rr => rr.MobPreview))));

    function lK(rr) {
      var Lr, tr, pr;
      let {
        picker: sr,
        controller: Kr
      } = rr;
      const {
        t: Cr
      } = (0, qs.z)(), br = Hs(), {
        page: kr
      } = sr;
      return (0, as.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: br,
        onKeyDown: rr => {
          "ArrowLeft" === rr.key ? (rr.preventDefault(), rr.stopPropagation(), Kr.previous()) : "ArrowRight" === rr.key ? (rr.preventDefault(), rr.stopPropagation(), Kr.next()) : us(rr)
        },
        style: gK(kr.colour),
        children: [(0, as.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, as.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: sr.dungeonName
          }), (0, as.jsx)(fs.i, {
            padIgnore: !0,
            onClick: Kr.dismiss
          })]
        }), (0, as.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, as.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, as.jsx)(fs.d, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !sr.canPrevious,
              onClick: Kr.previous,
              children: (0, as.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, as.jsx)(ms.d, {
                  name: "angle-up"
                })
              })
            }), (0, as.jsxs)("div", {
              className: Ks()("SkyblockBossPickerBoss", {
                Locked: !kr.unlocked
              }),
              children: [null !== kr.bossMobType && (0, as.jsx)(cr.Suspense, {
                fallback: (0, as.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, as.jsx)(cK, {
                  className: "SkyblockBossPickerModel",
                  mobType: kr.bossMobType,
                  variation: kr.bossMobVariation,
                  animation: null !== (Lr = jK(kr.bossMobType)) && void 0 !== Lr ? Lr : void 0
                })
              }), null === kr.bossMobType && (0, as.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, as.jsx)(fs.d, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !sr.canNext,
              onClick: Kr.next,
              children: (0, as.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, as.jsx)(ms.d, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, as.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, as.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [kr.beaten && (0, as.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), kr.label]
            }), (0, as.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (tr = kr.bossName) && void 0 !== tr ? tr : "???"
            }), (0, as.jsxs)("span", {
              className: Ks()("SkyblockBossPickerRecord", {
                Locked: null !== kr.lockedHint
              }),
              children: [null !== kr.lockedHintHighlight && (0, as.jsxs)(as.Fragment, {
                children: [kr.lockedHintHighlight.before, (0, as.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: gK(kr.lockedHintHighlight.colour),
                  children: [null !== kr.lockedHintHighlight.icon && (0, as.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, as.jsx)(Rs.b, {
                      itemName: kr.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), kr.lockedHintHighlight.name]
                }), kr.lockedHintHighlight.after]
              }), null === kr.lockedHintHighlight && (null !== (pr = kr.lockedHint) && void 0 !== pr ? pr : kr.summary)]
            })]
          }), (0, as.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: sr.pages.map((rr => (0, as.jsx)("span", {
              className: Ks()("SkyblockBossPickerDot", {
                Current: rr.current,
                Locked: !rr.unlocked
              }),
              style: gK(rr.colour)
            }, rr.difficulty)))
          }), (0, as.jsx)(fs.n, {
            className: "SkyblockBossPickerFight",
            disabled: !kr.unlocked,
            onClick: Kr.enter,
            children: Cr("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function fK(rr) {
      let {
        dungeon: Lr,
        select: tr
      } = rr;
      return (0, as.jsxs)(fs.d, {
        className: Ks()("SkyblockDungeonCard", {
          Selected: Lr.selected
        }),
        onClick: () => {
          tr(Lr.id)
        },
        children: [(0, as.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, as.jsx)("strong", {
            children: Lr.name
          }), (0, as.jsx)("span", {
            children: Lr.beatenSummary
          })]
        }), (0, as.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: Lr.difficulties.map((rr => (0, as.jsxs)("span", {
            className: Ks()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: rr.beaten
            }),
            style: gK(rr.colour),
            title: rr.summary,
            children: [rr.beaten && (0, as.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), rr.label]
          }, rr.difficulty)))
        })]
      })
    }

    function uK(rr) {
      let {
        controller: Lr
      } = rr;
      const tr = (0, Bs.g)(QL, Lr.getSnapshot()),
        {
          t: pr
        } = (0, qs.z)(),
        sr = Hs();
      return tr.enabled ? (0, as.jsxs)(ls.d, {
        show: tr.open,
        close: Lr.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [tr.picker && (0, as.jsx)(lK, {
          picker: tr.picker,
          controller: Lr
        }), !tr.picker && (0, as.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: sr,
          onKeyDown: us,
          children: [(0, as.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, as.jsxs)("div", {
              children: [(0, as.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: pr("skyblockGame:dungeons")
              }), (0, as.jsx)("p", {
                children: pr("skyblockGame:dungeonsIntro")
              })]
            }), (0, as.jsx)(fs.i, {
              padIgnore: !0,
              onClick: Lr.dismiss
            })]
          }), (0, as.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, as.jsx)("div", {
              className: "SkyblockDungeonList",
              children: tr.dungeons.map((rr => (0, as.jsx)(fK, {
                dungeon: rr,
                select: Lr.select
              }, rr.id)))
            }), tr.detail && (0, as.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, as.jsx)("h3", {
                children: tr.detail.name
              }), (0, as.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: tr.detail.difficulties.map((rr => (0, as.jsxs)("li", {
                  className: Ks()("SkyblockDungeonRecord", {
                    Beaten: rr.beaten
                  }),
                  children: [(0, as.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: gK(rr.colour),
                    children: [rr.beaten && (0, as.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), rr.label]
                  }), (0, as.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: rr.summary
                  })]
                }, rr.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function HK(rr) {
      let {
        collection: Lr,
        select: tr
      } = rr;
      return (0, as.jsxs)(fs.d, {
        className: Ks()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: Lr.selected,
          Locked: Lr.locked
        }),
        ariaPressed: Lr.selected,
        onClick: () => {
          tr(Lr.id)
        },
        children: [(0, as.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, as.jsx)(Rs.b, {
            itemName: Lr.icon,
            amount: 0
          })
        }), (0, as.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, as.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, as.jsx)("strong", {
              children: Lr.name
            }), (0, as.jsx)("span", {
              children: Lr.tier
            })]
          }), (0, as.jsx)(Es, {
            percent: Lr.percent,
            label: `${Lr.name}: ${Lr.progress}`
          }), (0, as.jsx)("span", {
            className: "SkyblockSkillXp",
            children: Lr.progress
          })]
        })]
      })
    }

    function EK(rr) {
      let {
        collection: Lr
      } = rr;
      const {
        t: tr
      } = (0, qs.z)();
      return (0, as.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, as.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, as.jsx)(Rs.b, {
            itemName: Lr.icon,
            amount: 0
          })
        }), (0, as.jsx)("h3", {
          children: Lr.name
        }), (0, as.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: Lr.tier
        }), (0, as.jsx)("p", {
          children: Lr.locked ? tr("skyblockGame:collectionLocked") : Lr.count
        }), null !== Lr.nextReward && (0, as.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, as.jsx)("strong", {
            children: tr("skyblockGame:collectionNextReward")
          }), (0, as.jsx)("span", {
            children: Lr.nextReward
          })]
        }), (0, as.jsx)(Es, {
          percent: Lr.percent,
          label: Lr.progress
        }), (0, as.jsx)("p", {
          children: Lr.progress
        })]
      })
    }

    function YK(rr) {
      let {
        controller: Lr
      } = rr;
      const tr = (0, Bs.g)(vt, Lr.getSnapshot()),
        {
          t: pr
        } = (0, qs.z)(),
        sr = Hs();
      return tr.enabled ? (0, as.jsx)(ls.d, {
        show: tr.open,
        close: Lr.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, as.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: sr,
          onKeyDown: us,
          children: [(0, as.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, as.jsxs)("div", {
              children: [(0, as.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: pr("skyblockGame:collections")
              }), (0, as.jsxs)("p", {
                children: [pr("skyblockGame:collectionsIntro"), " ", tr.tiersUnlocked]
              })]
            }), (0, as.jsx)(fs.i, {
              padIgnore: !0,
              onClick: Lr.dismiss
            })]
          }), (0, as.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: tr.categories.map((rr => (0, as.jsxs)(fs.d, {
              className: Ks()("SkyblockCollectionCategory", {
                Selected: rr.selected
              }),
              ariaPressed: rr.selected,
              padTabSelected: rr.selected,
              onClick: () => {
                Lr.selectCategory(rr.id)
              },
              children: [(0, as.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, as.jsx)(Rs.b, {
                  itemName: rr.icon,
                  amount: 0
                })
              }), (0, as.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, as.jsx)("strong", {
                  children: rr.label
                }), (0, as.jsx)("span", {
                  children: rr.tiers
                })]
              })]
            }, rr.id)))
          }), (0, as.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, as.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: tr.collections.map((rr => (0, as.jsx)(HK, {
                collection: rr,
                select: Lr.select
              }, rr.id)))
            }), tr.detail && (0, as.jsx)(EK, {
              collection: tr.detail
            })]
          })]
        })
      }) : null
    }
    const FK = ["completed", "active", "available", "locked"],
      iK = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function nK(rr) {
      let {
        controller: Lr
      } = rr;
      const tr = (0, Bs.g)(Ft, Lr.getSnapshot()),
        {
          t: pr
        } = (0, qs.z)(),
        sr = Hs();
      return tr.enabled ? (0, as.jsx)(ls.d, {
        show: tr.open,
        close: Lr.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, as.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: sr,
          onKeyDown: us,
          children: [(0, as.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, as.jsxs)("div", {
              children: [(0, as.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: pr("skyblockDevQuests:title")
              }), (0, as.jsx)("p", {
                children: pr("skyblockDevQuests:intro")
              })]
            }), (0, as.jsx)(fs.i, {
              onClick: Lr.dismiss
            })]
          }), (0, as.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [FK.map((rr => (0, as.jsx)("span", {
              className: Ks()("SkyblockQuestGraphLegendState", rr),
              children: pr(`skyblockDevQuests:state_${rr}`)
            }, rr))), iK.map((rr => (0, as.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, as.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, as.jsx)("line", {
                  className: Ks()("SkyblockQuestGraphEdge", rr),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), pr(`skyblockDevQuests:edge_${rr}`)]
            }, rr)))]
          }), (0, as.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, as.jsxs)("div", {
              className: Ks()("SkyblockQuestGraphCanvas", {
                Planning: tr.planning
              }),
              style: {
                width: tr.width,
                height: tr.height
              },
              children: [(0, as.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: tr.width,
                height: tr.height,
                "aria-hidden": "true",
                children: [(0, as.jsx)("defs", {
                  children: (0, as.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, as.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), tr.edges.map((rr => (0, as.jsx)("path", {
                  className: Ks()("SkyblockQuestGraphEdge", rr.kind, {
                    InPlan: rr.inPlan
                  }),
                  d: rr.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, rr.key)))]
              }), tr.nodes.map((rr => (0, as.jsxs)("button", {
                type: "button",
                className: Ks()("SkyblockQuestGraphNode", rr.state, {
                  InPlan: rr.inPlan,
                  Hovered: rr.hovered
                }),
                style: {
                  left: rr.left,
                  top: rr.top,
                  width: 190,
                  height: 52
                },
                title: rr.id,
                onMouseEnter: () => {
                  Lr.hover(rr.id)
                },
                onMouseLeave: () => {
                  Lr.hover(null)
                },
                onFocus: () => {
                  Lr.hover(rr.id)
                },
                onBlur: () => {
                  Lr.hover(null)
                },
                onClick: () => {
                  Lr.jump(rr.id)
                },
                children: [(0, as.jsx)("strong", {
                  children: rr.name
                }), (0, as.jsx)("span", {
                  children: rr.detail
                })]
              }, rr.id)))]
            })
          })]
        })
      }) : null
    }
    const DK = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      TK = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${Xt}ms`,
        "--forge-duration": "2150ms"
      },
      JK = Array.from({
        length: 18
      }, ((rr, Lr) => ({
        "--ember-left": `${(4+92*(.618034*Lr%1)).toFixed(1)}%`,
        "--ember-size": 3 + Lr % 3 * 2 + "px",
        "--ember-drift": 14 * (Lr % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*Lr%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*Lr%8).toFixed(2)}s`
      })));

    function WK(rr) {
      if (rr.style.removeProperty("--part-size"), null === rr.parentElement || "wrap" === getComputedStyle(rr.parentElement).flexWrap) return;
      const Lr = [...rr.children],
        tr = getComputedStyle(rr),
        pr = parseFloat(tr.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        sr = (rr.clientHeight - parseFloat(tr.rowGap) * (Lr.length - 1)) / Lr.length,
        Kr = Lr.map((rr => {
          const Lr = getComputedStyle(rr),
            tr = rr.querySelector("h3"),
            Kr = rr.querySelector(".SkyblockForgeParts");
          if (null === tr || null === Kr) return pr;
          const Cr = sr - parseFloat(Lr.paddingTop) - parseFloat(Lr.paddingBottom) - tr.offsetHeight - parseFloat(getComputedStyle(tr).marginBottom),
            br = parseFloat(getComputedStyle(Kr).columnGap),
            kr = Kr.children.length;
          let Sr = 0;
          for (let pr = 1; pr <= kr; pr++) {
            const rr = Math.ceil(kr / pr);
            Sr = Math.max(Sr, Math.min((Kr.clientWidth - br * (pr - 1)) / pr, (Cr - br * (rr - 1)) / rr))
          }
          return Sr
        }));
      rr.style.setProperty("--part-size", `${Math.floor(Math.max(pr,Math.min(...Kr)))}px`)
    }

    function PK(rr) {
      var Lr, tr, pr, sr, Kr;
      let {
        controller: Cr
      } = rr;
      const br = (0, Bs.g)(zt, Cr.getSnapshot()),
        {
          t: kr
        } = (0, qs.z)(),
        Sr = Hs(),
        Rr = function() {
          const rr = (0, cr.useRef)(null),
            Lr = (0, cr.useRef)(null);
          return (0, cr.useLayoutEffect)((() => {
            null !== rr.current && WK(rr.current)
          })), (0, cr.useCallback)((tr => {
            var pr;
            null === (pr = Lr.current) || void 0 === pr || pr.disconnect(), Lr.current = null, rr.current = tr, null !== tr && (Lr.current = new ResizeObserver((() => {
              WK(tr)
            })), Lr.current.observe(tr))
          }), [])
        }(),
        yr = function(rr) {
          const Lr = (0, cr.useRef)(null);
          return (0, cr.useLayoutEffect)((() => {
            const rr = Lr.current;
            if (null !== rr) {
              rr.style.removeProperty("font-size");
              for (let Lr = 1.7; Lr > 1.1 && rr.scrollWidth > rr.clientWidth; Lr -= .1) rr.style.fontSize = Lr - .1 + "rem"
            }
          }), [rr]), (0, cr.useCallback)((rr => {
            Lr.current = rr
          }), [])
        }(null === (Lr = br.preview) || void 0 === Lr ? void 0 : Lr.name),
        qr = (0, cr.useRef)(null),
        Br = (0, cr.useRef)({}),
        ar = br.forging,
        er = null !== (tr = null === ar || void 0 === ar ? void 0 : ar.preview.tier) && void 0 !== tr ? tr : 0,
        Zr = null !== (pr = null === ar || void 0 === ar ? void 0 : ar.preview.named) && void 0 !== pr && pr,
        vr = (0, cr.useMemo)((() => {
          return null === ar ? null : {
            flames: (rr = er, Lr = Zr, Array.from({
              length: 26 + 6 * rr + (Lr ? 20 : 0)
            }, ((rr, Lr) => {
              const tr = Lr < 6,
                pr = Math.random() * Math.PI * 2,
                sr = tr ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                Kr = Math.cos(pr) * sr,
                Cr = Math.sin(pr) * sr - 2 - 3 * Math.random(),
                br = Math.random(),
                [kr, Sr, Rr] = tr ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : br < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : br < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [br < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": kr,
                "--x0": `${(.15*Kr).toFixed(2)}rem`,
                "--y0": `${(.15*Cr).toFixed(2)}rem`,
                "--x": `${Kr.toFixed(2)}rem`,
                "--y": `${Cr.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${Sr.toFixed(2)}rem`,
                "--duration": `${Math.round(Rr)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: mt(er, Zr)
          };
          var rr, Lr
        }), [null === ar || void 0 === ar ? void 0 : ar.id]);
      if (!br.enabled) return null;
      const wr = br.preview,
        xr = br.arriving,
        jr = null !== xr && !xr.sameSword,
        gr = null !== wr && (0, as.jsx)(Rs.b, {
          itemName: wr.baseSword,
          amount: 0,
          enchantmentTier: wr.enchantmentTier
        });
      return (0, as.jsx)(ls.d, {
        show: br.open,
        close: Cr.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, as.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: Sr,
          onKeyDown: us,
          children: [(0, as.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: JK.map(((rr, Lr) => (0, as.jsx)("span", {
              style: rr
            }, Lr)))
          }), (0, as.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, as.jsxs)("div", {
              children: [(0, as.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: kr("skyblockGame:forgeTitle")
              }), (0, as.jsx)("p", {
                children: kr("skyblockGame:forgeIntro")
              })]
            }), (0, as.jsx)(fs.i, {
              onClick: Cr.dismiss
            })]
          }), (0, as.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, as.jsx)("div", {
              ref: Rr,
              className: Ks()("SkyblockForgeSlots", {
                Locked: null !== ar
              }),
              children: br.slots.map((rr => (0, as.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, as.jsx)("h3", {
                  children: rr.label
                }), (0, as.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: rr.parts.map((Lr => (0, as.jsx)("button", {
                    type: "button",
                    className: Ks()("SkyblockForgePart", {
                      Selected: Lr.selected,
                      Missing: Lr.placeholder
                    }),
                    disabled: Lr.placeholder,
                    title: Lr.placeholder ? kr("skyblockGame:forgePickParts") : Lr.itemName,
                    "aria-pressed": Lr.selected,
                    onClick: () => {
                      Cr.select(rr.kind, Lr.material)
                    },
                    children: (0, as.jsx)(Rs.b, {
                      itemName: Lr.itemName,
                      amount: Lr.owned
                    })
                  }, Lr.material)))
                })]
              }, rr.kind)))
            }), (0, as.jsxs)("div", {
              className: Ks()("SkyblockForgeAnvil", {
                Named: null === wr || void 0 === wr ? void 0 : wr.named
              }),
              style: {
                "--tier": null === wr ? "transparent" : Nr.Bb[wr.enchantmentTier]
              },
              children: [(0, as.jsxs)("div", {
                className: Ks()("SkyblockForgeAltar", {
                  Forging: null !== ar
                }),
                style: null === ar ? void 0 : TK,
                children: [(0, as.jsxs)("div", {
                  className: Ks()("SkyblockForgeMount", {
                    Arrive: null !== xr
                  }),
                  children: [null === wr && (0, as.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, as.jsx)(Rs.b, {
                      itemName: br.unformedSword,
                      amount: 0
                    })
                  }), null !== wr && (0, as.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== wr && null === ar && (0, as.jsx)("div", {
                    ref: qr,
                    className: "SkyblockForgeFloat",
                    children: (0, as.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: gr
                    })
                  }), null !== wr && (0, as.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: ht.map(((rr, Lr) => (0, as.jsx)("span", {
                      className: Ks()({
                        Rune: "" !== rr.rune
                      }),
                      style: rr.style,
                      children: rr.rune
                    }, Lr)))
                  }), null !== ar && null !== vr && (0, as.jsxs)(as.Fragment, {
                    children: [(0, as.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, as.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: vr.flames.map(((rr, Lr) => (0, as.jsx)("span", {
                        style: rr
                      }, Lr)))
                    }), (0, as.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: Br.current,
                      children: (0, as.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: gr
                      })
                    }), (0, as.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, as.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (er >= 4 || Zr) && (0, as.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, as.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: vr.sparks.map(((rr, Lr) => (0, as.jsx)("span", {
                        style: rr
                      }, Lr)))
                    }), (0, as.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, as.jsx)("p", {
                  className: Ks()("SkyblockForgeStatus", null === (sr = br.status) || void 0 === sr ? void 0 : sr.tone),
                  children: null === (Kr = br.status) || void 0 === Kr ? void 0 : Kr.text
                })]
              }), null === wr && (0, as.jsx)("p", {
                className: Ks()("SkyblockForgeName Waiting", {
                  ArriveText: jr
                }),
                children: kr(br.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== wr && (0, as.jsx)("h3", {
                ref: yr,
                className: Ks()("SkyblockForgeName", {
                  ArriveText: jr
                }),
                title: wr.name,
                children: wr.name
              }), (null === wr || void 0 === wr ? void 0 : wr.named) && (0, as.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: kr("skyblockGame:forgeSecret")
              }), (0, as.jsxs)(fs.n, {
                className: "SkyblockForgeButton",
                disabled: !br.canForge,
                title: null === wr ? void 0 : kr("skyblockGame:forgeCoalOwned", {
                  owned: String(br.coalOwned)
                }),
                onClick: () => {
                  Br.current = function(rr) {
                    const Lr = null === rr ? "none" : getComputedStyle(rr).transform,
                      tr = new DOMMatrixReadOnly("none" === Lr ? void 0 : Lr);
                    return {
                      "--settle-y": `${tr.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(tr.b,tr.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(qr.current), Vt(), Cr.forge(!(0, iL.e)())
                },
                children: [kr("skyblockGame:forgeButton"), null !== wr && (0, as.jsxs)("span", {
                  className: Ks()("SkyblockForgeCost", {
                    Short: wr.coalShort
                  }),
                  children: [(0, as.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, as.jsx)(Rs.b, {
                      itemName: Jt.d,
                      amount: 0
                    })
                  }), wr.coalCost]
                })]
              })]
            }), (0, as.jsxs)("div", {
              className: Ks()("SkyblockForgeDetails", {
                Named: null === wr || void 0 === wr ? void 0 : wr.named
              }),
              children: [(0, as.jsx)("p", {
                className: Ks()("SkyblockForgeLore", {
                  ArriveText: jr
                }),
                title: null === wr || void 0 === wr ? void 0 : wr.lore,
                children: null === wr || void 0 === wr ? void 0 : wr.lore
              }), (0, as.jsxs)("dl", {
                className: Ks()("SkyblockForgeStats", {
                  ArriveText: jr
                }),
                children: [null === wr && DK.map((rr => (0, as.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, as.jsx)("dt", {
                    children: kr(rr)
                  }), (0, as.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, rr))), null === wr || void 0 === wr ? void 0 : wr.stats.map((rr => (0, as.jsxs)("div", {
                  className: Ks()("SkyblockForgeStat", {
                    Better: rr.better
                  }),
                  children: [(0, as.jsx)("dt", {
                    children: rr.label
                  }), (0, as.jsx)("dd", {
                    children: rr.value
                  })]
                }, rr.label)))]
              }), (0, as.jsx)("ul", {
                className: Ks()("SkyblockForgeEffects", {
                  ArriveText: jr
                }),
                children: null === wr || void 0 === wr ? void 0 : wr.effects.map((rr => (0, as.jsx)("li", {
                  children: rr
                }, rr)))
              })]
            })]
          })]
        })
      })
    }
    var oK = tr(40992);

    function OK(rr) {
      let {
        itemName: Lr,
        amount: tr,
        owned: pr
      } = rr;
      return (0, as.jsxs)("span", {
        className: Ks()("SmugglerPackPrice", {
          Short: tr > pr
        }),
        children: [(0, as.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, as.jsx)(Rs.b, {
            itemName: Lr,
            amount: 0
          })
        }), (0, as.jsx)("span", {
          children: (0, ys.f)(tr)
        })]
      })
    }

    function AK(rr, Lr) {
      return Lr.justBought ? rr.justBought : Lr.soldOut ? rr.soldOut : rr.buy
    }

    function dK(rr) {
      let {
        keys: Lr,
        deal: tr,
        pending: pr,
        boughtCount: sr,
        onBuy: Kr
      } = rr;
      const {
        t: Cr
      } = (0, qs.z)(), br = function(rr) {
        return rr.prices.every((rr => {
          let {
            amount: Lr,
            owned: tr
          } = rr;
          return Lr <= tr
        }))
      }(tr);
      return (0, as.jsxs)("div", {
        className: Ks()("SmugglerPackPocket", {
          Bought: tr.justBought,
          Unaffordable: !br,
          SoldOut: tr.soldOut && !tr.justBought
        }),
        children: [(0, as.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, as.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, as.jsx)(Rs.b, {
            itemName: tr.itemName,
            amount: 0,
            enchantmentTier: tr.enchantmentTier
          }), tr.amount > 1 && (0, as.jsx)("span", {
            className: "SmugglerPackAmount",
            children: Cr(Lr.amount, {
              amount: tr.amount
            })
          })]
        }), (0, as.jsx)("h3", {
          children: tr.displayName
        }), (0, as.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, as.jsx)("div", {
            className: "SmugglerPackPrices",
            children: tr.prices.map((rr => (0, as.jsx)(OK, {
              ...rr
            }, rr.itemName)))
          }), (0, as.jsx)(fs.d, {
            className: "SmugglerPackBuy",
            disabled: tr.soldOut || !br || pr,
            onClick: () => {
              Kr(tr.slot)
            },
            children: Cr(AK(Lr, tr))
          })]
        })]
      }, tr.justBought ? sr : 0)
    }

    function IK(rr) {
      let {
        keys: Lr,
        open: tr,
        onDismiss: pr,
        wallet: sr,
        deals: Kr,
        rotatesAtMs: Cr,
        status: br,
        pending: kr,
        boughtCount: Sr,
        onBuy: Rr,
        panelRef: Nr,
        onKeyDown: yr
      } = rr;
      const {
        t: qr
      } = (0, qs.z)(), Br = (0, oK.d)(Lr, Cr, tr);
      return (0, as.jsx)(ls.d, {
        show: tr,
        close: pr,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, as.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: Nr,
          onKeyDown: yr,
          children: [(0, as.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, as.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, as.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, as.jsxs)("div", {
              children: [(0, as.jsx)("h2", {
                id: "smugglerPackTitle",
                children: qr(Lr.title)
              }), (0, as.jsx)("p", {
                children: qr(Lr.intro)
              })]
            }), (0, as.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, as.jsx)("div", {
                className: "SmugglerPackWallet",
                children: sr.map((rr => {
                  let {
                    itemName: Lr,
                    amount: tr
                  } = rr;
                  return (0, as.jsx)(OK, {
                    itemName: Lr,
                    amount: tr,
                    owned: tr
                  }, Lr)
                }))
              }), (0, as.jsx)(fs.i, {
                onClick: pr
              })]
            })]
          }), (0, as.jsx)("div", {
            className: "SmugglerPackPockets",
            children: Kr.map((rr => (0, as.jsx)(dK, {
              keys: Lr,
              deal: rr,
              pending: kr,
              boughtCount: Sr,
              onBuy: Rr
            }, rr.slot)))
          }), (0, as.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, as.jsx)("span", {
              className: "SmugglerPackRotates",
              children: Br
            }), null !== br && (0, as.jsx)("span", {
              className: Ks()("SmugglerPackStatus", br.tone),
              children: br.text
            })]
          })]
        })
      })
    }
    const XK = "Doom Rivet",
      MK = "Doom Crest",
      hK = {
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

    function mK(rr) {
      let {
        controller: Lr
      } = rr;
      const tr = (0, Bs.g)(Lp, Lr.getSnapshot()),
        pr = Hs();
      return tr.enabled ? (0, as.jsx)(IK, {
        keys: hK,
        open: tr.open,
        onDismiss: Lr.dismiss,
        wallet: [{
          itemName: XK,
          amount: tr.rivetsOwned
        }, {
          itemName: MK,
          amount: tr.crestsOwned
        }],
        deals: tr.deals.map((rr => ({
          ...rr,
          prices: [{
            itemName: XK,
            amount: rr.rivets,
            owned: tr.rivetsOwned
          }, {
            itemName: MK,
            amount: rr.crests,
            owned: tr.crestsOwned
          }].filter((rr => {
            let {
              amount: Lr
            } = rr;
            return Lr > 0
          }))
        }))),
        rotatesAtMs: tr.rotatesAtMs,
        status: tr.status,
        pending: tr.pending,
        boughtCount: tr.boughtCount,
        onBuy: Lr.buy,
        panelRef: pr,
        onKeyDown: us
      }) : null
    }

    function GK(rr) {
      let {
        phase: Lr,
        className: tr
      } = rr;
      return (0, as.jsx)("span", {
        className: Ks()("SkyblockMoon", `Moon-${Lr}`, tr),
        "aria-hidden": "true"
      })
    }

    function QK(rr) {
      let {
        controller: Lr
      } = rr;
      const tr = (0, Bs.g)(sp, Lr.getSnapshot()),
        {
          t: pr
        } = (0, qs.z)();
      return tr.enabled ? (0, as.jsx)(bs.g, {
        placement: "statBars",
        children: (0, as.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: Ks()("SkyblockPassageChip", tr.open && "Open"),
          "aria-label": pr("skyblockGame:passageChipLabel", {
            phase: tr.phaseName
          }),
          title: pr("skyblockGame:passageChipLabel", {
            phase: tr.phaseName
          }),
          onMouseDown: rr => {
            rr.preventDefault()
          },
          onClick: Lr.toggle,
          children: (0, as.jsx)(GK, {
            phase: tr.phase
          }, tr.phase)
        })
      }) : null
    }

    function VK(rr) {
      let {
        fish: Lr
      } = rr;
      return (0, as.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, as.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, as.jsx)(Rs.b, {
            itemName: Lr.itemName,
            amount: 0
          })
        }), (0, as.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, as.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: Lr.displayName
          }), (0, as.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: Lr.where
          })]
        })]
      })
    }

    function zK(rr) {
      let {
        controller: Lr
      } = rr;
      const tr = (0, Bs.g)(sp, Lr.getSnapshot()),
        {
          t: pr
        } = (0, qs.z)(),
        sr = Hs();
      return tr.enabled ? (0, as.jsx)(ls.d, {
        show: tr.open,
        close: Lr.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, as.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: sr,
          onKeyDown: us,
          children: [(0, as.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, as.jsx)(GK, {
              phase: tr.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, as.jsxs)("div", {
              children: [(0, as.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: pr("skyblockGame:passageTitle")
              }), (0, as.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: tr.phaseName
              })]
            }), (0, as.jsx)(fs.i, {
              padIgnore: !0,
              onClick: Lr.dismiss
            })]
          }), (0, as.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: pr("skyblockGame:passageIntro")
          }), (0, as.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, as.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, as.jsx)("h3", {
                children: pr("skyblockGame:passageVisiting")
              }), (0, as.jsx)("ul", {
                className: "SkyblockPassageList",
                children: tr.visitors.map((rr => (0, as.jsx)(VK, {
                  fish: rr
                }, rr.itemName)))
              })]
            }), (0, as.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== tr.resting && (0, as.jsxs)(as.Fragment, {
                children: [(0, as.jsx)("h3", {
                  children: pr("skyblockGame:passageResting")
                }), (0, as.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, as.jsx)(VK, {
                    fish: tr.resting
                  })
                })]
              }), (0, as.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, as.jsx)(GK, {
                  phase: tr.nextPhase
                }), (0, as.jsx)("span", {
                  children: tr.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function UK() {
      return (0, as.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((rr => (0, as.jsx)("i", {
          style: {
            "--sparkle-index": rr
          }
        }, rr)))
      })
    }

    function rC(rr) {
      var Lr;
      let {
        charm: tr,
        view: pr,
        controller: sr
      } = rr;
      const {
        t: Kr
      } = (0, qs.z)(), Cr = pr.shop, br = (null === (Lr = pr.sparkle) || void 0 === Lr ? void 0 : Lr.id) === tr.id;
      return (0, as.jsxs)("li", {
        className: Ks()("SkyblockLampLightCharm", tr.owned && "Owned", tr.socketed && "Socketed"),
        children: [br && (0, as.jsx)(UK, {}, pr.sparkle.count), (0, as.jsx)("h4", {
          children: tr.name
        }), (0, as.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: tr.effect
        }), (0, as.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: tr.lines.map((rr => (0, as.jsxs)("li", {
            className: Ks()("SkyblockLampLightOddsLine", "better" === rr.tone ? "Better" : "worse" === rr.tone ? "Worse" : "Same"),
            children: [(0, as.jsx)("span", {
              className: "Before",
              children: rr.before
            }), (0, as.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, as.jsx)("span", {
              className: "After",
              children: rr.after
            })]
          }, rr.label)))
        }), (0, as.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: tr.owned ? tr.socketed ? (0, as.jsxs)(as.Fragment, {
            children: [(0, as.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: Kr("skyblockGame:lampLightSocketed")
            }), (0, as.jsx)(fs.I, {
              disabled: !pr.canCommand,
              ariaLabel: Kr("skyblockGame:lampLightRemoveLabel", {
                charm: tr.name
              }),
              onClick: () => {
                sr.socket(null)
              },
              children: Kr("skyblockGame:lampLightRemove")
            })]
          }) : (0, as.jsx)(fs.d, {
            disabled: !pr.canCommand || !Cr.heldRod,
            ariaLabel: Kr("skyblockGame:lampLightSocketLabel", {
              charm: tr.name
            }),
            onClick: () => {
              sr.socket(tr.id)
            },
            children: Kr("skyblockGame:lampLightSocket")
          }) : (0, as.jsx)(fs.d, {
            disabled: !pr.canCommand || !tr.affordable,
            ariaLabel: Kr("skyblockGame:lampLightBuyLabel", {
              item: tr.name,
              cost: tr.cost
            }),
            onClick: () => {
              sr.buy(tr.id)
            },
            children: tr.cost
          })
        })]
      })
    }

    function LC(rr) {
      var Lr;
      let {
        tint: tr,
        view: pr,
        controller: sr
      } = rr;
      const {
        t: Kr
      } = (0, qs.z)();
      return (0, as.jsxs)("li", {
        className: Ks()("SkyblockLampLightTint", tr.wearing && "Wearing"),
        style: {
          "--tint-colour": tr.colour
        },
        children: [(null === (Lr = pr.sparkle) || void 0 === Lr ? void 0 : Lr.id) === tr.id && (0, as.jsx)(UK, {}, pr.sparkle.count), (0, as.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, as.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: tr.name
        }), tr.wearing ? (0, as.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: Kr("skyblockGame:lampLightWearing")
        }) : (0, as.jsx)(fs.d, {
          disabled: !pr.canCommand || !tr.owned && !tr.affordable,
          ariaLabel: tr.owned ? Kr("skyblockGame:lampLightWearLabel", {
            tint: tr.name
          }) : Kr("skyblockGame:lampLightBuyLabel", {
            item: tr.name,
            cost: tr.cost
          }),
          onClick: () => {
            tr.owned ? sr.wearTint(tr.id) : sr.buy(tr.id)
          },
          children: tr.owned ? Kr("skyblockGame:lampLightWear") : tr.cost
        })]
      })
    }

    function tC(rr) {
      let {
        controller: Lr
      } = rr;
      const tr = (0, Bs.g)(vp, Lr.getSnapshot()),
        {
          t: pr
        } = (0, qs.z)(),
        sr = tr.shop;
      return (0, as.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, as.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, as.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: tr.balance
          }), (0, as.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": tr.releasing,
            className: Ks()("SkyblockLampLightSwitch", tr.releasing && "On"),
            disabled: tr.releasing ? "ready" !== tr.status : !tr.canCommand,
            onClick: () => {
              Lr.setRelease(!tr.releasing)
            },
            children: [(0, as.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, as.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), pr("skyblockGame:lampLightRelease")]
          }), (0, as.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: pr("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== tr.notice && (0, as.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: tr.notice
        }), null !== sr && (0, as.jsxs)(as.Fragment, {
          children: [(0, as.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, as.jsx)("h3", {
              children: pr("skyblockGame:lampLightCharms")
            }), (0, as.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: sr.oddsFor
            }), (0, as.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((rr => (0, as.jsx)("button", {
                type: "button",
                "aria-pressed": tr.situation === rr,
                className: Ks()("SkyblockLampLightSituation", tr.situation === rr && "Selected"),
                onClick: () => {
                  Lr.setSituation(rr)
                },
                children: pr("open" === rr ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, rr)))
            })]
          }), !sr.heldRod && (0, as.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: pr("skyblockGame:lampLightHoldRod")
          }), (0, as.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: sr.charms.map((rr => (0, as.jsx)(rC, {
              charm: rr,
              view: tr,
              controller: Lr
            }, rr.id)))
          }), (0, as.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, as.jsx)("h3", {
              children: pr("skyblockGame:lampLightTints")
            })
          }), (0, as.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, as.jsxs)("li", {
              className: Ks()("SkyblockLampLightTint", "Islands", sr.wearingIslandColours && "Wearing"),
              children: [(0, as.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, as.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: pr("skyblockGame:lampLightIslandColours")
              }), sr.wearingIslandColours ? (0, as.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: pr("skyblockGame:lampLightWearing")
              }) : (0, as.jsx)(fs.d, {
                disabled: !tr.canCommand,
                ariaLabel: pr("skyblockGame:lampLightWearLabel", {
                  tint: pr("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  Lr.wearTint(null)
                },
                children: pr("skyblockGame:lampLightWear")
              })]
            }), sr.tints.map((rr => (0, as.jsx)(LC, {
              tint: rr,
              view: tr,
              controller: Lr
            }, rr.id)))]
          })]
        })]
      })
    }

    function pC(rr) {
      let {
        controller: Lr
      } = rr;
      const tr = (0, Bs.g)(vp, Lr.getSnapshot()),
        {
          t: pr
        } = (0, qs.z)();
      return tr.releasing ? (0, as.jsx)(bs.g, {
        children: (0, as.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            Lr.setRelease(!1)
          },
          children: [(0, as.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, as.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [pr("skyblockGame:lampLightReleasing"), " \xb7 ", tr.balance]
          }), (0, as.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: pr("skyblockGame:lampLightKeepCatches")
          }), null !== tr.gained && (0, as.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: tr.gained.text
          }, tr.gained.count)]
        })
      }) : null
    }

    function sC(rr) {
      let {
        island: Lr,
        view: tr,
        aim: pr
      } = rr;
      const {
        t: sr
      } = (0, qs.z)(), Kr = Lr.featuredFish;
      return (0, as.jsxs)("li", {
        className: Ks()("SkyblockKeepersChairIsland", `Island-${Lr.id}`, Lr.favoured && "Aimed", !Lr.relit && "Dark"),
        children: [(0, as.jsx)("h3", {
          children: Lr.name
        }), Lr.relit && null !== Kr ? (0, as.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, as.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: sr("skyblockGame:keepersChairTideNotice")
          }), (0, as.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, as.jsx)(Rs.b, {
              itemName: Kr.itemName,
              amount: 0
            })
          }), (0, as.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: Kr.displayName
          })]
        }) : (0, as.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, as.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: sr("skyblockGame:keepersChairDark")
          })
        }), Lr.relit && (Lr.favoured ? (0, as.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: sr("skyblockGame:keepersChairAimed")
        }) : (0, as.jsx)(fs.d, {
          className: "SkyblockKeepersChairAim",
          disabled: !tr.canAim,
          ariaLabel: sr("skyblockGame:keepersChairAimLabel", {
            island: Lr.name
          }),
          onClick: () => {
            pr(Lr.id)
          },
          children: sr("skyblockGame:keepersChairAim")
        }))]
      }, Lr.favoured ? tr.aimedCount : 0)
    }

    function KC(rr) {
      let {
        controller: Lr,
        lampLight: tr
      } = rr;
      const pr = (0, Bs.g)(Rp, Lr.getSnapshot()),
        sr = (0, Bs.g)(vp, tr.getSnapshot()),
        [Kr, Cr] = (0, cr.useState)("lamp"),
        {
          t: br
        } = (0, qs.z)(),
        kr = Hs();
      if (!pr.enabled) return null;
      const Sr = "light" === Kr && sr.enabled;
      return (0, as.jsx)(ls.d, {
        show: pr.open,
        close: Lr.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, as.jsxs)("section", {
          className: Ks()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", Sr && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: kr,
          onKeyDown: us,
          children: [(0, as.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, as.jsxs)("div", {
              children: [(0, as.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: br("skyblockGame:keepersChairTitle")
              }), (0, as.jsx)("p", {
                children: br(Sr ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, as.jsx)(fs.i, {
              padIgnore: !0,
              ariaLabel: br("skyblockGame:keepersChairClose"),
              onClick: Lr.dismiss
            })]
          }), sr.enabled && (0, as.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((rr => (0, as.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === rr === Sr,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === rr === Sr ? "true" : void 0,
              className: Ks()("SkyblockKeepersChairTab", "light" === rr === Sr && "Selected"),
              onClick: () => {
                Cr(rr)
              },
              children: [br("lamp" === rr ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === rr && (0, as.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: sr.balance
              })]
            }, rr)))
          }), Sr ? (0, as.jsx)(tC, {
            controller: tr
          }) : (0, as.jsx)(CC, {
            view: pr,
            controller: Lr
          })]
        })
      })
    }

    function CC(rr) {
      let {
        view: Lr,
        controller: tr
      } = rr;
      const {
        t: pr
      } = (0, qs.z)();
      return (0, as.jsxs)(as.Fragment, {
        children: [(0, as.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: Lr.islands.map((rr => (0, as.jsx)(sC, {
            island: rr,
            view: Lr,
            aim: tr.aim
          }, rr.id)))
        }), null !== Lr.almanac && (0, as.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, as.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: pr("skyblockGame:passageTitle")
          }), (0, as.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, as.jsx)(GK, {
              phase: Lr.almanac.phase
            }), Lr.almanac.phaseName]
          }), (0, as.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, as.jsx)(GK, {
              phase: Lr.almanac.nextPhase
            }), Lr.almanac.next]
          })]
        }), (0, as.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, as.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: pr("skyblockGame:keepersChairFavour")
          }), Lr.aimed && (0, as.jsx)(fs.I, {
            className: "SkyblockKeepersChairRest",
            disabled: !Lr.canAim,
            onClick: () => {
              tr.aim(null)
            },
            children: pr("skyblockGame:keepersChairRest")
          })]
        }), null !== Lr.status && (0, as.jsx)("p", {
          className: Ks()("SkyblockKeepersChairStatus", "refused" === Lr.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: Lr.status.text
        })]
      })
    }

    function bC(rr) {
      let {
        controller: Lr
      } = rr;
      const {
        t: tr
      } = (0, qs.z)(), pr = (0, Bs.g)(yp, Lr.getSnapshot());
      if (!pr.enabled) return null;
      const sr = pr.freshCount > 0 ? tr("skyblockGame:reachLogOpenNews", {
        count: pr.freshCount
      }) : tr("skyblockGame:reachLogOpen");
      return (0, as.jsx)(bs.g, {
        placement: "statBars",
        children: (0, as.jsxs)("button", {
          type: "button",
          className: Ks()("SkyblockReachLogButton", pr.freshCount > 0 && "HasNews", pr.pending && "Pending"),
          "aria-label": sr,
          title: sr,
          onClick: Lr.ask,
          children: [pr.news && (0, as.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${pr.newsToken}`), (0, as.jsx)("span", {
            className: Ks()("SkyblockReachLogIcon", pr.news && "Jump"),
            "aria-hidden": "true",
            children: (0, as.jsx)(Rs.b, {
              itemName: Bp,
              amount: 0
            })
          }, `icon:${pr.newsToken}`), pr.freshCount > 0 && (0, as.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: pr.freshCount
          })]
        })
      })
    }

    function kC(rr) {
      let {
        gift: Lr
      } = rr;
      return (0, as.jsx)("li", {
        className: Ks()("SkyblockRegularsGift", Lr.given && "Given"),
        children: Lr.text
      })
    }

    function SC(rr) {
      let {
        regular: Lr
      } = rr;
      const {
        t: tr
      } = (0, qs.z)();
      return (0, as.jsxs)("li", {
        className: Ks()("SkyblockRegularsCard", Lr.tagged ? "Tagged" : "Untagged", Lr.resting && "Resting"),
        children: [(0, as.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, as.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: Lr.fishName,
            children: (0, as.jsx)(Rs.b, {
              itemName: Lr.itemName,
              amount: 0
            })
          }), (0, as.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, as.jsx)("h3", {
              children: Lr.name
            }), (0, as.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: Lr.fishName
            })]
          })]
        }), (0, as.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: Lr.line
        }), (0, as.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, as.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: Lr.size
          }), Lr.tagged && (0, as.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: Lr.resting ? tr("skyblockGame:regularsResting") : Lr.meetings
          })]
        }), (0, as.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: Lr.chance
        }), (0, as.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: Lr.gifts.map((rr => (0, as.jsx)(kC, {
            gift: rr
          }, rr.text)))
        }), Lr.history.length > 0 && (0, as.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: Lr.history.map(((rr, Lr) => (0, as.jsx)("li", {
            children: rr
          }, Lr)))
        })]
      })
    }

    function RC(rr) {
      let {
        controller: Lr,
        island: tr
      } = rr;
      const {
        t: pr
      } = (0, qs.z)(), sr = (0, Bs.g)(Pp, Lr.getSnapshot()), Kr = sr.islands.find((rr => rr.id === tr));
      if (!sr.enabled || void 0 === Kr) return null;
      const Cr = pr("skyblockGame:regularsOpen");
      return (0, as.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": Cr,
        title: Cr,
        onClick: () => {
          Lr.openIsland(tr)
        },
        children: [(0, as.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: pr("skyblockGame:regularsTitle")
        }), Kr.regulars.map((rr => (0, as.jsx)("span", {
          className: Ks()("SkyblockRegularsStripIcon", rr.tagged && "Tagged"),
          title: rr.name,
          children: (0, as.jsx)(Rs.b, {
            itemName: rr.itemName,
            amount: 0
          })
        }, rr.id)))]
      })
    }

    function NC(rr) {
      var Lr;
      let {
        controller: tr
      } = rr;
      const pr = (0, Bs.g)(Pp, tr.getSnapshot()),
        {
          t: sr
        } = (0, qs.z)(),
        Kr = Hs();
      if (!pr.enabled) return null;
      const Cr = null !== (Lr = pr.islands.find((rr => rr.id === pr.selected))) && void 0 !== Lr ? Lr : null;
      return (0, as.jsx)(ls.d, {
        show: pr.open,
        close: tr.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, as.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: Kr,
          onKeyDown: us,
          children: [(0, as.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, as.jsxs)("div", {
              children: [(0, as.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: sr("skyblockGame:regularsTitle")
              }), (0, as.jsx)("p", {
                children: sr("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, as.jsx)(fs.i, {
              padIgnore: !0,
              onClick: tr.dismiss
            })]
          }), (0, as.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: pr.islands.map((rr => {
              const Lr = rr.id === pr.selected;
              return (0, as.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": Lr,
                "data-pad-tab": !0,
                "data-pad-selected": Lr ? "true" : void 0,
                className: Ks()("SkyblockReachLogTab", `Island-${rr.id}`, Lr && "Selected", rr.charm.given && "GoldPage"),
                onClick: () => {
                  tr.selectIsland(rr.id)
                },
                children: (0, as.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: rr.name
                })
              }, rr.id)
            }))
          }), (0, as.jsxs)("div", {
            className: Ks()("SkyblockRegularsPage", null !== Cr && `Island-${Cr.id}`),
            role: "tabpanel",
            children: [(0, as.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: sr("skyblockGame:regularsHow")
            }), null !== Cr && (0, as.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: Cr.regulars.map((rr => (0, as.jsx)(SC, {
                regular: rr
              }, rr.id)))
            })]
          }), null !== Cr && (0, as.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, as.jsx)("span", {
              className: Ks()("SkyblockRegularsCharm", Cr.charm.given && "Given"),
              children: Cr.charm.text
            })
          })]
        })
      })
    }
    const yC = [{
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
      qC = Array.from({
        length: 6
      }, ((rr, Lr) => ({
        "--x": `${(88*(.618034*Lr%1)).toFixed(1)}%`,
        "--y": `${(10+37*Lr%70).toFixed(1)}%`,
        "--size": 7 + Lr % 3 * 3 + "rem",
        "--drift-x": 3 * (Lr % 3 - 1) + "rem",
        "--drift-y": 2 * (Lr % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + Lr % 4 * 3 + "s",
        "--delay": 2.5 * -Lr + "s"
      }))),
      BC = Array.from({
        length: 14
      }, ((rr, Lr) => ({
        "--left": `${(3+94*((.618034*Lr+.3)%1)).toFixed(1)}%`,
        "--size": 4 + Lr % 4 * 2 + "px",
        "--sway": Lr % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*Lr%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*Lr%12).toFixed(2)}s`
      }))),
      aC = (0, cr.memo)((function(rr) {
        let {
          island: Lr
        } = rr;
        return (0, as.jsxs)("div", {
          className: Ks()("SkyblockReachLogDepths", null !== Lr && `Island-${Lr}`),
          "aria-hidden": "true",
          children: [yC.map(((rr, Lr) => (0, as.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: rr
          }, `shaft${Lr}`))), qC.map(((rr, Lr) => (0, as.jsx)("span", {
            className: Ks()("SkyblockReachLogMote", Lr % 2 === 1 && "Violet"),
            style: rr
          }, `mote${Lr}`))), BC.map(((rr, Lr) => (0, as.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: rr
          }, `bubble${Lr}`)))]
        })
      })),
      eC = 100;

    function ZC(rr) {
      let {
        view: Lr
      } = rr;
      const {
        t: tr
      } = (0, qs.z)();
      if (null === Lr || 0 === Lr.total) return null;
      const pr = eC * Lr.aspect,
        sr = tr("skyblockGame:hiddenWatersCount", {
          found: Lr.found,
          total: Lr.total
        });
      return (0, as.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${tr("skyblockGame:hiddenWatersTitle")}: ${sr}`,
        children: [(0, as.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${pr}`,
          "aria-hidden": "true",
          children: [Lr.islands.map(((rr, Lr) => (0, as.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (rr.left + rr.width / 2) * eC,
            cy: (rr.top + rr.height / 2) * pr,
            rx: rr.width / 2 * eC,
            ry: rr.height / 2 * pr
          }, Lr))), Lr.pins.map(((rr, Lr) => (0, as.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: rr.left * eC,
            cy: rr.top * pr,
            r: 13
          }, Lr)))]
        }), (0, as.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, as.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: tr("skyblockGame:hiddenWatersTitle")
          }), (0, as.jsx)("span", {
            className: Lr.found === Lr.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: sr
          })]
        })]
      })
    }

    function vC(rr) {
      let {
        view: Lr,
        island: tr
      } = rr;
      const {
        t: pr
      } = (0, qs.z)(), sr = null === Lr || void 0 === Lr ? void 0 : Lr.glimpses.get(tr);
      return void 0 === sr || 0 === sr.length ? null : (0, as.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, as.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: pr("skyblockGame:hiddenWatersGlimpsed")
        }), (0, as.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: sr.map((rr => (0, as.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, as.jsx)(Rs.b, {
              itemName: rr,
              amount: 0
            })
          }, rr)))
        })]
      })
    }
    const wC = ["Bronze", "Silver", "Gold"],
      xC = [{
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
      jC = xC.slice(0, 2);

    function gC(rr) {
      return rr ? xC : jC
    }

    function cC(rr) {
      let {
        fish: Lr,
        letGoShown: tr
      } = rr;
      const {
        t: pr
      } = (0, qs.z)();
      return (0, as.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [wC.map(((rr, tr) => {
          const sr = tr < Lr.marks;
          return (0, as.jsx)("span", {
            className: Ks()("SkyblockReachLogPip", rr, sr && "Earned", sr && Lr.fresh && tr === Lr.marks - 1 && "Newest"),
            title: pr(qp[tr])
          }, rr)
        })), (0, as.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), gC(tr).map(((rr, tr) => (0, as.jsx)("span", {
          className: Ks()("SkyblockReachLogRibbon", rr.className, !0 === Lr.ribbons[tr] && "Earned"),
          title: pr(rr.titleKey)
        }, rr.className)))]
      })
    }

    function lC(rr) {
      let {
        letGoShown: Lr,
        haloShown: tr
      } = rr;
      const {
        t: pr
      } = (0, qs.z)();
      return (0, as.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, as.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: pr("skyblockGame:reachLogMarks"),
          children: [(0, as.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), pr("skyblockGame:reachLogLegendMarks")]
        }), gC(Lr).map((rr => (0, as.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: pr(rr.titleKey),
          children: [(0, as.jsx)("span", {
            className: Ks()("SkyblockReachLogRibbon", rr.className, "Earned")
          }), pr(rr.legendKey)]
        }, rr.className))), (0, as.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: pr("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, as.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), pr("skyblockGame:reachLogLegendGlimmer")]
        }), tr && (0, as.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: pr("skyblockGame:reachLogHaloTitle"),
          children: [(0, as.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), pr("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function fC(rr) {
      let {
        returner: Lr
      } = rr;
      return (0, as.jsxs)("div", {
        className: Ks()("SkyblockReachLogReturner", Lr.back && "Back"),
        children: [(0, as.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, as.jsx)(Rs.b, {
            itemName: Lr.itemName,
            amount: 0
          })
        }), (0, as.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: Lr.line
        })]
      })
    }

    function uC(rr) {
      let {
        fish: Lr,
        letGoShown: tr
      } = rr;
      const {
        t: pr
      } = (0, qs.z)();
      return (0, as.jsxs)("li", {
        className: Ks()("SkyblockReachLogCard", Lr.caught ? "Caught" : "Unknown", Lr.marks >= 3 && "GoldCard", Lr.fresh && "Fresh", Lr.visitor && "Visitor"),
        children: [Lr.visitor && (0, as.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: pr("skyblockGame:reachLogVisitor")
        }), Lr.fresh && Array.from({
          length: 4
        }, ((rr, Lr) => (0, as.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, Lr))), (0, as.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [Lr.halo && (0, as.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: pr("skyblockGame:reachLogHaloTitle")
          }), (0, as.jsx)(Rs.b, {
            itemName: Lr.itemName,
            amount: 0
          }), Lr.glimmer && (0, as.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: pr("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, as.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: Lr.name
        }), (0, as.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: Lr.chance
        }), (0, as.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: Lr.best
        }), (0, as.jsx)(cC, {
          fish: Lr,
          letGoShown: tr
        })]
      })
    }

    function HC(rr) {
      let {
        page: Lr,
        letGoShown: tr,
        hiddenWaters: pr
      } = rr;
      const {
        t: sr
      } = (0, qs.z)();
      return Lr.awake ? (0, as.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: Lr.fish.map((rr => (0, as.jsx)(uC, {
          fish: rr,
          letGoShown: tr
        }, rr.itemName)))
      }) : (0, as.jsxs)(as.Fragment, {
        children: [(0, as.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: sr("skyblockGame:reachLogAsleep")
        }), (0, as.jsx)(vC, {
          view: pr,
          island: Lr.id
        })]
      })
    }

    function EC(rr) {
      var Lr, tr;
      let {
        controller: pr,
        regulars: sr,
        hiddenWaters: Kr
      } = rr;
      const Cr = (0, Bs.g)(yp, pr.getSnapshot()),
        br = function(rr) {
          return (0, Bs.g)(Ip, rr.getSnapshot())
        }(Kr),
        kr = (0, Bs.g)(Pp, sr.getSnapshot()),
        {
          t: Sr
        } = (0, qs.z)(),
        Rr = Hs();
      if (!Cr.enabled) return null;
      const Nr = null !== (Lr = Cr.pages.find((rr => rr.id === Cr.selected))) && void 0 !== Lr ? Lr : null;
      return (0, as.jsx)(ls.d, {
        show: Cr.open,
        close: pr.dismiss,
        togglePointerLock: !1,
        className: Ks()("SkyblockSkillsOverlay", kr.open && "SkyblockReachLogUnderLedger"),
        children: (0, as.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: Rr,
          onKeyDown: us,
          children: [(0, as.jsx)(aC, {
            island: null !== (tr = null === Nr || void 0 === Nr ? void 0 : Nr.id) && void 0 !== tr ? tr : null
          }), (0, as.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, as.jsxs)("div", {
              children: [(0, as.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: Sr("skyblockGame:reachLogTitle")
              }), (0, as.jsx)("p", {
                children: Sr("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, as.jsx)(ZC, {
              view: br
            }), (0, as.jsx)(fs.i, {
              padIgnore: !0,
              onClick: pr.dismiss
            })]
          }), (0, as.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: Cr.pages.map((rr => {
              const Lr = rr.id === Cr.selected,
                tr = rr.fish.some((rr => rr.fresh));
              return (0, as.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": Lr,
                "data-pad-tab": !0,
                "data-pad-selected": Lr ? "true" : void 0,
                className: Ks()("SkyblockReachLogTab", `Island-${rr.id}`, Lr && "Selected", !rr.awake && "Asleep", rr.gold && "GoldPage", tr && "HasNews"),
                onClick: () => {
                  pr.selectPage(rr.id)
                },
                children: [(0, as.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: rr.name
                }), rr.awake && (0, as.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: Sr("skyblockGame:reachLogCaughtCount", {
                    caught: rr.caught,
                    total: rr.total
                  })
                })]
              }, rr.id)
            }))
          }), (0, as.jsxs)("div", {
            className: Ks()("SkyblockReachLogPage", null !== Nr && `Island-${Nr.id}`),
            role: "tabpanel",
            children: [null !== Nr && (0, as.jsx)(HC, {
              page: Nr,
              letGoShown: Cr.letGoShown,
              hiddenWaters: br
            }), !0 === (null === Nr || void 0 === Nr ? void 0 : Nr.awake) && null !== Nr.returner && (0, as.jsx)(fC, {
              returner: Nr.returner
            }), !0 === (null === Nr || void 0 === Nr ? void 0 : Nr.awake) && (0, as.jsx)(RC, {
              controller: sr,
              island: Nr.id
            })]
          }), (0, as.jsx)("footer", {
            className: Ks()("SkyblockReachLogFooter", null !== Nr && `Island-${Nr.id}`, !0 === (null === Nr || void 0 === Nr ? void 0 : Nr.gold) && "GoldPage"),
            children: !0 === (null === Nr || void 0 === Nr ? void 0 : Nr.gold) ? (0, as.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: Sr("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, as.jsxs)(as.Fragment, {
              children: [(0, as.jsx)(lC, {
                letGoShown: Cr.letGoShown,
                haloShown: !0 === (null === Nr || void 0 === Nr ? void 0 : Nr.fish.some((rr => rr.halo)))
              }), (0, as.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: Sr("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var YC = tr(6105);

    function FC(rr) {
      let {
        conversation: Lr,
        completedLabel: tr
      } = rr;
      return (0, as.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, as.jsxs)("header", {
          children: [(0, as.jsx)("h3", {
            children: Lr.questName
          }), Lr.completed && (0, as.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: tr
          })]
        }), Lr.lines.map((rr => (0, as.jsx)(YC.d, {
          display: rr.display
        }, rr.key)))]
      })
    }

    function iC(rr) {
      let {
        controller: Lr
      } = rr;
      const {
        t: tr
      } = (0, qs.z)(), pr = (0, Bs.g)(Mp, Lr.getSnapshot()), sr = Hs();
      if (!pr.enabled) return null;
      const Kr = !pr.loading && 0 === pr.conversations.length;
      return (0, as.jsx)(ls.d, {
        show: pr.open,
        close: Lr.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, as.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: sr,
          onKeyDown: us,
          children: [(0, as.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, as.jsxs)("div", {
              children: [(0, as.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: tr("skyblockDialogue:title")
              }), (0, as.jsx)("p", {
                children: tr("skyblockDialogue:intro")
              })]
            }), (0, as.jsx)(fs.i, {
              padIgnore: !0,
              onClick: Lr.dismiss
            })]
          }), (0, as.jsxs)("div", {
            className: Ks()("SkyblockDialogueBody", {
              SingleColumn: null !== pr.questFocus || 0 === pr.characters.length
            }),
            children: [null === pr.questFocus && pr.characters.length > 0 && (0, as.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: pr.characters.map((rr => (0, as.jsx)(fs.d, {
                className: Ks()("SkyblockDialogueCharacter", {
                  Selected: rr.selected
                }),
                onClick: () => {
                  Lr.selectCharacter(rr.id)
                },
                children: (0, as.jsx)(Ns.c, {
                  text: rr.styling
                })
              }, rr.id)))
            }), (0, as.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== pr.questFocus && (0, as.jsx)(fs.d, {
                className: "SkyblockDialogueBack",
                onClick: Lr.showCharacters,
                children: tr("skyblockDialogue:allCharacters")
              }), pr.loading && (0, as.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: tr("skyblockDialogue:loading")
              }), Kr && (0, as.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: tr(null === pr.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), pr.conversations.map((rr => (0, as.jsx)(FC, {
                conversation: rr,
                completedLabel: pr.completedLabel
              }, rr.questId)))]
            })]
          })]
        })
      })
    }

    function nC(rr) {
      let {
        controller: Lr
      } = rr;
      const tr = (0, Bs.g)(Vp, Lr.getSnapshot()),
        {
          t: pr
        } = (0, qs.z)(),
        sr = Hs();
      return tr.enabled ? (0, as.jsx)(ls.d, {
        show: tr.open,
        close: Lr.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, as.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: sr,
          onKeyDown: us,
          children: [(0, as.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, as.jsxs)("div", {
              children: [(0, as.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: pr("skyblockGame:autographBook")
              }), (0, as.jsx)("p", {
                children: pr("skyblockGame:autographBookIntro")
              })]
            }), (0, as.jsx)(fs.i, {
              padIgnore: !0,
              onClick: Lr.dismiss
            })]
          }), (0, as.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, as.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, as.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, as.jsx)("strong", {
                  children: tr.total
                }), (0, as.jsx)("span", {
                  children: pr("skyblockGame:autographTotal")
                })]
              }), (0, as.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, as.jsx)("strong", {
                  children: tr.rankTotal
                }), (0, as.jsx)("span", {
                  children: pr("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === tr.entries.length ? (0, as.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: pr("skyblockGame:autographBookEmpty")
            }) : (0, as.jsx)("ul", {
              className: "SkyblockAutographList",
              children: tr.entries.map((rr => (0, as.jsxs)("li", {
                className: Ks()("SkyblockAutograph", {
                  Ranked: null !== rr.rank
                }),
                style: null === rr.rank ? void 0 : {
                  color: rr.rank.colour
                },
                children: [null !== rr.rank && (0, as.jsx)(ms.d, {
                  className: "SkyblockAutographRankIcon",
                  name: rr.rank.icon,
                  kit: (0, ms.f)(rr.rank.icon)
                }), (0, as.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, as.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: rr.name
                  }), (0, as.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== rr.rank && (0, as.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: rr.rank.label
                    }), (0, as.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: rr.signedOn
                    })]
                  })]
                })]
              }, rr.key)))
            })]
          })]
        })
      }) : null
    }
    const DC = (0, cr.memo)((function(rr) {
      let {
        controller: Lr
      } = rr;
      return (0, as.jsxs)("div", {
        className: "SkyblockQuestWaypoint",
        ref: Lr.display.mountWaypoint,
        children: [(0, as.jsx)("div", {
          className: "SkyblockQuestWaypointMarker"
        }), (0, as.jsx)("div", {
          className: "SkyblockQuestWaypointTextClip",
          children: (0, as.jsxs)("div", {
            className: "SkyblockQuestWaypointText",
            children: [(0, as.jsx)("span", {
              className: "SkyblockQuestWaypointLabel"
            }), (0, as.jsx)("span", {
              className: "SkyblockQuestWaypointDistance"
            }), (0, as.jsx)("span", {
              className: "SkyblockQuestWaypointHint",
              hidden: !0
            })]
          })
        })]
      })
    }));
    var TC = tr(6049);
    const JC = {
      started: "!",
      quest: "\u2605",
      step: "\u2713",
      skillLevel: "\u25b2",
      landmark: "\u25c6",
      npcNote: "\u2709\ufe0e"
    };

    function WC(rr) {
      return "next" === rr.phase ? "\u2192" : JC[rr.kind]
    }
    const PC = (0, cr.memo)((function(rr) {
      let {
        controller: Lr,
        display: tr
      } = rr;
      const pr = (0, Bs.g)(hL, Lr.getNotificationSnapshot());
      (0, TC.b)(null !== pr, {
        interrupts: !0
      });
      const [sr, Kr] = (0, cr.useState)(!1);
      return (0, Bs.d)("qteStateUpdated", (rr => {
        Kr(rr.isActive)
      })), (0, as.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (sr ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [pr && (0, as.jsxs)("div", {
          className: `SkyblockQuestNotification ${pr.kind} ${pr.phase}`,
          style: {
            "--quest-notification-duration": `${pr.durationMs}ms`,
            ...pr.accent && {
              "--quest-notification-accent": pr.accent
            }
          },
          children: [(0, as.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (pr.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, as.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: WC(pr)
            }), pr.iconItem && (0, as.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, as.jsx)(Rs.b, {
                itemName: pr.iconItem,
                amount: 0
              })
            })]
          }), (0, as.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, as.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: pr.title
            }), (0, as.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, as.jsx)(Os.d, {
                text: pr.name
              })
            }), pr.description && (0, as.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, as.jsx)(Os.d, {
                text: pr.description
              })
            }), pr.reward && (0, as.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, as.jsx)(Os.d, {
                text: pr.reward
              })
            })]
          })]
        }, pr.token), (null === pr || void 0 === pr ? void 0 : pr.waypointNameKey) && (0, as.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": pr.waypointNameKey,
          "data-notification-token": pr.token,
          ref: tr.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${pr.token}`)]
      })
    }));

    function oC(rr) {
      const Lr = parseInt(rr.replace("#", ""), 16);
      return `${Lr>>16&255}, ${Lr>>8&255}, ${255&Lr}`
    }
    const OC = (0, cr.memo)((function(rr) {
      let {
        controller: Lr
      } = rr;
      const {
        t: tr
      } = (0, qs.z)(), pr = (0, Bs.g)(xt, Lr.getSnapshot());
      if (!pr) return null;
      const sr = "arrival" === pr.phase;
      return (0, as.jsxs)("div", {
        className: Ks()("SkyblockPortalTransit", {
          Departure: !sr,
          Arrival: sr
        }),
        style: {
          "--portal-rgb": oC(pr.colour),
          "--portal-duration": `${pr.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, as.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, as.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            Lr.finishArrival(pr.token)
          }
        }), (0, as.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, as.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !sr && (0, as.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: tr("skyblockGame:portalTransitHeading")
          }), (0, as.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: tr(pr.zoneNameKey)
          })]
        })]
      }, pr.token)
    }));

    function AC() {
      const rr = document.querySelector(".SkyblockHudCoins"),
        Lr = null === rr || void 0 === rr ? void 0 : rr.getBoundingClientRect();
      return Lr && Lr.width > 0 ? {
        x: Lr.left + Math.min(Lr.width, 24) / 2,
        y: Lr.top + Lr.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function dC(rr) {
      return {
        x: rr.left + rr.width / 2,
        y: rr.top + rr.height / 2
      }
    }

    function IC() {
      var rr;
      const Lr = null === (rr = document.querySelector(".HotBar")) || void 0 === rr ? void 0 : rr.getBoundingClientRect();
      return Lr && Lr.width > 0 ? dC(Lr) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function XC(rr) {
      let {
        items: Lr,
        origins: tr,
        target: pr
      } = rr;
      return (0, as.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: Lr.map(((rr, Lr) => {
          const sr = tr[Lr];
          return (0, as.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${sr.x}px`,
              top: `${sr.y}px`,
              "--item-dx": pr.x - sr.x + "px",
              "--item-dy": pr.y - sr.y + "px",
              "--item-delay": 2e3 + 160 * Lr + "ms",
              "--item-flight": "700ms"
            },
            children: (0, as.jsx)(Rs.b, {
              itemName: rr.dailyRewardItemName,
              amount: 0
            })
          }, rr.dailyRewardItemName)
        }))
      })
    }

    function MC(rr, Lr) {
      const tr = -Math.PI / 2 + 1.25 * (rr / (Lr - 1) * 2 - 1),
        pr = 70 + rr % 3 * 22;
      return {
        x: Math.cos(tr) * pr,
        y: Math.sin(tr) * pr * .7
      }
    }

    function hC(rr) {
      let {
        origin: Lr,
        target: tr,
        count: pr
      } = rr;
      const sr = [];
      for (let Kr = 0; Kr < pr; Kr++) {
        const rr = MC(Kr, pr);
        sr.push((0, as.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${Lr.x}px`,
            top: `${Lr.y}px`,
            "--coin-bx": `${rr.x}px`,
            "--coin-by": `${rr.y}px`,
            "--coin-dx": tr.x - Lr.x + "px",
            "--coin-dy": tr.y - Lr.y + "px",
            "--coin-delay": `${ut(Kr,pr)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, as.jsx)(Rs.b, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, Kr))
      }
      return (0, as.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: sr
      })
    }

    function mC(rr) {
      let {
        day: Lr
      } = rr;
      const tr = lr[Lr - 1];
      return (0, as.jsxs)(as.Fragment, {
        children: [(0, as.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, as.jsx)(Rs.b, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, ys.f)(tr.dailyRewardCoins)]
        }), tr.dailyRewardItems.map((rr => (0, as.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, as.jsx)(Rs.b, {
            itemName: rr.dailyRewardItemName,
            amount: 0
          }), "\xd7", rr.dailyRewardItemAmount]
        }, rr.dailyRewardItemName)))]
      })
    }

    function GC(rr) {
      let {
        day: Lr
      } = rr;
      const tr = ur(Lr);
      return (0, as.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: lr.map(((rr, pr) => {
          const sr = pr + 1;
          return (0, as.jsxs)("li", {
            className: Ks()("SkyblockDailyRewardTile", {
              Claimed: sr < Lr && sr !== tr,
              Today: sr === Lr,
              Tomorrow: sr === tr,
              Jackpot: sr === fr
            }),
            children: [(0, as.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: sr
            }), (0, as.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, as.jsx)(Rs.b, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, ys.f)(rr.dailyRewardCoins)]
            }), rr.dailyRewardItems.map((rr => (0, as.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, as.jsx)(Rs.b, {
                itemName: rr.dailyRewardItemName,
                amount: 0
              }), "\xd7", rr.dailyRewardItemAmount]
            }, rr.dailyRewardItemName)))]
          }, sr)
        }))
      })
    }

    function QC(rr) {
      let {
        view: Lr
      } = rr;
      const {
        t: tr
      } = (0, qs.z)(), pr = (0, cr.useRef)(null), sr = (0, cr.useRef)(null), [Kr, Cr] = (0, cr.useState)(null);
      (0, cr.useLayoutEffect)((() => {
        var rr;
        const Lr = null === (rr = pr.current) || void 0 === rr ? void 0 : rr.getBoundingClientRect();
        if (Lr) {
          var tr, Kr;
          const rr = Array.from(null !== (tr = null === (Kr = sr.current) || void 0 === Kr ? void 0 : Kr.children) && void 0 !== tr ? tr : [], (rr => dC(rr.getBoundingClientRect())));
          Cr({
            origin: dC(Lr),
            target: AC(),
            itemOrigins: rr,
            itemTarget: IC()
          })
        }
      }), []);
      const br = ur(Lr.day),
        kr = function(rr, Lr) {
          const [tr, pr] = (0, cr.useState)((() => (0, iL.e)() ? rr : 0));
          return (0, cr.useEffect)((() => {
            if ((0, iL.e)()) return;
            const tr = performance.now();
            let sr = 0;
            const Kr = Cr => {
              const br = Math.min(Math.max((Cr - tr) / Lr, 0), 1);
              pr(Math.round(rr * (1 - (1 - br) ** 3))), br < 1 && (sr = requestAnimationFrame(Kr))
            };
            return sr = requestAnimationFrame(Kr), () => {
              cancelAnimationFrame(sr)
            }
          }), [rr, Lr]), tr
        }(Lr.coins, 450);
      return (0, as.jsxs)("div", {
        className: Ks()("SkyblockDailyReward", {
          Jackpot: Lr.day === fr
        }),
        style: {
          "--daily-duration": `${Lr.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, as.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, as.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, as.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, as.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: tr("skyblockGame:dailyRewardTitle")
            }), (0, as.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: tr("skyblockGame:dailyRewardDay", {
                day: String(Lr.day)
              })
            })]
          }), (0, as.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: pr,
            children: [(0, as.jsx)(Rs.b, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, as.jsxs)("span", {
              children: ["+", (0, ys.f)(kr)]
            })]
          }), Lr.items.length > 0 && (0, as.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: sr,
            children: Lr.items.map((rr => (0, as.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, as.jsx)(Rs.b, {
                itemName: rr.dailyRewardItemName,
                amount: 0
              }), "\xd7", rr.dailyRewardItemAmount]
            }, rr.dailyRewardItemName)))
          }), (0, as.jsx)(GC, {
            day: Lr.day
          }), (0, as.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [tr("skyblockGame:dailyRewardComeBack"), (0, as.jsx)(mC, {
              day: br
            })]
          })]
        }), null !== Kr && (0, as.jsx)(hC, {
          origin: Kr.origin,
          target: Kr.target,
          count: Lr.flyingCoins
        }), null !== Kr && Kr.itemOrigins.length === Lr.items.length && (0, as.jsx)(XC, {
          items: Lr.items,
          origins: Kr.itemOrigins,
          target: Kr.itemTarget
        })]
      })
    }
    const VC = (0, cr.memo)((function(rr) {
        let {
          controller: Lr
        } = rr;
        const tr = (0, Bs.g)(ct, Lr.getSnapshot());
        return (0, TC.b)(null !== tr, {
          interrupts: !0
        }), tr ? (0, as.jsx)(QC, {
          view: tr
        }, tr.token) : null
      })),
      zC = "Gold Coin";

    function UC(rr) {
      return 650 + 220 * rr
    }

    function rb(rr) {
      return {
        "--letter-delay": `${UC(rr)}ms`,
        "--letter-land": `${UC(rr)+300}ms`
      }
    }

    function Lb(rr) {
      let {
        letterCount: Lr
      } = rr;
      return (0, as.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, as.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, as.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, as.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: Lr
        }, ((rr, Lr) => (0, as.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: rb(Lr),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, Lr)))]
      })
    }

    function tb(rr) {
      var Lr, tr, pr;
      let {
        letter: sr,
        index: Kr
      } = rr;
      const {
        t: Cr
      } = (0, qs.z)(), br = null !== (Lr = null === (tr = sr.items[0]) || void 0 === tr ? void 0 : tr.itemName) && void 0 !== Lr ? Lr : zC;
      return (0, as.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: rb(Kr),
        children: [(0, as.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, as.jsx)(Rs.b, {
            itemName: br,
            amount: 0
          })
        }), (0, as.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: Cr(sr.reasonKey, null !== (pr = sr.reasonParams) && void 0 !== pr ? pr : void 0)
        }), (0, as.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [sr.coins > 0 && (0, as.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, as.jsx)(Rs.b, {
              itemName: zC,
              amount: 0
            }), "+", (0, ys.f)(sr.coins)]
          }), sr.items.map(((rr, Lr) => (0, as.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, as.jsx)(Rs.b, {
              itemName: rr.itemName,
              amount: 0
            }), rr.label, " \xd7", rr.amount]
          }, Lr)))]
        })]
      })
    }

    function pb(rr) {
      let {
        view: Lr
      } = rr;
      const {
        t: tr
      } = (0, qs.z)();
      return (0, as.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${Lr.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${UC(Lr.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, as.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, as.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, as.jsx)(Lb, {
              letterCount: Lr.letters.length
            }), (0, as.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: tr("skyblockGame:mailboxTitle")
            })]
          }), (0, as.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: Lr.letters.map(((rr, Lr) => (0, as.jsx)(tb, {
              letter: rr,
              index: Lr
            }, Lr)))
          }), Lr.more > 0 && (0, as.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: tr("skyblockGame:mailboxMore", {
              count: String(Lr.more)
            })
          })]
        })
      })
    }
    const sb = (0, cr.memo)((function(rr) {
      let {
        controller: Lr
      } = rr;
      const tr = (0, Bs.g)(Et, Lr.getSnapshot());
      return tr ? (0, as.jsx)(pb, {
        view: tr
      }, tr.token) : null
    }));

    function Kb(rr) {
      let {
        controller: Lr
      } = rr;
      const {
        t: tr
      } = (0, qs.z)(), pr = (0, Bs.g)(xp, Lr.getSnapshot());
      if (null === pr) return null;
      const sr = pr.fullSet ? "empty" === pr.fuelState ? {
        text: tr("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: tr("skyblockGame:magmawardHudFullSet", {
          worn: String(pr.wornCount)
        }),
        tone: "partial"
      };
      return (0, as.jsx)(bs.g, {
        placement: "statBars",
        children: (0, as.jsxs)("div", {
          className: Ks()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${pr.fuelState}`, {
            "SkyblockMagmawardHud-partial": !pr.fullSet,
            "SkyblockMagmawardHud-armed": pr.fullSet && "empty" !== pr.fuelState
          }),
          children: [null !== pr.flare && (0, as.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${pr.flare}`
          }, `flare:${pr.flareToken}`), (0, as.jsx)("div", {
            className: Ks()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: pr.setLit
            }),
            children: pr.pieces.map(((rr, Lr) => (0, as.jsx)("div", {
              className: Ks()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: rr.worn,
                SkyblockMagmawardPieceJustWorn: rr.justWorn
              }),
              children: (0, as.jsx)(Rs.b, {
                itemName: rr.itemName,
                amount: 0
              })
            }, `${Lr}:${rr.wornToken}`)))
          }, `pieces:${pr.setLitToken}`), (0, as.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, as.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, as.jsxs)("div", {
              className: Ks()("SkyblockMagmawardFuelCounter", pr.pulse && `SkyblockMagmawardFuelCounter-${pr.pulse}`),
              children: [(0, as.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, as.jsx)(Rs.b, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, as.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: pr.fuel
              })]
            }, `counter:${pr.pulseToken}`), "burn" === pr.pulse && (0, as.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${pr.pulseToken}`)]
          }), sr && (0, as.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${sr.tone} SmallTextBold`,
            children: sr.text
          })]
        })
      })
    }

    function Cb(rr) {
      let {
        controller: Lr
      } = rr;
      const {
        t: tr,
        selectedLanguage: pr
      } = (0, qs.z)(), sr = (0, Bs.g)(gp, Lr.getSnapshot());
      return null === sr ? null : (0, as.jsx)(bs.g, {
        placement: "statBars",
        children: (0, as.jsxs)("div", {
          className: Ks()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: sr.inRange
          }),
          style: {
            "--glowtide-colour": sr.colour
          },
          "aria-label": tr("skyblockGame:glowtideChipLabel"),
          children: [(0, as.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), sr.inRange ? (0, as.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: tr("skyblockGame:glowtideChipInRange")
          }, `call:${sr.inRangeToken}`) : (0, as.jsxs)(as.Fragment, {
            children: [(0, as.jsx)("div", {
              ref: Lr.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, as.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: tr("skyblockGame:waypointDistance", {
                distance: xr(sr.distance, pr.code)
              })
            })]
          })]
        })
      })
    }

    function bb(rr) {
      let {
        controller: Lr
      } = rr;
      const {
        t: tr
      } = (0, qs.z)(), pr = (0, Bs.g)(lp, Lr.getSnapshot());
      return null === pr ? null : (0, as.jsx)(bs.g, {
        placement: "statBars",
        children: (0, as.jsxs)("div", {
          className: Ks()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: pr.full
          }),
          "aria-label": tr("skyblockGame:glowMeterLabel", {
            fill: String(pr.fill),
            Ky: String(pr.Ky)
          }),
          children: [pr.burst && (0, as.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${pr.burstToken}`), (0, as.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, as.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${pr.ratio})`
              }
            }), pr.gained && (0, as.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${pr.gainToken}`), pr.full && Array.from({
              length: 5
            }, ((rr, Lr) => (0, as.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, Lr)))]
          }), pr.full && pr.rares.map((rr => (0, as.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, as.jsx)(Rs.b, {
              itemName: rr,
              amount: 0
            })
          }, rr))), pr.ready && (0, as.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, as.jsx)("span", {
              children: tr("skyblockGame:glowMeterReady")
            })
          }, `ready:${pr.fullToken}`)]
        })
      })
    }

    function kb(rr) {
      let {
        controller: Lr
      } = rr;
      const {
        t: tr
      } = (0, qs.z)(), pr = (0, Bs.g)(Hp, Lr.getSnapshot());
      if (null === pr) return null;
      const sr = "waiting" === pr.phase,
        Kr = {
          animationDuration: `${pr.waitMs}ms`,
          animationDelay: -pr.elapsedMs + "ms"
        },
        Cr = sr ? void 0 : {
          animationDuration: `${pr.waitMs}ms`
        };
      return (0, as.jsxs)("div", {
        className: sr ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [sr && (0, as.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((rr, Lr) => (0, as.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, Lr))), (0, as.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: Kr
          }), (0, as.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, as.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, as.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: Kr
            })]
          }), (0, as.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, as.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: Cr,
          children: tr(pr.line)
        }, pr.lineIndex)]
      }, pr.token)
    }

    function Sb(rr) {
      let {
        chart: Lr,
        showHere: tr,
        className: pr
      } = rr;
      return (0, as.jsx)("div", {
        className: Ks()("SkyblockTideChartGrid", pr, null !== Lr.pictureName && "Complete"),
        "aria-hidden": "true",
        children: Lr.cells.map(((rr, pr) => {
          const sr = 0 !== (Lr.pulseCells & 1 << pr),
            Kr = Lr.castCell === pr;
          return (0, as.jsx)("span", {
            className: Ks()("SkyblockTideChartCell", `Cell-${rr}`, sr && "Pulse", Kr && "Cast", tr && Lr.hereCell === pr && "Here")
          }, `${pr}:${sr?`p${Lr.pulseToken}`:""}:${Kr?`c${Lr.castToken}`:""}`)
        }))
      })
    }

    function Rb(rr) {
      let {
        controller: Lr
      } = rr;
      const tr = (0, Bs.g)(Yp, Lr.getSnapshot()),
        {
          t: pr
        } = (0, qs.z)(),
        sr = tr.chip;
      if (!tr.enabled || null === sr) return null;
      const Kr = pr("skyblockGame:tideChartsChipLabel", {
        island: sr.islandName,
        lit: String(sr.lit),
        ink: String(sr.ink)
      });
      return (0, as.jsx)(bs.g, {
        placement: "statBars",
        children: (0, as.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: Ks()("SkyblockTideChartsChip", tr.open && "Open", null !== sr.pictureName && "Complete"),
          "aria-label": Kr,
          title: Kr,
          onMouseDown: rr => {
            rr.preventDefault()
          },
          onClick: Lr.toggle,
          children: [(0, as.jsx)(Sb, {
            chart: sr,
            showHere: !1,
            className: "Mini"
          }), (0, as.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [sr.lit, "/", sr.ink]
          })]
        })
      })
    }

    function Nb(rr) {
      let {
        controller: Lr
      } = rr;
      const tr = (0, Bs.g)(Yp, Lr.getSnapshot()),
        {
          t: pr
        } = (0, qs.z)(),
        sr = Hs(),
        Kr = tr.card;
      return tr.enabled && null !== Kr ? (0, as.jsx)(ls.d, {
        show: tr.open,
        close: Lr.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, as.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: sr,
          onKeyDown: us,
          children: [(0, as.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, as.jsxs)("div", {
              children: [(0, as.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: pr("skyblockGame:tideChartsTitle")
              }), (0, as.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: pr("skyblockGame:tideChartsIntro")
              })]
            }), (0, as.jsx)(fs.i, {
              padIgnore: !0,
              ariaLabel: pr("skyblockGame:tideChartsClose"),
              onClick: Lr.dismiss
            })]
          }), tr.tabs.length > 1 && (0, as.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": pr("skyblockGame:tideChartsIslands"),
            children: tr.tabs.map((rr => (0, as.jsx)("button", {
              type: "button",
              className: Ks()("SkyblockTideChartsTab", rr.selected && "Selected"),
              "aria-pressed": rr.selected,
              onClick: () => {
                Lr.iq(rr.island)
              },
              children: rr.name
            }, rr.island)))
          }), (0, as.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, as.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": Kr.gridLabel,
              children: (0, as.jsx)(Sb, {
                chart: Kr,
                showHere: !0,
                className: "Large"
              })
            }), (0, as.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, as.jsx)("h3", {
                children: Kr.islandName
              }), (0, as.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: Kr.litText
              }), null === Kr.pictureName ? (0, as.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: pr("skyblockGame:tideChartsPictureHidden")
              }) : (0, as.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: pr("skyblockGame:tideChartsPictureRevealed", {
                  picture: Kr.pictureName
                })
              }, Kr.pictureName), (0, as.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, as.jsxs)("li", {
                  children: [(0, as.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), pr("skyblockGame:tideChartsLegendLit")]
                }), (0, as.jsxs)("li", {
                  children: [(0, as.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), pr("skyblockGame:tideChartsLegendClear")]
                }), null !== Kr.hereCell && (0, as.jsxs)("li", {
                  children: [(0, as.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), pr("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, as.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, as.jsx)("span", {
                  children: tr.turnsText
                }), (0, as.jsx)("span", {
                  children: tr.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function yb(rr) {
      var Lr;
      let {
        controller: tr
      } = rr;
      const {
        selectedLanguage: pr
      } = (0, qs.z)(), sr = pr.code;
      (0, cr.useEffect)((() => {
        tr.setTranslator(((rr, Lr) => (0, qs.v)(sr, rr, Lr)), sr, ((rr, Lr) => (0, qs.q)(sr, rr, Lr)))
      }), [tr, sr]);
      const Kr = (0, Bs.g)(Sr, tr.map.getSnapshot()),
        {
          openInGameMenuName: Cr
        } = (0, Cs.q)(["openInGameMenuName"]);
      return (0, as.jsxs)(as.Fragment, {
        children: [(0, as.jsx)(PC, {
          controller: tr.quests,
          display: tr.navigation.display
        }), Kr.enabled && !Cr && (0, as.jsx)(Ws, {
          controller: tr.navigation
        }), (0, as.jsx)(es, {
          controller: tr,
          minimap: Kr.enabled && (null === (Lr = Kr.presentation) || void 0 === Lr ? void 0 : Lr.minimap) && (0, as.jsx)(Ts, {
            view: Kr.presentation.minimap,
            navigation: tr.navigation,
            controller: tr.map
          }),
          children: (0, as.jsx)(hs, {
            controller: tr.quests,
            surface: "hud"
          })
        }), (0, as.jsx)(DC, {
          controller: tr.navigation
        }), (0, as.jsx)(OC, {
          controller: tr.portalTransit
        }), (0, as.jsx)(VC, {
          controller: tr.dailyReward
        }), (0, as.jsx)(sb, {
          controller: tr.mailbox
        }), (0, as.jsx)(Kb, {
          controller: tr.magmaward
        }), (0, as.jsx)(Cb, {
          controller: tr.glowtide
        }), (0, as.jsx)(QK, {
          controller: tr.passage
        }), (0, as.jsx)(Rb, {
          controller: tr.tideCharts
        }), (0, as.jsx)(bb, {
          controller: tr.glowMeter
        }), (0, as.jsx)(bC, {
          controller: tr.reachLog
        }), (0, as.jsx)(kb, {
          controller: tr.hushWait
        }), (0, as.jsx)(pC, {
          controller: tr.lampLight
        }), (0, as.jsx)(Ps, {
          controller: tr.skills,
          surface: "hud"
        })]
      })
    }

    function qb(rr) {
      let {
        controller: Lr
      } = rr;
      return (0, as.jsxs)(as.Fragment, {
        children: [(0, as.jsx)(Ds, {
          controller: Lr.map,
          navigation: Lr.navigation
        }), (0, as.jsx)(Ps, {
          controller: Lr.skills,
          surface: "menu"
        }), (0, as.jsx)(hs, {
          controller: Lr.quests,
          surface: "menu"
        }), (0, as.jsx)(uK, {
          controller: Lr.dungeons
        }), (0, as.jsx)(YK, {
          controller: Lr.collections
        }), (0, as.jsx)(nK, {
          controller: Lr.questGraph
        }), (0, as.jsx)(PK, {
          controller: Lr.forge
        }), (0, as.jsx)(mK, {
          controller: Lr.smuggler
        }), (0, as.jsx)(KC, {
          controller: Lr.keepersChair,
          lampLight: Lr.lampLight
        }), (0, as.jsx)(EC, {
          controller: Lr.reachLog,
          regulars: Lr.regulars,
          hiddenWaters: Lr.hiddenWaters
        }), (0, as.jsx)(NC, {
          controller: Lr.regulars
        }), (0, as.jsx)(zK, {
          controller: Lr.passage
        }), (0, as.jsx)(Nb, {
          controller: Lr.tideCharts
        }), (0, as.jsx)(iC, {
          controller: Lr.dialogue
        }), (0, as.jsx)(nC, {
          controller: Lr.autographs
        })]
      })
    }
    var Bb = tr(38565);
    const ab = Wt + Xt;

    function eb(rr, Lr) {
      const tr = [{
        sound: "rpgKnifeSlice1",
        beat: Wt,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: Wt,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: Wt,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: Wt,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: Wt,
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
        iq: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: ab + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        iq: !0,
        beat: ab + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: ab + 60,
        lead: 180,
        volume: .5 + .06 * rr,
        rate: .82 + .07 * rr
      }];
      return rr >= 4 && tr.push({
        sound: "exp_levelup",
        beat: ab + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), Lr && tr.push({
        sound: "trumpetFlare",
        beat: ab + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), tr.push({
        sound: "harp_pling",
        beat: Pt,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), tr
    }
    class Zb {
      constructor(rr) {
        this.deps = rr, this.pending = new Map, this.localHook = null
      }
      hookWaiting(rr, Lr) {
        this.pending.delete(rr);
        const tr = this.deps.now();
        if (null === Lr) {
          var pr;
          if ((null === (pr = this.localHook) || void 0 === pr ? void 0 : pr.hookId) === rr) {
            const rr = tr >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(rr)
          }
          return
        }
        const sr = tr + Lr;
        this.settle(rr, sr) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(rr, {
          untilMs: tr + 1e3,
          biteAtMs: sr
        }))
      }
      getLocalHook() {
        var rr, Lr;
        return null !== (rr = null === (Lr = this.localHook) || void 0 === Lr ? void 0 : Lr.hookId) && void 0 !== rr ? rr : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const rr = this.deps.now();
        for (const [Lr, {
            untilMs: tr,
            biteAtMs: pr
          }] of this.pending)(this.settle(Lr, pr) || rr > tr) && this.pending.delete(Lr)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(rr, Lr) {
        const tr = this.deps.getLineOwner(rr);
        if (null === tr) return !1;
        if (!this.deps.isLocalPlayer(tr)) return !0;
        if (this.localHook = {
            hookId: rr,
            biteAtMs: Lr
          }, !this.deps.isHushWaiting()) {
          const [Lr, tr] = this.deps.getHookPosition(rr);
          this.deps.onCastLanded(Lr, tr)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var vb = tr(3190);
    const wb = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      xb = {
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
    class jb {
      constructor(rr) {
        this.deps = rr, this.tell = null
      }
      receiveTell(rr) {
        let {
          biteTellTier: Lr
        } = rr;
        this.tell = {
          tier: Lr,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(rr) {
        const Lr = this.tell;
        if (this.tell = null, !rr) return;
        const tr = null !== Lr && this.deps.now() - Lr.atMs <= 3e3 ? Lr.tier : 0;
        this.deps.vibrate(wb[tr])
      }
      burstAtHook() {
        const rr = this.tell,
          Lr = this.deps.getLocalHookPosition();
        null === rr || rr.burst || null === Lr || (rr.burst = !0, this.deps.playParticles(function(rr, Lr) {
          let [tr, pr, sr] = Lr;
          const {
            count: Kr,
            rise: Cr,
            colour: br
          } = xb[rr], [kr, Sr, Rr] = br;
          return {
            texture: "glint",
            pos1: [tr - .3, pr, sr - .3],
            pos2: [tr + .3, pr + .2, sr + .3],
            dir1: [-.6, Cr, -.6],
            dir2: [.6, 1.4 * Cr, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: Kr,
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
              minColor: [kr, Sr, Rr, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [kr, Sr, Rr, 0],
              maxColor: [kr, Sr, Rr, 0]
            }],
            blendMode: vb.f.Add,
            hideDist: 48
          }
        }(rr.tier, Lr)))
      }
    }
    var gb = tr(1389),
      cb = tr(2246),
      lb = tr(50),
      fb = tr(40998),
      ub = tr(192);
    const Hb = ub.i.xZ * ub.i.playerEyeToHeightRatio;
    class Eb {
      constructor(rr) {
        this.host = rr, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      WN(rr) {
        this.lava = rr, this.nextUpdateAt = 0
      }
      ON() {
        var rr;
        const Lr = this.host.now();
        if (Lr < this.nextUpdateAt) return;
        this.nextUpdateAt = Lr + 250;
        const tr = this.host.playerPosition(),
          pr = tr && this.findNearest([tr[0], tr[1] + Hb, tr[2]]);
        if (!pr || pr.distance >= 40) return void this.stop();
        const sr = .5 * Math.min(1, (40 - pr.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(sr) : this.loop = this.host.play("lavaFlow", sr, pr.position, 40 + Hb, 9, !0), null === (rr = this.loop) || void 0 === rr || rr.setPosition(pr.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var rr;
        null === (rr = this.loop) || void 0 === rr || rr.stop(), this.loop = null
      }
      findNearest(rr) {
        let Lr = -1,
          tr = 1 / 0;
        for (let pr = 0; pr < this.lava.length; pr += 3) {
          const sr = this.lava[pr] - rr[0],
            Kr = this.lava[pr + 1] - rr[1],
            Cr = this.lava[pr + 2] - rr[2],
            br = sr * sr + Kr * Kr + Cr * Cr;
          br < tr && (tr = br, Lr = pr)
        }
        return Lr < 0 ? null : {
          position: [this.lava[Lr], this.lava[Lr + 1], this.lava[Lr + 2]],
          distance: Math.sqrt(tr)
        }
      }
    }
    var Yb = tr(2219),
      Fb = tr(41006);
    const ib = {
      "Grey Portal": "Gray"
    };
    for (const ob of Nr.bd) ib[`${ob} Portal`] = ob;
    const nb = Object.keys(ib),
      Db = Object.fromEntries(nb.map((rr => [rr, (0, Nr._)(Nr.P[`${(0,Nr.Te)(ib[rr])}Team`])])));
    Object.fromEntries(nb.map((rr => [rr, Nr.P[`${(0,Nr.Te)(ib[rr])}UiText`]])));
    class Tb {
      constructor(rr, Lr) {
        this.presentation = rr, this.portal = Lr, this.unlocked = void 0
      }
      WN(rr) {
        const Lr = !1 === this.unlocked && rr;
        this.unlocked = rr, this.ON();
        const {
          min: tr,
          max: pr,
          unlockedBlock: sr
        } = this.portal;
        if (Lr && this.presentation.hasChunk(...tr)) {
          const [rr, Lr, Kr] = Db[sr];
          this.presentation.playParticles({
            pos1: [...tr],
            pos2: pr.map((rr => rr + 1)),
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
              minColor: [rr, Lr, Kr, 1],
              maxColor: [Math.min(255, rr + 55), Math.min(255, Lr + 55), Math.min(255, Kr + 90), 1]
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
      ON() {
        var rr;
        const Lr = this.unlocked ? this.portal.unlockedBlock : null !== (rr = this.portal.lockedBlock) && void 0 !== rr ? rr : "Light Gray Portal",
          {
            min: tr,
            max: pr
          } = this.portal;
        for (let sr = tr[0]; sr <= pr[0]; sr++)
          for (let rr = tr[1]; rr <= pr[1]; rr++)
            for (let Kr = tr[2]; Kr <= pr[2]; Kr++) this.presentation.hasChunk(sr, rr, Kr) && this.presentation.Xx(sr, rr, Kr) !== Lr && this.presentation.rZ(sr, rr, Kr, Lr)
      }
    }
    var Jb = tr(40864);
    tr(40841);
    const Wb = {
        farming_1: {
          raises: rr => "NPC" === rr.type && "chef" === rr.variation,
          rise: .4
        },
        fishing_1: {
          raises: rr => "Draugr Warper" === rr.type,
          rise: .4
        }
      },
      Pb = (rr, Lr, tr, sr) => {
        let {
          localPlayerId: Kr
        } = sr;
        const Cr = new ps({
          translate: (rr, Lr) => (0, qs.v)(gb.d.get().getCurrentLanguageCode(), rr, Lr),
          translateWithIcons: (rr, Lr) => (0, qs.q)(gb.d.get().getCurrentLanguageCode(), rr, Lr),
          setMenuOpen: rr => {
            rr ? (0, Xr.C)() : (0, Xr.i)()
          },
          dismissMenu: Xr.l,
          publishSkills: rr => {
            Mr.l.qN(AL, rr, !0)
          },
          publishQuests: rr => {
            Mr.l.qN(ML, rr, !0)
          },
          publishQuestNotification: rr => {
            Mr.l.qN(hL, rr, !0)
          },
          publishDungeons: rr => {
            Mr.l.qN(QL, rr, !0)
          },
          publishCollections: rr => {
            Mr.l.qN(vt, rr, !0)
          },
          publishMap: rr => {
            Mr.l.qN(Sr, rr, !0)
          },
          publishHud: rr => {
            Mr.l.qN(rs, rr, !0)
          },
          publishPortalTransit: rr => {
            Mr.l.qN(xt, rr, !0)
          },
          isLoadingScreenUp: () => Cs.d.get("loadingOverlayVisible"),
          publishDailyReward: rr => {
            Mr.l.qN(ct, rr, !0)
          },
          publishMailbox: rr => {
            Mr.l.qN(Et, rr, !0)
          },
          publishQuestGraph: rr => {
            Mr.l.qN(Ft, rr, !0)
          },
          publishForge: rr => {
            Mr.l.qN(zt, rr, !0)
          },
          publishSmuggler: rr => {
            Mr.l.qN(Lp, rr, !0)
          },
          publishKeepersChair: rr => {
            Mr.l.qN(Rp, rr, !0)
          },
          publishReachLog: rr => {
            Mr.l.qN(yp, rr, !0)
          },
          publishLampLight: rr => {
            Mr.l.qN(vp, rr, !0)
          },
          publishMagmaward: rr => {
            Mr.l.qN(xp, rr, !0)
          },
          publishGlowtide: rr => {
            Mr.l.qN(gp, rr, !0)
          },
          publishGlowMeter: rr => {
            Mr.l.qN(lp, rr, !0)
          },
          publishHushWait: rr => {
            Mr.l.qN(Hp, rr, !0)
          },
          publishPassage: rr => {
            Mr.l.qN(sp, rr, !0)
          },
          publishTideCharts: rr => {
            Mr.l.qN(Yp, rr, !0)
          },
          publishRegulars: rr => {
            Mr.l.qN(Pp, rr, !0)
          },
          publishHiddenWaters: rr => {
            Mr.l.qN(Ip, rr, !0)
          },
          publishDialogue: rr => {
            Mr.l.qN(Mp, rr, !0)
          },
          publishAutographs: rr => {
            Mr.l.qN(Vp, rr, !0)
          },
          onDailyRewardStarted: rr => {
            Fr.playSound(Kr, rr.day === fr ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (rr, Lr) => {
            Fr.playSound(Kr, "exp_collect", .35, 1 + .6 * rr / (Lr - 1)), Mr.l.qN(lt, rr === Lr - 1)
          },
          onDailyRewardItemLanded: rr => {
            Fr.playSound(Kr, "pickUp", .6, 1 + .15 * rr)
          },
          onMailboxStarted: () => {
            Fr.playSound(Kr, "rpgMetalClick", .6, 1), Fr.playSound(Kr, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            Fr.sendCommand("skyblockDailyRewardDone")
          },
          journeyStorage: lb.l,
          requestTracking: rr => {
            Fr.sendCommand(`quests track ${rr}`)
          },
          requestDungeonEnter: (rr, Lr) => {
            Fr.sendCommand(`dungeonEnter ${rr} ${Lr}`)
          },
          requestQuestJump: rr => {
            Fr.sendCommand(`${ir} jump ${rr}`)
          },
          requestQuestArrive: (rr, Lr) => {
            const tr = `${ir} arrive ${rr}`;
            Fr.sendCommand(Lr ? `${tr} complete` : tr)
          },
          requestForge: rr => {
            let {
              blade: Lr,
              guard: tr,
              handle: pr
            } = rr;
            Fr.sendCommand(`forge ${Lr} ${tr} ${pr}`)
          },
          requestDialogue: () => {
            Fr.sendCommand("quests dialogue")
          },
          requestSmuggle: (rr, Lr) => {
            Fr.sendCommand(`smuggle ${rr} ${Lr}`)
          },
          requestKeepersChairAim: rr => {
            Fr.sendCommand(`keeperschair-aim ${rr}`)
          },
          requestReachLogOpen: () => {
            Fr.sendCommand("reachlog-open")
          },
          requestLampLight: rr => {
            Fr.sendCommand(`${rr}`)
          },
          requestTravel: rr => {
            Fr.sendCommand(`map travel ${rr.kind} ${rr.id} ${rr.requestId}`)
          }
        });
        let br, kr, Rr, yr, qr, vr, wr, xr, jr, lr, ur, Er, Yr, Fr, nr = null;
        const Wr = Wb[null !== tr && void 0 !== tr ? tr : ""],
          Or = (rr, Lr) => {
            null !== Wr && void 0 !== Wr && Wr.raises(Lr) && Fr.setNametagOffset(rr, Wr.rise)
          },
          Ar = new jb({
            getLocalHookPosition: () => {
              const rr = mr.getLocalHook();
              return null !== rr && Fr.checkValid(rr) ? Fr.ZH(rr) : null
            },
            playParticles: rr => {
              Fr.playParticleEffect(rr)
            },
            vibrate: rr => {
              hr.f.play("fishBite", rr)
            },
            now: () => performance.now()
          }),
          mr = new Zb({
            getLineOwner: rr => Fr.checkValid(rr) ? Fr.getLineOwner(rr) : null,
            isLocalPlayer: rr => Fr.isLocalPlayer(rr),
            getHookPosition: rr => {
              const [Lr, , tr] = Fr.ZH(rr);
              return [Lr, tr]
            },
            isHushWaiting: () => {
              var rr;
              return "waiting" === (null === (rr = Cr.hushWait.getSnapshot()) || void 0 === rr ? void 0 : rr.phase)
            },
            onCastLanded: (rr, Lr) => {
              Cr.tideCharts.castLanded(rr, Lr)
            },
            onLocalHookSettled: () => {
              Ar.onLocalHookSettled()
            },
            onLocalWaitEnded: rr => {
              Ar.onLocalWaitEnded(rr)
            },
            now: () => performance.now()
          }),
          Gr = new Eb({
            now: () => performance.now(),
            playerPosition: () => Fr.checkValid(Kr) ? Fr.ZH(Kr) : null,
            play: (rr, Lr, tr, pr, sr, Cr) => Fr.playSound(Kr, rr, Lr, 1, {
              DK: tr,
              maxHearDist: pr,
              refDistance: sr
            }, Cr)
          }),
          Qr = new Map;
        let Vr;
        return {
          onCreate: rr => {
            if (Fr = rr, nr = new Fb.SkyblockEntityFacing(rr, Wr ? Or : null), Cr.portalTransit.resumeArrival(null !== tr && void 0 !== tr ? tr : null), (null !== tr && void 0 !== tr ? tr : pr) === pr) {
              let rr = -1 / 0;
              Vr = Mr.l.subscribe("toggleMenu", (Lr => {
                const tr = performance.now();
                "inventory|Workbench" !== Lr || "cross_to_hub" !== Cr.quests.getTrackedQuestId() || tr - rr < 1e4 || (rr = tr, Fr.sendCommand("skyblockWorkbenchOpened"))
              }))
            }
            for (const [pr, sr] of Object.entries(null !== (Lr = Dr[null !== tr && void 0 !== tr ? tr : ""]) && void 0 !== Lr ? Lr : {})) {
              var Lr;
              Qr.set(pr, new Tb({
                hasChunk: (Lr, tr, pr) => rr.isBlockInLoadedChunk(Lr, tr, pr),
                Xx: (Lr, tr, pr) => rr.blockIdToBlockName(rr.getBlockId(Lr, tr, pr)),
                rZ: (Lr, tr, pr, sr) => {
                  rr.rZ(Lr, tr, pr, sr)
                },
                playParticles: Lr => {
                  rr.playParticleEffect(Lr)
                }
              }, sr))
            }
            Yr = (0, Yb.e)((rr => (0, lL.h)(rr) ? (0, lL.d)(rr) : null)), Cr.resolveItemName = (Lr, tr) => {
              const pr = rr.getItemStat(Kr, Lr, "displayName");
              return pr && "object" === typeof pr && "translationKey" in pr ? tr(pr.translationKey, (0, qs.n)(pr.params, cb.e.shown)) : "string" === typeof pr ? tr(pr) : Lr
            }, Cr.quests.notifications.onShown = rr => {
              "quest" === rr ? Fr.playSound(Kr, "magicAccent1", 1, 1) : "skillLevel" === rr ? Fr.playSound(Kr, "magicAccent1", 1, .6) : "landmark" === rr ? Fr.playSound(Kr, "trumpetFlare", 1, .6) : "npcNote" === rr ? Fr.playSound(Kr, "magicAccent2", .8, 1.1) : "started" === rr ? Fr.playSound(Kr, (0, Bb.e)("bigDrumSwish"), 1, 1) : Fr.playSound(Kr, (0, Bb.e)("rpgHandleSmallLeather"), 1, 1)
            }, Cr.forge.onPartSelected = () => {
              Fr.playSound(Kr, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, Cr.forge.onOpened = () => {
              ! function(rr) {
                rr.preloadSounds(eb(4, !0).map((rr => rr.sound)))
              }(rr)
            }, Cr.forge.onForgeStarted = (Lr, tr, pr) => function(rr, Lr, tr, pr, sr) {
              const Kr = [],
                Cr = [],
                br = tr => {
                  const pr = rr.playSound(Lr, tr.iq ? (0, Bb.e)(tr.sound) : tr.sound, tr.volume, tr.rate);
                  pr && (Cr.push(pr), void 0 !== tr.cutAfter && Kr.push(setTimeout((() => {
                    pr.fade(pr.getVolume(), 0, 300)
                  }), tr.cutAfter)))
                };
              for (const kr of eb(tr, pr)) sr ? Kr.push(setTimeout((() => {
                br(kr)
              }), Math.max(0, kr.beat - kr.lead / kr.rate))) : kr.beat !== Wt && "magicAccent2" !== kr.sound && "trumpetFlare" !== kr.sound || br(kr);
              return () => {
                for (const rr of Kr) clearTimeout(rr);
                for (const rr of Cr) rr.fade(rr.getVolume(), 0, 120)
              }
            }(rr, Kr, Lr, tr, pr), Cr.smuggler.onBought = () => {
              (0, fb.b)(Fr, Kr)
            }, Cr.compass.register(new Br(Cr.map, !0)), Cr.compass.register(new Br(Cr.map, !1)), Cr.compass.register(new er(Cr.map)), Cr.compass.register(new Zr((() => Cr.quests.getSnapshot().compassTarget)));
            for (const tr of ["enemy", "npc"]) Cr.compass.register(new ar(Cr.map, tr, (Lr => rr.checkValid(Lr) ? rr.ZH(Lr) : void 0), (Lr => rr.isAlive(Lr))))
          },
          onAfterRender: (rr, Lr) => {
            const tr = Fr.checkValid(Kr) ? Fr.ZH(Kr) : null;
            Cr.navigation.afterRender(tr, performance.now(), Lr), Cr.glowtide.afterRender(tr, Lr.cameraHeading), Cr.tideCharts.afterRender(tr), mr.afterRender()
          },
          onClose: () => {
            var rr, Lr, tr, pr, sr, Kr, Sr, Nr, Br, ar, er, Zr, vr, gr, cr;
            Vr && Mr.l.unsubscribe(Vr), null === (rr = Yr) || void 0 === rr || rr(), Gr.dispose(), null === (Lr = nr) || void 0 === Lr || Lr.dispose(), mr.dispose(), Cr.dispose(), null === (tr = br) || void 0 === tr || tr(), null === (pr = kr) || void 0 === pr || pr(), null === (sr = Rr) || void 0 === sr || sr(), null === (Kr = yr) || void 0 === Kr || Kr(), null === (Sr = qr) || void 0 === Sr || Sr(), null === (Nr = wr) || void 0 === Nr || Nr(), null === (Br = undefined) || void 0 === Br || Br(), null === (ar = xr) || void 0 === ar || ar(), null === (er = jr) || void 0 === er || er(), null === (Zr = lr) || void 0 === Zr || Zr(), null === (vr = ur) || void 0 === vr || vr(), null === (gr = undefined) || void 0 === gr || gr(), null === (cr = Er) || void 0 === cr || cr()
          },
          onPlayerChangeBlock: (rr, Lr, pr, sr, br, kr) => {
            if (rr === Kr && "Air" === kr) {
              const rr = Fr.getClientOption(Kr, "creative");
              Cr.skills.predictBlock([Lr, pr, sr], br, rr);
              const kr = function(rr, Lr) {
                  if ("hub" === Lr || "farming_1" === Lr || "mining_1" === Lr) return !Pr.has(rr) || "hub" !== Lr && "mining_1" !== Lr ? Object.hasOwn(Jr, rr) ? Jr[rr] : void 0 : Tr
                }(br, tr),
                Sr = ("hub" === tr || "mining_1" === tr) && (Nr.Rd.some((rr => rr === br)) || Object.hasOwn(or, br) || "mining_1" === tr && "Block of Coal" === br);
              rr || void 0 === kr && !Sr || Fr.rZ(Lr, pr, sr, null !== kr && void 0 !== kr ? kr : Tr)
            }
          },
          onPlayerAttackEntity: (rr, Lr) => {
            if (rr !== Kr || "Player" !== Fr.getEntityType(Lr)) return;
            const [tr, pr, sr] = Fr.ZH(Lr);
            Fr.burstParticlePreset("critical", [tr, pr + 1, sr], 10)
          },
          onChangeBlockFail: rr => {
            for (const {
                Dt: Lr
              }
              of rr) Cr.skills.rejectBlock(Lr)
          },
          onReceivedMessageFromServer: (rr, Lr) => {
            if ("skyblockGatedPortal" === rr) {
              var tr;
              const [rr, pr] = Lr;
              return void(null === (tr = Qr.get(rr)) || void 0 === tr || tr.WN(pr))
            }
            if ("skyblockDailyReward" === rr) return void Cr.dailyReward.WN(Lr);
            if ("skyblockMailbox" === rr) return void Cr.mailbox.WN(Lr);
            if ("skyblockPortalTransit" === rr) return void Cr.portalTransit.WN(Lr);
            if ("skyblockLava" === rr) return void Gr.WN(Lr);
            if ("skyblockForge" === rr) return void Cr.forge.WN(Lr);
            if ("skyblockMagmaward" === rr) return void Cr.magmaward.WN(Lr);
            if ("skyblockGlowtide" === rr) return void Cr.glowtide.WN(Lr);
            if ("skyblockGlowMeter" === rr) return void Cr.glowMeter.WN(Lr);
            if ("skyblockHushWait" === rr) return void Cr.hushWait.WN(Lr);
            if ("skyblockPassage" === rr) {
              const rr = Lr;
              return Cr.passage.WN(rr), Cr.reachLog.receivePassagePhase(rr.passagePhase), lr ??= (0, gr.w)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: Cr.passage.show
              }), void Cr.keepersChair.receivePassage({
                keepersChairPassagePhase: rr.passagePhase,
                keepersChairPassageNextPhase: rr.passageNextPhase,
                keepersChairPassageTurnsInMs: rr.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === rr) {
              const rr = Lr;
              return Cr.tideCharts.WN(rr), void(rr.tideCharts.length > 0 && (ur ??= (0, gr.w)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: Cr.tideCharts.show
              })))
            }
            if (rr === dr.B) {
              var pr;
              const {
                hookId: rr,
                waiting: tr
              } = Lr;
              return void mr.hookWaiting(rr, null !== (pr = null === tr || void 0 === tr ? void 0 : tr.remainingMs) && void 0 !== pr ? pr : null)
            }
            if ("skyblockBiteTell" === rr) return void Ar.receiveTell(Lr);
            if ("skyblockSmuggler" === rr) return void Cr.smuggler.WN(Lr);
            if ("skyblockKeepersChair" === rr) return Cr.keepersChair.WN(Lr), void Cr.lampLight.setAtChair(Cr.keepersChair.isAtChair());
            if ("skyblockLampLight" === rr) {
              const rr = Lr;
              var sr;
              if (Cr.lampLight.WN(rr), rr.lampLightReleasing) jr ??= (0, gr.w)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  Cr.lampLight.setRelease(!1)
                }
              });
              else null === (sr = jr) || void 0 === sr || sr(), jr = void 0;
              return
            }
            if ("skyblockRegulars" === rr) return void Cr.regulars.WN(Lr);
            if ("skyblockHiddenWaters" === rr) return void Cr.hiddenWaters.WN(Lr);
            if ("skyblockReachLog" === rr) return Cr.reachLog.WN(Lr), void(xr ??= (0, gr.w)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: Bp
              },
              onClick: Cr.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === rr) {
              for (const [rr, tr, pr, sr] of Lr) Fr.rZ(rr, tr, pr, sr);
              return
            }
            if ("skyblockHud" === rr) Cr.receiveHud(Lr);
            else if ("skyblockMap" === rr) Cr.map.WN(Lr);
            else if (rr === Ir.f) Cr.skills.WN(Lr);
            else if (rr === Hr && "dialogue" === Lr.kind) Cr.dialogue.WN(Lr);
            else if (rr === Hr) Cr.quests.WN(Lr);
            else if ("skyblockDungeons" === rr) Cr.dungeons.WN(Lr);
            else if ("sbCollections" === rr) Cr.collections.WN(Lr);
            else if ("skyblockQuestGraph" === rr) Cr.questGraph.WN(Lr);
            else {
              if ("skyblockAutographs" !== rr) return;
              Cr.autographs.WN(Lr)
            }
            if (!kr && Cr.map.getSnapshot().enabled) {
              const rr = (0, gr.w)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: Cr.map.show
                }),
                Lr = (0, Xr.J)(Cr.map.show);
              kr = () => {
                rr(), Lr()
              }
            }!Rr && Cr.skills.getSnapshot().enabled && (Rr = (0, gr.w)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: Cr.skills.show
            })), !wr && Cr.collections.getSnapshot().enabled && (wr = (0, gr.w)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: Cr.collections.show
            })), !yr && Cr.quests.getSnapshot().enabled && (yr = (0, gr.w)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: Cr.quests.show
            })), !Er && Cr.autographs.getSnapshot().enabled && (Er = (0, gr.w)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: Cr.autographs.show
            }));
            const Kr = Cr.dungeons.getSnapshot().enabled;
            var Sr;
            (Rr || yr || Kr) && vr !== Kr && (vr = Kr, null === (Sr = qr) || void 0 === Sr || Sr(), qr = (0, gr.w)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: Jb
              },
              disabled: !Kr,
              panel: !0,
              onClick: Cr.dungeons.show
            }));
            br || (br = (0, Xr.P)((0, cr.createElement)(yb, {
              controller: Cr
            }), {
              content: (0, cr.createElement)(qb, {
                controller: Cr
              }),
              onClose: Cr.close
            }))
          },
          ON: () => {
            var rr;
            for (const Lr of Qr.values()) Lr.ON();
            Gr.ON(), null === (rr = nr) || void 0 === rr || rr.ON(), Cr.skills.ON(), Cr.quests.ON(), Cr.dailyReward.ON(), Cr.mailbox.ON(), Cr.map.ON()
          }
        }
      }
  },
  40813: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr,
      f: () => sr
    });
    var pr = tr(388);
    const sr = (0, pr.Ub)([0, 0, -1]),
      Kr = [{
        name: "S",
        bearing: (0, pr.Ub)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, pr.Ub)([-1, 0, 0])
      }, {
        name: "N",
        bearing: sr
      }, {
        name: "W",
        bearing: (0, pr.Ub)([1, 0, 0])
      }]
  },
  40806: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => sr,
      d: () => Kr
    });
    var pr = tr(40813);

    function sr(rr, Lr, tr) {
      return [100 * (tr.mapMaxX - rr) / (tr.mapMaxX - tr.mapMinX), 100 * (Lr - tr.mapMinZ) / (tr.mapMaxZ - tr.mapMinZ)]
    }

    function Kr(rr, Lr, tr, Kr) {
      const [Cr, br] = sr(rr, Lr, Kr), kr = pr.f - tr;
      return {
        rotation: kr,
        transform: `rotate(${kr}rad) translate(-${Cr}%, -${br}%)`
      }
    }
  },
  38520: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr,
      f: () => pr
    });
    const pr = "skyblockSkills",
      sr = "skills_test_gym"
  },
  40884: (rr, Lr, tr) => {
    var pr = {
      "./combat_1.png": 40893,
      "./dungeon_crumbling_crypt.png": 40896,
      "./dungeon_frozen_hollow.png": 40902,
      "./dungeon_wildwood_grove.png": 40911,
      "./dungeons.png": 40917,
      "./farming_1.png": 40920,
      "./fishing_1.png": 40927,
      "./hub.png": 40931,
      "./island.png": 40940,
      "./mining_1.png": 40946,
      "./mining_1_bridge.png": 40952,
      "./mining_1_gallery.png": 40954,
      "./mining_1_hollow.png": 40962,
      "./mining_1_village.png": 40966
    };

    function sr(rr) {
      var Lr = Kr(rr);
      return tr(Lr)
    }

    function Kr(rr) {
      if (!tr.o(pr, rr)) {
        var Lr = new Error("Cannot find module '" + rr + "'");
        throw Lr.code = "MODULE_NOT_FOUND", Lr
      }
      return pr[rr]
    }
    sr.keys = function() {
      return Object.keys(pr)
    }, sr.resolve = Kr, rr.exports = sr, sr.id = 40884
  },
  40893: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  40896: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  40902: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  40911: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  40917: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  40920: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  40927: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  40931: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  40940: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  40946: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  40952: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  40954: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  40962: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  40966: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);