export const id = 257;
export const ids = [61, 257];
export const modules = {
  41021: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Kx,
      c: () => hx
    });
    const rx = new WeakMap;

    function Kx(xx, Hx) {
      return rx.set(xx, Hx), xx
    }

    function hx(xx) {
      var Hx;
      return null !== (Hx = rx.get(xx)) && void 0 !== Hx ? Hx : null
    }
  },
  40898: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => rx
    });
    class rx {
      constructor(xx, Hx, Ox) {
        this.ao = xx, this.beforeOpen = Hx, this.afterClose = Ox, this.open = !1, this.wI = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.wI && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(xx) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(xx)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.wI = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.wI || (this.snapshot = this.buildSnapshot(), this.ao(this.snapshot))
      }
    }
  },
  41039: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      SkyblockEntityFacing: () => Jx,
      needsSkyblockEntityFacing: () => cx
    });
    var rx = Ox(724),
      Kx = Ox(3229),
      hx = Ox(41046);

    function cx(xx, Hx) {
      if (xx.metaInfo === rx.c || "Iron Guardian" === xx.type || "Gold Guardian" === xx.type) return !0;
      if ("Pig" === xx.type) return "sitting" === xx.pose;
      if ("Person" !== xx.meshKind || void 0 === xx.meshOpts) return !1;
      let Ox = null === Hx || void 0 === Hx ? void 0 : Hx.get(xx.meshOpts);
      if (void 0 === Ox) {
        var hx, cx;
        const rx = (0, Kx.d)(xx);
        Ox = !1, "pig_napoleon" === (null === rx || void 0 === rx || null === (hx = rx.opts.textures) || void 0 === hx ? void 0 : hx.head) ? Ox = !0 : "npc_pig_head" === (null === rx || void 0 === rx || null === (cx = rx.opts.textures) || void 0 === cx ? void 0 : cx.head) && (Ox = "sitting" === rx.opts.pose || "sitting"), Hx && (Hx.size >= 256 && Hx.clear(), Hx.set(xx.meshOpts, Ox))
      }
      return "sitting" === Ox ? "sitting" === xx.pose : Ox
    }(0, hx.g)("skyblock", ((xx, Hx) => {
      Hx.setFacingTolerance(cx(xx) ? 0 : null)
    }));
    class Jx {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = xx, this.alsoVisit = Hx, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = xx => {
          var Hx;
          const Ox = this.api.getEntityInfo(xx);
          Ox && (cx(Ox, this.meshFacingCache) && (this.api.setFacingTolerance(xx, 0), this.nextFacing.add(xx)), null === (Hx = this.alsoVisit) || void 0 === Hx || Hx.call(this, xx, Ox))
        }
      }
      xi() {
        const {
          api: xx
        } = this, Hx = this.nextFacing;
        xx.forEachEntity(this.visit);
        for (const Ox of this.facing) Hx.has(Ox) || xx.setFacingTolerance(Ox, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = Hx
      }
      dispose() {
        for (const xx of this.facing) this.api.setFacingTolerance(xx, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  40874: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => uJ
    });
    const rx = "island";
    var Kx = Ox(40883);

    function hx(xx, Hx, Ox) {
      const hx = "local" === Hx,
        Jx = xx.background,
        tx = Hx => Jx ? (0, Kx.e)(Hx[0] - xx.mapOrigin[0], Hx[2] - xx.mapOrigin[2], Jx.bounds) : [50, 50],
        Sx = (xx.insideDungeon ? [] : xx.landmarks).map((xx => {
          var Hx, rx;
          return {
            id: xx.id,
            name: Ox(xx.visited && xx.nameKey ? null !== (Hx = xx.mapLabelKey) && void 0 !== Hx ? Hx : xx.nameKey : "skyblockGame:mapUnknown"),
            icon: xx.visited && null !== (rx = xx.icon) && void 0 !== rx ? rx : "unknown",
            visited: xx.visited,
            current: !1,
            position: tx(xx.position),
            travelKind: "landmark",
            travelId: xx.id
          }
        })),
        Dx = xx.zones.map((Hx => {
          var rx;
          return {
            id: Hx.id,
            name: Ox(Hx.visited && Hx.nameKey ? Hx.nameKey : "skyblockGame:mapUnknown"),
            icon: Hx.visited && null !== (rx = Hx.icon) && void 0 !== rx ? rx : "unknown",
            visited: Hx.visited,
            current: Hx.id === xx.zoneId,
            position: Hx.position,
            thumbnail: Hx.visited ? Hx.id : void 0,
            travelKind: "zone",
            travelId: Hx.id
          }
        })),
        ox = xx.insideDungeon || !Jx ? [] : xx.portals.map((xx => {
          var Hx;
          return {
            id: xx.id,
            name: Ox(null !== (Hx = xx.nameKey) && void 0 !== Hx ? Hx : "skyblockGame:mapUnknown"),
            icon: xx.visited ? "dungeons" === xx.destination ? "portal_orange" : "portal" : "unknown",
            visited: xx.visited,
            current: !1,
            position: tx(xx.position),
            colour: xx.colour,
            travelKind: "zone",
            travelId: xx.destination
          }
        })),
        ix = hx ? Sx : Dx,
        Xx = ix.filter((xx => xx.visited)).length,
        Ix = Jx ? (Jx.bounds.mapMaxX - Jx.bounds.mapMinX) / (Jx.bounds.mapMaxZ - Jx.bounds.mapMinZ) : 2,
        jx = Jx ? JSON.stringify([Jx.bounds, xx.mapOrigin]) : "";
      return {
        local: hx,
        points: ix,
        portals: hx ? ox : [],
        progress: ix.length ? Ox("skyblockGame:mapDiscovered", {
          current: String(Xx),
          total: String(ix.length)
        }) : null,
        percent: ix.length ? 100 * Xx / ix.length : 0,
        canTravel: [...ix, ...hx ? ox : []].some((xx => xx.visited && !xx.current)),
        noLandmarks: hx && !xx.insideDungeon && 0 === Sx.length,
        background: Jx ? {
          imageKey: Jx.imageKey,
          fallbackImageKey: xx.zoneId,
          geometryKey: jx,
          label: Ox(Jx.labelKey),
          colour: Jx.backgroundColour,
          ratio: Ix
        } : null,
        connections: cx(xx.zones),
        minimap: Jx ? {
          imageKey: Jx.imageKey,
          fallbackImageKey: xx.zoneId,
          geometryKey: jx,
          label: Ox(Jx.labelKey),
          colour: Jx.backgroundColour,
          caption: Ox(xx.zoneId === rx ? "skyblockGame:zoneIsland" : Jx.labelKey),
          width: (Jx.bounds.mapMaxX - Jx.bounds.mapMinX) / Jx.minimapSpan * 100 + "%",
          height: (Jx.bounds.mapMaxZ - Jx.bounds.mapMinZ) / Jx.minimapSpan * 100 + "%",
          markers: [...Sx, ...ox]
        } : null
      }
    }

    function cx(xx) {
      const Hx = new Set;
      return xx.flatMap((Ox => Ox.connections.flatMap((rx => {
        const Kx = xx.find((xx => xx.id === rx)),
          hx = [Ox.id, rx].sort().join("|");
        return !Kx || Hx.has(hx) ? [] : (Hx.add(hx), [{
          id: `${Ox.id}-${rx}`,
          start: Ox.position,
          end: Kx.position,
          explored: Ox.visited && Kx.visited
        }])
      }))))
    }
    var Jx = Ox(40898);
    class tx extends Jx.d {}
    const Sx = "skyblockMapView";
    class Dx extends tx {
      constructor(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(xx, rx, Kx), this.requestTravel = Hx, this.translate = Ox, this.now = hx, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = xx => {
          this.tab = xx, this.feedbackKey = "", this.emit()
        }, this.travel = (xx, Hx) => {
          if (!this.map || this.pending || this.wI) return;
          const Ox = ("zone" === xx ? this.map.zones : this.map.landmarks).find((xx => xx.id === Hx));
          if (Ox) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in Ox && !Ox.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (Ox.visited)
              if ("zone" === xx && Hx === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const Ox = ++this.nextRequestId;
                this.pending = {
                  requestId: Ox,
                  expiresAt: this.now() + 1e4
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  kind: xx,
                  id: Hx,
                  requestId: Ox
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
      setTranslator(xx) {
        this.translate = xx, this.emit()
      }
      ko(xx) {
        var Hx;
        if (!this.wI)
          if ("entities" !== xx.kind)
            if ("open" !== xx.kind) {
              var Ox, rx;
              if ("snapshot" === xx.kind)(null === (Ox = xx.snapshot) || void 0 === Ox ? void 0 : Ox.zoneId) !== (null === (rx = this.map) || void 0 === rx ? void 0 : rx.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = xx.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === xx.kind) {
                var Kx;
                xx.requestId === (null === (Kx = this.pending) || void 0 === Kx ? void 0 : Kx.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (xx.requestId === (null === (Hx = this.pending) || void 0 === Hx ? void 0 : Hx.requestId)) {
                var hx;
                this.pending = null, this.feedbackKey = null !== (hx = xx.errorKey) && void 0 !== hx ? hx : "", null === xx.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = xx.entities
      }
      xi() {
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
          presentation: this.map ? hx(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var ox = Ox(409);
    const ix = 67.5 * Math.PI / 180;

    function Xx(xx, Hx) {
      const Ox = Math.abs(xx);
      if (Ox > ix || Hx.trackHalfWidth <= 0) return null;
      const rx = Hx.trackHalfWidth,
        Kx = Hx.screenHalfWidth / (Hx.tanHalfFovX * Math.max(.5, Math.cos(Hx.pitch))),
        hx = Math.min(Math.atan(.6 * rx / Kx), .75 * ix),
        cx = Kx * Math.tan(hx);
      let Jx;
      if (Ox <= hx) Jx = Kx * Math.tan(Ox);
      else {
        const xx = ix - hx,
          Hx = Math.max(0, Kx * xx / (Math.cos(hx) ** 2 * (rx - cx)) - 1),
          tx = (Ox - hx) / xx;
        Jx = cx + (rx - cx) * (1 + Hx) * tx / (1 + Hx * tx)
      }
      return 50 + Math.sign(xx) * Jx * 50 / rx
    }
    class Ix {
      constructor(xx, Hx) {
        this.map = xx, this.visited = Hx, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = Hx ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const xx = this.map.getSnapshot().map;
        return !xx || xx.insideDungeon ? [] : xx.landmarks.filter((xx => xx.visited === this.visited)).map((xx => {
          var Hx, Ox;
          return {
            id: `landmark:${xx.id}`,
            position: xx.position,
            icon: null !== (Hx = xx.icon) && void 0 !== Hx ? Hx : "unknown",
            nameKey: null !== (Ox = xx.nameKey) && void 0 !== Ox ? Ox : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class jx {
      constructor(xx, Hx, Ox, rx) {
        this.map = xx, this.kind = Hx, this.position = Ox, this.alive = rx, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = Hx, this.range = "enemy" === Hx ? 48 : 64, this.limit = 12
      }
      fW(xx) {
        if ("enemy" !== this.kind || this.alive(xx.ih)) return this.position(xx.ih)
      }
      getPoints() {
        const xx = [];
        for (const rx of this.map.getEntities()) {
          if (rx.kind !== this.kind || "enemy" === this.kind && !this.alive(rx.compassEntityId)) continue;
          const Kx = this.position(rx.compassEntityId);
          var Hx, Ox;
          if (Kx) xx.push({
            id: `${this.kind}:${rx.compassEntityId}`,
            ih: rx.compassEntityId,
            kind: this.kind,
            icon: null !== (Hx = rx.icon) && void 0 !== Hx ? Hx : rx.npcSkin ? `npc_${rx.npcSkin}` : this.kind,
            displayName: rx.displayName,
            position: Kx,
            nameKey: null !== (Ox = rx.nameKey) && void 0 !== Ox ? Ox : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return xx
      }
    }
    class Nx {
      constructor(xx) {
        this.map = xx, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const xx = this.map.getSnapshot().map;
        return !xx || xx.insideDungeon ? [] : xx.portals.map((xx => {
          var Hx;
          return {
            id: "portal:" + xx.id,
            kind: "portal",
            position: xx.position,
            nameKey: null !== (Hx = xx.nameKey) && void 0 !== Hx ? Hx : "skyblockGame:compassUnvisitedZone",
            icon: xx.visited ? "dungeons" === xx.destination ? "portal_orange" : "portal" : "unknown",
            colour: xx.colour
          }
        }))
      }
    }
    class Ax {
      constructor(xx) {
        this.target = xx, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const xx = this.target();
        return xx ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: xx.position,
          nameKey: xx.nameKey
        }] : []
      }
    }

    function fx(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xx.position;
      const Kx = rx[0] - Hx[0],
        hx = rx[2] - Hx[2];
      return {
        ...xx,
        position: rx,
        offset: ox.b.computeShortestRotation(Ox, (0, ox.Eb)([Kx, 0, hx])),
        distance: Math.hypot(Kx, rx[1] - Hx[1], hx)
      }
    }
    let Tx;

    function ax(xx, Hx) {
      var Ox;
      return (null === (Ox = Tx) || void 0 === Ox ? void 0 : Ox.locale) !== Hx && (Tx = {
        locale: Hx,
        near: new Intl.NumberFormat(Hx, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(Hx, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (xx < 10 ? Tx.near : Tx.far).format(xx)
    }
    class Px {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(xx) {
        return this.providers.set(xx.id, xx), this.refreshAt = 0, () => {
          this.providers.get(xx.id) === xx && (this.providers.delete(xx.id), this.refreshAt = 0)
        }
      }
      frame(xx, Hx, Ox) {
        if (Ox >= this.refreshAt) {
          this.refreshAt = Ox + 200, this.candidates = [];
          for (const Hx of this.providers.values()) {
            if (!Hx.enabled) continue;
            const Ox = Hx.getPoints().map((Hx => {
              const Ox = Hx.position;
              return {
                point: Hx,
                distance: Math.hypot(Ox[0] - xx[0], Ox[1] - xx[1], Ox[2] - xx[2])
              }
            })).filter((xx => xx.distance <= Hx.range)).sort(((xx, Hx) => xx.distance - Hx.distance)).slice(0, Hx.limit);
            for (const {
                point: xx
              }
              of Ox) this.candidates.push({
              provider: Hx,
              point: xx
            })
          }
        }
        const rx = [];
        for (const {
            point: Kx,
            provider: hx
          }
          of this.candidates) {
          if (!hx.enabled) continue;
          const Ox = hx.fW ? hx.fW(Kx) : Kx.position;
          if (Ox) {
            const hx = fx(Kx, xx, Hx, Ox);
            Math.abs(hx.offset) <= ix && rx.push(hx)
          }
        }
        return rx
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var zx = Ox(3667),
      Wx = Ox(64);
    const Yx = [{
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
      Fx = Yx.length;

    function ux(xx) {
      return xx >= Fx ? 1 : xx + 1
    }
    const dx = "skyblockQuests",
      Gx = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      bx = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function Mx(xx) {
      let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const Ox = Math.max(0, Math.floor(xx)),
        rx = Math.floor(Ox % 1e3 / 100),
        Kx = Math.floor(Ox / 1e3),
        hx = Kx % 60,
        cx = Math.floor(Kx / 60),
        Jx = cx % 60,
        tx = Math.floor(cx / 60),
        Sx = xx => xx < 10 ? `0${xx}` : String(xx),
        Dx = Hx ? `.${rx}` : "";
      return tx > 0 ? `${tx}:${Sx(Jx)}:${Sx(hx)}${Dx}` : `${Jx}:${Sx(hx)}${Dx}`
    }
    const Qx = "devquests",
      mx = "none",
      sx = {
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
      nx = "Compressed Messy Stone",
      lx = {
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
      ex = ["Stone", "Diorite", "Andesite", "Granite"],
      px = new Set(ex),
      Ex = (Object.keys(lx), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const Rx = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function Ux(xx, Hx) {
      const Ox = Math.floor(5 * xx / (2 * Hx + 1));
      return Math.min(4, Math.max(0, Ox))
    }
    var qx = Ox(1419);
    var Lx = Ox(38714);
    var Vx = Ox(3663),
      wx = Ox(21),
      Bx = Ox(10360);
    const Zx = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      gx = 1e3;

    function Cx(xx) {
      return Math.max(0, xx)
    }

    function kx(xx) {
      return 1 + .01 * Cx(xx)
    }

    function yx(xx) {
      return 1 + .005 * Cx(xx)
    }

    function vx(xx) {
      return 1 + .005 * Cx(xx)
    }

    function xH(xx) {
      return .01 * Cx(xx)
    }

    function HH(xx) {
      return 150 / (150 + Cx(xx))
    }

    function OH(xx) {
      return 1 + .002 * Cx(xx)
    }

    function rH(xx) {
      return Math.round(10 * xx) / 10
    }

    function KH(xx, Hx) {
      switch (xx) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: rH(100 * (yx(Hx) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: rH(100 * (kx(Hx) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: rH(100 * (vx(Hx) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: rH(100 * xH(Hx))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: rH(100 * (1 - HH(Hx)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: rH(100 * (OH(Hx) - 1))
          }
      }
    }

    function hH(xx) {
      return "farming" === xx ? 200 : 100
    }

    function cH(xx, Hx) {
      if (!Number.isSafeInteger(xx) || xx < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const Ox = hH(Hx),
        rx = xx => function(xx, Hx) {
          return hH(xx) * Hx * (Hx + 1) / 2
        }(Hx, xx);
      let Kx = Math.min(gx, Math.floor((Math.sqrt(8 * xx / Ox + 1) - 1) / 2));
      return Kx < gx && rx(Kx + 1) <= xx ? Kx++ : rx(Kx) > xx && Kx--, {
        totalXp: xx,
        level: Kx,
        xpIntoLevel: xx - rx(Kx),
        xpForNextLevel: Kx === gx ? null : Ox * (Kx + 1)
      }
    }
    const JH = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function tH(xx) {
      return JH.has(xx)
    }
    const SH = new Set(ox.sb);

    function DH(xx) {
      return SH.has(xx)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const oH = {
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
      iH = {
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
      XH = {
        ...iH,
        ...Object.fromEntries(Object.entries(Ex).map((xx => {
          let [Hx, Ox] = xx;
          return [Hx, 9 * iH[Ox]]
        })))
      },
      IH = {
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
      jH = {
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
    const NH = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      AH = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function fH(xx) {
      return `rgb(${AH[xx].join(", ")})`
    }

    function TH(xx, Hx, Ox) {
      if (!Ox) return xx(Hx);
      const rx = {};
      for (const [Kx, hx] of Object.entries(Ox)) rx[Kx] = "string" === typeof hx ? hx : xx(hx.translationKey);
      return xx(Hx, rx)
    }
    class aH {
      constructor(xx, Hx) {
        this.now = xx, this.getJournal = Hx, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.UJ = !1, this.onShown = () => {}
      }
      enqueue(xx) {
        const Hx = PH(xx);
        if (Hx) this.pending.push(xx);
        else {
          const Hx = this.pending.findIndex(PH);
          this.pending.splice(-1 === Hx ? this.pending.length : Hx, 0, xx)
        }
        return (null === this.current || null !== this.followUp && !Hx) && (this.advance(), !0)
      }
      setHeld(xx) {
        return this.UJ = xx, !xx && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      xi() {
        const xx = this.getJournal(),
          Hx = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === Hx ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === Hx || void 0 === Hx ? void 0 : Hx.kind) && xx && xx.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === Hx || void 0 === Hx ? void 0 : Hx.kind)) {
          const xx = this.findFollowUp(this.current);
          if ("step" !== (null === xx || void 0 === xx ? void 0 : xx.kind) || xx.questId !== Hx.questId || xx.step.id !== Hx.step.id) return this.showFollowUp(xx, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(xx, Hx, Ox) {
        var rx, Kx, hx, cx;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, xx, Ox);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, xx);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, xx, Hx);
        const {
          questCompletionKind: Jx,
          questCompletionNameKey: tx
        } = this.current, Sx = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, Dx = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, ox = "step" === (null === (rx = this.followUp) || void 0 === rx ? void 0 : rx.kind) ? this.followUp : null, ix = "explore" === (null === (Kx = this.followUp) || void 0 === Kx ? void 0 : Kx.kind);
        let Xx;
        return Xx = ix ? xx("skyblockGame:questExploreTitle") : null !== ox ? "quest" === Jx ? xx("skyblockGame:questNextQuestTitle", {
          quest: xx(ox.questNameKey)
        }) : xx("skyblockGame:questNextStepTitle") : xx("started" === Jx ? "skyblockGame:questStartedTitle" : "quest" === Jx ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? Jx : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: Xx,
          name: ix ? Hx("skyblockGame:questExploreName") : null !== ox ? TH(Hx, ox.step.nameKey, ox.step.nameParams) : TH(Hx, tx, Sx),
          description: ix ? Hx("skyblockGame:questExploreDescription") : null === ox ? null : TH(Hx, ox.step.descriptionKey, ox.step.descriptionParams),
          reward: null === this.followUp && Dx > 0 ? Hx("skyblockGame:questCoinRewardSuffix", {
            amount: Dx.toLocaleString(Ox)
          }) : null,
          iconItem: null !== (hx = null === ox || void 0 === ox ? void 0 : ox.step.questIconItem) && void 0 !== hx ? hx : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== ox && (null === (cx = this.getJournal()) || void 0 === cx ? void 0 : cx.trackedQuestId) === ox.questId ? ox.step.nameKey : null
        }
      }
      getSkillLevelView(xx, Hx, Ox) {
        let {
          skill: rx,
          beforeLevel: Kx,
          level: hx
        } = xx;
        const cx = KH(rx, Kx),
          Jx = KH(rx, hx);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: Hx(`skyblockGame:${rx}`),
          name: Hx("skyblockGame:skillLevelUp", {
            to: hx.toLocaleString(Ox)
          }),
          description: cx.percent === Jx.percent ? null : Hx(`${Jx.translationKey}Change`, {
            before: cx.percent.toLocaleString(Ox),
            after: Jx.percent.toLocaleString(Ox)
          }),
          reward: null,
          iconItem: NH[rx],
          accent: fH(rx),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(xx, Hx) {
        let {
          landmarkNameKey: Ox
        } = xx;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: Hx("skyblockGame:landmarkDiscovered"),
          name: Hx(Ox),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(xx, Hx, Ox) {
        let {
          titleKey: rx,
          textKey: Kx,
          params: hx = {},
          nameKeys: cx = {},
          iconItem: Jx = null
        } = xx;
        const tx = {
          ...hx
        };
        for (const [Sx, Dx] of Object.entries(cx)) tx[Sx] = Hx(Dx);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: Hx(rx),
          name: Ox(Kx, tx),
          description: null,
          reward: null,
          iconItem: Jx,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var xx;
        if (null !== this.followUp) return 5600;
        switch (null === (xx = this.current) || void 0 === xx ? void 0 : xx.questCompletionKind) {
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
      showFollowUp(xx, Hx) {
        null === xx || this.UJ ? this.advance() : (this.followUp = xx, this.token++, this.shownAt = this.now(), this.expiresAt = null !== Hx && void 0 !== Hx ? Hx : this.shownAt + this.durationMs())
      }
      findFollowUp(xx) {
        var Hx;
        const Ox = this.getJournal();
        if (!Ox || this.hasPendingQuestPopup() || PH(xx)) return null;
        const rx = "started" === xx.questCompletionKind ? Ox.active.some((Hx => Hx.id === xx.questCompletionQuestId)) : "quest" === xx.questCompletionKind ? Ox.completed.some((Hx => Hx.id === xx.questCompletionQuestId)) : [...Ox.active, ...Ox.completed].some((Hx => Hx.id === xx.questCompletionQuestId && Hx.subquests.some((Hx => Hx.id === xx.questCompletionStepId && "completed" === Hx.status))));
        if (!rx) return null;
        if ("quest" === xx.questCompletionKind && 0 === Ox.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const Kx = Ox.active.find((xx => xx.id === Ox.trackedQuestId)),
          hx = null !== (Hx = null === Kx || void 0 === Kx ? void 0 : Kx.subquests.find((xx => "ready" === xx.status))) && void 0 !== Hx ? Hx : null === Kx || void 0 === Kx ? void 0 : Kx.subquests.find((xx => "active" === xx.status));
        return hx ? {
          kind: "step",
          questId: Kx.id,
          questNameKey: Kx.nameKey,
          step: hx
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((xx => !PH(xx)))
      }
      advance() {
        var xx;
        this.current = this.UJ ? null : null !== (xx = this.pending.shift()) && void 0 !== xx ? xx : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function PH(xx) {
      return zH(xx.questCompletionKind)
    }

    function zH(xx) {
      return "skillLevel" === xx || "landmark" === xx || "npcNote" === xx
    }
    var WH = Ox(40902),
      YH = Ox(40904),
      FH = Ox(40866),
      uH = Ox(3250);
    const dH = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function GH(xx) {
      const Hx = new uH.g(xx);
      return {
        radius: 45,
        squareness: 3,
        wobbles: dH.map((xx => {
          let {
            lobes: Ox,
            amount: rx
          } = xx;
          return {
            lobes: Ox[Math.floor(Hx.next() * Ox.length)],
            amount: rx[0] + Hx.next() * (rx[1] - rx[0]),
            phase: 2 * Hx.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function bH(xx) {
      let {
        radius: Hx,
        squareness: Ox,
        wobbles: rx,
        samples: Kx
      } = xx;
      const hx = [];
      for (let cx = 0; cx < Kx; cx++) {
        const xx = 2 * Math.PI * cx / Kx,
          Jx = Math.cos(xx),
          tx = Math.sin(xx),
          Sx = Hx * (Math.abs(Jx) ** Ox + Math.abs(tx) ** Ox) ** (-1 / Ox) * rx.reduce(((Hx, Ox) => {
            let {
              lobes: rx,
              amount: Kx,
              phase: hx
            } = Ox;
            return Hx + Kx * Math.sin(rx * xx + hx)
          }), 1);
        hx.push(`${(50+Sx*Jx).toFixed(2)} ${(50+Sx*tx).toFixed(2)}`)
      }
      return `M${hx.join("L")}Z`
    }
    const MH = ".InGameHeaderContainer, .TopRightElementsLeft > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class QH {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.wI = !1, this.mountCompass = xx => {
          var Hx;
          if (null === (Hx = this.stopLayout) || void 0 === Hx || Hx.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !xx || this.wI) return;
          const Ox = xx.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: xx,
            track: Ox,
            label: xx.querySelector(".SkyblockCompassLabel")
          }, Ox.replaceChildren();
          for (let Kx = 0; Kx < 4; Kx++) {
            const xx = document.createElement("span");
            xx.className = "SkyblockCompassCardinal", Ox.appendChild(xx), this.cardinals.push(xx)
          }
          const rx = (0, FH.d)(MH, [xx], this.layout);
          this.stopLayout = () => {
            rx(), Ox.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = xx => {
          this.terrain = this.wI ? null : xx, this.render(this.frame)
        }, this.mountMinimapSearchArea = xx => {
          this.mountSearchArea("minimap", xx)
        }, this.mountMapSearchArea = xx => {
          this.mountSearchArea("map", xx)
        }, this.mountPlayer = xx => {
          this.player = this.wI ? null : xx, this.render(this.frame)
        }, this.mountWaypoint = xx => {
          var Hx, Ox;
          if (null === (Hx = this.stopWaypoint) || void 0 === Hx || Hx.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !xx || this.wI) return;
          const rx = xx.querySelector(".SkyblockQuestWaypointMarker");
          rx.replaceChildren((0, YH.d)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: xx,
            marker: rx,
            clip: xx.querySelector(".SkyblockQuestWaypointTextClip"),
            text: xx.querySelector(".SkyblockQuestWaypointText"),
            label: xx.querySelector(".SkyblockQuestWaypointLabel"),
            distance: xx.querySelector(".SkyblockQuestWaypointDistance"),
            hint: xx.querySelector(".SkyblockQuestWaypointHint")
          };
          const Kx = () => {
              this.waypointMarkerSize = {
                width: rx.offsetWidth,
                height: rx.offsetHeight
              }, this.waypointInset = {
                x: rx.offsetWidth / 2 + 8,
                top: rx.offsetHeight + 8,
                bottom: 8
              }
            },
            hx = new ResizeObserver((() => {
              Kx(), this.render(this.frame)
            }));
          hx.observe(rx, {
            box: "border-box"
          });
          const cx = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", cx), null === (Ox = window.visualViewport) || void 0 === Ox || Ox.addEventListener("resize", cx), this.stopWaypoint = () => {
            var xx;
            hx.disconnect(), window.removeEventListener("resize", cx), null === (xx = window.visualViewport) || void 0 === xx || xx.removeEventListener("resize", cx)
          }, cx(), Kx(), this.render(this.frame)
        }, this.mountWaypointOrigin = xx => {
          var Hx;
          if (null === (Hx = this.stopWaypointOrigin) || void 0 === Hx || Hx.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = xx && !this.wI ? Number(xx.dataset.notificationToken) : null, xx && !this.wI && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            const Hx = {
              nameKey: xx.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = Hx;
            const Ox = () => {
                const Ox = xx.getBoundingClientRect();
                Hx.x = (Ox.left + Ox.width / 2) / window.innerWidth * 100, Hx.y = (Ox.top + Ox.height / 2) / window.innerHeight * 100
              },
              rx = new ResizeObserver(Ox);
            rx.observe(xx.parentElement), rx.observe(xx), window.addEventListener("resize", Ox), this.stopWaypointOrigin = () => {
              rx.disconnect(), window.removeEventListener("resize", Ox)
            }, Ox()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const xx = this.compass.root,
            Hx = getComputedStyle(xx),
            Ox = getComputedStyle(document.documentElement),
            rx = parseFloat(Ox.fontSize),
            Kx = parseFloat(Hx.getPropertyValue("--compass-icon-size")) * rx,
            hx = "1" === Hx.getPropertyValue("--compass-fit-top").trim(),
            cx = hx ? 1 : 8,
            Jx = Array.from(document.querySelectorAll(MH), (xx => {
              var Hx;
              return (null !== (Hx = xx.querySelector(".MiddleTextTop")) && void 0 !== Hx ? Hx : xx).getBoundingClientRect()
            })).filter((xx => xx.width > 0 && xx.height > 0));
          let tx = (parseFloat(Ox.getPropertyValue("--notchTop")) || 0) + cx,
            Sx = "";
          if (hx) {
            const Hx = window.innerWidth / 2,
              Ox = xx.getBoundingClientRect().height,
              hx = [tx, ...Jx.map((xx => Math.max(tx, xx.bottom + cx)))].sort(((xx, Hx) => xx - Hx));
            for (const xx of hx) {
              let hx = Hx - 8;
              for (const rx of Jx) rx.bottom + cx <= xx || rx.top >= xx + Ox + cx || (hx = Math.min(hx, rx.right <= Hx ? Hx - rx.right - 8 : rx.left - Hx - 8));
              const Dx = 2 * hx - Kx;
              if (Dx >= 16 * rx) {
                Sx = `${Dx}px`, tx = xx;
                break
              }
            }
          }
          xx.style.maxWidth !== Sx && (xx.style.maxWidth = Sx);
          const Dx = xx.getBoundingClientRect(),
            ox = this.compassSize.trackHalfWidth;
          if (Dx.width > 0) {
            const xx = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: xx.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * Kx / xx.width
          }
          if (!Sx)
            for (const ix of Jx) ix.right > Dx.left - 8 && ix.left < Dx.right + 8 && (tx = Math.max(tx, ix.bottom + cx));
          xx.style.top = `${tx}px`, this.compassSize.trackHalfWidth !== ox && this.render(this.frame)
        }
      }
      mountSearchArea(xx, Hx) {
        this.searchAreas[xx] = this.wI ? null : Hx, this.render(this.frame)
      }
      render(xx) {
        if (this.wI) return;
        if (this.frame = xx, this.compass && (mH(this.compass.root, !xx), xx)) {
          const Hx = this.compassSize.trackHalfWidth / 50;
          xx.compass.cardinals.forEach(((xx, Ox) => {
            const rx = this.cardinals[Ox];
            rx.textContent !== xx.name && (rx.textContent = xx.name), mH(rx, xx.hidden), rx.style.translate = xx.left * Hx + "px"
          }));
          const Ox = new Set;
          xx.compass.markers.forEach(((rx, Kx) => {
            var hx;
            Ox.add(rx.id);
            let cx = this.markers.get(rx.id);
            cx || (cx = document.createElement("span"), cx.className = "SkyblockCompassMarker", this.markers.set(rx.id, cx), this.compass.track.appendChild(cx)), cx.dataset.icon !== rx.icon && (cx.dataset.icon = rx.icon, cx.replaceChildren((0, YH.d)(rx.icon))), cx.style.color = null !== (hx = rx.colour) && void 0 !== hx ? hx : "", cx.style.translate = rx.left * Hx + "px", cx.style.zIndex = String(xx.compass.markers.length - Kx), cx.title !== rx.name && (cx.title = rx.name)
          }));
          for (const [xx, rx] of this.markers) Ox.has(xx) || (rx.remove(), this.markers.delete(xx));
          this.compass.label.textContent !== xx.compass.label && (this.compass.label.textContent = xx.compass.label)
        }
        this.terrain && (mH(this.terrain, !(null !== xx && void 0 !== xx && xx.minimap)), null !== xx && void 0 !== xx && xx.minimap && (this.terrain.style.transform = xx.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", xx.minimap.iconRotation)));
        const Hx = null === xx || void 0 === xx ? void 0 : xx.searchArea;
        for (const Ox of [this.searchAreas.minimap, this.searchAreas.map])
          if (Ox && (mH(Ox, !Hx), Hx)) {
            if (this.searchAreaPath.seed !== Hx.shapeSeed && (this.searchAreaPath = {
                seed: Hx.shapeSeed,
                d: bH(GH(Hx.shapeSeed))
              }), Ox.dataset.shapeSeed !== Hx.shapeSeed) {
              Ox.dataset.shapeSeed = Hx.shapeSeed;
              for (const xx of Ox.querySelectorAll("path")) xx.setAttribute("d", this.searchAreaPath.d)
            }
            Ox.style.left = `${Hx.left}%`, Ox.style.top = `${Hx.top}%`, Ox.style.width = `${Hx.width}%`, Ox.style.height = `${Hx.height}%`
          } if (this.player && (mH(this.player, !(null !== xx && void 0 !== xx && xx.player) || xx.player.hidden), null !== xx && void 0 !== xx && xx.player && (this.player.style.left = `${xx.player.left}%`, this.player.style.top = `${xx.player.top}%`, this.player.style.setProperty("--map-player-rotation", xx.player.rotation))), this.waypoint) {
          const {
            root: Hx,
            marker: Ox,
            clip: rx,
            text: Kx,
            label: hx,
            distance: cx,
            hint: Jx
          } = this.waypoint, tx = !(null !== xx && void 0 !== xx && xx.waypoint) || null !== xx.waypoint.popupToken && xx.waypoint.popupToken !== this.waypointOriginToken;
          mH(Hx, tx);
          let Sx = 1;
          const Dx = this.waypointLaunch;
          if (!tx && Dx && xx.waypoint.nameKey === Dx.nameKey) {
            const xx = performance.now();
            Dx.startedAt ??= xx, Sx = Math.min(1, Math.max(0, (xx - Dx.startedAt - 450) / 1e3)), Ox.style.opacity = String(Math.min(1, (xx - Dx.startedAt) / 150)), 1 === Sx && (this.waypointLaunch = null)
          } else Ox.style.opacity = "", Dx && null !== Dx.startedAt && (this.waypointLaunch = null);
          if (Hx.classList.toggle("Launching", Sx < 1), null !== xx && void 0 !== xx && xx.waypoint) {
            const Hx = this.waypointInset,
              tx = "quest_talk" === xx.waypoint.markerIcon ? function(xx, Hx, Ox) {
                if (!xx.text || null === xx.blockHeight || 0 === xx.nearness) return xx;
                const rx = xx.blockHeight / 100 * Ox.height,
                  Kx = -xx.nearness * (sH * rx + Hx.width / 2),
                  hx = xx.nearness * (nH * rx + Hx.height / 2);
                return {
                  ...xx,
                  text: {
                    x: xx.text.x + Kx / Ox.width * 100,
                    y: xx.text.y + hx / Ox.height * 100
                  }
                }
              }(xx.waypoint, this.waypointMarkerSize, this.viewport) : xx.waypoint,
              ox = (0, WH.c)(tx, Hx, this.viewport),
              ix = Sx * Sx * (3 - 2 * Sx),
              Xx = Sx < 1 ? Dx.x + (ox.x - Dx.x) * ix : ox.x,
              Ix = Sx < 1 ? Dx.y + (ox.y - Dx.y) * ix : ox.y;
            Ox.style.translate = `${Xx}vw ${Ix}vh`, rx.style.clipPath = `inset(${Hx.top}px ${Hx.x}px ${Hx.bottom}px)`, mH(Kx, Sx < 1 || !xx.waypoint.text), Kx.style.opacity = String(1 - xx.waypoint.nearness), xx.waypoint.text && (Kx.style.translate = `${xx.waypoint.text.x}vw ${xx.waypoint.text.y}vh`), hx.textContent !== xx.waypoint.name && (hx.textContent = xx.waypoint.name), this.markerIcon !== xx.waypoint.markerIcon && (this.markerIcon = xx.waypoint.markerIcon, Ox.replaceChildren((0, YH.d)(this.markerIcon))), cx.textContent !== xx.waypoint.distance && (cx.textContent = xx.waypoint.distance), mH(Jx, null === xx.waypoint.hint), null !== xx.waypoint.hint && Jx.textContent !== xx.waypoint.hint && (Jx.textContent = xx.waypoint.hint)
          }
        }
      }
      dispose() {
        var xx, Hx;
        this.mountWaypointOrigin(null), this.render(null), null === (xx = this.stopLayout) || void 0 === xx || xx.call(this), this.stopLayout = null, null === (Hx = this.stopWaypoint) || void 0 === Hx || Hx.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.wI = !0
      }
    }

    function mH(xx, Hx) {
      xx.hidden !== Hx && (xx.hidden = Hx)
    }
    const sH = .55,
      nH = .6;
    var lH = Ox(40891);
    const eH = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class pH {
      constructor(xx, Hx, Ox, rx) {
        this.map = xx, this.quests = Hx, this.compass = Ox, this.display = new QH, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.wI = !1, this.snapshot = null, this.texts = new Map, this.translate = rx
      }
      setTranslator(xx, Hx) {
        this.translate = xx, this.locale = Hx, this.metresFormat = new Intl.NumberFormat(Hx), this.texts.clear()
      }
      translateCached(xx, Hx) {
        const Ox = void 0 === Hx ? xx : `${xx} ${Hx}`;
        let rx = this.texts.get(Ox);
        return void 0 === rx && (this.texts.size >= 500 && this.texts.clear(), rx = this.translate(xx, void 0 === Hx ? void 0 : {
          distance: Hx
        }), this.texts.set(Ox, rx)), rx
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(xx, Hx, Ox) {
        if (this.wI) return;
        if (!xx) return this.snapshot = null, void this.display.render(null);
        const rx = this.map.getSnapshot().map,
          hx = Ox.cameraHeading,
          cx = {
            ...this.display.compassSize,
            tanHalfFovX: Ox.tanHalfFovX,
            pitch: Ox.cameraPitch
          },
          Jx = [];
        if (rx)
          for (const Kx of this.compass.frame(xx, hx, Hx)) {
            const xx = Xx(Kx.offset, cx);
            null !== xx && Jx.push({
              ...Kx,
              left: xx
            })
          }
        const tx = function(xx, Hx) {
            const Ox = [],
              rx = xx => "quest" === xx.kind ? xx.distance - 1 : xx.distance,
              Kx = [...xx].sort(((xx, Hx) => rx(xx) - rx(Hx) || xx.id.localeCompare(Hx.id)));
            for (const hx of Kx) {
              let xx = !1;
              if ("quest" !== hx.kind)
                for (const rx of Ox)
                  if (Math.abs(rx.left - hx.left) < Hx) {
                    xx = !0;
                    break
                  } xx || Ox.push(hx)
            }
            return Ox
          }(Jx, this.display.compassSpacing),
          Sx = function(xx) {
            let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              Ox = null;
            for (const rx of xx) Math.abs(rx.offset) <= Hx && (!Ox || rx.distance < Ox.distance || rx.distance === Ox.distance && Math.abs(rx.offset) < Math.abs(Ox.offset)) && (Ox = rx);
            return Ox
          }(tx),
          Dx = xx => {
            var Hx;
            return null !== (Hx = xx.displayName) && void 0 !== Hx ? Hx : this.translateCached(xx.nameKey)
          },
          ix = {
            compass: {
              markers: tx.map((xx => ({
                id: xx.id,
                icon: xx.icon,
                colour: xx.colour,
                name: Dx(xx),
                left: xx.left
              }))),
              cardinals: lH.e.map((xx => {
                let {
                  name: Hx,
                  bearing: Ox
                } = xx;
                const rx = Xx(ox.b.computeShortestRotation(hx, Ox), cx);
                return {
                  name: Hx,
                  left: null !== rx && void 0 !== rx ? rx : 0,
                  hidden: null === rx
                }
              })),
              label: Sx ? `${Dx(Sx)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",ax(Sx.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== rx && void 0 !== rx && rx.background) {
          const Hx = xx[0] - rx.mapOrigin[0],
            Ox = xx[2] - rx.mapOrigin[2],
            {
              rotation: cx,
              transform: Jx
            } = (0, Kx.h)(Hx, Ox, hx, rx.background.bounds);
          ix.minimap = {
            transform: Jx,
            iconRotation: -cx + "rad"
          };
          const [tx, Sx] = (0, Kx.e)(Hx, Ox, rx.background.bounds);
          ix.player = {
            left: tx,
            top: Sx,
            hidden: tx < 0 || Sx < 0 || tx > 100 || Sx > 100,
            rotation: -cx + "rad"
          }
        }
        const {
          waypoint: Ix
        } = this.quests.getSnapshot();
        if ("search" === (null === Ix || void 0 === Ix ? void 0 : Ix.questMarkerIcon) && null !== rx && void 0 !== rx && rx.background) {
          const {
            bounds: xx
          } = rx.background, [Hx, Ox] = (0, Kx.e)(Ix.position[0] - rx.mapOrigin[0], Ix.position[2] - rx.mapOrigin[2], xx);
          ix.searchArea = {
            left: Hx,
            top: Ox,
            width: 6400 / (xx.mapMaxX - xx.mapMinX),
            height: 6400 / (xx.mapMaxZ - xx.mapMinZ),
            shapeSeed: Ix.nameKey
          }
        }
        const jx = this.quests.getNotificationSnapshot(),
          Nx = "completion" === (null === jx || void 0 === jx ? void 0 : jx.phase) && !zH(jx.kind);
        if (Ix && !Nx) {
          const Hx = Math.hypot(...Ix.position.map(((Hx, Ox) => Hx - xx[Ox]))),
            rx = Math.round(Hx),
            Kx = "talk" === Ix.questMarkerIcon ? Math.min(1, Math.max(0, (10 - Hx) / 5)) : 0,
            hx = Ox.projectWorldPosToViewport(Ix.position),
            cx = hx && Ox.projectWorldPosToViewport([Ix.position[0], Ix.position[1] - 1, Ix.position[2]]);
          ix.waypoint = {
            ...Ox.projectWorldPosToScreenPos(Ix.position),
            text: hx,
            nearness: Kx * Kx * (3 - 2 * Kx),
            blockHeight: hx && cx ? cx.y - hx.y : null,
            name: this.translateCached(Ix.nameKey),
            nameKey: Ix.nameKey,
            markerIcon: Ix.questMarkerIcon ? eH[Ix.questMarkerIcon] : "quest",
            popupToken: (null === jx || void 0 === jx ? void 0 : jx.waypointNameKey) === Ix.nameKey ? jx.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(rx)),
            hint: "search" === Ix.questMarkerIcon && Math.hypot(Ix.position[0] - xx[0], Ix.position[2] - xx[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = ix, this.display.render(ix)
      }
      dispose() {
        this.wI = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const EH = "skyblockSkillsView";
    class RH extends tx {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Ox = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xx => xx,
          rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          Kx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : xx => xx;
        super(xx, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = Hx, this.translate = Ox, this.locale = rx, this.itemName = Kx, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = xx => {
          this.selected = xx, this.emit()
        }
      }
      setTranslator(xx, Hx, Ox) {
        this.translate = xx, this.locale = Hx, this.itemName = Ox, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(xx) {
        let Hx = this.skillText.get(xx);
        return Hx || (Hx = {
          label: this.translate(`skyblockGame:${xx}`),
          description: this.translate(`skyblockGame:${xx}Description`)
        }, this.skillText.set(xx, Hx)), Hx
      }
      sources(xx) {
        if ("mining" === xx || "fishing" === xx) return this.buildSources(xx);
        let Hx = this.sourceText.get(xx);
        return Hx || (Hx = this.buildSources(xx), this.sourceText.set(xx, Hx)), Hx
      }
      buildSources(xx) {
        const Hx = this.translate;
        return "exploration" === xx ? [Hx("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), Hx("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === xx ? [Hx("skyblockGame:logSource", {
          xp: this.number(oH["Maple Log"])
        })] : "combat" === xx ? [Hx("skyblockGame:creatureKillSource"), Hx("skyblockGame:noEnvironmentalXp")] : "farming" === xx ? [Hx("skyblockGame:cropSource", {
          xp: this.number(IH["Wheat|FreshlyGrown"])
        }), Hx("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), Hx("skyblockGame:noYoungCropXp")] : Object.entries("mining" === xx ? XH : jH).map((xx => {
          let [Ox, rx] = xx;
          return Hx("skyblockGame:itemXpSource", {
            item: this.itemName(Ox),
            xp: this.number(rx)
          })
        }))
      }
      number(xx) {
        return xx.toLocaleString(this.locale)
      }
      benefit(xx, Hx) {
        const Ox = KH(xx, Hx);
        return this.translate(Ox.translationKey, {
          bonus: this.number(Ox.percent)
        })
      }
      ko(xx) {
        if (!this.wI) {
          if ("snapshot" === xx.kind) this.progress = xx.progress, this.pending.clear(), this.recent = null;
          else if ("award" === xx.kind && this.progress) {
            const {
              award: Hx
            } = xx;
            this.progress = {
              ...this.progress,
              [Hx.skill]: Hx.after
            };
            for (const [xx, rx] of this.pending) rx.skill === Hx.skill && this.pending.delete(xx);
            const Ox = Hx.after.level > Hx.before.level;
            this.recordGain(Hx.skill, Hx.amount, Ox ? ++this.nextLevelUpToken : null), Ox && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: Hx.skill,
              beforeLevel: Hx.before.level,
              level: Hx.after.level
            })
          } else {
            if ("rejectBlock" === xx.kind) return void this.rejectBlock(xx.position);
            if ("open" === xx.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(xx, Hx, Ox) {
        if (!this.progress || this.wI || Ox) return;
        const rx = function(xx, Hx) {
          const Ox = xx.split("|")[0];
          return "Air" === Hx || Hx === `Barkless ${xx}` ? Object.hasOwn(oH, Ox) ? {
            skill: "foraging",
            amount: oH[Ox]
          } : "Air" !== Hx ? null : Object.hasOwn(XH, xx) ? {
            skill: "mining",
            amount: XH[xx]
          } : tH(xx) ? {
            skill: "farming",
            amount: 10
          } : DH(xx) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(IH, xx) ? {
            skill: "farming",
            amount: IH[xx]
          } : Object.hasOwn(lx, xx) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(Hx, "Air");
        if (!rx) return;
        const Kx = xx.join(",");
        if (this.pending.has(Kx)) return;
        const hx = this.predictedProgress(rx.skill).totalXp + rx.amount;
        Number.isSafeInteger(hx) && (this.pending.set(Kx, {
          ...rx,
          expires: this.now() + 2e3
        }), this.recordGain(rx.skill, 0), this.emit())
      }
      rejectBlock(xx) {
        this.pending.delete(xx.join(",")) && this.emit()
      }
      xi() {
        if (this.wI) return;
        let xx = !1;
        for (const [Hx, Ox] of this.pending) Ox.expires <= this.now() && (this.pending.delete(Hx), xx = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, xx = !0), xx && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(xx, Hx) {
        var Ox, rx;
        let Kx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const hx = (null === (Ox = this.recent) || void 0 === Ox ? void 0 : Ox.skill) === xx && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          cx = (null === (rx = this.recent) || void 0 === rx ? void 0 : rx.skill) === xx && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: xx,
          confirmed: hx + Hx,
          expires: this.now() + 3e3,
          levelUpToken: null !== Kx && void 0 !== Kx ? Kx : cx
        }
      }
      pendingXp(xx) {
        let Hx = 0;
        for (const Ox of this.pending.values()) Ox.skill === xx && (Hx += Ox.amount);
        return Hx
      }
      predictedProgress(xx) {
        const Hx = this.progress[xx],
          Ox = this.pendingXp(xx);
        return Ox ? cH(Hx.totalXp + Ox, xx) : Hx
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var xx, Hx, Ox;
        const rx = this.progress ? Zx.map((xx => {
            const Hx = this.predictedProgress(xx);
            return {
              ...this.text(xx),
              icon: NH[xx],
              benefit: this.benefit(xx, Hx.level),
              sources: this.sources(xx),
              id: xx,
              selected: xx === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(Hx.level)
              }),
              xp: null === Hx.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(Hx.xpIntoLevel),
                target: this.number(Hx.xpForNextLevel)
              }),
              percent: null === Hx.xpForNextLevel ? 100 : Math.min(100, Hx.xpIntoLevel / Hx.xpForNextLevel * 100)
            }
          })) : [],
          Kx = rx.find((xx => {
            var Hx;
            return xx.id === (null === (Hx = this.recent) || void 0 === Hx ? void 0 : Hx.skill)
          })),
          hx = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: rx,
          detail: null !== (xx = rx.find((xx => xx.selected))) && void 0 !== xx ? xx : null,
          overallLevel: this.progress ? Zx.reduce(((xx, Hx) => xx + this.predictedProgress(Hx).level), 0) : null,
          hud: Kx && hx > 0 ? {
            skill: Kx,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(hx)
            }),
            levelUpToken: null !== (Hx = null === (Ox = this.recent) || void 0 === Ox ? void 0 : Ox.levelUpToken) && void 0 !== Hx ? Hx : null,
            colour: fH(Kx.id)
          } : null
        }
      }
    }
    const UH = Math.max(1600, 600, 950) + 400,
      qH = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      LH = "skyblockQuestsView",
      VH = "skyblockQuestNotificationView";
    class wH extends tx {
      constructor(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          cx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(xx, rx, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = Hx, this.translate = Ox, this.now = Kx, this.locale = hx, this.publishNotification = cx, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackAvailableAt = 0, this.waitingForTrack = !1, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var xx, Hx;
          this.selected = null !== (xx = null === (Hx = this.authoritative) || void 0 === Hx ? void 0 : Hx.trackedQuestId) && void 0 !== xx ? xx : null, this.show()
        }, this.select = xx => {
          this.selected = xx, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const xx = this.snapshot.detail;
          !this.wI && null !== xx && void 0 !== xx && xx.canTrack && this.now() >= this.trackAvailableAt && (this.trackAvailableAt = this.now() + 2500, this.waitingForTrack = !0, this.requestTracking(xx.id), this.emit())
        }, this.viewDialogue = () => {
          const xx = this.snapshot.detail;
          var Hx;
          xx && (null === (Hx = this.onViewDialogue) || void 0 === Hx || Hx.call(this, xx.id))
        }, this.notifications = new aH(Kx, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var xx, Hx;
        return null !== (xx = null === (Hx = this.authoritative) || void 0 === Hx ? void 0 : Hx.trackedQuestId) && void 0 !== xx ? xx : null
      }
      notify(xx) {
        !this.wI && this.notifications.enqueue(xx) && this.emitNotification()
      }
      setNotificationsHeld(xx) {
        (this.notifications.setHeld(xx) || xx) && this.emitNotification()
      }
      xi() {
        var xx, Hx;
        if (this.wI) return;
        this.notifications.xi() && this.emitNotification();
        let Ox = !1;
        this.trackAvailableAt && this.now() >= this.trackAvailableAt && (this.trackAvailableAt = 0, this.waitingForTrack = !1, Ox = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, Ox = !0);
        const rx = BH(this.authoritative);
        null !== rx && void 0 !== rx && null !== (xx = rx.questClock) && void 0 !== xx && xx.running && this.clockText(rx) !== (null === (Hx = this.snapshot.tracked) || void 0 === Hx ? void 0 : Hx.clock) && (Ox = !0), Ox && this.emit()
      }
      setTranslator(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = xx, this.locale = Hx, this.emitNotification(), this.emit()
      }
      ko(xx) {
        if (!this.wI)
          if ("completion" === xx.kind) this.notify(xx.questCompletion);
          else if ("landmark" === xx.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: xx.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === xx.kind) {
          var Hx, Ox, rx;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: xx.npcNoteTitleKey,
            textKey: xx.npcNoteTextKey,
            params: null !== (Hx = xx.npcNoteParams) && void 0 !== Hx ? Hx : {},
            nameKeys: null !== (Ox = xx.npcNoteNameKeys) && void 0 !== Ox ? Ox : {},
            iconItem: null !== (rx = xx.npcNoteIconItem) && void 0 !== rx ? rx : null
          })
        } else if ("open" === xx.kind) this.show();
        else if ("guidance" === xx.kind) this.waypoint = xx.waypoint, this.compassTarget = xx.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === xx.kind) {
          this.authoritative = xx.snapshot, this.notifications.xi() && this.emitNotification(), this.receivedAt = this.now(), this.waitingForTrack = !1;
          const Hx = this.trackedStepPulse;
          this.updateTrackedStepPulse(xx.snapshot), this.emit(), this.trackedStepPulse > Hx && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackAvailableAt = 0, this.waitingForTrack = !1, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.wI || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var xx;
        return null !== (xx = this.translateWithIcons) && void 0 !== xx ? xx : this.translate
      }
      clockText(xx) {
        const Hx = xx.questClock;
        if (!Hx) return null;
        const Ox = Hx.elapsedMs + (Hx.running ? this.now() - this.receivedAt : 0);
        return void 0 === Hx.countdownFromMs ? Mx(Ox, !1) : Mx(1e3 * Math.ceil(Math.max(0, Hx.countdownFromMs - Ox) / 1e3), !1)
      }
      updateTrackedStepPulse(xx) {
        var Hx, Ox, rx;
        const Kx = BH(xx);
        if (!Kx) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const hx = xx => Kx.subquests.filter((Hx => xx(Hx.status))).map((xx => xx.id)),
          cx = hx((xx => "completed" === xx || "skipped" === xx)),
          Jx = hx((xx => "locked" !== xx)),
          tx = (null === (Hx = this.trackedSteps) || void 0 === Hx ? void 0 : Hx.questId) === Kx.id && Kx.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (tx) {
          const xx = cx.filter((xx => !tx.finished.has(xx))),
            Hx = hx((xx => "active" === xx || "ready" === xx)).filter((xx => !tx.unlocked.has(xx)));
          xx.length > 0 && this.trackedStepPulse++, (xx.length > 0 || Hx.length > 0) && (this.trackedChange = {
            finished: new Set(xx),
            unlocked: new Set(Hx),
            expiresAt: this.now() + UH
          })
        } else {
          var Sx;
          this.trackedStepPulse = (null === (Sx = this.trackedSteps) || void 0 === Sx ? void 0 : Sx.questId) === Kx.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: Kx.id,
          progress: Kx.progress,
          finished: new Set([...null !== (Ox = null === tx || void 0 === tx ? void 0 : tx.finished) && void 0 !== Ox ? Ox : [], ...cx]),
          unlocked: new Set([...null !== (rx = null === tx || void 0 === tx ? void 0 : tx.unlocked) && void 0 !== rx ? rx : [], ...Jx])
        }
      }
      entry(xx, Hx) {
        var Ox, rx;
        const Kx = xx.id === (null === (Ox = this.authoritative) || void 0 === Ox ? void 0 : Ox.trackedQuestId),
          hx = this.now() < this.trackAvailableAt,
          cx = this.questTextTranslator(),
          Jx = xx.subquests.map((Hx => {
            var Ox, rx, hx, Jx, tx, Sx;
            const Dx = null !== (Ox = Hx.handInNpcName) && void 0 !== Ox ? Ox : xx.giverName,
              ox = this.translate("skyblockGame:progress", {
                current: Hx.progress.toLocaleString(this.locale),
                target: Hx.target.toLocaleString(this.locale)
              }),
              ix = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: Dx ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [Hx.status],
              Xx = "active" === Hx.status || "ready" === Hx.status;
            return {
              id: Hx.id,
              name: TH(cx, Hx.nameKey, Hx.nameParams),
              description: TH(cx, Hx.descriptionKey, Hx.descriptionParams),
              progress: ox,
              status: Hx.status,
              statusLabel: ix ? this.translate(ix, {
                npc: Dx
              }) : ox,
              iconItem: Xx && null !== (rx = Hx.questIconItem) && void 0 !== rx ? rx : null,
              barPercent: "active" === Hx.status && Hx.showsProgressBar ? Math.min(100, 100 * Hx.progress / Hx.target) : null,
              justFinished: Kx && null !== (hx = null === (Jx = this.trackedChange) || void 0 === Jx ? void 0 : Jx.finished.has(Hx.id)) && void 0 !== hx && hx,
              justUnlocked: Kx && null !== (tx = null === (Sx = this.trackedChange) || void 0 === Sx ? void 0 : Sx.unlocked.has(Hx.id)) && void 0 !== tx && tx
            }
          }));
        return {
          id: xx.id,
          name: TH(cx, xx.nameKey, xx.nameParams),
          description: TH(cx, xx.descriptionKey, xx.descriptionParams),
          progress: Hx ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: xx.progress.toLocaleString(this.locale),
            target: xx.target.toLocaleString(this.locale)
          }),
          completed: Hx,
          tracked: Kx,
          selected: xx.id === this.selected,
          canTrack: !Hx && !Kx && !hx,
          trackLabel: this.translate(Kx ? "skyblockGame:trackingQuest" : this.waitingForTrack ? "skyblockGame:updating" : hx ? "skyblockGame:pleaseWait" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== xx.id,
          subquests: Jx,
          focusStep: null !== (rx = Jx.find((xx => null !== xx.barPercent))) && void 0 !== rx ? rx : null,
          clock: this.clockText(xx)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx;
        const Dx = [...null !== (xx = null === (Hx = this.authoritative) || void 0 === Hx ? void 0 : Hx.active) && void 0 !== xx ? xx : [], ...null !== (Ox = null === (rx = this.authoritative) || void 0 === rx ? void 0 : rx.completed) && void 0 !== Ox ? Ox : []];
        var ox, ix, Xx, Ix;
        Dx.some((xx => xx.id === this.selected)) || (this.selected = null !== (ox = null !== (ix = null === (Xx = this.authoritative) || void 0 === Xx ? void 0 : Xx.trackedQuestId) && void 0 !== ix ? ix : null === (Ix = Dx[0]) || void 0 === Ix ? void 0 : Ix.id) && void 0 !== ox ? ox : null);
        const jx = null !== (Kx = null === (hx = this.authoritative) || void 0 === hx ? void 0 : hx.active.map((xx => this.entry(xx, !1)))) && void 0 !== Kx ? Kx : [];
        jx.sort(((xx, Hx) => Number(Hx.tracked) - Number(xx.tracked)));
        const Nx = null !== (cx = null === (Jx = this.authoritative) || void 0 === Jx ? void 0 : Jx.completed.map((xx => this.entry(xx, !0)))) && void 0 !== cx ? cx : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: jx,
          completed: Nx,
          completedExpanded: this.completedExpanded,
          detail: null !== (tx = [...jx, ...Nx].find((xx => xx.selected))) && void 0 !== tx ? tx : null,
          tracked: null !== (Sx = jx.find((xx => xx.tracked))) && void 0 !== Sx ? Sx : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function BH(xx) {
      var Hx;
      return null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.active.find((Hx => Hx.id === xx.trackedQuestId))) && void 0 !== Hx ? Hx : null
    }
    const ZH = "skyblockDungeonsView";
    class gH extends tx {
      constructor(xx, Hx) {
        let Ox = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          rx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(xx, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = Hx, this.locale = Ox, this.requestEnter = rx, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = xx => {
          this.selected = xx, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const xx = this.pickerEntry(),
            Hx = null === xx || void 0 === xx ? void 0 : xx.difficulties[this.pageIndex];
          void 0 !== Hx && null !== Hx.unlockedBoss && (this.close(), this.requestEnter(xx.id, Hx.difficulty))
        }
      }
      setTranslator(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = xx, this.locale = Hx, this.emit()
      }
      ko(xx) {
        var Hx, Ox;
        if (!this.wI) return "open" === xx.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== xx.kind ? "snapshot" === xx.kind && (this.authoritative = xx.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (Hx = null === (Ox = this.pickerEntry()) || void 0 === Ox ? void 0 : Ox.difficulties.length) && void 0 !== Hx ? Hx : 1) - 1)), null === xx.snapshot && this.open ? this.close() : this.emit()) : this.choose(xx.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(xx) {
        var Hx;
        const Ox = null === (Hx = this.authoritative) || void 0 === Hx ? void 0 : Hx.dungeons.find((Hx => Hx.id === xx));
        void 0 !== Ox ? this.open && this.pickerDungeonId === xx || (this.pickerDungeonId = xx, this.pageIndex = Math.max(0, Ox.difficulties.findLastIndex((xx => null !== xx.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${xx}`)
      }
      turnTo(xx) {
        var Hx, Ox;
        const rx = null !== (Hx = null === (Ox = this.pickerEntry()) || void 0 === Ox ? void 0 : Ox.difficulties.length) && void 0 !== Hx ? Hx : 0;
        xx < 0 || xx >= rx || xx === this.pageIndex || (this.pageIndex = xx, this.emit())
      }
      pickerEntry() {
        var xx, Hx;
        return null !== (xx = null === (Hx = this.authoritative) || void 0 === Hx ? void 0 : Hx.dungeons.find((xx => xx.id === this.pickerDungeonId))) && void 0 !== xx ? xx : null
      }
      difficulty(xx) {
        const Hx = xx.completions > 0,
          Ox = null === xx.bestMs ? null : Mx(xx.bestMs);
        return {
          difficulty: xx.difficulty,
          label: this.translate(Gx[xx.difficulty]),
          colour: bx[xx.difficulty],
          beaten: Hx,
          bestTime: Ox,
          completions: xx.completions,
          summary: Hx ? [null === Ox ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: Ox
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: xx.completions.toLocaleString(this.locale)
          })].filter((xx => null !== xx)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(xx) {
        const Hx = xx.difficulties.map((xx => this.difficulty(xx))),
          Ox = Hx.filter((xx => xx.beaten)).length;
        return {
          id: xx.id,
          name: this.translate(xx.nameKey),
          selected: xx.id === this.selected,
          beatenSummary: `${Ox} / ${Hx.length}`,
          difficulties: Hx
        }
      }
      picker() {
        const xx = this.pickerEntry();
        if (null === xx || 0 === xx.difficulties.length) return null;
        const Hx = xx.difficulties.map(((Hx, Ox) => {
          var rx, Kx, hx, cx;
          const Jx = Hx.unlockedBoss,
            tx = null === Jx ? this.lockedHint(xx, Ox) : null;
          return {
            ...this.difficulty(Hx),
            unlocked: null !== Jx,
            bossName: null === Jx ? null : this.translate(Jx.bossNameKey),
            bossMobType: null !== (rx = null === Jx || void 0 === Jx ? void 0 : Jx.bossMobType) && void 0 !== rx ? rx : null,
            bossMobVariation: null !== (Kx = null === Jx || void 0 === Jx ? void 0 : Jx.bossMobVariation) && void 0 !== Kx ? Kx : null,
            lockedHint: null !== (hx = null === tx || void 0 === tx ? void 0 : tx.text) && void 0 !== hx ? hx : null,
            lockedHintHighlight: null !== (cx = null === tx || void 0 === tx ? void 0 : tx.highlight) && void 0 !== cx ? cx : null,
            current: Ox === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(xx.nameKey),
          pages: Hx,
          page: Hx[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < Hx.length - 1
        }
      }
      lockedHint(xx, Hx) {
        var Ox, rx, Kx;
        if (0 === Hx && "number" === typeof xx.combatLevelLock) {
          const Hx = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: xx.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: Hx,
            colour: fH("combat"),
            icon: NH.combat
          })
        }
        const hx = null !== (Ox = null === (rx = this.authoritative) || void 0 === rx ? void 0 : rx.dungeons) && void 0 !== Ox ? Ox : [],
          cx = Hx > 0 ? xx : null !== (Kx = hx[hx.indexOf(xx) - 1]) && void 0 !== Kx ? Kx : null,
          Jx = Hx > 0 ? xx.difficulties[Hx - 1] : null === cx || void 0 === cx ? void 0 : cx.difficulties[0];
        if (null === cx || void 0 === Jx) return null;
        const tx = this.translate(cx.nameKey);
        if (null === Jx.unlockedBoss) return cx === xx ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, Jx.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: tx
        }, Jx.difficulty);
        const Sx = this.translate(Jx.unlockedBoss.bossNameKey);
        return cx === xx ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: Sx
        }, Jx.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: Sx,
            dungeon: tx
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(xx, Hx, Ox) {
        return this.hintHighlighting(xx, Hx, "difficulty", {
          name: this.translate(Gx[Ox]),
          colour: bx[Ox],
          icon: null
        })
      }
      hintHighlighting(xx, Hx, Ox, rx) {
        let {
          name: Kx,
          colour: hx,
          icon: cx
        } = rx;
        const Jx = this.translate(xx, {
          ...Hx,
          [Ox]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(xx, {
            ...Hx,
            [Ox]: Kx
          }),
          highlight: 2 === Jx.length ? {
            before: Jx[0],
            name: Kx,
            after: Jx[1],
            colour: hx,
            icon: cx
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var xx, Hx, Ox;
        const rx = null !== (xx = null === (Hx = this.authoritative) || void 0 === Hx ? void 0 : Hx.dungeons) && void 0 !== xx ? xx : [];
        var Kx, hx;
        rx.some((xx => xx.id === this.selected)) || (this.selected = null !== (Kx = null === (hx = rx[0]) || void 0 === hx ? void 0 : hx.id) && void 0 !== Kx ? Kx : null);
        const cx = rx.map((xx => this.entry(xx)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: cx,
          detail: null !== (Ox = cx.find((xx => xx.selected))) && void 0 !== Ox ? Ox : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const CH = ["mining", "farming", "foraging", "fishing", "combat"],
      kH = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      yH = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function vH() {
      for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
      return Hx.map(((xx, Hx) => ({
        amount: xx,
        coins: kH[Hx],
        xp: yH[Hx]
      })))
    }
    const xO = vH(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      HO = vH(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      OO = vH(50, 100, 250, 500, 1e3, 2500, 5e3),
      rO = vH(25, 50, 100, 250, 500, 1e3),
      KO = vH(10, 25, 50, 100, 250, 500, 1e3),
      hO = vH(1, 5, 10, 25, 50);

    function cO(xx, Hx) {
      return {
        id: xx,
        category: "fishing",
        item: Hx,
        drops: [Hx],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : KO
      }
    }
    const JO = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: HO
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: OO
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: OO
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: rO
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: rO
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: HO
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: xO
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: xO
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: xO
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: OO
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: HO
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: HO
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: HO
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: OO
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: OO
      }, cO("wheatfish", "Wheatfish"), cO("darter", "Darter"), cO("sunset_minnow", "Sunset Minnow"), cO("root_flounder", "Root Flounder"), cO("greenfin_loach", "Greenfin Loach"), cO("red_strongfish", "Red Strongfish"), cO("green_strongfish", "Green Strongfish"), cO("boomerang_fish", "Boomerang Fish"), cO("seahorse", "Seahorse"), cO("spined_stickleback", "Spined Stickleback"), cO("moon_strongfish", "Moon Strongfish"), cO("boulder_bass", "Boulder Bass"), cO("grass_snapper", "Grass Snapper"), cO("crystal_wheatfish", "Crystalized Wheatfish", hO), cO("moonstone_pupfish", "Moonstone Pupfish", hO), cO("reedglass_minnow", "Reedglass Minnow"), cO("mangrove_herring", "Mangrove Herring"), cO("mudline_perch", "Mudline Perch"), cO("coastal_mullet", "Coastal Mullet"), cO("reef_sardine", "Reef Sardine"), cO("root_perch", "Root Perch"), cO("driftwood_catfish", "Driftwood Catfish"), cO("aether_minnow", "Aether Minnow"), cO("needlefish", "Tri-Pointed Needlefish"), cO("threadfin_bream", "Threadfin Bream"), cO("mudbelly_tilapia", "Mudbelly Tilapia"), cO("rotslab_eel", "Rotslab Eel"), cO("polarflash_electron", "Polarflash Electron"), cO("mireback_carp", "Mireback Carp"), cO("blackwater_bream", "Blackwater Bream"), cO("stone_grouper", "Stone Grouper"), cO("shadeback_ray", "Shadeback Ray"), cO("glacial_silverfish", "Glacial Silverfish"), cO("hatchetfish", "Hatchetfish"), cO("moonlit_boomerang", "Moonlit Boomerang Fish"), cO("murkborne_ray", "Murkborne Ray"), cO("bamboo_catfish", "Bamboo Catfish"), cO("mossback_arapaima", "Mossback Arapaima"), cO("murk_stingray", "Murk Stingray"), cO("channel_sawfish", "Channel Sawfish"), cO("boned_sturgeon", "Boned Sturgeon"), cO("oarfish", "Oarfish"), cO("snakehead", "Snakehead", hO), cO("eldertide_leviathan", "Eldertide Leviathan", hO), cO("pithead", "Pithead"), cO("electric_eel", "Electric Eel"), cO("shadow_darter", "Shadow Darter"), cO("abyss_carp", "Abyss Carp"), cO("nomai_moray", "Nomai Moray"), cO("silver_dragonfish", "Silver Dragonfish"), cO("giant_moray", "Giant Moray"), cO("coelacanth", "Coelacanth", hO), cO("frost_herring", "Frost Herring"), cO("permafrost_halibut", "Permafrost Halibut"), cO("glacial_lanternfish", "Glacial Lanternfish"), cO("frozen_grenadier", "Frozen Grenadier"), cO("blackfin_icefish", "Blackfin Icefish"), cO("moonfish", "Moonfish"), cO("alpha_strongfish", "Alpha Moon Strongfish"), cO("deep_lanternfish", "Deepwater Lanternfish", hO), cO("pearlescent_moonfish", "Pearlescent Moonfish", hO), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: HO
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: rO
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: rO
      }],
      tO = (new Map(JO.map((xx => [xx.id, xx]))), new Map),
      SO = new Map;
    for (const dJ of JO) {
      for (const [xx, Hx] of Object.entries(null !== (DO = dJ.blocks) && void 0 !== DO ? DO : {})) {
        var DO;
        tO.set(xx, {
          collection: dJ,
          amount: Hx
        })
      }
      for (const xx of null !== (oO = dJ.drops) && void 0 !== oO ? oO : []) {
        var oO;
        SO.set(xx, dJ)
      }
    }

    function iO(xx, Hx) {
      let Ox = 0;
      for (; Ox < xx.tiers.length && Hx >= xx.tiers[Ox].amount;) Ox++;
      return Ox
    }
    const XO = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function IO(xx) {
      return XO[xx - 1]
    }
    const jO = "skyblockCollectionsView";
    class NO extends tx {
      constructor(xx, Hx) {
        let Ox = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          rx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : xx => xx;
        super(xx, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = Hx, this.locale = Ox, this.itemName = rx, this.counts = null, this.category = "mining", this.selected = JO[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = xx => {
          this.category = xx, this.selected = this.inCategory(xx)[0].id, this.emit()
        }, this.select = xx => {
          this.selected = xx, this.emit()
        }
      }
      setTranslator(xx, Hx, Ox) {
        this.translate = xx, this.locale = Hx, this.itemName = Ox, this.emit()
      }
      ko(xx) {
        if (!this.wI)
          if ("collOpen" !== xx.kind) {
            (xx.collFull || null === this.counts) && (this.counts = new Map);
            for (const [Hx, Ox] of xx.collCounts) this.counts.set(Hx, Ox);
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
        var xx;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const Hx = this.inCategory(this.category).map((xx => this.collectionView(xx))),
          Ox = JO.reduce(((xx, Hx) => xx + this.tierOf(Hx)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: CH.map((xx => this.categoryView(xx))),
          collections: Hx,
          detail: null !== (xx = Hx.find((xx => xx.selected))) && void 0 !== xx ? xx : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(Ox)
          })
        }
      }
      categoryView(xx) {
        const Hx = this.inCategory(xx),
          Ox = Hx.reduce(((xx, Hx) => xx + this.tierOf(Hx)), 0),
          rx = Hx.reduce(((xx, Hx) => xx + Hx.tiers.length), 0);
        return {
          id: xx,
          label: this.translate(`skyblockGame:${xx}`),
          icon: NH[xx],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(Ox),
            target: this.number(rx)
          }),
          selected: xx === this.category
        }
      }
      collectionView(xx) {
        var Hx, Ox;
        const rx = null !== (Hx = this.counts.get(xx.id)) && void 0 !== Hx ? Hx : 0,
          Kx = iO(xx, rx),
          hx = null !== (Ox = xx.tiers[Kx]) && void 0 !== Ox ? Ox : null,
          cx = 0 === Kx ? 0 : xx.tiers[Kx - 1].amount;
        return {
          id: xx.id,
          name: this.itemName(xx.item),
          icon: xx.item,
          selected: xx.id === this.selected,
          locked: 0 === rx,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(rx)
          }),
          tier: 0 === Kx ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(Kx),
          percent: null === hx ? 100 : Math.min(100, (rx - cx) / (hx.amount - cx) * 100),
          progress: null === hx ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(rx),
            target: this.number(hx.amount)
          }),
          nextReward: null === hx ? null : this.reward(xx, hx.coins, hx.xp)
        }
      }
      reward(xx, Hx, Ox) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(Hx),
          xp: this.number(Ox),
          skill: this.translate(`skyblockGame:${xx.category}`)
        })
      }
      tierLabel(xx) {
        return this.translate("skyblockGame:collectionTier", {
          tier: IO(xx)
        })
      }
      tierOf(xx) {
        var Hx;
        return iO(xx, null !== (Hx = this.counts.get(xx.id)) && void 0 !== Hx ? Hx : 0)
      }
      inCategory(xx) {
        return JO.filter((Hx => Hx.category === xx))
      }
      number(xx) {
        return xx.toLocaleString(this.locale)
      }
    }
    const AO = "skyblockPortalTransitView",
      fO = "skyblockPortalArrival";
    class TO {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.ao = xx, this.storage = Hx, this.now = Ox, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      ko(xx) {
        const Hx = {
          zoneNameKey: xx.transitZoneNameKey,
          variation: xx.transitZoneVariation,
          colour: xx.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(fO, Hx), this.show("departure", Hx.zoneNameKey, Hx.colour, xx.transitDurationMs, xx.transitDurationMs + 1500, (() => {
          this.storage.removeItem(fO)
        }))
      }
      resumeArrival(xx) {
        const Hx = this.storage.getItem(fO);
        this.storage.removeItem(fO), null === Hx || Hx.variation !== xx || this.now() - Hx.departedAt > 3e4 || this.show("arrival", Hx.zoneNameKey, Hx.colour, 3200, 2e4)
      }
      finishArrival(xx) {
        var Hx;
        "arrival" === (null === (Hx = this.view) || void 0 === Hx ? void 0 : Hx.phase) && this.view.token === xx && (this.clearTimer(), this.view = null, this.ao(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(xx, Hx, Ox, rx, Kx, hx) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: xx,
          zoneNameKey: Hx,
          colour: Ox,
          durationMs: rx
        }, this.ao(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.ao(null), null === hx || void 0 === hx || hx()
        }), Kx)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const aO = "skyblockDailyRewardView",
      PO = "skyblockDailyRewardCoin";
    class zO {
      constructor(xx, Hx, Ox, rx) {
        let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          cx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          Jx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          tx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.ao = xx, this.isBusy = Hx, this.holdQuestPopups = Ox, this.onHeldCoinsChanged = rx, this.onCoinLanded = Kx, this.onStarted = hx, this.onFinished = cx, this.onItemLanded = Jx, this.now = tx, this.UJ = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var xx, Hx;
        return null !== (xx = null === (Hx = this.playing) || void 0 === Hx ? void 0 : Hx.view) && void 0 !== xx ? xx : null
      }
      getHeldCoins() {
        var xx, Hx;
        let Ox = 0;
        for (const rx of this.UJ) Ox += rx.coins;
        return Ox - (null !== (xx = null === (Hx = this.playing) || void 0 === Hx ? void 0 : Hx.released) && void 0 !== xx ? xx : 0)
      }
      ko(xx) {
        "dailyRewardClaimed" !== xx.kind ? (this.queue.push(xx), this.xi()) : this.UJ.push({
          coins: xx.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      xi() {
        const xx = this.now();
        if (null === this.playing) return this.releaseUnshown(xx), void this.startNext(xx);
        const Hx = this.playing,
          Ox = xx - Hx.startedAt,
          rx = Hx.view.flyingCoins,
          Kx = function(xx, Hx) {
            let Ox = 0;
            for (; Ox < Hx && YO(Ox, Hx) <= xx;) Ox++;
            return Ox
          }(Ox, rx);
        if (Kx !== Hx.landed) {
          for (let xx = Kx - Hx.landed > 2 ? Kx - 1 : Hx.landed; xx < Kx; xx++) this.onCoinLanded(xx, rx);
          Hx.landed = Kx, Hx.released = Math.round(Hx.view.coins * Kx / rx), this.onHeldCoinsChanged()
        }
        for (; Hx.itemsLanded < Hx.view.items.length && 2e3 + 160 * Hx.itemsLanded + 630 <= Ox;) this.onItemLanded(Hx.itemsLanded), Hx.itemsLanded++;
        Ox >= Hx.view.durationMs && (this.finish(), this.startNext(xx))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.UJ = [], this.ao(null)
      }
      startNext(xx) {
        if (0 === this.queue.length || this.isBusy()) return;
        const Hx = this.queue.shift();
        this.token++;
        const Ox = {
          token: this.token,
          day: Hx.dailyRewardDay,
          coins: Hx.dailyRewardCoins,
          items: Hx.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: Hx.dailyRewardDay === Fx ? 24 : 14
        };
        this.playing = {
          view: Ox,
          startedAt: xx,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.ao(Ox), this.onStarted(Ox)
      }
      finish() {
        this.UJ.shift(), this.playing = null, this.holdQuestPopups(!1), this.ao(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(xx) {
        if (this.queue.length > 0 || 0 === this.UJ.length) return;
        const Hx = this.UJ.length;
        this.UJ = this.UJ.filter((Hx => xx - Hx.receivedAt < 6e4)), this.UJ.length !== Hx && this.onHeldCoinsChanged()
      }
    }

    function WO(xx, Hx) {
      return 450 + 715 * xx / (Hx - 1)
    }

    function YO(xx, Hx) {
      return WO(xx, Hx) + 650
    }
    const FO = "skyblockMailboxView";
    class uO {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.ao = xx, this.isBusy = Hx, this.onStarted = Ox, this.now = rx, this.waiting = [], this.playing = null, this.token = 0, this.itemName = xx => xx
      }
      getSnapshot() {
        var xx, Hx;
        return null !== (xx = null === (Hx = this.playing) || void 0 === Hx ? void 0 : Hx.view) && void 0 !== xx ? xx : null
      }
      setItemName(xx) {
        this.itemName = xx
      }
      ko(xx) {
        this.waiting.push(...xx.mailLetters), this.xi()
      }
      xi() {
        const xx = this.now();
        null !== this.playing && xx - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.ao(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(xx)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.ao(null)
      }
      start(xx) {
        const Hx = this.waiting.slice(0, 3);
        this.token++;
        const Ox = {
          token: this.token,
          letters: Hx.map((xx => this.toView(xx))),
          more: this.waiting.length - Hx.length,
          durationMs: 4500 + 700 * Hx.length
        };
        this.waiting = [], this.playing = {
          view: Ox,
          startedAt: xx
        }, this.ao(Ox), this.onStarted(Ox)
      }
      toView(xx) {
        return {
          coins: xx.mailCoins,
          items: xx.mailItems.map((xx => {
            var Hx;
            return {
              itemName: xx.mailItemName,
              amount: xx.mailItemAmount,
              label: null !== (Hx = xx.mailItemLabel) && void 0 !== Hx ? Hx : this.itemName(xx.mailItemName)
            }
          })),
          reasonKey: xx.mailReasonKey,
          reasonParams: xx.mailReasonParams
        }
      }
    }
    const dO = "skyblockQuestGraphView",
      GO = "skyblockDevQuestJump";

    function bO(xx) {
      if (0 === xx.length) return "";
      const Hx = [`M ${xx[0].x} ${xx[0].y}`];
      for (let rx = 1; rx < xx.length - 1; rx++) {
        const Ox = xx[rx + 1];
        Hx.push(`Q ${xx[rx].x} ${xx[rx].y} ${(xx[rx].x+Ox.x)/2} ${(xx[rx].y+Ox.y)/2}`)
      }
      const Ox = xx[xx.length - 1];
      return Hx.push(`L ${Ox.x} ${Ox.y}`), Hx.join(" ")
    }

    function MO(xx, Hx) {
      return xx < Hx ? `${xx}|${Hx}` : `${Hx}|${xx}`
    }
    class QO extends tx {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          cx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          Jx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(xx, Ox, rx), this.translate = Hx, this.requestJump = Kx, this.requestArrive = hx, this.storage = cx, this.now = Jx, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = xx => {
          xx !== this.hoveredId && (this.hoveredId = xx, this.emit())
        }, this.jump = xx => {
          this.close(), this.requestJump(xx)
        }
      }
      ko(xx) {
        if (!this.wI)
          if ("graph" !== xx.kind) {
            if ("jumping" === xx.kind) {
              const Hx = {
                questId: xx.graphQuestId,
                variation: xx.graphVariation,
                completes: xx.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(GO, Hx)
            }
          } else {
            const Hx = ++this.graphCount;
            Ox.e(136).then((() => Ox(7737))).then((Ox => {
              let {
                default: rx
              } = Ox;
              this.wI || Hx !== this.graphCount || (this.layout = function(xx, Hx, Ox) {
                var rx, Kx;
                const hx = new xx.graphlib.Graph;
                hx.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), hx.setDefaultEdgeLabel((() => ({})));
                const cx = new Set;
                for (const Dx of Hx) cx.add(Dx.graphQuestId), hx.setNode(Dx.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const Jx = Ox.filter((xx => cx.has(xx.graphFromId) && cx.has(xx.graphToId) && xx.graphFromId !== xx.graphToId)),
                  tx = new Map;
                for (const Dx of [...Jx].sort(((xx, Hx) => Number("awaits" === xx.graphEdgeKind) - Number("awaits" === Hx.graphEdgeKind)))) {
                  const xx = MO(Dx.graphFromId, Dx.graphToId);
                  tx.has(xx) || (tx.set(xx, Dx), hx.setEdge(Dx.graphFromId, Dx.graphToId))
                }
                xx.layout(hx);
                const Sx = hx.graph();
                return {
                  width: Math.ceil(null !== (rx = Sx.width) && void 0 !== rx ? rx : 0),
                  height: Math.ceil(null !== (Kx = Sx.height) && void 0 !== Kx ? Kx : 0),
                  nodes: Hx.map((xx => {
                    var Hx, Ox;
                    const rx = hx.node(xx.graphQuestId);
                    return {
                      node: xx,
                      left: (null !== (Hx = rx.x) && void 0 !== Hx ? Hx : 0) - 95,
                      top: (null !== (Ox = rx.y) && void 0 !== Ox ? Ox : 0) - 26
                    }
                  })),
                  edges: Jx.map((xx => {
                    var Hx;
                    const Ox = tx.get(MO(xx.graphFromId, xx.graphToId)),
                      rx = null !== (Hx = hx.edge(Ox.graphFromId, Ox.graphToId).points) && void 0 !== Hx ? Hx : [];
                    return {
                      edge: xx,
                      key: `${xx.graphFromId}|${xx.graphToId}|${xx.graphEdgeKind}`,
                      path: bO(Ox.graphFromId === xx.graphFromId ? rx : [...rx].reverse())
                    }
                  })),
                  plans: new Map(Hx.map((xx => [xx.graphQuestId, new Set([xx.graphQuestId, ...xx.graphPlanIds])])))
                }
              }(rx, xx.graphNodes, xx.graphEdges), this.show())
            })).catch((xx => {
              console.error("The quest graph could not be laid out", xx)
            }))
          }
      }
      resumeJump(xx) {
        const Hx = this.storage.getItem(GO);
        this.storage.removeItem(GO), null === Hx || Hx.variation !== xx || this.now() - Hx.departedAt > 6e4 || this.requestArrive(Hx.questId, Hx.completes)
      }
      setTranslator(xx) {
        this.translate = xx, this.emit()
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
        var xx, Hx;
        return null !== (xx = null === this.hoveredId || null === (Hx = this.layout) || void 0 === Hx ? void 0 : Hx.plans.get(this.hoveredId)) && void 0 !== xx ? xx : new Set
      }
      buildSnapshot() {
        const xx = this.layout;
        if (null === xx) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const Hx = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: xx.width,
          height: xx.height,
          nodes: xx.nodes.map((xx => {
            let {
              node: Ox,
              left: rx,
              top: Kx
            } = xx;
            return {
              id: Ox.graphQuestId,
              name: this.translate(Ox.graphNameKey),
              detail: null === Ox.graphGiverName ? Ox.graphZoneId : `${Ox.graphGiverName} \xb7 ${Ox.graphZoneId}`,
              state: Ox.graphState,
              left: rx,
              top: Kx,
              inPlan: Hx.has(Ox.graphQuestId),
              hovered: Ox.graphQuestId === this.hoveredId
            }
          })),
          edges: xx.edges.map((xx => {
            let {
              edge: Ox,
              key: rx,
              path: Kx
            } = xx;
            return {
              key: rx,
              kind: Ox.graphEdgeKind,
              path: Kx,
              inPlan: Hx.has(Ox.graphFromId) && Hx.has(Ox.graphToId)
            }
          })),
          planning: Hx.size > 0
        }
      }
    }
    var mO = Ox(39403);
    const sO = 250,
      nO = 2150,
      lO = -2.8,
      eO = 2.2,
      pO = -27,
      EO = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      RO = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      UO = Math.round(50 + 1e3 * (RO.delay + RO.period / 2)),
      qO = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      LO = Array.from({
        length: 26
      }, ((xx, Hx) => {
        const Ox = 2.39996 * Hx,
          rx = .5 + .618034 * Hx % 1 * .23,
          Kx = Hx % 3 !== 2;
        return {
          rune: Kx ? qO[7 * Hx % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(Ox)*rx).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(Ox)*rx).toFixed(3)})`,
            "--spin": 40 * (Hx % 5 - 2) + "deg",
            "--size": (Kx ? 1 + Hx % 4 * .2 : .3 + Hx % 2 * .15) + "rem",
            "--duration": `${(1.8+7*Hx%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*Hx%3).toFixed(2)}s`
          }
        }
      }));

    function VO(xx, Hx) {
      return Array.from({
        length: 30 + 3 * xx + (Hx ? 10 : 0)
      }, ((xx, Hx) => {
        const Ox = Hx < 4,
          rx = Ox ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          Kx = Ox ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          hx = Ox ? 2.2 : .6 + Math.random(),
          cx = Ox ? .3 : Math.random() < .5 ? .16 : .24,
          Jx = Ox ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": rx,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${Kx.toFixed(2)}rem`,
          "--length": `${hx.toFixed(2)}rem`,
          "--width": `${cx}rem`,
          "--duration": `${Math.round(Jx)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function wO(xx) {
      let {
        zeta: Hx,
        period: Ox
      } = xx;
      const rx = 2 * Math.PI / Ox;
      return {
        w: rx,
        decay: Hx * rx / Math.sqrt(1 - Hx * Hx)
      }
    }
    let BO = !1;

    function ZO() {
      if (BO) return;
      BO = !0;
      const xx = document.createElement("style");
      xx.textContent = function() {
        const xx = wO(EO),
          Hx = wO(RO),
          Ox = Hx => Math.exp(-xx.decay * Hx) * Math.sin(xx.w * Hx),
          rx = Ox(Math.atan(xx.w / xx.decay) / xx.w),
          Kx = .25,
          hx = 2.15,
          cx = Math.round(215),
          Jx = [];
        for (let tx = 0; tx <= cx; tx++) {
          const xx = tx / cx * hx;
          let Sx = Math.sin(Math.min(xx, Kx) / Kx * Math.PI / 2) ** 2,
            Dx = 0,
            ox = 1,
            ix = 1 - .2 * Sx,
            Xx = 1;
          if (xx >= Kx) {
            const cx = xx - Kx,
              Jx = Math.max(0, cx - .05);
            Sx = Math.exp(-Jx / .05), Dx = Ox(Jx + EO.lead * (1 - Math.exp(-Jx / EO.rush))) / rx;
            const tx = Jx - RO.delay,
              Ix = tx <= 0 ? 0 : 1 - Math.exp(-Hx.decay * tx) * (Math.cos(Hx.w * tx) + Hx.decay / Hx.w * Math.sin(Hx.w * tx)),
              jx = Math.max(0, (xx - 1.77) / (hx - 1.77));
            ox = (1 + (RO.to - 1) * Ix) * (1 + .08 * jx), ix = 1.1 + 1.5 * Math.exp(-cx / .07) + .3 * Math.exp(-(((1e3 * cx - UO) / 100) ** 2)) + .8 * jx, Xx = 1 - jx ** 1.5
          }
          const Ix = .15 * Sx + lO * Dx,
            jx = -.1 * Sx + eO * Dx,
            Nx = 3 * Sx + pO * Dx;
          Jx.push(`${(tx/cx*100).toFixed(3)}% { opacity: ${Xx.toFixed(3)}; transform: translate(${Ix.toFixed(3)}rem, ${jx.toFixed(3)}rem) rotate(${Nx.toFixed(2)}deg) scale(${ox.toFixed(3)}); filter: brightness(${ix.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${Jx.join(" ")} }`
      }(), document.head.append(xx)
    }
    const gO = "skyblockForgeView",
      CO = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class kO extends tx {
      constructor(xx, Hx, Ox, rx, Kx) {
        super(xx, Ox, rx), this.translate = Hx, this.requestForge = Kx, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.pacing = null, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (xx, Hx) => {
          var Ox, rx;
          null !== this.forging || (null !== (Ox = this.owned[(0, mO.r)(Hx, xx)]) && void 0 !== Ox ? Ox : 0) <= 0 || (this.selected[xx] = this.selected[xx] === Hx ? null : Hx, this.status = null, null === (rx = this.onPartSelected) || void 0 === rx || rx.call(this), this.emit())
        }, this.forge = xx => {
          var Hx, Ox;
          const rx = this.selectedParts();
          if (null === rx || this.isPending() || !this.open) return;
          const Kx = (0, mO.p)(rx);
          if (null === Kx || Kx.coalCost > this.coal) return;
          const hx = this.preview(Kx),
            cx = null !== (Hx = null === (Ox = this.onForgeStarted) || void 0 === Ox ? void 0 : Ox.call(this, hx.tier, hx.named, xx)) && void 0 !== Hx ? Hx : () => {};
          if (this.dropArrival(), xx) {
            const xx = {
              id: ++this.forgeId,
              preview: hx,
              timers: [],
              stopSounds: cx,
              landed: !1,
              reply: null
            };
            xx.timers.push(setTimeout((() => {
              xx.landed = !0, null !== xx.reply && (this.apply(xx.reply), xx.reply = null, this.emit())
            }), sO), setTimeout((() => {
              this.finishForge(xx)
            }), nO)), this.forging = xx
          }
          this.awaitingReply = !0, this.pacing = setTimeout((() => {
            this.pacing = null, this.emit()
          }), 2500), this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestForge(rx)
        }, this.snapshot = this.buildSnapshot()
      }
      ko(xx) {
        var Hx;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === xx.forgeMessageKind) return this.dropForge(), this.apply(xx), this.status = null, this.show(), void(null === (Hx = this.onOpened) || void 0 === Hx || Hx.call(this));
        const Ox = this.forging;
        if (null !== Ox && null !== xx.forgeRefusalKey) this.dropForge();
        else if (null !== Ox && !Ox.landed) return void(Ox.reply = xx);
        this.apply(xx), this.emit()
      }
      apply(xx) {
        if (this.owned = xx.forgeOwnedParts, this.coal = xx.forgeCoalOwned, this.keepSelectionOwned("open" === xx.forgeMessageKind), null !== xx.forgeForgedSwordId) {
          var Hx;
          const Ox = (0, mO.p)(xx.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (Hx = null === Ox || void 0 === Ox ? void 0 : Ox.displayName) && void 0 !== Hx ? Hx : ""
            }
          }
        } else null !== xx.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: xx.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(xx) {
        this.translate = xx, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(xx) {
        var Hx;
        this.forging = null;
        const Ox = this.selectedParts(),
          rx = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: xx.id,
          sameSword: null !== Ox && (null === (Hx = (0, mO.p)(Ox)) || void 0 === Hx ? void 0 : Hx.displayName) === xx.preview.name,
          timer: rx
        }, this.emit()
      }
      dropForge() {
        const xx = this.forging;
        if (null !== xx) {
          this.forging = null;
          for (const Hx of xx.timers) clearTimeout(Hx);
          xx.stopSounds(), null !== xx.reply && this.apply(xx.reply)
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
        var xx, Hx, Ox;
        const rx = this.selectedParts(),
          Kx = null === rx ? null : (0, mO.p)(rx),
          hx = null !== (xx = null === (Hx = this.forging) || void 0 === Hx ? void 0 : Hx.preview) && void 0 !== xx ? xx : null === Kx ? null : this.preview(Kx);
        return {
          enabled: this.received,
          open: this.open,
          slots: mO.m.map((xx => ({
            kind: xx,
            label: this.translate(CO[xx]),
            parts: this.partsFor(xx)
          }))),
          coalOwned: this.coal,
          preview: hx,
          unformedSword: mO.j[null !== (Ox = this.selected.Blade) && void 0 !== Ox ? Ox : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((xx => xx > 0)),
          canForge: null !== hx && !hx.coalShort && !this.isPending(),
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
      preview(xx) {
        return {
          name: xx.displayName,
          lore: xx.lore,
          baseSword: xx.baseSword,
          enchantmentTier: xx.enchantmentTier,
          tier: Number(xx.enchantmentTier.slice(-1)),
          named: xx.named,
          stats: this.stats(xx),
          effects: xx.effects,
          coalCost: xx.coalCost,
          coalShort: null === this.forging && xx.coalCost > this.coal
        }
      }
      partsFor(xx) {
        const Hx = [];
        for (const rx of mO.h) {
          var Ox;
          const Kx = (0, mO.r)(rx, xx),
            hx = null !== (Ox = this.owned[Kx]) && void 0 !== Ox ? Ox : 0;
          hx > 0 && Hx.push({
            material: rx,
            itemName: Kx,
            owned: hx,
            selected: this.selected[xx] === rx,
            placeholder: !1
          })
        }
        if (0 === Hx.length) {
          const Ox = mO.h[0];
          Hx.push({
            material: Ox,
            itemName: (0, mO.r)(Ox, xx),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return Hx
      }
      stats(xx) {
        const Hx = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${xx.powerMultiplier.toFixed(2)}`,
          better: xx.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${xx.damageMultiplier.toFixed(2)}`,
          better: xx.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/xx.cooldownMultiplier).toFixed(2)}`,
          better: xx.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${xx.knockbackMultiplier.toFixed(2)}`,
          better: xx.knockbackMultiplier > 1
        }];
        return xx.reachBonus > 0 && Hx.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${xx.reachBonus.toFixed(1)}`,
          better: !0
        }), xx.damageReduction > 0 && Hx.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*xx.damageReduction)}%`,
          better: !0
        }), Hx
      }
      selectedParts() {
        const {
          Blade: xx,
          Guard: Hx,
          Handle: Ox
        } = this.selected;
        return null === xx || null === Hx || null === Ox ? null : {
          blade: xx,
          guard: Hx,
          handle: Ox
        }
      }
      keepSelectionOwned(xx) {
        for (const Ox of mO.m) {
          var Hx;
          const rx = this.selected[Ox];
          if (null !== rx && (null !== (Hx = this.owned[(0, mO.r)(rx, Ox)]) && void 0 !== Hx ? Hx : 0) > 0) continue;
          if (!xx) {
            this.selected[Ox] = null;
            continue
          }
          const Kx = [...mO.h].reverse().find((xx => {
            var Hx;
            return (null !== (Hx = this.owned[(0, mO.r)(xx, Ox)]) && void 0 !== Hx ? Hx : 0) > 0
          }));
          this.selected[Ox] = null !== Kx && void 0 !== Kx ? Kx : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), null !== this.pacing && (clearTimeout(this.pacing), this.pacing = null), super.dispose()
      }
    }
    const yO = "skyblockSmugglerView",
      vO = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class xr extends tx {
      constructor(xx, Hx, Ox, rx, Kx) {
        super(xx, Ox, rx), this.translate = Hx, this.requestBuy = Kx, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.pacing = null, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = xx => xx, this.onBought = null, this.buy = xx => {
          const Hx = this.deals[xx];
          void 0 !== Hx && !this.isPending() && this.open && !this.soldOut.has(xx) && this.canAfford(Hx) && (this.awaitingReply = !0, this.pacing = setTimeout((() => {
            this.pacing = null, this.emit()
          }), 2500), this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestBuy(this.day, xx))
        }, this.snapshot = this.buildSnapshot()
      }
      ko(xx) {
        if (this.received = !0, this.day = xx.smugglerDay, this.deals = xx.smugglerDeals, this.rivets = xx.smugglerRivetsOwned, this.crests = xx.smugglerCrestsOwned, this.soldOut = new Set(xx.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + xx.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === xx.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = xx.smugglerBoughtSlot, null !== xx.smugglerBoughtSlot) {
          var Hx, Ox;
          const rx = this.deals[xx.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === rx ? "" : this.dealName(rx),
              amount: String(null !== (Hx = null === rx || void 0 === rx ? void 0 : rx.smugglerDealAmount) && void 0 !== Hx ? Hx : 0)
            }
          }, this.boughtCount++, null === (Ox = this.onBought) || void 0 === Ox || Ox.call(this)
        } else null !== xx.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: xx.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(xx, Hx, Ox) {
        this.translate = xx, void 0 !== Ox && (this.itemName = Ox), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(xx) {
        if (null !== xx.smugglerDealUniqueName) return xx.smugglerDealUniqueName;
        const Hx = vO[xx.smugglerDealItem];
        return void 0 === Hx ? this.itemName(xx.smugglerDealItem) : this.translate(Hx)
      }
      canAfford(xx) {
        return xx.smugglerDealRivets <= this.rivets && xx.smugglerDealCrests <= this.crests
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
          deals: this.deals.map(((xx, Hx) => ({
            slot: Hx,
            itemName: xx.smugglerDealItem,
            displayName: this.dealName(xx),
            enchantmentTier: xx.smugglerDealEnchantmentTier,
            amount: xx.smugglerDealAmount,
            rivets: xx.smugglerDealRivets,
            crests: xx.smugglerDealCrests,
            soldOut: this.soldOut.has(Hx),
            justBought: this.boughtSlot === Hx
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
    const Hr = "skyblockPassageView",
      Or = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function rr(xx, Hx) {
      return xx(Or[Hx])
    }

    function Kr(xx, Hx, Ox, rx) {
      const Kx = Math.ceil((Ox - rx) / 864e5),
        hx = rr(xx, Hx);
      return Kx > 1 ? xx("skyblockGame:passageNextDays", {
        phase: hx,
        days: String(Kx)
      }) : xx("skyblockGame:passageNextSoon", {
        phase: hx
      })
    }
    class hr extends tx {
      constructor(xx, Hx, Ox, rx) {
        let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(xx, Ox, rx), this.translate = Hx, this.now = Kx, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = xx => xx, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      ko(xx) {
        this.message = xx, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(xx, Hx, Ox) {
        this.translate = xx, void 0 !== Ox && (this.itemName = Ox), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(xx) {
        return {
          itemName: xx.passageFish,
          displayName: this.itemName(xx.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(xx.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const xx = this.message;
        return null === xx ? {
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
          phase: xx.passagePhase,
          phaseName: rr(this.translate, xx.passagePhase),
          visitors: xx.passageVisitors.map((xx => this.describe(xx))),
          resting: this.describe(xx.passageResting),
          nextPhase: xx.passageNextPhase,
          next: Kr(this.translate, xx.passageNextPhase, xx.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    var cr = Ox(40924);
    const Jr = "skyblockKeepersChairView";
    class tr extends tx {
      constructor(xx, Hx, Ox, rx, Kx) {
        let hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          cx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : new cr.d;
        super(xx, Ox, rx), this.translate = Hx, this.requestAim = Kx, this.now = hx, this.pacer = cx, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.unsubscribePacer = void 0, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = xx => xx, this.aim = xx => {
          !this.awaitingReply && this.open && this.atChair && xx !== this.favoured && (null === xx || this.islands.some((Hx => Hx.keepersChairIslandId === xx && Hx.keepersChairIslandRelit))) && this.pacer.tryStart() && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestAim(null !== xx && void 0 !== xx ? xx : "none"))
        }, this.snapshot = this.buildSnapshot(), this.unsubscribePacer = cx.subscribe((() => {
          this.emit()
        }))
      }
      ko(xx) {
        var Hx, Ox;
        this.received = !0;
        const rx = this.favoured,
          Kx = this.atChair;
        var hx;
        return this.islands = xx.keepersChairIslands, this.favoured = xx.keepersChairFavoured, this.passage = null !== (Hx = xx.keepersChairPassage) && void 0 !== Hx ? Hx : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (Ox = xx.keepersChairAtChair) || void 0 === Ox || Ox, "place" === xx.keepersChairMessageKind ? (!Kx && this.atChair && "refused" === (null === (hx = this.status) || void 0 === hx ? void 0 : hx.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === xx.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== xx.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: xx.keepersChairRefusalKey,
          island: null
        } : this.favoured !== rx && (this.status = null === this.favoured ? {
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
      receivePassage(xx) {
        this.received && (this.passage = xx, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(xx, Hx, Ox) {
        this.translate = xx, void 0 !== Ox && (this.itemName = Ox), this.emit()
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
      islandName(xx) {
        const Hx = this.islands.find((Hx => Hx.keepersChairIslandId === xx));
        return void 0 === Hx ? xx : this.translate(Hx.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const xx = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          Hx = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((xx => {
            const Hx = xx.keepersChairFeaturedFish;
            return {
              id: xx.keepersChairIslandId,
              name: this.translate(xx.keepersChairIslandNameKey),
              relit: xx.keepersChairIslandRelit,
              featuredFish: null === Hx ? null : {
                itemName: Hx,
                displayName: this.itemName(Hx)
              },
              favoured: xx.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.isPending(),
          status: null === xx ? null : {
            tone: xx.tone,
            text: this.translate(xx.key, null === xx.island ? void 0 : {
              island: this.islandName(xx.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === Hx ? null : {
            phase: Hx.keepersChairPassagePhase,
            phaseName: rr(this.translate, Hx.keepersChairPassagePhase),
            nextPhase: Hx.keepersChairPassageNextPhase,
            next: Kr(this.translate, Hx.keepersChairPassageNextPhase, Hx.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), this.unsubscribePacer(), super.dispose()
      }
    }
    const Sr = "skyblockReachLogView",
      Dr = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      or = "Caught Fish",
      ir = [1, 2, 4];

    function Xr(xx, Hx) {
      return xx.map((xx => ({
        ...xx,
        reachLogPageFish: xx.reachLogPageFish.map((xx => ({
          ...xx,
          reachLogFishFresh: Hx(xx)
        })))
      })))
    }
    class Ir extends tx {
      constructor(xx, Hx, Ox, rx, Kx) {
        let hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : new cr.d;
        super(xx, Ox, rx), this.translate = Hx, this.requestOpen = Kx, this.pacer = hx, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.unsubscribePacer = void 0, this.itemName = xx => xx, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : this.pacer.tryStart() && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestOpen()))
        }, this.selectPage = xx => {
          this.pages.some((Hx => Hx.reachLogIslandId === xx)) && (this.selected = xx, this.emit())
        }, this.snapshot = this.buildSnapshot(), this.unsubscribePacer = hx.subscribe((() => {
          this.emit()
        }))
      }
      ko(xx) {
        if (this.received = !0, "status" === xx.reachLogMessageKind) return !0 === xx.reachLogNews && this.markNews(), this.serverFresh = xx.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const Hx = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== xx.reachLogMessageKind)
          if (this.pageViews = null, this.pages = Xr(xx.reachLogPages, (xx => xx.reachLogFishFresh || this.heldFresh.has(xx.reachLogFishItem))), this.letGoShown = xx.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, Hx) this.showPages();
          else {
            for (const xx of this.pages)
              for (const Hx of xx.reachLogPageFish) Hx.reachLogFishFresh && this.heldFresh.add(Hx.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(xx, Hx, Ox) {
        this.translate = xx, this.pageViews = null, void 0 !== Ox && (this.itemName = Ox), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = Xr(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var xx, Hx, Ox, rx;
        const Kx = this.pages.find((xx => xx.reachLogPageFish.some((xx => xx.reachLogFishFresh))));
        if (void 0 !== Kx) return Kx.reachLogIslandId;
        if (null !== this.selected && this.pages.some((xx => xx.reachLogIslandId === this.selected))) return this.selected;
        return null !== (xx = null !== (Hx = null === (Ox = this.pages.filter((xx => xx.reachLogIslandAwake)).at(-1)) || void 0 === Ox ? void 0 : Ox.reachLogIslandId) && void 0 !== Hx ? Hx : null === (rx = this.pages[0]) || void 0 === rx ? void 0 : rx.reachLogIslandId) && void 0 !== xx ? xx : null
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
        return this.pages.map((xx => {
          var Hx;
          return {
            id: xx.reachLogIslandId,
            name: this.translate(xx.reachLogIslandNameKey),
            awake: xx.reachLogIslandAwake,
            gold: xx.reachLogPageGold,
            caught: xx.reachLogPageFish.filter((xx => xx.reachLogFishCaught && !xx.reachLogFishVisitor)).length,
            total: xx.reachLogPageFish.filter((xx => !xx.reachLogFishVisitor)).length,
            fish: xx.reachLogPageFish.map((xx => {
              const Hx = xx.reachLogFishBestKg;
              return {
                itemName: xx.reachLogFishItem,
                name: xx.reachLogFishCaught ? this.itemName(xx.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: xx.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / xx.reachLogFishChance))
                }),
                best: xx.reachLogFishCaught ? null === Hx ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: Hx.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: xx.reachLogFishMarks,
                ribbons: ir.map((Hx => 0 !== (xx.reachLogFishRibbons & Hx))),
                glimmer: 0 !== (8 & xx.reachLogFishRibbons),
                halo: 0 !== (32 & xx.reachLogFishRibbons),
                fresh: xx.reachLogFishFresh,
                visitor: xx.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (Hx = xx.reachLogPageReturner) && void 0 !== Hx ? Hx : null)
          }
        }))
      }
      buildReturner(xx) {
        return null === xx ? null : {
          itemName: xx.reachLogReturnerFishItem,
          line: this.translate(xx.reachLogReturnerLineKey, {
            name: this.translate(xx.reachLogReturnerNameKey),
            trinket: this.translate(xx.reachLogReturnerTrinketKey)
          }),
          back: xx.reachLogReturnerBack
        }
      }
      receivePassagePhase(xx) {
        null !== this.passagePhase && this.passagePhase !== xx && (this.pagesCurrent = !1), this.passagePhase = xx
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), this.unsubscribePacer(), super.dispose()
      }
    }
    const jr = "skyblockLampLightView";
    class Nr {
      constructor(xx, Hx, Ox, rx) {
        this.ao = xx, this.translate = Hx, this.requestCommand = Ox, this.pacer = rx, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.awaitingTag = null, this.awaitingOff = !1, this.offQueued = !1, this.offTag = null, this.lastTag = 0, this.replyTimeout = null, this.offTimeout = null, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.wI = !1, this.unsubscribePacer = void 0, this.removePriority = void 0, this.getSnapshot = () => this.snapshot, this.setRelease = xx => {
          xx ? this.send("release on") : this.awaitingOff || (this.awaitingOff = !0, this.offQueued = !0, this.sendQueuedOff(), this.emit())
        }, this.buy = xx => {
          this.send(`buy ${xx}`)
        }, this.socket = xx => {
          this.send(`socket ${null!==xx&&void 0!==xx?xx:mx}`)
        }, this.wearTint = xx => {
          this.send(`tint ${null!==xx&&void 0!==xx?xx:mx}`)
        }, this.setSituation = xx => {
          this.situation = xx, this.emit()
        }, this.snapshot = this.buildSnapshot(), this.unsubscribePacer = rx.subscribe((() => {
          this.sendQueuedOff(), this.emit()
        })), this.removePriority = rx.addPriority({
          waiting: () => this.offQueued,
          flush: () => {
            this.sendQueuedOff()
          }
        })
      }
      ko(xx) {
        if (this.message = xx, null !== xx.lampLightShop && (this.shop = xx.lampLightShop), "open" === xx.lampLightKind && (this.refusalKey = null), "reply" === xx.lampLightKind) {
          var Hx;
          const Kx = null !== (Hx = xx.lampLightReplyTag) && void 0 !== Hx ? Hx : null,
            hx = null !== Kx && Kx === this.offTag;
          var Ox, rx;
          if (hx ? this.settleOff() : null !== Kx && Kx !== this.awaitingTag || this.settleReply(), this.refusalKey = xx.lampLightRefusalKey, null !== xx.lampLightBought && !hx) this.sparkle = {
            id: xx.lampLightBought,
            count: (null !== (Ox = null === (rx = this.sparkle) || void 0 === rx ? void 0 : rx.count) && void 0 !== Ox ? Ox : 0) + 1
          }
        }
        xx.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === xx.lampLightKind && (this.lastGained = xx.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(xx) {
        xx !== this.atChair && (this.atChair = xx, xx && (this.refusalKey = null), this.emit())
      }
      setTranslator(xx, Hx) {
        this.translate = xx, this.locale = null !== Hx && void 0 !== Hx ? Hx : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.clearReplyTimeout(), this.settleOff(), this.unsubscribePacer(), this.removePriority(), this.message = null, this.shop = null, this.emit(), this.wI = !0
      }
      send(xx) {
        var Hx;
        if (null !== this.awaitingTag || "ready" !== (null === (Hx = this.message) || void 0 === Hx ? void 0 : Hx.lampLightStatus) || !this.atChair) return;
        if (this.sendQueuedOff(), this.offQueued || !this.pacer.tryStart()) return;
        const Ox = this.nextTag();
        this.awaitingTag = Ox, this.replyTimeout = setTimeout((() => {
          this.replyTimeout = null, this.awaitingTag = null, this.emit()
        }), 8e3), this.requestCommand(`lamplight-${xx} ${Ox}`), this.emit()
      }
      sendQueuedOff() {
        if (!this.offQueued || !this.pacer.canSendPriority()) return;
        this.offQueued = !1;
        const xx = this.nextTag();
        this.offTag = xx, this.pacer.start(), this.offTimeout = setTimeout((() => {
          this.offTimeout = null, this.awaitingOff = !1, this.offTag = null, this.emit()
        }), 8e3), this.requestCommand(`lamplight-release off ${xx}`)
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
        this.wI || (this.snapshot = this.buildSnapshot(), this.ao(this.snapshot))
      }
      formatLight(xx) {
        return Math.floor(xx).toLocaleString(this.locale)
      }
      formatPercent(xx) {
        const Hx = 100 * xx;
        return Hx >= 10 ? Math.round(Hx).toLocaleString(this.locale) : Hx.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(xx, Hx) {
        if ("bite" === xx) return this.translate("skyblockGame:lampLightBite", {
          seconds: (Hx.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === xx) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(Hx.lampLightRareChance)
        });
        if ("notice" === xx) return null === Hx.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(Hx.lampLightNoticeChance)
        });
        const Ox = "meter" === xx ? Hx.lampLightMeterCatches : Hx.lampLightBloomCatches;
        return null === Ox ? null : this.translate("meter" === xx ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(Ox))
        })
      }
      oddsLines(xx, Hx) {
        const Ox = (xx, Hx) => {
            var Ox;
            return null !== (Ox = {
              bite: Hx.lampLightBiteMs,
              rare: Hx.lampLightRareChance,
              meter: Hx.lampLightMeterCatches,
              bloom: Hx.lampLightBloomCatches,
              notice: Hx.lampLightNoticeChance
            } [xx]) && void 0 !== Ox ? Ox : 0
          },
          rx = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          Kx = [];
        for (const hx of ["bite", "rare", "meter", "bloom", "notice"]) {
          const cx = this.formatOdds(hx, xx),
            Jx = this.formatOdds(hx, Hx);
          if (null === cx || null === Jx || "bite" !== hx && "rare" !== hx && cx === Jx) continue;
          const tx = Ox(hx, Hx) - Ox(hx, xx),
            Sx = rx[hx] ? tx < 0 : tx > 0;
          Kx.push({
            label: hx,
            before: cx,
            after: Jx,
            tone: cx === Jx ? "same" : Sx ? "better" : "worse"
          })
        }
        return Kx
      }
      charmView(xx, Hx, Ox) {
        const rx = xx.lampLightCharmId.charAt(0).toUpperCase() + xx.lampLightCharmId.slice(1),
          Kx = "bloom" === this.situation;
        return {
          id: xx.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${rx}`),
          effect: this.translate(`skyblockGame:lampLightCharm${rx}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(xx.lampLightCharmCost)
          }),
          owned: xx.lampLightCharmOwned,
          affordable: Ox >= xx.lampLightCharmCost,
          socketed: Hx.lampLightSocketed === xx.lampLightCharmId,
          lines: this.oddsLines(Kx ? Hx.lampLightBareBloom : Hx.lampLightBareOpen, Kx ? xx.lampLightCharmBloom : xx.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var xx, Hx, Ox, rx;
        const Kx = this.message,
          hx = "ready" === (null === Kx || void 0 === Kx ? void 0 : Kx.lampLightStatus) ? this.shop : null,
          cx = null !== (xx = null === Kx || void 0 === Kx ? void 0 : Kx.lampLightBalance) && void 0 !== xx ? xx : 0,
          Jx = this.atChair,
          tx = "loading" === (null === Kx || void 0 === Kx ? void 0 : Kx.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === Kx || void 0 === Kx ? void 0 : Kx.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          Sx = "ready" !== (null === Kx || void 0 === Kx ? void 0 : Kx.lampLightStatus) || Jx ? null !== (Hx = this.refusalKey) && void 0 !== Hx ? Hx : tx : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== Kx && "locked" !== Kx.lampLightStatus,
          status: null !== (Ox = null === Kx || void 0 === Kx ? void 0 : Kx.lampLightStatus) && void 0 !== Ox ? Ox : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(cx)
          }),
          releasing: null !== (rx = null === Kx || void 0 === Kx ? void 0 : Kx.lampLightReleasing) && void 0 !== rx && rx,
          gained: null === Kx || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === Kx || void 0 === Kx ? void 0 : Kx.lampLightStatus) && Jx && !this.isPending(),
          situation: this.situation,
          shop: null === hx ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: hx.lampLightOddsRod,
              island: this.translate(hx.lampLightIslandNameKey)
            }),
            heldRod: null !== hx.lampLightHeldRod,
            charms: hx.lampLightCharms.map((xx => this.charmView(xx, hx, cx))),
            tints: hx.lampLightTints.map((xx => {
              const Hx = xx.lampLightTintId,
                [Ox, rx, Kx] = xx.lampLightTintColour;
              return {
                id: Hx,
                name: this.translate(`skyblockGame:lampLightTint${Hx.charAt(0).toUpperCase()}${Hx.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(xx.lampLightTintCost)
                }),
                owned: xx.lampLightTintOwned,
                affordable: cx >= xx.lampLightTintCost,
                wearing: hx.lampLightTint === Hx,
                colour: `rgb(${Ox}, ${rx}, ${Kx})`
              }
            })),
            wearingIslandColours: null === hx.lampLightTint
          },
          notice: null === Sx ? null : this.translate(Sx),
          sparkle: this.sparkle
        }
      }
    }
    const Ar = "skyblockMagmawardView";
    class fr {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.ao = xx, this.now = Hx, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = Rx.map((() => 0)), this.wornAt = Rx.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      ko(xx) {
        var Hx, Ox;
        const rx = Rx.map(((Hx, Ox) => !0 === xx.magmawardPiecesWorn[Ox]));
        if (!rx.includes(!0)) return this.snapshot = null, void this.ao(null);
        const Kx = this.now(),
          hx = this.snapshot;
        null === hx && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const cx = xx.magmawardFuelCarried,
          Jx = !rx.includes(!1);
        let tx = null !== (Hx = null === hx || void 0 === hx ? void 0 : hx.pulse) && void 0 !== Hx ? Hx : null,
          Sx = null !== (Ox = null === hx || void 0 === hx ? void 0 : hx.flare) && void 0 !== Ox ? Ox : null;
        xx.magmawardFuelBurned ? (tx = "burn", Sx = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = Kx, this.flareAt = Kx) : null !== hx && cx > hx.fuel && (tx = "gain", this.pulseToken++, this.pulseAt = Kx), Jx && null !== hx && !hx.fullSet && (Sx = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = Kx, this.setLitAt = Kx);
        const Dx = Rx.map(((xx, Hx) => (rx[Hx] && null !== hx && !hx.pieces[Hx].worn && (this.wornTokens[Hx]++, this.wornAt[Hx] = Kx), {
          itemName: xx,
          worn: rx[Hx],
          wornToken: this.wornTokens[Hx],
          justWorn: rx[Hx] && this.isPlaying(this.wornAt[Hx], Kx)
        })));
        this.snapshot = {
          pieces: Dx,
          wornCount: rx.filter(Boolean).length,
          fullSet: Jx,
          fuel: cx,
          fuelState: cx <= 0 ? "empty" : cx <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, Kx) ? tx : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, Kx) ? Sx : null,
          flareToken: this.flareToken,
          setLit: Jx && this.isPlaying(this.setLitAt, Kx),
          setLitToken: this.setLitToken
        }, this.ao(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.ao(null)
      }
      isPlaying(xx, Hx) {
        return Hx - xx < 1200
      }
    }
    const Tr = "skyblockGlowtideView";
    class ar {
      constructor(xx) {
        this.ao = xx, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = xx => {
          this.arrow = xx, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      ko(xx) {
        this.bloom = xx.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.ao(null))
      }
      afterRender(xx, Hx) {
        const Ox = this.bloom;
        if (null === Ox || null === xx) return;
        const rx = Ox.glowtideBloomX - xx[0],
          Kx = Ox.glowtideBloomZ - xx[2],
          hx = Math.hypot(rx, Kx),
          cx = this.snapshot,
          Jx = null !== cx && void 0 !== cx && cx.inRange ? 1 : 0,
          tx = hx <= 12.5 + Jx && xx[1] - Ox.glowtideBloomY <= 10 + Jx;
        !tx || null !== cx && void 0 !== cx && cx.inRange || this.inRangeToken++;
        const Sx = {
          colour: Ox.glowtideBloomColour,
          inRange: tx,
          distance: Math.round(hx),
          inRangeToken: this.inRangeToken
        };
        (null === cx || Sx.colour !== cx.colour || Sx.inRange !== cx.inRange || !tx && Sx.distance !== cx.distance) && (this.snapshot = Sx, this.ao(Sx));
        const Dx = ox.b.computeShortestRotation(Hx, (0, ox.Eb)([rx, 0, Kx]));
        null === this.arrow || Math.abs(Dx - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${Dx}rad)`, this.arrowTurn = Dx)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.ao(null)
      }
    }
    const Pr = "skyblockGlowMeterView";
    class zr {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.ao = xx, this.now = Hx, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      ko(xx) {
        const Hx = this.now(),
          {
            glowMeterFill: Ox,
            glowMeterCapacity: rx
          } = xx,
          Kx = Ox >= rx,
          hx = this.snapshot;
        null !== hx && (Kx && !hx.full && (this.fullToken++, this.fullAt = Hx), hx.full && !Kx ? (this.burstToken++, this.burstAt = Hx) : Ox > hx.fill && (this.gainToken++, this.gainAt = Hx)), this.snapshot = {
          fill: Ox,
          ji: rx,
          ratio: Math.min(1, Math.max(0, Ox / rx)),
          full: Kx,
          rares: xx.glowMeterRares,
          ready: Kx && this.isPlaying(this.fullAt, Hx),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, Hx),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, Hx),
          gainToken: this.gainToken
        }, this.ao(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.ao(null)
      }
      isPlaying(xx, Hx) {
        return Hx - xx < 2e3
      }
    }
    const Wr = "skyblockHushWaitView";
    class Yr {
      constructor(xx) {
        this.ao = xx, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      ko(xx) {
        let {
          hushWaitMs: Hx,
          hushWaitTotalMs: Ox,
          hushWaitLines: rx
        } = xx;
        if (this.clearTimers(), this.token++, 0 === rx.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (Hx <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: rx[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const Kx = Math.max(null !== Ox && void 0 !== Ox ? Ox : Hx, Hx),
          hx = Kx - Hx,
          cx = xx => Kx * xx / rx.length,
          Jx = xx => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: Kx,
              elapsedMs: hx,
              line: rx[xx],
              lineIndex: xx
            })
          };
        let tx = 0;
        for (; tx + 1 < rx.length && cx(tx + 1) <= hx;) tx++;
        Jx(tx);
        for (let Sx = tx + 1; Sx < rx.length; Sx++) this.later(cx(Sx) - hx, (() => {
          Jx(Sx)
        }));
        this.later(Hx, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(xx) {
        this.snapshot = xx, this.ao(xx)
      }
      later(xx, Hx) {
        this.timers.push(setTimeout(Hx, xx))
      }
      clearTimers() {
        for (const xx of this.timers) clearTimeout(xx);
        this.timers = []
      }
    }
    const Fr = "skyblockTideChartsView",
      ur = 36e5,
      dr = 864e5;

    function Gr(xx, Hx, Ox) {
      const [rx, Kx, hx, cx] = xx.tideChartArea, Jx = Math.floor(Hx), tx = Math.floor(Ox);
      return Jx >= rx && Jx <= hx && tx >= Kx && tx <= cx
    }

    function br(xx, Hx, Ox) {
      const [rx, Kx, hx, cx] = xx.tideChartWater;
      return function(xx, Hx, Ox, rx, Kx, hx) {
        const cx = 4 - Ux(Math.floor(Kx) - (xx - Ox), Ox);
        return 5 * Ux(Math.floor(hx) - (Hx - rx), rx) + cx
      }(rx, Kx, hx, cx, Hx, Ox)
    }

    function Mr(xx, Hx, Ox) {
      const rx = xx.tideCharts;
      for (let Kx = 0; Kx < rx.length; Kx++)
        if (Gr(rx[Kx], Hx, Ox)) return rx[Kx];
      return null
    }

    function Qr(xx, Hx, Ox) {
      const rx = Math.max(0, Hx - Ox);
      return rx > dr ? xx("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(rx / dr))
      }) : rx > ur ? xx("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(rx / ur))
      }) : xx("skyblockGame:tideChartsTurnSoon")
    }
    class mr extends tx {
      constructor(xx, Hx, Ox, rx) {
        let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(xx, Ox, rx), this.translate = Hx, this.now = Kx, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.EX = xx => {
          this.picked = xx, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      ko(xx) {
        const Hx = this.message;
        if (null !== Hx)
          for (const rx of xx.tideCharts) {
            var Ox;
            const xx = Hx.tideCharts.find((xx => xx.tideChartIsland === rx.tideChartIsland)),
              Kx = rx.tideChartLit & ~(null !== (Ox = null === xx || void 0 === xx ? void 0 : xx.tideChartLit) && void 0 !== Ox ? Ox : 0);
            void 0 !== xx && 0 !== Kx && (this.pulse = {
              island: rx.tideChartIsland,
              cells: Kx,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = xx, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(xx, Hx) {
        var Ox;
        const rx = null === this.message || Number.isNaN(xx) ? null : Mr(this.message, xx, Hx),
          Kx = null !== (Ox = null === rx || void 0 === rx ? void 0 : rx.tideChartIsland) && void 0 !== Ox ? Ox : null,
          hx = null === rx ? -1 : function(xx, Hx, Ox) {
            const [rx, Kx, hx, cx] = xx.tideChartWater;
            return function(xx, Hx, Ox, rx, Kx, hx, cx) {
              return ((Kx - xx) / (Ox + cx)) ** 2 + ((hx - Hx) / (rx + cx)) ** 2 <= 1
            }(rx, Kx, hx, cx, Hx, Ox, 2) ? br(xx, Hx, Ox) : -1
          }(rx, xx, Hx);
        return (Kx !== this.hereIsland || hx !== this.hereCell) && (this.hereIsland = Kx, this.hereCell = hx, null !== Kx && (this.lastIsland = Kx), !0)
      }
      afterRender(xx) {
        if (null === this.message) return;
        this.lastX = null === xx ? Number.NaN : xx[0], this.lastZ = null === xx ? Number.NaN : xx[2];
        const Hx = this.locate(this.lastX, this.lastZ),
          Ox = this.expirePulses();
        (Hx || Ox || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const xx = this.now();
        return !(!this.open || xx - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = xx, Qr(this.translate, this.message.tideChartTurnsInMs, xx - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(xx, Hx) {
        const Ox = null === this.message ? null : Mr(this.message, xx, Hx);
        if (null === Ox) return;
        const rx = br(Ox, xx, Hx);
        0 === (Ox.tideChartPreBlank & 1 << rx) && (this.cast = {
          island: Ox.tideChartIsland,
          cell: rx,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const xx = this.now();
        let Hx = !1;
        return 0 !== this.pulse.cells && xx - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, Hx = !0), null !== this.cast && xx - this.cast.atMs >= 1500 && (this.cast = null, Hx = !0), Hx
      }
      setTranslator(xx) {
        this.translate = xx, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(xx, Hx) {
        var Ox;
        return null !== (Ox = xx.tideCharts.find((xx => xx.tideChartIsland === Hx))) && void 0 !== Ox ? Ox : null
      }
      describe(xx) {
        var Hx, Ox, rx;
        const Kx = xx.tideChartIsland,
          hx = [];
        for (let Xx = 0; Xx < 25; Xx++) {
          const Hx = 1 << Xx;
          0 !== (xx.tideChartLit & Hx) ? hx.push("lit") : 0 !== (xx.tideChartClear & Hx) ? hx.push("clear") : 0 !== (xx.tideChartPreBlank & Hx) ? hx.push("shore") : hx.push("water")
        }
        const cx = function(xx) {
            let Hx = 0;
            for (let Ox = xx >>> 0; 0 !== Ox; Ox &= Ox - 1) Hx++;
            return Hx
          }(xx.tideChartLit),
          Jx = xx.tideChartInkCount,
          tx = this.translate(xx.tideChartIslandNameKey),
          Sx = this.translate("skyblockGame:tideChartsLit", {
            lit: String(cx),
            ink: String(Jx)
          }),
          Dx = null === xx.tideChartPictureNameKey ? null : this.translate(xx.tideChartPictureNameKey),
          ox = this.hereIsland === Kx && -1 !== this.hereCell ? this.hereCell : null,
          ix = [`${tx}: ${Sx}.`];
        if (null !== Dx && ix.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: Dx
          })), null !== ox) {
          const xx = Math.floor(ox / 5) + 1,
            Hx = ox % 5 + 1;
          ix.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(xx),
            column: String(Hx)
          }))
        }
        return {
          island: Kx,
          islandName: tx,
          cells: hx,
          hereCell: ox,
          lit: cx,
          ink: Jx,
          litText: Sx,
          pictureName: Dx,
          gridLabel: ix.join(" "),
          pulseCells: this.pulse.island === Kx ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (Hx = this.cast) || void 0 === Hx ? void 0 : Hx.island) === Kx ? this.cast.cell : null,
          castToken: null !== (Ox = null === (rx = this.cast) || void 0 === rx ? void 0 : rx.token) && void 0 !== Ox ? Ox : 0
        }
      }
      buildSnapshot() {
        var xx, Hx, Ox;
        const rx = this.message;
        if (null === rx || 0 === rx.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const Kx = this.findChart(rx, this.hereIsland),
          hx = null !== (xx = null !== (Hx = null !== (Ox = this.findChart(rx, this.open ? this.picked : null)) && void 0 !== Ox ? Ox : Kx) && void 0 !== Hx ? Hx : this.findChart(rx, this.lastIsland)) && void 0 !== xx ? xx : rx.tideCharts[0],
          cx = null === Kx ? null : this.describe(Kx);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: cx,
          card: hx === Kx ? cx : this.describe(hx),
          turnsText: Qr(this.translate, rx.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(rx.tideChartBookCount)
          }),
          tabs: rx.tideCharts.map((xx => ({
            island: xx.tideChartIsland,
            name: this.translate(xx.tideChartIslandNameKey),
            selected: xx.tideChartIsland === hx.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const sr = "skyblockRegularsView",
      nr = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      lr = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function er(xx, Hx) {
      return "given" === xx ? Hx.given : "owed" === xx ? Hx.owed : Hx.goal
    }
    class pr extends tx {
      constructor(xx, Hx, Ox, rx) {
        super(xx, Ox, rx), this.translate = Hx, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = xx => xx, this.openIsland = xx => {
          this.selected = xx, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = xx => {
          this.selected = xx, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      ko(xx) {
        this.message = xx, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const xx = this.openedFromReachLog;
        return this.openedFromReachLog = !1, xx
      }
      setTranslator(xx, Hx, Ox) {
        this.translate = xx, void 0 !== Ox && (this.itemName = Ox), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(xx, Hx, Ox) {
        return {
          text: this.translate(er(xx, Hx), Ox),
          given: "given" === xx
        }
      }
      describeRegular(xx, Hx) {
        const Ox = this.translate,
          rx = null !== xx.regularKg,
          Kx = xx.regularMeetings,
          hx = rx ? 0 === Kx ? Ox("skyblockGame:regularsNotMet") : 1 === Kx ? Ox("skyblockGame:regularsMeetingsOne") : Ox("skyblockGame:regularsMeetings", {
            count: Kx
          }) : "";
        return {
          id: xx.regularId,
          name: Ox(xx.regularNameKey),
          line: Ox(xx.regularLineKey),
          itemName: xx.regularFishItem,
          fishName: this.itemName(xx.regularFishItem),
          tagged: rx,
          size: null === xx.regularKg ? Ox("skyblockGame:regularsNotTagged") : Ox("skyblockGame:regularsSize", {
            kg: xx.regularKg.toFixed(1)
          }),
          meetings: hx,
          chance: Ox("skyblockGame:regularsChance", {
            count: xx.regularOneInCasts
          }),
          resting: xx.regularRestingToday,
          gifts: [{
            text: Ox("skyblockGame:regularsGiftFlare"),
            given: Kx >= 3
          }, this.describeGift(xx.regularTintGift, nr, {
            tint: Ox(xx.regularTintNameKey)
          })],
          history: [...xx.regularHistory].reverse().map((xx => {
            const rx = xx.regularMeetingKg.toFixed(1),
              Kx = Hx - xx.regularMeetingDay;
            return Kx <= 0 ? Ox("skyblockGame:regularsToday", {
              kg: rx
            }) : Ox("skyblockGame:regularsDaysAgo", {
              days: Kx,
              kg: rx
            })
          }))
        }
      }
      describeIsland(xx, Hx) {
        return {
          id: xx.regularsIslandId,
          name: this.translate(xx.regularsIslandNameKey),
          charm: this.describeGift(xx.regularsCharmGift, lr, {
            charm: this.translate(xx.regularsCharmNameKey)
          }),
          regulars: xx.regularsList.map((xx => this.describeRegular(xx, Hx)))
        }
      }
      buildSnapshot() {
        var xx, Hx, Ox, rx;
        const Kx = this.message;
        if (null === Kx) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const hx = Kx.regularsIslands.map((xx => this.describeIsland(xx, Kx.regularsToday))),
          cx = null !== (xx = null !== (Hx = null === (Ox = hx.find((xx => xx.id === this.selected))) || void 0 === Ox ? void 0 : Ox.id) && void 0 !== Hx ? Hx : null === (rx = hx[0]) || void 0 === rx ? void 0 : rx.id) && void 0 !== xx ? xx : "";
        return {
          enabled: !0,
          open: this.open,
          selected: cx,
          islands: hx
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const Er = "skyblockHiddenWatersView";
    class Rr {
      constructor(xx) {
        this.ao = xx, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      ko(xx) {
        this.snapshot = function(xx) {
          const [Hx, Ox] = xx.hiddenWatersMapSize, rx = (xx, rx) => ({
            left: 1 - xx / Hx,
            top: rx / Ox
          }), Kx = new Map;
          for (const [cx, Jx] of xx.hiddenWatersGlimpses) {
            var hx;
            const xx = null !== (hx = Kx.get(cx)) && void 0 !== hx ? hx : [];
            xx.push(Jx), Kx.set(cx, xx)
          }
          return {
            found: xx.hiddenWatersFound,
            total: xx.hiddenWatersTotal,
            aspect: Ox / Hx,
            pins: xx.hiddenWatersPins.map((xx => {
              let [Hx, Ox] = xx;
              return rx(Hx, Ox)
            })),
            islands: xx.hiddenWatersIslands.map((xx => {
              let [Kx, hx, cx, Jx] = xx;
              const {
                left: tx,
                top: Sx
              } = rx(cx + 1, hx);
              return {
                left: tx,
                top: Sx,
                width: (cx + 1 - Kx) / Hx,
                height: (Jx + 1 - hx) / Ox
              }
            })),
            glimpses: Kx
          }
        }(xx), this.ao(this.snapshot)
      }
    }
    const Ur = "skyblockDialogueView";
    class qr extends tx {
      constructor(xx, Hx, Ox, rx, Kx) {
        let hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(xx, Ox, rx), this.translate = Hx, this.requestDialogue = Kx, this.now = hx, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.requestAvailableAt = 0, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.request(), this.show()
        }, this.showQuest = xx => {
          this.selection = {
            kind: "quest",
            questId: xx
          }, this.request(), this.show()
        }, this.selectCharacter = xx => {
          this.selection = {
            kind: "character",
            npcId: xx
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      ko(xx) {
        this.received = !0, this.scripts = xx.questDialogueScripts, this.speakers = new Map(xx.questDialogueSpeakers.map((xx => [xx.dialogueSpeakerId, xx]))), this.emit()
      }
      setTranslator(xx) {
        this.translate = xx, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      request() {
        const xx = this.now();
        xx >= this.requestAvailableAt && (this.requestAvailableAt = xx + 3e3, this.requestDialogue())
      }
      buildSnapshot() {
        var xx;
        const Hx = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...Hx,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const Ox = this.selection;
        if ("quest" === Ox.kind) {
          const xx = this.scripts.find((xx => xx.dialogueQuestId === Ox.questId));
          return {
            ...Hx,
            characters: [],
            questFocus: Ox.questId,
            conversations: xx ? [this.conversation(xx)] : []
          }
        }
        const rx = [];
        for (let hx = this.scripts.length - 1; hx >= 0; hx--) {
          const xx = this.scripts[hx].dialogueLines;
          for (let Hx = xx.length - 1; Hx >= 0; Hx--) rx.includes(xx[Hx].dialogueSpeakerId) || rx.push(xx[Hx].dialogueSpeakerId)
        }
        const Kx = null !== Ox.npcId && rx.includes(Ox.npcId) ? Ox.npcId : null !== (xx = rx[0]) && void 0 !== xx ? xx : null;
        return {
          ...Hx,
          characters: rx.map((xx => {
            var Hx, Ox;
            return {
              id: xx,
              styling: null !== (Hx = null === (Ox = this.speakers.get(xx)) || void 0 === Ox ? void 0 : Ox.dialogueSpeakerStyling) && void 0 !== Hx ? Hx : xx,
              selected: xx === Kx
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((xx => xx.dialogueLines.some((xx => xx.dialogueSpeakerId === Kx)))).map((xx => this.conversation(xx))).reverse()
        }
      }
      conversation(xx) {
        let Hx = null;
        return {
          questId: xx.dialogueQuestId,
          questName: this.translate(xx.dialogueQuestNameKey),
          completed: xx.dialogueQuestCompleted,
          lines: xx.dialogueLines.map(((xx, Ox) => {
            var rx;
            const Kx = xx.dialogueSpeakerId === Hx || null === (rx = this.speakers.get(xx.dialogueSpeakerId)) || void 0 === rx ? void 0 : rx.dialogueSpeakerStyling;
            return Hx = xx.dialogueSpeakerId, {
              key: Ox,
              display: {
                line: {
                  translationKey: xx.dialogueLineKey,
                  params: this.params(xx.dialogueLineParams)
                },
                speakerName: Kx,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(xx) {
        if (void 0 !== xx) return Object.fromEntries(Object.entries(xx).map((xx => {
          let [Hx, Ox] = xx;
          return [Hx, "string" === typeof Ox ? Ox : this.translate(Ox.translationKey)]
        })))
      }
    }
    var Lr = Ox(716),
      Vr = Ox(1452),
      wr = Ox(99);
    const Br = "skyblockAutographsView";

    function Zr(xx) {
      const Hx = Lr.i[xx];
      return {
        label: Hx.chatTag.map((xx => xx.str)).join(""),
        icon: Hx.icon,
        colour: Hx.mainRGB
      }
    }
    class gr extends tx {
      constructor(xx) {
        let Hx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = Hx, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      ko(xx) {
        this.signatures = xx.autographSignatures, xx.autographOpen ? this.show() : this.emit()
      }
      setTranslator(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = Hx, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var xx;
        const Hx = null !== (xx = this.signatures) && void 0 !== xx ? xx : [],
          Ox = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          rx = [...Hx].sort(((xx, Hx) => Number(null !== Hx.autographRank) - Number(null !== xx.autographRank) || Hx.autographSignedAtMs - xx.autographSignedAtMs)).map((xx => ({
            key: `${xx.autographSignedAtMs}|${xx.autographSignerName}`,
            name: (0, Vr.e)(xx.autographSignerName, !wr.featureFlags.canSeeRealPlayerNames),
            rank: null === xx.autographRank ? null : Zr(xx.autographRank),
            signedOn: Ox.format(xx.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: rx,
          total: rx.length,
          rankTotal: rx.filter((xx => null !== xx.rank)).length
        }
      }
    }
    const Cr = "skyblockHudView",
      kr = () => {},
      yr = {
        getItem: () => null,
        setItem: kr,
        removeItem: kr
      };
    class vr {
      constructor(xx) {
        let {
          translate: Hx,
          translateWithIcons: Ox,
          setMenuOpen: rx = kr,
          dismissMenu: Kx = () => {
            rx(!1)
          },
          publishSkills: hx = kr,
          publishQuests: cx = kr,
          publishQuestNotification: Jx = kr,
          publishDungeons: tx = kr,
          publishCollections: Sx = kr,
          publishMap: ox = kr,
          publishHud: ix = kr,
          publishPortalTransit: Xx = kr,
          publishDailyReward: Ix = kr,
          publishMailbox: jx = kr,
          publishQuestGraph: Nx = kr,
          publishForge: Ax = kr,
          publishSmuggler: fx = kr,
          publishKeepersChair: Tx = kr,
          publishReachLog: ax = kr,
          publishLampLight: zx = kr,
          publishMagmaward: Wx = kr,
          publishGlowtide: Yx = kr,
          publishGlowMeter: Fx = kr,
          publishHushWait: ux = kr,
          publishPassage: dx = kr,
          publishTideCharts: Gx = kr,
          publishRegulars: bx = kr,
          publishHiddenWaters: Mx = kr,
          publishDialogue: Qx = kr,
          publishAutographs: mx = kr,
          isLoadingScreenUp: sx = () => !1,
          onDailyRewardCoinLanded: nx = kr,
          onDailyRewardStarted: lx = kr,
          onDailyRewardFinished: ex = kr,
          onDailyRewardItemLanded: px = kr,
          onMailboxStarted: Ex = kr,
          journeyStorage: Rx = yr,
          requestTracking: Ux = kr,
          requestTravel: qx = kr,
          requestDungeonEnter: Lx = kr,
          requestQuestJump: Vx = kr,
          requestQuestArrive: wx = kr,
          requestForge: Bx = kr,
          requestSmuggle: Zx = kr,
          requestKeepersChairAim: gx = kr,
          requestReachLogOpen: Cx = kr,
          requestLampLight: kx = kr,
          requestDialogue: yx = kr
        } = xx;
        this.navigation = void 0, this.map = void 0, this.compass = new Px, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.commandPacer = new cr.d, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = xx => xx, this.close = () => {
          for (const xx of this.panels) xx.close()
        }, this.setMenuOpen = rx, this.publishHud = ix, this.portalTransit = new TO(Xx, Rx), this.magmaward = new fr(Wx), this.glowtide = new ar(Yx), this.glowMeter = new zr(Fx), this.hushWait = new Yr(ux), this.dailyReward = new zO(Ix, (() => sx() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (xx => {
          this.quests.setNotificationsHeld(xx)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), nx, lx, ex, px);
        const vx = xx => {
          this.panels.some((xx => xx.isOpen())) || (xx ? Kx() : this.setMenuOpen(!1))
        };
        this.skills = new RH(hx, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), Hx, void 0, void 0, vx), this.quests = new wH(cx, Ux, Hx, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, vx, Jx), this.dungeons = new gH(tx, Hx, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, vx, Lx), this.collections = new NO(Sx, Hx, (() => {
          this.beforePanelOpen(this.collections)
        }), vx), this.map = new Dx(ox, qx, Hx, (() => {
          this.beforePanelOpen(this.map)
        }), vx), this.questGraph = new QO(Nx, Hx, (() => {
          this.beforePanelOpen(this.questGraph)
        }), vx, Vx, wx, Rx), this.forge = new kO(Ax, Hx, (() => {
          this.beforePanelOpen(this.forge)
        }), vx, Bx), this.smuggler = new xr(fx, Hx, (() => {
          this.beforePanelOpen(this.smuggler)
        }), vx, Zx), this.lampLight = new Nr(zx, Hx, kx, this.commandPacer), this.keepersChair = new tr(Tx, Hx, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (xx => {
          this.lampLight.onChairClosed(), vx(xx)
        }), gx, Date.now, this.commandPacer), this.reachLog = new Ir(ax, Hx, (() => {
          this.beforePanelOpen(this.reachLog)
        }), vx, Cx, this.commandPacer), this.passage = new hr(dx, Hx, (() => {
          this.beforePanelOpen(this.passage)
        }), vx), this.tideCharts = new mr(Gx, Hx, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), vx), this.regulars = new pr(bx, Hx, (() => {
          this.beforePanelOpen(this.regulars)
        }), (xx => {
          this.regulars.takeReturnToReachLog() && !xx && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), vx(xx)
        })), this.hiddenWaters = new Rr(Mx), this.dialogue = new qr(Qx, Hx, (() => {
          this.beforePanelOpen(this.dialogue)
        }), vx, yx), this.autographs = new gr(mx, (() => {
          this.beforePanelOpen(this.autographs)
        }), vx), this.mailbox = new uO(jx, (() => sx() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), Ex), this.quests.translateWithIcons = null !== Ox && void 0 !== Ox ? Ox : null, this.skills.onLevelUp = xx => {
          this.quests.notify(xx)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new pH(this.map, this.quests, this.compass, Hx)
      }
      getHudSnapshot() {
        const xx = this.hudSnapshot,
          Hx = this.dailyReward.getHeldCoins();
        return null === xx || Hx <= 0 || !("hudPurseCoins" in xx) ? xx : {
          ...xx,
          hudPurseCoins: Math.max(0, xx.hudPurseCoins - Hx)
        }
      }
      receiveHud(xx) {
        this.hudSnapshot = xx, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(xx) {
        this.setMenuOpen(!0);
        const Hx = xx === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = xx;
        for (const Ox of this.panels) Ox === xx || Hx && Ox === this.reachLog || Ox.close();
        this.openingPanel = null
      }
      setTranslator(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Hx => this.resolveItemName(Hx, xx);
        this.quests.translateWithIcons = null !== Ox && void 0 !== Ox ? Ox : null, this.navigation.setTranslator(xx, Hx), this.lampLight.setTranslator(xx, Hx), this.mailbox.setItemName(rx);
        for (const Kx of this.panels) Kx.setTranslator(xx, Hx, rx)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose(), this.commandPacer.dispose();
        for (const xx of this.panels) xx.dispose()
      }
    }
    var xK = Ox(1271),
      HK = Ox.n(xK),
      OK = Ox(17),
      rK = Ox(39046),
      KK = Ox(4945),
      hK = Ox(2302),
      cK = Ox(2290),
      JK = Ox(36014),
      tK = Ox(1360),
      SK = Ox(1770),
      DK = Ox(1484);

    function oK(xx) {
      let {
        controller: Hx,
        minimap: Ox,
        children: rx
      } = xx;
      const Kx = (0, SK.i)(Cr, Hx.getHudSnapshot()),
        [hx, cx] = (0, Wx.useState)(Hx.skills.getSnapshot().overallLevel);
      (0, SK.e)(EH, (xx => {
        cx(xx.overallLevel)
      }));
      const Jx = (0, Wx.useRef)(null);
      (0, SK.e)(PO, (xx => {
        ! function(xx, Hx) {
          if (null === xx || "function" !== typeof xx.animate) return;
          const Ox = Hx ? 1.35 : 1.15;
          xx.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${Ox})`
          }, {
            transform: "scale(1)"
          }], {
            duration: Hx ? 320 : 160,
            easing: "ease-out"
          }), xx.classList.toggle("Receiving", !Hx), Hx && (xx.classList.remove("Shine"), xx.offsetWidth, xx.classList.add("Shine"))
        }(Jx.current, xx)
      }));
      const {
        t: tx
      } = (0, tK.D)(), {
        isTouchScreen: Sx
      } = (0, OK.k)(["isTouchScreen"]), [Dx, ix] = (0, Wx.useState)(null);
      return (0, KK.h)(Dx, ".SkyblockRightHud"), null !== Kx || Ox ? (0, DK.jsx)(rK.d, {
        placement: "topRight",
        children: (0, DK.jsxs)("div", {
          className: HK()("SkyblockRightHud", {
            TouchScreen: Sx
          }),
          children: [Ox, null !== Kx && (0, DK.jsxs)("div", {
            ref: ix,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in Kx ? (0, DK.jsx)("div", {
              className: "SkyblockHudHelp",
              children: Kx.hudHelpText
            }) : (0, DK.jsxs)(DK.Fragment, {
              children: [(0, DK.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, DK.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, DK.jsx)("strong", {
                    style: {
                      color: ox.H.cyanUiText
                    },
                    children: tx(Kx.hudZoneNameKey)
                  }), null !== hx && (0, DK.jsx)("span", {
                    style: {
                      color: ox.H.goldUiText
                    },
                    children: tx("skyblockGame:level", {
                      level: (0, JK.g)(hx)
                    })
                  })]
                }), (0, DK.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: Jx,
                  children: [(0, DK.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, DK.jsx)(hK.b, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, JK.g)(Kx.hudPurseCoins)]
                })]
              }), Kx.hudClockText.length > 0 && (0, DK.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, DK.jsx)(cK.e, {
                  text: Kx.hudClockText
                })
              })]
            }), rx, "hudZoneNameKey" in Kx && (0, DK.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var iK = Ox(40928);

    function XK(xx) {
      let {
        controller: Hx
      } = xx;
      const {
        t: Ox
      } = (0, tK.D)();
      return (0, DK.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: Hx.display.mountPlayer,
        title: Ox("skyblockGame:mapYouAreHere"),
        children: (0, DK.jsx)(iK.c, {
          icon: "player"
        })
      })
    }
    const IK = Ox(40937),
      jK = Object.fromEntries(IK.keys().map((xx => [xx.replace(/^\.\/(.*)\.png$/, "$1"), IK(xx)])));

    function NK(xx, Hx) {
      var Ox;
      return null !== (Ox = jK[xx]) && void 0 !== Ox ? Ox : jK[Hx]
    }

    function AK(xx) {
      let {
        imageKey: Hx,
        fallbackImageKey: Ox,
        geometryKey: rx,
        alt: Kx,
        className: hx
      } = xx;
      const [cx, Jx] = (0, Wx.useState)((() => function(xx, Hx) {
        return [{
          id: 0,
          imageKey: xx,
          geometryKey: Hx,
          phase: "shown"
        }]
      }(Hx, rx))), tx = function(xx, Hx, Ox) {
        const rx = xx[xx.length - 1];
        if (rx.imageKey === Hx && rx.geometryKey === Ox) return xx;
        const Kx = {
          id: rx.id + 1,
          imageKey: Hx,
          geometryKey: Ox,
          phase: "entering"
        };
        return rx.geometryKey === Ox ? [{
          ...rx,
          phase: "leaving"
        }, Kx] : [Kx]
      }(cx, Hx, rx);
      return tx !== cx && Jx(tx), (0, DK.jsx)(DK.Fragment, {
        children: tx.map((xx => (0, DK.jsx)("img", {
          className: HK()("SkyblockMapTerrainImage", hx, {
            Entering: "entering" === xx.phase,
            Leaving: "leaving" === xx.phase
          }),
          src: NK(xx.imageKey, Ox),
          alt: "leaving" === xx.phase ? "" : Kx,
          onAnimationEnd: () => {
            Jx((Hx => function(xx, Hx) {
              return xx.flatMap((xx => xx.id !== Hx ? [xx] : "leaving" === xx.phase ? [] : [{
                ...xx,
                phase: "shown"
              }]))
            }(Hx, xx.id)))
          }
        }, xx.id)))
      })
    }
    var fK = Ox(5633),
      TK = Ox(1778);

    function aK(xx) {
      if ("Tab" !== xx.key) return;
      const Hx = Array.from(xx.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        Ox = Hx.indexOf(document.activeElement);
      var rx;
      if (xx.shiftKey && Ox <= 0) xx.preventDefault(), null === (rx = Hx.at(-1)) || void 0 === rx || rx.focus();
      else if (!xx.shiftKey && (-1 === Ox || Ox === Hx.length - 1)) {
        var Kx;
        xx.preventDefault(), null === (Kx = Hx[0]) || void 0 === Kx || Kx.focus()
      }
    }

    function PK() {
      const xx = (0, Wx.useRef)(null);
      return (0, Wx.useCallback)((Hx => {
        var Ox;
        Hx ? (xx.current = document.activeElement, Hx.focus()) : null === (Ox = xx.current) || void 0 === Ox || Ox.focus()
      }), [])
    }

    function zK(xx) {
      let {
        percent: Hx,
        label: Ox,
        levelUpToken: rx,
        colour: Kx
      } = xx;
      return (0, DK.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": Ox,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Hx,
        "aria-valuetext": Ox,
        children: [(0, DK.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${Hx/100})`
          }
        }), null !== rx && void 0 !== rx && (0, DK.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": Kx
          }
        }, rx)]
      })
    }

    function WK(xx) {
      let {
        mount: Hx
      } = xx;
      return (0, DK.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: Hx,
        hidden: !0,
        children: (0, DK.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, DK.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, DK.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function YK(xx, Hx, Ox, rx) {
      (0, Wx.useLayoutEffect)((() => {
        const Kx = xx.current;
        if (!Ox || null === Hx || void 0 === Hx || !Hx.local || !Kx) return;
        const hx = Array.from(Kx.querySelectorAll(".SkyblockMapNode")),
          cx = [...Hx.points, ...Hx.portals],
          Jx = () => {
            const xx = Kx.clientWidth,
              Ox = Kx.clientHeight,
              Jx = hx.map(((Kx, hx) => {
                const Jx = cx[hx];
                return {
                  id: Jx.id,
                  portal: hx >= Hx.points.length,
                  x: Jx.position[0] * xx / 100,
                  y: Jx.position[1] * Ox / 100,
                  width: Kx.offsetWidth / rx,
                  height: Kx.offsetHeight / rx
                }
              })),
              tx = new Map(cx.map(((xx, Hx) => [xx.id, hx[Hx]])));
            for (const Hx of function(xx, Hx, Ox) {
                const rx = [],
                  Kx = [...xx].sort(((xx, Hx) => Number(Hx.portal) - Number(xx.portal) || xx.id.localeCompare(Hx.id)));
                for (const hx of Kx) {
                  const xx = xx => Math.max(hx.width / 2, Math.min(Hx - hx.width / 2, xx)),
                    Kx = xx => Math.max(hx.height / 2, Math.min(Ox - hx.height / 2, xx)),
                    cx = [xx(hx.x)],
                    Jx = [Kx(hx.y)];
                  for (const Hx of rx) cx.push(xx(Hx.x - (Hx.width + hx.width) / 2 - 4), xx(Hx.x + (Hx.width + hx.width) / 2 + 4)), Jx.push(Kx(Hx.y - (Hx.height + hx.height) / 2 - 4), Kx(Hx.y + (Hx.height + hx.height) / 2 + 4));
                  let tx = {
                      ...hx,
                      x: cx[0],
                      y: Jx[0]
                    },
                    Sx = 1 / 0,
                    Dx = 1 / 0;
                  for (const Hx of new Set(cx))
                    for (const xx of new Set(Jx)) {
                      let Ox = 0;
                      for (const cx of rx) Ox += Math.max(0, (hx.width + cx.width) / 2 + 4 - Math.abs(Hx - cx.x)) * Math.max(0, (hx.height + cx.height) / 2 + 4 - Math.abs(xx - cx.y));
                      const Kx = (Hx - hx.x) ** 2 + (xx - hx.y) ** 2;
                      (Ox < Sx || Ox === Sx && Kx < Dx) && (tx = {
                        ...hx,
                        x: Hx,
                        y: xx
                      }, Sx = Ox, Dx = Kx)
                    }
                  rx.push(tx)
                }
                return rx
              }(Jx, xx, Ox)) {
              const xx = tx.get(Hx.id);
              xx.style.left = `${Hx.x}px`, xx.style.top = `${Hx.y}px`
            }
          };
        Jx();
        const tx = new ResizeObserver(Jx);
        tx.observe(Kx);
        for (const xx of hx) tx.observe(xx);
        return () => {
          tx.disconnect()
        }
      }), [xx, Hx, Ox, rx])
    }
    var FK = Ox(41005),
      uK = Ox(41019);

    function dK(xx) {
      var Hx, Ox, rx, Kx;
      let {
        controller: hx,
        navigation: cx
      } = xx;
      const Jx = (0, SK.i)(Sx, hx.getSnapshot()),
        {
          t: tx
        } = (0, tK.D)(),
        Dx = PK(),
        ox = Jx.presentation,
        ix = (0, Wx.useRef)(null),
        Xx = (0, Wx.useRef)(null),
        Ix = Boolean(Jx.open && (null === ox || void 0 === ox ? void 0 : ox.local) && ox.background),
        jx = (0, FK.e)(ix, Ix, `${Jx.open}|${Jx.tab}|${null===ox||void 0===ox||null===(Hx=ox.background)||void 0===Hx?void 0:Hx.geometryKey}`, null !== (Ox = null === ox || void 0 === ox || null === (rx = ox.background) || void 0 === rx ? void 0 : rx.ratio) && void 0 !== Ox ? Ox : 2);
      if (YK(Xx, ox, Jx.open, jx.view.zoom), !ox || !Jx.open) return null;
      const Nx = ox.local ? ox.background : null,
        Ax = {
          "--map-ratio": String(null !== (Kx = null === Nx || void 0 === Nx ? void 0 : Nx.ratio) && void 0 !== Kx ? Kx : 2),
          backgroundColor: null === Nx || void 0 === Nx ? void 0 : Nx.colour
        },
        fx = {
          "--map-zoom": String(jx.view.zoom),
          transform: `translate(${100*jx.view.x}%, ${100*jx.view.y}%) scale(${jx.view.zoom})`
        };
      return (0, DK.jsx)(fK.e, {
        show: Jx.open,
        close: hx.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, DK.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: Dx,
          onKeyDown: aK,
          children: [(0, DK.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, DK.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, DK.jsx)("h2", {
                id: "skyblockMapTitle",
                children: tx("skyblockGame:map")
              }), ox.minimap && (0, DK.jsx)("p", {
                children: ox.minimap.caption
              })]
            }), (0, DK.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((xx => (0, DK.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": xx === Jx.tab ? "true" : void 0,
                className: HK()({
                  Selected: xx === Jx.tab
                }),
                "aria-pressed": xx === Jx.tab,
                onClick: () => {
                  hx.selectTab(xx)
                },
                children: tx("local" === xx ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, xx)))
            }), (0, DK.jsx)(TK.j, {
              padIgnore: !0,
              onClick: hx.dismiss
            })]
          }), (0, DK.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, DK.jsxs)("div", {
              ref: ix,
              className: HK()("SkyblockMapCanvas", {
                Local: ox.local,
                Overview: !ox.local,
                Zoomed: jx.view.zoom > 1
              }),
              style: Ax,
              children: [(0, DK.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: Ix ? fx : void 0,
                children: (0, DK.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: Xx,
                  children: [Nx && (0, DK.jsx)(AK, {
                    className: "SkyblockMapTerrain",
                    imageKey: Nx.imageKey,
                    fallbackImageKey: Nx.fallbackImageKey,
                    geometryKey: Nx.geometryKey,
                    alt: Nx.label
                  }), ox.local && (0, DK.jsx)(WK, {
                    mount: cx.display.mountMapSearchArea
                  }), !ox.local && (0, DK.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: ox.connections.map((xx => (0, DK.jsx)("line", {
                      className: HK()({
                        Explored: xx.explored
                      }),
                      x1: xx.start[0],
                      y1: xx.start[1],
                      x2: xx.end[0],
                      y2: xx.end[1]
                    }, xx.id)))
                  }), ox.points.map((xx => {
                    const Hx = !ox.local && xx.thumbnail ? jK[xx.thumbnail] : void 0;
                    return (0, DK.jsxs)("div", {
                      className: HK()("SkyblockMapNode", {
                        Current: xx.current
                      }),
                      style: {
                        left: `${xx.position[0]}%`,
                        top: `${xx.position[1]}%`
                      },
                      children: [(0, DK.jsxs)(TK.g, {
                        className: HK()("SkyblockMapPin", {
                          Unknown: !xx.visited,
                          Current: xx.current
                        }),
                        disabled: Jx.pending,
                        onClick: () => {
                          hx.travel(xx.travelKind, xx.travelId)
                        },
                        children: [Hx && (0, DK.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: Hx,
                          alt: ""
                        }), !Hx && (0, DK.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, DK.jsx)(iK.c, {
                            icon: xx.icon
                          })
                        }), (0, DK.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: xx.name
                        })]
                      }), xx.current && (0, DK.jsx)("span", {
                        className: HK()("SkyblockMapHereBadge", {
                          Above: xx.position[1] > 50
                        }),
                        children: tx("skyblockGame:mapYouAreHere")
                      })]
                    }, xx.id)
                  })), ox.portals.map((xx => (0, DK.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${xx.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${xx.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, DK.jsxs)(TK.g, {
                      className: "SkyblockMapPin",
                      disabled: Jx.pending,
                      onClick: () => {
                        hx.travel(xx.travelKind, xx.travelId)
                      },
                      children: [(0, DK.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: xx.colour
                        },
                        "aria-hidden": "true",
                        children: (0, DK.jsx)(iK.c, {
                          icon: xx.icon
                        })
                      }), (0, DK.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: xx.name
                      })]
                    })
                  }, xx.id))), ox.local && (0, DK.jsx)(XK, {
                    controller: cx
                  })]
                })
              }), Ix && (0, DK.jsx)(uK.e, {
                zoom: jx,
                zoomInLabel: tx("skyblockGame:mapZoomIn"),
                zoomOutLabel: tx("skyblockGame:mapZoomOut")
              }), (0, DK.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: Jx.feedback
              })]
            })
          }), (0, DK.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [ox.progress && (0, DK.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, DK.jsx)("span", {
                children: ox.progress
              }), (0, DK.jsx)(zK, {
                percent: ox.percent,
                label: ox.progress
              })]
            }), ox.noLandmarks && (0, DK.jsx)("span", {
              children: tx("skyblockGame:mapNoLandmarks")
            }), ox.canTravel && (0, DK.jsx)("span", {
              className: "SkyblockMapHint",
              children: tx("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function GK(xx) {
      let {
        view: Hx,
        controller: Ox,
        navigation: rx
      } = xx;
      const {
        t: Kx
      } = (0, tK.D)(), {
        isTouchScreen: hx
      } = (0, OK.k)(["isTouchScreen"]);
      return (0, DK.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": Kx("skyblockGame:mapLocal"),
        children: [hx && (0, DK.jsx)(TK.g, {
          className: "SkyblockMinimapOpen",
          onClick: Ox.showLocal,
          children: Kx("skyblockGame:map")
        }), (0, DK.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: Hx.colour
          },
          children: [(0, DK.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: rx.display.mountTerrain,
            style: {
              width: Hx.width,
              height: Hx.height
            },
            children: [(0, DK.jsx)(AK, {
              imageKey: Hx.imageKey,
              fallbackImageKey: Hx.fallbackImageKey,
              geometryKey: Hx.geometryKey,
              alt: Hx.label
            }), (0, DK.jsx)(WK, {
              mount: rx.display.mountMinimapSearchArea
            }), Hx.markers.map((xx => (0, DK.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${xx.position[0]}%`,
                top: `${xx.position[1]}%`,
                color: xx.colour
              },
              title: xx.name,
              children: (0, DK.jsx)(iK.c, {
                icon: xx.icon
              })
            }, xx.id)))]
          }), (0, DK.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: Kx("skyblockGame:mapYouAreHere"),
            children: (0, DK.jsx)(iK.c, {
              icon: "player"
            })
          })]
        }), (0, DK.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: Hx.caption
        })]
      })
    }

    function bK(xx) {
      let {
        controller: Hx
      } = xx;
      return (0, DK.jsxs)("div", {
        className: "SkyblockCompass",
        ref: Hx.display.mountCompass,
        children: [(0, DK.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, DK.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, DK.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function MK(xx) {
      let {
        controller: Hx,
        surface: Ox
      } = xx;
      const {
        t: rx
      } = (0, tK.D)(), Kx = (0, SK.i)(EH, Hx.getSnapshot()), hx = PK();
      return Kx.enabled ? (0, DK.jsxs)(DK.Fragment, {
        children: ["hud" === Ox && (0, DK.jsx)(rK.d, {
          placement: "statBars",
          children: Kx.hud && (0, DK.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": Kx.hud.colour
            },
            children: [(0, DK.jsx)(zK, {
              percent: Kx.hud.skill.percent,
              label: Kx.hud.skill.xp,
              levelUpToken: Kx.hud.levelUpToken,
              colour: Kx.hud.colour
            }), (0, DK.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, DK.jsxs)("span", {
                children: [Kx.hud.skill.label, " \xb7 ", Kx.hud.skill.level]
              }), (0, DK.jsx)("span", {
                children: Kx.hud.gain
              })]
            })]
          })
        }), "hud" === Ox && (0, DK.jsx)(rK.d, {
          children: Kx.hud && (0, DK.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, DK.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, DK.jsx)("strong", {
                children: Kx.hud.skill.label
              }), (0, DK.jsx)("span", {
                children: Kx.hud.gain
              })]
            }), (0, DK.jsx)(zK, {
              percent: Kx.hud.skill.percent,
              label: Kx.hud.skill.xp,
              levelUpToken: Kx.hud.levelUpToken,
              colour: Kx.hud.colour
            }), (0, DK.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, DK.jsx)("span", {
                children: Kx.hud.skill.level
              }), (0, DK.jsx)("span", {
                children: Kx.hud.skill.xp
              })]
            })]
          })
        }), "menu" === Ox && (0, DK.jsx)(fK.e, {
          show: Kx.open,
          close: Hx.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, DK.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: hx,
            onKeyDown: aK,
            children: [(0, DK.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, DK.jsxs)("div", {
                children: [(0, DK.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: rx("skyblockGame:skills")
                }), (0, DK.jsx)("p", {
                  children: rx("skyblockGame:skillsIntro")
                })]
              }), (0, DK.jsx)(TK.j, {
                padIgnore: !0,
                onClick: Hx.dismiss
              })]
            }), (0, DK.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, DK.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: Kx.skills.map((xx => (0, DK.jsxs)(TK.g, {
                  className: HK()("SkyblockSkillCard", {
                    Selected: xx.selected
                  }),
                  ariaPressed: xx.selected,
                  onClick: () => {
                    Hx.select(xx.id)
                  },
                  children: [(0, DK.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, DK.jsx)(hK.b, {
                      itemName: xx.icon,
                      amount: 0
                    })
                  }), (0, DK.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, DK.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, DK.jsx)("strong", {
                        children: xx.label
                      }), (0, DK.jsx)("span", {
                        children: xx.level
                      })]
                    }), (0, DK.jsx)(zK, {
                      percent: xx.percent,
                      label: `${xx.label}: ${xx.xp}`
                    }), (0, DK.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: xx.xp
                    })]
                  })]
                }, xx.id)))
              }), Kx.detail && (0, DK.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, DK.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, DK.jsx)(hK.b, {
                    itemName: Kx.detail.icon,
                    amount: 0
                  })
                }), (0, DK.jsx)("h3", {
                  children: Kx.detail.label
                }), (0, DK.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: Kx.detail.level
                }), (0, DK.jsx)("p", {
                  children: Kx.detail.description
                }), (0, DK.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, DK.jsx)("strong", {
                    children: rx("skyblockGame:currentBenefit")
                  }), (0, DK.jsx)("span", {
                    children: Kx.detail.benefit
                  })]
                }), (0, DK.jsx)(zK, {
                  percent: Kx.detail.percent,
                  label: Kx.detail.xp
                }), (0, DK.jsx)("p", {
                  children: Kx.detail.xp
                }), (0, DK.jsx)("h4", {
                  children: rx("skyblockGame:earnXp")
                }), (0, DK.jsx)("ul", {
                  children: Kx.detail.sources.map((xx => (0, DK.jsx)("li", {
                    children: xx
                  }, xx)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var QK = Ox(1672),
      mK = Ox(6003),
      sK = Ox(390);

    function nK(xx) {
      let {
        item: Hx
      } = xx;
      return (0, DK.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, DK.jsx)(hK.b, {
          itemName: Hx,
          amount: 0
        })
      })
    }

    function lK(xx) {
      let {
        name: Hx,
        percent: Ox,
        progress: rx
      } = xx;
      return (0, DK.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, DK.jsx)(zK, {
          percent: Ox,
          label: `${(0,sK.sb)(Hx)}: ${rx}`
        }), (0, DK.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: rx
        })]
      })
    }

    function eK(xx) {
      let {
        subquests: Hx,
        showDescriptions: Ox = !1
      } = xx;
      return (0, DK.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: Hx.map((xx => {
          const Hx = Ox && "completed" === xx.status,
            rx = (0, DK.jsxs)("li", {
              className: HK()("SkyblockQuestStep", xx.status, {
                JustFinished: xx.justFinished,
                JustUnlocked: xx.justUnlocked
              }),
              tabIndex: Hx ? 0 : void 0,
              children: [null !== xx.iconItem && (0, DK.jsx)(nK, {
                item: xx.iconItem
              }), null === xx.iconItem && (0, DK.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === xx.status ? "\u2713" : "skipped" === xx.status ? "\u2212" : "\u25cb"
              }), (0, DK.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, DK.jsx)("strong", {
                  children: (0, DK.jsx)(mK.d, {
                    text: xx.name
                  })
                }), Ox && !Hx && (0, DK.jsx)("span", {
                  children: (0, DK.jsx)(mK.d, {
                    text: xx.description
                  })
                }), null !== xx.barPercent && (0, DK.jsx)(lK, {
                  name: xx.name,
                  percent: xx.barPercent,
                  progress: xx.progress
                }), null === xx.barPercent && !Hx && (0, DK.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: xx.statusLabel
                })]
              })]
            }, xx.id);
          return Hx ? (0, DK.jsx)(QK.e, {
            delayShow: 200,
            tooltipInner: (0, DK.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, DK.jsx)("span", {
                children: (0, DK.jsx)(mK.d, {
                  text: xx.description
                })
              }), (0, DK.jsx)("strong", {
                children: xx.statusLabel
              })]
            }),
            children: rx
          }, xx.id) : rx
        }))
      })
    }

    function pK(xx) {
      let {
        quest: Hx,
        select: Ox
      } = xx;
      const {
        t: rx
      } = (0, tK.D)(), Kx = Hx.focusStep;
      return (0, DK.jsxs)(TK.g, {
        className: HK()("SkyblockQuestCard", {
          Selected: Hx.selected,
          Tracked: Hx.tracked
        }),
        onClick: () => {
          Ox(Hx.id)
        },
        children: [(0, DK.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, DK.jsx)("strong", {
            children: (0, DK.jsx)(mK.d, {
              text: Hx.name
            })
          }), Hx.tracked && (0, DK.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: rx("skyblockGame:currentQuest")
          })]
        }), Kx && (0, DK.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== Kx.iconItem && (0, DK.jsx)(nK, {
            item: Kx.iconItem
          }), (0, DK.jsx)(lK, {
            name: Kx.name,
            percent: Kx.barPercent,
            progress: Kx.progress
          })]
        }), (0, DK.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: Hx.progress
        })]
      })
    }

    function EK(xx) {
      let {
        controller: Hx,
        surface: Ox
      } = xx;
      const rx = (0, SK.i)(LH, Hx.getSnapshot()),
        {
          t: Kx
        } = (0, tK.D)(),
        hx = PK();
      return rx.enabled ? (0, DK.jsxs)(DK.Fragment, {
        children: ["hud" === Ox && (0, DK.jsx)(DK.Fragment, {
          children: rx.tracked && (0, DK.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: qH,
            children: (0, DK.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [rx.trackedStepPulse > 0 && (0, DK.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, rx.trackedStepPulse), (0, DK.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: Kx("skyblockGame:currentQuest")
              }), (0, DK.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, DK.jsx)("strong", {
                  children: (0, DK.jsx)(mK.d, {
                    text: rx.tracked.name
                  })
                }), null !== rx.tracked.clock && (0, DK.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: rx.tracked.clock
                })]
              }), (0, DK.jsx)(eK, {
                subquests: rx.tracked.subquests
              })]
            })
          })
        }), "menu" === Ox && (0, DK.jsx)(fK.e, {
          show: rx.open,
          close: Hx.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, DK.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: hx,
            onKeyDown: aK,
            children: [(0, DK.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, DK.jsx)("div", {
                children: (0, DK.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: Kx("skyblockGame:quests")
                })
              }), (0, DK.jsx)(TK.j, {
                padIgnore: !0,
                onClick: Hx.dismiss
              })]
            }), (0, DK.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, DK.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, DK.jsx)("h3", {
                  children: Kx("skyblockGame:current")
                }), 0 === rx.active.length && (0, DK.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: Kx("skyblockGame:noActiveQuests")
                }), rx.active.map((xx => (0, DK.jsx)(pK, {
                  quest: xx,
                  select: Hx.select
                }, xx.id))), (0, DK.jsx)("h3", {
                  children: (0, DK.jsxs)("button", {
                    type: "button",
                    className: HK()("SkyblockQuestSectionToggle", {
                      Expanded: rx.completedExpanded
                    }),
                    "aria-expanded": rx.completedExpanded,
                    onClick: Hx.toggleCompleted,
                    children: [(0, DK.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), Kx("skyblockGame:completed"), (0, DK.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: rx.completed.length
                    })]
                  })
                }), rx.completedExpanded && 0 === rx.completed.length && (0, DK.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: Kx("skyblockGame:noCompletedQuests")
                }), rx.completedExpanded && rx.completed.map((xx => (0, DK.jsx)(pK, {
                  quest: xx,
                  select: Hx.select
                }, xx.id)))]
              }), rx.detail && (0, DK.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [rx.detail.completed && (0, DK.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: Kx("skyblockGame:completedQuest")
                }), (0, DK.jsx)("h3", {
                  children: (0, DK.jsx)(mK.d, {
                    text: rx.detail.name
                  })
                }), (0, DK.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, DK.jsx)(mK.d, {
                    text: rx.detail.description
                  })
                }), (0, DK.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [rx.detail.progress, null !== rx.detail.clock && (0, DK.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: rx.detail.clock
                  })]
                }), (0, DK.jsx)(eK, {
                  subquests: rx.detail.subquests,
                  showDescriptions: !0
                }), rx.detail.tracked && (0, DK.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: rx.detail.trackLabel
                }), !rx.detail.completed && !rx.detail.tracked && (0, DK.jsx)(TK.l, {
                  onClick: Hx.trackSelected,
                  disabled: !rx.detail.canTrack,
                  children: rx.detail.trackLabel
                }), rx.detail.canViewDialogue && (0, DK.jsx)(TK.g, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: Hx.viewDialogue,
                  children: Kx("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var RK = Ox(1641),
      UK = Ox(3938);

    function qK(xx, Hx, Ox, rx, Kx) {
      const hx = xx => "linear" === Kx ? xx : {
          Yh: Kx,
          point: xx
        },
        cx = {};
      for (const [Jx, tx] of rx)
        for (const [Hx, Ox] of Object.entries(xx(Jx, tx, hx))) cx[Hx] ??= {
          timeline: []
        }, cx[Hx].timeline.push(Ox);
      return {
        Th: Hx,
        loop: Ox,
        Ph: cx
      }
    }
    const LK = .547,
      VK = .022,
      wK = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      BK = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function ZK(xx, Hx, Ox) {
      const {
        drop: rx = 0,
        shift: Kx = 0,
        torso: hx = 0,
        nod: cx = 0,
        tilt: Jx = 0,
        legs: tx = [0, 0],
        arms: Sx = 0,
        spread: Dx = 0
      } = Hx, ox = LK * Math.cos(hx) - VK * Math.sin(hx), ix = LK * Math.sin(hx) + VK * Math.cos(hx), Xx = Ox([0, -rx, Kx]);
      return {
        LowerBody: {
          timeFraction: xx,
          position: Xx,
          rotation: Ox([0, 0, 0])
        },
        UpperBody: {
          timeFraction: xx,
          position: Xx,
          rotation: Ox([hx, 0, Jx])
        },
        HeadMesh: {
          timeFraction: xx,
          position: Ox([0, ox - LK - rx, ix - VK + Kx]),
          rotation: Ox([hx + cx, 0, Jx])
        },
        LegLeftMesh: {
          timeFraction: xx,
          rotation: Ox([tx[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: xx,
          rotation: Ox([tx[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: xx,
          rotation: Ox([Sx, 0, Dx])
        },
        ArmRightMesh: {
          timeFraction: xx,
          rotation: Ox([Sx, 0, -Dx])
        }
      }
    }

    function gK(xx, Hx, Ox) {
      return qK(ZK, xx, Hx, Ox, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function CK(xx) {
      return "number" === typeof xx ? [xx, xx] : xx
    }

    function kK(xx, Hx, Ox) {
      const {
        rise: rx = 0,
        shift: Kx = 0,
        torso: hx = 0,
        twist: cx = 0,
        tilt: Jx = 0,
        nod: tx = 0,
        cock: Sx = 0,
        arms: Dx = 0,
        spread: ox = 0
      } = Hx, [ix, Xx] = CK(Dx), [Ix, jx] = CK(ox);
      return {
        TorsoNode: {
          timeFraction: xx,
          position: Ox([0, rx, Kx]),
          rotation: Ox([hx, cx, Jx])
        },
        HeadMesh: {
          timeFraction: xx,
          rotation: Ox([tx, 0, Sx])
        },
        ArmLeftMesh: {
          timeFraction: xx,
          rotation: Ox([ix, 0, Ix])
        },
        ArmRightMesh: {
          timeFraction: xx,
          rotation: Ox([Xx, 0, -jx])
        }
      }
    }
    const yK = [1.0625, -1, 0];

    function vK(xx) {
      return "number" === typeof xx ? [xx, xx] : xx
    }

    function xh(xx, Hx, Ox) {
      const {
        drop: rx = 0,
        shift: Kx = 0,
        torso: hx = 0,
        tilt: cx = 0,
        nod: Jx = 0,
        cock: tx = 0,
        legs: Sx = [0, 0],
        arms: Dx = 0,
        spread: ox = 0
      } = Hx, [ix, Xx] = vK(Dx), [Ix, jx] = vK(ox), Nx = -hx, Ax = -cx, [fx, Tx, ax] = function(xx, Hx) {
        const [Ox, rx, Kx] = [-yK[0], yK[1], -yK[2]], hx = Ox * Math.cos(Hx) - rx * Math.sin(Hx), cx = Ox * Math.sin(Hx) + rx * Math.cos(Hx);
        return [hx - Ox, -(cx * Math.cos(xx) - Kx * Math.sin(xx) - rx), cx * Math.sin(xx) + Kx * Math.cos(xx) - Kx]
      }(Nx, Ax), Px = Ox([0, -rx, Kx]);
      return {
        TorsoNode: {
          timeFraction: xx,
          position: Ox([fx, Tx - rx, ax + Kx]),
          rotation: Ox([Nx, 0, Ax])
        },
        HeadMesh: {
          timeFraction: xx,
          rotation: Ox([-Jx, 0, -tx])
        },
        ArmLeftMesh: {
          timeFraction: xx,
          rotation: Ox([-ix, 0, -Ix])
        },
        ArmRightMesh: {
          timeFraction: xx,
          rotation: Ox([-Xx, 0, jx])
        },
        LegLeftMesh: {
          timeFraction: xx,
          position: Px,
          rotation: Ox([-Sx[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: xx,
          position: Px,
          rotation: Ox([-Sx[1], 0, 0])
        }
      }
    }
    var Hh = Ox(39501),
      Oh = Ox(40805),
      rh = Ox(41021);

    function Kh(xx, Hx, Ox) {
      var rx, Kx;
      const hx = function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return xx + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - xx) * Ox
        },
        [cx, Jx] = null !== (rx = xx.legs) && void 0 !== rx ? rx : [0, 0],
        [tx, Sx] = null !== (Kx = Hx.legs) && void 0 !== Kx ? Kx : [0, 0];
      return {
        drop: hx(xx.drop, Hx.drop),
        shift: hx(xx.shift, Hx.shift),
        torso: hx(xx.torso, Hx.torso),
        nod: hx(xx.nod, Hx.nod),
        tilt: hx(xx.tilt, Hx.tilt),
        legs: [hx(cx, tx), hx(Jx, Sx)],
        arms: hx(xx.arms, Hx.arms),
        spread: hx(xx.spread, Hx.spread)
      }
    }
    const hh = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      ch = gK(4400, !0, [
        [0, hh],
        [.16, {
          ...hh,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, hh],
        [.44, {
          ...hh,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, Kh(hh, wK, .7)],
        [.66, Kh(hh, wK, .78)],
        [.74, Kh(hh, BK, .65)],
        [.86, {
          ...hh,
          drop: .14
        }],
        [1, hh]
      ], "catmull-rom-spline"),
      Jh = {
        ...hh,
        drop: .14,
        torso: .3,
        spread: .4
      },
      th = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      Sh = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      Dh = {
        caveGolem: ch,
        magmaGolem: gK(3600, !0, [
          [0, Jh],
          [.12, {
            ...Jh,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...Jh,
            tilt: -.08
          }],
          [.4, {
            ...Jh,
            tilt: .06,
            drop: .11
          }],
          [.52, Kh(Jh, wK, .9)],
          [.62, Kh(Jh, BK, .8)],
          [.7, Kh(Jh, BK, .45)],
          [.78, Kh(Jh, BK, .85)],
          [.9, {
            ...Jh,
            drop: .17
          }],
          [1, Jh]
        ], "catmull-rom-spline"),
        frostWraith: function(xx, Hx, Ox) {
          return qK(kK, xx, Hx, Ox, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, th],
          [.14, {
            ...th,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...th,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...th,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...th,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...th,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...th,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...th,
            rise: .16,
            tilt: -.04
          }],
          [1, th]
        ], "catmull-rom-spline"),
        tikiTerror: function(xx, Hx, Ox) {
          return qK(xh, xx, Hx, Ox, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, Sh],
          [.16, {
            ...Sh,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, Sh],
          [.44, {
            ...Sh,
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
            ...Sh,
            drop: .1
          }],
          [1, Sh]
        ], "catmull-rom-spline")
      },
      oh = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      ih = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      Xh = Object.fromEntries(Object.entries(Dh).map((xx => {
        let [Hx, Ox] = xx;
        return [Hx, (0, rh.b)((0, Hh.e)(Ox), Hx)]
      })));

    function Ih(xx) {
      const Hx = function(xx) {
        var Hx;
        const Ox = (0, Oh.e)(xx).poseRig;
        return null !== (Hx = ih[xx]) && void 0 !== Hx ? Hx : void 0 === Ox ? null : oh[Ox]
      }(xx);
      return null === Hx ? null : Xh[Hx]
    }

    function jh(xx) {
      return {
        "--difficulty-colour": xx
      }
    }
    const Nh = (0, Wx.lazy)((() => (0, UK.b)(Ox.e(233).then((() => Ox(54898))), (xx => xx.MobPreview))));

    function Ah(xx) {
      var Hx, Ox, rx;
      let {
        picker: Kx,
        controller: hx
      } = xx;
      const {
        t: cx
      } = (0, tK.D)(), Jx = PK(), {
        page: tx
      } = Kx;
      return (0, DK.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: Jx,
        onKeyDown: xx => {
          "ArrowLeft" === xx.key ? (xx.preventDefault(), xx.stopPropagation(), hx.previous()) : "ArrowRight" === xx.key ? (xx.preventDefault(), xx.stopPropagation(), hx.next()) : aK(xx)
        },
        style: jh(tx.colour),
        children: [(0, DK.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, DK.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: Kx.dungeonName
          }), (0, DK.jsx)(TK.j, {
            padIgnore: !0,
            onClick: hx.dismiss
          })]
        }), (0, DK.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, DK.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, DK.jsx)(TK.g, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !Kx.canPrevious,
              onClick: hx.previous,
              children: (0, DK.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, DK.jsx)(RK.e, {
                  name: "angle-up"
                })
              })
            }), (0, DK.jsxs)("div", {
              className: HK()("SkyblockBossPickerBoss", {
                Locked: !tx.unlocked
              }),
              children: [null !== tx.bossMobType && (0, DK.jsx)(Wx.Suspense, {
                fallback: (0, DK.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, DK.jsx)(Nh, {
                  className: "SkyblockBossPickerModel",
                  mobType: tx.bossMobType,
                  variation: tx.bossMobVariation,
                  animation: null !== (Hx = Ih(tx.bossMobType)) && void 0 !== Hx ? Hx : void 0
                })
              }), null === tx.bossMobType && (0, DK.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, DK.jsx)(TK.g, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !Kx.canNext,
              onClick: hx.next,
              children: (0, DK.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, DK.jsx)(RK.e, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, DK.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, DK.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [tx.beaten && (0, DK.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), tx.label]
            }), (0, DK.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (Ox = tx.bossName) && void 0 !== Ox ? Ox : "???"
            }), (0, DK.jsxs)("span", {
              className: HK()("SkyblockBossPickerRecord", {
                Locked: null !== tx.lockedHint
              }),
              children: [null !== tx.lockedHintHighlight && (0, DK.jsxs)(DK.Fragment, {
                children: [tx.lockedHintHighlight.before, (0, DK.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: jh(tx.lockedHintHighlight.colour),
                  children: [null !== tx.lockedHintHighlight.icon && (0, DK.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, DK.jsx)(hK.b, {
                      itemName: tx.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), tx.lockedHintHighlight.name]
                }), tx.lockedHintHighlight.after]
              }), null === tx.lockedHintHighlight && (null !== (rx = tx.lockedHint) && void 0 !== rx ? rx : tx.summary)]
            })]
          }), (0, DK.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: Kx.pages.map((xx => (0, DK.jsx)("span", {
              className: HK()("SkyblockBossPickerDot", {
                Current: xx.current,
                Locked: !xx.unlocked
              }),
              style: jh(xx.colour)
            }, xx.difficulty)))
          }), (0, DK.jsx)(TK.r, {
            className: "SkyblockBossPickerFight",
            disabled: !tx.unlocked,
            onClick: hx.enter,
            children: cx("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function fh(xx) {
      let {
        dungeon: Hx,
        select: Ox
      } = xx;
      return (0, DK.jsxs)(TK.g, {
        className: HK()("SkyblockDungeonCard", {
          Selected: Hx.selected
        }),
        onClick: () => {
          Ox(Hx.id)
        },
        children: [(0, DK.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, DK.jsx)("strong", {
            children: Hx.name
          }), (0, DK.jsx)("span", {
            children: Hx.beatenSummary
          })]
        }), (0, DK.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: Hx.difficulties.map((xx => (0, DK.jsxs)("span", {
            className: HK()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: xx.beaten
            }),
            style: jh(xx.colour),
            title: xx.summary,
            children: [xx.beaten && (0, DK.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), xx.label]
          }, xx.difficulty)))
        })]
      })
    }

    function Th(xx) {
      let {
        controller: Hx
      } = xx;
      const Ox = (0, SK.i)(ZH, Hx.getSnapshot()),
        {
          t: rx
        } = (0, tK.D)(),
        Kx = PK();
      return Ox.enabled ? (0, DK.jsxs)(fK.e, {
        show: Ox.open,
        close: Hx.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [Ox.picker && (0, DK.jsx)(Ah, {
          picker: Ox.picker,
          controller: Hx
        }), !Ox.picker && (0, DK.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: Kx,
          onKeyDown: aK,
          children: [(0, DK.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, DK.jsxs)("div", {
              children: [(0, DK.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: rx("skyblockGame:dungeons")
              }), (0, DK.jsx)("p", {
                children: rx("skyblockGame:dungeonsIntro")
              })]
            }), (0, DK.jsx)(TK.j, {
              padIgnore: !0,
              onClick: Hx.dismiss
            })]
          }), (0, DK.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, DK.jsx)("div", {
              className: "SkyblockDungeonList",
              children: Ox.dungeons.map((xx => (0, DK.jsx)(fh, {
                dungeon: xx,
                select: Hx.select
              }, xx.id)))
            }), Ox.detail && (0, DK.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, DK.jsx)("h3", {
                children: Ox.detail.name
              }), (0, DK.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: Ox.detail.difficulties.map((xx => (0, DK.jsxs)("li", {
                  className: HK()("SkyblockDungeonRecord", {
                    Beaten: xx.beaten
                  }),
                  children: [(0, DK.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: jh(xx.colour),
                    children: [xx.beaten && (0, DK.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), xx.label]
                  }), (0, DK.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: xx.summary
                  })]
                }, xx.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function ah(xx) {
      let {
        collection: Hx,
        select: Ox
      } = xx;
      return (0, DK.jsxs)(TK.g, {
        className: HK()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: Hx.selected,
          Locked: Hx.locked
        }),
        ariaPressed: Hx.selected,
        onClick: () => {
          Ox(Hx.id)
        },
        children: [(0, DK.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, DK.jsx)(hK.b, {
            itemName: Hx.icon,
            amount: 0
          })
        }), (0, DK.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, DK.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, DK.jsx)("strong", {
              children: Hx.name
            }), (0, DK.jsx)("span", {
              children: Hx.tier
            })]
          }), (0, DK.jsx)(zK, {
            percent: Hx.percent,
            label: `${Hx.name}: ${Hx.progress}`
          }), (0, DK.jsx)("span", {
            className: "SkyblockSkillXp",
            children: Hx.progress
          })]
        })]
      })
    }

    function Ph(xx) {
      let {
        collection: Hx
      } = xx;
      const {
        t: Ox
      } = (0, tK.D)();
      return (0, DK.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, DK.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, DK.jsx)(hK.b, {
            itemName: Hx.icon,
            amount: 0
          })
        }), (0, DK.jsx)("h3", {
          children: Hx.name
        }), (0, DK.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: Hx.tier
        }), (0, DK.jsx)("p", {
          children: Hx.locked ? Ox("skyblockGame:collectionLocked") : Hx.count
        }), null !== Hx.nextReward && (0, DK.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, DK.jsx)("strong", {
            children: Ox("skyblockGame:collectionNextReward")
          }), (0, DK.jsx)("span", {
            children: Hx.nextReward
          })]
        }), (0, DK.jsx)(zK, {
          percent: Hx.percent,
          label: Hx.progress
        }), (0, DK.jsx)("p", {
          children: Hx.progress
        })]
      })
    }

    function zh(xx) {
      let {
        controller: Hx
      } = xx;
      const Ox = (0, SK.i)(jO, Hx.getSnapshot()),
        {
          t: rx
        } = (0, tK.D)(),
        Kx = PK();
      return Ox.enabled ? (0, DK.jsx)(fK.e, {
        show: Ox.open,
        close: Hx.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, DK.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: Kx,
          onKeyDown: aK,
          children: [(0, DK.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, DK.jsxs)("div", {
              children: [(0, DK.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: rx("skyblockGame:collections")
              }), (0, DK.jsxs)("p", {
                children: [rx("skyblockGame:collectionsIntro"), " ", Ox.tiersUnlocked]
              })]
            }), (0, DK.jsx)(TK.j, {
              padIgnore: !0,
              onClick: Hx.dismiss
            })]
          }), (0, DK.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: Ox.categories.map((xx => (0, DK.jsxs)(TK.g, {
              className: HK()("SkyblockCollectionCategory", {
                Selected: xx.selected
              }),
              ariaPressed: xx.selected,
              padTabSelected: xx.selected,
              onClick: () => {
                Hx.selectCategory(xx.id)
              },
              children: [(0, DK.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, DK.jsx)(hK.b, {
                  itemName: xx.icon,
                  amount: 0
                })
              }), (0, DK.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, DK.jsx)("strong", {
                  children: xx.label
                }), (0, DK.jsx)("span", {
                  children: xx.tiers
                })]
              })]
            }, xx.id)))
          }), (0, DK.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, DK.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: Ox.collections.map((xx => (0, DK.jsx)(ah, {
                collection: xx,
                select: Hx.select
              }, xx.id)))
            }), Ox.detail && (0, DK.jsx)(Ph, {
              collection: Ox.detail
            })]
          })]
        })
      }) : null
    }
    const Wh = ["completed", "active", "available", "locked"],
      Yh = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function Fh(xx) {
      let {
        controller: Hx
      } = xx;
      const Ox = (0, SK.i)(dO, Hx.getSnapshot()),
        {
          t: rx
        } = (0, tK.D)(),
        Kx = PK();
      return Ox.enabled ? (0, DK.jsx)(fK.e, {
        show: Ox.open,
        close: Hx.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, DK.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: Kx,
          onKeyDown: aK,
          children: [(0, DK.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, DK.jsxs)("div", {
              children: [(0, DK.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: rx("skyblockDevQuests:title")
              }), (0, DK.jsx)("p", {
                children: rx("skyblockDevQuests:intro")
              })]
            }), (0, DK.jsx)(TK.j, {
              onClick: Hx.dismiss
            })]
          }), (0, DK.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [Wh.map((xx => (0, DK.jsx)("span", {
              className: HK()("SkyblockQuestGraphLegendState", xx),
              children: rx(`skyblockDevQuests:state_${xx}`)
            }, xx))), Yh.map((xx => (0, DK.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, DK.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, DK.jsx)("line", {
                  className: HK()("SkyblockQuestGraphEdge", xx),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), rx(`skyblockDevQuests:edge_${xx}`)]
            }, xx)))]
          }), (0, DK.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, DK.jsxs)("div", {
              className: HK()("SkyblockQuestGraphCanvas", {
                Planning: Ox.planning
              }),
              style: {
                width: Ox.width,
                height: Ox.height
              },
              children: [(0, DK.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: Ox.width,
                height: Ox.height,
                "aria-hidden": "true",
                children: [(0, DK.jsx)("defs", {
                  children: (0, DK.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, DK.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), Ox.edges.map((xx => (0, DK.jsx)("path", {
                  className: HK()("SkyblockQuestGraphEdge", xx.kind, {
                    InPlan: xx.inPlan
                  }),
                  d: xx.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, xx.key)))]
              }), Ox.nodes.map((xx => (0, DK.jsxs)("button", {
                type: "button",
                className: HK()("SkyblockQuestGraphNode", xx.state, {
                  InPlan: xx.inPlan,
                  Hovered: xx.hovered
                }),
                style: {
                  left: xx.left,
                  top: xx.top,
                  width: 190,
                  height: 52
                },
                title: xx.id,
                onMouseEnter: () => {
                  Hx.hover(xx.id)
                },
                onMouseLeave: () => {
                  Hx.hover(null)
                },
                onFocus: () => {
                  Hx.hover(xx.id)
                },
                onBlur: () => {
                  Hx.hover(null)
                },
                onClick: () => {
                  Hx.jump(xx.id)
                },
                children: [(0, DK.jsx)("strong", {
                  children: xx.name
                }), (0, DK.jsx)("span", {
                  children: xx.detail
                })]
              }, xx.id)))]
            })
          })]
        })
      }) : null
    }
    const uh = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      dh = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${UO}ms`,
        "--forge-duration": "2150ms"
      },
      Gh = Array.from({
        length: 18
      }, ((xx, Hx) => ({
        "--ember-left": `${(4+92*(.618034*Hx%1)).toFixed(1)}%`,
        "--ember-size": 3 + Hx % 3 * 2 + "px",
        "--ember-drift": 14 * (Hx % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*Hx%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*Hx%8).toFixed(2)}s`
      })));

    function bh(xx) {
      if (xx.style.removeProperty("--part-size"), null === xx.parentElement || "wrap" === getComputedStyle(xx.parentElement).flexWrap) return;
      const Hx = [...xx.children],
        Ox = getComputedStyle(xx),
        rx = parseFloat(Ox.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        Kx = (xx.clientHeight - parseFloat(Ox.rowGap) * (Hx.length - 1)) / Hx.length,
        hx = Hx.map((xx => {
          const Hx = getComputedStyle(xx),
            Ox = xx.querySelector("h3"),
            hx = xx.querySelector(".SkyblockForgeParts");
          if (null === Ox || null === hx) return rx;
          const cx = Kx - parseFloat(Hx.paddingTop) - parseFloat(Hx.paddingBottom) - Ox.offsetHeight - parseFloat(getComputedStyle(Ox).marginBottom),
            Jx = parseFloat(getComputedStyle(hx).columnGap),
            tx = hx.children.length;
          let Sx = 0;
          for (let rx = 1; rx <= tx; rx++) {
            const xx = Math.ceil(tx / rx);
            Sx = Math.max(Sx, Math.min((hx.clientWidth - Jx * (rx - 1)) / rx, (cx - Jx * (xx - 1)) / xx))
          }
          return Sx
        }));
      xx.style.setProperty("--part-size", `${Math.floor(Math.max(rx,Math.min(...hx)))}px`)
    }

    function Mh(xx) {
      var Hx, Ox, rx, Kx, hx;
      let {
        controller: cx
      } = xx;
      const Jx = (0, SK.i)(gO, cx.getSnapshot()),
        {
          t: tx
        } = (0, tK.D)(),
        Sx = PK(),
        Dx = function() {
          const xx = (0, Wx.useRef)(null),
            Hx = (0, Wx.useRef)(null);
          return (0, Wx.useLayoutEffect)((() => {
            null !== xx.current && bh(xx.current)
          })), (0, Wx.useCallback)((Ox => {
            var rx;
            null === (rx = Hx.current) || void 0 === rx || rx.disconnect(), Hx.current = null, xx.current = Ox, null !== Ox && (Hx.current = new ResizeObserver((() => {
              bh(Ox)
            })), Hx.current.observe(Ox))
          }), [])
        }(),
        ix = function(xx) {
          const Hx = (0, Wx.useRef)(null);
          return (0, Wx.useLayoutEffect)((() => {
            const xx = Hx.current;
            if (null !== xx) {
              xx.style.removeProperty("font-size");
              for (let Hx = 1.7; Hx > 1.1 && xx.scrollWidth > xx.clientWidth; Hx -= .1) xx.style.fontSize = Hx - .1 + "rem"
            }
          }), [xx]), (0, Wx.useCallback)((xx => {
            Hx.current = xx
          }), [])
        }(null === (Hx = Jx.preview) || void 0 === Hx ? void 0 : Hx.name),
        Xx = (0, Wx.useRef)(null),
        Ix = (0, Wx.useRef)({}),
        jx = Jx.forging,
        Nx = null !== (Ox = null === jx || void 0 === jx ? void 0 : jx.preview.tier) && void 0 !== Ox ? Ox : 0,
        Ax = null !== (rx = null === jx || void 0 === jx ? void 0 : jx.preview.named) && void 0 !== rx && rx,
        fx = (0, Wx.useMemo)((() => {
          return null === jx ? null : {
            flames: (xx = Nx, Hx = Ax, Array.from({
              length: 26 + 6 * xx + (Hx ? 20 : 0)
            }, ((xx, Hx) => {
              const Ox = Hx < 6,
                rx = Math.random() * Math.PI * 2,
                Kx = Ox ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                hx = Math.cos(rx) * Kx,
                cx = Math.sin(rx) * Kx - 2 - 3 * Math.random(),
                Jx = Math.random(),
                [tx, Sx, Dx] = Ox ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : Jx < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : Jx < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [Jx < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": tx,
                "--x0": `${(.15*hx).toFixed(2)}rem`,
                "--y0": `${(.15*cx).toFixed(2)}rem`,
                "--x": `${hx.toFixed(2)}rem`,
                "--y": `${cx.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${Sx.toFixed(2)}rem`,
                "--duration": `${Math.round(Dx)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: VO(Nx, Ax)
          };
          var xx, Hx
        }), [null === jx || void 0 === jx ? void 0 : jx.id]);
      if (!Jx.enabled) return null;
      const Tx = Jx.preview,
        ax = Jx.arriving,
        Px = null !== ax && !ax.sameSword,
        zx = null !== Tx && (0, DK.jsx)(hK.b, {
          itemName: Tx.baseSword,
          amount: 0,
          enchantmentTier: Tx.enchantmentTier
        });
      return (0, DK.jsx)(fK.e, {
        show: Jx.open,
        close: cx.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, DK.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: Sx,
          onKeyDown: aK,
          children: [(0, DK.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: Gh.map(((xx, Hx) => (0, DK.jsx)("span", {
              style: xx
            }, Hx)))
          }), (0, DK.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, DK.jsxs)("div", {
              children: [(0, DK.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: tx("skyblockGame:forgeTitle")
              }), (0, DK.jsx)("p", {
                children: tx("skyblockGame:forgeIntro")
              })]
            }), (0, DK.jsx)(TK.j, {
              onClick: cx.dismiss
            })]
          }), (0, DK.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, DK.jsx)("div", {
              ref: Dx,
              className: HK()("SkyblockForgeSlots", {
                Locked: null !== jx
              }),
              children: Jx.slots.map((xx => (0, DK.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, DK.jsx)("h3", {
                  children: xx.label
                }), (0, DK.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: xx.parts.map((Hx => (0, DK.jsx)("button", {
                    type: "button",
                    className: HK()("SkyblockForgePart", {
                      Selected: Hx.selected,
                      Missing: Hx.placeholder
                    }),
                    disabled: Hx.placeholder,
                    title: Hx.placeholder ? tx("skyblockGame:forgePickParts") : Hx.itemName,
                    "aria-pressed": Hx.selected,
                    onClick: () => {
                      cx.select(xx.kind, Hx.material)
                    },
                    children: (0, DK.jsx)(hK.b, {
                      itemName: Hx.itemName,
                      amount: Hx.owned
                    })
                  }, Hx.material)))
                })]
              }, xx.kind)))
            }), (0, DK.jsxs)("div", {
              className: HK()("SkyblockForgeAnvil", {
                Named: null === Tx || void 0 === Tx ? void 0 : Tx.named
              }),
              style: {
                "--tier": null === Tx ? "transparent" : ox.pb[Tx.enchantmentTier]
              },
              children: [(0, DK.jsxs)("div", {
                className: HK()("SkyblockForgeAltar", {
                  Forging: null !== jx
                }),
                style: null === jx ? void 0 : dh,
                children: [(0, DK.jsxs)("div", {
                  className: HK()("SkyblockForgeMount", {
                    Arrive: null !== ax
                  }),
                  children: [null === Tx && (0, DK.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, DK.jsx)(hK.b, {
                      itemName: Jx.unformedSword,
                      amount: 0
                    })
                  }), null !== Tx && (0, DK.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== Tx && null === jx && (0, DK.jsx)("div", {
                    ref: Xx,
                    className: "SkyblockForgeFloat",
                    children: (0, DK.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: zx
                    })
                  }), null !== Tx && (0, DK.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: LO.map(((xx, Hx) => (0, DK.jsx)("span", {
                      className: HK()({
                        Rune: "" !== xx.rune
                      }),
                      style: xx.style,
                      children: xx.rune
                    }, Hx)))
                  }), null !== jx && null !== fx && (0, DK.jsxs)(DK.Fragment, {
                    children: [(0, DK.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, DK.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: fx.flames.map(((xx, Hx) => (0, DK.jsx)("span", {
                        style: xx
                      }, Hx)))
                    }), (0, DK.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: Ix.current,
                      children: (0, DK.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: zx
                      })
                    }), (0, DK.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, DK.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (Nx >= 4 || Ax) && (0, DK.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, DK.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: fx.sparks.map(((xx, Hx) => (0, DK.jsx)("span", {
                        style: xx
                      }, Hx)))
                    }), (0, DK.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, DK.jsx)("p", {
                  className: HK()("SkyblockForgeStatus", null === (Kx = Jx.status) || void 0 === Kx ? void 0 : Kx.tone),
                  children: null === (hx = Jx.status) || void 0 === hx ? void 0 : hx.text
                })]
              }), null === Tx && (0, DK.jsx)("p", {
                className: HK()("SkyblockForgeName Waiting", {
                  ArriveText: Px
                }),
                children: tx(Jx.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== Tx && (0, DK.jsx)("h3", {
                ref: ix,
                className: HK()("SkyblockForgeName", {
                  ArriveText: Px
                }),
                title: Tx.name,
                children: Tx.name
              }), (null === Tx || void 0 === Tx ? void 0 : Tx.named) && (0, DK.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: tx("skyblockGame:forgeSecret")
              }), (0, DK.jsxs)(TK.r, {
                className: "SkyblockForgeButton",
                disabled: !Jx.canForge,
                title: null === Tx ? void 0 : tx("skyblockGame:forgeCoalOwned", {
                  owned: String(Jx.coalOwned)
                }),
                onClick: () => {
                  Ix.current = function(xx) {
                    const Hx = null === xx ? "none" : getComputedStyle(xx).transform,
                      Ox = new DOMMatrixReadOnly("none" === Hx ? void 0 : Hx);
                    return {
                      "--settle-y": `${Ox.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(Ox.b,Ox.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(Xx.current), ZO(), cx.forge(!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
                },
                children: [tx("skyblockGame:forgeButton"), null !== Tx && (0, DK.jsxs)("span", {
                  className: HK()("SkyblockForgeCost", {
                    Short: Tx.coalShort
                  }),
                  children: [(0, DK.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, DK.jsx)(hK.b, {
                      itemName: mO.d,
                      amount: 0
                    })
                  }), Tx.coalCost]
                })]
              })]
            }), (0, DK.jsxs)("div", {
              className: HK()("SkyblockForgeDetails", {
                Named: null === Tx || void 0 === Tx ? void 0 : Tx.named
              }),
              children: [(0, DK.jsx)("p", {
                className: HK()("SkyblockForgeLore", {
                  ArriveText: Px
                }),
                title: null === Tx || void 0 === Tx ? void 0 : Tx.lore,
                children: null === Tx || void 0 === Tx ? void 0 : Tx.lore
              }), (0, DK.jsxs)("dl", {
                className: HK()("SkyblockForgeStats", {
                  ArriveText: Px
                }),
                children: [null === Tx && uh.map((xx => (0, DK.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, DK.jsx)("dt", {
                    children: tx(xx)
                  }), (0, DK.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, xx))), null === Tx || void 0 === Tx ? void 0 : Tx.stats.map((xx => (0, DK.jsxs)("div", {
                  className: HK()("SkyblockForgeStat", {
                    Better: xx.better
                  }),
                  children: [(0, DK.jsx)("dt", {
                    children: xx.label
                  }), (0, DK.jsx)("dd", {
                    children: xx.value
                  })]
                }, xx.label)))]
              }), (0, DK.jsx)("ul", {
                className: HK()("SkyblockForgeEffects", {
                  ArriveText: Px
                }),
                children: null === Tx || void 0 === Tx ? void 0 : Tx.effects.map((xx => (0, DK.jsx)("li", {
                  children: xx
                }, xx)))
              })]
            })]
          })]
        })
      })
    }
    var Qh = Ox(41023);
    const mh = "Doom Rivet",
      sh = "Doom Crest",
      nh = {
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

    function lh(xx) {
      let {
        controller: Hx
      } = xx;
      const Ox = (0, SK.i)(yO, Hx.getSnapshot()),
        rx = PK();
      return Ox.enabled ? (0, DK.jsx)(Qh.e, {
        keys: nh,
        open: Ox.open,
        onDismiss: Hx.dismiss,
        wallet: [{
          itemName: mh,
          amount: Ox.rivetsOwned
        }, {
          itemName: sh,
          amount: Ox.crestsOwned
        }],
        deals: Ox.deals.map((xx => ({
          ...xx,
          prices: [{
            itemName: mh,
            amount: xx.rivets,
            owned: Ox.rivetsOwned
          }, {
            itemName: sh,
            amount: xx.crests,
            owned: Ox.crestsOwned
          }].filter((xx => {
            let {
              amount: Hx
            } = xx;
            return Hx > 0
          }))
        }))),
        rotatesAtMs: Ox.rotatesAtMs,
        status: Ox.status,
        pending: Ox.pending,
        boughtCount: Ox.boughtCount,
        onBuy: Hx.buy,
        panelRef: rx,
        onKeyDown: aK
      }) : null
    }

    function eh(xx) {
      let {
        phase: Hx,
        className: Ox
      } = xx;
      return (0, DK.jsx)("span", {
        className: HK()("SkyblockMoon", `Moon-${Hx}`, Ox),
        "aria-hidden": "true"
      })
    }

    function ph(xx) {
      let {
        controller: Hx
      } = xx;
      const Ox = (0, SK.i)(Hr, Hx.getSnapshot()),
        {
          t: rx
        } = (0, tK.D)();
      return Ox.enabled ? (0, DK.jsx)(rK.d, {
        placement: "statBars",
        children: (0, DK.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: HK()("SkyblockPassageChip", Ox.open && "Open"),
          "aria-label": rx("skyblockGame:passageChipLabel", {
            phase: Ox.phaseName
          }),
          title: rx("skyblockGame:passageChipLabel", {
            phase: Ox.phaseName
          }),
          onMouseDown: xx => {
            xx.preventDefault()
          },
          onClick: Hx.toggle,
          children: (0, DK.jsx)(eh, {
            phase: Ox.phase
          }, Ox.phase)
        })
      }) : null
    }

    function Eh(xx) {
      let {
        fish: Hx
      } = xx;
      return (0, DK.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, DK.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, DK.jsx)(hK.b, {
            itemName: Hx.itemName,
            amount: 0
          })
        }), (0, DK.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, DK.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: Hx.displayName
          }), (0, DK.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: Hx.where
          })]
        })]
      })
    }

    function Rh(xx) {
      let {
        controller: Hx
      } = xx;
      const Ox = (0, SK.i)(Hr, Hx.getSnapshot()),
        {
          t: rx
        } = (0, tK.D)(),
        Kx = PK();
      return Ox.enabled ? (0, DK.jsx)(fK.e, {
        show: Ox.open,
        close: Hx.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, DK.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: Kx,
          onKeyDown: aK,
          children: [(0, DK.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, DK.jsx)(eh, {
              phase: Ox.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, DK.jsxs)("div", {
              children: [(0, DK.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: rx("skyblockGame:passageTitle")
              }), (0, DK.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: Ox.phaseName
              })]
            }), (0, DK.jsx)(TK.j, {
              padIgnore: !0,
              onClick: Hx.dismiss
            })]
          }), (0, DK.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: rx("skyblockGame:passageIntro")
          }), (0, DK.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, DK.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, DK.jsx)("h3", {
                children: rx("skyblockGame:passageVisiting")
              }), (0, DK.jsx)("ul", {
                className: "SkyblockPassageList",
                children: Ox.visitors.map((xx => (0, DK.jsx)(Eh, {
                  fish: xx
                }, xx.itemName)))
              })]
            }), (0, DK.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== Ox.resting && (0, DK.jsxs)(DK.Fragment, {
                children: [(0, DK.jsx)("h3", {
                  children: rx("skyblockGame:passageResting")
                }), (0, DK.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, DK.jsx)(Eh, {
                    fish: Ox.resting
                  })
                })]
              }), (0, DK.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, DK.jsx)(eh, {
                  phase: Ox.nextPhase
                }), (0, DK.jsx)("span", {
                  children: Ox.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function Uh() {
      return (0, DK.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((xx => (0, DK.jsx)("i", {
          style: {
            "--sparkle-index": xx
          }
        }, xx)))
      })
    }

    function qh(xx) {
      var Hx;
      let {
        charm: Ox,
        view: rx,
        controller: Kx
      } = xx;
      const {
        t: hx
      } = (0, tK.D)(), cx = rx.shop, Jx = (null === (Hx = rx.sparkle) || void 0 === Hx ? void 0 : Hx.id) === Ox.id;
      return (0, DK.jsxs)("li", {
        className: HK()("SkyblockLampLightCharm", Ox.owned && "Owned", Ox.socketed && "Socketed"),
        children: [Jx && (0, DK.jsx)(Uh, {}, rx.sparkle.count), (0, DK.jsx)("h4", {
          children: Ox.name
        }), (0, DK.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: Ox.effect
        }), (0, DK.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: Ox.lines.map((xx => (0, DK.jsxs)("li", {
            className: HK()("SkyblockLampLightOddsLine", "better" === xx.tone ? "Better" : "worse" === xx.tone ? "Worse" : "Same"),
            children: [(0, DK.jsx)("span", {
              className: "Before",
              children: xx.before
            }), (0, DK.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, DK.jsx)("span", {
              className: "After",
              children: xx.after
            })]
          }, xx.label)))
        }), (0, DK.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: Ox.owned ? Ox.socketed ? (0, DK.jsxs)(DK.Fragment, {
            children: [(0, DK.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: hx("skyblockGame:lampLightSocketed")
            }), (0, DK.jsx)(TK.R, {
              disabled: !rx.canCommand,
              ariaLabel: hx("skyblockGame:lampLightRemoveLabel", {
                charm: Ox.name
              }),
              onClick: () => {
                Kx.socket(null)
              },
              children: hx("skyblockGame:lampLightRemove")
            })]
          }) : (0, DK.jsx)(TK.g, {
            disabled: !rx.canCommand || !cx.heldRod,
            ariaLabel: hx("skyblockGame:lampLightSocketLabel", {
              charm: Ox.name
            }),
            onClick: () => {
              Kx.socket(Ox.id)
            },
            children: hx("skyblockGame:lampLightSocket")
          }) : (0, DK.jsx)(TK.g, {
            disabled: !rx.canCommand || !Ox.affordable,
            ariaLabel: hx("skyblockGame:lampLightBuyLabel", {
              item: Ox.name,
              cost: Ox.cost
            }),
            onClick: () => {
              Kx.buy(Ox.id)
            },
            children: Ox.cost
          })
        })]
      })
    }

    function Lh(xx) {
      var Hx;
      let {
        tint: Ox,
        view: rx,
        controller: Kx
      } = xx;
      const {
        t: hx
      } = (0, tK.D)();
      return (0, DK.jsxs)("li", {
        className: HK()("SkyblockLampLightTint", Ox.wearing && "Wearing"),
        style: {
          "--tint-colour": Ox.colour
        },
        children: [(null === (Hx = rx.sparkle) || void 0 === Hx ? void 0 : Hx.id) === Ox.id && (0, DK.jsx)(Uh, {}, rx.sparkle.count), (0, DK.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, DK.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: Ox.name
        }), Ox.wearing ? (0, DK.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: hx("skyblockGame:lampLightWearing")
        }) : (0, DK.jsx)(TK.g, {
          disabled: !rx.canCommand || !Ox.owned && !Ox.affordable,
          ariaLabel: Ox.owned ? hx("skyblockGame:lampLightWearLabel", {
            tint: Ox.name
          }) : hx("skyblockGame:lampLightBuyLabel", {
            item: Ox.name,
            cost: Ox.cost
          }),
          onClick: () => {
            Ox.owned ? Kx.wearTint(Ox.id) : Kx.buy(Ox.id)
          },
          children: Ox.owned ? hx("skyblockGame:lampLightWear") : Ox.cost
        })]
      })
    }

    function Vh(xx) {
      let {
        controller: Hx
      } = xx;
      const Ox = (0, SK.i)(jr, Hx.getSnapshot()),
        {
          t: rx
        } = (0, tK.D)(),
        Kx = Ox.shop;
      return (0, DK.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, DK.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, DK.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: Ox.balance
          }), (0, DK.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": Ox.releasing,
            className: HK()("SkyblockLampLightSwitch", Ox.releasing && "On"),
            disabled: Ox.releasing ? "ready" !== Ox.status : !Ox.canCommand,
            onClick: () => {
              Hx.setRelease(!Ox.releasing)
            },
            children: [(0, DK.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, DK.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), rx("skyblockGame:lampLightRelease")]
          }), (0, DK.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: rx("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== Ox.notice && (0, DK.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: Ox.notice
        }), null !== Kx && (0, DK.jsxs)(DK.Fragment, {
          children: [(0, DK.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, DK.jsx)("h3", {
              children: rx("skyblockGame:lampLightCharms")
            }), (0, DK.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: Kx.oddsFor
            }), (0, DK.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((xx => (0, DK.jsx)("button", {
                type: "button",
                "aria-pressed": Ox.situation === xx,
                className: HK()("SkyblockLampLightSituation", Ox.situation === xx && "Selected"),
                onClick: () => {
                  Hx.setSituation(xx)
                },
                children: rx("open" === xx ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, xx)))
            })]
          }), !Kx.heldRod && (0, DK.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: rx("skyblockGame:lampLightHoldRod")
          }), (0, DK.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: Kx.charms.map((xx => (0, DK.jsx)(qh, {
              charm: xx,
              view: Ox,
              controller: Hx
            }, xx.id)))
          }), (0, DK.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, DK.jsx)("h3", {
              children: rx("skyblockGame:lampLightTints")
            })
          }), (0, DK.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, DK.jsxs)("li", {
              className: HK()("SkyblockLampLightTint", "Islands", Kx.wearingIslandColours && "Wearing"),
              children: [(0, DK.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, DK.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: rx("skyblockGame:lampLightIslandColours")
              }), Kx.wearingIslandColours ? (0, DK.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: rx("skyblockGame:lampLightWearing")
              }) : (0, DK.jsx)(TK.g, {
                disabled: !Ox.canCommand,
                ariaLabel: rx("skyblockGame:lampLightWearLabel", {
                  tint: rx("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  Hx.wearTint(null)
                },
                children: rx("skyblockGame:lampLightWear")
              })]
            }), Kx.tints.map((xx => (0, DK.jsx)(Lh, {
              tint: xx,
              view: Ox,
              controller: Hx
            }, xx.id)))]
          })]
        })]
      })
    }

    function wh(xx) {
      let {
        controller: Hx
      } = xx;
      const Ox = (0, SK.i)(jr, Hx.getSnapshot()),
        {
          t: rx
        } = (0, tK.D)();
      return Ox.releasing ? (0, DK.jsx)(rK.d, {
        children: (0, DK.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            Hx.setRelease(!1)
          },
          children: [(0, DK.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, DK.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [rx("skyblockGame:lampLightReleasing"), " \xb7 ", Ox.balance]
          }), (0, DK.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: rx("skyblockGame:lampLightKeepCatches")
          }), null !== Ox.gained && (0, DK.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: Ox.gained.text
          }, Ox.gained.count)]
        })
      }) : null
    }

    function Bh(xx) {
      let {
        island: Hx,
        view: Ox,
        aim: rx
      } = xx;
      const {
        t: Kx
      } = (0, tK.D)(), hx = Hx.featuredFish;
      return (0, DK.jsxs)("li", {
        className: HK()("SkyblockKeepersChairIsland", `Island-${Hx.id}`, Hx.favoured && "Aimed", !Hx.relit && "Dark"),
        children: [(0, DK.jsx)("h3", {
          children: Hx.name
        }), Hx.relit && null !== hx ? (0, DK.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, DK.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: Kx("skyblockGame:keepersChairTideNotice")
          }), (0, DK.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, DK.jsx)(hK.b, {
              itemName: hx.itemName,
              amount: 0
            })
          }), (0, DK.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: hx.displayName
          })]
        }) : (0, DK.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, DK.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: Kx("skyblockGame:keepersChairDark")
          })
        }), Hx.relit && (Hx.favoured ? (0, DK.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: Kx("skyblockGame:keepersChairAimed")
        }) : (0, DK.jsx)(TK.g, {
          className: "SkyblockKeepersChairAim",
          disabled: !Ox.canAim,
          ariaLabel: Kx("skyblockGame:keepersChairAimLabel", {
            island: Hx.name
          }),
          onClick: () => {
            rx(Hx.id)
          },
          children: Kx("skyblockGame:keepersChairAim")
        }))]
      }, Hx.favoured ? Ox.aimedCount : 0)
    }

    function Zh(xx) {
      let {
        controller: Hx,
        lampLight: Ox
      } = xx;
      const rx = (0, SK.i)(Jr, Hx.getSnapshot()),
        Kx = (0, SK.i)(jr, Ox.getSnapshot()),
        [hx, cx] = (0, Wx.useState)("lamp"),
        {
          t: Jx
        } = (0, tK.D)(),
        tx = PK();
      if (!rx.enabled) return null;
      const Sx = "light" === hx && Kx.enabled;
      return (0, DK.jsx)(fK.e, {
        show: rx.open,
        close: Hx.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, DK.jsxs)("section", {
          className: HK()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", Sx && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: tx,
          onKeyDown: aK,
          children: [(0, DK.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, DK.jsxs)("div", {
              children: [(0, DK.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: Jx("skyblockGame:keepersChairTitle")
              }), (0, DK.jsx)("p", {
                children: Jx(Sx ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, DK.jsx)(TK.j, {
              padIgnore: !0,
              ariaLabel: Jx("skyblockGame:keepersChairClose"),
              onClick: Hx.dismiss
            })]
          }), Kx.enabled && (0, DK.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((xx => (0, DK.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === xx === Sx,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === xx === Sx ? "true" : void 0,
              className: HK()("SkyblockKeepersChairTab", "light" === xx === Sx && "Selected"),
              onClick: () => {
                cx(xx)
              },
              children: [Jx("lamp" === xx ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === xx && (0, DK.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: Kx.balance
              })]
            }, xx)))
          }), Sx ? (0, DK.jsx)(Vh, {
            controller: Ox
          }) : (0, DK.jsx)(gh, {
            view: rx,
            controller: Hx
          })]
        })
      })
    }

    function gh(xx) {
      let {
        view: Hx,
        controller: Ox
      } = xx;
      const {
        t: rx
      } = (0, tK.D)();
      return (0, DK.jsxs)(DK.Fragment, {
        children: [(0, DK.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: Hx.islands.map((xx => (0, DK.jsx)(Bh, {
            island: xx,
            view: Hx,
            aim: Ox.aim
          }, xx.id)))
        }), null !== Hx.almanac && (0, DK.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, DK.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: rx("skyblockGame:passageTitle")
          }), (0, DK.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, DK.jsx)(eh, {
              phase: Hx.almanac.phase
            }), Hx.almanac.phaseName]
          }), (0, DK.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, DK.jsx)(eh, {
              phase: Hx.almanac.nextPhase
            }), Hx.almanac.next]
          })]
        }), (0, DK.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, DK.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: rx("skyblockGame:keepersChairFavour")
          }), Hx.aimed && (0, DK.jsx)(TK.R, {
            className: "SkyblockKeepersChairRest",
            disabled: !Hx.canAim,
            onClick: () => {
              Ox.aim(null)
            },
            children: rx("skyblockGame:keepersChairRest")
          })]
        }), null !== Hx.status && (0, DK.jsx)("p", {
          className: HK()("SkyblockKeepersChairStatus", "refused" === Hx.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: Hx.status.text
        })]
      })
    }

    function Ch(xx) {
      let {
        controller: Hx
      } = xx;
      const {
        t: Ox
      } = (0, tK.D)(), rx = (0, SK.i)(Sr, Hx.getSnapshot());
      if (!rx.enabled) return null;
      const Kx = rx.freshCount > 0 ? Ox("skyblockGame:reachLogOpenNews", {
        count: rx.freshCount
      }) : Ox("skyblockGame:reachLogOpen");
      return (0, DK.jsx)(rK.d, {
        placement: "statBars",
        children: (0, DK.jsxs)("button", {
          type: "button",
          className: HK()("SkyblockReachLogButton", rx.freshCount > 0 && "HasNews", rx.pending && "Pending"),
          "aria-label": Kx,
          title: Kx,
          onClick: Hx.ask,
          children: [rx.news && (0, DK.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${rx.newsToken}`), (0, DK.jsx)("span", {
            className: HK()("SkyblockReachLogIcon", rx.news && "Jump"),
            "aria-hidden": "true",
            children: (0, DK.jsx)(hK.b, {
              itemName: or,
              amount: 0
            })
          }, `icon:${rx.newsToken}`), rx.freshCount > 0 && (0, DK.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: rx.freshCount
          })]
        })
      })
    }

    function kh(xx) {
      let {
        gift: Hx
      } = xx;
      return (0, DK.jsx)("li", {
        className: HK()("SkyblockRegularsGift", Hx.given && "Given"),
        children: Hx.text
      })
    }

    function yh(xx) {
      let {
        regular: Hx
      } = xx;
      const {
        t: Ox
      } = (0, tK.D)();
      return (0, DK.jsxs)("li", {
        className: HK()("SkyblockRegularsCard", Hx.tagged ? "Tagged" : "Untagged", Hx.resting && "Resting"),
        children: [(0, DK.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, DK.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: Hx.fishName,
            children: (0, DK.jsx)(hK.b, {
              itemName: Hx.itemName,
              amount: 0
            })
          }), (0, DK.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, DK.jsx)("h3", {
              children: Hx.name
            }), (0, DK.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: Hx.fishName
            })]
          })]
        }), (0, DK.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: Hx.line
        }), (0, DK.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, DK.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: Hx.size
          }), Hx.tagged && (0, DK.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: Hx.resting ? Ox("skyblockGame:regularsResting") : Hx.meetings
          })]
        }), (0, DK.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: Hx.chance
        }), (0, DK.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: Hx.gifts.map((xx => (0, DK.jsx)(kh, {
            gift: xx
          }, xx.text)))
        }), Hx.history.length > 0 && (0, DK.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: Hx.history.map(((xx, Hx) => (0, DK.jsx)("li", {
            children: xx
          }, Hx)))
        })]
      })
    }

    function vh(xx) {
      let {
        controller: Hx,
        island: Ox
      } = xx;
      const {
        t: rx
      } = (0, tK.D)(), Kx = (0, SK.i)(sr, Hx.getSnapshot()), hx = Kx.islands.find((xx => xx.id === Ox));
      if (!Kx.enabled || void 0 === hx) return null;
      const cx = rx("skyblockGame:regularsOpen");
      return (0, DK.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": cx,
        title: cx,
        onClick: () => {
          Hx.openIsland(Ox)
        },
        children: [(0, DK.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: rx("skyblockGame:regularsTitle")
        }), hx.regulars.map((xx => (0, DK.jsx)("span", {
          className: HK()("SkyblockRegularsStripIcon", xx.tagged && "Tagged"),
          title: xx.name,
          children: (0, DK.jsx)(hK.b, {
            itemName: xx.itemName,
            amount: 0
          })
        }, xx.id)))]
      })
    }

    function xc(xx) {
      var Hx;
      let {
        controller: Ox
      } = xx;
      const rx = (0, SK.i)(sr, Ox.getSnapshot()),
        {
          t: Kx
        } = (0, tK.D)(),
        hx = PK();
      if (!rx.enabled) return null;
      const cx = null !== (Hx = rx.islands.find((xx => xx.id === rx.selected))) && void 0 !== Hx ? Hx : null;
      return (0, DK.jsx)(fK.e, {
        show: rx.open,
        close: Ox.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, DK.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: hx,
          onKeyDown: aK,
          children: [(0, DK.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, DK.jsxs)("div", {
              children: [(0, DK.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: Kx("skyblockGame:regularsTitle")
              }), (0, DK.jsx)("p", {
                children: Kx("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, DK.jsx)(TK.j, {
              padIgnore: !0,
              onClick: Ox.dismiss
            })]
          }), (0, DK.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: rx.islands.map((xx => {
              const Hx = xx.id === rx.selected;
              return (0, DK.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": Hx,
                "data-pad-tab": !0,
                "data-pad-selected": Hx ? "true" : void 0,
                className: HK()("SkyblockReachLogTab", `Island-${xx.id}`, Hx && "Selected", xx.charm.given && "GoldPage"),
                onClick: () => {
                  Ox.selectIsland(xx.id)
                },
                children: (0, DK.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: xx.name
                })
              }, xx.id)
            }))
          }), (0, DK.jsxs)("div", {
            className: HK()("SkyblockRegularsPage", null !== cx && `Island-${cx.id}`),
            role: "tabpanel",
            children: [(0, DK.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: Kx("skyblockGame:regularsHow")
            }), null !== cx && (0, DK.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: cx.regulars.map((xx => (0, DK.jsx)(yh, {
                regular: xx
              }, xx.id)))
            })]
          }), null !== cx && (0, DK.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, DK.jsx)("span", {
              className: HK()("SkyblockRegularsCharm", cx.charm.given && "Given"),
              children: cx.charm.text
            })
          })]
        })
      })
    }
    const Hc = [{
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
      Oc = Array.from({
        length: 6
      }, ((xx, Hx) => ({
        "--x": `${(88*(.618034*Hx%1)).toFixed(1)}%`,
        "--y": `${(10+37*Hx%70).toFixed(1)}%`,
        "--size": 7 + Hx % 3 * 3 + "rem",
        "--drift-x": 3 * (Hx % 3 - 1) + "rem",
        "--drift-y": 2 * (Hx % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + Hx % 4 * 3 + "s",
        "--delay": 2.5 * -Hx + "s"
      }))),
      rc = Array.from({
        length: 14
      }, ((xx, Hx) => ({
        "--left": `${(3+94*((.618034*Hx+.3)%1)).toFixed(1)}%`,
        "--size": 4 + Hx % 4 * 2 + "px",
        "--sway": Hx % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*Hx%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*Hx%12).toFixed(2)}s`
      }))),
      Kc = (0, Wx.memo)((function(xx) {
        let {
          island: Hx
        } = xx;
        return (0, DK.jsxs)("div", {
          className: HK()("SkyblockReachLogDepths", null !== Hx && `Island-${Hx}`),
          "aria-hidden": "true",
          children: [Hc.map(((xx, Hx) => (0, DK.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: xx
          }, `shaft${Hx}`))), Oc.map(((xx, Hx) => (0, DK.jsx)("span", {
            className: HK()("SkyblockReachLogMote", Hx % 2 === 1 && "Violet"),
            style: xx
          }, `mote${Hx}`))), rc.map(((xx, Hx) => (0, DK.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: xx
          }, `bubble${Hx}`)))]
        })
      })),
      hc = 100;

    function cc(xx) {
      let {
        view: Hx
      } = xx;
      const {
        t: Ox
      } = (0, tK.D)();
      if (null === Hx || 0 === Hx.total) return null;
      const rx = hc * Hx.aspect,
        Kx = Ox("skyblockGame:hiddenWatersCount", {
          found: Hx.found,
          total: Hx.total
        });
      return (0, DK.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${Ox("skyblockGame:hiddenWatersTitle")}: ${Kx}`,
        children: [(0, DK.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${rx}`,
          "aria-hidden": "true",
          children: [Hx.islands.map(((xx, Hx) => (0, DK.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (xx.left + xx.width / 2) * hc,
            cy: (xx.top + xx.height / 2) * rx,
            rx: xx.width / 2 * hc,
            ry: xx.height / 2 * rx
          }, Hx))), Hx.pins.map(((xx, Hx) => (0, DK.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: xx.left * hc,
            cy: xx.top * rx,
            r: 13
          }, Hx)))]
        }), (0, DK.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, DK.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: Ox("skyblockGame:hiddenWatersTitle")
          }), (0, DK.jsx)("span", {
            className: Hx.found === Hx.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: Kx
          })]
        })]
      })
    }

    function Jc(xx) {
      let {
        view: Hx,
        island: Ox
      } = xx;
      const {
        t: rx
      } = (0, tK.D)(), Kx = null === Hx || void 0 === Hx ? void 0 : Hx.glimpses.get(Ox);
      return void 0 === Kx || 0 === Kx.length ? null : (0, DK.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, DK.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: rx("skyblockGame:hiddenWatersGlimpsed")
        }), (0, DK.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: Kx.map((xx => (0, DK.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, DK.jsx)(hK.b, {
              itemName: xx,
              amount: 0
            })
          }, xx)))
        })]
      })
    }
    const tc = ["Bronze", "Silver", "Gold"],
      Sc = [{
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
      Dc = Sc.slice(0, 2);

    function oc(xx) {
      return xx ? Sc : Dc
    }

    function ic(xx) {
      let {
        fish: Hx,
        letGoShown: Ox
      } = xx;
      const {
        t: rx
      } = (0, tK.D)();
      return (0, DK.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [tc.map(((xx, Ox) => {
          const Kx = Ox < Hx.marks;
          return (0, DK.jsx)("span", {
            className: HK()("SkyblockReachLogPip", xx, Kx && "Earned", Kx && Hx.fresh && Ox === Hx.marks - 1 && "Newest"),
            title: rx(Dr[Ox])
          }, xx)
        })), (0, DK.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), oc(Ox).map(((xx, Ox) => (0, DK.jsx)("span", {
          className: HK()("SkyblockReachLogRibbon", xx.className, !0 === Hx.ribbons[Ox] && "Earned"),
          title: rx(xx.titleKey)
        }, xx.className)))]
      })
    }

    function Xc(xx) {
      let {
        letGoShown: Hx,
        haloShown: Ox
      } = xx;
      const {
        t: rx
      } = (0, tK.D)();
      return (0, DK.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, DK.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: rx("skyblockGame:reachLogMarks"),
          children: [(0, DK.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), rx("skyblockGame:reachLogLegendMarks")]
        }), oc(Hx).map((xx => (0, DK.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: rx(xx.titleKey),
          children: [(0, DK.jsx)("span", {
            className: HK()("SkyblockReachLogRibbon", xx.className, "Earned")
          }), rx(xx.legendKey)]
        }, xx.className))), (0, DK.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: rx("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, DK.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), rx("skyblockGame:reachLogLegendGlimmer")]
        }), Ox && (0, DK.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: rx("skyblockGame:reachLogHaloTitle"),
          children: [(0, DK.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), rx("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function Ic(xx) {
      let {
        returner: Hx
      } = xx;
      return (0, DK.jsxs)("div", {
        className: HK()("SkyblockReachLogReturner", Hx.back && "Back"),
        children: [(0, DK.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, DK.jsx)(hK.b, {
            itemName: Hx.itemName,
            amount: 0
          })
        }), (0, DK.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: Hx.line
        })]
      })
    }

    function jc(xx) {
      let {
        fish: Hx,
        letGoShown: Ox
      } = xx;
      const {
        t: rx
      } = (0, tK.D)();
      return (0, DK.jsxs)("li", {
        className: HK()("SkyblockReachLogCard", Hx.caught ? "Caught" : "Unknown", Hx.marks >= 3 && "GoldCard", Hx.fresh && "Fresh", Hx.visitor && "Visitor"),
        children: [Hx.visitor && (0, DK.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: rx("skyblockGame:reachLogVisitor")
        }), Hx.fresh && Array.from({
          length: 4
        }, ((xx, Hx) => (0, DK.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, Hx))), (0, DK.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [Hx.halo && (0, DK.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: rx("skyblockGame:reachLogHaloTitle")
          }), (0, DK.jsx)(hK.b, {
            itemName: Hx.itemName,
            amount: 0
          }), Hx.glimmer && (0, DK.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: rx("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, DK.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: Hx.name
        }), (0, DK.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: Hx.chance
        }), (0, DK.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: Hx.best
        }), (0, DK.jsx)(ic, {
          fish: Hx,
          letGoShown: Ox
        })]
      })
    }

    function Nc(xx) {
      let {
        page: Hx,
        letGoShown: Ox,
        hiddenWaters: rx
      } = xx;
      const {
        t: Kx
      } = (0, tK.D)();
      return Hx.awake ? (0, DK.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: Hx.fish.map((xx => (0, DK.jsx)(jc, {
          fish: xx,
          letGoShown: Ox
        }, xx.itemName)))
      }) : (0, DK.jsxs)(DK.Fragment, {
        children: [(0, DK.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: Kx("skyblockGame:reachLogAsleep")
        }), (0, DK.jsx)(Jc, {
          view: rx,
          island: Hx.id
        })]
      })
    }

    function Ac(xx) {
      var Hx, Ox;
      let {
        controller: rx,
        regulars: Kx,
        hiddenWaters: hx
      } = xx;
      const cx = (0, SK.i)(Sr, rx.getSnapshot()),
        Jx = function(xx) {
          return (0, SK.i)(Er, xx.getSnapshot())
        }(hx),
        tx = (0, SK.i)(sr, Kx.getSnapshot()),
        {
          t: Sx
        } = (0, tK.D)(),
        Dx = PK();
      if (!cx.enabled) return null;
      const ox = null !== (Hx = cx.pages.find((xx => xx.id === cx.selected))) && void 0 !== Hx ? Hx : null;
      return (0, DK.jsx)(fK.e, {
        show: cx.open,
        close: rx.dismiss,
        togglePointerLock: !1,
        className: HK()("SkyblockSkillsOverlay", tx.open && "SkyblockReachLogUnderLedger"),
        children: (0, DK.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: Dx,
          onKeyDown: aK,
          children: [(0, DK.jsx)(Kc, {
            island: null !== (Ox = null === ox || void 0 === ox ? void 0 : ox.id) && void 0 !== Ox ? Ox : null
          }), (0, DK.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, DK.jsxs)("div", {
              children: [(0, DK.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: Sx("skyblockGame:reachLogTitle")
              }), (0, DK.jsx)("p", {
                children: Sx("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, DK.jsx)(cc, {
              view: Jx
            }), (0, DK.jsx)(TK.j, {
              padIgnore: !0,
              onClick: rx.dismiss
            })]
          }), (0, DK.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: cx.pages.map((xx => {
              const Hx = xx.id === cx.selected,
                Ox = xx.fish.some((xx => xx.fresh));
              return (0, DK.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": Hx,
                "data-pad-tab": !0,
                "data-pad-selected": Hx ? "true" : void 0,
                className: HK()("SkyblockReachLogTab", `Island-${xx.id}`, Hx && "Selected", !xx.awake && "Asleep", xx.gold && "GoldPage", Ox && "HasNews"),
                onClick: () => {
                  rx.selectPage(xx.id)
                },
                children: [(0, DK.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: xx.name
                }), xx.awake && (0, DK.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: Sx("skyblockGame:reachLogCaughtCount", {
                    caught: xx.caught,
                    total: xx.total
                  })
                })]
              }, xx.id)
            }))
          }), (0, DK.jsxs)("div", {
            className: HK()("SkyblockReachLogPage", null !== ox && `Island-${ox.id}`),
            role: "tabpanel",
            children: [null !== ox && (0, DK.jsx)(Nc, {
              page: ox,
              letGoShown: cx.letGoShown,
              hiddenWaters: Jx
            }), !0 === (null === ox || void 0 === ox ? void 0 : ox.awake) && null !== ox.returner && (0, DK.jsx)(Ic, {
              returner: ox.returner
            }), !0 === (null === ox || void 0 === ox ? void 0 : ox.awake) && (0, DK.jsx)(vh, {
              controller: Kx,
              island: ox.id
            })]
          }), (0, DK.jsx)("footer", {
            className: HK()("SkyblockReachLogFooter", null !== ox && `Island-${ox.id}`, !0 === (null === ox || void 0 === ox ? void 0 : ox.gold) && "GoldPage"),
            children: !0 === (null === ox || void 0 === ox ? void 0 : ox.gold) ? (0, DK.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: Sx("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, DK.jsxs)(DK.Fragment, {
              children: [(0, DK.jsx)(Xc, {
                letGoShown: cx.letGoShown,
                haloShown: !0 === (null === ox || void 0 === ox ? void 0 : ox.fish.some((xx => xx.halo)))
              }), (0, DK.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: Sx("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var fc = Ox(5997);

    function Tc(xx) {
      let {
        conversation: Hx,
        completedLabel: Ox
      } = xx;
      return (0, DK.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, DK.jsxs)("header", {
          children: [(0, DK.jsx)("h3", {
            children: Hx.questName
          }), Hx.completed && (0, DK.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: Ox
          })]
        }), Hx.lines.map((xx => (0, DK.jsx)(fc.d, {
          display: xx.display
        }, xx.key)))]
      })
    }

    function ac(xx) {
      let {
        controller: Hx
      } = xx;
      const {
        t: Ox
      } = (0, tK.D)(), rx = (0, SK.i)(Ur, Hx.getSnapshot()), Kx = PK();
      if (!rx.enabled) return null;
      const hx = !rx.loading && 0 === rx.conversations.length;
      return (0, DK.jsx)(fK.e, {
        show: rx.open,
        close: Hx.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, DK.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: Kx,
          onKeyDown: aK,
          children: [(0, DK.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, DK.jsxs)("div", {
              children: [(0, DK.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: Ox("skyblockDialogue:title")
              }), (0, DK.jsx)("p", {
                children: Ox("skyblockDialogue:intro")
              })]
            }), (0, DK.jsx)(TK.j, {
              padIgnore: !0,
              onClick: Hx.dismiss
            })]
          }), (0, DK.jsxs)("div", {
            className: HK()("SkyblockDialogueBody", {
              SingleColumn: null !== rx.questFocus || 0 === rx.characters.length
            }),
            children: [null === rx.questFocus && rx.characters.length > 0 && (0, DK.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: rx.characters.map((xx => (0, DK.jsx)(TK.g, {
                className: HK()("SkyblockDialogueCharacter", {
                  Selected: xx.selected
                }),
                onClick: () => {
                  Hx.selectCharacter(xx.id)
                },
                children: (0, DK.jsx)(cK.e, {
                  text: xx.styling
                })
              }, xx.id)))
            }), (0, DK.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== rx.questFocus && (0, DK.jsx)(TK.g, {
                className: "SkyblockDialogueBack",
                onClick: Hx.showCharacters,
                children: Ox("skyblockDialogue:allCharacters")
              }), rx.loading && (0, DK.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: Ox("skyblockDialogue:loading")
              }), hx && (0, DK.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: Ox(null === rx.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), rx.conversations.map((xx => (0, DK.jsx)(Tc, {
                conversation: xx,
                completedLabel: rx.completedLabel
              }, xx.questId)))]
            })]
          })]
        })
      })
    }

    function Pc(xx) {
      let {
        controller: Hx
      } = xx;
      const Ox = (0, SK.i)(Br, Hx.getSnapshot()),
        {
          t: rx
        } = (0, tK.D)(),
        Kx = PK();
      return Ox.enabled ? (0, DK.jsx)(fK.e, {
        show: Ox.open,
        close: Hx.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, DK.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: Kx,
          onKeyDown: aK,
          children: [(0, DK.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, DK.jsxs)("div", {
              children: [(0, DK.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: rx("skyblockGame:autographBook")
              }), (0, DK.jsx)("p", {
                children: rx("skyblockGame:autographBookIntro")
              })]
            }), (0, DK.jsx)(TK.j, {
              padIgnore: !0,
              onClick: Hx.dismiss
            })]
          }), (0, DK.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, DK.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, DK.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, DK.jsx)("strong", {
                  children: Ox.total
                }), (0, DK.jsx)("span", {
                  children: rx("skyblockGame:autographTotal")
                })]
              }), (0, DK.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, DK.jsx)("strong", {
                  children: Ox.rankTotal
                }), (0, DK.jsx)("span", {
                  children: rx("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === Ox.entries.length ? (0, DK.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: rx("skyblockGame:autographBookEmpty")
            }) : (0, DK.jsx)("ul", {
              className: "SkyblockAutographList",
              children: Ox.entries.map((xx => (0, DK.jsxs)("li", {
                className: HK()("SkyblockAutograph", {
                  Ranked: null !== xx.rank
                }),
                style: null === xx.rank ? void 0 : {
                  color: xx.rank.colour
                },
                children: [null !== xx.rank && (0, DK.jsx)(RK.e, {
                  className: "SkyblockAutographRankIcon",
                  name: xx.rank.icon,
                  kit: (0, RK.f)(xx.rank.icon)
                }), (0, DK.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, DK.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: xx.name
                  }), (0, DK.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== xx.rank && (0, DK.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: xx.rank.label
                    }), (0, DK.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: xx.signedOn
                    })]
                  })]
                })]
              }, xx.key)))
            })]
          })]
        })
      }) : null
    }
    const zc = (0, Wx.memo)((function(xx) {
        let {
          controller: Hx
        } = xx;
        return (0, DK.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: Hx.display.mountWaypoint,
          children: [(0, DK.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, DK.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, DK.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, DK.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, DK.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, DK.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      Wc = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function Yc(xx) {
      return "next" === xx.phase ? "\u2192" : Wc[xx.kind]
    }
    const Fc = (0, Wx.memo)((function(xx) {
      let {
        controller: Hx,
        display: Ox
      } = xx;
      const rx = (0, SK.i)(VH, Hx.getNotificationSnapshot()),
        [Kx, hx] = (0, Wx.useState)(!1);
      return (0, SK.e)("qteStateUpdated", (xx => {
        hx(xx.isActive)
      })), (0, DK.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (Kx ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [rx && (0, DK.jsxs)("div", {
          className: `SkyblockQuestNotification ${rx.kind} ${rx.phase}`,
          style: {
            "--quest-notification-duration": `${rx.durationMs}ms`,
            ...rx.accent && {
              "--quest-notification-accent": rx.accent
            }
          },
          children: [(0, DK.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (rx.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, DK.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: Yc(rx)
            }), rx.iconItem && (0, DK.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, DK.jsx)(hK.b, {
                itemName: rx.iconItem,
                amount: 0
              })
            })]
          }), (0, DK.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, DK.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: rx.title
            }), (0, DK.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, DK.jsx)(mK.d, {
                text: rx.name
              })
            }), rx.description && (0, DK.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, DK.jsx)(mK.d, {
                text: rx.description
              })
            }), rx.reward && (0, DK.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, DK.jsx)(mK.d, {
                text: rx.reward
              })
            })]
          })]
        }, rx.token), (null === rx || void 0 === rx ? void 0 : rx.waypointNameKey) && (0, DK.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": rx.waypointNameKey,
          "data-notification-token": rx.token,
          ref: Ox.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${rx.token}`)]
      })
    }));

    function uc(xx) {
      const Hx = parseInt(xx.replace("#", ""), 16);
      return `${Hx>>16&255}, ${Hx>>8&255}, ${255&Hx}`
    }
    const dc = (0, Wx.memo)((function(xx) {
      let {
        controller: Hx
      } = xx;
      const {
        t: Ox
      } = (0, tK.D)(), rx = (0, SK.i)(AO, Hx.getSnapshot());
      if (!rx) return null;
      const Kx = "arrival" === rx.phase;
      return (0, DK.jsxs)("div", {
        className: HK()("SkyblockPortalTransit", {
          Departure: !Kx,
          Arrival: Kx
        }),
        style: {
          "--portal-rgb": uc(rx.colour),
          "--portal-duration": `${rx.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, DK.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, DK.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            Hx.finishArrival(rx.token)
          }
        }), (0, DK.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, DK.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !Kx && (0, DK.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: Ox("skyblockGame:portalTransitHeading")
          }), (0, DK.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: Ox(rx.zoneNameKey)
          })]
        })]
      }, rx.token)
    }));

    function Gc() {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    }

    function bc() {
      const xx = document.querySelector(".SkyblockHudCoins"),
        Hx = null === xx || void 0 === xx ? void 0 : xx.getBoundingClientRect();
      return Hx && Hx.width > 0 ? {
        x: Hx.left + Math.min(Hx.width, 24) / 2,
        y: Hx.top + Hx.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function Mc(xx) {
      return {
        x: xx.left + xx.width / 2,
        y: xx.top + xx.height / 2
      }
    }

    function Qc() {
      var xx;
      const Hx = null === (xx = document.querySelector(".HotBar")) || void 0 === xx ? void 0 : xx.getBoundingClientRect();
      return Hx && Hx.width > 0 ? Mc(Hx) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function mc(xx) {
      let {
        items: Hx,
        origins: Ox,
        target: rx
      } = xx;
      return (0, DK.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: Hx.map(((xx, Hx) => {
          const Kx = Ox[Hx];
          return (0, DK.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${Kx.x}px`,
              top: `${Kx.y}px`,
              "--item-dx": rx.x - Kx.x + "px",
              "--item-dy": rx.y - Kx.y + "px",
              "--item-delay": 2e3 + 160 * Hx + "ms",
              "--item-flight": "700ms"
            },
            children: (0, DK.jsx)(hK.b, {
              itemName: xx.dailyRewardItemName,
              amount: 0
            })
          }, xx.dailyRewardItemName)
        }))
      })
    }

    function sc(xx, Hx) {
      const Ox = -Math.PI / 2 + 1.25 * (xx / (Hx - 1) * 2 - 1),
        rx = 70 + xx % 3 * 22;
      return {
        x: Math.cos(Ox) * rx,
        y: Math.sin(Ox) * rx * .7
      }
    }

    function nc(xx) {
      let {
        origin: Hx,
        target: Ox,
        count: rx
      } = xx;
      const Kx = [];
      for (let hx = 0; hx < rx; hx++) {
        const xx = sc(hx, rx);
        Kx.push((0, DK.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${Hx.x}px`,
            top: `${Hx.y}px`,
            "--coin-bx": `${xx.x}px`,
            "--coin-by": `${xx.y}px`,
            "--coin-dx": Ox.x - Hx.x + "px",
            "--coin-dy": Ox.y - Hx.y + "px",
            "--coin-delay": `${WO(hx,rx)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, DK.jsx)(hK.b, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, hx))
      }
      return (0, DK.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: Kx
      })
    }

    function lc(xx) {
      let {
        day: Hx
      } = xx;
      const Ox = Yx[Hx - 1];
      return (0, DK.jsxs)(DK.Fragment, {
        children: [(0, DK.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, DK.jsx)(hK.b, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, JK.g)(Ox.dailyRewardCoins)]
        }), Ox.dailyRewardItems.map((xx => (0, DK.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, DK.jsx)(hK.b, {
            itemName: xx.dailyRewardItemName,
            amount: 0
          }), "\xd7", xx.dailyRewardItemAmount]
        }, xx.dailyRewardItemName)))]
      })
    }

    function ec(xx) {
      let {
        day: Hx
      } = xx;
      const Ox = ux(Hx);
      return (0, DK.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: Yx.map(((xx, rx) => {
          const Kx = rx + 1;
          return (0, DK.jsxs)("li", {
            className: HK()("SkyblockDailyRewardTile", {
              Claimed: Kx < Hx && Kx !== Ox,
              Today: Kx === Hx,
              Tomorrow: Kx === Ox,
              Jackpot: Kx === Fx
            }),
            children: [(0, DK.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: Kx
            }), (0, DK.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, DK.jsx)(hK.b, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, JK.g)(xx.dailyRewardCoins)]
            }), xx.dailyRewardItems.map((xx => (0, DK.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, DK.jsx)(hK.b, {
                itemName: xx.dailyRewardItemName,
                amount: 0
              }), "\xd7", xx.dailyRewardItemAmount]
            }, xx.dailyRewardItemName)))]
          }, Kx)
        }))
      })
    }

    function pc(xx) {
      let {
        view: Hx
      } = xx;
      const {
        t: Ox
      } = (0, tK.D)(), rx = (0, Wx.useRef)(null), Kx = (0, Wx.useRef)(null), [hx, cx] = (0, Wx.useState)(null);
      (0, Wx.useLayoutEffect)((() => {
        var xx;
        const Hx = null === (xx = rx.current) || void 0 === xx ? void 0 : xx.getBoundingClientRect();
        if (Hx) {
          var Ox, hx;
          const xx = Array.from(null !== (Ox = null === (hx = Kx.current) || void 0 === hx ? void 0 : hx.children) && void 0 !== Ox ? Ox : [], (xx => Mc(xx.getBoundingClientRect())));
          cx({
            origin: Mc(Hx),
            target: bc(),
            itemOrigins: xx,
            itemTarget: Qc()
          })
        }
      }), []);
      const Jx = ux(Hx.day),
        tx = function(xx, Hx) {
          const [Ox, rx] = (0, Wx.useState)((() => Gc() ? xx : 0));
          return (0, Wx.useEffect)((() => {
            if (Gc()) return;
            const Ox = performance.now();
            let Kx = 0;
            const hx = cx => {
              const Jx = Math.min(Math.max((cx - Ox) / Hx, 0), 1);
              rx(Math.round(xx * (1 - (1 - Jx) ** 3))), Jx < 1 && (Kx = requestAnimationFrame(hx))
            };
            return Kx = requestAnimationFrame(hx), () => {
              cancelAnimationFrame(Kx)
            }
          }), [xx, Hx]), Ox
        }(Hx.coins, 450);
      return (0, DK.jsxs)("div", {
        className: HK()("SkyblockDailyReward", {
          Jackpot: Hx.day === Fx
        }),
        style: {
          "--daily-duration": `${Hx.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, DK.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, DK.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, DK.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, DK.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: Ox("skyblockGame:dailyRewardTitle")
            }), (0, DK.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: Ox("skyblockGame:dailyRewardDay", {
                day: String(Hx.day)
              })
            })]
          }), (0, DK.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: rx,
            children: [(0, DK.jsx)(hK.b, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, DK.jsxs)("span", {
              children: ["+", (0, JK.g)(tx)]
            })]
          }), Hx.items.length > 0 && (0, DK.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: Kx,
            children: Hx.items.map((xx => (0, DK.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, DK.jsx)(hK.b, {
                itemName: xx.dailyRewardItemName,
                amount: 0
              }), "\xd7", xx.dailyRewardItemAmount]
            }, xx.dailyRewardItemName)))
          }), (0, DK.jsx)(ec, {
            day: Hx.day
          }), (0, DK.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [Ox("skyblockGame:dailyRewardComeBack"), (0, DK.jsx)(lc, {
              day: Jx
            })]
          })]
        }), null !== hx && (0, DK.jsx)(nc, {
          origin: hx.origin,
          target: hx.target,
          count: Hx.flyingCoins
        }), null !== hx && hx.itemOrigins.length === Hx.items.length && (0, DK.jsx)(mc, {
          items: Hx.items,
          origins: hx.itemOrigins,
          target: hx.itemTarget
        })]
      })
    }
    const Ec = (0, Wx.memo)((function(xx) {
        let {
          controller: Hx
        } = xx;
        const Ox = (0, SK.i)(aO, Hx.getSnapshot());
        return Ox ? (0, DK.jsx)(pc, {
          view: Ox
        }, Ox.token) : null
      })),
      Rc = "Gold Coin";

    function Uc(xx) {
      return 650 + 220 * xx
    }

    function qc(xx) {
      return {
        "--letter-delay": `${Uc(xx)}ms`,
        "--letter-land": `${Uc(xx)+300}ms`
      }
    }

    function Lc(xx) {
      let {
        letterCount: Hx
      } = xx;
      return (0, DK.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, DK.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, DK.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, DK.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: Hx
        }, ((xx, Hx) => (0, DK.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: qc(Hx),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, Hx)))]
      })
    }

    function Vc(xx) {
      var Hx, Ox, rx;
      let {
        letter: Kx,
        index: hx
      } = xx;
      const {
        t: cx
      } = (0, tK.D)(), Jx = null !== (Hx = null === (Ox = Kx.items[0]) || void 0 === Ox ? void 0 : Ox.itemName) && void 0 !== Hx ? Hx : Rc;
      return (0, DK.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: qc(hx),
        children: [(0, DK.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, DK.jsx)(hK.b, {
            itemName: Jx,
            amount: 0
          })
        }), (0, DK.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: cx(Kx.reasonKey, null !== (rx = Kx.reasonParams) && void 0 !== rx ? rx : void 0)
        }), (0, DK.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [Kx.coins > 0 && (0, DK.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, DK.jsx)(hK.b, {
              itemName: Rc,
              amount: 0
            }), "+", (0, JK.g)(Kx.coins)]
          }), Kx.items.map(((xx, Hx) => (0, DK.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, DK.jsx)(hK.b, {
              itemName: xx.itemName,
              amount: 0
            }), xx.label, " \xd7", xx.amount]
          }, Hx)))]
        })]
      })
    }

    function wc(xx) {
      let {
        view: Hx
      } = xx;
      const {
        t: Ox
      } = (0, tK.D)();
      return (0, DK.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${Hx.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${Uc(Hx.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, DK.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, DK.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, DK.jsx)(Lc, {
              letterCount: Hx.letters.length
            }), (0, DK.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: Ox("skyblockGame:mailboxTitle")
            })]
          }), (0, DK.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: Hx.letters.map(((xx, Hx) => (0, DK.jsx)(Vc, {
              letter: xx,
              index: Hx
            }, Hx)))
          }), Hx.more > 0 && (0, DK.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: Ox("skyblockGame:mailboxMore", {
              count: String(Hx.more)
            })
          })]
        })
      })
    }
    const Bc = (0, Wx.memo)((function(xx) {
      let {
        controller: Hx
      } = xx;
      const Ox = (0, SK.i)(FO, Hx.getSnapshot());
      return Ox ? (0, DK.jsx)(wc, {
        view: Ox
      }, Ox.token) : null
    }));

    function Zc(xx) {
      let {
        controller: Hx
      } = xx;
      const {
        t: Ox
      } = (0, tK.D)(), rx = (0, SK.i)(Ar, Hx.getSnapshot());
      if (null === rx) return null;
      const Kx = rx.fullSet ? "empty" === rx.fuelState ? {
        text: Ox("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: Ox("skyblockGame:magmawardHudFullSet", {
          worn: String(rx.wornCount)
        }),
        tone: "partial"
      };
      return (0, DK.jsx)(rK.d, {
        placement: "statBars",
        children: (0, DK.jsxs)("div", {
          className: HK()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${rx.fuelState}`, {
            "SkyblockMagmawardHud-partial": !rx.fullSet,
            "SkyblockMagmawardHud-armed": rx.fullSet && "empty" !== rx.fuelState
          }),
          children: [null !== rx.flare && (0, DK.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${rx.flare}`
          }, `flare:${rx.flareToken}`), (0, DK.jsx)("div", {
            className: HK()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: rx.setLit
            }),
            children: rx.pieces.map(((xx, Hx) => (0, DK.jsx)("div", {
              className: HK()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: xx.worn,
                SkyblockMagmawardPieceJustWorn: xx.justWorn
              }),
              children: (0, DK.jsx)(hK.b, {
                itemName: xx.itemName,
                amount: 0
              })
            }, `${Hx}:${xx.wornToken}`)))
          }, `pieces:${rx.setLitToken}`), (0, DK.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, DK.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, DK.jsxs)("div", {
              className: HK()("SkyblockMagmawardFuelCounter", rx.pulse && `SkyblockMagmawardFuelCounter-${rx.pulse}`),
              children: [(0, DK.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, DK.jsx)(hK.b, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, DK.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: rx.fuel
              })]
            }, `counter:${rx.pulseToken}`), "burn" === rx.pulse && (0, DK.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${rx.pulseToken}`)]
          }), Kx && (0, DK.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${Kx.tone} SmallTextBold`,
            children: Kx.text
          })]
        })
      })
    }

    function gc(xx) {
      let {
        controller: Hx
      } = xx;
      const {
        t: Ox,
        selectedLanguage: rx
      } = (0, tK.D)(), Kx = (0, SK.i)(Tr, Hx.getSnapshot());
      return null === Kx ? null : (0, DK.jsx)(rK.d, {
        placement: "statBars",
        children: (0, DK.jsxs)("div", {
          className: HK()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: Kx.inRange
          }),
          style: {
            "--glowtide-colour": Kx.colour
          },
          "aria-label": Ox("skyblockGame:glowtideChipLabel"),
          children: [(0, DK.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), Kx.inRange ? (0, DK.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: Ox("skyblockGame:glowtideChipInRange")
          }, `call:${Kx.inRangeToken}`) : (0, DK.jsxs)(DK.Fragment, {
            children: [(0, DK.jsx)("div", {
              ref: Hx.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, DK.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: Ox("skyblockGame:waypointDistance", {
                distance: ax(Kx.distance, rx.code)
              })
            })]
          })]
        })
      })
    }

    function Cc(xx) {
      let {
        controller: Hx
      } = xx;
      const {
        t: Ox
      } = (0, tK.D)(), rx = (0, SK.i)(Pr, Hx.getSnapshot());
      return null === rx ? null : (0, DK.jsx)(rK.d, {
        placement: "statBars",
        children: (0, DK.jsxs)("div", {
          className: HK()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: rx.full
          }),
          "aria-label": Ox("skyblockGame:glowMeterLabel", {
            fill: String(rx.fill),
            ji: String(rx.ji)
          }),
          children: [rx.burst && (0, DK.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${rx.burstToken}`), (0, DK.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, DK.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${rx.ratio})`
              }
            }), rx.gained && (0, DK.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${rx.gainToken}`), rx.full && Array.from({
              length: 5
            }, ((xx, Hx) => (0, DK.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, Hx)))]
          }), rx.full && rx.rares.map((xx => (0, DK.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, DK.jsx)(hK.b, {
              itemName: xx,
              amount: 0
            })
          }, xx))), rx.ready && (0, DK.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, DK.jsx)("span", {
              children: Ox("skyblockGame:glowMeterReady")
            })
          }, `ready:${rx.fullToken}`)]
        })
      })
    }

    function kc(xx) {
      let {
        controller: Hx
      } = xx;
      const {
        t: Ox
      } = (0, tK.D)(), rx = (0, SK.i)(Wr, Hx.getSnapshot());
      if (null === rx) return null;
      const Kx = "waiting" === rx.phase,
        hx = {
          animationDuration: `${rx.waitMs}ms`,
          animationDelay: -rx.elapsedMs + "ms"
        },
        cx = Kx ? void 0 : {
          animationDuration: `${rx.waitMs}ms`
        };
      return (0, DK.jsxs)("div", {
        className: Kx ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [Kx && (0, DK.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((xx, Hx) => (0, DK.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, Hx))), (0, DK.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: hx
          }), (0, DK.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, DK.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, DK.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: hx
            })]
          }), (0, DK.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, DK.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: cx,
          children: Ox(rx.line)
        }, rx.lineIndex)]
      }, rx.token)
    }

    function yc(xx) {
      let {
        chart: Hx,
        showHere: Ox,
        className: rx
      } = xx;
      return (0, DK.jsx)("div", {
        className: HK()("SkyblockTideChartGrid", rx, null !== Hx.pictureName && "Complete"),
        "aria-hidden": "true",
        children: Hx.cells.map(((xx, rx) => {
          const Kx = 0 !== (Hx.pulseCells & 1 << rx),
            hx = Hx.castCell === rx;
          return (0, DK.jsx)("span", {
            className: HK()("SkyblockTideChartCell", `Cell-${xx}`, Kx && "Pulse", hx && "Cast", Ox && Hx.hereCell === rx && "Here")
          }, `${rx}:${Kx?`p${Hx.pulseToken}`:""}:${hx?`c${Hx.castToken}`:""}`)
        }))
      })
    }

    function vc(xx) {
      let {
        controller: Hx
      } = xx;
      const Ox = (0, SK.i)(Fr, Hx.getSnapshot()),
        {
          t: rx
        } = (0, tK.D)(),
        Kx = Ox.chip;
      if (!Ox.enabled || null === Kx) return null;
      const hx = rx("skyblockGame:tideChartsChipLabel", {
        island: Kx.islandName,
        lit: String(Kx.lit),
        ink: String(Kx.ink)
      });
      return (0, DK.jsx)(rK.d, {
        placement: "statBars",
        children: (0, DK.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: HK()("SkyblockTideChartsChip", Ox.open && "Open", null !== Kx.pictureName && "Complete"),
          "aria-label": hx,
          title: hx,
          onMouseDown: xx => {
            xx.preventDefault()
          },
          onClick: Hx.toggle,
          children: [(0, DK.jsx)(yc, {
            chart: Kx,
            showHere: !1,
            className: "Mini"
          }), (0, DK.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [Kx.lit, "/", Kx.ink]
          })]
        })
      })
    }

    function xJ(xx) {
      let {
        controller: Hx
      } = xx;
      const Ox = (0, SK.i)(Fr, Hx.getSnapshot()),
        {
          t: rx
        } = (0, tK.D)(),
        Kx = PK(),
        hx = Ox.card;
      return Ox.enabled && null !== hx ? (0, DK.jsx)(fK.e, {
        show: Ox.open,
        close: Hx.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, DK.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: Kx,
          onKeyDown: aK,
          children: [(0, DK.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, DK.jsxs)("div", {
              children: [(0, DK.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: rx("skyblockGame:tideChartsTitle")
              }), (0, DK.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: rx("skyblockGame:tideChartsIntro")
              })]
            }), (0, DK.jsx)(TK.j, {
              padIgnore: !0,
              ariaLabel: rx("skyblockGame:tideChartsClose"),
              onClick: Hx.dismiss
            })]
          }), Ox.tabs.length > 1 && (0, DK.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": rx("skyblockGame:tideChartsIslands"),
            children: Ox.tabs.map((xx => (0, DK.jsx)("button", {
              type: "button",
              className: HK()("SkyblockTideChartsTab", xx.selected && "Selected"),
              "aria-pressed": xx.selected,
              onClick: () => {
                Hx.EX(xx.island)
              },
              children: xx.name
            }, xx.island)))
          }), (0, DK.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, DK.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": hx.gridLabel,
              children: (0, DK.jsx)(yc, {
                chart: hx,
                showHere: !0,
                className: "Large"
              })
            }), (0, DK.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, DK.jsx)("h3", {
                children: hx.islandName
              }), (0, DK.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: hx.litText
              }), null === hx.pictureName ? (0, DK.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: rx("skyblockGame:tideChartsPictureHidden")
              }) : (0, DK.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: rx("skyblockGame:tideChartsPictureRevealed", {
                  picture: hx.pictureName
                })
              }, hx.pictureName), (0, DK.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, DK.jsxs)("li", {
                  children: [(0, DK.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), rx("skyblockGame:tideChartsLegendLit")]
                }), (0, DK.jsxs)("li", {
                  children: [(0, DK.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), rx("skyblockGame:tideChartsLegendClear")]
                }), null !== hx.hereCell && (0, DK.jsxs)("li", {
                  children: [(0, DK.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), rx("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, DK.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, DK.jsx)("span", {
                  children: Ox.turnsText
                }), (0, DK.jsx)("span", {
                  children: Ox.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function HJ(xx) {
      var Hx;
      let {
        controller: Ox
      } = xx;
      const {
        selectedLanguage: rx
      } = (0, tK.D)(), Kx = rx.code;
      (0, Wx.useEffect)((() => {
        Ox.setTranslator(((xx, Hx) => (0, tK.z)(Kx, xx, Hx)), Kx, ((xx, Hx) => (0, tK.v)(Kx, xx, Hx)))
      }), [Ox, Kx]);
      const hx = (0, SK.i)(Sx, Ox.map.getSnapshot()),
        {
          openInGameMenuName: cx
        } = (0, OK.k)(["openInGameMenuName"]);
      return (0, DK.jsxs)(DK.Fragment, {
        children: [(0, DK.jsx)(Fc, {
          controller: Ox.quests,
          display: Ox.navigation.display
        }), hx.enabled && !cx && (0, DK.jsx)(bK, {
          controller: Ox.navigation
        }), (0, DK.jsx)(oK, {
          controller: Ox,
          minimap: hx.enabled && (null === (Hx = hx.presentation) || void 0 === Hx ? void 0 : Hx.minimap) && (0, DK.jsx)(GK, {
            view: hx.presentation.minimap,
            navigation: Ox.navigation,
            controller: Ox.map
          }),
          children: (0, DK.jsx)(EK, {
            controller: Ox.quests,
            surface: "hud"
          })
        }), (0, DK.jsx)(zc, {
          controller: Ox.navigation
        }), (0, DK.jsx)(dc, {
          controller: Ox.portalTransit
        }), (0, DK.jsx)(Ec, {
          controller: Ox.dailyReward
        }), (0, DK.jsx)(Bc, {
          controller: Ox.mailbox
        }), (0, DK.jsx)(Zc, {
          controller: Ox.magmaward
        }), (0, DK.jsx)(gc, {
          controller: Ox.glowtide
        }), (0, DK.jsx)(ph, {
          controller: Ox.passage
        }), (0, DK.jsx)(vc, {
          controller: Ox.tideCharts
        }), (0, DK.jsx)(Cc, {
          controller: Ox.glowMeter
        }), (0, DK.jsx)(Ch, {
          controller: Ox.reachLog
        }), (0, DK.jsx)(kc, {
          controller: Ox.hushWait
        }), (0, DK.jsx)(wh, {
          controller: Ox.lampLight
        }), (0, DK.jsx)(MK, {
          controller: Ox.skills,
          surface: "hud"
        })]
      })
    }

    function OJ(xx) {
      let {
        controller: Hx
      } = xx;
      return (0, DK.jsxs)(DK.Fragment, {
        children: [(0, DK.jsx)(dK, {
          controller: Hx.map,
          navigation: Hx.navigation
        }), (0, DK.jsx)(MK, {
          controller: Hx.skills,
          surface: "menu"
        }), (0, DK.jsx)(EK, {
          controller: Hx.quests,
          surface: "menu"
        }), (0, DK.jsx)(Th, {
          controller: Hx.dungeons
        }), (0, DK.jsx)(zh, {
          controller: Hx.collections
        }), (0, DK.jsx)(Fh, {
          controller: Hx.questGraph
        }), (0, DK.jsx)(Mh, {
          controller: Hx.forge
        }), (0, DK.jsx)(lh, {
          controller: Hx.smuggler
        }), (0, DK.jsx)(Zh, {
          controller: Hx.keepersChair,
          lampLight: Hx.lampLight
        }), (0, DK.jsx)(Ac, {
          controller: Hx.reachLog,
          regulars: Hx.regulars,
          hiddenWaters: Hx.hiddenWaters
        }), (0, DK.jsx)(xc, {
          controller: Hx.regulars
        }), (0, DK.jsx)(Rh, {
          controller: Hx.passage
        }), (0, DK.jsx)(xJ, {
          controller: Hx.tideCharts
        }), (0, DK.jsx)(ac, {
          controller: Hx.dialogue
        }), (0, DK.jsx)(Pc, {
          controller: Hx.autographs
        })]
      })
    }
    var rJ = Ox(38772);
    const KJ = sO + UO;

    function hJ(xx, Hx) {
      const Ox = [{
        sound: "rpgKnifeSlice1",
        beat: sO,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: sO,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: sO,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: sO,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: sO,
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
        EX: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: KJ + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        EX: !0,
        beat: KJ + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: KJ + 60,
        lead: 180,
        volume: .5 + .06 * xx,
        rate: .82 + .07 * xx
      }];
      return xx >= 4 && Ox.push({
        sound: "exp_levelup",
        beat: KJ + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), Hx && Ox.push({
        sound: "trumpetFlare",
        beat: KJ + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), Ox.push({
        sound: "harp_pling",
        beat: nO,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), Ox
    }
    class cJ {
      constructor(xx) {
        this.deps = xx, this.pending = new Map, this.localHook = null
      }
      hookWaiting(xx, Hx) {
        this.pending.delete(xx);
        const Ox = this.deps.now();
        if (null === Hx) {
          var rx;
          if ((null === (rx = this.localHook) || void 0 === rx ? void 0 : rx.hookId) === xx) {
            const xx = Ox >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(xx)
          }
          return
        }
        const Kx = Ox + Hx;
        this.settle(xx, Kx) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(xx, {
          untilMs: Ox + 1e3,
          biteAtMs: Kx
        }))
      }
      getLocalHook() {
        var xx, Hx;
        return null !== (xx = null === (Hx = this.localHook) || void 0 === Hx ? void 0 : Hx.hookId) && void 0 !== xx ? xx : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const xx = this.deps.now();
        for (const [Hx, {
            untilMs: Ox,
            biteAtMs: rx
          }] of this.pending)(this.settle(Hx, rx) || xx > Ox) && this.pending.delete(Hx)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(xx, Hx) {
        const Ox = this.deps.getLineOwner(xx);
        if (null === Ox) return !1;
        if (!this.deps.isLocalPlayer(Ox)) return !0;
        if (this.localHook = {
            hookId: xx,
            biteAtMs: Hx
          }, !this.deps.isHushWaiting()) {
          const [Hx, Ox] = this.deps.getHookPosition(xx);
          this.deps.onCastLanded(Hx, Ox)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var JJ = Ox(3229);
    const tJ = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      SJ = {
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
    class DJ {
      constructor(xx) {
        this.deps = xx, this.tell = null
      }
      receiveTell(xx) {
        let {
          biteTellTier: Hx
        } = xx;
        this.tell = {
          tier: Hx,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(xx) {
        const Hx = this.tell;
        if (this.tell = null, !xx) return;
        const Ox = null !== Hx && this.deps.now() - Hx.atMs <= 3e3 ? Hx.tier : 0;
        this.deps.vibrate(tJ[Ox])
      }
      burstAtHook() {
        const xx = this.tell,
          Hx = this.deps.getLocalHookPosition();
        null === xx || xx.burst || null === Hx || (xx.burst = !0, this.deps.playParticles(function(xx, Hx) {
          let [Ox, rx, Kx] = Hx;
          const {
            count: hx,
            rise: cx,
            colour: Jx
          } = SJ[xx], [tx, Sx, Dx] = Jx;
          return {
            texture: "glint",
            pos1: [Ox - .3, rx, Kx - .3],
            pos2: [Ox + .3, rx + .2, Kx + .3],
            dir1: [-.6, cx, -.6],
            dir2: [.6, 1.4 * cx, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: hx,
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
              minColor: [tx, Sx, Dx, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [tx, Sx, Dx, 0],
              maxColor: [tx, Sx, Dx, 0]
            }],
            blendMode: JJ.c.Add,
            hideDist: 48
          }
        }(xx.tier, Hx)))
      }
    }
    var oJ = Ox(1430),
      iJ = Ox(2320),
      XJ = Ox(29),
      IJ = Ox(41030),
      jJ = Ox(212);
    const NJ = jJ.i.WA * jJ.i.playerEyeToHeightRatio;
    class AJ {
      constructor(xx) {
        this.host = xx, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      ko(xx) {
        this.lava = xx, this.nextUpdateAt = 0
      }
      xi() {
        var xx;
        const Hx = this.host.now();
        if (Hx < this.nextUpdateAt) return;
        this.nextUpdateAt = Hx + 250;
        const Ox = this.host.playerPosition(),
          rx = Ox && this.findNearest([Ox[0], Ox[1] + NJ, Ox[2]]);
        if (!rx || rx.distance >= 40) return void this.stop();
        const Kx = .5 * Math.min(1, (40 - rx.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(Kx) : this.loop = this.host.play("lavaFlow", Kx, rx.position, 40 + NJ, 9, !0), null === (xx = this.loop) || void 0 === xx || xx.setPosition(rx.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var xx;
        null === (xx = this.loop) || void 0 === xx || xx.stop(), this.loop = null
      }
      findNearest(xx) {
        let Hx = -1,
          Ox = 1 / 0;
        for (let rx = 0; rx < this.lava.length; rx += 3) {
          const Kx = this.lava[rx] - xx[0],
            hx = this.lava[rx + 1] - xx[1],
            cx = this.lava[rx + 2] - xx[2],
            Jx = Kx * Kx + hx * hx + cx * cx;
          Jx < Ox && (Ox = Jx, Hx = rx)
        }
        return Hx < 0 ? null : {
          position: [this.lava[Hx], this.lava[Hx + 1], this.lava[Hx + 2]],
          distance: Math.sqrt(Ox)
        }
      }
    }
    var fJ = Ox(2300),
      TJ = Ox(41039);
    const aJ = {
      "Grey Portal": "Gray"
    };
    for (const dJ of ox.Jc) aJ[`${dJ} Portal`] = dJ;
    const PJ = Object.keys(aJ),
      zJ = Object.fromEntries(PJ.map((xx => [xx, (0, ox.U)(ox.H[`${(0,ox.se)(aJ[xx])}Team`])])));
    Object.fromEntries(PJ.map((xx => [xx, ox.H[`${(0,ox.se)(aJ[xx])}UiText`]])));
    class WJ {
      constructor(xx, Hx) {
        this.presentation = xx, this.portal = Hx, this.unlocked = void 0
      }
      ko(xx) {
        const Hx = !1 === this.unlocked && xx;
        this.unlocked = xx, this.xi();
        const {
          min: Ox,
          max: rx,
          unlockedBlock: Kx
        } = this.portal;
        if (Hx && this.presentation.hasChunk(...Ox)) {
          const [xx, Hx, hx] = zJ[Kx];
          this.presentation.playParticles({
            pos1: [...Ox],
            pos2: rx.map((xx => xx + 1)),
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
              minColor: [xx, Hx, hx, 1],
              maxColor: [Math.min(255, xx + 55), Math.min(255, Hx + 55), Math.min(255, hx + 90), 1]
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
      xi() {
        var xx;
        const Hx = this.unlocked ? this.portal.unlockedBlock : null !== (xx = this.portal.lockedBlock) && void 0 !== xx ? xx : "Light Gray Portal",
          {
            min: Ox,
            max: rx
          } = this.portal;
        for (let Kx = Ox[0]; Kx <= rx[0]; Kx++)
          for (let xx = Ox[1]; xx <= rx[1]; xx++)
            for (let hx = Ox[2]; hx <= rx[2]; hx++) this.presentation.hasChunk(Kx, xx, hx) && this.presentation.oW(Kx, xx, hx) !== Hx && this.presentation.rA(Kx, xx, hx, Hx)
      }
    }
    var YJ = Ox(40921);
    Ox(40907);
    const FJ = {
        farming_1: {
          raises: xx => "NPC" === xx.type && "chef" === xx.variation,
          rise: .4
        },
        fishing_1: {
          raises: xx => "Draugr Warper" === xx.type,
          rise: .4
        }
      },
      uJ = (xx, Hx, Ox, Kx) => {
        let {
          localPlayerId: hx
        } = Kx;
        const cx = new vr({
          translate: (xx, Hx) => (0, tK.z)(oJ.f.get().getCurrentLanguageCode(), xx, Hx),
          translateWithIcons: (xx, Hx) => (0, tK.v)(oJ.f.get().getCurrentLanguageCode(), xx, Hx),
          setMenuOpen: xx => {
            xx ? (0, Vx.z)() : (0, Vx.k)()
          },
          dismissMenu: Vx.m,
          publishSkills: xx => {
            wx.j.ao(EH, xx, !0)
          },
          publishQuests: xx => {
            wx.j.ao(LH, xx, !0)
          },
          publishQuestNotification: xx => {
            wx.j.ao(VH, xx, !0)
          },
          publishDungeons: xx => {
            wx.j.ao(ZH, xx, !0)
          },
          publishCollections: xx => {
            wx.j.ao(jO, xx, !0)
          },
          publishMap: xx => {
            wx.j.ao(Sx, xx, !0)
          },
          publishHud: xx => {
            wx.j.ao(Cr, xx, !0)
          },
          publishPortalTransit: xx => {
            wx.j.ao(AO, xx, !0)
          },
          isLoadingScreenUp: () => OK.b.get("loadingOverlayVisible"),
          publishDailyReward: xx => {
            wx.j.ao(aO, xx, !0)
          },
          publishMailbox: xx => {
            wx.j.ao(FO, xx, !0)
          },
          publishQuestGraph: xx => {
            wx.j.ao(dO, xx, !0)
          },
          publishForge: xx => {
            wx.j.ao(gO, xx, !0)
          },
          publishSmuggler: xx => {
            wx.j.ao(yO, xx, !0)
          },
          publishKeepersChair: xx => {
            wx.j.ao(Jr, xx, !0)
          },
          publishReachLog: xx => {
            wx.j.ao(Sr, xx, !0)
          },
          publishLampLight: xx => {
            wx.j.ao(jr, xx, !0)
          },
          publishMagmaward: xx => {
            wx.j.ao(Ar, xx, !0)
          },
          publishGlowtide: xx => {
            wx.j.ao(Tr, xx, !0)
          },
          publishGlowMeter: xx => {
            wx.j.ao(Pr, xx, !0)
          },
          publishHushWait: xx => {
            wx.j.ao(Wr, xx, !0)
          },
          publishPassage: xx => {
            wx.j.ao(Hr, xx, !0)
          },
          publishTideCharts: xx => {
            wx.j.ao(Fr, xx, !0)
          },
          publishRegulars: xx => {
            wx.j.ao(sr, xx, !0)
          },
          publishHiddenWaters: xx => {
            wx.j.ao(Er, xx, !0)
          },
          publishDialogue: xx => {
            wx.j.ao(Ur, xx, !0)
          },
          publishAutographs: xx => {
            wx.j.ao(Br, xx, !0)
          },
          onDailyRewardStarted: xx => {
            Mx.playSound(hx, xx.day === Fx ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (xx, Hx) => {
            Mx.playSound(hx, "exp_collect", .35, 1 + .6 * xx / (Hx - 1)), wx.j.ao(PO, xx === Hx - 1)
          },
          onDailyRewardItemLanded: xx => {
            Mx.playSound(hx, "pickUp", .6, 1 + .15 * xx)
          },
          onMailboxStarted: () => {
            Mx.playSound(hx, "rpgMetalClick", .6, 1), Mx.playSound(hx, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            Mx.sendCommand("skyblockDailyRewardDone")
          },
          journeyStorage: XJ.j,
          requestTracking: xx => {
            Mx.sendCommand(`quests track ${xx}`)
          },
          requestDungeonEnter: (xx, Hx) => {
            Mx.sendCommand(`dungeonEnter ${xx} ${Hx}`)
          },
          requestQuestJump: xx => {
            Mx.sendCommand(`${Qx} jump ${xx}`)
          },
          requestQuestArrive: (xx, Hx) => {
            const Ox = `${Qx} arrive ${xx}`;
            Mx.sendCommand(Hx ? `${Ox} complete` : Ox)
          },
          requestForge: xx => {
            let {
              blade: Hx,
              guard: Ox,
              handle: rx
            } = xx;
            Mx.sendCommand(`forge ${Hx} ${Ox} ${rx}`)
          },
          requestDialogue: () => {
            Mx.sendCommand("quests dialogue")
          },
          requestSmuggle: (xx, Hx) => {
            Mx.sendCommand(`smuggle ${xx} ${Hx}`)
          },
          requestKeepersChairAim: xx => {
            Mx.sendCommand(`keeperschair-aim ${xx}`)
          },
          requestReachLogOpen: () => {
            Mx.sendCommand("reachlog-open")
          },
          requestLampLight: xx => {
            Mx.sendCommand(`${xx}`)
          },
          requestTravel: xx => {
            Mx.sendCommand(`map travel ${xx.kind} ${xx.id} ${xx.requestId}`)
          }
        });
        let Jx, tx, Dx, ix, Xx, fx, Tx, ax, Px, Yx, ux, Gx, bx, Mx, mx = null;
        const ex = FJ[null !== Ox && void 0 !== Ox ? Ox : ""],
          Rx = (xx, Hx) => {
            null !== ex && void 0 !== ex && ex.raises(Hx) && Mx.setNametagOffset(xx, ex.rise)
          },
          Ux = new DJ({
            getLocalHookPosition: () => {
              const xx = Zx.getLocalHook();
              return null !== xx && Mx.checkValid(xx) ? Mx.fW(xx) : null
            },
            playParticles: xx => {
              Mx.playParticleEffect(xx)
            },
            vibrate: xx => {
              Bx.h.play("fishBite", xx)
            },
            now: () => performance.now()
          }),
          Zx = new cJ({
            getLineOwner: xx => Mx.checkValid(xx) ? Mx.getLineOwner(xx) : null,
            isLocalPlayer: xx => Mx.isLocalPlayer(xx),
            getHookPosition: xx => {
              const [Hx, , Ox] = Mx.fW(xx);
              return [Hx, Ox]
            },
            isHushWaiting: () => {
              var xx;
              return "waiting" === (null === (xx = cx.hushWait.getSnapshot()) || void 0 === xx ? void 0 : xx.phase)
            },
            onCastLanded: (xx, Hx) => {
              cx.tideCharts.castLanded(xx, Hx)
            },
            onLocalHookSettled: () => {
              Ux.onLocalHookSettled()
            },
            onLocalWaitEnded: xx => {
              Ux.onLocalWaitEnded(xx)
            },
            now: () => performance.now()
          }),
          gx = new AJ({
            now: () => performance.now(),
            playerPosition: () => Mx.checkValid(hx) ? Mx.fW(hx) : null,
            play: (xx, Hx, Ox, rx, Kx, cx) => Mx.playSound(hx, xx, Hx, 1, {
              wx: Ox,
              maxHearDist: rx,
              refDistance: Kx
            }, cx)
          }),
          Cx = new Map;
        let kx;
        return {
          onCreate: xx => {
            if (Mx = xx, mx = new TJ.SkyblockEntityFacing(xx, ex ? Rx : null), cx.portalTransit.resumeArrival(null !== Ox && void 0 !== Ox ? Ox : null), (null !== Ox && void 0 !== Ox ? Ox : rx) === rx) {
              let xx = -1 / 0;
              kx = wx.j.subscribe("toggleMenu", (Hx => {
                const Ox = performance.now();
                "inventory|Workbench" !== Hx || "cross_to_hub" !== cx.quests.getTrackedQuestId() || Ox - xx < 1e4 || (xx = Ox, Mx.sendCommand("skyblockWorkbenchOpened"))
              }))
            }
            for (const [rx, Kx] of Object.entries(null !== (Hx = sx[null !== Ox && void 0 !== Ox ? Ox : ""]) && void 0 !== Hx ? Hx : {})) {
              var Hx;
              Cx.set(rx, new WJ({
                hasChunk: (Hx, Ox, rx) => xx.isBlockInLoadedChunk(Hx, Ox, rx),
                oW: (Hx, Ox, rx) => xx.blockIdToBlockName(xx.getBlockId(Hx, Ox, rx)),
                rA: (Hx, Ox, rx, Kx) => {
                  xx.rA(Hx, Ox, rx, Kx)
                },
                playParticles: Hx => {
                  xx.playParticleEffect(Hx)
                }
              }, Kx))
            }
            bx = (0, fJ.g)((xx => (0, YH.g)(xx) ? (0, YH.d)(xx) : null)), cx.resolveItemName = (Hx, Ox) => {
              const rx = xx.getItemStat(hx, Hx, "displayName");
              return rx && "object" === typeof rx && "translationKey" in rx ? Ox(rx.translationKey, (0, tK.s)(rx.params, iJ.d.shown)) : "string" === typeof rx ? Ox(rx) : Hx
            }, cx.quests.notifications.onShown = xx => {
              "quest" === xx ? Mx.playSound(hx, "magicAccent1", 1, 1) : "skillLevel" === xx ? Mx.playSound(hx, "magicAccent1", 1, .6) : "landmark" === xx ? Mx.playSound(hx, "trumpetFlare", 1, .6) : "npcNote" === xx ? Mx.playSound(hx, "magicAccent2", .8, 1.1) : "started" === xx ? Mx.playSound(hx, (0, rJ.f)("bigDrumSwish"), 1, 1) : Mx.playSound(hx, (0, rJ.f)("rpgHandleSmallLeather"), 1, 1)
            }, cx.forge.onPartSelected = () => {
              Mx.playSound(hx, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, cx.forge.onOpened = () => {
              ! function(xx) {
                xx.preloadSounds(hJ(4, !0).map((xx => xx.sound)))
              }(xx)
            }, cx.forge.onForgeStarted = (Hx, Ox, rx) => function(xx, Hx, Ox, rx, Kx) {
              const hx = [],
                cx = [],
                Jx = Ox => {
                  const rx = xx.playSound(Hx, Ox.EX ? (0, rJ.f)(Ox.sound) : Ox.sound, Ox.volume, Ox.rate);
                  rx && (cx.push(rx), void 0 !== Ox.cutAfter && hx.push(setTimeout((() => {
                    rx.fade(rx.getVolume(), 0, 300)
                  }), Ox.cutAfter)))
                };
              for (const tx of hJ(Ox, rx)) Kx ? hx.push(setTimeout((() => {
                Jx(tx)
              }), Math.max(0, tx.beat - tx.lead / tx.rate))) : tx.beat !== sO && "magicAccent2" !== tx.sound && "trumpetFlare" !== tx.sound || Jx(tx);
              return () => {
                for (const xx of hx) clearTimeout(xx);
                for (const xx of cx) xx.fade(xx.getVolume(), 0, 120)
              }
            }(xx, hx, Hx, Ox, rx), cx.smuggler.onBought = () => {
              (0, IJ.d)(Mx, hx)
            }, cx.compass.register(new Ix(cx.map, !0)), cx.compass.register(new Ix(cx.map, !1)), cx.compass.register(new Nx(cx.map)), cx.compass.register(new Ax((() => cx.quests.getSnapshot().compassTarget)));
            for (const Ox of ["enemy", "npc"]) cx.compass.register(new jx(cx.map, Ox, (Hx => xx.checkValid(Hx) ? xx.fW(Hx) : void 0), (Hx => xx.isAlive(Hx))))
          },
          onAfterRender: (xx, Hx) => {
            const Ox = Mx.checkValid(hx) ? Mx.fW(hx) : null;
            cx.navigation.afterRender(Ox, performance.now(), Hx), cx.glowtide.afterRender(Ox, Hx.cameraHeading), cx.tideCharts.afterRender(Ox), Zx.afterRender()
          },
          onClose: () => {
            var xx, Hx, Ox, rx, Kx, hx, Sx, ox, Ix, jx, Nx, Ax, fx, zx, Wx;
            kx && wx.j.unsubscribe(kx), null === (xx = bx) || void 0 === xx || xx(), gx.dispose(), null === (Hx = mx) || void 0 === Hx || Hx.dispose(), Zx.dispose(), cx.dispose(), null === (Ox = Jx) || void 0 === Ox || Ox(), null === (rx = tx) || void 0 === rx || rx(), null === (Kx = Dx) || void 0 === Kx || Kx(), null === (hx = ix) || void 0 === hx || hx(), null === (Sx = Xx) || void 0 === Sx || Sx(), null === (ox = Tx) || void 0 === ox || ox(), null === (Ix = undefined) || void 0 === Ix || Ix(), null === (jx = ax) || void 0 === jx || jx(), null === (Nx = Px) || void 0 === Nx || Nx(), null === (Ax = Yx) || void 0 === Ax || Ax(), null === (fx = ux) || void 0 === fx || fx(), null === (zx = undefined) || void 0 === zx || zx(), null === (Wx = Gx) || void 0 === Wx || Wx()
          },
          onPlayerChangeBlock: (xx, Hx, rx, Kx, Jx, tx) => {
            if (xx === hx && "Air" === tx) {
              const xx = Mx.getClientOption(hx, "creative");
              cx.skills.predictBlock([Hx, rx, Kx], Jx, xx);
              const tx = function(xx, Hx) {
                  if ("hub" === Hx || "farming_1" === Hx || "mining_1" === Hx) return !px.has(xx) || "hub" !== Hx && "mining_1" !== Hx ? Object.hasOwn(lx, xx) ? lx[xx] : void 0 : nx
                }(Jx, Ox),
                Sx = ("hub" === Ox || "mining_1" === Ox) && (ox.qd.some((xx => xx === Jx)) || Object.hasOwn(Ex, Jx) || "mining_1" === Ox && "Block of Coal" === Jx);
              xx || void 0 === tx && !Sx || Mx.rA(Hx, rx, Kx, null !== tx && void 0 !== tx ? tx : nx)
            }
          },
          onPlayerAttackEntity: (xx, Hx) => {
            if (xx !== hx || "Player" !== Mx.getEntityType(Hx)) return;
            const [Ox, rx, Kx] = Mx.fW(Hx);
            Mx.burstParticlePreset("critical", [Ox, rx + 1, Kx], 10)
          },
          onChangeBlockFail: xx => {
            for (const {
                Nr: Hx
              }
              of xx) cx.skills.rejectBlock(Hx)
          },
          onReceivedMessageFromServer: (xx, Hx) => {
            if ("skyblockGatedPortal" === xx) {
              var Ox;
              const [xx, rx] = Hx;
              return void(null === (Ox = Cx.get(xx)) || void 0 === Ox || Ox.ko(rx))
            }
            if ("skyblockDailyReward" === xx) return void cx.dailyReward.ko(Hx);
            if ("skyblockMailbox" === xx) return void cx.mailbox.ko(Hx);
            if ("skyblockPortalTransit" === xx) return void cx.portalTransit.ko(Hx);
            if ("skyblockLava" === xx) return void gx.ko(Hx);
            if ("skyblockForge" === xx) return void cx.forge.ko(Hx);
            if ("skyblockMagmaward" === xx) return void cx.magmaward.ko(Hx);
            if ("skyblockGlowtide" === xx) return void cx.glowtide.ko(Hx);
            if ("skyblockGlowMeter" === xx) return void cx.glowMeter.ko(Hx);
            if ("skyblockHushWait" === xx) return void cx.hushWait.ko(Hx);
            if ("skyblockPassage" === xx) {
              const xx = Hx;
              return cx.passage.ko(xx), cx.reachLog.receivePassagePhase(xx.passagePhase), Yx ??= (0, zx.v)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: cx.passage.show
              }), void cx.keepersChair.receivePassage({
                keepersChairPassagePhase: xx.passagePhase,
                keepersChairPassageNextPhase: xx.passageNextPhase,
                keepersChairPassageTurnsInMs: xx.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === xx) {
              const xx = Hx;
              return cx.tideCharts.ko(xx), void(xx.tideCharts.length > 0 && (ux ??= (0, zx.v)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: cx.tideCharts.show
              })))
            }
            if (xx === qx.C) {
              var rx;
              const {
                hookId: xx,
                waiting: Ox
              } = Hx;
              return void Zx.hookWaiting(xx, null !== (rx = null === Ox || void 0 === Ox ? void 0 : Ox.remainingMs) && void 0 !== rx ? rx : null)
            }
            if ("skyblockBiteTell" === xx) return void Ux.receiveTell(Hx);
            if ("skyblockSmuggler" === xx) return void cx.smuggler.ko(Hx);
            if ("skyblockKeepersChair" === xx) return cx.keepersChair.ko(Hx), void cx.lampLight.setAtChair(cx.keepersChair.isAtChair());
            if ("skyblockLampLight" === xx) {
              const xx = Hx;
              var Kx;
              if (cx.lampLight.ko(xx), xx.lampLightReleasing) Px ??= (0, zx.v)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  cx.lampLight.setRelease(!1)
                }
              });
              else null === (Kx = Px) || void 0 === Kx || Kx(), Px = void 0;
              return
            }
            if ("skyblockRegulars" === xx) return void cx.regulars.ko(Hx);
            if ("skyblockHiddenWaters" === xx) return void cx.hiddenWaters.ko(Hx);
            if ("skyblockReachLog" === xx) return cx.reachLog.ko(Hx), void(ax ??= (0, zx.v)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: or
              },
              onClick: cx.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === xx) {
              for (const [xx, Ox, rx, Kx] of Hx) Mx.rA(xx, Ox, rx, Kx);
              return
            }
            if ("skyblockHud" === xx) cx.receiveHud(Hx);
            else if ("skyblockMap" === xx) cx.map.ko(Hx);
            else if (xx === Lx.h) cx.skills.ko(Hx);
            else if (xx === dx && "dialogue" === Hx.kind) cx.dialogue.ko(Hx);
            else if (xx === dx) cx.quests.ko(Hx);
            else if ("skyblockDungeons" === xx) cx.dungeons.ko(Hx);
            else if ("sbCollections" === xx) cx.collections.ko(Hx);
            else if ("skyblockQuestGraph" === xx) cx.questGraph.ko(Hx);
            else {
              if ("skyblockAutographs" !== xx) return;
              cx.autographs.ko(Hx)
            }
            if (!tx && cx.map.getSnapshot().enabled) {
              const xx = (0, zx.v)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: cx.map.show
                }),
                Hx = (0, Vx.F)(cx.map.show);
              tx = () => {
                xx(), Hx()
              }
            }!Dx && cx.skills.getSnapshot().enabled && (Dx = (0, zx.v)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: cx.skills.show
            })), !Tx && cx.collections.getSnapshot().enabled && (Tx = (0, zx.v)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: cx.collections.show
            })), !ix && cx.quests.getSnapshot().enabled && (ix = (0, zx.v)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: cx.quests.show
            })), !Gx && cx.autographs.getSnapshot().enabled && (Gx = (0, zx.v)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: cx.autographs.show
            }));
            const hx = cx.dungeons.getSnapshot().enabled;
            var Sx;
            (Dx || ix || hx) && fx !== hx && (fx = hx, null === (Sx = Xx) || void 0 === Sx || Sx(), Xx = (0, zx.v)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: YJ
              },
              disabled: !hx,
              panel: !0,
              onClick: cx.dungeons.show
            }));
            Jx || (Jx = (0, Vx.L)((0, Wx.createElement)(HJ, {
              controller: cx
            }), {
              content: (0, Wx.createElement)(OJ, {
                controller: cx
              }),
              onClose: cx.close
            }))
          },
          xi: () => {
            var xx;
            for (const Hx of Cx.values()) Hx.xi();
            gx.xi(), null === (xx = mx) || void 0 === xx || xx.xi(), cx.skills.xi(), cx.quests.xi(), cx.dailyReward.xi(), cx.mailbox.xi(), cx.map.xi()
          }
        }
      }
  },
  40891: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx,
      f: () => Kx
    });
    var rx = Ox(409);
    const Kx = (0, rx.Eb)([0, 0, -1]),
      hx = [{
        name: "S",
        bearing: (0, rx.Eb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, rx.Eb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: Kx
      }, {
        name: "W",
        bearing: (0, rx.Eb)([1, 0, 0])
      }]
  },
  40883: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Kx,
      h: () => hx
    });
    var rx = Ox(40891);

    function Kx(xx, Hx, Ox) {
      return [100 * (Ox.mapMaxX - xx) / (Ox.mapMaxX - Ox.mapMinX), 100 * (Hx - Ox.mapMinZ) / (Ox.mapMaxZ - Ox.mapMinZ)]
    }

    function hx(xx, Hx, Ox, hx) {
      const [cx, Jx] = Kx(xx, Hx, hx), tx = rx.f - Ox;
      return {
        rotation: tx,
        transform: `rotate(${tx}rad) translate(-${cx}%, -${Jx}%)`
      }
    }
  },
  38714: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Kx,
      h: () => rx
    });
    const rx = "skyblockSkills",
      Kx = "skills_test_gym"
  },
  40937: (xx, Hx, Ox) => {
    var rx = {
      "./combat_1.png": 40940,
      "./dungeon_crumbling_crypt.png": 40943,
      "./dungeon_frozen_hollow.png": 40949,
      "./dungeon_wildwood_grove.png": 40952,
      "./dungeons.png": 40958,
      "./farming_1.png": 40961,
      "./fishing_1.png": 40963,
      "./hub.png": 40966,
      "./island.png": 40971,
      "./mining_1.png": 40973,
      "./mining_1_bridge.png": 40976,
      "./mining_1_gallery.png": 40985,
      "./mining_1_hollow.png": 40994,
      "./mining_1_village.png": 41e3
    };

    function Kx(xx) {
      var Hx = hx(xx);
      return Ox(Hx)
    }

    function hx(xx) {
      if (!Ox.o(rx, xx)) {
        var Hx = new Error("Cannot find module '" + xx + "'");
        throw Hx.code = "MODULE_NOT_FOUND", Hx
      }
      return rx[xx]
    }
    Kx.keys = function() {
      return Object.keys(rx)
    }, Kx.resolve = hx, xx.exports = Kx, Kx.id = 40937
  },
  40940: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  40943: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  40949: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  40952: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  40958: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  40961: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  40963: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  40966: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  40971: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  40973: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  40976: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  40985: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  40994: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  41e3: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);