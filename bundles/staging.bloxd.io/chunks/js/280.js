export const id = 280;
export const ids = [66, 280];
export const modules = {
  42354: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px,
      g: () => Ux
    });
    const Zx = new WeakMap;

    function Px(xx, px) {
      return Zx.set(xx, px), xx
    }

    function Ux(xx) {
      var px;
      return null !== (px = Zx.get(xx)) && void 0 !== px ? px : null
    }
  },
  42201: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx
    });
    class Zx {
      constructor(xx, px, gx) {
        this.Ak = xx, this.beforeOpen = px, this.afterClose = gx, this.open = !1, this.DN = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.DN && (this.open = !0, this.beforeOpen(this), this.emit())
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
        this.open = !1, this.emit(), this.DN = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.DN || (this.snapshot = this.buildSnapshot(), this.Ak(this.snapshot))
      }
    }
  },
  42374: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      SkyblockEntityFacing: () => Fx,
      needsSkyblockEntityFacing: () => bx
    });
    var Zx = gx(748),
      Px = gx(3595),
      Ux = gx(42376);

    function bx(xx, px) {
      if (xx.metaInfo === Zx.e || "Iron Guardian" === xx.type || "Gold Guardian" === xx.type) return !0;
      if ("Pig" === xx.type) return "sitting" === xx.pose;
      if ("Person" !== xx.meshKind || void 0 === xx.meshOpts) return !1;
      let gx = null === px || void 0 === px ? void 0 : px.get(xx.meshOpts);
      if (void 0 === gx) {
        var Ux, bx;
        const Zx = (0, Px.i)(xx);
        gx = !1, "pig_napoleon" === (null === Zx || void 0 === Zx || null === (Ux = Zx.opts.textures) || void 0 === Ux ? void 0 : Ux.head) ? gx = !0 : "npc_pig_head" === (null === Zx || void 0 === Zx || null === (bx = Zx.opts.textures) || void 0 === bx ? void 0 : bx.head) && (gx = "sitting" === Zx.opts.pose || "sitting"), px && (px.size >= 256 && px.clear(), px.set(xx.meshOpts, gx))
      }
      return "sitting" === gx ? "sitting" === xx.pose : gx
    }(0, Ux.h)("skyblock", ((xx, px) => {
      px.setFacingTolerance(bx(xx) ? 0 : null)
    }));
    class Fx {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = xx, this.alsoVisit = px, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = xx => {
          var px;
          const gx = this.api.getEntityInfo(xx);
          gx && (bx(gx, this.meshFacingCache) && (this.api.setFacingTolerance(xx, 0), this.nextFacing.add(xx)), null === (px = this.alsoVisit) || void 0 === px || px.call(this, xx, gx))
        }
      }
      Hs() {
        const {
          api: xx
        } = this, px = this.nextFacing;
        xx.forEachEntity(this.visit);
        for (const gx of this.facing) px.has(gx) || xx.setFacingTolerance(gx, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = px
      }
      dispose() {
        for (const xx of this.facing) this.api.setFacingTolerance(xx, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  42178: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => yF
    });
    var Zx = gx(42135);
    const Px = "island";
    var Ux = gx(42184);

    function bx(xx, px, gx) {
      const Zx = "local" === px,
        bx = xx.background,
        fx = px => bx ? (0, Ux.e)(px[0] - xx.mapOrigin[0], px[2] - xx.mapOrigin[2], bx.bounds) : [50, 50],
        zx = (xx.insideDungeon ? [] : xx.landmarks).map((xx => {
          var px, Zx;
          return {
            id: xx.id,
            name: gx(xx.visited && xx.nameKey ? null !== (px = xx.mapLabelKey) && void 0 !== px ? px : xx.nameKey : "skyblockGame:mapUnknown"),
            icon: xx.visited && null !== (Zx = xx.icon) && void 0 !== Zx ? Zx : "unknown",
            visited: xx.visited,
            current: !1,
            position: fx(xx.position),
            travelKind: "landmark",
            travelId: xx.id
          }
        })),
        kx = xx.zones.map((px => {
          var Zx;
          return {
            id: px.id,
            name: gx(px.visited && px.nameKey ? px.nameKey : "skyblockGame:mapUnknown"),
            icon: px.visited && null !== (Zx = px.icon) && void 0 !== Zx ? Zx : "unknown",
            visited: px.visited,
            current: px.id === xx.zoneId,
            position: px.position,
            thumbnail: px.visited ? px.id : void 0,
            travelKind: "zone",
            travelId: px.id
          }
        })),
        sx = xx.insideDungeon || !bx ? [] : xx.portals.map((xx => {
          var px;
          return {
            id: xx.id,
            name: gx(null !== (px = xx.nameKey) && void 0 !== px ? px : "skyblockGame:mapUnknown"),
            icon: xx.visited ? "dungeons" === xx.destination ? "portal_orange" : "portal" : "unknown",
            visited: xx.visited,
            current: !1,
            position: fx(xx.position),
            colour: xx.colour,
            travelKind: "zone",
            travelId: xx.destination
          }
        })),
        ax = Zx ? zx : kx,
        wx = ax.filter((xx => xx.visited)).length,
        Nx = bx ? (bx.bounds.mapMaxX - bx.bounds.mapMinX) / (bx.bounds.mapMaxZ - bx.bounds.mapMinZ) : 2,
        lx = bx ? JSON.stringify([bx.bounds, xx.mapOrigin]) : "";
      return {
        local: Zx,
        points: ax,
        portals: Zx ? sx : [],
        progress: ax.length ? gx("skyblockGame:mapDiscovered", {
          current: String(wx),
          total: String(ax.length)
        }) : null,
        percent: ax.length ? 100 * wx / ax.length : 0,
        canTravel: [...ax, ...Zx ? sx : []].some((xx => xx.visited && !xx.current)),
        noLandmarks: Zx && !xx.insideDungeon && 0 === zx.length,
        background: bx ? {
          imageKey: bx.imageKey,
          fallbackImageKey: xx.zoneId,
          geometryKey: lx,
          label: gx(bx.labelKey),
          colour: bx.backgroundColour,
          ratio: Nx
        } : null,
        connections: Fx(xx.zones),
        minimap: bx ? {
          imageKey: bx.imageKey,
          fallbackImageKey: xx.zoneId,
          geometryKey: lx,
          label: gx(bx.labelKey),
          colour: bx.backgroundColour,
          caption: gx(xx.zoneId === Px ? "skyblockGame:zoneIsland" : bx.labelKey),
          width: (bx.bounds.mapMaxX - bx.bounds.mapMinX) / bx.minimapSpan * 100 + "%",
          height: (bx.bounds.mapMaxZ - bx.bounds.mapMinZ) / bx.minimapSpan * 100 + "%",
          markers: [...zx, ...sx]
        } : null
      }
    }

    function Fx(xx) {
      const px = new Set;
      return xx.flatMap((gx => gx.connections.flatMap((Zx => {
        const Px = xx.find((xx => xx.id === Zx)),
          Ux = [gx.id, Zx].sort().join("|");
        return !Px || px.has(Ux) ? [] : (px.add(Ux), [{
          id: `${gx.id}-${Zx}`,
          start: gx.position,
          end: Px.position,
          explored: gx.visited && Px.visited
        }])
      }))))
    }
    var fx = gx(42201);
    class zx extends fx.d {}
    const kx = "skyblockMapView";
    class sx extends zx {
      constructor(xx, px, gx) {
        let Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Ux = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          bx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(xx, Px, Ux), this.requestTravel = px, this.translate = gx, this.now = bx, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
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
        }, this.travel = (xx, px) => {
          if (!this.map || this.pending || this.DN) return;
          const gx = ("zone" === xx ? this.map.zones : this.map.landmarks).find((xx => xx.id === px));
          if (gx) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in gx && !gx.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (gx.visited)
              if ("zone" === xx && px === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const gx = ++this.nextRequestId;
                this.pending = {
                  requestId: gx,
                  expiresAt: this.now() + Zx.b
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: xx,
                  mapTravelTargetId: px,
                  mapTravelRequestId: gx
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
      Ls(xx) {
        var px;
        if (!this.DN)
          if ("entities" !== xx.kind)
            if ("open" !== xx.kind) {
              var gx, Zx;
              if ("snapshot" === xx.kind)(null === (gx = xx.snapshot) || void 0 === gx ? void 0 : gx.zoneId) !== (null === (Zx = this.map) || void 0 === Zx ? void 0 : Zx.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = xx.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === xx.kind) {
                var Px;
                xx.requestId === (null === (Px = this.pending) || void 0 === Px ? void 0 : Px.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (xx.requestId === (null === (px = this.pending) || void 0 === px ? void 0 : px.requestId)) {
                var Ux;
                this.pending = null, this.feedbackKey = null !== (Ux = xx.errorKey) && void 0 !== Ux ? Ux : "", null === xx.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = xx.entities
      }
      Hs() {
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
          presentation: this.map ? bx(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var ax = gx(488);
    const wx = 67.5 * Math.PI / 180;

    function Nx(xx, px) {
      const gx = Math.abs(xx);
      if (gx > wx || px.trackHalfWidth <= 0) return null;
      const Zx = px.trackHalfWidth,
        Px = px.screenHalfWidth / (px.tanHalfFovX * Math.max(.5, Math.cos(px.pitch))),
        Ux = Math.min(Math.atan(.6 * Zx / Px), .75 * wx),
        bx = Px * Math.tan(Ux);
      let Fx;
      if (gx <= Ux) Fx = Px * Math.tan(gx);
      else {
        const xx = wx - Ux,
          px = Math.max(0, Px * xx / (Math.cos(Ux) ** 2 * (Zx - bx)) - 1),
          fx = (gx - Ux) / xx;
        Fx = bx + (Zx - bx) * (1 + px) * fx / (1 + px * fx)
      }
      return 50 + Math.sign(xx) * Fx * 50 / Zx
    }
    class lx {
      constructor(xx, px) {
        this.map = xx, this.visited = px, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = px ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const xx = this.map.getSnapshot().map;
        return !xx || xx.insideDungeon ? [] : xx.landmarks.filter((xx => xx.visited === this.visited)).map((xx => {
          var px, gx;
          return {
            id: `landmark:${xx.id}`,
            position: xx.position,
            icon: null !== (px = xx.icon) && void 0 !== px ? px : "unknown",
            nameKey: null !== (gx = xx.nameKey) && void 0 !== gx ? gx : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class Ix {
      constructor(xx, px, gx, Zx) {
        this.map = xx, this.kind = px, this.position = gx, this.alive = Zx, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = px, this.range = "enemy" === px ? 48 : 64, this.limit = 12
      }
      Qq(xx) {
        if ("enemy" !== this.kind || this.alive(xx.FP)) return this.position(xx.FP)
      }
      getPoints() {
        const xx = [];
        for (const Zx of this.map.getEntities()) {
          if (Zx.kind !== this.kind || "enemy" === this.kind && !this.alive(Zx.compassEntityId)) continue;
          const Px = this.position(Zx.compassEntityId);
          var px, gx;
          if (Px) xx.push({
            id: `${this.kind}:${Zx.compassEntityId}`,
            FP: Zx.compassEntityId,
            kind: this.kind,
            icon: null !== (px = Zx.icon) && void 0 !== px ? px : Zx.npcSkin ? `npc_${Zx.npcSkin}` : this.kind,
            displayName: Zx.displayName,
            position: Px,
            nameKey: null !== (gx = Zx.nameKey) && void 0 !== gx ? gx : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return xx
      }
    }
    class cx {
      constructor(xx) {
        this.map = xx, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const xx = this.map.getSnapshot().map;
        return !xx || xx.insideDungeon ? [] : xx.portals.map((xx => {
          var px;
          return {
            id: "portal:" + xx.id,
            kind: "portal",
            position: xx.position,
            nameKey: null !== (px = xx.nameKey) && void 0 !== px ? px : "skyblockGame:compassUnvisitedZone",
            icon: xx.visited ? "dungeons" === xx.destination ? "portal_orange" : "portal" : "unknown",
            colour: xx.colour
          }
        }))
      }
    }
    class vx {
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

    function dx(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xx.position;
      const Px = Zx[0] - px[0],
        Ux = Zx[2] - px[2];
      return {
        ...xx,
        position: Zx,
        offset: ax.d.computeShortestRotation(gx, (0, ax.Mb)([Px, 0, Ux])),
        distance: Math.hypot(Px, Zx[1] - px[1], Ux)
      }
    }
    let Yx;

    function qx(xx, px) {
      var gx;
      return (null === (gx = Yx) || void 0 === gx ? void 0 : gx.locale) !== px && (Yx = {
        locale: px,
        near: new Intl.NumberFormat(px, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(px, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (xx < 10 ? Yx.near : Yx.far).format(xx)
    }
    class hx {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(xx) {
        return this.providers.set(xx.id, xx), this.refreshAt = 0, () => {
          this.providers.get(xx.id) === xx && (this.providers.delete(xx.id), this.refreshAt = 0)
        }
      }
      frame(xx, px, gx) {
        if (gx >= this.refreshAt) {
          this.refreshAt = gx + 200, this.candidates = [];
          for (const px of this.providers.values()) {
            if (!px.enabled) continue;
            const gx = px.getPoints().map((px => {
              const gx = px.position;
              return {
                point: px,
                distance: Math.hypot(gx[0] - xx[0], gx[1] - xx[1], gx[2] - xx[2])
              }
            })).filter((xx => xx.distance <= px.range)).sort(((xx, px) => xx.distance - px.distance)).slice(0, px.limit);
            for (const {
                point: xx
              }
              of gx) this.candidates.push({
              provider: px,
              point: xx
            })
          }
        }
        const Zx = [];
        for (const {
            point: Px,
            provider: Ux
          }
          of this.candidates) {
          if (!Ux.enabled) continue;
          const gx = Ux.Qq ? Ux.Qq(Px) : Px.position;
          if (gx) {
            const Ux = dx(Px, xx, px, gx);
            Math.abs(Ux.offset) <= wx && Zx.push(Ux)
          }
        }
        return Zx
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var nx = gx(3911),
      ox = gx(74);
    const Lx = [{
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
      Tx = Lx.length;

    function Cx(xx) {
      return xx >= Tx ? 1 : xx + 1
    }
    const Hx = "skyblockQuests",
      Bx = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      ex = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function Xx(xx) {
      let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const gx = Math.max(0, Math.floor(xx)),
        Zx = Math.floor(gx % 1e3 / 100),
        Px = Math.floor(gx / 1e3),
        Ux = Px % 60,
        bx = Math.floor(Px / 60),
        Fx = bx % 60,
        fx = Math.floor(bx / 60),
        zx = xx => xx < 10 ? `0${xx}` : String(xx),
        kx = px ? `.${Zx}` : "";
      return fx > 0 ? `${fx}:${zx(Fx)}:${zx(Ux)}${kx}` : `${Fx}:${zx(Ux)}${kx}`
    }
    const yx = "skyblockDevQuests",
      Dx = "none",
      Jx = {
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
      Qx = "Compressed Messy Stone",
      Kx = {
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
      Wx = ["Stone", "Diorite", "Andesite", "Granite"],
      tx = new Set(Wx),
      Ox = (Object.keys(Kx), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const Vx = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function Mx(xx, px) {
      const gx = Math.floor(5 * xx / (2 * px + 1));
      return Math.min(4, Math.max(0, gx))
    }
    var Gx = gx(792);
    var Sx = gx(39663);
    var ux = gx(42203),
      ix = gx(3903),
      rx = gx(32),
      mx = gx(11229);
    const Ex = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      jx = 1e3;

    function Rx(xx) {
      return Math.max(0, xx)
    }

    function Ax(xx) {
      return 1 + .01 * Rx(xx)
    }

    function xp(xx) {
      return 1 + .005 * Rx(xx)
    }

    function pp(xx) {
      return 1 + .005 * Rx(xx)
    }

    function gp(xx) {
      return .01 * Rx(xx)
    }

    function Zp(xx) {
      return 150 / (150 + Rx(xx))
    }

    function Pp(xx) {
      return 1 + .002 * Rx(xx)
    }

    function Up(xx) {
      return Math.round(10 * xx) / 10
    }

    function bp(xx, px) {
      switch (xx) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: Up(100 * (xp(px) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: Up(100 * (Ax(px) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: Up(100 * (pp(px) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: Up(100 * gp(px))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: Up(100 * (1 - Zp(px)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: Up(100 * (Pp(px) - 1))
          }
      }
    }

    function Fp(xx) {
      return "farming" === xx ? 200 : 100
    }

    function fp(xx, px) {
      if (!Number.isSafeInteger(xx) || xx < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const gx = Fp(px),
        Zx = xx => function(xx, px) {
          return Fp(xx) * px * (px + 1) / 2
        }(px, xx);
      let Px = Math.min(jx, Math.floor((Math.sqrt(8 * xx / gx + 1) - 1) / 2));
      return Px < jx && Zx(Px + 1) <= xx ? Px++ : Zx(Px) > xx && Px--, {
        totalXp: xx,
        level: Px,
        xpIntoLevel: xx - Zx(Px),
        xpForNextLevel: Px === jx ? null : gx * (Px + 1)
      }
    }
    const zp = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function kp(xx) {
      return zp.has(xx)
    }
    const sp = new Set(ax.xb);

    function ap(xx) {
      return sp.has(xx)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const wp = {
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
      Np = {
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
      lp = {
        ...Np,
        ...Object.fromEntries(Object.entries(Ox).map((xx => {
          let [px, gx] = xx;
          return [px, 9 * Np[gx]]
        })))
      },
      Ip = {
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
      cp = {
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
    const vp = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      dp = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function Yp(xx) {
      return `rgb(${dp[xx].join(", ")})`
    }

    function qp(xx, px, gx) {
      if (!gx) return xx(px);
      const Zx = {};
      for (const [Px, Ux] of Object.entries(gx)) Zx[Px] = "string" === typeof Ux ? Ux : xx(Ux.translationKey);
      return xx(px, Zx)
    }
    class hp {
      constructor(xx, px) {
        this.now = xx, this.getJournal = px, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.vk = !1, this.onShown = () => {}
      }
      enqueue(xx) {
        const px = np(xx);
        if (px) this.pending.push(xx);
        else {
          const px = this.pending.findIndex(np);
          this.pending.splice(-1 === px ? this.pending.length : px, 0, xx)
        }
        return (null === this.current || null !== this.followUp && !px) && (this.advance(), !0)
      }
      setHeld(xx) {
        return this.vk = xx, !xx && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      Hs() {
        const xx = this.getJournal(),
          px = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === px ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === px || void 0 === px ? void 0 : px.kind) && xx && xx.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === px || void 0 === px ? void 0 : px.kind)) {
          const xx = this.findFollowUp(this.current);
          if ("step" !== (null === xx || void 0 === xx ? void 0 : xx.kind) || xx.questId !== px.questId || xx.step.id !== px.step.id) return this.showFollowUp(xx, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(xx, px, gx) {
        var Zx, Px, Ux, bx;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, xx, gx);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, xx);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, xx, px);
        const {
          questCompletionKind: Fx,
          questCompletionNameKey: fx
        } = this.current, zx = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, kx = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, sx = "step" === (null === (Zx = this.followUp) || void 0 === Zx ? void 0 : Zx.kind) ? this.followUp : null, ax = "explore" === (null === (Px = this.followUp) || void 0 === Px ? void 0 : Px.kind);
        let wx;
        return wx = ax ? xx("skyblockGame:questExploreTitle") : null !== sx ? "quest" === Fx ? xx("skyblockGame:questNextQuestTitle", {
          quest: xx(sx.questNameKey)
        }) : xx("skyblockGame:questNextStepTitle") : xx("started" === Fx ? "skyblockGame:questStartedTitle" : "quest" === Fx ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? Fx : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: wx,
          name: ax ? px("skyblockGame:questExploreName") : null !== sx ? qp(px, sx.step.nameKey, sx.step.nameParams) : qp(px, fx, zx),
          description: ax ? px("skyblockGame:questExploreDescription") : null === sx ? null : qp(px, sx.step.descriptionKey, sx.step.descriptionParams),
          reward: null === this.followUp && kx > 0 ? px("skyblockGame:questCoinRewardSuffix", {
            amount: kx.toLocaleString(gx)
          }) : null,
          iconItem: null !== (Ux = null === sx || void 0 === sx ? void 0 : sx.step.questIconItem) && void 0 !== Ux ? Ux : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== sx && (null === (bx = this.getJournal()) || void 0 === bx ? void 0 : bx.trackedQuestId) === sx.questId ? sx.step.nameKey : null
        }
      }
      getSkillLevelView(xx, px, gx) {
        let {
          skill: Zx,
          beforeLevel: Px,
          level: Ux
        } = xx;
        const bx = bp(Zx, Px),
          Fx = bp(Zx, Ux);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: px(`skyblockGame:${Zx}`),
          name: px("skyblockGame:skillLevelUp", {
            to: Ux.toLocaleString(gx)
          }),
          description: bx.percent === Fx.percent ? null : px(`${Fx.translationKey}Change`, {
            before: bx.percent.toLocaleString(gx),
            after: Fx.percent.toLocaleString(gx)
          }),
          reward: null,
          iconItem: vp[Zx],
          accent: Yp(Zx),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(xx, px) {
        let {
          landmarkNameKey: gx
        } = xx;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: px("skyblockGame:landmarkDiscovered"),
          name: px(gx),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(xx, px, gx) {
        let {
          titleKey: Zx,
          textKey: Px,
          params: Ux = {},
          nameKeys: bx = {},
          iconItem: Fx = null
        } = xx;
        const fx = {
          ...Ux
        };
        for (const [zx, kx] of Object.entries(bx)) fx[zx] = px(kx);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: px(Zx),
          name: gx(Px, fx),
          description: null,
          reward: null,
          iconItem: Fx,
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
      showFollowUp(xx, px) {
        null === xx || this.vk ? this.advance() : (this.followUp = xx, this.token++, this.shownAt = this.now(), this.expiresAt = null !== px && void 0 !== px ? px : this.shownAt + this.durationMs())
      }
      findFollowUp(xx) {
        var px;
        const gx = this.getJournal();
        if (!gx || this.hasPendingQuestPopup() || np(xx)) return null;
        const Zx = "started" === xx.questCompletionKind ? gx.active.some((px => px.id === xx.questCompletionQuestId)) : "quest" === xx.questCompletionKind ? gx.completed.some((px => px.id === xx.questCompletionQuestId)) : [...gx.active, ...gx.completed].some((px => px.id === xx.questCompletionQuestId && px.subquests.some((px => px.id === xx.questCompletionStepId && "completed" === px.status))));
        if (!Zx) return null;
        if ("quest" === xx.questCompletionKind && 0 === gx.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const Px = gx.active.find((xx => xx.id === gx.trackedQuestId)),
          Ux = null !== (px = null === Px || void 0 === Px ? void 0 : Px.subquests.find((xx => "ready" === xx.status))) && void 0 !== px ? px : null === Px || void 0 === Px ? void 0 : Px.subquests.find((xx => "active" === xx.status));
        return Ux ? {
          kind: "step",
          questId: Px.id,
          questNameKey: Px.nameKey,
          step: Ux
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((xx => !np(xx)))
      }
      advance() {
        var xx;
        this.current = this.vk ? null : null !== (xx = this.pending.shift()) && void 0 !== xx ? xx : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function np(xx) {
      return op(xx.questCompletionKind)
    }

    function op(xx) {
      return "skillLevel" === xx || "landmark" === xx || "npcNote" === xx
    }
    var Lp = gx(42211),
      Tp = gx(42220),
      Cp = gx(42171),
      Hp = gx(3612);
    const Bp = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function ep(xx) {
      const px = new Hp.j(xx);
      return {
        radius: 45,
        squareness: 3,
        wobbles: Bp.map((xx => {
          let {
            lobes: gx,
            amount: Zx
          } = xx;
          return {
            lobes: gx[Math.floor(px.next() * gx.length)],
            amount: Zx[0] + px.next() * (Zx[1] - Zx[0]),
            phase: 2 * px.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function Xp(xx) {
      let {
        radius: px,
        squareness: gx,
        wobbles: Zx,
        samples: Px
      } = xx;
      const Ux = [];
      for (let bx = 0; bx < Px; bx++) {
        const xx = 2 * Math.PI * bx / Px,
          Fx = Math.cos(xx),
          fx = Math.sin(xx),
          zx = px * (Math.abs(Fx) ** gx + Math.abs(fx) ** gx) ** (-1 / gx) * Zx.reduce(((px, gx) => {
            let {
              lobes: Zx,
              amount: Px,
              phase: Ux
            } = gx;
            return px + Px * Math.sin(Zx * xx + Ux)
          }), 1);
        Ux.push(`${(50+zx*Fx).toFixed(2)} ${(50+zx*fx).toFixed(2)}`)
      }
      return `M${Ux.join("L")}Z`
    }
    var yp = gx(4473);
    const Dp = ".InGameHeaderContainer, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class Jp {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.DN = !1, this.mountCompass = xx => {
          var px;
          if (null === (px = this.stopLayout) || void 0 === px || px.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !xx || this.DN) return;
          const gx = xx.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: xx,
            track: gx,
            label: xx.querySelector(".SkyblockCompassLabel")
          }, gx.replaceChildren();
          for (let Px = 0; Px < 4; Px++) {
            const xx = document.createElement("span");
            xx.className = "SkyblockCompassCardinal", gx.appendChild(xx), this.cardinals.push(xx)
          }
          const Zx = (0, Cp.d)(Dp, [xx], this.layout);
          this.stopLayout = () => {
            Zx(), gx.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = xx => {
          this.terrain = this.DN ? null : xx, this.render(this.frame)
        }, this.mountMinimapSearchArea = xx => {
          this.mountSearchArea("minimap", xx)
        }, this.mountMapSearchArea = xx => {
          this.mountSearchArea("map", xx)
        }, this.mountPlayer = xx => {
          this.player = this.DN ? null : xx, this.render(this.frame)
        }, this.mountWaypoint = xx => {
          var px, gx;
          if (null === (px = this.stopWaypoint) || void 0 === px || px.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !xx || this.DN) return;
          const Zx = xx.querySelector(".SkyblockQuestWaypointMarker");
          Zx.replaceChildren((0, Tp.d)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: xx,
            marker: Zx,
            clip: xx.querySelector(".SkyblockQuestWaypointTextClip"),
            text: xx.querySelector(".SkyblockQuestWaypointText"),
            label: xx.querySelector(".SkyblockQuestWaypointLabel"),
            distance: xx.querySelector(".SkyblockQuestWaypointDistance"),
            hint: xx.querySelector(".SkyblockQuestWaypointHint")
          };
          const Px = () => {
              this.waypointMarkerSize = {
                width: Zx.offsetWidth,
                height: Zx.offsetHeight
              }, this.waypointInset = {
                x: Zx.offsetWidth / 2 + 8,
                top: Zx.offsetHeight + 8,
                bottom: 8
              }
            },
            Ux = new ResizeObserver((() => {
              Px(), this.render(this.frame)
            }));
          Ux.observe(Zx, {
            box: "border-box"
          });
          const bx = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", bx), null === (gx = window.visualViewport) || void 0 === gx || gx.addEventListener("resize", bx), this.stopWaypoint = () => {
            var xx;
            Ux.disconnect(), window.removeEventListener("resize", bx), null === (xx = window.visualViewport) || void 0 === xx || xx.removeEventListener("resize", bx)
          }, bx(), Px(), this.render(this.frame)
        }, this.mountWaypointOrigin = xx => {
          var px;
          if (null === (px = this.stopWaypointOrigin) || void 0 === px || px.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = xx && !this.DN ? Number(xx.dataset.notificationToken) : null, xx && !this.DN && !(0, yp.e)()) {
            const px = {
              nameKey: xx.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = px;
            const gx = () => {
                const gx = xx.getBoundingClientRect();
                px.x = (gx.left + gx.width / 2) / window.innerWidth * 100, px.y = (gx.top + gx.height / 2) / window.innerHeight * 100
              },
              Zx = new ResizeObserver(gx);
            Zx.observe(xx.parentElement), Zx.observe(xx), window.addEventListener("resize", gx), this.stopWaypointOrigin = () => {
              Zx.disconnect(), window.removeEventListener("resize", gx)
            }, gx()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const xx = this.compass.root,
            px = getComputedStyle(xx),
            gx = getComputedStyle(document.documentElement),
            Zx = parseFloat(gx.fontSize),
            Px = parseFloat(px.getPropertyValue("--compass-icon-size")) * Zx,
            Ux = "1" === px.getPropertyValue("--compass-fit-top").trim(),
            bx = Ux ? 1 : 8,
            Fx = Array.from(document.querySelectorAll(Dp), (xx => {
              var px;
              return (null !== (px = xx.querySelector(".MiddleTextTop")) && void 0 !== px ? px : xx).getBoundingClientRect()
            })).filter((xx => xx.width > 0 && xx.height > 0));
          let fx = (parseFloat(gx.getPropertyValue("--notchTop")) || 0) + bx,
            zx = "";
          if (Ux) {
            const px = window.innerWidth / 2,
              gx = xx.getBoundingClientRect().height,
              Ux = [fx, ...Fx.map((xx => Math.max(fx, xx.bottom + bx)))].sort(((xx, px) => xx - px));
            for (const xx of Ux) {
              let Ux = px - 8;
              for (const Zx of Fx) Zx.bottom + bx <= xx || Zx.top >= xx + gx + bx || (Ux = Math.min(Ux, Zx.right <= px ? px - Zx.right - 8 : Zx.left - px - 8));
              const kx = 2 * Ux - Px;
              if (kx >= 16 * Zx) {
                zx = `${kx}px`, fx = xx;
                break
              }
            }
          }
          xx.style.maxWidth !== zx && (xx.style.maxWidth = zx);
          const kx = xx.getBoundingClientRect(),
            sx = this.compassSize.trackHalfWidth;
          if (kx.width > 0) {
            const xx = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: xx.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * Px / xx.width
          }
          if (!zx)
            for (const ax of Fx) ax.right > kx.left - 8 && ax.left < kx.right + 8 && (fx = Math.max(fx, ax.bottom + bx));
          xx.style.top = `${fx}px`, this.compassSize.trackHalfWidth !== sx && this.render(this.frame)
        }
      }
      mountSearchArea(xx, px) {
        this.searchAreas[xx] = this.DN ? null : px, this.render(this.frame)
      }
      render(xx) {
        if (this.DN) return;
        if (this.frame = xx, this.compass && (Qp(this.compass.root, !xx), xx)) {
          const px = this.compassSize.trackHalfWidth / 50;
          xx.compass.cardinals.forEach(((xx, gx) => {
            const Zx = this.cardinals[gx];
            Zx.textContent !== xx.name && (Zx.textContent = xx.name), Qp(Zx, xx.hidden), Zx.style.translate = xx.left * px + "px"
          }));
          const gx = new Set;
          xx.compass.markers.forEach(((Zx, Px) => {
            var Ux;
            gx.add(Zx.id);
            let bx = this.markers.get(Zx.id);
            bx || (bx = document.createElement("span"), bx.className = "SkyblockCompassMarker", this.markers.set(Zx.id, bx), this.compass.track.appendChild(bx)), bx.dataset.icon !== Zx.icon && (bx.dataset.icon = Zx.icon, bx.replaceChildren((0, Tp.d)(Zx.icon))), bx.style.color = null !== (Ux = Zx.colour) && void 0 !== Ux ? Ux : "", bx.style.translate = Zx.left * px + "px", bx.style.zIndex = String(xx.compass.markers.length - Px), bx.title !== Zx.name && (bx.title = Zx.name)
          }));
          for (const [xx, Zx] of this.markers) gx.has(xx) || (Zx.remove(), this.markers.delete(xx));
          this.compass.label.textContent !== xx.compass.label && (this.compass.label.textContent = xx.compass.label)
        }
        this.terrain && (Qp(this.terrain, !(null !== xx && void 0 !== xx && xx.minimap)), null !== xx && void 0 !== xx && xx.minimap && (this.terrain.style.transform = xx.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", xx.minimap.iconRotation)));
        const px = null === xx || void 0 === xx ? void 0 : xx.searchArea;
        for (const gx of [this.searchAreas.minimap, this.searchAreas.map])
          if (gx && (Qp(gx, !px), px)) {
            if (this.searchAreaPath.seed !== px.shapeSeed && (this.searchAreaPath = {
                seed: px.shapeSeed,
                d: Xp(ep(px.shapeSeed))
              }), gx.dataset.shapeSeed !== px.shapeSeed) {
              gx.dataset.shapeSeed = px.shapeSeed;
              for (const xx of gx.querySelectorAll("path")) xx.setAttribute("d", this.searchAreaPath.d)
            }
            gx.style.left = `${px.left}%`, gx.style.top = `${px.top}%`, gx.style.width = `${px.width}%`, gx.style.height = `${px.height}%`
          } if (this.player && (Qp(this.player, !(null !== xx && void 0 !== xx && xx.player) || xx.player.hidden), null !== xx && void 0 !== xx && xx.player && (this.player.style.left = `${xx.player.left}%`, this.player.style.top = `${xx.player.top}%`, this.player.style.setProperty("--map-player-rotation", xx.player.rotation))), this.waypoint) {
          const {
            root: px,
            marker: gx,
            clip: Zx,
            text: Px,
            label: Ux,
            distance: bx,
            hint: Fx
          } = this.waypoint, fx = !(null !== xx && void 0 !== xx && xx.waypoint) || null !== xx.waypoint.popupToken && xx.waypoint.popupToken !== this.waypointOriginToken;
          Qp(px, fx);
          let zx = 1;
          const kx = this.waypointLaunch;
          if (!fx && kx && xx.waypoint.nameKey === kx.nameKey) {
            const xx = performance.now();
            kx.startedAt ??= xx, zx = Math.min(1, Math.max(0, (xx - kx.startedAt - 450) / 1e3)), gx.style.opacity = String(Math.min(1, (xx - kx.startedAt) / 150)), 1 === zx && (this.waypointLaunch = null)
          } else gx.style.opacity = "", kx && null !== kx.startedAt && (this.waypointLaunch = null);
          if (px.classList.toggle("Launching", zx < 1), null !== xx && void 0 !== xx && xx.waypoint) {
            const px = this.waypointInset,
              fx = "quest_talk" === xx.waypoint.markerIcon ? function(xx, px, gx) {
                if (!xx.text || null === xx.blockHeight || 0 === xx.nearness) return xx;
                const Zx = xx.blockHeight / 100 * gx.height,
                  Px = -xx.nearness * (Kp * Zx + px.width / 2),
                  Ux = xx.nearness * (Wp * Zx + px.height / 2);
                return {
                  ...xx,
                  text: {
                    x: xx.text.x + Px / gx.width * 100,
                    y: xx.text.y + Ux / gx.height * 100
                  }
                }
              }(xx.waypoint, this.waypointMarkerSize, this.viewport) : xx.waypoint,
              sx = (0, Lp.c)(fx, px, this.viewport),
              ax = zx * zx * (3 - 2 * zx),
              wx = zx < 1 ? kx.x + (sx.x - kx.x) * ax : sx.x,
              Nx = zx < 1 ? kx.y + (sx.y - kx.y) * ax : sx.y;
            gx.style.translate = `${wx}vw ${Nx}vh`, Zx.style.clipPath = `inset(${px.top}px ${px.x}px ${px.bottom}px)`, Qp(Px, zx < 1 || !xx.waypoint.text), Px.style.opacity = String(1 - xx.waypoint.nearness), xx.waypoint.text && (Px.style.translate = `${xx.waypoint.text.x}vw ${xx.waypoint.text.y}vh`), Ux.textContent !== xx.waypoint.name && (Ux.textContent = xx.waypoint.name), this.markerIcon !== xx.waypoint.markerIcon && (this.markerIcon = xx.waypoint.markerIcon, gx.replaceChildren((0, Tp.d)(this.markerIcon))), bx.textContent !== xx.waypoint.distance && (bx.textContent = xx.waypoint.distance), Qp(Fx, null === xx.waypoint.hint), null !== xx.waypoint.hint && Fx.textContent !== xx.waypoint.hint && (Fx.textContent = xx.waypoint.hint)
          }
        }
      }
      dispose() {
        var xx, px;
        this.mountWaypointOrigin(null), this.render(null), null === (xx = this.stopLayout) || void 0 === xx || xx.call(this), this.stopLayout = null, null === (px = this.stopWaypoint) || void 0 === px || px.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.DN = !0
      }
    }

    function Qp(xx, px) {
      xx.hidden !== px && (xx.hidden = px)
    }
    const Kp = .55,
      Wp = .6;
    var tp = gx(42192);
    const Op = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class Vp {
      constructor(xx, px, gx, Zx) {
        this.map = xx, this.quests = px, this.compass = gx, this.display = new Jp, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.DN = !1, this.snapshot = null, this.texts = new Map, this.translate = Zx
      }
      setTranslator(xx, px) {
        this.translate = xx, this.locale = px, this.metresFormat = new Intl.NumberFormat(px), this.texts.clear()
      }
      translateCached(xx, px) {
        const gx = void 0 === px ? xx : `${xx} ${px}`;
        let Zx = this.texts.get(gx);
        return void 0 === Zx && (this.texts.size >= 500 && this.texts.clear(), Zx = this.translate(xx, void 0 === px ? void 0 : {
          distance: px
        }), this.texts.set(gx, Zx)), Zx
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(xx, px, gx) {
        if (this.DN) return;
        if (!xx) return this.snapshot = null, void this.display.render(null);
        const Zx = this.map.getSnapshot().map,
          Px = gx.cameraHeading,
          bx = {
            ...this.display.compassSize,
            tanHalfFovX: gx.tanHalfFovX,
            pitch: gx.cameraPitch
          },
          Fx = [];
        if (Zx)
          for (const Ux of this.compass.frame(xx, Px, px)) {
            const xx = Nx(Ux.offset, bx);
            null !== xx && Fx.push({
              ...Ux,
              left: xx
            })
          }
        const fx = function(xx, px) {
            const gx = [],
              Zx = xx => "quest" === xx.kind ? xx.distance - 1 : xx.distance,
              Px = [...xx].sort(((xx, px) => Zx(xx) - Zx(px) || xx.id.localeCompare(px.id)));
            for (const Ux of Px) {
              let xx = !1;
              if ("quest" !== Ux.kind)
                for (const Zx of gx)
                  if (Math.abs(Zx.left - Ux.left) < px) {
                    xx = !0;
                    break
                  } xx || gx.push(Ux)
            }
            return gx
          }(Fx, this.display.compassSpacing),
          zx = function(xx) {
            let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              gx = null;
            for (const Zx of xx) Math.abs(Zx.offset) <= px && (!gx || Zx.distance < gx.distance || Zx.distance === gx.distance && Math.abs(Zx.offset) < Math.abs(gx.offset)) && (gx = Zx);
            return gx
          }(fx),
          kx = xx => {
            var px;
            return null !== (px = xx.displayName) && void 0 !== px ? px : this.translateCached(xx.nameKey)
          },
          sx = {
            compass: {
              markers: fx.map((xx => ({
                id: xx.id,
                icon: xx.icon,
                colour: xx.colour,
                name: kx(xx),
                left: xx.left
              }))),
              cardinals: tp.e.map((xx => {
                let {
                  name: px,
                  bearing: gx
                } = xx;
                const Zx = Nx(ax.d.computeShortestRotation(Px, gx), bx);
                return {
                  name: px,
                  left: null !== Zx && void 0 !== Zx ? Zx : 0,
                  hidden: null === Zx
                }
              })),
              label: zx ? `${kx(zx)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",qx(zx.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== Zx && void 0 !== Zx && Zx.background) {
          const px = xx[0] - Zx.mapOrigin[0],
            gx = xx[2] - Zx.mapOrigin[2],
            {
              rotation: bx,
              transform: Fx
            } = (0, Ux.g)(px, gx, Px, Zx.background.bounds);
          sx.minimap = {
            transform: Fx,
            iconRotation: -bx + "rad"
          };
          const [fx, zx] = (0, Ux.e)(px, gx, Zx.background.bounds);
          sx.player = {
            left: fx,
            top: zx,
            hidden: fx < 0 || zx < 0 || fx > 100 || zx > 100,
            rotation: -bx + "rad"
          }
        }
        const {
          waypoint: wx
        } = this.quests.getSnapshot();
        if ("search" === (null === wx || void 0 === wx ? void 0 : wx.questMarkerIcon) && null !== Zx && void 0 !== Zx && Zx.background) {
          const {
            bounds: xx
          } = Zx.background, [px, gx] = (0, Ux.e)(wx.position[0] - Zx.mapOrigin[0], wx.position[2] - Zx.mapOrigin[2], xx);
          sx.searchArea = {
            left: px,
            top: gx,
            width: 6400 / (xx.mapMaxX - xx.mapMinX),
            height: 6400 / (xx.mapMaxZ - xx.mapMinZ),
            shapeSeed: wx.nameKey
          }
        }
        const lx = this.quests.getNotificationSnapshot(),
          Ix = "completion" === (null === lx || void 0 === lx ? void 0 : lx.phase) && !op(lx.kind);
        if (wx && !Ix) {
          const px = Math.hypot(...wx.position.map(((px, gx) => px - xx[gx]))),
            Zx = Math.round(px),
            Px = "talk" === wx.questMarkerIcon ? Math.min(1, Math.max(0, (10 - px) / 5)) : 0,
            Ux = gx.projectWorldPosToViewport(wx.position),
            bx = Ux && gx.projectWorldPosToViewport([wx.position[0], wx.position[1] - 1, wx.position[2]]);
          sx.waypoint = {
            ...gx.projectWorldPosToScreenPos(wx.position),
            text: Ux,
            nearness: Px * Px * (3 - 2 * Px),
            blockHeight: Ux && bx ? bx.y - Ux.y : null,
            name: this.translateCached(wx.nameKey),
            nameKey: wx.nameKey,
            markerIcon: wx.questMarkerIcon ? Op[wx.questMarkerIcon] : "quest",
            popupToken: (null === lx || void 0 === lx ? void 0 : lx.waypointNameKey) === wx.nameKey ? lx.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(Zx)),
            hint: "search" === wx.questMarkerIcon && Math.hypot(wx.position[0] - xx[0], wx.position[2] - xx[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = sx, this.display.render(sx)
      }
      dispose() {
        this.DN = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const Mp = "skyblockSkillsView";
    class Gp extends zx {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          gx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xx => xx,
          Zx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          Px = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : xx => xx;
        super(xx, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = px, this.translate = gx, this.locale = Zx, this.itemName = Px, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = xx => {
          this.selected = xx, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(xx, px, gx) {
        this.translate = xx, px !== this.locale && (this.numberFormat = new Intl.NumberFormat(px)), this.locale = px, this.itemName = gx, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(xx) {
        let px = this.skillText.get(xx);
        return px || (px = {
          label: this.translate(`skyblockGame:${xx}`),
          description: this.translate(`skyblockGame:${xx}Description`)
        }, this.skillText.set(xx, px)), px
      }
      sources(xx) {
        if ("mining" === xx || "fishing" === xx) return this.buildSources(xx);
        let px = this.sourceText.get(xx);
        return px || (px = this.buildSources(xx), this.sourceText.set(xx, px)), px
      }
      buildSources(xx) {
        const px = this.translate;
        return "exploration" === xx ? [px("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), px("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === xx ? [px("skyblockGame:logSource", {
          xp: this.number(wp["Maple Log"])
        })] : "combat" === xx ? [px("skyblockGame:creatureKillSource"), px("skyblockGame:noEnvironmentalXp")] : "farming" === xx ? [px("skyblockGame:cropSource", {
          xp: this.number(Ip["Wheat|FreshlyGrown"])
        }), px("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), px("skyblockGame:noYoungCropXp")] : Object.entries("mining" === xx ? lp : cp).map((xx => {
          let [gx, Zx] = xx;
          return px("skyblockGame:itemXpSource", {
            item: this.itemName(gx),
            xp: this.number(Zx)
          })
        }))
      }
      number(xx) {
        return this.numberFormat.format(xx)
      }
      benefit(xx, px) {
        const gx = bp(xx, px);
        return this.translate(gx.translationKey, {
          bonus: this.number(gx.percent)
        })
      }
      Ls(xx) {
        if (!this.DN) {
          if ("snapshot" === xx.kind) this.progress = xx.progress, this.pending.clear(), this.recent = null;
          else if ("award" === xx.kind && this.progress) {
            const {
              award: px
            } = xx;
            this.progress = {
              ...this.progress,
              [px.skill]: px.after
            };
            for (const [xx, Zx] of this.pending) Zx.skill === px.skill && this.pending.delete(xx);
            const gx = px.after.level > px.before.level;
            this.recordGain(px.skill, px.amount, gx ? ++this.nextLevelUpToken : null), gx && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: px.skill,
              beforeLevel: px.before.level,
              level: px.after.level
            })
          } else {
            if ("rejectBlock" === xx.kind) return void this.rejectBlock(xx.position);
            if ("open" === xx.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(xx, px, gx) {
        if (!this.progress || this.DN || gx) return;
        const Zx = function(xx, px) {
          const gx = xx.split("|")[0];
          return "Air" === px || px === `Barkless ${xx}` ? Object.hasOwn(wp, gx) ? {
            skill: "foraging",
            amount: wp[gx]
          } : "Air" !== px ? null : Object.hasOwn(lp, xx) ? {
            skill: "mining",
            amount: lp[xx]
          } : kp(xx) ? {
            skill: "farming",
            amount: 10
          } : ap(xx) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(Ip, xx) ? {
            skill: "farming",
            amount: Ip[xx]
          } : Object.hasOwn(Kx, xx) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(px, "Air");
        if (!Zx) return;
        const Px = xx.join(",");
        if (this.pending.has(Px)) return;
        const Ux = this.predictedProgress(Zx.skill).totalXp + Zx.amount;
        Number.isSafeInteger(Ux) && (this.pending.set(Px, {
          ...Zx,
          expires: this.now() + 2e3
        }), this.recordGain(Zx.skill, 0), this.emit())
      }
      rejectBlock(xx) {
        this.pending.delete(xx.join(",")) && this.emit()
      }
      Hs() {
        if (this.DN) return;
        let xx = !1;
        for (const [px, gx] of this.pending) gx.expires <= this.now() && (this.pending.delete(px), xx = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, xx = !0), xx && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(xx, px) {
        var gx, Zx;
        let Px = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Ux = (null === (gx = this.recent) || void 0 === gx ? void 0 : gx.skill) === xx && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          bx = (null === (Zx = this.recent) || void 0 === Zx ? void 0 : Zx.skill) === xx && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: xx,
          confirmed: Ux + px,
          expires: this.now() + 3e3,
          levelUpToken: null !== Px && void 0 !== Px ? Px : bx
        }
      }
      pendingXp(xx) {
        let px = 0;
        for (const gx of this.pending.values()) gx.skill === xx && (px += gx.amount);
        return px
      }
      predictedProgress(xx) {
        const px = this.progress[xx],
          gx = this.pendingXp(xx);
        return gx ? fp(px.totalXp + gx, xx) : px
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var xx, px, gx;
        const Zx = this.progress ? Ex.map((xx => {
            const px = this.predictedProgress(xx);
            return {
              ...this.text(xx),
              icon: vp[xx],
              benefit: this.benefit(xx, px.level),
              sources: this.sources(xx),
              id: xx,
              selected: xx === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(px.level)
              }),
              xp: null === px.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(px.xpIntoLevel),
                target: this.number(px.xpForNextLevel)
              }),
              percent: null === px.xpForNextLevel ? 100 : Math.min(100, px.xpIntoLevel / px.xpForNextLevel * 100)
            }
          })) : [],
          Px = Zx.find((xx => {
            var px;
            return xx.id === (null === (px = this.recent) || void 0 === px ? void 0 : px.skill)
          })),
          Ux = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: Zx,
          detail: null !== (xx = Zx.find((xx => xx.selected))) && void 0 !== xx ? xx : null,
          overallLevel: this.progress ? Ex.reduce(((xx, px) => xx + this.predictedProgress(px).level), 0) : null,
          hud: Px && Ux > 0 ? {
            skill: Px,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(Ux)
            }),
            levelUpToken: null !== (px = null === (gx = this.recent) || void 0 === gx ? void 0 : gx.levelUpToken) && void 0 !== px ? px : null,
            colour: Yp(Px.id)
          } : null
        }
      }
    }
    const Sp = Math.max(1600, 600, 950) + 400,
      ip = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      rp = "skyblockQuestsView",
      mp = "skyblockQuestNotificationView";
    class Ep extends zx {
      constructor(xx, px, gx) {
        let Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Ux = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          bx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          Fx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(xx, Px, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = px, this.translate = gx, this.now = Ux, this.locale = bx, this.publishNotification = Fx, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var xx, px;
          this.selected = null !== (xx = null === (px = this.authoritative) || void 0 === px ? void 0 : px.trackedQuestId) && void 0 !== xx ? xx : null, this.show()
        }, this.select = xx => {
          this.selected = xx, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const xx = this.snapshot.detail;
          !this.DN && null !== xx && void 0 !== xx && xx.canTrack && (this.trackReplyDeadline = this.now() + Zx.b, this.requestTracking(xx.id), this.emit())
        }, this.viewDialogue = () => {
          const xx = this.snapshot.detail;
          var px;
          xx && (null === (px = this.onViewDialogue) || void 0 === px || px.call(this, xx.id))
        }, this.notifications = new hp(Ux, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var xx, px;
        return null !== (xx = null === (px = this.authoritative) || void 0 === px ? void 0 : px.trackedQuestId) && void 0 !== xx ? xx : null
      }
      notify(xx) {
        !this.DN && this.notifications.enqueue(xx) && this.emitNotification()
      }
      setNotificationsHeld(xx) {
        (this.notifications.setHeld(xx) || xx) && this.emitNotification()
      }
      Hs() {
        var xx, px;
        if (this.DN) return;
        this.notifications.Hs() && this.emitNotification();
        let gx = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, gx = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, gx = !0);
        const Zx = jp(this.authoritative);
        null !== Zx && void 0 !== Zx && null !== (xx = Zx.questClock) && void 0 !== xx && xx.running && this.clockText(Zx) !== (null === (px = this.snapshot.tracked) || void 0 === px ? void 0 : px.clock) && (gx = !0), gx && this.emit()
      }
      setTranslator(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = xx, this.locale = px, this.emitNotification(), this.emit()
      }
      Ls(xx) {
        if (!this.DN)
          if ("completion" === xx.kind) this.notify(xx.questCompletion);
          else if ("landmark" === xx.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: xx.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === xx.kind) {
          var px, gx, Zx;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: xx.npcNoteTitleKey,
            textKey: xx.npcNoteTextKey,
            params: null !== (px = xx.npcNoteParams) && void 0 !== px ? px : {},
            nameKeys: null !== (gx = xx.npcNoteNameKeys) && void 0 !== gx ? gx : {},
            iconItem: null !== (Zx = xx.npcNoteIconItem) && void 0 !== Zx ? Zx : null
          })
        } else if ("open" === xx.kind) this.show();
        else if ("guidance" === xx.kind) this.waypoint = xx.waypoint, this.compassTarget = xx.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === xx.kind) {
          this.authoritative = xx.snapshot, this.notifications.Hs() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const px = this.trackedStepPulse;
          this.updateTrackedStepPulse(xx.snapshot), this.emit(), this.trackedStepPulse > px && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.DN || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var xx;
        return null !== (xx = this.translateWithIcons) && void 0 !== xx ? xx : this.translate
      }
      clockText(xx) {
        const px = xx.questClock;
        if (!px) return null;
        const gx = px.elapsedMs + (px.running ? this.now() - this.receivedAt : 0);
        return void 0 === px.countdownFromMs ? Xx(gx, !1) : Xx(1e3 * Math.ceil(Math.max(0, px.countdownFromMs - gx) / 1e3), !1)
      }
      updateTrackedStepPulse(xx) {
        var px, gx, Zx;
        const Px = jp(xx);
        if (!Px) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const Ux = xx => Px.subquests.filter((px => xx(px.status))).map((xx => xx.id)),
          bx = Ux((xx => "completed" === xx || "skipped" === xx)),
          Fx = Ux((xx => "locked" !== xx)),
          fx = (null === (px = this.trackedSteps) || void 0 === px ? void 0 : px.questId) === Px.id && Px.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (fx) {
          const xx = bx.filter((xx => !fx.finished.has(xx))),
            px = Ux((xx => "active" === xx || "ready" === xx)).filter((xx => !fx.unlocked.has(xx)));
          xx.length > 0 && this.trackedStepPulse++, (xx.length > 0 || px.length > 0) && (this.trackedChange = {
            finished: new Set(xx),
            unlocked: new Set(px),
            expiresAt: this.now() + Sp
          })
        } else {
          var zx;
          this.trackedStepPulse = (null === (zx = this.trackedSteps) || void 0 === zx ? void 0 : zx.questId) === Px.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: Px.id,
          progress: Px.progress,
          finished: new Set([...null !== (gx = null === fx || void 0 === fx ? void 0 : fx.finished) && void 0 !== gx ? gx : [], ...bx]),
          unlocked: new Set([...null !== (Zx = null === fx || void 0 === fx ? void 0 : fx.unlocked) && void 0 !== Zx ? Zx : [], ...Fx])
        }
      }
      entry(xx, px) {
        var gx, Zx;
        const Px = xx.id === (null === (gx = this.authoritative) || void 0 === gx ? void 0 : gx.trackedQuestId),
          Ux = null !== this.trackReplyDeadline,
          bx = this.questTextTranslator(),
          Fx = xx.subquests.map((px => {
            var gx, Zx, Ux, Fx, fx, zx;
            const kx = null !== (gx = px.handInNpcName) && void 0 !== gx ? gx : xx.giverName,
              sx = this.translate("skyblockGame:progress", {
                current: px.progress.toLocaleString(this.locale),
                target: px.target.toLocaleString(this.locale)
              }),
              ax = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: kx ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [px.status],
              wx = "active" === px.status || "ready" === px.status;
            return {
              id: px.id,
              name: qp(bx, px.nameKey, px.nameParams),
              description: qp(bx, px.descriptionKey, px.descriptionParams),
              progress: sx,
              status: px.status,
              statusLabel: ax ? this.translate(ax, {
                npc: kx
              }) : sx,
              iconItem: wx && null !== (Zx = px.questIconItem) && void 0 !== Zx ? Zx : null,
              barPercent: "active" === px.status && px.showsProgressBar ? Math.min(100, 100 * px.progress / px.target) : null,
              justFinished: Px && null !== (Ux = null === (Fx = this.trackedChange) || void 0 === Fx ? void 0 : Fx.finished.has(px.id)) && void 0 !== Ux && Ux,
              justUnlocked: Px && null !== (fx = null === (zx = this.trackedChange) || void 0 === zx ? void 0 : zx.unlocked.has(px.id)) && void 0 !== fx && fx
            }
          }));
        return {
          id: xx.id,
          name: qp(bx, xx.nameKey, xx.nameParams),
          description: qp(bx, xx.descriptionKey, xx.descriptionParams),
          progress: px ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: xx.progress.toLocaleString(this.locale),
            target: xx.target.toLocaleString(this.locale)
          }),
          completed: px,
          tracked: Px,
          selected: xx.id === this.selected,
          canTrack: !px && !Px && !Ux,
          trackLabel: this.translate(Px ? "skyblockGame:trackingQuest" : Ux ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== xx.id,
          subquests: Fx,
          focusStep: null !== (Zx = Fx.find((xx => null !== xx.barPercent))) && void 0 !== Zx ? Zx : null,
          clock: this.clockText(xx)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx;
        const kx = [...null !== (xx = null === (px = this.authoritative) || void 0 === px ? void 0 : px.active) && void 0 !== xx ? xx : [], ...null !== (gx = null === (Zx = this.authoritative) || void 0 === Zx ? void 0 : Zx.completed) && void 0 !== gx ? gx : []];
        var sx, ax, wx, Nx;
        kx.some((xx => xx.id === this.selected)) || (this.selected = null !== (sx = null !== (ax = null === (wx = this.authoritative) || void 0 === wx ? void 0 : wx.trackedQuestId) && void 0 !== ax ? ax : null === (Nx = kx[0]) || void 0 === Nx ? void 0 : Nx.id) && void 0 !== sx ? sx : null);
        const lx = null !== (Px = null === (Ux = this.authoritative) || void 0 === Ux ? void 0 : Ux.active.map((xx => this.entry(xx, !1)))) && void 0 !== Px ? Px : [];
        lx.sort(((xx, px) => Number(px.tracked) - Number(xx.tracked)));
        const Ix = null !== (bx = null === (Fx = this.authoritative) || void 0 === Fx ? void 0 : Fx.completed.map((xx => this.entry(xx, !0)))) && void 0 !== bx ? bx : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: lx,
          completed: Ix,
          completedExpanded: this.completedExpanded,
          detail: null !== (fx = [...lx, ...Ix].find((xx => xx.selected))) && void 0 !== fx ? fx : null,
          tracked: null !== (zx = lx.find((xx => xx.tracked))) && void 0 !== zx ? zx : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function jp(xx) {
      var px;
      return null !== (px = null === xx || void 0 === xx ? void 0 : xx.active.find((px => px.id === xx.trackedQuestId))) && void 0 !== px ? px : null
    }
    const Rp = "skyblockDungeonsView";
    class Ap extends zx {
      constructor(xx, px) {
        let gx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          Zx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(xx, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = px, this.locale = gx, this.requestEnter = Zx, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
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
            px = null === xx || void 0 === xx ? void 0 : xx.difficulties[this.pageIndex];
          void 0 !== px && null !== px.unlockedBoss && (this.close(), this.requestEnter(xx.id, px.difficulty))
        }
      }
      setTranslator(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = xx, this.locale = px, this.emit()
      }
      Ls(xx) {
        var px, gx;
        if (!this.DN) return "open" === xx.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== xx.kind ? "snapshot" === xx.kind && (this.authoritative = xx.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (px = null === (gx = this.pickerEntry()) || void 0 === gx ? void 0 : gx.difficulties.length) && void 0 !== px ? px : 1) - 1)), null === xx.snapshot && this.open ? this.close() : this.emit()) : this.choose(xx.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(xx) {
        var px;
        const gx = null === (px = this.authoritative) || void 0 === px ? void 0 : px.dungeons.find((px => px.id === xx));
        void 0 !== gx ? this.open && this.pickerDungeonId === xx || (this.pickerDungeonId = xx, this.pageIndex = Math.max(0, gx.difficulties.findLastIndex((xx => null !== xx.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${xx}`)
      }
      turnTo(xx) {
        var px, gx;
        const Zx = null !== (px = null === (gx = this.pickerEntry()) || void 0 === gx ? void 0 : gx.difficulties.length) && void 0 !== px ? px : 0;
        xx < 0 || xx >= Zx || xx === this.pageIndex || (this.pageIndex = xx, this.emit())
      }
      pickerEntry() {
        var xx, px;
        return null !== (xx = null === (px = this.authoritative) || void 0 === px ? void 0 : px.dungeons.find((xx => xx.id === this.pickerDungeonId))) && void 0 !== xx ? xx : null
      }
      difficulty(xx) {
        const px = xx.completions > 0,
          gx = null === xx.bestMs ? null : Xx(xx.bestMs);
        return {
          difficulty: xx.difficulty,
          label: this.translate(Bx[xx.difficulty]),
          colour: ex[xx.difficulty],
          beaten: px,
          bestTime: gx,
          completions: xx.completions,
          summary: px ? [null === gx ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: gx
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: xx.completions.toLocaleString(this.locale)
          })].filter((xx => null !== xx)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(xx) {
        const px = xx.difficulties.map((xx => this.difficulty(xx))),
          gx = px.filter((xx => xx.beaten)).length;
        return {
          id: xx.id,
          name: this.translate(xx.nameKey),
          selected: xx.id === this.selected,
          beatenSummary: `${gx} / ${px.length}`,
          difficulties: px
        }
      }
      picker() {
        const xx = this.pickerEntry();
        if (null === xx || 0 === xx.difficulties.length) return null;
        const px = xx.difficulties.map(((px, gx) => {
          var Zx, Px, Ux, bx;
          const Fx = px.unlockedBoss,
            fx = null === Fx ? this.lockedHint(xx, gx) : null;
          return {
            ...this.difficulty(px),
            unlocked: null !== Fx,
            bossName: null === Fx ? null : this.translate(Fx.bossNameKey),
            bossMobType: null !== (Zx = null === Fx || void 0 === Fx ? void 0 : Fx.bossMobType) && void 0 !== Zx ? Zx : null,
            bossMobVariation: null !== (Px = null === Fx || void 0 === Fx ? void 0 : Fx.bossMobVariation) && void 0 !== Px ? Px : null,
            lockedHint: null !== (Ux = null === fx || void 0 === fx ? void 0 : fx.text) && void 0 !== Ux ? Ux : null,
            lockedHintHighlight: null !== (bx = null === fx || void 0 === fx ? void 0 : fx.highlight) && void 0 !== bx ? bx : null,
            current: gx === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(xx.nameKey),
          pages: px,
          page: px[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < px.length - 1
        }
      }
      lockedHint(xx, px) {
        var gx, Zx, Px;
        if (0 === px && "number" === typeof xx.combatLevelLock) {
          const px = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: xx.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: px,
            colour: Yp("combat"),
            icon: vp.combat
          })
        }
        const Ux = null !== (gx = null === (Zx = this.authoritative) || void 0 === Zx ? void 0 : Zx.dungeons) && void 0 !== gx ? gx : [],
          bx = px > 0 ? xx : null !== (Px = Ux[Ux.indexOf(xx) - 1]) && void 0 !== Px ? Px : null,
          Fx = px > 0 ? xx.difficulties[px - 1] : null === bx || void 0 === bx ? void 0 : bx.difficulties[0];
        if (null === bx || void 0 === Fx) return null;
        const fx = this.translate(bx.nameKey);
        if (null === Fx.unlockedBoss) return bx === xx ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, Fx.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: fx
        }, Fx.difficulty);
        const zx = this.translate(Fx.unlockedBoss.bossNameKey);
        return bx === xx ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: zx
        }, Fx.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: zx,
            dungeon: fx
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(xx, px, gx) {
        return this.hintHighlighting(xx, px, "difficulty", {
          name: this.translate(Bx[gx]),
          colour: ex[gx],
          icon: null
        })
      }
      hintHighlighting(xx, px, gx, Zx) {
        let {
          name: Px,
          colour: Ux,
          icon: bx
        } = Zx;
        const Fx = this.translate(xx, {
          ...px,
          [gx]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(xx, {
            ...px,
            [gx]: Px
          }),
          highlight: 2 === Fx.length ? {
            before: Fx[0],
            name: Px,
            after: Fx[1],
            colour: Ux,
            icon: bx
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var xx, px, gx;
        const Zx = null !== (xx = null === (px = this.authoritative) || void 0 === px ? void 0 : px.dungeons) && void 0 !== xx ? xx : [];
        var Px, Ux;
        Zx.some((xx => xx.id === this.selected)) || (this.selected = null !== (Px = null === (Ux = Zx[0]) || void 0 === Ux ? void 0 : Ux.id) && void 0 !== Px ? Px : null);
        const bx = Zx.map((xx => this.entry(xx)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: bx,
          detail: null !== (gx = bx.find((xx => xx.selected))) && void 0 !== gx ? gx : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const xg = ["mining", "farming", "foraging", "fishing", "combat"],
      pg = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      gg = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function Zg() {
      for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
      return px.map(((xx, px) => ({
        amount: xx,
        coins: pg[px],
        xp: gg[px]
      })))
    }
    const Pg = Zg(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      Ug = Zg(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      bg = Zg(50, 100, 250, 500, 1e3, 2500, 5e3),
      Fg = Zg(25, 50, 100, 250, 500, 1e3),
      fg = Zg(10, 25, 50, 100, 250, 500, 1e3),
      zg = Zg(1, 5, 10, 25, 50);

    function kg(xx, px) {
      return {
        id: xx,
        category: "fishing",
        item: px,
        drops: [px],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fg
      }
    }
    const sg = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: Ug
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: bg
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: bg
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: Fg
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: Fg
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: Ug
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: Pg
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: Pg
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: Pg
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: bg
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: Ug
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: Ug
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: Ug
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: bg
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: bg
      }, kg("wheatfish", "Wheatfish"), kg("darter", "Darter"), kg("sunset_minnow", "Sunset Minnow"), kg("root_flounder", "Root Flounder"), kg("greenfin_loach", "Greenfin Loach"), kg("red_strongfish", "Red Strongfish"), kg("green_strongfish", "Green Strongfish"), kg("boomerang_fish", "Boomerang Fish"), kg("seahorse", "Seahorse"), kg("spined_stickleback", "Spined Stickleback"), kg("moon_strongfish", "Moon Strongfish"), kg("boulder_bass", "Boulder Bass"), kg("grass_snapper", "Grass Snapper"), kg("crystal_wheatfish", "Crystalized Wheatfish", zg), kg("moonstone_pupfish", "Moonstone Pupfish", zg), kg("reedglass_minnow", "Reedglass Minnow"), kg("mangrove_herring", "Mangrove Herring"), kg("mudline_perch", "Mudline Perch"), kg("coastal_mullet", "Coastal Mullet"), kg("reef_sardine", "Reef Sardine"), kg("root_perch", "Root Perch"), kg("driftwood_catfish", "Driftwood Catfish"), kg("aether_minnow", "Aether Minnow"), kg("needlefish", "Tri-Pointed Needlefish"), kg("threadfin_bream", "Threadfin Bream"), kg("mudbelly_tilapia", "Mudbelly Tilapia"), kg("rotslab_eel", "Rotslab Eel"), kg("polarflash_electron", "Polarflash Electron"), kg("mireback_carp", "Mireback Carp"), kg("blackwater_bream", "Blackwater Bream"), kg("stone_grouper", "Stone Grouper"), kg("shadeback_ray", "Shadeback Ray"), kg("glacial_silverfish", "Glacial Silverfish"), kg("hatchetfish", "Hatchetfish"), kg("moonlit_boomerang", "Moonlit Boomerang Fish"), kg("murkborne_ray", "Murkborne Ray"), kg("bamboo_catfish", "Bamboo Catfish"), kg("mossback_arapaima", "Mossback Arapaima"), kg("murk_stingray", "Murk Stingray"), kg("channel_sawfish", "Channel Sawfish"), kg("boned_sturgeon", "Boned Sturgeon"), kg("oarfish", "Oarfish"), kg("snakehead", "Snakehead", zg), kg("eldertide_leviathan", "Eldertide Leviathan", zg), kg("pithead", "Pithead"), kg("electric_eel", "Electric Eel"), kg("shadow_darter", "Shadow Darter"), kg("abyss_carp", "Abyss Carp"), kg("nomai_moray", "Nomai Moray"), kg("silver_dragonfish", "Silver Dragonfish"), kg("giant_moray", "Giant Moray"), kg("coelacanth", "Coelacanth", zg), kg("frost_herring", "Frost Herring"), kg("permafrost_halibut", "Permafrost Halibut"), kg("glacial_lanternfish", "Glacial Lanternfish"), kg("frozen_grenadier", "Frozen Grenadier"), kg("blackfin_icefish", "Blackfin Icefish"), kg("moonfish", "Moonfish"), kg("alpha_strongfish", "Alpha Moon Strongfish"), kg("deep_lanternfish", "Deepwater Lanternfish", zg), kg("pearlescent_moonfish", "Pearlescent Moonfish", zg), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: Ug
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: Fg
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: Fg
      }],
      ag = (new Map(sg.map((xx => [xx.id, xx]))), new Map),
      wg = new Map;
    for (const DF of sg) {
      for (const [xx, px] of Object.entries(null !== (Ng = DF.blocks) && void 0 !== Ng ? Ng : {})) {
        var Ng;
        ag.set(xx, {
          collection: DF,
          amount: px
        })
      }
      for (const xx of null !== (lg = DF.drops) && void 0 !== lg ? lg : []) {
        var lg;
        wg.set(xx, DF)
      }
    }

    function Ig(xx, px) {
      let gx = 0;
      for (; gx < xx.tiers.length && px >= xx.tiers[gx].amount;) gx++;
      return gx
    }
    const cg = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function vg(xx) {
      return cg[xx - 1]
    }
    const dg = "skyblockCollectionsView";
    class Yg extends zx {
      constructor(xx, px) {
        let gx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          Zx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : xx => xx;
        super(xx, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = px, this.locale = gx, this.itemName = Zx, this.counts = null, this.category = "mining", this.selected = sg[0].id, this.snapshot = {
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
      setTranslator(xx, px, gx) {
        this.translate = xx, this.locale = px, this.itemName = gx, this.emit()
      }
      Ls(xx) {
        if (!this.DN)
          if ("collOpen" !== xx.kind) {
            (xx.collFull || null === this.counts) && (this.counts = new Map);
            for (const [px, gx] of xx.collCounts) this.counts.set(px, gx);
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
        const px = this.inCategory(this.category).map((xx => this.collectionView(xx))),
          gx = sg.reduce(((xx, px) => xx + this.tierOf(px)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: xg.map((xx => this.categoryView(xx))),
          collections: px,
          detail: null !== (xx = px.find((xx => xx.selected))) && void 0 !== xx ? xx : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(gx)
          })
        }
      }
      categoryView(xx) {
        const px = this.inCategory(xx),
          gx = px.reduce(((xx, px) => xx + this.tierOf(px)), 0),
          Zx = px.reduce(((xx, px) => xx + px.tiers.length), 0);
        return {
          id: xx,
          label: this.translate(`skyblockGame:${xx}`),
          icon: vp[xx],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(gx),
            target: this.number(Zx)
          }),
          selected: xx === this.category
        }
      }
      collectionView(xx) {
        var px, gx;
        const Zx = null !== (px = this.counts.get(xx.id)) && void 0 !== px ? px : 0,
          Px = Ig(xx, Zx),
          Ux = null !== (gx = xx.tiers[Px]) && void 0 !== gx ? gx : null,
          bx = 0 === Px ? 0 : xx.tiers[Px - 1].amount;
        return {
          id: xx.id,
          name: this.itemName(xx.item),
          icon: xx.item,
          selected: xx.id === this.selected,
          locked: 0 === Zx,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(Zx)
          }),
          tier: 0 === Px ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(Px),
          percent: null === Ux ? 100 : Math.min(100, (Zx - bx) / (Ux.amount - bx) * 100),
          progress: null === Ux ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(Zx),
            target: this.number(Ux.amount)
          }),
          nextReward: null === Ux ? null : this.reward(xx, Ux.coins, Ux.xp)
        }
      }
      reward(xx, px, gx) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(px),
          xp: this.number(gx),
          skill: this.translate(`skyblockGame:${xx.category}`)
        })
      }
      tierLabel(xx) {
        return this.translate("skyblockGame:collectionTier", {
          tier: vg(xx)
        })
      }
      tierOf(xx) {
        var px;
        return Ig(xx, null !== (px = this.counts.get(xx.id)) && void 0 !== px ? px : 0)
      }
      inCategory(xx) {
        return sg.filter((px => px.category === xx))
      }
      number(xx) {
        return xx.toLocaleString(this.locale)
      }
    }
    const qg = "skyblockPortalTransitView",
      hg = "skyblockPortalArrival";
    class ng {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.Ak = xx, this.storage = px, this.now = gx, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      Ls(xx) {
        const px = {
          zoneNameKey: xx.transitZoneNameKey,
          variation: xx.transitZoneVariation,
          colour: xx.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(hg, px), this.show("departure", px.zoneNameKey, px.colour, xx.transitDurationMs, xx.transitDurationMs + 1500, (() => {
          this.storage.removeItem(hg)
        }))
      }
      resumeArrival(xx) {
        const px = this.storage.getItem(hg);
        this.storage.removeItem(hg), null === px || px.variation !== xx || this.now() - px.departedAt > 3e4 || this.show("arrival", px.zoneNameKey, px.colour, 3200, 2e4)
      }
      finishArrival(xx) {
        var px;
        "arrival" === (null === (px = this.view) || void 0 === px ? void 0 : px.phase) && this.view.token === xx && (this.clearTimer(), this.view = null, this.Ak(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(xx, px, gx, Zx, Px, Ux) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: xx,
          zoneNameKey: px,
          colour: gx,
          durationMs: Zx
        }, this.Ak(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.Ak(null), null === Ux || void 0 === Ux || Ux()
        }), Px)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const og = "skyblockDailyRewardView",
      Lg = "skyblockDailyRewardCoin";
    class Tg {
      constructor(xx, px, gx, Zx) {
        let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          bx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          Fx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          fx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.Ak = xx, this.isBusy = px, this.holdQuestPopups = gx, this.onHeldCoinsChanged = Zx, this.onCoinLanded = Px, this.onStarted = Ux, this.onFinished = bx, this.onItemLanded = Fx, this.now = fx, this.vk = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var xx, px;
        return null !== (xx = null === (px = this.playing) || void 0 === px ? void 0 : px.view) && void 0 !== xx ? xx : null
      }
      getHeldCoins() {
        var xx, px;
        let gx = 0;
        for (const Zx of this.vk) gx += Zx.coins;
        return gx - (null !== (xx = null === (px = this.playing) || void 0 === px ? void 0 : px.released) && void 0 !== xx ? xx : 0)
      }
      Ls(xx) {
        "dailyRewardClaimed" !== xx.kind ? (this.queue.push(xx), this.Hs()) : this.vk.push({
          coins: xx.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      Hs() {
        const xx = this.now();
        if (null === this.playing) return this.releaseUnshown(xx), void this.startNext(xx);
        const px = this.playing,
          gx = xx - px.startedAt,
          Zx = px.view.flyingCoins,
          Px = function(xx, px) {
            let gx = 0;
            for (; gx < px && Hg(gx, px) <= xx;) gx++;
            return gx
          }(gx, Zx);
        if (Px !== px.landed) {
          for (let xx = Px - px.landed > 2 ? Px - 1 : px.landed; xx < Px; xx++) this.onCoinLanded(xx, Zx);
          px.landed = Px, px.released = Math.round(px.view.coins * Px / Zx), this.onHeldCoinsChanged()
        }
        for (; px.itemsLanded < px.view.items.length && 2e3 + 160 * px.itemsLanded + 630 <= gx;) this.onItemLanded(px.itemsLanded), px.itemsLanded++;
        gx >= px.view.durationMs && (this.finish(), this.startNext(xx))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.vk = [], this.Ak(null)
      }
      startNext(xx) {
        if (0 === this.queue.length || this.isBusy()) return;
        const px = this.queue.shift();
        this.token++;
        const gx = {
          token: this.token,
          day: px.dailyRewardDay,
          coins: px.dailyRewardCoins,
          items: px.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: px.dailyRewardDay === Tx ? 24 : 14
        };
        this.playing = {
          view: gx,
          startedAt: xx,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.Ak(gx), this.onStarted(gx)
      }
      finish() {
        this.vk.shift(), this.playing = null, this.holdQuestPopups(!1), this.Ak(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(xx) {
        if (this.queue.length > 0 || 0 === this.vk.length) return;
        const px = this.vk.length;
        this.vk = this.vk.filter((px => xx - px.receivedAt < 6e4)), this.vk.length !== px && this.onHeldCoinsChanged()
      }
    }

    function Cg(xx, px) {
      return 450 + 715 * xx / (px - 1)
    }

    function Hg(xx, px) {
      return Cg(xx, px) + 650
    }
    const Bg = "skyblockMailboxView";
    class eg {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.Ak = xx, this.isBusy = px, this.onStarted = gx, this.now = Zx, this.waiting = [], this.playing = null, this.token = 0, this.itemName = xx => xx
      }
      getSnapshot() {
        var xx, px;
        return null !== (xx = null === (px = this.playing) || void 0 === px ? void 0 : px.view) && void 0 !== xx ? xx : null
      }
      setItemName(xx) {
        this.itemName = xx
      }
      Ls(xx) {
        this.waiting.push(...xx.mailLetters), this.Hs()
      }
      Hs() {
        const xx = this.now();
        null !== this.playing && xx - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.Ak(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(xx)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.Ak(null)
      }
      start(xx) {
        const px = this.waiting.slice(0, 3);
        this.token++;
        const gx = {
          token: this.token,
          letters: px.map((xx => this.toView(xx))),
          more: this.waiting.length - px.length,
          durationMs: 4500 + 700 * px.length
        };
        this.waiting = [], this.playing = {
          view: gx,
          startedAt: xx
        }, this.Ak(gx), this.onStarted(gx)
      }
      toView(xx) {
        return {
          coins: xx.mailCoins,
          items: xx.mailItems.map((xx => {
            var px;
            return {
              itemName: xx.mailItemName,
              amount: xx.mailItemAmount,
              label: null !== (px = xx.mailItemLabel) && void 0 !== px ? px : this.itemName(xx.mailItemName)
            }
          })),
          reasonKey: xx.mailReasonKey,
          reasonParams: xx.mailReasonParams
        }
      }
    }
    const Xg = "skyblockQuestGraphView",
      yg = "skyblockDevQuestJump";

    function Dg(xx) {
      if (0 === xx.length) return "";
      const px = [`M ${xx[0].x} ${xx[0].y}`];
      for (let Zx = 1; Zx < xx.length - 1; Zx++) {
        const gx = xx[Zx + 1];
        px.push(`Q ${xx[Zx].x} ${xx[Zx].y} ${(xx[Zx].x+gx.x)/2} ${(xx[Zx].y+gx.y)/2}`)
      }
      const gx = xx[xx.length - 1];
      return px.push(`L ${gx.x} ${gx.y}`), px.join(" ")
    }

    function Jg(xx, px) {
      return xx < px ? `${xx}|${px}` : `${px}|${xx}`
    }
    class Qg extends zx {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          bx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          Fx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(xx, gx, Zx), this.translate = px, this.requestJump = Px, this.requestArrive = Ux, this.storage = bx, this.now = Fx, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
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
      Ls(xx) {
        if (!this.DN)
          if ("graph" !== xx.kind) {
            if ("jumping" === xx.kind) {
              const px = {
                questId: xx.graphQuestId,
                variation: xx.graphVariation,
                completes: xx.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(yg, px)
            }
          } else {
            const px = ++this.graphCount;
            gx.e(143).then((() => gx(8506))).then((gx => {
              let {
                default: Zx
              } = gx;
              this.DN || px !== this.graphCount || (this.layout = function(xx, px, gx) {
                var Zx, Px;
                const Ux = new xx.graphlib.Graph;
                Ux.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), Ux.setDefaultEdgeLabel((() => ({})));
                const bx = new Set;
                for (const kx of px) bx.add(kx.graphQuestId), Ux.setNode(kx.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const Fx = gx.filter((xx => bx.has(xx.graphFromId) && bx.has(xx.graphToId) && xx.graphFromId !== xx.graphToId)),
                  fx = new Map;
                for (const kx of [...Fx].sort(((xx, px) => Number("awaits" === xx.graphEdgeKind) - Number("awaits" === px.graphEdgeKind)))) {
                  const xx = Jg(kx.graphFromId, kx.graphToId);
                  fx.has(xx) || (fx.set(xx, kx), Ux.setEdge(kx.graphFromId, kx.graphToId))
                }
                xx.layout(Ux);
                const zx = Ux.graph();
                return {
                  width: Math.ceil(null !== (Zx = zx.width) && void 0 !== Zx ? Zx : 0),
                  height: Math.ceil(null !== (Px = zx.height) && void 0 !== Px ? Px : 0),
                  nodes: px.map((xx => {
                    var px, gx;
                    const Zx = Ux.node(xx.graphQuestId);
                    return {
                      node: xx,
                      left: (null !== (px = Zx.x) && void 0 !== px ? px : 0) - 95,
                      top: (null !== (gx = Zx.y) && void 0 !== gx ? gx : 0) - 26
                    }
                  })),
                  edges: Fx.map((xx => {
                    var px;
                    const gx = fx.get(Jg(xx.graphFromId, xx.graphToId)),
                      Zx = null !== (px = Ux.edge(gx.graphFromId, gx.graphToId).points) && void 0 !== px ? px : [];
                    return {
                      edge: xx,
                      key: `${xx.graphFromId}|${xx.graphToId}|${xx.graphEdgeKind}`,
                      path: Dg(gx.graphFromId === xx.graphFromId ? Zx : [...Zx].reverse())
                    }
                  })),
                  plans: new Map(px.map((xx => [xx.graphQuestId, new Set([xx.graphQuestId, ...xx.graphPlanIds])])))
                }
              }(Zx, xx.graphNodes, xx.graphEdges), this.show())
            })).catch((xx => {
              console.error("The quest graph could not be laid out", xx)
            }))
          }
      }
      resumeJump(xx) {
        const px = this.storage.getItem(yg);
        this.storage.removeItem(yg), null === px || px.variation !== xx || this.now() - px.departedAt > 6e4 || this.requestArrive(px.questId, px.completes)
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
        var xx, px;
        return null !== (xx = null === this.hoveredId || null === (px = this.layout) || void 0 === px ? void 0 : px.plans.get(this.hoveredId)) && void 0 !== xx ? xx : new Set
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
        const px = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: xx.width,
          height: xx.height,
          nodes: xx.nodes.map((xx => {
            let {
              node: gx,
              left: Zx,
              top: Px
            } = xx;
            return {
              id: gx.graphQuestId,
              name: this.translate(gx.graphNameKey),
              detail: null === gx.graphGiverName ? gx.graphZoneId : `${gx.graphGiverName} \xb7 ${gx.graphZoneId}`,
              state: gx.graphState,
              left: Zx,
              top: Px,
              inPlan: px.has(gx.graphQuestId),
              hovered: gx.graphQuestId === this.hoveredId
            }
          })),
          edges: xx.edges.map((xx => {
            let {
              edge: gx,
              key: Zx,
              path: Px
            } = xx;
            return {
              key: Zx,
              kind: gx.graphEdgeKind,
              path: Px,
              inPlan: px.has(gx.graphFromId) && px.has(gx.graphToId)
            }
          })),
          planning: px.size > 0
        }
      }
    }
    var Kg = gx(40626);
    const Wg = 250,
      tg = 2150,
      Og = -2.8,
      Vg = 2.2,
      Mg = -27,
      Gg = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      Sg = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      ug = Math.round(50 + 1e3 * (Sg.delay + Sg.period / 2)),
      ig = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      rg = Array.from({
        length: 26
      }, ((xx, px) => {
        const gx = 2.39996 * px,
          Zx = .5 + .618034 * px % 1 * .23,
          Px = px % 3 !== 2;
        return {
          rune: Px ? ig[7 * px % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(gx)*Zx).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(gx)*Zx).toFixed(3)})`,
            "--spin": 40 * (px % 5 - 2) + "deg",
            "--size": (Px ? 1 + px % 4 * .2 : .3 + px % 2 * .15) + "rem",
            "--duration": `${(1.8+7*px%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*px%3).toFixed(2)}s`
          }
        }
      }));

    function mg(xx, px) {
      return Array.from({
        length: 30 + 3 * xx + (px ? 10 : 0)
      }, ((xx, px) => {
        const gx = px < 4,
          Zx = gx ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          Px = gx ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          Ux = gx ? 2.2 : .6 + Math.random(),
          bx = gx ? .3 : Math.random() < .5 ? .16 : .24,
          Fx = gx ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": Zx,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${Px.toFixed(2)}rem`,
          "--length": `${Ux.toFixed(2)}rem`,
          "--width": `${bx}rem`,
          "--duration": `${Math.round(Fx)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function Eg(xx) {
      let {
        zeta: px,
        period: gx
      } = xx;
      const Zx = 2 * Math.PI / gx;
      return {
        w: Zx,
        decay: px * Zx / Math.sqrt(1 - px * px)
      }
    }
    let jg = !1;

    function Rg() {
      if (jg) return;
      jg = !0;
      const xx = document.createElement("style");
      xx.textContent = function() {
        const xx = Eg(Gg),
          px = Eg(Sg),
          gx = px => Math.exp(-xx.decay * px) * Math.sin(xx.w * px),
          Zx = gx(Math.atan(xx.w / xx.decay) / xx.w),
          Px = .25,
          Ux = 2.15,
          bx = Math.round(215),
          Fx = [];
        for (let fx = 0; fx <= bx; fx++) {
          const xx = fx / bx * Ux;
          let zx = Math.sin(Math.min(xx, Px) / Px * Math.PI / 2) ** 2,
            kx = 0,
            sx = 1,
            ax = 1 - .2 * zx,
            wx = 1;
          if (xx >= Px) {
            const bx = xx - Px,
              Fx = Math.max(0, bx - .05);
            zx = Math.exp(-Fx / .05), kx = gx(Fx + Gg.lead * (1 - Math.exp(-Fx / Gg.rush))) / Zx;
            const fx = Fx - Sg.delay,
              Nx = fx <= 0 ? 0 : 1 - Math.exp(-px.decay * fx) * (Math.cos(px.w * fx) + px.decay / px.w * Math.sin(px.w * fx)),
              lx = Math.max(0, (xx - 1.77) / (Ux - 1.77));
            sx = (1 + (Sg.to - 1) * Nx) * (1 + .08 * lx), ax = 1.1 + 1.5 * Math.exp(-bx / .07) + .3 * Math.exp(-(((1e3 * bx - ug) / 100) ** 2)) + .8 * lx, wx = 1 - lx ** 1.5
          }
          const Nx = .15 * zx + Og * kx,
            lx = -.1 * zx + Vg * kx,
            Ix = 3 * zx + Mg * kx;
          Fx.push(`${(fx/bx*100).toFixed(3)}% { opacity: ${wx.toFixed(3)}; transform: translate(${Nx.toFixed(3)}rem, ${lx.toFixed(3)}rem) rotate(${Ix.toFixed(2)}deg) scale(${sx.toFixed(3)}); filter: brightness(${ax.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${Fx.join(" ")} }`
      }(), document.head.append(xx)
    }
    const Ag = "skyblockForgeView",
      xZ = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class pZ extends zx {
      constructor(xx, px, gx, Px, Ux) {
        super(xx, gx, Px), this.translate = px, this.requestForge = Ux, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (xx, px) => {
          var gx, Zx;
          null !== this.forging || (null !== (gx = this.owned[(0, Kg.q)(px, xx)]) && void 0 !== gx ? gx : 0) <= 0 || (this.selected[xx] = this.selected[xx] === px ? null : px, this.status = null, null === (Zx = this.onPartSelected) || void 0 === Zx || Zx.call(this), this.emit())
        }, this.forge = xx => {
          var px, gx;
          const Px = this.selectedParts();
          if (null === Px || this.awaitingReply || null !== this.forging || !this.open) return;
          const Ux = (0, Kg.m)(Px);
          if (null === Ux || Ux.coalCost > this.coal) return;
          const bx = this.preview(Ux),
            Fx = null !== (px = null === (gx = this.onForgeStarted) || void 0 === gx ? void 0 : gx.call(this, bx.tier, bx.named, xx)) && void 0 !== px ? px : () => {};
          if (this.dropArrival(), xx) {
            const xx = {
              id: ++this.forgeId,
              preview: bx,
              timers: [],
              stopSounds: Fx,
              landed: !1,
              reply: null
            };
            xx.timers.push(setTimeout((() => {
              xx.landed = !0, null !== xx.reply && (this.apply(xx.reply), xx.reply = null, this.emit())
            }), Wg), setTimeout((() => {
              this.finishForge(xx)
            }), tg)), this.forging = xx
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Zx.b), this.emit(), this.requestForge(Px)
        }, this.snapshot = this.buildSnapshot()
      }
      Ls(xx) {
        var px;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === xx.forgeMessageKind) return this.dropForge(), this.apply(xx), this.status = null, this.show(), void(null === (px = this.onOpened) || void 0 === px || px.call(this));
        const gx = this.forging;
        if (null !== gx && null !== xx.forgeRefusalKey) this.dropForge();
        else if (null !== gx && !gx.landed) return void(gx.reply = xx);
        this.apply(xx), this.emit()
      }
      apply(xx) {
        if (this.owned = xx.forgeOwnedParts, this.coal = xx.forgeCoalOwned, this.keepSelectionOwned("open" === xx.forgeMessageKind), null !== xx.forgeForgedSwordId) {
          var px;
          const gx = (0, Kg.m)(xx.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (px = null === gx || void 0 === gx ? void 0 : gx.displayName) && void 0 !== px ? px : ""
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
        var px;
        this.forging = null;
        const gx = this.selectedParts(),
          Zx = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: xx.id,
          sameSword: null !== gx && (null === (px = (0, Kg.m)(gx)) || void 0 === px ? void 0 : px.displayName) === xx.preview.name,
          timer: Zx
        }, this.emit()
      }
      dropForge() {
        const xx = this.forging;
        if (null !== xx) {
          this.forging = null;
          for (const px of xx.timers) clearTimeout(px);
          xx.stopSounds(), null !== xx.reply && this.apply(xx.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var xx, px, gx;
        const Zx = this.selectedParts(),
          Px = null === Zx ? null : (0, Kg.m)(Zx),
          Ux = null !== (xx = null === (px = this.forging) || void 0 === px ? void 0 : px.preview) && void 0 !== xx ? xx : null === Px ? null : this.preview(Px);
        return {
          enabled: this.received,
          open: this.open,
          slots: Kg.l.map((xx => ({
            kind: xx,
            label: this.translate(xZ[xx]),
            parts: this.partsFor(xx)
          }))),
          coalOwned: this.coal,
          preview: Ux,
          unformedSword: Kg.i[null !== (gx = this.selected.Blade) && void 0 !== gx ? gx : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((xx => xx > 0)),
          canForge: null !== Ux && !Ux.coalShort && !this.awaitingReply && null === this.forging,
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
        const px = [];
        for (const Zx of Kg.e) {
          var gx;
          const Px = (0, Kg.q)(Zx, xx),
            Ux = null !== (gx = this.owned[Px]) && void 0 !== gx ? gx : 0;
          Ux > 0 && px.push({
            material: Zx,
            itemName: Px,
            owned: Ux,
            selected: this.selected[xx] === Zx,
            placeholder: !1
          })
        }
        if (0 === px.length) {
          const gx = Kg.e[0];
          px.push({
            material: gx,
            itemName: (0, Kg.q)(gx, xx),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return px
      }
      stats(xx) {
        const px = [{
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
        return xx.reachBonus > 0 && px.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${xx.reachBonus.toFixed(1)}`,
          better: !0
        }), xx.damageReduction > 0 && px.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*xx.damageReduction)}%`,
          better: !0
        }), px
      }
      selectedParts() {
        const {
          Blade: xx,
          Guard: px,
          Handle: gx
        } = this.selected;
        return null === xx || null === px || null === gx ? null : {
          blade: xx,
          guard: px,
          handle: gx
        }
      }
      keepSelectionOwned(xx) {
        for (const gx of Kg.l) {
          var px;
          const Zx = this.selected[gx];
          if (null !== Zx && (null !== (px = this.owned[(0, Kg.q)(Zx, gx)]) && void 0 !== px ? px : 0) > 0) continue;
          if (!xx) {
            this.selected[gx] = null;
            continue
          }
          const Px = [...Kg.e].reverse().find((xx => {
            var px;
            return (null !== (px = this.owned[(0, Kg.q)(xx, gx)]) && void 0 !== px ? px : 0) > 0
          }));
          this.selected[gx] = null !== Px && void 0 !== Px ? Px : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const gZ = "skyblockSmugglerView",
      ZZ = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class PZ extends zx {
      constructor(xx, px, gx, Px, Ux) {
        super(xx, gx, Px), this.translate = px, this.requestBuy = Ux, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = xx => xx, this.onBought = null, this.buy = xx => {
          const px = this.deals[xx];
          void 0 !== px && !this.awaitingReply && this.open && !this.soldOut.has(xx) && this.canAfford(px) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Zx.b), this.emit(), this.requestBuy(this.day, xx))
        }, this.snapshot = this.buildSnapshot()
      }
      Ls(xx) {
        if (this.received = !0, this.day = xx.smugglerDay, this.deals = xx.smugglerDeals, this.rivets = xx.smugglerRivetsOwned, this.crests = xx.smugglerCrestsOwned, this.soldOut = new Set(xx.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + xx.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === xx.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = xx.smugglerBoughtSlot, null !== xx.smugglerBoughtSlot) {
          var px, gx;
          const Zx = this.deals[xx.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === Zx ? "" : this.dealName(Zx),
              amount: String(null !== (px = null === Zx || void 0 === Zx ? void 0 : Zx.smugglerDealAmount) && void 0 !== px ? px : 0)
            }
          }, this.boughtCount++, null === (gx = this.onBought) || void 0 === gx || gx.call(this)
        } else null !== xx.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: xx.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(xx, px, gx) {
        this.translate = xx, void 0 !== gx && (this.itemName = gx), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(xx) {
        if (null !== xx.smugglerDealUniqueName) return xx.smugglerDealUniqueName;
        const px = ZZ[xx.smugglerDealItem];
        return void 0 === px ? this.itemName(xx.smugglerDealItem) : this.translate(px)
      }
      canAfford(xx) {
        return xx.smugglerDealRivets <= this.rivets && xx.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((xx, px) => ({
            slot: px,
            itemName: xx.smugglerDealItem,
            displayName: this.dealName(xx),
            enchantmentTier: xx.smugglerDealEnchantmentTier,
            amount: xx.smugglerDealAmount,
            rivets: xx.smugglerDealRivets,
            crests: xx.smugglerDealCrests,
            soldOut: this.soldOut.has(px),
            justBought: this.boughtSlot === px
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
    const UZ = "skyblockPassageView",
      bZ = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function FZ(xx, px) {
      return xx(bZ[px])
    }

    function fZ(xx, px, gx, Zx) {
      const Px = Math.ceil((gx - Zx) / 864e5),
        Ux = FZ(xx, px);
      return Px > 1 ? xx("skyblockGame:passageNextDays", {
        phase: Ux,
        days: String(Px)
      }) : xx("skyblockGame:passageNextSoon", {
        phase: Ux
      })
    }
    class zZ extends zx {
      constructor(xx, px, gx, Zx) {
        let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(xx, gx, Zx), this.translate = px, this.now = Px, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = xx => xx, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      Ls(xx) {
        this.message = xx, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(xx, px, gx) {
        this.translate = xx, void 0 !== gx && (this.itemName = gx), this.emit()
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
          phaseName: FZ(this.translate, xx.passagePhase),
          visitors: xx.passageVisitors.map((xx => this.describe(xx))),
          resting: this.describe(xx.passageResting),
          nextPhase: xx.passageNextPhase,
          next: fZ(this.translate, xx.passageNextPhase, xx.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const kZ = "skyblockKeepersChairView";
    class sZ extends zx {
      constructor(xx, px, gx, Px, Ux) {
        let bx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(xx, gx, Px), this.translate = px, this.requestAim = Ux, this.now = bx, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = xx => xx, this.aim = xx => {
          !this.awaitingReply && this.open && this.atChair && xx !== this.favoured && (null === xx || this.islands.some((px => px.keepersChairIslandId === xx && px.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Zx.b), this.emit(), this.requestAim(xx))
        }, this.snapshot = this.buildSnapshot()
      }
      Ls(xx) {
        var px, gx;
        this.received = !0;
        const Zx = this.favoured,
          Px = this.atChair;
        var Ux;
        return this.islands = xx.keepersChairIslands, this.favoured = xx.keepersChairFavoured, this.passage = null !== (px = xx.keepersChairPassage) && void 0 !== px ? px : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (gx = xx.keepersChairAtChair) || void 0 === gx || gx, "place" === xx.keepersChairMessageKind ? (!Px && this.atChair && "refused" === (null === (Ux = this.status) || void 0 === Ux ? void 0 : Ux.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === xx.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== xx.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: xx.keepersChairRefusalKey,
          island: null
        } : this.favoured !== Zx && (this.status = null === this.favoured ? {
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
      setTranslator(xx, px, gx) {
        this.translate = xx, void 0 !== gx && (this.itemName = gx), this.emit()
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
      islandName(xx) {
        const px = this.islands.find((px => px.keepersChairIslandId === xx));
        return void 0 === px ? xx : this.translate(px.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const xx = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          px = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((xx => {
            const px = xx.keepersChairFeaturedFish;
            return {
              id: xx.keepersChairIslandId,
              name: this.translate(xx.keepersChairIslandNameKey),
              relit: xx.keepersChairIslandRelit,
              featuredFish: null === px ? null : {
                itemName: px,
                displayName: this.itemName(px)
              },
              favoured: xx.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === xx ? null : {
            tone: xx.tone,
            text: this.translate(xx.key, null === xx.island ? void 0 : {
              island: this.islandName(xx.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === px ? null : {
            phase: px.keepersChairPassagePhase,
            phaseName: FZ(this.translate, px.keepersChairPassagePhase),
            nextPhase: px.keepersChairPassageNextPhase,
            next: fZ(this.translate, px.keepersChairPassageNextPhase, px.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const aZ = "skyblockReachLogView",
      wZ = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      NZ = "Caught Fish",
      lZ = [1, 2, 4];

    function IZ(xx, px) {
      return xx.map((xx => ({
        ...xx,
        reachLogPageFish: xx.reachLogPageFish.map((xx => ({
          ...xx,
          reachLogFishFresh: px(xx)
        })))
      })))
    }
    class cZ extends zx {
      constructor(xx, px, gx, Px, Ux) {
        super(xx, gx, Px), this.translate = px, this.requestOpen = Ux, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = xx => xx, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Zx.b), this.emit(), this.requestOpen()))
        }, this.selectPage = xx => {
          this.pages.some((px => px.reachLogIslandId === xx)) && (this.selected = xx, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      Ls(xx) {
        if (this.received = !0, "status" === xx.reachLogMessageKind) return !0 === xx.reachLogNews && this.markNews(), this.serverFresh = xx.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const px = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== xx.reachLogMessageKind)
          if (this.pageViews = null, this.pages = IZ(xx.reachLogPages, (xx => xx.reachLogFishFresh || this.heldFresh.has(xx.reachLogFishItem))), this.letGoShown = xx.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, px) this.showPages();
          else {
            for (const xx of this.pages)
              for (const px of xx.reachLogPageFish) px.reachLogFishFresh && this.heldFresh.add(px.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(xx, px, gx) {
        this.translate = xx, this.pageViews = null, void 0 !== gx && (this.itemName = gx), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = IZ(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var xx, px, gx, Zx;
        const Px = this.pages.find((xx => xx.reachLogPageFish.some((xx => xx.reachLogFishFresh))));
        if (void 0 !== Px) return Px.reachLogIslandId;
        if (null !== this.selected && this.pages.some((xx => xx.reachLogIslandId === this.selected))) return this.selected;
        return null !== (xx = null !== (px = null === (gx = this.pages.filter((xx => xx.reachLogIslandAwake)).at(-1)) || void 0 === gx ? void 0 : gx.reachLogIslandId) && void 0 !== px ? px : null === (Zx = this.pages[0]) || void 0 === Zx ? void 0 : Zx.reachLogIslandId) && void 0 !== xx ? xx : null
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
        return this.pages.map((xx => {
          var px;
          return {
            id: xx.reachLogIslandId,
            name: this.translate(xx.reachLogIslandNameKey),
            awake: xx.reachLogIslandAwake,
            gold: xx.reachLogPageGold,
            caught: xx.reachLogPageFish.filter((xx => xx.reachLogFishCaught && !xx.reachLogFishVisitor)).length,
            total: xx.reachLogPageFish.filter((xx => !xx.reachLogFishVisitor)).length,
            fish: xx.reachLogPageFish.map((xx => {
              const px = xx.reachLogFishBestKg;
              return {
                itemName: xx.reachLogFishItem,
                name: xx.reachLogFishCaught ? this.itemName(xx.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: xx.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / xx.reachLogFishChance))
                }),
                best: xx.reachLogFishCaught ? null === px ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: px.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: xx.reachLogFishMarks,
                ribbons: lZ.map((px => 0 !== (xx.reachLogFishRibbons & px))),
                glimmer: 0 !== (8 & xx.reachLogFishRibbons),
                halo: 0 !== (32 & xx.reachLogFishRibbons),
                fresh: xx.reachLogFishFresh,
                visitor: xx.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (px = xx.reachLogPageReturner) && void 0 !== px ? px : null)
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
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const vZ = "skyblockLampLightView";
    class dZ {
      constructor(xx, px, gx) {
        this.Ak = xx, this.translate = px, this.requestCommand = gx, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.DN = !1, this.getSnapshot = () => this.snapshot, this.setRelease = xx => {
          xx ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = xx => {
          this.send("buy", xx)
        }, this.socket = xx => {
          this.send("socket", null !== xx && void 0 !== xx ? xx : Dx)
        }, this.wearTint = xx => {
          this.send("tint", null !== xx && void 0 !== xx ? xx : Dx)
        }, this.setSituation = xx => {
          this.situation = xx, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Ls(xx) {
        if (this.message = xx, null !== xx.lampLightShop && (this.shop = xx.lampLightShop), "open" === xx.lampLightKind && (this.refusalKey = null), "reply" === xx.lampLightKind) {
          var px, gx;
          const Ux = xx.lampLightReplyTag,
            bx = null !== Ux && Ux === (null === (px = this.pendingOff) || void 0 === px ? void 0 : px.tag);
          var Zx, Px;
          if (bx ? this.settleOff() : null !== Ux && Ux === (null === (gx = this.pending) || void 0 === gx ? void 0 : gx.tag) && this.settleReply(), this.refusalKey = xx.lampLightRefusalKey, null !== xx.lampLightBought && !bx) this.sparkle = {
            id: xx.lampLightBought,
            count: (null !== (Zx = null === (Px = this.sparkle) || void 0 === Px ? void 0 : Px.count) && void 0 !== Zx ? Zx : 0) + 1
          }
        }
        xx.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === xx.lampLightKind && (this.lastGained = xx.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(xx) {
        xx !== this.atChair && (this.atChair = xx, xx && (this.refusalKey = null), this.emit())
      }
      setTranslator(xx, px) {
        this.translate = xx, this.locale = null !== px && void 0 !== px ? px : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.DN = !0
      }
      send(xx, px) {
        var gx;
        null === this.pending && "ready" === (null === (gx = this.message) || void 0 === gx ? void 0 : gx.lampLightStatus) && this.atChair && (this.pending = this.request(xx, px, (() => {
          this.pending = null
        })), this.emit())
      }
      request(xx, px, gx) {
        const Px = ++this.lastTag,
          Ux = setTimeout((() => {
            gx(), this.emit()
          }), Zx.b);
        return this.requestCommand({
          lampLightVerb: xx,
          lampLightChoice: px,
          lampLightCommandTag: Px
        }), {
          tag: Px,
          timeout: Ux
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.DN || (this.snapshot = this.buildSnapshot(), this.Ak(this.snapshot))
      }
      formatLight(xx) {
        return Math.floor(xx).toLocaleString(this.locale)
      }
      formatPercent(xx) {
        const px = 100 * xx;
        return px >= 10 ? Math.round(px).toLocaleString(this.locale) : px.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(xx, px) {
        if ("bite" === xx) return this.translate("skyblockGame:lampLightBite", {
          seconds: (px.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === xx) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(px.lampLightRareChance)
        });
        if ("notice" === xx) return null === px.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(px.lampLightNoticeChance)
        });
        const gx = "meter" === xx ? px.lampLightMeterCatches : px.lampLightBloomCatches;
        return null === gx ? null : this.translate("meter" === xx ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(gx))
        })
      }
      oddsLines(xx, px) {
        const gx = (xx, px) => {
            var gx;
            return null !== (gx = {
              bite: px.lampLightBiteMs,
              rare: px.lampLightRareChance,
              meter: px.lampLightMeterCatches,
              bloom: px.lampLightBloomCatches,
              notice: px.lampLightNoticeChance
            } [xx]) && void 0 !== gx ? gx : 0
          },
          Zx = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          Px = [];
        for (const Ux of ["bite", "rare", "meter", "bloom", "notice"]) {
          const bx = this.formatOdds(Ux, xx),
            Fx = this.formatOdds(Ux, px);
          if (null === bx || null === Fx || "bite" !== Ux && "rare" !== Ux && bx === Fx) continue;
          const fx = gx(Ux, px) - gx(Ux, xx),
            zx = Zx[Ux] ? fx < 0 : fx > 0;
          Px.push({
            label: Ux,
            before: bx,
            after: Fx,
            tone: bx === Fx ? "same" : zx ? "better" : "worse"
          })
        }
        return Px
      }
      charmView(xx, px, gx) {
        const Zx = xx.lampLightCharmId.charAt(0).toUpperCase() + xx.lampLightCharmId.slice(1),
          Px = "bloom" === this.situation;
        return {
          id: xx.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${Zx}`),
          effect: this.translate(`skyblockGame:lampLightCharm${Zx}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(xx.lampLightCharmCost)
          }),
          owned: xx.lampLightCharmOwned,
          affordable: gx >= xx.lampLightCharmCost,
          socketed: px.lampLightSocketed === xx.lampLightCharmId,
          lines: this.oddsLines(Px ? px.lampLightBareBloom : px.lampLightBareOpen, Px ? xx.lampLightCharmBloom : xx.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var xx, px, gx, Zx;
        const Px = this.message,
          Ux = "ready" === (null === Px || void 0 === Px ? void 0 : Px.lampLightStatus) ? this.shop : null,
          bx = null !== (xx = null === Px || void 0 === Px ? void 0 : Px.lampLightBalance) && void 0 !== xx ? xx : 0,
          Fx = this.atChair,
          fx = "loading" === (null === Px || void 0 === Px ? void 0 : Px.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === Px || void 0 === Px ? void 0 : Px.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          zx = "ready" !== (null === Px || void 0 === Px ? void 0 : Px.lampLightStatus) || Fx ? null !== (px = this.refusalKey) && void 0 !== px ? px : fx : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== Px && "locked" !== Px.lampLightStatus,
          status: null !== (gx = null === Px || void 0 === Px ? void 0 : Px.lampLightStatus) && void 0 !== gx ? gx : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(bx)
          }),
          releasing: null !== (Zx = null === Px || void 0 === Px ? void 0 : Px.lampLightReleasing) && void 0 !== Zx && Zx,
          gained: null === Px || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === Px || void 0 === Px ? void 0 : Px.lampLightStatus) && Fx && null === this.pending,
          situation: this.situation,
          shop: null === Ux ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: Ux.lampLightOddsRod,
              island: this.translate(Ux.lampLightIslandNameKey)
            }),
            heldRod: null !== Ux.lampLightHeldRod,
            charms: Ux.lampLightCharms.map((xx => this.charmView(xx, Ux, bx))),
            tints: Ux.lampLightTints.map((xx => {
              const px = xx.lampLightTintId,
                [gx, Zx, Px] = xx.lampLightTintColour;
              return {
                id: px,
                name: this.translate(`skyblockGame:lampLightTint${px.charAt(0).toUpperCase()}${px.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(xx.lampLightTintCost)
                }),
                owned: xx.lampLightTintOwned,
                affordable: bx >= xx.lampLightTintCost,
                wearing: Ux.lampLightTint === px,
                colour: `rgb(${gx}, ${Zx}, ${Px})`
              }
            })),
            wearingIslandColours: null === Ux.lampLightTint
          },
          notice: null === zx ? null : this.translate(zx),
          sparkle: this.sparkle
        }
      }
    }
    const YZ = "skyblockMagmawardView";
    class qZ {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Ak = xx, this.now = px, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = Vx.map((() => 0)), this.wornAt = Vx.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      Ls(xx) {
        var px, gx;
        const Zx = Vx.map(((px, gx) => !0 === xx.magmawardPiecesWorn[gx]));
        if (!Zx.includes(!0)) return this.snapshot = null, void this.Ak(null);
        const Px = this.now(),
          Ux = this.snapshot;
        null === Ux && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const bx = xx.magmawardFuelCarried,
          Fx = !Zx.includes(!1);
        let fx = null !== (px = null === Ux || void 0 === Ux ? void 0 : Ux.pulse) && void 0 !== px ? px : null,
          zx = null !== (gx = null === Ux || void 0 === Ux ? void 0 : Ux.flare) && void 0 !== gx ? gx : null;
        xx.magmawardFuelBurned ? (fx = "burn", zx = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = Px, this.flareAt = Px) : null !== Ux && bx > Ux.fuel && (fx = "gain", this.pulseToken++, this.pulseAt = Px), Fx && null !== Ux && !Ux.fullSet && (zx = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = Px, this.setLitAt = Px);
        const kx = Vx.map(((xx, px) => (Zx[px] && null !== Ux && !Ux.pieces[px].worn && (this.wornTokens[px]++, this.wornAt[px] = Px), {
          itemName: xx,
          worn: Zx[px],
          wornToken: this.wornTokens[px],
          justWorn: Zx[px] && this.isPlaying(this.wornAt[px], Px)
        })));
        this.snapshot = {
          pieces: kx,
          wornCount: Zx.filter(Boolean).length,
          fullSet: Fx,
          fuel: bx,
          fuelState: bx <= 0 ? "empty" : bx <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, Px) ? fx : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, Px) ? zx : null,
          flareToken: this.flareToken,
          setLit: Fx && this.isPlaying(this.setLitAt, Px),
          setLitToken: this.setLitToken
        }, this.Ak(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Ak(null)
      }
      isPlaying(xx, px) {
        return px - xx < 1200
      }
    }
    const hZ = "skyblockGlowtideView";
    class nZ {
      constructor(xx) {
        this.Ak = xx, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = xx => {
          this.arrow = xx, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      Ls(xx) {
        this.bloom = xx.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.Ak(null))
      }
      afterRender(xx, px) {
        const gx = this.bloom;
        if (null === gx || null === xx) return;
        const Zx = gx.glowtideBloomX - xx[0],
          Px = gx.glowtideBloomZ - xx[2],
          Ux = Math.hypot(Zx, Px),
          bx = this.snapshot,
          Fx = null !== bx && void 0 !== bx && bx.inRange ? 1 : 0,
          fx = Ux <= 12.5 + Fx && xx[1] - gx.glowtideBloomY <= 10 + Fx;
        !fx || null !== bx && void 0 !== bx && bx.inRange || this.inRangeToken++;
        const zx = {
          colour: gx.glowtideBloomColour,
          inRange: fx,
          distance: Math.round(Ux),
          inRangeToken: this.inRangeToken
        };
        (null === bx || zx.colour !== bx.colour || zx.inRange !== bx.inRange || !fx && zx.distance !== bx.distance) && (this.snapshot = zx, this.Ak(zx));
        const kx = ax.d.computeShortestRotation(px, (0, ax.Mb)([Zx, 0, Px]));
        null === this.arrow || Math.abs(kx - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${kx}rad)`, this.arrowTurn = kx)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.Ak(null)
      }
    }
    const oZ = "skyblockGlowMeterView";
    class LZ {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Ak = xx, this.now = px, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      Ls(xx) {
        const px = this.now(),
          {
            glowMeterFill: gx,
            glowMeterCapacity: Zx
          } = xx,
          Px = gx >= Zx,
          Ux = this.snapshot;
        null !== Ux && (Px && !Ux.full && (this.fullToken++, this.fullAt = px), Ux.full && !Px ? (this.burstToken++, this.burstAt = px) : gx > Ux.fill && (this.gainToken++, this.gainAt = px)), this.snapshot = {
          fill: gx,
          capacity: Zx,
          ratio: Math.min(1, Math.max(0, gx / Zx)),
          full: Px,
          rares: xx.glowMeterRares,
          ready: Px && this.isPlaying(this.fullAt, px),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, px),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, px),
          gainToken: this.gainToken
        }, this.Ak(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Ak(null)
      }
      isPlaying(xx, px) {
        return px - xx < 2e3
      }
    }
    const TZ = "skyblockHushWaitView";
    class CZ {
      constructor(xx) {
        this.Ak = xx, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      Ls(xx) {
        let {
          hushWaitMs: px,
          hushWaitTotalMs: gx,
          hushWaitLines: Zx
        } = xx;
        if (this.clearTimers(), this.token++, 0 === Zx.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (px <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: Zx[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const Px = Math.max(null !== gx && void 0 !== gx ? gx : px, px),
          Ux = Px - px,
          bx = xx => Px * xx / Zx.length,
          Fx = xx => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: Px,
              elapsedMs: Ux,
              line: Zx[xx],
              lineIndex: xx
            })
          };
        let fx = 0;
        for (; fx + 1 < Zx.length && bx(fx + 1) <= Ux;) fx++;
        Fx(fx);
        for (let zx = fx + 1; zx < Zx.length; zx++) this.later(bx(zx) - Ux, (() => {
          Fx(zx)
        }));
        this.later(px, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(xx) {
        this.snapshot = xx, this.Ak(xx)
      }
      later(xx, px) {
        this.timers.push(setTimeout(px, xx))
      }
      clearTimers() {
        for (const xx of this.timers) clearTimeout(xx);
        this.timers = []
      }
    }
    const HZ = "skyblockTideChartsView",
      BZ = 36e5,
      eZ = 864e5;

    function XZ(xx, px, gx) {
      const [Zx, Px, Ux, bx] = xx.tideChartArea, Fx = Math.floor(px), fx = Math.floor(gx);
      return Fx >= Zx && Fx <= Ux && fx >= Px && fx <= bx
    }

    function yZ(xx, px, gx) {
      const [Zx, Px, Ux, bx] = xx.tideChartWater;
      return function(xx, px, gx, Zx, Px, Ux) {
        const bx = 4 - Mx(Math.floor(Px) - (xx - gx), gx);
        return 5 * Mx(Math.floor(Ux) - (px - Zx), Zx) + bx
      }(Zx, Px, Ux, bx, px, gx)
    }

    function DZ(xx, px, gx) {
      const Zx = xx.tideCharts;
      for (let Px = 0; Px < Zx.length; Px++)
        if (XZ(Zx[Px], px, gx)) return Zx[Px];
      return null
    }

    function JZ(xx, px, gx) {
      const Zx = Math.max(0, px - gx);
      return Zx > eZ ? xx("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(Zx / eZ))
      }) : Zx > BZ ? xx("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(Zx / BZ))
      }) : xx("skyblockGame:tideChartsTurnSoon")
    }
    class QZ extends zx {
      constructor(xx, px, gx, Zx) {
        let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(xx, gx, Zx), this.translate = px, this.now = Px, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.Cw = xx => {
          this.picked = xx, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Ls(xx) {
        const px = this.message;
        if (null !== px)
          for (const Zx of xx.tideCharts) {
            var gx;
            const xx = px.tideCharts.find((xx => xx.tideChartIsland === Zx.tideChartIsland)),
              Px = Zx.tideChartLit & ~(null !== (gx = null === xx || void 0 === xx ? void 0 : xx.tideChartLit) && void 0 !== gx ? gx : 0);
            void 0 !== xx && 0 !== Px && (this.pulse = {
              island: Zx.tideChartIsland,
              cells: Px,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = xx, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(xx, px) {
        var gx;
        const Zx = null === this.message || Number.isNaN(xx) ? null : DZ(this.message, xx, px),
          Px = null !== (gx = null === Zx || void 0 === Zx ? void 0 : Zx.tideChartIsland) && void 0 !== gx ? gx : null,
          Ux = null === Zx ? -1 : function(xx, px, gx) {
            const [Zx, Px, Ux, bx] = xx.tideChartWater;
            return function(xx, px, gx, Zx, Px, Ux, bx) {
              return ((Px - xx) / (gx + bx)) ** 2 + ((Ux - px) / (Zx + bx)) ** 2 <= 1
            }(Zx, Px, Ux, bx, px, gx, 2) ? yZ(xx, px, gx) : -1
          }(Zx, xx, px);
        return (Px !== this.hereIsland || Ux !== this.hereCell) && (this.hereIsland = Px, this.hereCell = Ux, null !== Px && (this.lastIsland = Px), !0)
      }
      afterRender(xx) {
        if (null === this.message) return;
        this.lastX = null === xx ? Number.NaN : xx[0], this.lastZ = null === xx ? Number.NaN : xx[2];
        const px = this.locate(this.lastX, this.lastZ),
          gx = this.expirePulses();
        (px || gx || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const xx = this.now();
        return !(!this.open || xx - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = xx, JZ(this.translate, this.message.tideChartTurnsInMs, xx - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(xx, px) {
        const gx = null === this.message ? null : DZ(this.message, xx, px);
        if (null === gx) return;
        const Zx = yZ(gx, xx, px);
        0 === (gx.tideChartPreBlank & 1 << Zx) && (this.cast = {
          island: gx.tideChartIsland,
          cell: Zx,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const xx = this.now();
        let px = !1;
        return 0 !== this.pulse.cells && xx - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, px = !0), null !== this.cast && xx - this.cast.atMs >= 1500 && (this.cast = null, px = !0), px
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
      findChart(xx, px) {
        var gx;
        return null !== (gx = xx.tideCharts.find((xx => xx.tideChartIsland === px))) && void 0 !== gx ? gx : null
      }
      describe(xx) {
        var px, gx, Zx;
        const Px = xx.tideChartIsland,
          Ux = [];
        for (let wx = 0; wx < 25; wx++) {
          const px = 1 << wx;
          0 !== (xx.tideChartLit & px) ? Ux.push("lit") : 0 !== (xx.tideChartClear & px) ? Ux.push("clear") : 0 !== (xx.tideChartPreBlank & px) ? Ux.push("shore") : Ux.push("water")
        }
        const bx = function(xx) {
            let px = 0;
            for (let gx = xx >>> 0; 0 !== gx; gx &= gx - 1) px++;
            return px
          }(xx.tideChartLit),
          Fx = xx.tideChartInkCount,
          fx = this.translate(xx.tideChartIslandNameKey),
          zx = this.translate("skyblockGame:tideChartsLit", {
            lit: String(bx),
            ink: String(Fx)
          }),
          kx = null === xx.tideChartPictureNameKey ? null : this.translate(xx.tideChartPictureNameKey),
          sx = this.hereIsland === Px && -1 !== this.hereCell ? this.hereCell : null,
          ax = [`${fx}: ${zx}.`];
        if (null !== kx && ax.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: kx
          })), null !== sx) {
          const xx = Math.floor(sx / 5) + 1,
            px = sx % 5 + 1;
          ax.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(xx),
            column: String(px)
          }))
        }
        return {
          island: Px,
          islandName: fx,
          cells: Ux,
          hereCell: sx,
          lit: bx,
          ink: Fx,
          litText: zx,
          pictureName: kx,
          gridLabel: ax.join(" "),
          pulseCells: this.pulse.island === Px ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (px = this.cast) || void 0 === px ? void 0 : px.island) === Px ? this.cast.cell : null,
          castToken: null !== (gx = null === (Zx = this.cast) || void 0 === Zx ? void 0 : Zx.token) && void 0 !== gx ? gx : 0
        }
      }
      buildSnapshot() {
        var xx, px, gx;
        const Zx = this.message;
        if (null === Zx || 0 === Zx.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const Px = this.findChart(Zx, this.hereIsland),
          Ux = null !== (xx = null !== (px = null !== (gx = this.findChart(Zx, this.open ? this.picked : null)) && void 0 !== gx ? gx : Px) && void 0 !== px ? px : this.findChart(Zx, this.lastIsland)) && void 0 !== xx ? xx : Zx.tideCharts[0],
          bx = null === Px ? null : this.describe(Px);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: bx,
          card: Ux === Px ? bx : this.describe(Ux),
          turnsText: JZ(this.translate, Zx.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(Zx.tideChartBookCount)
          }),
          tabs: Zx.tideCharts.map((xx => ({
            island: xx.tideChartIsland,
            name: this.translate(xx.tideChartIslandNameKey),
            selected: xx.tideChartIsland === Ux.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const KZ = "skyblockRegularsView",
      WZ = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      tZ = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function OZ(xx, px) {
      return "given" === xx ? px.given : "owed" === xx ? px.owed : px.goal
    }
    class VZ extends zx {
      constructor(xx, px, gx, Zx) {
        super(xx, gx, Zx), this.translate = px, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = xx => xx, this.openIsland = xx => {
          this.selected = xx, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = xx => {
          this.selected = xx, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Ls(xx) {
        this.message = xx, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const xx = this.openedFromReachLog;
        return this.openedFromReachLog = !1, xx
      }
      setTranslator(xx, px, gx) {
        this.translate = xx, void 0 !== gx && (this.itemName = gx), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(xx, px, gx) {
        return {
          text: this.translate(OZ(xx, px), gx),
          given: "given" === xx
        }
      }
      describeRegular(xx, px) {
        const gx = this.translate,
          Zx = null !== xx.regularKg,
          Px = xx.regularMeetings,
          Ux = Zx ? 0 === Px ? gx("skyblockGame:regularsNotMet") : 1 === Px ? gx("skyblockGame:regularsMeetingsOne") : gx("skyblockGame:regularsMeetings", {
            count: Px
          }) : "";
        return {
          id: xx.regularId,
          name: gx(xx.regularNameKey),
          line: gx(xx.regularLineKey),
          itemName: xx.regularFishItem,
          fishName: this.itemName(xx.regularFishItem),
          tagged: Zx,
          size: null === xx.regularKg ? gx("skyblockGame:regularsNotTagged") : gx("skyblockGame:regularsSize", {
            kg: xx.regularKg.toFixed(1)
          }),
          meetings: Ux,
          chance: gx("skyblockGame:regularsChance", {
            count: xx.regularOneInCasts
          }),
          resting: xx.regularRestingToday,
          gifts: [{
            text: gx("skyblockGame:regularsGiftFlare"),
            given: Px >= 3
          }, this.describeGift(xx.regularTintGift, WZ, {
            tint: gx(xx.regularTintNameKey)
          })],
          history: [...xx.regularHistory].reverse().map((xx => {
            const Zx = xx.regularMeetingKg.toFixed(1),
              Px = px - xx.regularMeetingDay;
            return Px <= 0 ? gx("skyblockGame:regularsToday", {
              kg: Zx
            }) : gx("skyblockGame:regularsDaysAgo", {
              days: Px,
              kg: Zx
            })
          }))
        }
      }
      describeIsland(xx, px) {
        return {
          id: xx.regularsIslandId,
          name: this.translate(xx.regularsIslandNameKey),
          charm: this.describeGift(xx.regularsCharmGift, tZ, {
            charm: this.translate(xx.regularsCharmNameKey)
          }),
          regulars: xx.regularsList.map((xx => this.describeRegular(xx, px)))
        }
      }
      buildSnapshot() {
        var xx, px, gx, Zx;
        const Px = this.message;
        if (null === Px) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const Ux = Px.regularsIslands.map((xx => this.describeIsland(xx, Px.regularsToday))),
          bx = null !== (xx = null !== (px = null === (gx = Ux.find((xx => xx.id === this.selected))) || void 0 === gx ? void 0 : gx.id) && void 0 !== px ? px : null === (Zx = Ux[0]) || void 0 === Zx ? void 0 : Zx.id) && void 0 !== xx ? xx : "";
        return {
          enabled: !0,
          open: this.open,
          selected: bx,
          islands: Ux
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const MZ = "skyblockHiddenWatersView";
    class GZ {
      constructor(xx) {
        this.Ak = xx, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      Ls(xx) {
        this.snapshot = function(xx) {
          const [px, gx] = xx.hiddenWatersMapSize, Zx = (xx, Zx) => ({
            left: 1 - xx / px,
            top: Zx / gx
          }), Px = new Map;
          for (const [bx, Fx] of xx.hiddenWatersGlimpses) {
            var Ux;
            const xx = null !== (Ux = Px.get(bx)) && void 0 !== Ux ? Ux : [];
            xx.push(Fx), Px.set(bx, xx)
          }
          return {
            found: xx.hiddenWatersFound,
            total: xx.hiddenWatersTotal,
            aspect: gx / px,
            pins: xx.hiddenWatersPins.map((xx => {
              let [px, gx] = xx;
              return Zx(px, gx)
            })),
            islands: xx.hiddenWatersIslands.map((xx => {
              let [Px, Ux, bx, Fx] = xx;
              const {
                left: fx,
                top: zx
              } = Zx(bx + 1, Ux);
              return {
                left: fx,
                top: zx,
                width: (bx + 1 - Px) / px,
                height: (Fx + 1 - Ux) / gx
              }
            })),
            glimpses: Px
          }
        }(xx), this.Ak(this.snapshot)
      }
    }
    const SZ = "skyblockDialogueView";
    class uZ extends zx {
      constructor(xx, px, gx, Zx, Px) {
        super(xx, gx, Zx), this.translate = px, this.requestDialogue = Px, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = xx => {
          this.selection = {
            kind: "quest",
            questId: xx
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = xx => {
          this.selection = {
            kind: "character",
            npcId: xx
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Ls(xx) {
        this.received = !0, this.scripts = xx.questDialogueScripts, this.speakers = new Map(xx.questDialogueSpeakers.map((xx => [xx.dialogueSpeakerId, xx]))), this.emit()
      }
      setTranslator(xx) {
        this.translate = xx, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var xx;
        const px = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...px,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const gx = this.selection;
        if ("quest" === gx.kind) {
          const xx = this.scripts.find((xx => xx.dialogueQuestId === gx.questId));
          return {
            ...px,
            characters: [],
            questFocus: gx.questId,
            conversations: xx ? [this.conversation(xx)] : []
          }
        }
        const Zx = [];
        for (let Ux = this.scripts.length - 1; Ux >= 0; Ux--) {
          const xx = this.scripts[Ux].dialogueLines;
          for (let px = xx.length - 1; px >= 0; px--) Zx.includes(xx[px].dialogueSpeakerId) || Zx.push(xx[px].dialogueSpeakerId)
        }
        const Px = null !== gx.npcId && Zx.includes(gx.npcId) ? gx.npcId : null !== (xx = Zx[0]) && void 0 !== xx ? xx : null;
        return {
          ...px,
          characters: Zx.map((xx => {
            var px, gx;
            return {
              id: xx,
              styling: null !== (px = null === (gx = this.speakers.get(xx)) || void 0 === gx ? void 0 : gx.dialogueSpeakerStyling) && void 0 !== px ? px : xx,
              selected: xx === Px
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((xx => xx.dialogueLines.some((xx => xx.dialogueSpeakerId === Px)))).map((xx => this.conversation(xx))).reverse()
        }
      }
      conversation(xx) {
        let px = null;
        return {
          questId: xx.dialogueQuestId,
          questName: this.translate(xx.dialogueQuestNameKey),
          completed: xx.dialogueQuestCompleted,
          lines: xx.dialogueLines.map(((xx, gx) => {
            var Zx;
            const Px = xx.dialogueSpeakerId === px || null === (Zx = this.speakers.get(xx.dialogueSpeakerId)) || void 0 === Zx ? void 0 : Zx.dialogueSpeakerStyling;
            return px = xx.dialogueSpeakerId, {
              key: gx,
              display: {
                line: {
                  translationKey: xx.dialogueLineKey,
                  params: this.params(xx.dialogueLineParams)
                },
                speakerName: Px,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(xx) {
        if (void 0 !== xx) return Object.fromEntries(Object.entries(xx).map((xx => {
          let [px, gx] = xx;
          return [px, "string" === typeof gx ? gx : this.translate(gx.translationKey)]
        })))
      }
    }
    var iZ = gx(734),
      rZ = gx(1498),
      mZ = gx(110);
    const EZ = "skyblockAutographsView";

    function jZ(xx) {
      const px = iZ.k[xx];
      return {
        label: px.chatTag.map((xx => xx.str)).join(""),
        icon: px.icon,
        colour: px.mainRGB
      }
    }
    class RZ extends zx {
      constructor(xx) {
        let px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = px, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      Ls(xx) {
        this.signatures = xx.autographSignatures, xx.autographOpen ? this.show() : this.emit()
      }
      setTranslator(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = px, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var xx;
        const px = null !== (xx = this.signatures) && void 0 !== xx ? xx : [],
          gx = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          Zx = [...px].sort(((xx, px) => Number(null !== px.autographRank) - Number(null !== xx.autographRank) || px.autographSignedAtMs - xx.autographSignedAtMs)).map((xx => ({
            key: `${xx.autographSignedAtMs}|${xx.autographSignerName}`,
            name: (0, rZ.b)(xx.autographSignerName, !mZ.featureFlags.canSeeRealPlayerNames),
            rank: null === xx.autographRank ? null : jZ(xx.autographRank),
            signedOn: gx.format(xx.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: Zx,
          total: Zx.length,
          rankTotal: Zx.filter((xx => null !== xx.rank)).length
        }
      }
    }
    const AZ = "skyblockHudView",
      xP = () => {},
      pP = {
        getItem: () => null,
        setItem: xP,
        removeItem: xP
      };
    class gP {
      constructor(xx) {
        let {
          translate: px,
          translateWithIcons: gx,
          setMenuOpen: Zx = xP,
          dismissMenu: Px = () => {
            Zx(!1)
          },
          publishSkills: Ux = xP,
          publishQuests: bx = xP,
          publishQuestNotification: Fx = xP,
          publishDungeons: fx = xP,
          publishCollections: zx = xP,
          publishMap: kx = xP,
          publishHud: ax = xP,
          publishPortalTransit: wx = xP,
          publishDailyReward: Nx = xP,
          publishMailbox: lx = xP,
          publishQuestGraph: Ix = xP,
          publishForge: cx = xP,
          publishSmuggler: vx = xP,
          publishKeepersChair: dx = xP,
          publishReachLog: Yx = xP,
          publishLampLight: qx = xP,
          publishMagmaward: nx = xP,
          publishGlowtide: ox = xP,
          publishGlowMeter: Lx = xP,
          publishHushWait: Tx = xP,
          publishPassage: Cx = xP,
          publishTideCharts: Hx = xP,
          publishRegulars: Bx = xP,
          publishHiddenWaters: ex = xP,
          publishDialogue: Xx = xP,
          publishAutographs: yx = xP,
          isLoadingScreenUp: Dx = () => !1,
          onDailyRewardCoinLanded: Jx = xP,
          onDailyRewardStarted: Qx = xP,
          onDailyRewardFinished: Kx = xP,
          onDailyRewardItemLanded: Wx = xP,
          onMailboxStarted: tx = xP,
          journeyStorage: Ox = pP,
          requestTracking: Vx = xP,
          requestTravel: Mx = xP,
          requestDungeonEnter: Gx = xP,
          requestQuestJump: Sx = xP,
          requestQuestArrive: ux = xP,
          requestForge: ix = xP,
          requestSmuggle: rx = xP,
          requestKeepersChairAim: mx = xP,
          requestReachLogOpen: Ex = xP,
          requestLampLight: jx = xP,
          requestDialogue: Rx = xP
        } = xx;
        this.navigation = void 0, this.map = void 0, this.compass = new hx, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = xx => xx, this.close = () => {
          for (const xx of this.panels) xx.close()
        }, this.setMenuOpen = Zx, this.publishHud = ax, this.portalTransit = new ng(wx, Ox), this.magmaward = new qZ(nx), this.glowtide = new nZ(ox), this.glowMeter = new LZ(Lx), this.hushWait = new CZ(Tx), this.dailyReward = new Tg(Nx, (() => Dx() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (xx => {
          this.quests.setNotificationsHeld(xx)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), Jx, Qx, Kx, Wx);
        const Ax = xx => {
          this.panels.some((xx => xx.isOpen())) || (xx ? Px() : this.setMenuOpen(!1))
        };
        this.skills = new Gp(Ux, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), px, void 0, void 0, Ax), this.quests = new Ep(bx, Vx, px, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, Ax, Fx), this.dungeons = new Ap(fx, px, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, Ax, Gx), this.collections = new Yg(zx, px, (() => {
          this.beforePanelOpen(this.collections)
        }), Ax), this.map = new sx(kx, Mx, px, (() => {
          this.beforePanelOpen(this.map)
        }), Ax), this.questGraph = new Qg(Ix, px, (() => {
          this.beforePanelOpen(this.questGraph)
        }), Ax, Sx, ux, Ox), this.forge = new pZ(cx, px, (() => {
          this.beforePanelOpen(this.forge)
        }), Ax, ix), this.smuggler = new PZ(vx, px, (() => {
          this.beforePanelOpen(this.smuggler)
        }), Ax, rx), this.lampLight = new dZ(qx, px, jx), this.keepersChair = new sZ(dx, px, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (xx => {
          this.lampLight.onChairClosed(), Ax(xx)
        }), mx), this.reachLog = new cZ(Yx, px, (() => {
          this.beforePanelOpen(this.reachLog)
        }), Ax, Ex), this.passage = new zZ(Cx, px, (() => {
          this.beforePanelOpen(this.passage)
        }), Ax), this.tideCharts = new QZ(Hx, px, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), Ax), this.regulars = new VZ(Bx, px, (() => {
          this.beforePanelOpen(this.regulars)
        }), (xx => {
          this.regulars.takeReturnToReachLog() && !xx && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), Ax(xx)
        })), this.hiddenWaters = new GZ(ex), this.dialogue = new uZ(Xx, px, (() => {
          this.beforePanelOpen(this.dialogue)
        }), Ax, Rx), this.autographs = new RZ(yx, (() => {
          this.beforePanelOpen(this.autographs)
        }), Ax), this.mailbox = new eg(lx, (() => Dx() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), tx), this.quests.translateWithIcons = null !== gx && void 0 !== gx ? gx : null, this.skills.onLevelUp = xx => {
          this.quests.notify(xx)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new Vp(this.map, this.quests, this.compass, px)
      }
      getHudSnapshot() {
        const xx = this.hudSnapshot,
          px = this.dailyReward.getHeldCoins();
        return null === xx || px <= 0 || !("hudPurseCoins" in xx) ? xx : {
          ...xx,
          hudPurseCoins: Math.max(0, xx.hudPurseCoins - px)
        }
      }
      receiveHud(xx) {
        this.hudSnapshot = xx, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(xx) {
        this.setMenuOpen(!0);
        const px = xx === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = xx;
        for (const gx of this.panels) gx === xx || px && gx === this.reachLog || gx.close();
        this.openingPanel = null
      }
      setTranslator(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : px => this.resolveItemName(px, xx);
        this.quests.translateWithIcons = null !== gx && void 0 !== gx ? gx : null, this.navigation.setTranslator(xx, px), this.lampLight.setTranslator(xx, px), this.mailbox.setItemName(Zx);
        for (const Px of this.panels) Px.setTranslator(xx, px, Zx)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const xx of this.panels) xx.dispose()
      }
    }
    var ZP = gx(1352),
      PP = gx.n(ZP),
      UP = gx(24),
      bP = gx(40193),
      FP = gx(5451),
      fP = gx(2556),
      zP = gx(2357),
      kP = gx(36989),
      sP = gx(1429),
      aP = gx(1764),
      wP = gx(1526);

    function NP(xx) {
      let {
        controller: px,
        minimap: gx,
        children: Zx
      } = xx;
      const Px = (0, aP.h)(AZ, px.getHudSnapshot()),
        [Ux, bx] = (0, ox.useState)(px.skills.getSnapshot().overallLevel);
      (0, aP.g)(Mp, (xx => {
        bx(xx.overallLevel)
      }));
      const Fx = (0, ox.useRef)(null);
      (0, aP.g)(Lg, (xx => {
        ! function(xx, px) {
          if (null === xx || "function" !== typeof xx.animate) return;
          const gx = px ? 1.35 : 1.15;
          xx.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${gx})`
          }, {
            transform: "scale(1)"
          }], {
            duration: px ? 320 : 160,
            easing: "ease-out"
          }), xx.classList.toggle("Receiving", !px), px && (xx.classList.remove("Shine"), xx.offsetWidth, xx.classList.add("Shine"))
        }(Fx.current, xx)
      }));
      const {
        t: fx
      } = (0, sP.D)(), {
        isTouchScreen: zx
      } = (0, UP.p)(["isTouchScreen"]), [kx, sx] = (0, ox.useState)(null);
      return (0, FP.n)(kx, ".SkyblockRightHud"), null !== Px || gx ? (0, wP.jsx)(bP.g, {
        placement: "topRight",
        children: (0, wP.jsxs)("div", {
          className: PP()("SkyblockRightHud", {
            TouchScreen: zx
          }),
          children: [gx, null !== Px && (0, wP.jsxs)("div", {
            ref: sx,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in Px ? (0, wP.jsx)("div", {
              className: "SkyblockHudHelp",
              children: Px.hudHelpText
            }) : (0, wP.jsxs)(wP.Fragment, {
              children: [(0, wP.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, wP.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, wP.jsx)("strong", {
                    style: {
                      color: ax.I.cyanUiText
                    },
                    children: fx(Px.hudZoneNameKey)
                  }), null !== Ux && (0, wP.jsx)("span", {
                    style: {
                      color: ax.I.goldUiText
                    },
                    children: fx("skyblockGame:level", {
                      level: (0, kP.e)(Ux)
                    })
                  })]
                }), (0, wP.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: Fx,
                  children: [(0, wP.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, wP.jsx)(fP.d, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, kP.e)(Px.hudPurseCoins)]
                })]
              }), Px.hudClockText.length > 0 && (0, wP.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, wP.jsx)(zP.e, {
                  text: Px.hudClockText
                })
              })]
            }), Zx, "hudZoneNameKey" in Px && (0, wP.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var lP = gx(42252);

    function IP(xx) {
      let {
        controller: px
      } = xx;
      const {
        t: gx
      } = (0, sP.D)();
      return (0, wP.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: px.display.mountPlayer,
        title: gx("skyblockGame:mapYouAreHere"),
        children: (0, wP.jsx)(lP.d, {
          icon: "player"
        })
      })
    }
    const cP = gx(42256),
      vP = Object.fromEntries(cP.keys().map((xx => [xx.replace(/^\.\/(.*)\.png$/, "$1"), cP(xx)])));

    function dP(xx, px) {
      var gx;
      return null !== (gx = vP[xx]) && void 0 !== gx ? gx : vP[px]
    }

    function YP(xx) {
      let {
        imageKey: px,
        fallbackImageKey: gx,
        geometryKey: Zx,
        alt: Px,
        className: Ux
      } = xx;
      const [bx, Fx] = (0, ox.useState)((() => function(xx, px) {
        return [{
          id: 0,
          imageKey: xx,
          geometryKey: px,
          phase: "shown"
        }]
      }(px, Zx))), fx = function(xx, px, gx) {
        const Zx = xx[xx.length - 1];
        if (Zx.imageKey === px && Zx.geometryKey === gx) return xx;
        const Px = {
          id: Zx.id + 1,
          imageKey: px,
          geometryKey: gx,
          phase: "entering"
        };
        return Zx.geometryKey === gx ? [{
          ...Zx,
          phase: "leaving"
        }, Px] : [Px]
      }(bx, px, Zx);
      return fx !== bx && Fx(fx), (0, wP.jsx)(wP.Fragment, {
        children: fx.map((xx => (0, wP.jsx)("img", {
          className: PP()("SkyblockMapTerrainImage", Ux, {
            Entering: "entering" === xx.phase,
            Leaving: "leaving" === xx.phase
          }),
          src: dP(xx.imageKey, gx),
          alt: "leaving" === xx.phase ? "" : Px,
          onAnimationEnd: () => {
            Fx((px => function(xx, px) {
              return xx.flatMap((xx => xx.id !== px ? [xx] : "leaving" === xx.phase ? [] : [{
                ...xx,
                phase: "shown"
              }]))
            }(px, xx.id)))
          }
        }, xx.id)))
      })
    }
    var qP = gx(6090),
      hP = gx(1770);

    function nP(xx) {
      if ("Tab" !== xx.key) return;
      const px = Array.from(xx.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        gx = px.indexOf(document.activeElement);
      var Zx;
      if (xx.shiftKey && gx <= 0) xx.preventDefault(), null === (Zx = px.at(-1)) || void 0 === Zx || Zx.focus();
      else if (!xx.shiftKey && (-1 === gx || gx === px.length - 1)) {
        var Px;
        xx.preventDefault(), null === (Px = px[0]) || void 0 === Px || Px.focus()
      }
    }

    function oP() {
      const xx = (0, ox.useRef)(null);
      return (0, ox.useCallback)((px => {
        var gx;
        px ? (xx.current = document.activeElement, px.focus()) : null === (gx = xx.current) || void 0 === gx || gx.focus()
      }), [])
    }

    function LP(xx) {
      let {
        percent: px,
        label: gx,
        levelUpToken: Zx,
        colour: Px
      } = xx;
      return (0, wP.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": gx,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": px,
        "aria-valuetext": gx,
        children: [(0, wP.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${px/100})`
          }
        }), null !== Zx && void 0 !== Zx && (0, wP.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": Px
          }
        }, Zx)]
      })
    }

    function TP(xx) {
      let {
        mount: px
      } = xx;
      return (0, wP.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: px,
        hidden: !0,
        children: (0, wP.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, wP.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, wP.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function CP(xx, px, gx, Zx) {
      (0, ox.useLayoutEffect)((() => {
        const Px = xx.current;
        if (!gx || null === px || void 0 === px || !px.local || !Px) return;
        const Ux = Array.from(Px.querySelectorAll(".SkyblockMapNode")),
          bx = [...px.points, ...px.portals],
          Fx = () => {
            const xx = Px.clientWidth,
              gx = Px.clientHeight,
              Fx = Ux.map(((Px, Ux) => {
                const Fx = bx[Ux];
                return {
                  id: Fx.id,
                  portal: Ux >= px.points.length,
                  x: Fx.position[0] * xx / 100,
                  y: Fx.position[1] * gx / 100,
                  width: Px.offsetWidth / Zx,
                  height: Px.offsetHeight / Zx
                }
              })),
              fx = new Map(bx.map(((xx, px) => [xx.id, Ux[px]])));
            for (const px of function(xx, px, gx) {
                const Zx = [],
                  Px = [...xx].sort(((xx, px) => Number(px.portal) - Number(xx.portal) || xx.id.localeCompare(px.id)));
                for (const Ux of Px) {
                  const xx = xx => Math.max(Ux.width / 2, Math.min(px - Ux.width / 2, xx)),
                    Px = xx => Math.max(Ux.height / 2, Math.min(gx - Ux.height / 2, xx)),
                    bx = [xx(Ux.x)],
                    Fx = [Px(Ux.y)];
                  for (const px of Zx) bx.push(xx(px.x - (px.width + Ux.width) / 2 - 4), xx(px.x + (px.width + Ux.width) / 2 + 4)), Fx.push(Px(px.y - (px.height + Ux.height) / 2 - 4), Px(px.y + (px.height + Ux.height) / 2 + 4));
                  let fx = {
                      ...Ux,
                      x: bx[0],
                      y: Fx[0]
                    },
                    zx = 1 / 0,
                    kx = 1 / 0;
                  for (const px of new Set(bx))
                    for (const xx of new Set(Fx)) {
                      let gx = 0;
                      for (const bx of Zx) gx += Math.max(0, (Ux.width + bx.width) / 2 + 4 - Math.abs(px - bx.x)) * Math.max(0, (Ux.height + bx.height) / 2 + 4 - Math.abs(xx - bx.y));
                      const Px = (px - Ux.x) ** 2 + (xx - Ux.y) ** 2;
                      (gx < zx || gx === zx && Px < kx) && (fx = {
                        ...Ux,
                        x: px,
                        y: xx
                      }, zx = gx, kx = Px)
                    }
                  Zx.push(fx)
                }
                return Zx
              }(Fx, xx, gx)) {
              const xx = fx.get(px.id);
              xx.style.left = `${px.x}px`, xx.style.top = `${px.y}px`
            }
          };
        Fx();
        const fx = new ResizeObserver(Fx);
        fx.observe(Px);
        for (const xx of Ux) fx.observe(xx);
        return () => {
          fx.disconnect()
        }
      }), [xx, px, gx, Zx])
    }
    var HP = gx(42342),
      BP = gx(42352);

    function eP(xx) {
      var px, gx, Zx, Px;
      let {
        controller: Ux,
        navigation: bx
      } = xx;
      const Fx = (0, aP.h)(kx, Ux.getSnapshot()),
        {
          t: fx
        } = (0, sP.D)(),
        zx = oP(),
        sx = Fx.presentation,
        ax = (0, ox.useRef)(null),
        wx = (0, ox.useRef)(null),
        Nx = Boolean(Fx.open && (null === sx || void 0 === sx ? void 0 : sx.local) && sx.background),
        lx = (0, HP.c)(ax, Nx, `${Fx.open}|${Fx.tab}|${null===sx||void 0===sx||null===(px=sx.background)||void 0===px?void 0:px.geometryKey}`, null !== (gx = null === sx || void 0 === sx || null === (Zx = sx.background) || void 0 === Zx ? void 0 : Zx.ratio) && void 0 !== gx ? gx : 2);
      if (CP(wx, sx, Fx.open, lx.view.zoom), !sx || !Fx.open) return null;
      const Ix = sx.local ? sx.background : null,
        cx = {
          "--map-ratio": String(null !== (Px = null === Ix || void 0 === Ix ? void 0 : Ix.ratio) && void 0 !== Px ? Px : 2),
          backgroundColor: null === Ix || void 0 === Ix ? void 0 : Ix.colour
        },
        vx = {
          "--map-zoom": String(lx.view.zoom),
          transform: `translate(${100*lx.view.x}%, ${100*lx.view.y}%) scale(${lx.view.zoom})`
        };
      return (0, wP.jsx)(qP.b, {
        show: Fx.open,
        close: Ux.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, wP.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: zx,
          onKeyDown: nP,
          children: [(0, wP.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, wP.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, wP.jsx)("h2", {
                id: "skyblockMapTitle",
                children: fx("skyblockGame:map")
              }), sx.minimap && (0, wP.jsx)("p", {
                children: sx.minimap.caption
              })]
            }), (0, wP.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((xx => (0, wP.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": xx === Fx.tab ? "true" : void 0,
                className: PP()({
                  Selected: xx === Fx.tab
                }),
                "aria-pressed": xx === Fx.tab,
                onClick: () => {
                  Ux.selectTab(xx)
                },
                children: fx("local" === xx ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, xx)))
            }), (0, wP.jsx)(hP.m, {
              padIgnore: !0,
              onClick: Ux.dismiss
            })]
          }), (0, wP.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, wP.jsxs)("div", {
              ref: ax,
              className: PP()("SkyblockMapCanvas", {
                Local: sx.local,
                Overview: !sx.local,
                Zoomed: lx.view.zoom > 1
              }),
              style: cx,
              children: [(0, wP.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: Nx ? vx : void 0,
                children: (0, wP.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: wx,
                  children: [Ix && (0, wP.jsx)(YP, {
                    className: "SkyblockMapTerrain",
                    imageKey: Ix.imageKey,
                    fallbackImageKey: Ix.fallbackImageKey,
                    geometryKey: Ix.geometryKey,
                    alt: Ix.label
                  }), sx.local && (0, wP.jsx)(TP, {
                    mount: bx.display.mountMapSearchArea
                  }), !sx.local && (0, wP.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: sx.connections.map((xx => (0, wP.jsx)("line", {
                      className: PP()({
                        Explored: xx.explored
                      }),
                      x1: xx.start[0],
                      y1: xx.start[1],
                      x2: xx.end[0],
                      y2: xx.end[1]
                    }, xx.id)))
                  }), sx.points.map((xx => {
                    const px = !sx.local && xx.thumbnail ? vP[xx.thumbnail] : void 0;
                    return (0, wP.jsxs)("div", {
                      className: PP()("SkyblockMapNode", {
                        Current: xx.current
                      }),
                      style: {
                        left: `${xx.position[0]}%`,
                        top: `${xx.position[1]}%`
                      },
                      children: [(0, wP.jsxs)(hP.g, {
                        className: PP()("SkyblockMapPin", {
                          Unknown: !xx.visited,
                          Current: xx.current
                        }),
                        disabled: Fx.pending,
                        onClick: () => {
                          Ux.travel(xx.travelKind, xx.travelId)
                        },
                        children: [px && (0, wP.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: px,
                          alt: ""
                        }), !px && (0, wP.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, wP.jsx)(lP.d, {
                            icon: xx.icon
                          })
                        }), (0, wP.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: xx.name
                        })]
                      }), xx.current && (0, wP.jsx)("span", {
                        className: PP()("SkyblockMapHereBadge", {
                          Above: xx.position[1] > 50
                        }),
                        children: fx("skyblockGame:mapYouAreHere")
                      })]
                    }, xx.id)
                  })), sx.portals.map((xx => (0, wP.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${xx.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${xx.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, wP.jsxs)(hP.g, {
                      className: "SkyblockMapPin",
                      disabled: Fx.pending,
                      onClick: () => {
                        Ux.travel(xx.travelKind, xx.travelId)
                      },
                      children: [(0, wP.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: xx.colour
                        },
                        "aria-hidden": "true",
                        children: (0, wP.jsx)(lP.d, {
                          icon: xx.icon
                        })
                      }), (0, wP.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: xx.name
                      })]
                    })
                  }, xx.id))), sx.local && (0, wP.jsx)(IP, {
                    controller: bx
                  })]
                })
              }), Nx && (0, wP.jsx)(BP.e, {
                zoom: lx,
                zoomInLabel: fx("skyblockGame:mapZoomIn"),
                zoomOutLabel: fx("skyblockGame:mapZoomOut")
              }), (0, wP.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: Fx.feedback
              })]
            })
          }), (0, wP.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [sx.progress && (0, wP.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, wP.jsx)("span", {
                children: sx.progress
              }), (0, wP.jsx)(LP, {
                percent: sx.percent,
                label: sx.progress
              })]
            }), sx.noLandmarks && (0, wP.jsx)("span", {
              children: fx("skyblockGame:mapNoLandmarks")
            }), sx.canTravel && (0, wP.jsx)("span", {
              className: "SkyblockMapHint",
              children: fx("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function XP(xx) {
      let {
        view: px,
        controller: gx,
        navigation: Zx
      } = xx;
      const {
        t: Px
      } = (0, sP.D)(), {
        isTouchScreen: Ux
      } = (0, UP.p)(["isTouchScreen"]);
      return (0, wP.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": Px("skyblockGame:mapLocal"),
        children: [Ux && (0, wP.jsx)(hP.g, {
          className: "SkyblockMinimapOpen",
          onClick: gx.showLocal,
          children: Px("skyblockGame:map")
        }), (0, wP.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: px.colour
          },
          children: [(0, wP.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: Zx.display.mountTerrain,
            style: {
              width: px.width,
              height: px.height
            },
            children: [(0, wP.jsx)(YP, {
              imageKey: px.imageKey,
              fallbackImageKey: px.fallbackImageKey,
              geometryKey: px.geometryKey,
              alt: px.label
            }), (0, wP.jsx)(TP, {
              mount: Zx.display.mountMinimapSearchArea
            }), px.markers.map((xx => (0, wP.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${xx.position[0]}%`,
                top: `${xx.position[1]}%`,
                color: xx.colour
              },
              title: xx.name,
              children: (0, wP.jsx)(lP.d, {
                icon: xx.icon
              })
            }, xx.id)))]
          }), (0, wP.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: Px("skyblockGame:mapYouAreHere"),
            children: (0, wP.jsx)(lP.d, {
              icon: "player"
            })
          })]
        }), (0, wP.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: px.caption
        })]
      })
    }

    function yP(xx) {
      let {
        controller: px
      } = xx;
      return (0, wP.jsxs)("div", {
        className: "SkyblockCompass",
        ref: px.display.mountCompass,
        children: [(0, wP.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, wP.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, wP.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function DP(xx) {
      let {
        controller: px,
        surface: gx
      } = xx;
      const {
        t: Zx
      } = (0, sP.D)(), Px = (0, aP.h)(Mp, px.getSnapshot()), Ux = oP();
      return Px.enabled ? (0, wP.jsxs)(wP.Fragment, {
        children: ["hud" === gx && (0, wP.jsx)(bP.g, {
          placement: "statBars",
          children: Px.hud && (0, wP.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": Px.hud.colour
            },
            children: [(0, wP.jsx)(LP, {
              percent: Px.hud.skill.percent,
              label: Px.hud.skill.xp,
              levelUpToken: Px.hud.levelUpToken,
              colour: Px.hud.colour
            }), (0, wP.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, wP.jsxs)("span", {
                children: [Px.hud.skill.label, " \xb7 ", Px.hud.skill.level]
              }), (0, wP.jsx)("span", {
                children: Px.hud.gain
              })]
            })]
          })
        }), "hud" === gx && (0, wP.jsx)(bP.g, {
          children: Px.hud && (0, wP.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, wP.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, wP.jsx)("strong", {
                children: Px.hud.skill.label
              }), (0, wP.jsx)("span", {
                children: Px.hud.gain
              })]
            }), (0, wP.jsx)(LP, {
              percent: Px.hud.skill.percent,
              label: Px.hud.skill.xp,
              levelUpToken: Px.hud.levelUpToken,
              colour: Px.hud.colour
            }), (0, wP.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, wP.jsx)("span", {
                children: Px.hud.skill.level
              }), (0, wP.jsx)("span", {
                children: Px.hud.skill.xp
              })]
            })]
          })
        }), "menu" === gx && (0, wP.jsx)(qP.b, {
          show: Px.open,
          close: px.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, wP.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: Ux,
            onKeyDown: nP,
            children: [(0, wP.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, wP.jsxs)("div", {
                children: [(0, wP.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: Zx("skyblockGame:skills")
                }), (0, wP.jsx)("p", {
                  children: Zx("skyblockGame:skillsIntro")
                })]
              }), (0, wP.jsx)(hP.m, {
                padIgnore: !0,
                onClick: px.dismiss
              })]
            }), (0, wP.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, wP.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: Px.skills.map((xx => (0, wP.jsxs)(hP.g, {
                  className: PP()("SkyblockSkillCard", {
                    Selected: xx.selected
                  }),
                  ariaPressed: xx.selected,
                  onClick: () => {
                    px.select(xx.id)
                  },
                  children: [(0, wP.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, wP.jsx)(fP.d, {
                      itemName: xx.icon,
                      amount: 0
                    })
                  }), (0, wP.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, wP.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, wP.jsx)("strong", {
                        children: xx.label
                      }), (0, wP.jsx)("span", {
                        children: xx.level
                      })]
                    }), (0, wP.jsx)(LP, {
                      percent: xx.percent,
                      label: `${xx.label}: ${xx.xp}`
                    }), (0, wP.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: xx.xp
                    })]
                  })]
                }, xx.id)))
              }), Px.detail && (0, wP.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, wP.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, wP.jsx)(fP.d, {
                    itemName: Px.detail.icon,
                    amount: 0
                  })
                }), (0, wP.jsx)("h3", {
                  children: Px.detail.label
                }), (0, wP.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: Px.detail.level
                }), (0, wP.jsx)("p", {
                  children: Px.detail.description
                }), (0, wP.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, wP.jsx)("strong", {
                    children: Zx("skyblockGame:currentBenefit")
                  }), (0, wP.jsx)("span", {
                    children: Px.detail.benefit
                  })]
                }), (0, wP.jsx)(LP, {
                  percent: Px.detail.percent,
                  label: Px.detail.xp
                }), (0, wP.jsx)("p", {
                  children: Px.detail.xp
                }), (0, wP.jsx)("h4", {
                  children: Zx("skyblockGame:earnXp")
                }), (0, wP.jsx)("ul", {
                  children: Px.detail.sources.map((xx => (0, wP.jsx)("li", {
                    children: xx
                  }, xx)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var JP = gx(1662),
      QP = gx(6872),
      KP = gx(475);

    function WP(xx) {
      let {
        item: px
      } = xx;
      return (0, wP.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, wP.jsx)(fP.d, {
          itemName: px,
          amount: 0
        })
      })
    }

    function tP(xx) {
      let {
        name: px,
        percent: gx,
        progress: Zx
      } = xx;
      return (0, wP.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, wP.jsx)(LP, {
          percent: gx,
          label: `${(0,KP.ob)(px)}: ${Zx}`
        }), (0, wP.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: Zx
        })]
      })
    }

    function OP(xx) {
      let {
        subquests: px,
        showDescriptions: gx = !1
      } = xx;
      return (0, wP.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: px.map((xx => {
          const px = gx && "completed" === xx.status,
            Zx = (0, wP.jsxs)("li", {
              className: PP()("SkyblockQuestStep", xx.status, {
                JustFinished: xx.justFinished,
                JustUnlocked: xx.justUnlocked
              }),
              tabIndex: px ? 0 : void 0,
              children: [null !== xx.iconItem && (0, wP.jsx)(WP, {
                item: xx.iconItem
              }), null === xx.iconItem && (0, wP.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === xx.status ? "\u2713" : "skipped" === xx.status ? "\u2212" : "\u25cb"
              }), (0, wP.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, wP.jsx)("strong", {
                  children: (0, wP.jsx)(QP.e, {
                    text: xx.name
                  })
                }), gx && !px && (0, wP.jsx)("span", {
                  children: (0, wP.jsx)(QP.e, {
                    text: xx.description
                  })
                }), null !== xx.barPercent && (0, wP.jsx)(tP, {
                  name: xx.name,
                  percent: xx.barPercent,
                  progress: xx.progress
                }), null === xx.barPercent && !px && (0, wP.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: xx.statusLabel
                })]
              })]
            }, xx.id);
          return px ? (0, wP.jsx)(JP.h, {
            delayShow: 200,
            tooltipInner: (0, wP.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, wP.jsx)("span", {
                children: (0, wP.jsx)(QP.e, {
                  text: xx.description
                })
              }), (0, wP.jsx)("strong", {
                children: xx.statusLabel
              })]
            }),
            children: Zx
          }, xx.id) : Zx
        }))
      })
    }

    function VP(xx) {
      let {
        quest: px,
        select: gx
      } = xx;
      const {
        t: Zx
      } = (0, sP.D)(), Px = px.focusStep;
      return (0, wP.jsxs)(hP.g, {
        className: PP()("SkyblockQuestCard", {
          Selected: px.selected,
          Tracked: px.tracked
        }),
        onClick: () => {
          gx(px.id)
        },
        children: [(0, wP.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, wP.jsx)("strong", {
            children: (0, wP.jsx)(QP.e, {
              text: px.name
            })
          }), px.tracked && (0, wP.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: Zx("skyblockGame:currentQuest")
          })]
        }), Px && (0, wP.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== Px.iconItem && (0, wP.jsx)(WP, {
            item: Px.iconItem
          }), (0, wP.jsx)(tP, {
            name: Px.name,
            percent: Px.barPercent,
            progress: Px.progress
          })]
        }), (0, wP.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: px.progress
        })]
      })
    }

    function MP(xx) {
      let {
        controller: px,
        surface: gx
      } = xx;
      const Zx = (0, aP.h)(rp, px.getSnapshot()),
        {
          t: Px
        } = (0, sP.D)(),
        Ux = oP();
      return Zx.enabled ? (0, wP.jsxs)(wP.Fragment, {
        children: ["hud" === gx && (0, wP.jsx)(wP.Fragment, {
          children: Zx.tracked && (0, wP.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: ip,
            children: (0, wP.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [Zx.trackedStepPulse > 0 && (0, wP.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, Zx.trackedStepPulse), (0, wP.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: Px("skyblockGame:currentQuest")
              }), (0, wP.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, wP.jsx)("strong", {
                  children: (0, wP.jsx)(QP.e, {
                    text: Zx.tracked.name
                  })
                }), null !== Zx.tracked.clock && (0, wP.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: Zx.tracked.clock
                })]
              }), (0, wP.jsx)(OP, {
                subquests: Zx.tracked.subquests
              })]
            })
          })
        }), "menu" === gx && (0, wP.jsx)(qP.b, {
          show: Zx.open,
          close: px.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, wP.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: Ux,
            onKeyDown: nP,
            children: [(0, wP.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, wP.jsx)("div", {
                children: (0, wP.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: Px("skyblockGame:quests")
                })
              }), (0, wP.jsx)(hP.m, {
                padIgnore: !0,
                onClick: px.dismiss
              })]
            }), (0, wP.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, wP.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, wP.jsx)("h3", {
                  children: Px("skyblockGame:current")
                }), 0 === Zx.active.length && (0, wP.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: Px("skyblockGame:noActiveQuests")
                }), Zx.active.map((xx => (0, wP.jsx)(VP, {
                  quest: xx,
                  select: px.select
                }, xx.id))), (0, wP.jsx)("h3", {
                  children: (0, wP.jsxs)("button", {
                    type: "button",
                    className: PP()("SkyblockQuestSectionToggle", {
                      Expanded: Zx.completedExpanded
                    }),
                    "aria-expanded": Zx.completedExpanded,
                    onClick: px.toggleCompleted,
                    children: [(0, wP.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), Px("skyblockGame:completed"), (0, wP.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: Zx.completed.length
                    })]
                  })
                }), Zx.completedExpanded && 0 === Zx.completed.length && (0, wP.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: Px("skyblockGame:noCompletedQuests")
                }), Zx.completedExpanded && Zx.completed.map((xx => (0, wP.jsx)(VP, {
                  quest: xx,
                  select: px.select
                }, xx.id)))]
              }), Zx.detail && (0, wP.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [Zx.detail.completed && (0, wP.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: Px("skyblockGame:completedQuest")
                }), (0, wP.jsx)("h3", {
                  children: (0, wP.jsx)(QP.e, {
                    text: Zx.detail.name
                  })
                }), (0, wP.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, wP.jsx)(QP.e, {
                    text: Zx.detail.description
                  })
                }), (0, wP.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [Zx.detail.progress, null !== Zx.detail.clock && (0, wP.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: Zx.detail.clock
                  })]
                }), (0, wP.jsx)(OP, {
                  subquests: Zx.detail.subquests,
                  showDescriptions: !0
                }), Zx.detail.tracked && (0, wP.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: Zx.detail.trackLabel
                }), !Zx.detail.completed && !Zx.detail.tracked && (0, wP.jsx)(hP.p, {
                  onClick: px.trackSelected,
                  disabled: !Zx.detail.canTrack,
                  children: Zx.detail.trackLabel
                }), Zx.detail.canViewDialogue && (0, wP.jsx)(hP.g, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: px.viewDialogue,
                  children: Px("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var GP = gx(1693),
      SP = gx(4371);

    function uP(xx, px, gx, Zx, Px) {
      const Ux = xx => "linear" === Px ? xx : {
          dP: Px,
          point: xx
        },
        bx = {};
      for (const [Fx, fx] of Zx)
        for (const [px, gx] of Object.entries(xx(Fx, fx, Ux))) bx[px] ??= {
          timeline: []
        }, bx[px].timeline.push(gx);
      return {
        NP: px,
        loop: gx,
        IP: bx
      }
    }
    const iP = .547,
      rP = .022,
      mP = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      EP = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function jP(xx, px, gx) {
      const {
        drop: Zx = 0,
        shift: Px = 0,
        torso: Ux = 0,
        nod: bx = 0,
        tilt: Fx = 0,
        legs: fx = [0, 0],
        arms: zx = 0,
        spread: kx = 0
      } = px, sx = iP * Math.cos(Ux) - rP * Math.sin(Ux), ax = iP * Math.sin(Ux) + rP * Math.cos(Ux), wx = gx([0, -Zx, Px]);
      return {
        LowerBody: {
          timeFraction: xx,
          position: wx,
          rotation: gx([0, 0, 0])
        },
        UpperBody: {
          timeFraction: xx,
          position: wx,
          rotation: gx([Ux, 0, Fx])
        },
        HeadMesh: {
          timeFraction: xx,
          position: gx([0, sx - iP - Zx, ax - rP + Px]),
          rotation: gx([Ux + bx, 0, Fx])
        },
        LegLeftMesh: {
          timeFraction: xx,
          rotation: gx([fx[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: xx,
          rotation: gx([fx[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: xx,
          rotation: gx([zx, 0, kx])
        },
        ArmRightMesh: {
          timeFraction: xx,
          rotation: gx([zx, 0, -kx])
        }
      }
    }

    function RP(xx, px, gx) {
      return uP(jP, xx, px, gx, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function AP(xx) {
      return "number" === typeof xx ? [xx, xx] : xx
    }

    function xU(xx, px, gx) {
      const {
        rise: Zx = 0,
        shift: Px = 0,
        torso: Ux = 0,
        twist: bx = 0,
        tilt: Fx = 0,
        nod: fx = 0,
        cock: zx = 0,
        arms: kx = 0,
        spread: sx = 0
      } = px, [ax, wx] = AP(kx), [Nx, lx] = AP(sx);
      return {
        TorsoNode: {
          timeFraction: xx,
          position: gx([0, Zx, Px]),
          rotation: gx([Ux, bx, Fx])
        },
        HeadMesh: {
          timeFraction: xx,
          rotation: gx([fx, 0, zx])
        },
        ArmLeftMesh: {
          timeFraction: xx,
          rotation: gx([ax, 0, Nx])
        },
        ArmRightMesh: {
          timeFraction: xx,
          rotation: gx([wx, 0, -lx])
        }
      }
    }
    const pU = [1.0625, -1, 0];

    function gU(xx) {
      return "number" === typeof xx ? [xx, xx] : xx
    }

    function ZU(xx, px, gx) {
      const {
        drop: Zx = 0,
        shift: Px = 0,
        torso: Ux = 0,
        tilt: bx = 0,
        nod: Fx = 0,
        cock: fx = 0,
        legs: zx = [0, 0],
        arms: kx = 0,
        spread: sx = 0
      } = px, [ax, wx] = gU(kx), [Nx, lx] = gU(sx), Ix = -Ux, cx = -bx, [vx, dx, Yx] = function(xx, px) {
        const [gx, Zx, Px] = [-pU[0], pU[1], -pU[2]], Ux = gx * Math.cos(px) - Zx * Math.sin(px), bx = gx * Math.sin(px) + Zx * Math.cos(px);
        return [Ux - gx, -(bx * Math.cos(xx) - Px * Math.sin(xx) - Zx), bx * Math.sin(xx) + Px * Math.cos(xx) - Px]
      }(Ix, cx), qx = gx([0, -Zx, Px]);
      return {
        TorsoNode: {
          timeFraction: xx,
          position: gx([vx, dx - Zx, Yx + Px]),
          rotation: gx([Ix, 0, cx])
        },
        HeadMesh: {
          timeFraction: xx,
          rotation: gx([-Fx, 0, -fx])
        },
        ArmLeftMesh: {
          timeFraction: xx,
          rotation: gx([-ax, 0, -Nx])
        },
        ArmRightMesh: {
          timeFraction: xx,
          rotation: gx([-wx, 0, lx])
        },
        LegLeftMesh: {
          timeFraction: xx,
          position: qx,
          rotation: gx([-zx[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: xx,
          position: qx,
          rotation: gx([-zx[1], 0, 0])
        }
      }
    }
    var PU = gx(40735),
      UU = gx(42111),
      bU = gx(42354);

    function FU(xx, px, gx) {
      var Zx, Px;
      const Ux = function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return xx + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - xx) * gx
        },
        [bx, Fx] = null !== (Zx = xx.legs) && void 0 !== Zx ? Zx : [0, 0],
        [fx, zx] = null !== (Px = px.legs) && void 0 !== Px ? Px : [0, 0];
      return {
        drop: Ux(xx.drop, px.drop),
        shift: Ux(xx.shift, px.shift),
        torso: Ux(xx.torso, px.torso),
        nod: Ux(xx.nod, px.nod),
        tilt: Ux(xx.tilt, px.tilt),
        legs: [Ux(bx, fx), Ux(Fx, zx)],
        arms: Ux(xx.arms, px.arms),
        spread: Ux(xx.spread, px.spread)
      }
    }
    const fU = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      zU = RP(4400, !0, [
        [0, fU],
        [.16, {
          ...fU,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, fU],
        [.44, {
          ...fU,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, FU(fU, mP, .7)],
        [.66, FU(fU, mP, .78)],
        [.74, FU(fU, EP, .65)],
        [.86, {
          ...fU,
          drop: .14
        }],
        [1, fU]
      ], "catmull-rom-spline"),
      kU = {
        ...fU,
        drop: .14,
        torso: .3,
        spread: .4
      },
      sU = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      aU = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      wU = {
        caveGolem: zU,
        magmaGolem: RP(3600, !0, [
          [0, kU],
          [.12, {
            ...kU,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...kU,
            tilt: -.08
          }],
          [.4, {
            ...kU,
            tilt: .06,
            drop: .11
          }],
          [.52, FU(kU, mP, .9)],
          [.62, FU(kU, EP, .8)],
          [.7, FU(kU, EP, .45)],
          [.78, FU(kU, EP, .85)],
          [.9, {
            ...kU,
            drop: .17
          }],
          [1, kU]
        ], "catmull-rom-spline"),
        frostWraith: function(xx, px, gx) {
          return uP(xU, xx, px, gx, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, sU],
          [.14, {
            ...sU,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...sU,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...sU,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...sU,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...sU,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...sU,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...sU,
            rise: .16,
            tilt: -.04
          }],
          [1, sU]
        ], "catmull-rom-spline"),
        tikiTerror: function(xx, px, gx) {
          return uP(ZU, xx, px, gx, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, aU],
          [.16, {
            ...aU,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, aU],
          [.44, {
            ...aU,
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
            ...aU,
            drop: .1
          }],
          [1, aU]
        ], "catmull-rom-spline")
      },
      NU = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      lU = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      IU = Object.fromEntries(Object.entries(wU).map((xx => {
        let [px, gx] = xx;
        return [px, (0, bU.d)((0, PU.g)(gx), px)]
      })));

    function cU(xx) {
      const px = function(xx) {
        var px;
        const gx = (0, UU.g)(xx).poseRig;
        return null !== (px = lU[xx]) && void 0 !== px ? px : void 0 === gx ? null : NU[gx]
      }(xx);
      return null === px ? null : IU[px]
    }

    function vU(xx) {
      return {
        "--difficulty-colour": xx
      }
    }
    const dU = (0, ox.lazy)((() => (0, SP.d)(gx.e(250).then((() => gx(56965))), (xx => xx.MobPreview))));

    function YU(xx) {
      var px, gx, Zx;
      let {
        picker: Px,
        controller: Ux
      } = xx;
      const {
        t: bx
      } = (0, sP.D)(), Fx = oP(), {
        page: fx
      } = Px;
      return (0, wP.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: Fx,
        onKeyDown: xx => {
          "ArrowLeft" === xx.key ? (xx.preventDefault(), xx.stopPropagation(), Ux.previous()) : "ArrowRight" === xx.key ? (xx.preventDefault(), xx.stopPropagation(), Ux.next()) : nP(xx)
        },
        style: vU(fx.colour),
        children: [(0, wP.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, wP.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: Px.dungeonName
          }), (0, wP.jsx)(hP.m, {
            padIgnore: !0,
            onClick: Ux.dismiss
          })]
        }), (0, wP.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, wP.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, wP.jsx)(hP.g, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !Px.canPrevious,
              onClick: Ux.previous,
              children: (0, wP.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, wP.jsx)(GP.b, {
                  name: "angle-up"
                })
              })
            }), (0, wP.jsxs)("div", {
              className: PP()("SkyblockBossPickerBoss", {
                Locked: !fx.unlocked
              }),
              children: [null !== fx.bossMobType && (0, wP.jsx)(ox.Suspense, {
                fallback: (0, wP.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, wP.jsx)(dU, {
                  className: "SkyblockBossPickerModel",
                  mobType: fx.bossMobType,
                  variation: fx.bossMobVariation,
                  animation: null !== (px = cU(fx.bossMobType)) && void 0 !== px ? px : void 0
                })
              }), null === fx.bossMobType && (0, wP.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, wP.jsx)(hP.g, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !Px.canNext,
              onClick: Ux.next,
              children: (0, wP.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, wP.jsx)(GP.b, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, wP.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, wP.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [fx.beaten && (0, wP.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), fx.label]
            }), (0, wP.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (gx = fx.bossName) && void 0 !== gx ? gx : "???"
            }), (0, wP.jsxs)("span", {
              className: PP()("SkyblockBossPickerRecord", {
                Locked: null !== fx.lockedHint
              }),
              children: [null !== fx.lockedHintHighlight && (0, wP.jsxs)(wP.Fragment, {
                children: [fx.lockedHintHighlight.before, (0, wP.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: vU(fx.lockedHintHighlight.colour),
                  children: [null !== fx.lockedHintHighlight.icon && (0, wP.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, wP.jsx)(fP.d, {
                      itemName: fx.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), fx.lockedHintHighlight.name]
                }), fx.lockedHintHighlight.after]
              }), null === fx.lockedHintHighlight && (null !== (Zx = fx.lockedHint) && void 0 !== Zx ? Zx : fx.summary)]
            })]
          }), (0, wP.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: Px.pages.map((xx => (0, wP.jsx)("span", {
              className: PP()("SkyblockBossPickerDot", {
                Current: xx.current,
                Locked: !xx.unlocked
              }),
              style: vU(xx.colour)
            }, xx.difficulty)))
          }), (0, wP.jsx)(hP.v, {
            className: "SkyblockBossPickerFight",
            disabled: !fx.unlocked,
            onClick: Ux.enter,
            children: bx("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function qU(xx) {
      let {
        dungeon: px,
        select: gx
      } = xx;
      return (0, wP.jsxs)(hP.g, {
        className: PP()("SkyblockDungeonCard", {
          Selected: px.selected
        }),
        onClick: () => {
          gx(px.id)
        },
        children: [(0, wP.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, wP.jsx)("strong", {
            children: px.name
          }), (0, wP.jsx)("span", {
            children: px.beatenSummary
          })]
        }), (0, wP.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: px.difficulties.map((xx => (0, wP.jsxs)("span", {
            className: PP()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: xx.beaten
            }),
            style: vU(xx.colour),
            title: xx.summary,
            children: [xx.beaten && (0, wP.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), xx.label]
          }, xx.difficulty)))
        })]
      })
    }

    function hU(xx) {
      let {
        controller: px
      } = xx;
      const gx = (0, aP.h)(Rp, px.getSnapshot()),
        {
          t: Zx
        } = (0, sP.D)(),
        Px = oP();
      return gx.enabled ? (0, wP.jsxs)(qP.b, {
        show: gx.open,
        close: px.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [gx.picker && (0, wP.jsx)(YU, {
          picker: gx.picker,
          controller: px
        }), !gx.picker && (0, wP.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: Px,
          onKeyDown: nP,
          children: [(0, wP.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, wP.jsxs)("div", {
              children: [(0, wP.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: Zx("skyblockGame:dungeons")
              }), (0, wP.jsx)("p", {
                children: Zx("skyblockGame:dungeonsIntro")
              })]
            }), (0, wP.jsx)(hP.m, {
              padIgnore: !0,
              onClick: px.dismiss
            })]
          }), (0, wP.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, wP.jsx)("div", {
              className: "SkyblockDungeonList",
              children: gx.dungeons.map((xx => (0, wP.jsx)(qU, {
                dungeon: xx,
                select: px.select
              }, xx.id)))
            }), gx.detail && (0, wP.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, wP.jsx)("h3", {
                children: gx.detail.name
              }), (0, wP.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: gx.detail.difficulties.map((xx => (0, wP.jsxs)("li", {
                  className: PP()("SkyblockDungeonRecord", {
                    Beaten: xx.beaten
                  }),
                  children: [(0, wP.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: vU(xx.colour),
                    children: [xx.beaten && (0, wP.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), xx.label]
                  }), (0, wP.jsx)("span", {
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

    function nU(xx) {
      let {
        collection: px,
        select: gx
      } = xx;
      return (0, wP.jsxs)(hP.g, {
        className: PP()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: px.selected,
          Locked: px.locked
        }),
        ariaPressed: px.selected,
        onClick: () => {
          gx(px.id)
        },
        children: [(0, wP.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, wP.jsx)(fP.d, {
            itemName: px.icon,
            amount: 0
          })
        }), (0, wP.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, wP.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, wP.jsx)("strong", {
              children: px.name
            }), (0, wP.jsx)("span", {
              children: px.tier
            })]
          }), (0, wP.jsx)(LP, {
            percent: px.percent,
            label: `${px.name}: ${px.progress}`
          }), (0, wP.jsx)("span", {
            className: "SkyblockSkillXp",
            children: px.progress
          })]
        })]
      })
    }

    function oU(xx) {
      let {
        collection: px
      } = xx;
      const {
        t: gx
      } = (0, sP.D)();
      return (0, wP.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, wP.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, wP.jsx)(fP.d, {
            itemName: px.icon,
            amount: 0
          })
        }), (0, wP.jsx)("h3", {
          children: px.name
        }), (0, wP.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: px.tier
        }), (0, wP.jsx)("p", {
          children: px.locked ? gx("skyblockGame:collectionLocked") : px.count
        }), null !== px.nextReward && (0, wP.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, wP.jsx)("strong", {
            children: gx("skyblockGame:collectionNextReward")
          }), (0, wP.jsx)("span", {
            children: px.nextReward
          })]
        }), (0, wP.jsx)(LP, {
          percent: px.percent,
          label: px.progress
        }), (0, wP.jsx)("p", {
          children: px.progress
        })]
      })
    }

    function LU(xx) {
      let {
        controller: px
      } = xx;
      const gx = (0, aP.h)(dg, px.getSnapshot()),
        {
          t: Zx
        } = (0, sP.D)(),
        Px = oP();
      return gx.enabled ? (0, wP.jsx)(qP.b, {
        show: gx.open,
        close: px.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, wP.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: Px,
          onKeyDown: nP,
          children: [(0, wP.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, wP.jsxs)("div", {
              children: [(0, wP.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: Zx("skyblockGame:collections")
              }), (0, wP.jsxs)("p", {
                children: [Zx("skyblockGame:collectionsIntro"), " ", gx.tiersUnlocked]
              })]
            }), (0, wP.jsx)(hP.m, {
              padIgnore: !0,
              onClick: px.dismiss
            })]
          }), (0, wP.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: gx.categories.map((xx => (0, wP.jsxs)(hP.g, {
              className: PP()("SkyblockCollectionCategory", {
                Selected: xx.selected
              }),
              ariaPressed: xx.selected,
              padTabSelected: xx.selected,
              onClick: () => {
                px.selectCategory(xx.id)
              },
              children: [(0, wP.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, wP.jsx)(fP.d, {
                  itemName: xx.icon,
                  amount: 0
                })
              }), (0, wP.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, wP.jsx)("strong", {
                  children: xx.label
                }), (0, wP.jsx)("span", {
                  children: xx.tiers
                })]
              })]
            }, xx.id)))
          }), (0, wP.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, wP.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: gx.collections.map((xx => (0, wP.jsx)(nU, {
                collection: xx,
                select: px.select
              }, xx.id)))
            }), gx.detail && (0, wP.jsx)(oU, {
              collection: gx.detail
            })]
          })]
        })
      }) : null
    }
    const TU = ["completed", "active", "available", "locked"],
      CU = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function HU(xx) {
      let {
        controller: px
      } = xx;
      const gx = (0, aP.h)(Xg, px.getSnapshot()),
        {
          t: Zx
        } = (0, sP.D)(),
        Px = oP();
      return gx.enabled ? (0, wP.jsx)(qP.b, {
        show: gx.open,
        close: px.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, wP.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: Px,
          onKeyDown: nP,
          children: [(0, wP.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, wP.jsxs)("div", {
              children: [(0, wP.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: Zx("skyblockDevQuests:title")
              }), (0, wP.jsx)("p", {
                children: Zx("skyblockDevQuests:intro")
              })]
            }), (0, wP.jsx)(hP.m, {
              onClick: px.dismiss
            })]
          }), (0, wP.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [TU.map((xx => (0, wP.jsx)("span", {
              className: PP()("SkyblockQuestGraphLegendState", xx),
              children: Zx(`skyblockDevQuests:state_${xx}`)
            }, xx))), CU.map((xx => (0, wP.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, wP.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, wP.jsx)("line", {
                  className: PP()("SkyblockQuestGraphEdge", xx),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), Zx(`skyblockDevQuests:edge_${xx}`)]
            }, xx)))]
          }), (0, wP.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, wP.jsxs)("div", {
              className: PP()("SkyblockQuestGraphCanvas", {
                Planning: gx.planning
              }),
              style: {
                width: gx.width,
                height: gx.height
              },
              children: [(0, wP.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: gx.width,
                height: gx.height,
                "aria-hidden": "true",
                children: [(0, wP.jsx)("defs", {
                  children: (0, wP.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, wP.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), gx.edges.map((xx => (0, wP.jsx)("path", {
                  className: PP()("SkyblockQuestGraphEdge", xx.kind, {
                    InPlan: xx.inPlan
                  }),
                  d: xx.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, xx.key)))]
              }), gx.nodes.map((xx => (0, wP.jsxs)("button", {
                type: "button",
                className: PP()("SkyblockQuestGraphNode", xx.state, {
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
                  px.hover(xx.id)
                },
                onMouseLeave: () => {
                  px.hover(null)
                },
                onFocus: () => {
                  px.hover(xx.id)
                },
                onBlur: () => {
                  px.hover(null)
                },
                onClick: () => {
                  px.jump(xx.id)
                },
                children: [(0, wP.jsx)("strong", {
                  children: xx.name
                }), (0, wP.jsx)("span", {
                  children: xx.detail
                })]
              }, xx.id)))]
            })
          })]
        })
      }) : null
    }
    const BU = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      eU = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${ug}ms`,
        "--forge-duration": "2150ms"
      },
      XU = Array.from({
        length: 18
      }, ((xx, px) => ({
        "--ember-left": `${(4+92*(.618034*px%1)).toFixed(1)}%`,
        "--ember-size": 3 + px % 3 * 2 + "px",
        "--ember-drift": 14 * (px % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*px%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*px%8).toFixed(2)}s`
      })));

    function yU(xx) {
      if (xx.style.removeProperty("--part-size"), null === xx.parentElement || "wrap" === getComputedStyle(xx.parentElement).flexWrap) return;
      const px = [...xx.children],
        gx = getComputedStyle(xx),
        Zx = parseFloat(gx.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        Px = (xx.clientHeight - parseFloat(gx.rowGap) * (px.length - 1)) / px.length,
        Ux = px.map((xx => {
          const px = getComputedStyle(xx),
            gx = xx.querySelector("h3"),
            Ux = xx.querySelector(".SkyblockForgeParts");
          if (null === gx || null === Ux) return Zx;
          const bx = Px - parseFloat(px.paddingTop) - parseFloat(px.paddingBottom) - gx.offsetHeight - parseFloat(getComputedStyle(gx).marginBottom),
            Fx = parseFloat(getComputedStyle(Ux).columnGap),
            fx = Ux.children.length;
          let zx = 0;
          for (let Zx = 1; Zx <= fx; Zx++) {
            const xx = Math.ceil(fx / Zx);
            zx = Math.max(zx, Math.min((Ux.clientWidth - Fx * (Zx - 1)) / Zx, (bx - Fx * (xx - 1)) / xx))
          }
          return zx
        }));
      xx.style.setProperty("--part-size", `${Math.floor(Math.max(Zx,Math.min(...Ux)))}px`)
    }

    function DU(xx) {
      var px, gx, Zx, Px, Ux;
      let {
        controller: bx
      } = xx;
      const Fx = (0, aP.h)(Ag, bx.getSnapshot()),
        {
          t: fx
        } = (0, sP.D)(),
        zx = oP(),
        kx = function() {
          const xx = (0, ox.useRef)(null),
            px = (0, ox.useRef)(null);
          return (0, ox.useLayoutEffect)((() => {
            null !== xx.current && yU(xx.current)
          })), (0, ox.useCallback)((gx => {
            var Zx;
            null === (Zx = px.current) || void 0 === Zx || Zx.disconnect(), px.current = null, xx.current = gx, null !== gx && (px.current = new ResizeObserver((() => {
              yU(gx)
            })), px.current.observe(gx))
          }), [])
        }(),
        sx = function(xx) {
          const px = (0, ox.useRef)(null);
          return (0, ox.useLayoutEffect)((() => {
            const xx = px.current;
            if (null !== xx) {
              xx.style.removeProperty("font-size");
              for (let px = 1.7; px > 1.1 && xx.scrollWidth > xx.clientWidth; px -= .1) xx.style.fontSize = px - .1 + "rem"
            }
          }), [xx]), (0, ox.useCallback)((xx => {
            px.current = xx
          }), [])
        }(null === (px = Fx.preview) || void 0 === px ? void 0 : px.name),
        wx = (0, ox.useRef)(null),
        Nx = (0, ox.useRef)({}),
        lx = Fx.forging,
        Ix = null !== (gx = null === lx || void 0 === lx ? void 0 : lx.preview.tier) && void 0 !== gx ? gx : 0,
        cx = null !== (Zx = null === lx || void 0 === lx ? void 0 : lx.preview.named) && void 0 !== Zx && Zx,
        vx = (0, ox.useMemo)((() => {
          return null === lx ? null : {
            flames: (xx = Ix, px = cx, Array.from({
              length: 26 + 6 * xx + (px ? 20 : 0)
            }, ((xx, px) => {
              const gx = px < 6,
                Zx = Math.random() * Math.PI * 2,
                Px = gx ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                Ux = Math.cos(Zx) * Px,
                bx = Math.sin(Zx) * Px - 2 - 3 * Math.random(),
                Fx = Math.random(),
                [fx, zx, kx] = gx ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : Fx < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : Fx < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [Fx < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": fx,
                "--x0": `${(.15*Ux).toFixed(2)}rem`,
                "--y0": `${(.15*bx).toFixed(2)}rem`,
                "--x": `${Ux.toFixed(2)}rem`,
                "--y": `${bx.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${zx.toFixed(2)}rem`,
                "--duration": `${Math.round(kx)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: mg(Ix, cx)
          };
          var xx, px
        }), [null === lx || void 0 === lx ? void 0 : lx.id]);
      if (!Fx.enabled) return null;
      const dx = Fx.preview,
        Yx = Fx.arriving,
        qx = null !== Yx && !Yx.sameSword,
        hx = null !== dx && (0, wP.jsx)(fP.d, {
          itemName: dx.baseSword,
          amount: 0,
          enchantmentTier: dx.enchantmentTier
        });
      return (0, wP.jsx)(qP.b, {
        show: Fx.open,
        close: bx.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, wP.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: zx,
          onKeyDown: nP,
          children: [(0, wP.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: XU.map(((xx, px) => (0, wP.jsx)("span", {
              style: xx
            }, px)))
          }), (0, wP.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, wP.jsxs)("div", {
              children: [(0, wP.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: fx("skyblockGame:forgeTitle")
              }), (0, wP.jsx)("p", {
                children: fx("skyblockGame:forgeIntro")
              })]
            }), (0, wP.jsx)(hP.m, {
              onClick: bx.dismiss
            })]
          }), (0, wP.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, wP.jsx)("div", {
              ref: kx,
              className: PP()("SkyblockForgeSlots", {
                Locked: null !== lx
              }),
              children: Fx.slots.map((xx => (0, wP.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, wP.jsx)("h3", {
                  children: xx.label
                }), (0, wP.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: xx.parts.map((px => (0, wP.jsx)("button", {
                    type: "button",
                    className: PP()("SkyblockForgePart", {
                      Selected: px.selected,
                      Missing: px.placeholder
                    }),
                    disabled: px.placeholder,
                    title: px.placeholder ? fx("skyblockGame:forgePickParts") : px.itemName,
                    "aria-pressed": px.selected,
                    onClick: () => {
                      bx.select(xx.kind, px.material)
                    },
                    children: (0, wP.jsx)(fP.d, {
                      itemName: px.itemName,
                      amount: px.owned
                    })
                  }, px.material)))
                })]
              }, xx.kind)))
            }), (0, wP.jsxs)("div", {
              className: PP()("SkyblockForgeAnvil", {
                Named: null === dx || void 0 === dx ? void 0 : dx.named
              }),
              style: {
                "--tier": null === dx ? "transparent" : ax.qb[dx.enchantmentTier]
              },
              children: [(0, wP.jsxs)("div", {
                className: PP()("SkyblockForgeAltar", {
                  Forging: null !== lx
                }),
                style: null === lx ? void 0 : eU,
                children: [(0, wP.jsxs)("div", {
                  className: PP()("SkyblockForgeMount", {
                    Arrive: null !== Yx
                  }),
                  children: [null === dx && (0, wP.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, wP.jsx)(fP.d, {
                      itemName: Fx.unformedSword,
                      amount: 0
                    })
                  }), null !== dx && (0, wP.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== dx && null === lx && (0, wP.jsx)("div", {
                    ref: wx,
                    className: "SkyblockForgeFloat",
                    children: (0, wP.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: hx
                    })
                  }), null !== dx && (0, wP.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: rg.map(((xx, px) => (0, wP.jsx)("span", {
                      className: PP()({
                        Rune: "" !== xx.rune
                      }),
                      style: xx.style,
                      children: xx.rune
                    }, px)))
                  }), null !== lx && null !== vx && (0, wP.jsxs)(wP.Fragment, {
                    children: [(0, wP.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, wP.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: vx.flames.map(((xx, px) => (0, wP.jsx)("span", {
                        style: xx
                      }, px)))
                    }), (0, wP.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: Nx.current,
                      children: (0, wP.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: hx
                      })
                    }), (0, wP.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, wP.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (Ix >= 4 || cx) && (0, wP.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, wP.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: vx.sparks.map(((xx, px) => (0, wP.jsx)("span", {
                        style: xx
                      }, px)))
                    }), (0, wP.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, wP.jsx)("p", {
                  className: PP()("SkyblockForgeStatus", null === (Px = Fx.status) || void 0 === Px ? void 0 : Px.tone),
                  children: null === (Ux = Fx.status) || void 0 === Ux ? void 0 : Ux.text
                })]
              }), null === dx && (0, wP.jsx)("p", {
                className: PP()("SkyblockForgeName Waiting", {
                  ArriveText: qx
                }),
                children: fx(Fx.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== dx && (0, wP.jsx)("h3", {
                ref: sx,
                className: PP()("SkyblockForgeName", {
                  ArriveText: qx
                }),
                title: dx.name,
                children: dx.name
              }), (null === dx || void 0 === dx ? void 0 : dx.named) && (0, wP.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: fx("skyblockGame:forgeSecret")
              }), (0, wP.jsxs)(hP.v, {
                className: "SkyblockForgeButton",
                disabled: !Fx.canForge,
                title: null === dx ? void 0 : fx("skyblockGame:forgeCoalOwned", {
                  owned: String(Fx.coalOwned)
                }),
                onClick: () => {
                  Nx.current = function(xx) {
                    const px = null === xx ? "none" : getComputedStyle(xx).transform,
                      gx = new DOMMatrixReadOnly("none" === px ? void 0 : px);
                    return {
                      "--settle-y": `${gx.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(gx.b,gx.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(wx.current), Rg(), bx.forge(!(0, yp.e)())
                },
                children: [fx("skyblockGame:forgeButton"), null !== dx && (0, wP.jsxs)("span", {
                  className: PP()("SkyblockForgeCost", {
                    Short: dx.coalShort
                  }),
                  children: [(0, wP.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, wP.jsx)(fP.d, {
                      itemName: Kg.b,
                      amount: 0
                    })
                  }), dx.coalCost]
                })]
              })]
            }), (0, wP.jsxs)("div", {
              className: PP()("SkyblockForgeDetails", {
                Named: null === dx || void 0 === dx ? void 0 : dx.named
              }),
              children: [(0, wP.jsx)("p", {
                className: PP()("SkyblockForgeLore", {
                  ArriveText: qx
                }),
                title: null === dx || void 0 === dx ? void 0 : dx.lore,
                children: null === dx || void 0 === dx ? void 0 : dx.lore
              }), (0, wP.jsxs)("dl", {
                className: PP()("SkyblockForgeStats", {
                  ArriveText: qx
                }),
                children: [null === dx && BU.map((xx => (0, wP.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, wP.jsx)("dt", {
                    children: fx(xx)
                  }), (0, wP.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, xx))), null === dx || void 0 === dx ? void 0 : dx.stats.map((xx => (0, wP.jsxs)("div", {
                  className: PP()("SkyblockForgeStat", {
                    Better: xx.better
                  }),
                  children: [(0, wP.jsx)("dt", {
                    children: xx.label
                  }), (0, wP.jsx)("dd", {
                    children: xx.value
                  })]
                }, xx.label)))]
              }), (0, wP.jsx)("ul", {
                className: PP()("SkyblockForgeEffects", {
                  ArriveText: qx
                }),
                children: null === dx || void 0 === dx ? void 0 : dx.effects.map((xx => (0, wP.jsx)("li", {
                  children: xx
                }, xx)))
              })]
            })]
          })]
        })
      })
    }
    var JU = gx(42361);

    function QU(xx) {
      let {
        itemName: px,
        amount: gx,
        owned: Zx
      } = xx;
      return (0, wP.jsxs)("span", {
        className: PP()("SmugglerPackPrice", {
          Short: gx > Zx
        }),
        children: [(0, wP.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, wP.jsx)(fP.d, {
            itemName: px,
            amount: 0
          })
        }), (0, wP.jsx)("span", {
          children: (0, kP.e)(gx)
        })]
      })
    }

    function KU(xx, px) {
      return px.justBought ? xx.justBought : px.soldOut ? xx.soldOut : xx.buy
    }

    function WU(xx) {
      let {
        keys: px,
        deal: gx,
        pending: Zx,
        boughtCount: Px,
        onBuy: Ux
      } = xx;
      const {
        t: bx
      } = (0, sP.D)(), Fx = function(xx) {
        return xx.prices.every((xx => {
          let {
            amount: px,
            owned: gx
          } = xx;
          return px <= gx
        }))
      }(gx);
      return (0, wP.jsxs)("div", {
        className: PP()("SmugglerPackPocket", {
          Bought: gx.justBought,
          Unaffordable: !Fx,
          SoldOut: gx.soldOut && !gx.justBought
        }),
        children: [(0, wP.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, wP.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, wP.jsx)(fP.d, {
            itemName: gx.itemName,
            amount: 0,
            enchantmentTier: gx.enchantmentTier
          }), gx.amount > 1 && (0, wP.jsx)("span", {
            className: "SmugglerPackAmount",
            children: bx(px.amount, {
              amount: gx.amount
            })
          })]
        }), (0, wP.jsx)("h3", {
          children: gx.displayName
        }), (0, wP.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, wP.jsx)("div", {
            className: "SmugglerPackPrices",
            children: gx.prices.map((xx => (0, wP.jsx)(QU, {
              ...xx
            }, xx.itemName)))
          }), (0, wP.jsx)(hP.g, {
            className: "SmugglerPackBuy",
            disabled: gx.soldOut || !Fx || Zx,
            onClick: () => {
              Ux(gx.slot)
            },
            children: bx(KU(px, gx))
          })]
        })]
      }, gx.justBought ? Px : 0)
    }

    function tU(xx) {
      let {
        keys: px,
        open: gx,
        onDismiss: Zx,
        wallet: Px,
        deals: Ux,
        rotatesAtMs: bx,
        status: Fx,
        pending: fx,
        boughtCount: zx,
        onBuy: kx,
        panelRef: sx,
        onKeyDown: ax
      } = xx;
      const {
        t: wx
      } = (0, sP.D)(), Nx = (0, JU.e)(px, bx, gx);
      return (0, wP.jsx)(qP.b, {
        show: gx,
        close: Zx,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, wP.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: sx,
          onKeyDown: ax,
          children: [(0, wP.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, wP.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, wP.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, wP.jsxs)("div", {
              children: [(0, wP.jsx)("h2", {
                id: "smugglerPackTitle",
                children: wx(px.title)
              }), (0, wP.jsx)("p", {
                children: wx(px.intro)
              })]
            }), (0, wP.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, wP.jsx)("div", {
                className: "SmugglerPackWallet",
                children: Px.map((xx => {
                  let {
                    itemName: px,
                    amount: gx
                  } = xx;
                  return (0, wP.jsx)(QU, {
                    itemName: px,
                    amount: gx,
                    owned: gx
                  }, px)
                }))
              }), (0, wP.jsx)(hP.m, {
                onClick: Zx
              })]
            })]
          }), (0, wP.jsx)("div", {
            className: "SmugglerPackPockets",
            children: Ux.map((xx => (0, wP.jsx)(WU, {
              keys: px,
              deal: xx,
              pending: fx,
              boughtCount: zx,
              onBuy: kx
            }, xx.slot)))
          }), (0, wP.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, wP.jsx)("span", {
              className: "SmugglerPackRotates",
              children: Nx
            }), null !== Fx && (0, wP.jsx)("span", {
              className: PP()("SmugglerPackStatus", Fx.tone),
              children: Fx.text
            })]
          })]
        })
      })
    }
    const OU = "Doom Rivet",
      VU = "Doom Crest",
      MU = {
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

    function GU(xx) {
      let {
        controller: px
      } = xx;
      const gx = (0, aP.h)(gZ, px.getSnapshot()),
        Zx = oP();
      return gx.enabled ? (0, wP.jsx)(tU, {
        keys: MU,
        open: gx.open,
        onDismiss: px.dismiss,
        wallet: [{
          itemName: OU,
          amount: gx.rivetsOwned
        }, {
          itemName: VU,
          amount: gx.crestsOwned
        }],
        deals: gx.deals.map((xx => ({
          ...xx,
          prices: [{
            itemName: OU,
            amount: xx.rivets,
            owned: gx.rivetsOwned
          }, {
            itemName: VU,
            amount: xx.crests,
            owned: gx.crestsOwned
          }].filter((xx => {
            let {
              amount: px
            } = xx;
            return px > 0
          }))
        }))),
        rotatesAtMs: gx.rotatesAtMs,
        status: gx.status,
        pending: gx.pending,
        boughtCount: gx.boughtCount,
        onBuy: px.buy,
        panelRef: Zx,
        onKeyDown: nP
      }) : null
    }

    function SU(xx) {
      let {
        phase: px,
        className: gx
      } = xx;
      return (0, wP.jsx)("span", {
        className: PP()("SkyblockMoon", `Moon-${px}`, gx),
        "aria-hidden": "true"
      })
    }

    function uU(xx) {
      let {
        controller: px
      } = xx;
      const gx = (0, aP.h)(UZ, px.getSnapshot()),
        {
          t: Zx
        } = (0, sP.D)();
      return gx.enabled ? (0, wP.jsx)(bP.g, {
        placement: "statBars",
        children: (0, wP.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: PP()("SkyblockPassageChip", gx.open && "Open"),
          "aria-label": Zx("skyblockGame:passageChipLabel", {
            phase: gx.phaseName
          }),
          title: Zx("skyblockGame:passageChipLabel", {
            phase: gx.phaseName
          }),
          onMouseDown: xx => {
            xx.preventDefault()
          },
          onClick: px.toggle,
          children: (0, wP.jsx)(SU, {
            phase: gx.phase
          }, gx.phase)
        })
      }) : null
    }

    function iU(xx) {
      let {
        fish: px
      } = xx;
      return (0, wP.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, wP.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, wP.jsx)(fP.d, {
            itemName: px.itemName,
            amount: 0
          })
        }), (0, wP.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, wP.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: px.displayName
          }), (0, wP.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: px.where
          })]
        })]
      })
    }

    function rU(xx) {
      let {
        controller: px
      } = xx;
      const gx = (0, aP.h)(UZ, px.getSnapshot()),
        {
          t: Zx
        } = (0, sP.D)(),
        Px = oP();
      return gx.enabled ? (0, wP.jsx)(qP.b, {
        show: gx.open,
        close: px.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, wP.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: Px,
          onKeyDown: nP,
          children: [(0, wP.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, wP.jsx)(SU, {
              phase: gx.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, wP.jsxs)("div", {
              children: [(0, wP.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: Zx("skyblockGame:passageTitle")
              }), (0, wP.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: gx.phaseName
              })]
            }), (0, wP.jsx)(hP.m, {
              padIgnore: !0,
              onClick: px.dismiss
            })]
          }), (0, wP.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: Zx("skyblockGame:passageIntro")
          }), (0, wP.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, wP.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, wP.jsx)("h3", {
                children: Zx("skyblockGame:passageVisiting")
              }), (0, wP.jsx)("ul", {
                className: "SkyblockPassageList",
                children: gx.visitors.map((xx => (0, wP.jsx)(iU, {
                  fish: xx
                }, xx.itemName)))
              })]
            }), (0, wP.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== gx.resting && (0, wP.jsxs)(wP.Fragment, {
                children: [(0, wP.jsx)("h3", {
                  children: Zx("skyblockGame:passageResting")
                }), (0, wP.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, wP.jsx)(iU, {
                    fish: gx.resting
                  })
                })]
              }), (0, wP.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, wP.jsx)(SU, {
                  phase: gx.nextPhase
                }), (0, wP.jsx)("span", {
                  children: gx.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function mU() {
      return (0, wP.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((xx => (0, wP.jsx)("i", {
          style: {
            "--sparkle-index": xx
          }
        }, xx)))
      })
    }

    function EU(xx) {
      var px;
      let {
        charm: gx,
        view: Zx,
        controller: Px
      } = xx;
      const {
        t: Ux
      } = (0, sP.D)(), bx = Zx.shop, Fx = (null === (px = Zx.sparkle) || void 0 === px ? void 0 : px.id) === gx.id;
      return (0, wP.jsxs)("li", {
        className: PP()("SkyblockLampLightCharm", gx.owned && "Owned", gx.socketed && "Socketed"),
        children: [Fx && (0, wP.jsx)(mU, {}, Zx.sparkle.count), (0, wP.jsx)("h4", {
          children: gx.name
        }), (0, wP.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: gx.effect
        }), (0, wP.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: gx.lines.map((xx => (0, wP.jsxs)("li", {
            className: PP()("SkyblockLampLightOddsLine", "better" === xx.tone ? "Better" : "worse" === xx.tone ? "Worse" : "Same"),
            children: [(0, wP.jsx)("span", {
              className: "Before",
              children: xx.before
            }), (0, wP.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, wP.jsx)("span", {
              className: "After",
              children: xx.after
            })]
          }, xx.label)))
        }), (0, wP.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: gx.owned ? gx.socketed ? (0, wP.jsxs)(wP.Fragment, {
            children: [(0, wP.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: Ux("skyblockGame:lampLightSocketed")
            }), (0, wP.jsx)(hP.S, {
              disabled: !Zx.canCommand,
              ariaLabel: Ux("skyblockGame:lampLightRemoveLabel", {
                charm: gx.name
              }),
              onClick: () => {
                Px.socket(null)
              },
              children: Ux("skyblockGame:lampLightRemove")
            })]
          }) : (0, wP.jsx)(hP.g, {
            disabled: !Zx.canCommand || !bx.heldRod,
            ariaLabel: Ux("skyblockGame:lampLightSocketLabel", {
              charm: gx.name
            }),
            onClick: () => {
              Px.socket(gx.id)
            },
            children: Ux("skyblockGame:lampLightSocket")
          }) : (0, wP.jsx)(hP.g, {
            disabled: !Zx.canCommand || !gx.affordable,
            ariaLabel: Ux("skyblockGame:lampLightBuyLabel", {
              item: gx.name,
              cost: gx.cost
            }),
            onClick: () => {
              Px.buy(gx.id)
            },
            children: gx.cost
          })
        })]
      })
    }

    function jU(xx) {
      var px;
      let {
        tint: gx,
        view: Zx,
        controller: Px
      } = xx;
      const {
        t: Ux
      } = (0, sP.D)();
      return (0, wP.jsxs)("li", {
        className: PP()("SkyblockLampLightTint", gx.wearing && "Wearing"),
        style: {
          "--tint-colour": gx.colour
        },
        children: [(null === (px = Zx.sparkle) || void 0 === px ? void 0 : px.id) === gx.id && (0, wP.jsx)(mU, {}, Zx.sparkle.count), (0, wP.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, wP.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: gx.name
        }), gx.wearing ? (0, wP.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: Ux("skyblockGame:lampLightWearing")
        }) : (0, wP.jsx)(hP.g, {
          disabled: !Zx.canCommand || !gx.owned && !gx.affordable,
          ariaLabel: gx.owned ? Ux("skyblockGame:lampLightWearLabel", {
            tint: gx.name
          }) : Ux("skyblockGame:lampLightBuyLabel", {
            item: gx.name,
            cost: gx.cost
          }),
          onClick: () => {
            gx.owned ? Px.wearTint(gx.id) : Px.buy(gx.id)
          },
          children: gx.owned ? Ux("skyblockGame:lampLightWear") : gx.cost
        })]
      })
    }

    function RU(xx) {
      let {
        controller: px
      } = xx;
      const gx = (0, aP.h)(vZ, px.getSnapshot()),
        {
          t: Zx
        } = (0, sP.D)(),
        Px = gx.shop;
      return (0, wP.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, wP.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, wP.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: gx.balance
          }), (0, wP.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": gx.releasing,
            className: PP()("SkyblockLampLightSwitch", gx.releasing && "On"),
            disabled: gx.releasing ? "ready" !== gx.status : !gx.canCommand,
            onClick: () => {
              px.setRelease(!gx.releasing)
            },
            children: [(0, wP.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, wP.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), Zx("skyblockGame:lampLightRelease")]
          }), (0, wP.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: Zx("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== gx.notice && (0, wP.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: gx.notice
        }), null !== Px && (0, wP.jsxs)(wP.Fragment, {
          children: [(0, wP.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, wP.jsx)("h3", {
              children: Zx("skyblockGame:lampLightCharms")
            }), (0, wP.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: Px.oddsFor
            }), (0, wP.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((xx => (0, wP.jsx)("button", {
                type: "button",
                "aria-pressed": gx.situation === xx,
                className: PP()("SkyblockLampLightSituation", gx.situation === xx && "Selected"),
                onClick: () => {
                  px.setSituation(xx)
                },
                children: Zx("open" === xx ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, xx)))
            })]
          }), !Px.heldRod && (0, wP.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: Zx("skyblockGame:lampLightHoldRod")
          }), (0, wP.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: Px.charms.map((xx => (0, wP.jsx)(EU, {
              charm: xx,
              view: gx,
              controller: px
            }, xx.id)))
          }), (0, wP.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, wP.jsx)("h3", {
              children: Zx("skyblockGame:lampLightTints")
            })
          }), (0, wP.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, wP.jsxs)("li", {
              className: PP()("SkyblockLampLightTint", "Islands", Px.wearingIslandColours && "Wearing"),
              children: [(0, wP.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, wP.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: Zx("skyblockGame:lampLightIslandColours")
              }), Px.wearingIslandColours ? (0, wP.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: Zx("skyblockGame:lampLightWearing")
              }) : (0, wP.jsx)(hP.g, {
                disabled: !gx.canCommand,
                ariaLabel: Zx("skyblockGame:lampLightWearLabel", {
                  tint: Zx("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  px.wearTint(null)
                },
                children: Zx("skyblockGame:lampLightWear")
              })]
            }), Px.tints.map((xx => (0, wP.jsx)(jU, {
              tint: xx,
              view: gx,
              controller: px
            }, xx.id)))]
          })]
        })]
      })
    }

    function AU(xx) {
      let {
        controller: px
      } = xx;
      const gx = (0, aP.h)(vZ, px.getSnapshot()),
        {
          t: Zx
        } = (0, sP.D)();
      return gx.releasing ? (0, wP.jsx)(bP.g, {
        children: (0, wP.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            px.setRelease(!1)
          },
          children: [(0, wP.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, wP.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [Zx("skyblockGame:lampLightReleasing"), " \xb7 ", gx.balance]
          }), (0, wP.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: Zx("skyblockGame:lampLightKeepCatches")
          }), null !== gx.gained && (0, wP.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: gx.gained.text
          }, gx.gained.count)]
        })
      }) : null
    }

    function xb(xx) {
      let {
        island: px,
        view: gx,
        aim: Zx
      } = xx;
      const {
        t: Px
      } = (0, sP.D)(), Ux = px.featuredFish;
      return (0, wP.jsxs)("li", {
        className: PP()("SkyblockKeepersChairIsland", `Island-${px.id}`, px.favoured && "Aimed", !px.relit && "Dark"),
        children: [(0, wP.jsx)("h3", {
          children: px.name
        }), px.relit && null !== Ux ? (0, wP.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, wP.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: Px("skyblockGame:keepersChairTideNotice")
          }), (0, wP.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, wP.jsx)(fP.d, {
              itemName: Ux.itemName,
              amount: 0
            })
          }), (0, wP.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: Ux.displayName
          })]
        }) : (0, wP.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, wP.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: Px("skyblockGame:keepersChairDark")
          })
        }), px.relit && (px.favoured ? (0, wP.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: Px("skyblockGame:keepersChairAimed")
        }) : (0, wP.jsx)(hP.g, {
          className: "SkyblockKeepersChairAim",
          disabled: !gx.canAim,
          ariaLabel: Px("skyblockGame:keepersChairAimLabel", {
            island: px.name
          }),
          onClick: () => {
            Zx(px.id)
          },
          children: Px("skyblockGame:keepersChairAim")
        }))]
      }, px.favoured ? gx.aimedCount : 0)
    }

    function pb(xx) {
      let {
        controller: px,
        lampLight: gx
      } = xx;
      const Zx = (0, aP.h)(kZ, px.getSnapshot()),
        Px = (0, aP.h)(vZ, gx.getSnapshot()),
        [Ux, bx] = (0, ox.useState)("lamp"),
        {
          t: Fx
        } = (0, sP.D)(),
        fx = oP();
      if (!Zx.enabled) return null;
      const zx = "light" === Ux && Px.enabled;
      return (0, wP.jsx)(qP.b, {
        show: Zx.open,
        close: px.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, wP.jsxs)("section", {
          className: PP()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", zx && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: fx,
          onKeyDown: nP,
          children: [(0, wP.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, wP.jsxs)("div", {
              children: [(0, wP.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: Fx("skyblockGame:keepersChairTitle")
              }), (0, wP.jsx)("p", {
                children: Fx(zx ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, wP.jsx)(hP.m, {
              padIgnore: !0,
              ariaLabel: Fx("skyblockGame:keepersChairClose"),
              onClick: px.dismiss
            })]
          }), Px.enabled && (0, wP.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((xx => (0, wP.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === xx === zx,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === xx === zx ? "true" : void 0,
              className: PP()("SkyblockKeepersChairTab", "light" === xx === zx && "Selected"),
              onClick: () => {
                bx(xx)
              },
              children: [Fx("lamp" === xx ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === xx && (0, wP.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: Px.balance
              })]
            }, xx)))
          }), zx ? (0, wP.jsx)(RU, {
            controller: gx
          }) : (0, wP.jsx)(gb, {
            view: Zx,
            controller: px
          })]
        })
      })
    }

    function gb(xx) {
      let {
        view: px,
        controller: gx
      } = xx;
      const {
        t: Zx
      } = (0, sP.D)();
      return (0, wP.jsxs)(wP.Fragment, {
        children: [(0, wP.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: px.islands.map((xx => (0, wP.jsx)(xb, {
            island: xx,
            view: px,
            aim: gx.aim
          }, xx.id)))
        }), null !== px.almanac && (0, wP.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, wP.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: Zx("skyblockGame:passageTitle")
          }), (0, wP.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, wP.jsx)(SU, {
              phase: px.almanac.phase
            }), px.almanac.phaseName]
          }), (0, wP.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, wP.jsx)(SU, {
              phase: px.almanac.nextPhase
            }), px.almanac.next]
          })]
        }), (0, wP.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, wP.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: Zx("skyblockGame:keepersChairFavour")
          }), px.aimed && (0, wP.jsx)(hP.S, {
            className: "SkyblockKeepersChairRest",
            disabled: !px.canAim,
            onClick: () => {
              gx.aim(null)
            },
            children: Zx("skyblockGame:keepersChairRest")
          })]
        }), null !== px.status && (0, wP.jsx)("p", {
          className: PP()("SkyblockKeepersChairStatus", "refused" === px.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: px.status.text
        })]
      })
    }

    function Zb(xx) {
      let {
        controller: px
      } = xx;
      const {
        t: gx
      } = (0, sP.D)(), Zx = (0, aP.h)(aZ, px.getSnapshot());
      if (!Zx.enabled) return null;
      const Px = Zx.freshCount > 0 ? gx("skyblockGame:reachLogOpenNews", {
        count: Zx.freshCount
      }) : gx("skyblockGame:reachLogOpen");
      return (0, wP.jsx)(bP.g, {
        placement: "statBars",
        children: (0, wP.jsxs)("button", {
          type: "button",
          className: PP()("SkyblockReachLogButton", Zx.freshCount > 0 && "HasNews", Zx.pending && "Pending"),
          "aria-label": Px,
          title: Px,
          onClick: px.ask,
          children: [Zx.news && (0, wP.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${Zx.newsToken}`), (0, wP.jsx)("span", {
            className: PP()("SkyblockReachLogIcon", Zx.news && "Jump"),
            "aria-hidden": "true",
            children: (0, wP.jsx)(fP.d, {
              itemName: NZ,
              amount: 0
            })
          }, `icon:${Zx.newsToken}`), Zx.freshCount > 0 && (0, wP.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: Zx.freshCount
          })]
        })
      })
    }

    function Pb(xx) {
      let {
        gift: px
      } = xx;
      return (0, wP.jsx)("li", {
        className: PP()("SkyblockRegularsGift", px.given && "Given"),
        children: px.text
      })
    }

    function Ub(xx) {
      let {
        regular: px
      } = xx;
      const {
        t: gx
      } = (0, sP.D)();
      return (0, wP.jsxs)("li", {
        className: PP()("SkyblockRegularsCard", px.tagged ? "Tagged" : "Untagged", px.resting && "Resting"),
        children: [(0, wP.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, wP.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: px.fishName,
            children: (0, wP.jsx)(fP.d, {
              itemName: px.itemName,
              amount: 0
            })
          }), (0, wP.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, wP.jsx)("h3", {
              children: px.name
            }), (0, wP.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: px.fishName
            })]
          })]
        }), (0, wP.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: px.line
        }), (0, wP.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, wP.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: px.size
          }), px.tagged && (0, wP.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: px.resting ? gx("skyblockGame:regularsResting") : px.meetings
          })]
        }), (0, wP.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: px.chance
        }), (0, wP.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: px.gifts.map((xx => (0, wP.jsx)(Pb, {
            gift: xx
          }, xx.text)))
        }), px.history.length > 0 && (0, wP.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: px.history.map(((xx, px) => (0, wP.jsx)("li", {
            children: xx
          }, px)))
        })]
      })
    }

    function bb(xx) {
      let {
        controller: px,
        island: gx
      } = xx;
      const {
        t: Zx
      } = (0, sP.D)(), Px = (0, aP.h)(KZ, px.getSnapshot()), Ux = Px.islands.find((xx => xx.id === gx));
      if (!Px.enabled || void 0 === Ux) return null;
      const bx = Zx("skyblockGame:regularsOpen");
      return (0, wP.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": bx,
        title: bx,
        onClick: () => {
          px.openIsland(gx)
        },
        children: [(0, wP.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: Zx("skyblockGame:regularsTitle")
        }), Ux.regulars.map((xx => (0, wP.jsx)("span", {
          className: PP()("SkyblockRegularsStripIcon", xx.tagged && "Tagged"),
          title: xx.name,
          children: (0, wP.jsx)(fP.d, {
            itemName: xx.itemName,
            amount: 0
          })
        }, xx.id)))]
      })
    }

    function Fb(xx) {
      var px;
      let {
        controller: gx
      } = xx;
      const Zx = (0, aP.h)(KZ, gx.getSnapshot()),
        {
          t: Px
        } = (0, sP.D)(),
        Ux = oP();
      if (!Zx.enabled) return null;
      const bx = null !== (px = Zx.islands.find((xx => xx.id === Zx.selected))) && void 0 !== px ? px : null;
      return (0, wP.jsx)(qP.b, {
        show: Zx.open,
        close: gx.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, wP.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: Ux,
          onKeyDown: nP,
          children: [(0, wP.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, wP.jsxs)("div", {
              children: [(0, wP.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: Px("skyblockGame:regularsTitle")
              }), (0, wP.jsx)("p", {
                children: Px("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, wP.jsx)(hP.m, {
              padIgnore: !0,
              onClick: gx.dismiss
            })]
          }), (0, wP.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: Zx.islands.map((xx => {
              const px = xx.id === Zx.selected;
              return (0, wP.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": px,
                "data-pad-tab": !0,
                "data-pad-selected": px ? "true" : void 0,
                className: PP()("SkyblockReachLogTab", `Island-${xx.id}`, px && "Selected", xx.charm.given && "GoldPage"),
                onClick: () => {
                  gx.selectIsland(xx.id)
                },
                children: (0, wP.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: xx.name
                })
              }, xx.id)
            }))
          }), (0, wP.jsxs)("div", {
            className: PP()("SkyblockRegularsPage", null !== bx && `Island-${bx.id}`),
            role: "tabpanel",
            children: [(0, wP.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: Px("skyblockGame:regularsHow")
            }), null !== bx && (0, wP.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: bx.regulars.map((xx => (0, wP.jsx)(Ub, {
                regular: xx
              }, xx.id)))
            })]
          }), null !== bx && (0, wP.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, wP.jsx)("span", {
              className: PP()("SkyblockRegularsCharm", bx.charm.given && "Given"),
              children: bx.charm.text
            })
          })]
        })
      })
    }
    const fb = [{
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
      zb = Array.from({
        length: 6
      }, ((xx, px) => ({
        "--x": `${(88*(.618034*px%1)).toFixed(1)}%`,
        "--y": `${(10+37*px%70).toFixed(1)}%`,
        "--size": 7 + px % 3 * 3 + "rem",
        "--drift-x": 3 * (px % 3 - 1) + "rem",
        "--drift-y": 2 * (px % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + px % 4 * 3 + "s",
        "--delay": 2.5 * -px + "s"
      }))),
      kb = Array.from({
        length: 14
      }, ((xx, px) => ({
        "--left": `${(3+94*((.618034*px+.3)%1)).toFixed(1)}%`,
        "--size": 4 + px % 4 * 2 + "px",
        "--sway": px % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*px%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*px%12).toFixed(2)}s`
      }))),
      sb = (0, ox.memo)((function(xx) {
        let {
          island: px
        } = xx;
        return (0, wP.jsxs)("div", {
          className: PP()("SkyblockReachLogDepths", null !== px && `Island-${px}`),
          "aria-hidden": "true",
          children: [fb.map(((xx, px) => (0, wP.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: xx
          }, `shaft${px}`))), zb.map(((xx, px) => (0, wP.jsx)("span", {
            className: PP()("SkyblockReachLogMote", px % 2 === 1 && "Violet"),
            style: xx
          }, `mote${px}`))), kb.map(((xx, px) => (0, wP.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: xx
          }, `bubble${px}`)))]
        })
      })),
      ab = 100;

    function wb(xx) {
      let {
        view: px
      } = xx;
      const {
        t: gx
      } = (0, sP.D)();
      if (null === px || 0 === px.total) return null;
      const Zx = ab * px.aspect,
        Px = gx("skyblockGame:hiddenWatersCount", {
          found: px.found,
          total: px.total
        });
      return (0, wP.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${gx("skyblockGame:hiddenWatersTitle")}: ${Px}`,
        children: [(0, wP.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${Zx}`,
          "aria-hidden": "true",
          children: [px.islands.map(((xx, px) => (0, wP.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (xx.left + xx.width / 2) * ab,
            cy: (xx.top + xx.height / 2) * Zx,
            rx: xx.width / 2 * ab,
            ry: xx.height / 2 * Zx
          }, px))), px.pins.map(((xx, px) => (0, wP.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: xx.left * ab,
            cy: xx.top * Zx,
            r: 13
          }, px)))]
        }), (0, wP.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, wP.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: gx("skyblockGame:hiddenWatersTitle")
          }), (0, wP.jsx)("span", {
            className: px.found === px.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: Px
          })]
        })]
      })
    }

    function Nb(xx) {
      let {
        view: px,
        island: gx
      } = xx;
      const {
        t: Zx
      } = (0, sP.D)(), Px = null === px || void 0 === px ? void 0 : px.glimpses.get(gx);
      return void 0 === Px || 0 === Px.length ? null : (0, wP.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, wP.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: Zx("skyblockGame:hiddenWatersGlimpsed")
        }), (0, wP.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: Px.map((xx => (0, wP.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, wP.jsx)(fP.d, {
              itemName: xx,
              amount: 0
            })
          }, xx)))
        })]
      })
    }
    const lb = ["Bronze", "Silver", "Gold"],
      Ib = [{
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
      cb = Ib.slice(0, 2);

    function vb(xx) {
      return xx ? Ib : cb
    }

    function db(xx) {
      let {
        fish: px,
        letGoShown: gx
      } = xx;
      const {
        t: Zx
      } = (0, sP.D)();
      return (0, wP.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [lb.map(((xx, gx) => {
          const Px = gx < px.marks;
          return (0, wP.jsx)("span", {
            className: PP()("SkyblockReachLogPip", xx, Px && "Earned", Px && px.fresh && gx === px.marks - 1 && "Newest"),
            title: Zx(wZ[gx])
          }, xx)
        })), (0, wP.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), vb(gx).map(((xx, gx) => (0, wP.jsx)("span", {
          className: PP()("SkyblockReachLogRibbon", xx.className, !0 === px.ribbons[gx] && "Earned"),
          title: Zx(xx.titleKey)
        }, xx.className)))]
      })
    }

    function Yb(xx) {
      let {
        letGoShown: px,
        haloShown: gx
      } = xx;
      const {
        t: Zx
      } = (0, sP.D)();
      return (0, wP.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, wP.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Zx("skyblockGame:reachLogMarks"),
          children: [(0, wP.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), Zx("skyblockGame:reachLogLegendMarks")]
        }), vb(px).map((xx => (0, wP.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Zx(xx.titleKey),
          children: [(0, wP.jsx)("span", {
            className: PP()("SkyblockReachLogRibbon", xx.className, "Earned")
          }), Zx(xx.legendKey)]
        }, xx.className))), (0, wP.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Zx("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, wP.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), Zx("skyblockGame:reachLogLegendGlimmer")]
        }), gx && (0, wP.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Zx("skyblockGame:reachLogHaloTitle"),
          children: [(0, wP.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), Zx("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function qb(xx) {
      let {
        returner: px
      } = xx;
      return (0, wP.jsxs)("div", {
        className: PP()("SkyblockReachLogReturner", px.back && "Back"),
        children: [(0, wP.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, wP.jsx)(fP.d, {
            itemName: px.itemName,
            amount: 0
          })
        }), (0, wP.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: px.line
        })]
      })
    }

    function hb(xx) {
      let {
        fish: px,
        letGoShown: gx
      } = xx;
      const {
        t: Zx
      } = (0, sP.D)();
      return (0, wP.jsxs)("li", {
        className: PP()("SkyblockReachLogCard", px.caught ? "Caught" : "Unknown", px.marks >= 3 && "GoldCard", px.fresh && "Fresh", px.visitor && "Visitor"),
        children: [px.visitor && (0, wP.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: Zx("skyblockGame:reachLogVisitor")
        }), px.fresh && Array.from({
          length: 4
        }, ((xx, px) => (0, wP.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, px))), (0, wP.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [px.halo && (0, wP.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: Zx("skyblockGame:reachLogHaloTitle")
          }), (0, wP.jsx)(fP.d, {
            itemName: px.itemName,
            amount: 0
          }), px.glimmer && (0, wP.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: Zx("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, wP.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: px.name
        }), (0, wP.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: px.chance
        }), (0, wP.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: px.best
        }), (0, wP.jsx)(db, {
          fish: px,
          letGoShown: gx
        })]
      })
    }

    function nb(xx) {
      let {
        page: px,
        letGoShown: gx,
        hiddenWaters: Zx
      } = xx;
      const {
        t: Px
      } = (0, sP.D)();
      return px.awake ? (0, wP.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: px.fish.map((xx => (0, wP.jsx)(hb, {
          fish: xx,
          letGoShown: gx
        }, xx.itemName)))
      }) : (0, wP.jsxs)(wP.Fragment, {
        children: [(0, wP.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: Px("skyblockGame:reachLogAsleep")
        }), (0, wP.jsx)(Nb, {
          view: Zx,
          island: px.id
        })]
      })
    }

    function ob(xx) {
      var px, gx;
      let {
        controller: Zx,
        regulars: Px,
        hiddenWaters: Ux
      } = xx;
      const bx = (0, aP.h)(aZ, Zx.getSnapshot()),
        Fx = function(xx) {
          return (0, aP.h)(MZ, xx.getSnapshot())
        }(Ux),
        fx = (0, aP.h)(KZ, Px.getSnapshot()),
        {
          t: zx
        } = (0, sP.D)(),
        kx = oP();
      if (!bx.enabled) return null;
      const sx = null !== (px = bx.pages.find((xx => xx.id === bx.selected))) && void 0 !== px ? px : null;
      return (0, wP.jsx)(qP.b, {
        show: bx.open,
        close: Zx.dismiss,
        togglePointerLock: !1,
        className: PP()("SkyblockSkillsOverlay", fx.open && "SkyblockReachLogUnderLedger"),
        children: (0, wP.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: kx,
          onKeyDown: nP,
          children: [(0, wP.jsx)(sb, {
            island: null !== (gx = null === sx || void 0 === sx ? void 0 : sx.id) && void 0 !== gx ? gx : null
          }), (0, wP.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, wP.jsxs)("div", {
              children: [(0, wP.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: zx("skyblockGame:reachLogTitle")
              }), (0, wP.jsx)("p", {
                children: zx("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, wP.jsx)(wb, {
              view: Fx
            }), (0, wP.jsx)(hP.m, {
              padIgnore: !0,
              onClick: Zx.dismiss
            })]
          }), (0, wP.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: bx.pages.map((xx => {
              const px = xx.id === bx.selected,
                gx = xx.fish.some((xx => xx.fresh));
              return (0, wP.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": px,
                "data-pad-tab": !0,
                "data-pad-selected": px ? "true" : void 0,
                className: PP()("SkyblockReachLogTab", `Island-${xx.id}`, px && "Selected", !xx.awake && "Asleep", xx.gold && "GoldPage", gx && "HasNews"),
                onClick: () => {
                  Zx.selectPage(xx.id)
                },
                children: [(0, wP.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: xx.name
                }), xx.awake && (0, wP.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: zx("skyblockGame:reachLogCaughtCount", {
                    caught: xx.caught,
                    total: xx.total
                  })
                })]
              }, xx.id)
            }))
          }), (0, wP.jsxs)("div", {
            className: PP()("SkyblockReachLogPage", null !== sx && `Island-${sx.id}`),
            role: "tabpanel",
            children: [null !== sx && (0, wP.jsx)(nb, {
              page: sx,
              letGoShown: bx.letGoShown,
              hiddenWaters: Fx
            }), !0 === (null === sx || void 0 === sx ? void 0 : sx.awake) && null !== sx.returner && (0, wP.jsx)(qb, {
              returner: sx.returner
            }), !0 === (null === sx || void 0 === sx ? void 0 : sx.awake) && (0, wP.jsx)(bb, {
              controller: Px,
              island: sx.id
            })]
          }), (0, wP.jsx)("footer", {
            className: PP()("SkyblockReachLogFooter", null !== sx && `Island-${sx.id}`, !0 === (null === sx || void 0 === sx ? void 0 : sx.gold) && "GoldPage"),
            children: !0 === (null === sx || void 0 === sx ? void 0 : sx.gold) ? (0, wP.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: zx("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, wP.jsxs)(wP.Fragment, {
              children: [(0, wP.jsx)(Yb, {
                letGoShown: bx.letGoShown,
                haloShown: !0 === (null === sx || void 0 === sx ? void 0 : sx.fish.some((xx => xx.halo)))
              }), (0, wP.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: zx("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var Lb = gx(6869);

    function Tb(xx) {
      let {
        conversation: px,
        completedLabel: gx
      } = xx;
      return (0, wP.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, wP.jsxs)("header", {
          children: [(0, wP.jsx)("h3", {
            children: px.questName
          }), px.completed && (0, wP.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: gx
          })]
        }), px.lines.map((xx => (0, wP.jsx)(Lb.b, {
          display: xx.display
        }, xx.key)))]
      })
    }

    function Cb(xx) {
      let {
        controller: px
      } = xx;
      const {
        t: gx
      } = (0, sP.D)(), Zx = (0, aP.h)(SZ, px.getSnapshot()), Px = oP();
      if (!Zx.enabled) return null;
      const Ux = !Zx.loading && 0 === Zx.conversations.length;
      return (0, wP.jsx)(qP.b, {
        show: Zx.open,
        close: px.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, wP.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: Px,
          onKeyDown: nP,
          children: [(0, wP.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, wP.jsxs)("div", {
              children: [(0, wP.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: gx("skyblockDialogue:title")
              }), (0, wP.jsx)("p", {
                children: gx("skyblockDialogue:intro")
              })]
            }), (0, wP.jsx)(hP.m, {
              padIgnore: !0,
              onClick: px.dismiss
            })]
          }), (0, wP.jsxs)("div", {
            className: PP()("SkyblockDialogueBody", {
              SingleColumn: null !== Zx.questFocus || 0 === Zx.characters.length
            }),
            children: [null === Zx.questFocus && Zx.characters.length > 0 && (0, wP.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: Zx.characters.map((xx => (0, wP.jsx)(hP.g, {
                className: PP()("SkyblockDialogueCharacter", {
                  Selected: xx.selected
                }),
                onClick: () => {
                  px.selectCharacter(xx.id)
                },
                children: (0, wP.jsx)(zP.e, {
                  text: xx.styling
                })
              }, xx.id)))
            }), (0, wP.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== Zx.questFocus && (0, wP.jsx)(hP.g, {
                className: "SkyblockDialogueBack",
                onClick: px.showCharacters,
                children: gx("skyblockDialogue:allCharacters")
              }), Zx.loading && (0, wP.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: gx("skyblockDialogue:loading")
              }), Ux && (0, wP.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: gx(null === Zx.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), Zx.conversations.map((xx => (0, wP.jsx)(Tb, {
                conversation: xx,
                completedLabel: Zx.completedLabel
              }, xx.questId)))]
            })]
          })]
        })
      })
    }

    function Hb(xx) {
      let {
        controller: px
      } = xx;
      const gx = (0, aP.h)(EZ, px.getSnapshot()),
        {
          t: Zx
        } = (0, sP.D)(),
        Px = oP();
      return gx.enabled ? (0, wP.jsx)(qP.b, {
        show: gx.open,
        close: px.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, wP.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: Px,
          onKeyDown: nP,
          children: [(0, wP.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, wP.jsxs)("div", {
              children: [(0, wP.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: Zx("skyblockGame:autographBook")
              }), (0, wP.jsx)("p", {
                children: Zx("skyblockGame:autographBookIntro")
              })]
            }), (0, wP.jsx)(hP.m, {
              padIgnore: !0,
              onClick: px.dismiss
            })]
          }), (0, wP.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, wP.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, wP.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, wP.jsx)("strong", {
                  children: gx.total
                }), (0, wP.jsx)("span", {
                  children: Zx("skyblockGame:autographTotal")
                })]
              }), (0, wP.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, wP.jsx)("strong", {
                  children: gx.rankTotal
                }), (0, wP.jsx)("span", {
                  children: Zx("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === gx.entries.length ? (0, wP.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: Zx("skyblockGame:autographBookEmpty")
            }) : (0, wP.jsx)("ul", {
              className: "SkyblockAutographList",
              children: gx.entries.map((xx => (0, wP.jsxs)("li", {
                className: PP()("SkyblockAutograph", {
                  Ranked: null !== xx.rank
                }),
                style: null === xx.rank ? void 0 : {
                  color: xx.rank.colour
                },
                children: [null !== xx.rank && (0, wP.jsx)(GP.b, {
                  className: "SkyblockAutographRankIcon",
                  name: xx.rank.icon,
                  kit: (0, GP.c)(xx.rank.icon)
                }), (0, wP.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, wP.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: xx.name
                  }), (0, wP.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== xx.rank && (0, wP.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: xx.rank.label
                    }), (0, wP.jsx)("span", {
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
    const Bb = (0, ox.memo)((function(xx) {
        let {
          controller: px
        } = xx;
        return (0, wP.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: px.display.mountWaypoint,
          children: [(0, wP.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, wP.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, wP.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, wP.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, wP.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, wP.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      eb = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function Xb(xx) {
      return "next" === xx.phase ? "\u2192" : eb[xx.kind]
    }
    const yb = (0, ox.memo)((function(xx) {
      let {
        controller: px,
        display: gx
      } = xx;
      const Zx = (0, aP.h)(mp, px.getNotificationSnapshot()),
        [Px, Ux] = (0, ox.useState)(!1);
      return (0, aP.g)("qteStateUpdated", (xx => {
        Ux(xx.isActive)
      })), (0, wP.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (Px ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [Zx && (0, wP.jsxs)("div", {
          className: `SkyblockQuestNotification ${Zx.kind} ${Zx.phase}`,
          style: {
            "--quest-notification-duration": `${Zx.durationMs}ms`,
            ...Zx.accent && {
              "--quest-notification-accent": Zx.accent
            }
          },
          children: [(0, wP.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (Zx.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, wP.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: Xb(Zx)
            }), Zx.iconItem && (0, wP.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, wP.jsx)(fP.d, {
                itemName: Zx.iconItem,
                amount: 0
              })
            })]
          }), (0, wP.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, wP.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: Zx.title
            }), (0, wP.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, wP.jsx)(QP.e, {
                text: Zx.name
              })
            }), Zx.description && (0, wP.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, wP.jsx)(QP.e, {
                text: Zx.description
              })
            }), Zx.reward && (0, wP.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, wP.jsx)(QP.e, {
                text: Zx.reward
              })
            })]
          })]
        }, Zx.token), (null === Zx || void 0 === Zx ? void 0 : Zx.waypointNameKey) && (0, wP.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": Zx.waypointNameKey,
          "data-notification-token": Zx.token,
          ref: gx.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${Zx.token}`)]
      })
    }));

    function Db(xx) {
      const px = parseInt(xx.replace("#", ""), 16);
      return `${px>>16&255}, ${px>>8&255}, ${255&px}`
    }
    const Jb = (0, ox.memo)((function(xx) {
      let {
        controller: px
      } = xx;
      const {
        t: gx
      } = (0, sP.D)(), Zx = (0, aP.h)(qg, px.getSnapshot());
      if (!Zx) return null;
      const Px = "arrival" === Zx.phase;
      return (0, wP.jsxs)("div", {
        className: PP()("SkyblockPortalTransit", {
          Departure: !Px,
          Arrival: Px
        }),
        style: {
          "--portal-rgb": Db(Zx.colour),
          "--portal-duration": `${Zx.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, wP.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, wP.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            px.finishArrival(Zx.token)
          }
        }), (0, wP.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, wP.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !Px && (0, wP.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: gx("skyblockGame:portalTransitHeading")
          }), (0, wP.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: gx(Zx.zoneNameKey)
          })]
        })]
      }, Zx.token)
    }));

    function Qb() {
      const xx = document.querySelector(".SkyblockHudCoins"),
        px = null === xx || void 0 === xx ? void 0 : xx.getBoundingClientRect();
      return px && px.width > 0 ? {
        x: px.left + Math.min(px.width, 24) / 2,
        y: px.top + px.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function Kb(xx) {
      return {
        x: xx.left + xx.width / 2,
        y: xx.top + xx.height / 2
      }
    }

    function Wb() {
      var xx;
      const px = null === (xx = document.querySelector(".HotBar")) || void 0 === xx ? void 0 : xx.getBoundingClientRect();
      return px && px.width > 0 ? Kb(px) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function tb(xx) {
      let {
        items: px,
        origins: gx,
        target: Zx
      } = xx;
      return (0, wP.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: px.map(((xx, px) => {
          const Px = gx[px];
          return (0, wP.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${Px.x}px`,
              top: `${Px.y}px`,
              "--item-dx": Zx.x - Px.x + "px",
              "--item-dy": Zx.y - Px.y + "px",
              "--item-delay": 2e3 + 160 * px + "ms",
              "--item-flight": "700ms"
            },
            children: (0, wP.jsx)(fP.d, {
              itemName: xx.dailyRewardItemName,
              amount: 0
            })
          }, xx.dailyRewardItemName)
        }))
      })
    }

    function Ob(xx, px) {
      const gx = -Math.PI / 2 + 1.25 * (xx / (px - 1) * 2 - 1),
        Zx = 70 + xx % 3 * 22;
      return {
        x: Math.cos(gx) * Zx,
        y: Math.sin(gx) * Zx * .7
      }
    }

    function Vb(xx) {
      let {
        origin: px,
        target: gx,
        count: Zx
      } = xx;
      const Px = [];
      for (let Ux = 0; Ux < Zx; Ux++) {
        const xx = Ob(Ux, Zx);
        Px.push((0, wP.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${px.x}px`,
            top: `${px.y}px`,
            "--coin-bx": `${xx.x}px`,
            "--coin-by": `${xx.y}px`,
            "--coin-dx": gx.x - px.x + "px",
            "--coin-dy": gx.y - px.y + "px",
            "--coin-delay": `${Cg(Ux,Zx)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, wP.jsx)(fP.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, Ux))
      }
      return (0, wP.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: Px
      })
    }

    function Mb(xx) {
      let {
        day: px
      } = xx;
      const gx = Lx[px - 1];
      return (0, wP.jsxs)(wP.Fragment, {
        children: [(0, wP.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, wP.jsx)(fP.d, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, kP.e)(gx.dailyRewardCoins)]
        }), gx.dailyRewardItems.map((xx => (0, wP.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, wP.jsx)(fP.d, {
            itemName: xx.dailyRewardItemName,
            amount: 0
          }), "\xd7", xx.dailyRewardItemAmount]
        }, xx.dailyRewardItemName)))]
      })
    }

    function Gb(xx) {
      let {
        day: px
      } = xx;
      const gx = Cx(px);
      return (0, wP.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: Lx.map(((xx, Zx) => {
          const Px = Zx + 1;
          return (0, wP.jsxs)("li", {
            className: PP()("SkyblockDailyRewardTile", {
              Claimed: Px < px && Px !== gx,
              Today: Px === px,
              Tomorrow: Px === gx,
              Jackpot: Px === Tx
            }),
            children: [(0, wP.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: Px
            }), (0, wP.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, wP.jsx)(fP.d, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, kP.e)(xx.dailyRewardCoins)]
            }), xx.dailyRewardItems.map((xx => (0, wP.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, wP.jsx)(fP.d, {
                itemName: xx.dailyRewardItemName,
                amount: 0
              }), "\xd7", xx.dailyRewardItemAmount]
            }, xx.dailyRewardItemName)))]
          }, Px)
        }))
      })
    }

    function Sb(xx) {
      let {
        view: px
      } = xx;
      const {
        t: gx
      } = (0, sP.D)(), Zx = (0, ox.useRef)(null), Px = (0, ox.useRef)(null), [Ux, bx] = (0, ox.useState)(null);
      (0, ox.useLayoutEffect)((() => {
        var xx;
        const px = null === (xx = Zx.current) || void 0 === xx ? void 0 : xx.getBoundingClientRect();
        if (px) {
          var gx, Ux;
          const xx = Array.from(null !== (gx = null === (Ux = Px.current) || void 0 === Ux ? void 0 : Ux.children) && void 0 !== gx ? gx : [], (xx => Kb(xx.getBoundingClientRect())));
          bx({
            origin: Kb(px),
            target: Qb(),
            itemOrigins: xx,
            itemTarget: Wb()
          })
        }
      }), []);
      const Fx = Cx(px.day),
        fx = function(xx, px) {
          const [gx, Zx] = (0, ox.useState)((() => (0, yp.e)() ? xx : 0));
          return (0, ox.useEffect)((() => {
            if ((0, yp.e)()) return;
            const gx = performance.now();
            let Px = 0;
            const Ux = bx => {
              const Fx = Math.min(Math.max((bx - gx) / px, 0), 1);
              Zx(Math.round(xx * (1 - (1 - Fx) ** 3))), Fx < 1 && (Px = requestAnimationFrame(Ux))
            };
            return Px = requestAnimationFrame(Ux), () => {
              cancelAnimationFrame(Px)
            }
          }), [xx, px]), gx
        }(px.coins, 450);
      return (0, wP.jsxs)("div", {
        className: PP()("SkyblockDailyReward", {
          Jackpot: px.day === Tx
        }),
        style: {
          "--daily-duration": `${px.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, wP.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, wP.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, wP.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, wP.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: gx("skyblockGame:dailyRewardTitle")
            }), (0, wP.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: gx("skyblockGame:dailyRewardDay", {
                day: String(px.day)
              })
            })]
          }), (0, wP.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: Zx,
            children: [(0, wP.jsx)(fP.d, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, wP.jsxs)("span", {
              children: ["+", (0, kP.e)(fx)]
            })]
          }), px.items.length > 0 && (0, wP.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: Px,
            children: px.items.map((xx => (0, wP.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, wP.jsx)(fP.d, {
                itemName: xx.dailyRewardItemName,
                amount: 0
              }), "\xd7", xx.dailyRewardItemAmount]
            }, xx.dailyRewardItemName)))
          }), (0, wP.jsx)(Gb, {
            day: px.day
          }), (0, wP.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [gx("skyblockGame:dailyRewardComeBack"), (0, wP.jsx)(Mb, {
              day: Fx
            })]
          })]
        }), null !== Ux && (0, wP.jsx)(Vb, {
          origin: Ux.origin,
          target: Ux.target,
          count: px.flyingCoins
        }), null !== Ux && Ux.itemOrigins.length === px.items.length && (0, wP.jsx)(tb, {
          items: px.items,
          origins: Ux.itemOrigins,
          target: Ux.itemTarget
        })]
      })
    }
    const ub = (0, ox.memo)((function(xx) {
        let {
          controller: px
        } = xx;
        const gx = (0, aP.h)(og, px.getSnapshot());
        return gx ? (0, wP.jsx)(Sb, {
          view: gx
        }, gx.token) : null
      })),
      ib = "Gold Coin";

    function rb(xx) {
      return 650 + 220 * xx
    }

    function mb(xx) {
      return {
        "--letter-delay": `${rb(xx)}ms`,
        "--letter-land": `${rb(xx)+300}ms`
      }
    }

    function Eb(xx) {
      let {
        letterCount: px
      } = xx;
      return (0, wP.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, wP.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, wP.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, wP.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: px
        }, ((xx, px) => (0, wP.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: mb(px),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, px)))]
      })
    }

    function jb(xx) {
      var px, gx, Zx;
      let {
        letter: Px,
        index: Ux
      } = xx;
      const {
        t: bx
      } = (0, sP.D)(), Fx = null !== (px = null === (gx = Px.items[0]) || void 0 === gx ? void 0 : gx.itemName) && void 0 !== px ? px : ib;
      return (0, wP.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: mb(Ux),
        children: [(0, wP.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, wP.jsx)(fP.d, {
            itemName: Fx,
            amount: 0
          })
        }), (0, wP.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: bx(Px.reasonKey, null !== (Zx = Px.reasonParams) && void 0 !== Zx ? Zx : void 0)
        }), (0, wP.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [Px.coins > 0 && (0, wP.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, wP.jsx)(fP.d, {
              itemName: ib,
              amount: 0
            }), "+", (0, kP.e)(Px.coins)]
          }), Px.items.map(((xx, px) => (0, wP.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, wP.jsx)(fP.d, {
              itemName: xx.itemName,
              amount: 0
            }), xx.label, " \xd7", xx.amount]
          }, px)))]
        })]
      })
    }

    function Rb(xx) {
      let {
        view: px
      } = xx;
      const {
        t: gx
      } = (0, sP.D)();
      return (0, wP.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${px.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${rb(px.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, wP.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, wP.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, wP.jsx)(Eb, {
              letterCount: px.letters.length
            }), (0, wP.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: gx("skyblockGame:mailboxTitle")
            })]
          }), (0, wP.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: px.letters.map(((xx, px) => (0, wP.jsx)(jb, {
              letter: xx,
              index: px
            }, px)))
          }), px.more > 0 && (0, wP.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: gx("skyblockGame:mailboxMore", {
              count: String(px.more)
            })
          })]
        })
      })
    }
    const Ab = (0, ox.memo)((function(xx) {
      let {
        controller: px
      } = xx;
      const gx = (0, aP.h)(Bg, px.getSnapshot());
      return gx ? (0, wP.jsx)(Rb, {
        view: gx
      }, gx.token) : null
    }));

    function xF(xx) {
      let {
        controller: px
      } = xx;
      const {
        t: gx
      } = (0, sP.D)(), Zx = (0, aP.h)(YZ, px.getSnapshot());
      if (null === Zx) return null;
      const Px = Zx.fullSet ? "empty" === Zx.fuelState ? {
        text: gx("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: gx("skyblockGame:magmawardHudFullSet", {
          worn: String(Zx.wornCount)
        }),
        tone: "partial"
      };
      return (0, wP.jsx)(bP.g, {
        placement: "statBars",
        children: (0, wP.jsxs)("div", {
          className: PP()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${Zx.fuelState}`, {
            "SkyblockMagmawardHud-partial": !Zx.fullSet,
            "SkyblockMagmawardHud-armed": Zx.fullSet && "empty" !== Zx.fuelState
          }),
          children: [null !== Zx.flare && (0, wP.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${Zx.flare}`
          }, `flare:${Zx.flareToken}`), (0, wP.jsx)("div", {
            className: PP()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: Zx.setLit
            }),
            children: Zx.pieces.map(((xx, px) => (0, wP.jsx)("div", {
              className: PP()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: xx.worn,
                SkyblockMagmawardPieceJustWorn: xx.justWorn
              }),
              children: (0, wP.jsx)(fP.d, {
                itemName: xx.itemName,
                amount: 0
              })
            }, `${px}:${xx.wornToken}`)))
          }, `pieces:${Zx.setLitToken}`), (0, wP.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, wP.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, wP.jsxs)("div", {
              className: PP()("SkyblockMagmawardFuelCounter", Zx.pulse && `SkyblockMagmawardFuelCounter-${Zx.pulse}`),
              children: [(0, wP.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, wP.jsx)(fP.d, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, wP.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: Zx.fuel
              })]
            }, `counter:${Zx.pulseToken}`), "burn" === Zx.pulse && (0, wP.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${Zx.pulseToken}`)]
          }), Px && (0, wP.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${Px.tone} SmallTextBold`,
            children: Px.text
          })]
        })
      })
    }

    function pF(xx) {
      let {
        controller: px
      } = xx;
      const {
        t: gx,
        selectedLanguage: Zx
      } = (0, sP.D)(), Px = (0, aP.h)(hZ, px.getSnapshot());
      return null === Px ? null : (0, wP.jsx)(bP.g, {
        placement: "statBars",
        children: (0, wP.jsxs)("div", {
          className: PP()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: Px.inRange
          }),
          style: {
            "--glowtide-colour": Px.colour
          },
          "aria-label": gx("skyblockGame:glowtideChipLabel"),
          children: [(0, wP.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), Px.inRange ? (0, wP.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: gx("skyblockGame:glowtideChipInRange")
          }, `call:${Px.inRangeToken}`) : (0, wP.jsxs)(wP.Fragment, {
            children: [(0, wP.jsx)("div", {
              ref: px.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, wP.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: gx("skyblockGame:waypointDistance", {
                distance: qx(Px.distance, Zx.code)
              })
            })]
          })]
        })
      })
    }

    function gF(xx) {
      let {
        controller: px
      } = xx;
      const {
        t: gx
      } = (0, sP.D)(), Zx = (0, aP.h)(oZ, px.getSnapshot());
      return null === Zx ? null : (0, wP.jsx)(bP.g, {
        placement: "statBars",
        children: (0, wP.jsxs)("div", {
          className: PP()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: Zx.full
          }),
          "aria-label": gx("skyblockGame:glowMeterLabel", {
            fill: String(Zx.fill),
            capacity: String(Zx.capacity)
          }),
          children: [Zx.burst && (0, wP.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${Zx.burstToken}`), (0, wP.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, wP.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${Zx.ratio})`
              }
            }), Zx.gained && (0, wP.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${Zx.gainToken}`), Zx.full && Array.from({
              length: 5
            }, ((xx, px) => (0, wP.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, px)))]
          }), Zx.full && Zx.rares.map((xx => (0, wP.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, wP.jsx)(fP.d, {
              itemName: xx,
              amount: 0
            })
          }, xx))), Zx.ready && (0, wP.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, wP.jsx)("span", {
              children: gx("skyblockGame:glowMeterReady")
            })
          }, `ready:${Zx.fullToken}`)]
        })
      })
    }

    function ZF(xx) {
      let {
        controller: px
      } = xx;
      const {
        t: gx
      } = (0, sP.D)(), Zx = (0, aP.h)(TZ, px.getSnapshot());
      if (null === Zx) return null;
      const Px = "waiting" === Zx.phase,
        Ux = {
          animationDuration: `${Zx.waitMs}ms`,
          animationDelay: -Zx.elapsedMs + "ms"
        },
        bx = Px ? void 0 : {
          animationDuration: `${Zx.waitMs}ms`
        };
      return (0, wP.jsxs)("div", {
        className: Px ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [Px && (0, wP.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((xx, px) => (0, wP.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, px))), (0, wP.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: Ux
          }), (0, wP.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, wP.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, wP.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: Ux
            })]
          }), (0, wP.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, wP.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: bx,
          children: gx(Zx.line)
        }, Zx.lineIndex)]
      }, Zx.token)
    }

    function PF(xx) {
      let {
        chart: px,
        showHere: gx,
        className: Zx
      } = xx;
      return (0, wP.jsx)("div", {
        className: PP()("SkyblockTideChartGrid", Zx, null !== px.pictureName && "Complete"),
        "aria-hidden": "true",
        children: px.cells.map(((xx, Zx) => {
          const Px = 0 !== (px.pulseCells & 1 << Zx),
            Ux = px.castCell === Zx;
          return (0, wP.jsx)("span", {
            className: PP()("SkyblockTideChartCell", `Cell-${xx}`, Px && "Pulse", Ux && "Cast", gx && px.hereCell === Zx && "Here")
          }, `${Zx}:${Px?`p${px.pulseToken}`:""}:${Ux?`c${px.castToken}`:""}`)
        }))
      })
    }

    function UF(xx) {
      let {
        controller: px
      } = xx;
      const gx = (0, aP.h)(HZ, px.getSnapshot()),
        {
          t: Zx
        } = (0, sP.D)(),
        Px = gx.chip;
      if (!gx.enabled || null === Px) return null;
      const Ux = Zx("skyblockGame:tideChartsChipLabel", {
        island: Px.islandName,
        lit: String(Px.lit),
        ink: String(Px.ink)
      });
      return (0, wP.jsx)(bP.g, {
        placement: "statBars",
        children: (0, wP.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: PP()("SkyblockTideChartsChip", gx.open && "Open", null !== Px.pictureName && "Complete"),
          "aria-label": Ux,
          title: Ux,
          onMouseDown: xx => {
            xx.preventDefault()
          },
          onClick: px.toggle,
          children: [(0, wP.jsx)(PF, {
            chart: Px,
            showHere: !1,
            className: "Mini"
          }), (0, wP.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [Px.lit, "/", Px.ink]
          })]
        })
      })
    }

    function bF(xx) {
      let {
        controller: px
      } = xx;
      const gx = (0, aP.h)(HZ, px.getSnapshot()),
        {
          t: Zx
        } = (0, sP.D)(),
        Px = oP(),
        Ux = gx.card;
      return gx.enabled && null !== Ux ? (0, wP.jsx)(qP.b, {
        show: gx.open,
        close: px.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, wP.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: Px,
          onKeyDown: nP,
          children: [(0, wP.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, wP.jsxs)("div", {
              children: [(0, wP.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: Zx("skyblockGame:tideChartsTitle")
              }), (0, wP.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: Zx("skyblockGame:tideChartsIntro")
              })]
            }), (0, wP.jsx)(hP.m, {
              padIgnore: !0,
              ariaLabel: Zx("skyblockGame:tideChartsClose"),
              onClick: px.dismiss
            })]
          }), gx.tabs.length > 1 && (0, wP.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": Zx("skyblockGame:tideChartsIslands"),
            children: gx.tabs.map((xx => (0, wP.jsx)("button", {
              type: "button",
              className: PP()("SkyblockTideChartsTab", xx.selected && "Selected"),
              "aria-pressed": xx.selected,
              onClick: () => {
                px.Cw(xx.island)
              },
              children: xx.name
            }, xx.island)))
          }), (0, wP.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, wP.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": Ux.gridLabel,
              children: (0, wP.jsx)(PF, {
                chart: Ux,
                showHere: !0,
                className: "Large"
              })
            }), (0, wP.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, wP.jsx)("h3", {
                children: Ux.islandName
              }), (0, wP.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: Ux.litText
              }), null === Ux.pictureName ? (0, wP.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: Zx("skyblockGame:tideChartsPictureHidden")
              }) : (0, wP.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: Zx("skyblockGame:tideChartsPictureRevealed", {
                  picture: Ux.pictureName
                })
              }, Ux.pictureName), (0, wP.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, wP.jsxs)("li", {
                  children: [(0, wP.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), Zx("skyblockGame:tideChartsLegendLit")]
                }), (0, wP.jsxs)("li", {
                  children: [(0, wP.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), Zx("skyblockGame:tideChartsLegendClear")]
                }), null !== Ux.hereCell && (0, wP.jsxs)("li", {
                  children: [(0, wP.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), Zx("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, wP.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, wP.jsx)("span", {
                  children: gx.turnsText
                }), (0, wP.jsx)("span", {
                  children: gx.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function FF(xx) {
      var px;
      let {
        controller: gx
      } = xx;
      const {
        selectedLanguage: Zx
      } = (0, sP.D)(), Px = Zx.code;
      (0, ox.useEffect)((() => {
        gx.setTranslator(((xx, px) => (0, sP.z)(Px, xx, px)), Px, ((xx, px) => (0, sP.w)(Px, xx, px)))
      }), [gx, Px]);
      const Ux = (0, aP.h)(kx, gx.map.getSnapshot()),
        {
          openInGameMenuName: bx
        } = (0, UP.p)(["openInGameMenuName"]);
      return (0, wP.jsxs)(wP.Fragment, {
        children: [(0, wP.jsx)(yb, {
          controller: gx.quests,
          display: gx.navigation.display
        }), Ux.enabled && !bx && (0, wP.jsx)(yP, {
          controller: gx.navigation
        }), (0, wP.jsx)(NP, {
          controller: gx,
          minimap: Ux.enabled && (null === (px = Ux.presentation) || void 0 === px ? void 0 : px.minimap) && (0, wP.jsx)(XP, {
            view: Ux.presentation.minimap,
            navigation: gx.navigation,
            controller: gx.map
          }),
          children: (0, wP.jsx)(MP, {
            controller: gx.quests,
            surface: "hud"
          })
        }), (0, wP.jsx)(Bb, {
          controller: gx.navigation
        }), (0, wP.jsx)(Jb, {
          controller: gx.portalTransit
        }), (0, wP.jsx)(ub, {
          controller: gx.dailyReward
        }), (0, wP.jsx)(Ab, {
          controller: gx.mailbox
        }), (0, wP.jsx)(xF, {
          controller: gx.magmaward
        }), (0, wP.jsx)(pF, {
          controller: gx.glowtide
        }), (0, wP.jsx)(uU, {
          controller: gx.passage
        }), (0, wP.jsx)(UF, {
          controller: gx.tideCharts
        }), (0, wP.jsx)(gF, {
          controller: gx.glowMeter
        }), (0, wP.jsx)(Zb, {
          controller: gx.reachLog
        }), (0, wP.jsx)(ZF, {
          controller: gx.hushWait
        }), (0, wP.jsx)(AU, {
          controller: gx.lampLight
        }), (0, wP.jsx)(DP, {
          controller: gx.skills,
          surface: "hud"
        })]
      })
    }

    function fF(xx) {
      let {
        controller: px
      } = xx;
      return (0, wP.jsxs)(wP.Fragment, {
        children: [(0, wP.jsx)(eP, {
          controller: px.map,
          navigation: px.navigation
        }), (0, wP.jsx)(DP, {
          controller: px.skills,
          surface: "menu"
        }), (0, wP.jsx)(MP, {
          controller: px.quests,
          surface: "menu"
        }), (0, wP.jsx)(hU, {
          controller: px.dungeons
        }), (0, wP.jsx)(LU, {
          controller: px.collections
        }), (0, wP.jsx)(HU, {
          controller: px.questGraph
        }), (0, wP.jsx)(DU, {
          controller: px.forge
        }), (0, wP.jsx)(GU, {
          controller: px.smuggler
        }), (0, wP.jsx)(pb, {
          controller: px.keepersChair,
          lampLight: px.lampLight
        }), (0, wP.jsx)(ob, {
          controller: px.reachLog,
          regulars: px.regulars,
          hiddenWaters: px.hiddenWaters
        }), (0, wP.jsx)(Fb, {
          controller: px.regulars
        }), (0, wP.jsx)(rU, {
          controller: px.passage
        }), (0, wP.jsx)(bF, {
          controller: px.tideCharts
        }), (0, wP.jsx)(Cb, {
          controller: px.dialogue
        }), (0, wP.jsx)(Hb, {
          controller: px.autographs
        })]
      })
    }
    var zF = gx(39782);
    const kF = Wg + ug;

    function sF(xx, px) {
      const gx = [{
        sound: "rpgKnifeSlice1",
        beat: Wg,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: Wg,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: Wg,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: Wg,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: Wg,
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
        Cw: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: kF + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        Cw: !0,
        beat: kF + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: kF + 60,
        lead: 180,
        volume: .5 + .06 * xx,
        rate: .82 + .07 * xx
      }];
      return xx >= 4 && gx.push({
        sound: "exp_levelup",
        beat: kF + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), px && gx.push({
        sound: "trumpetFlare",
        beat: kF + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), gx.push({
        sound: "harp_pling",
        beat: tg,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), gx
    }
    class aF {
      constructor(xx) {
        this.deps = xx, this.pending = new Map, this.localHook = null
      }
      hookWaiting(xx, px) {
        this.pending.delete(xx);
        const gx = this.deps.now();
        if (null === px) {
          var Zx;
          if ((null === (Zx = this.localHook) || void 0 === Zx ? void 0 : Zx.hookId) === xx) {
            const xx = gx >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(xx)
          }
          return
        }
        const Px = gx + px;
        this.settle(xx, Px) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(xx, {
          untilMs: gx + 1e3,
          biteAtMs: Px
        }))
      }
      getLocalHook() {
        var xx, px;
        return null !== (xx = null === (px = this.localHook) || void 0 === px ? void 0 : px.hookId) && void 0 !== xx ? xx : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const xx = this.deps.now();
        for (const [px, {
            untilMs: gx,
            biteAtMs: Zx
          }] of this.pending)(this.settle(px, Zx) || xx > gx) && this.pending.delete(px)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(xx, px) {
        const gx = this.deps.getLineOwner(xx);
        if (null === gx) return !1;
        if (!this.deps.isLocalPlayer(gx)) return !0;
        if (this.localHook = {
            hookId: xx,
            biteAtMs: px
          }, !this.deps.isHushWaiting()) {
          const [px, gx] = this.deps.getHookPosition(xx);
          this.deps.onCastLanded(px, gx)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var wF = gx(3595);
    const NF = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      lF = {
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
    class IF {
      constructor(xx) {
        this.deps = xx, this.tell = null
      }
      receiveTell(xx) {
        let {
          biteTellTier: px
        } = xx;
        this.tell = {
          tier: px,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(xx) {
        const px = this.tell;
        if (this.tell = null, !xx) return;
        const gx = null !== px && this.deps.now() - px.atMs <= 3e3 ? px.tier : 0;
        this.deps.vibrate(NF[gx])
      }
      burstAtHook() {
        const xx = this.tell,
          px = this.deps.getLocalHookPosition();
        null === xx || xx.burst || null === px || (xx.burst = !0, this.deps.playParticles(function(xx, px) {
          let [gx, Zx, Px] = px;
          const {
            count: Ux,
            rise: bx,
            colour: Fx
          } = lF[xx], [fx, zx, kx] = Fx;
          return {
            texture: "glint",
            pos1: [gx - .3, Zx, Px - .3],
            pos2: [gx + .3, Zx + .2, Px + .3],
            dir1: [-.6, bx, -.6],
            dir2: [.6, 1.4 * bx, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: Ux,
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
              minColor: [fx, zx, kx, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [fx, zx, kx, 0],
              maxColor: [fx, zx, kx, 0]
            }],
            blendMode: wF.g.Add,
            hideDist: 48
          }
        }(xx.tier, px)))
      }
    }
    var cF = gx(1480),
      vF = gx(2411),
      dF = gx(47),
      YF = gx(42369),
      qF = gx(909);
    const hF = qF.f.hc * qF.f.playerEyeToHeightRatio;
    class nF {
      constructor(xx) {
        this.host = xx, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      Ls(xx) {
        this.lava = xx, this.nextUpdateAt = 0
      }
      Hs() {
        var xx;
        const px = this.host.now();
        if (px < this.nextUpdateAt) return;
        this.nextUpdateAt = px + 250;
        const gx = this.host.playerPosition(),
          Zx = gx && this.findNearest([gx[0], gx[1] + hF, gx[2]]);
        if (!Zx || Zx.distance >= 40) return void this.stop();
        const Px = .5 * Math.min(1, (40 - Zx.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(Px) : this.loop = this.host.play("lavaFlow", Px, Zx.position, 40 + hF, 9, !0), null === (xx = this.loop) || void 0 === xx || xx.setPosition(Zx.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var xx;
        null === (xx = this.loop) || void 0 === xx || xx.stop(), this.loop = null
      }
      findNearest(xx) {
        let px = -1,
          gx = 1 / 0;
        for (let Zx = 0; Zx < this.lava.length; Zx += 3) {
          const Px = this.lava[Zx] - xx[0],
            Ux = this.lava[Zx + 1] - xx[1],
            bx = this.lava[Zx + 2] - xx[2],
            Fx = Px * Px + Ux * Ux + bx * bx;
          Fx < gx && (gx = Fx, px = Zx)
        }
        return px < 0 ? null : {
          position: [this.lava[px], this.lava[px + 1], this.lava[px + 2]],
          distance: Math.sqrt(gx)
        }
      }
    }
    var oF = gx(2547),
      LF = gx(42374);
    const TF = {
      "Grey Portal": "Gray"
    };
    for (const DF of ax._c) TF[`${DF} Portal`] = DF;
    const CF = Object.keys(TF),
      HF = Object.fromEntries(CF.map((xx => [xx, (0, ax.R)(ax.I[`${(0,ax.Ke)(TF[xx])}Team`])])));
    Object.fromEntries(CF.map((xx => [xx, ax.I[`${(0,ax.Ke)(TF[xx])}UiText`]])));
    class BF {
      constructor(xx, px) {
        this.presentation = xx, this.portal = px, this.unlocked = void 0
      }
      Ls(xx) {
        const px = !1 === this.unlocked && xx;
        this.unlocked = xx, this.Hs();
        const {
          min: gx,
          max: Zx,
          unlockedBlock: Px
        } = this.portal;
        if (px && this.presentation.hasChunk(...gx)) {
          const [xx, px, Ux] = HF[Px];
          this.presentation.playParticles({
            pos1: [...gx],
            pos2: Zx.map((xx => xx + 1)),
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
              minColor: [xx, px, Ux, 1],
              maxColor: [Math.min(255, xx + 55), Math.min(255, px + 55), Math.min(255, Ux + 90), 1]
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
      Hs() {
        var xx;
        const px = this.unlocked ? this.portal.unlockedBlock : null !== (xx = this.portal.lockedBlock) && void 0 !== xx ? xx : "Light Gray Portal",
          {
            min: gx,
            max: Zx
          } = this.portal;
        for (let Px = gx[0]; Px <= Zx[0]; Px++)
          for (let xx = gx[1]; xx <= Zx[1]; xx++)
            for (let Ux = gx[2]; Ux <= Zx[2]; Ux++) this.presentation.hasChunk(Px, xx, Ux) && this.presentation.rY(Px, xx, Ux) !== px && this.presentation.Zc(Px, xx, Ux, px)
      }
    }
    var eF = gx(42243);
    gx(42228);
    const XF = {
        farming_1: {
          raises: xx => "NPC" === xx.type && "chef" === xx.variation,
          rise: .4
        },
        fishing_1: {
          raises: xx => "Draugr Warper" === xx.type,
          rise: .4
        }
      },
      yF = (xx, px, gx, Zx) => {
        let {
          localPlayerId: Ux
        } = Zx;
        const bx = new gP({
          translate: (xx, px) => (0, sP.z)(cF.g.get().getCurrentLanguageCode(), xx, px),
          translateWithIcons: (xx, px) => (0, sP.w)(cF.g.get().getCurrentLanguageCode(), xx, px),
          setMenuOpen: xx => {
            xx ? (0, ix.G)() : (0, ix.p)()
          },
          dismissMenu: ix.t,
          publishSkills: xx => {
            rx.m.Ak(Mp, xx, !0)
          },
          publishQuests: xx => {
            rx.m.Ak(rp, xx, !0)
          },
          publishQuestNotification: xx => {
            rx.m.Ak(mp, xx, !0)
          },
          publishDungeons: xx => {
            rx.m.Ak(Rp, xx, !0)
          },
          publishCollections: xx => {
            rx.m.Ak(dg, xx, !0)
          },
          publishMap: xx => {
            rx.m.Ak(kx, xx, !0)
          },
          publishHud: xx => {
            rx.m.Ak(AZ, xx, !0)
          },
          publishPortalTransit: xx => {
            rx.m.Ak(qg, xx, !0)
          },
          isLoadingScreenUp: () => UP.e.get("loadingOverlayVisible"),
          publishDailyReward: xx => {
            rx.m.Ak(og, xx, !0)
          },
          publishMailbox: xx => {
            rx.m.Ak(Bg, xx, !0)
          },
          publishQuestGraph: xx => {
            rx.m.Ak(Xg, xx, !0)
          },
          publishForge: xx => {
            rx.m.Ak(Ag, xx, !0)
          },
          publishSmuggler: xx => {
            rx.m.Ak(gZ, xx, !0)
          },
          publishKeepersChair: xx => {
            rx.m.Ak(kZ, xx, !0)
          },
          publishReachLog: xx => {
            rx.m.Ak(aZ, xx, !0)
          },
          publishLampLight: xx => {
            rx.m.Ak(vZ, xx, !0)
          },
          publishMagmaward: xx => {
            rx.m.Ak(YZ, xx, !0)
          },
          publishGlowtide: xx => {
            rx.m.Ak(hZ, xx, !0)
          },
          publishGlowMeter: xx => {
            rx.m.Ak(oZ, xx, !0)
          },
          publishHushWait: xx => {
            rx.m.Ak(TZ, xx, !0)
          },
          publishPassage: xx => {
            rx.m.Ak(UZ, xx, !0)
          },
          publishTideCharts: xx => {
            rx.m.Ak(HZ, xx, !0)
          },
          publishRegulars: xx => {
            rx.m.Ak(KZ, xx, !0)
          },
          publishHiddenWaters: xx => {
            rx.m.Ak(MZ, xx, !0)
          },
          publishDialogue: xx => {
            rx.m.Ak(SZ, xx, !0)
          },
          publishAutographs: xx => {
            rx.m.Ak(EZ, xx, !0)
          },
          onDailyRewardStarted: xx => {
            ex.playSound(Ux, xx.day === Tx ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (xx, px) => {
            ex.playSound(Ux, "exp_collect", .35, 1 + .6 * xx / (px - 1)), rx.m.Ak(Lg, xx === px - 1)
          },
          onDailyRewardItemLanded: xx => {
            ex.playSound(Ux, "pickUp", .6, 1 + .15 * xx)
          },
          onMailboxStarted: () => {
            ex.playSound(Ux, "rpgMetalClick", .6, 1), ex.playSound(Ux, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            ex.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: dF.g,
          requestTracking: xx => {
            ex.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: xx
            })
          },
          requestDungeonEnter: (xx, px) => {
            ex.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: xx,
              dungeonEnterDifficulty: px
            })
          },
          requestQuestJump: xx => {
            ex.sendMessageToServer(yx, {
              devQuestsAction: "jump",
              devQuestsQuestId: xx
            })
          },
          requestQuestArrive: (xx, px) => {
            ex.sendMessageToServer(yx, {
              devQuestsAction: "arrive",
              devQuestsQuestId: xx,
              devQuestsCompletes: px
            })
          },
          requestForge: xx => {
            let {
              blade: px,
              guard: gx,
              handle: Zx
            } = xx;
            ex.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: px,
              forgeGuard: gx,
              forgeHandle: Zx
            })
          },
          requestDialogue: () => {
            ex.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (xx, px) => {
            ex.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: xx,
              smugglerSlot: px
            })
          },
          requestKeepersChairAim: xx => {
            ex.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: xx
            })
          },
          requestReachLogOpen: () => {
            ex.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: xx => {
            ex.sendMessageToServer("skyblockLampLightCommand", xx)
          },
          requestTravel: xx => {
            ex.sendMessageToServer("skyblockMapTravel", xx)
          }
        });
        let Fx, fx, zx, sx, wx, Nx, dx, Yx, qx, hx, Lx, Cx, Bx, ex, Xx = null;
        const Dx = XF[null !== gx && void 0 !== gx ? gx : ""],
          Wx = (xx, px) => {
            null !== Dx && void 0 !== Dx && Dx.raises(px) && ex.setNametagOffset(xx, Dx.rise)
          },
          Vx = new IF({
            getLocalHookPosition: () => {
              const xx = Mx.getLocalHook();
              return null !== xx && ex.checkValid(xx) ? ex.Qq(xx) : null
            },
            playParticles: xx => {
              ex.playParticleEffect(xx)
            },
            vibrate: xx => {
              mx.e.play("fishBite", xx)
            },
            now: () => performance.now()
          }),
          Mx = new aF({
            getLineOwner: xx => ex.checkValid(xx) ? ex.getLineOwner(xx) : null,
            isLocalPlayer: xx => ex.isLocalPlayer(xx),
            getHookPosition: xx => {
              const [px, , gx] = ex.Qq(xx);
              return [px, gx]
            },
            isHushWaiting: () => {
              var xx;
              return "waiting" === (null === (xx = bx.hushWait.getSnapshot()) || void 0 === xx ? void 0 : xx.phase)
            },
            onCastLanded: (xx, px) => {
              bx.tideCharts.castLanded(xx, px)
            },
            onLocalHookSettled: () => {
              Vx.onLocalHookSettled()
            },
            onLocalWaitEnded: xx => {
              Vx.onLocalWaitEnded(xx)
            },
            now: () => performance.now()
          }),
          Ex = new nF({
            now: () => performance.now(),
            playerPosition: () => ex.checkValid(Ux) ? ex.Qq(Ux) : null,
            play: (xx, px, gx, Zx, Px, bx) => ex.playSound(Ux, xx, px, 1, {
              Jx: gx,
              maxHearDist: Zx,
              refDistance: Px
            }, bx)
          }),
          jx = new Map;
        let Rx;
        return {
          plugins: {
            lavaParticles: (0, ux.c)(Ux, (() => !Ex.listsLava))
          },
          onCreate: xx => {
            ex = xx, Xx = new LF.SkyblockEntityFacing(xx, Dx ? Wx : null), bx.portalTransit.resumeArrival(null !== gx && void 0 !== gx ? gx : null), (null !== gx && void 0 !== gx ? gx : Px) === Px && (Rx = rx.m.subscribe("toggleMenu", (xx => {
              "inventory|Workbench" === xx && "cross_to_hub" === bx.quests.getTrackedQuestId() && ex.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [Zx, Px] of Object.entries(null !== (px = Jx[null !== gx && void 0 !== gx ? gx : ""]) && void 0 !== px ? px : {})) {
              var px;
              jx.set(Zx, new BF({
                hasChunk: (px, gx, Zx) => xx.isBlockInLoadedChunk(px, gx, Zx),
                rY: (px, gx, Zx) => xx.blockIdToBlockName(xx.getBlockId(px, gx, Zx)),
                Zc: (px, gx, Zx, Px) => {
                  xx.Zc(px, gx, Zx, Px)
                },
                playParticles: px => {
                  xx.playParticleEffect(px)
                }
              }, Px))
            }
            Bx = (0, oF.c)((xx => (0, Tp.h)(xx) ? (0, Tp.d)(xx) : null)), bx.resolveItemName = (px, gx) => {
              const Zx = xx.getItemStat(Ux, px, "displayName");
              return Zx && "object" === typeof Zx && "translationKey" in Zx ? gx(Zx.translationKey, (0, sP.s)(Zx.params, vF.b.shown)) : "string" === typeof Zx ? gx(Zx) : px
            }, bx.quests.notifications.onShown = xx => {
              "quest" === xx ? ex.playSound(Ux, "magicAccent1", 1, 1) : "skillLevel" === xx ? ex.playSound(Ux, "magicAccent1", 1, .6) : "landmark" === xx ? ex.playSound(Ux, "trumpetFlare", 1, .6) : "npcNote" === xx ? ex.playSound(Ux, "magicAccent2", .8, 1.1) : "started" === xx ? ex.playSound(Ux, (0, zF.g)("bigDrumSwish"), 1, 1) : ex.playSound(Ux, (0, zF.g)("rpgHandleSmallLeather"), 1, 1)
            }, bx.forge.onPartSelected = () => {
              ex.playSound(Ux, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, bx.forge.onOpened = () => {
              ! function(xx) {
                xx.preloadSounds(sF(4, !0).map((xx => xx.sound)))
              }(xx)
            }, bx.forge.onForgeStarted = (px, gx, Zx) => function(xx, px, gx, Zx, Px) {
              const Ux = [],
                bx = [],
                Fx = gx => {
                  const Zx = xx.playSound(px, gx.Cw ? (0, zF.g)(gx.sound) : gx.sound, gx.volume, gx.rate);
                  Zx && (bx.push(Zx), void 0 !== gx.cutAfter && Ux.push(setTimeout((() => {
                    Zx.fade(Zx.getVolume(), 0, 300)
                  }), gx.cutAfter)))
                };
              for (const fx of sF(gx, Zx)) Px ? Ux.push(setTimeout((() => {
                Fx(fx)
              }), Math.max(0, fx.beat - fx.lead / fx.rate))) : fx.beat !== Wg && "magicAccent2" !== fx.sound && "trumpetFlare" !== fx.sound || Fx(fx);
              return () => {
                for (const xx of Ux) clearTimeout(xx);
                for (const xx of bx) xx.fade(xx.getVolume(), 0, 120)
              }
            }(xx, Ux, px, gx, Zx), bx.smuggler.onBought = () => {
              (0, YF.d)(ex, Ux)
            }, bx.compass.register(new lx(bx.map, !0)), bx.compass.register(new lx(bx.map, !1)), bx.compass.register(new cx(bx.map)), bx.compass.register(new vx((() => bx.quests.getSnapshot().compassTarget)));
            for (const gx of ["enemy", "npc"]) bx.compass.register(new Ix(bx.map, gx, (px => xx.checkValid(px) ? xx.Qq(px) : void 0), (px => xx.isAlive(px))))
          },
          onAfterRender: (xx, px) => {
            const gx = ex.checkValid(Ux) ? ex.Qq(Ux) : null;
            bx.navigation.afterRender(gx, performance.now(), px), bx.glowtide.afterRender(gx, px.cameraHeading), bx.tideCharts.afterRender(gx), Mx.afterRender()
          },
          onClose: () => {
            var xx, px, gx, Zx, Px, Ux, kx, ax, Nx, lx, Ix, cx, vx, nx, ox;
            Rx && rx.m.unsubscribe(Rx), null === (xx = Bx) || void 0 === xx || xx(), Ex.dispose(), null === (px = Xx) || void 0 === px || px.dispose(), Mx.dispose(), bx.dispose(), null === (gx = Fx) || void 0 === gx || gx(), null === (Zx = fx) || void 0 === Zx || Zx(), null === (Px = zx) || void 0 === Px || Px(), null === (Ux = sx) || void 0 === Ux || Ux(), null === (kx = wx) || void 0 === kx || kx(), null === (ax = dx) || void 0 === ax || ax(), null === (Nx = undefined) || void 0 === Nx || Nx(), null === (lx = Yx) || void 0 === lx || lx(), null === (Ix = qx) || void 0 === Ix || Ix(), null === (cx = hx) || void 0 === cx || cx(), null === (vx = Lx) || void 0 === vx || vx(), null === (nx = undefined) || void 0 === nx || nx(), null === (ox = Cx) || void 0 === ox || ox()
          },
          onPlayerChangeBlock: (xx, px, Zx, Px, Fx, fx) => {
            if (xx === Ux && "Air" === fx) {
              const xx = ex.getClientOption(Ux, "creative");
              bx.skills.predictBlock([px, Zx, Px], Fx, xx);
              const fx = function(xx, px) {
                  if ("hub" === px || "farming_1" === px || "mining_1" === px) return !tx.has(xx) || "hub" !== px && "mining_1" !== px ? Object.hasOwn(Kx, xx) ? Kx[xx] : void 0 : Qx
                }(Fx, gx),
                zx = ("hub" === gx || "mining_1" === gx) && (ax.Md.some((xx => xx === Fx)) || Object.hasOwn(Ox, Fx) || "mining_1" === gx && "Block of Coal" === Fx);
              xx || void 0 === fx && !zx || ex.Zc(px, Zx, Px, null !== fx && void 0 !== fx ? fx : Qx)
            }
          },
          onPlayerAttackEntity: (xx, px) => {
            if (xx !== Ux || "Player" !== ex.getEntityType(px)) return;
            const [gx, Zx, Px] = ex.Qq(px);
            ex.burstParticlePreset("critical", [gx, Zx + 1, Px], 10)
          },
          onChangeBlockFail: xx => {
            for (const {
                Ip: px
              }
              of xx) bx.skills.rejectBlock(px)
          },
          onReceivedMessageFromServer: (xx, px) => {
            if ("skyblockGatedPortal" === xx) {
              var gx;
              const [xx, Zx] = px;
              return void(null === (gx = jx.get(xx)) || void 0 === gx || gx.Ls(Zx))
            }
            if ("skyblockDailyReward" === xx) return void bx.dailyReward.Ls(px);
            if ("skyblockMailbox" === xx) return void bx.mailbox.Ls(px);
            if ("skyblockPortalTransit" === xx) return void bx.portalTransit.Ls(px);
            if ("skyblockLava" === xx) return void Ex.Ls(px);
            if ("skyblockForge" === xx) return void bx.forge.Ls(px);
            if ("skyblockMagmaward" === xx) return void bx.magmaward.Ls(px);
            if ("skyblockGlowtide" === xx) return void bx.glowtide.Ls(px);
            if ("skyblockGlowMeter" === xx) return void bx.glowMeter.Ls(px);
            if ("skyblockHushWait" === xx) return void bx.hushWait.Ls(px);
            if ("skyblockPassage" === xx) {
              const xx = px;
              return bx.passage.Ls(xx), bx.reachLog.receivePassagePhase(xx.passagePhase), hx ??= (0, nx.q)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: bx.passage.show
              }), void bx.keepersChair.receivePassage({
                keepersChairPassagePhase: xx.passagePhase,
                keepersChairPassageNextPhase: xx.passageNextPhase,
                keepersChairPassageTurnsInMs: xx.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === xx) {
              const xx = px;
              return bx.tideCharts.Ls(xx), void(xx.tideCharts.length > 0 && (Lx ??= (0, nx.q)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: bx.tideCharts.show
              })))
            }
            if (xx === Gx.r) {
              var Zx;
              const {
                hookId: xx,
                waiting: gx
              } = px;
              return void Mx.hookWaiting(xx, null !== (Zx = null === gx || void 0 === gx ? void 0 : gx.remainingMs) && void 0 !== Zx ? Zx : null)
            }
            if ("skyblockBiteTell" === xx) return void Vx.receiveTell(px);
            if ("skyblockSmuggler" === xx) return void bx.smuggler.Ls(px);
            if ("skyblockKeepersChair" === xx) return bx.keepersChair.Ls(px), void bx.lampLight.setAtChair(bx.keepersChair.isAtChair());
            if ("skyblockLampLight" === xx) {
              const xx = px;
              var Px;
              if (bx.lampLight.Ls(xx), xx.lampLightReleasing) qx ??= (0, nx.q)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  bx.lampLight.setRelease(!1)
                }
              });
              else null === (Px = qx) || void 0 === Px || Px(), qx = void 0;
              return
            }
            if ("skyblockRegulars" === xx) return void bx.regulars.Ls(px);
            if ("skyblockHiddenWaters" === xx) return void bx.hiddenWaters.Ls(px);
            if ("skyblockReachLog" === xx) return bx.reachLog.Ls(px), void(Yx ??= (0, nx.q)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: NZ
              },
              onClick: bx.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === xx) {
              for (const [xx, gx, Zx, Px] of px) ex.Zc(xx, gx, Zx, Px);
              return
            }
            if ("skyblockHud" === xx) bx.receiveHud(px);
            else if ("skyblockMap" === xx) bx.map.Ls(px);
            else if (xx === Sx.f) bx.skills.Ls(px);
            else if (xx === Hx && "dialogue" === px.kind) bx.dialogue.Ls(px);
            else if (xx === Hx) bx.quests.Ls(px);
            else if ("skyblockDungeons" === xx) bx.dungeons.Ls(px);
            else if ("sbCollections" === xx) bx.collections.Ls(px);
            else if ("skyblockQuestGraph" === xx) bx.questGraph.Ls(px);
            else {
              if ("skyblockAutographs" !== xx) return;
              bx.autographs.Ls(px)
            }
            if (!fx && bx.map.getSnapshot().enabled) {
              const xx = (0, nx.q)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: bx.map.show
                }),
                px = (0, ix.P)(bx.map.show);
              fx = () => {
                xx(), px()
              }
            }!zx && bx.skills.getSnapshot().enabled && (zx = (0, nx.q)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: bx.skills.show
            })), !dx && bx.collections.getSnapshot().enabled && (dx = (0, nx.q)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: bx.collections.show
            })), !sx && bx.quests.getSnapshot().enabled && (sx = (0, nx.q)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: bx.quests.show
            })), !Cx && bx.autographs.getSnapshot().enabled && (Cx = (0, nx.q)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: bx.autographs.show
            }));
            const Ux = bx.dungeons.getSnapshot().enabled;
            var kx;
            (zx || sx || Ux) && Nx !== Ux && (Nx = Ux, null === (kx = wx) || void 0 === kx || kx(), wx = (0, nx.q)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: eF
              },
              disabled: !Ux,
              panel: !0,
              onClick: bx.dungeons.show
            }));
            Fx || (Fx = (0, ix.W)((0, ox.createElement)(FF, {
              controller: bx
            }), {
              content: (0, ox.createElement)(fF, {
                controller: bx
              }),
              onClose: bx.close
            }))
          },
          Hs: () => {
            var xx;
            for (const px of jx.values()) px.Hs();
            Ex.Hs(), null === (xx = Xx) || void 0 === xx || xx.Hs(), bx.skills.Hs(), bx.quests.Hs(), bx.dailyReward.Hs(), bx.mailbox.Hs(), bx.map.Hs()
          }
        }
      }
  },
  42192: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux,
      g: () => Px
    });
    var Zx = gx(488);
    const Px = (0, Zx.Mb)([0, 0, -1]),
      Ux = [{
        name: "S",
        bearing: (0, Zx.Mb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, Zx.Mb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: Px
      }, {
        name: "W",
        bearing: (0, Zx.Mb)([1, 0, 0])
      }]
  },
  42184: (xx, px, gx) => {
    gx.d(px, {
      e: () => Px,
      g: () => Ux
    });
    var Zx = gx(42192);

    function Px(xx, px, gx) {
      return [100 * (gx.mapMaxX - xx) / (gx.mapMaxX - gx.mapMinX), 100 * (px - gx.mapMinZ) / (gx.mapMaxZ - gx.mapMinZ)]
    }

    function Ux(xx, px, gx, Ux) {
      const [bx, Fx] = Px(xx, px, Ux), fx = Zx.g - gx;
      return {
        rotation: fx,
        transform: `rotate(${fx}rad) translate(-${bx}%, -${Fx}%)`
      }
    }
  },
  42203: (xx, px, gx) => {
    gx.d(px, {
      c: () => Gx
    });
    var Zx = gx(959),
      Px = gx(110),
      Ux = gx(3595),
      bx = gx(41396),
      Fx = gx(42206),
      fx = gx(909),
      zx = gx(39782),
      kx = gx(32);
    const sx = [.5, .75],
      ax = [.9, 1.1],
      wx = fx.f.hc * fx.f.playerEyeToHeightRatio;
    class Nx {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ix;
        this.localPlayerId = xx, this.ambientLoops = px, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          Jx: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var xx, px;
          null === (xx = this.loops[0]) || void 0 === xx || xx.setRelativeVolume(this.levels[0]), null === (px = this.loops[1]) || void 0 === px || px.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(xx, px, gx) {
        dx(this.ear, xx[0], xx[1] + wx, xx[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - px, .001)), this.upStretch = Math.max(1, 9 / Math.max(gx + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(xx, px, gx, Zx) {
        if (!this.loopsOn) return;
        const Px = this.earSq(xx + .5, px + 1, gx + .5);
        Px < this.nearestSq && (this.nearestSq = Px, dx(this.nearest, xx + .5, px + 1, gx + .5), dx(this.nearestCell, xx, px, gx), this.nearestId = Zx)
      }
      endSweep(xx, px, gx) {
        !this.loopsOn || this.nearestSq >= 81 ? this.stop() : (this.loops[1] && cx(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < cx(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), vx(this.secondCell, this.firstCell), this.secondId = this.firstId, vx(this.second, this.placed[1])), this.place(xx, 0, this.nearest), vx(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(xx, px, gx) ? this.place(xx, 1, this.second) : this.stopLoop(1))
      }
      pop(xx, px) {
        var gx;
        if (cx(px[0], px[1], px[2], this.ear) > 36) return;
        const Zx = (0, zx.g)("lavaPop");
        Zx && (vx(this.popAt, px), null === (gx = xx.playSound(this.localPlayerId, Zx, Yx(sx), Yx(ax), this.popSettings)) || void 0 === gx || gx.setPannerAttr(lx))
      }
      loopAt(xx) {
        return this.loops[xx] ? this.placed[xx] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (kx.m.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (kx.m.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(xx, px, gx) {
        let {
          xs: Zx,
          ys: Px,
          zs: Ux,
          blockIds: bx
        } = px, Fx = -1, fx = 81;
        for (let lx = 0; lx < gx; lx++) {
          const xx = Zx[lx] + .5,
            px = Px[lx] + 1,
            gx = Ux[lx] + .5;
          if (cx(xx, px, gx, this.nearest) < 25) continue;
          const bx = this.earSq(xx, px, gx);
          bx < fx && (fx = bx, Fx = lx)
        }
        const [zx, kx, sx] = this.secondCell, [ax, wx, Nx] = this.second;
        return !!(this.loops[1] && xx.getBlockId(zx, kx, sx) === this.secondId && 0 === xx.getBlockId(zx, kx + 1, sx) && cx(ax, wx, Nx, this.nearest) >= 25 && Math.sqrt(this.earSq(ax, wx, Nx)) < Math.min(9, Math.sqrt(fx) + 2)) || !(Fx < 0) && (dx(this.secondCell, Zx[Fx], Px[Fx], Ux[Fx]), this.secondId = bx[Fx], dx(this.second, Zx[Fx] + .5, Px[Fx] + 1, Ux[Fx] + .5), !0)
      }
      place(xx, px, gx) {
        const Zx = Math.sqrt(this.earSq(gx[0], gx[1], gx[2])),
          Px = Math.max(0, Math.min(1, (9 - Zx) / 5)),
          Ux = Math.sqrt(cx(gx[0], gx[1] + wx, gx[2], this.ear)),
          bx = .6 * Px * Math.min(1, 4 / Ux);
        vx(this.placed[px], gx);
        const Fx = this.loops[px];
        Fx ? Math.abs(bx - this.levels[px]) > .002 && (this.levels[px] = bx, Fx.setRelativeVolume(bx)) : (this.levels[px] = bx, this.loops[px] = xx.playSound(this.localPlayerId, "lavaNear", bx, 1, void 0, !0), this.volumeWatch ??= kx.m.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= kx.m.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(xx, px, gx) {
        const Zx = px - this.ear[1];
        return (xx - this.ear[0]) ** 2 + (Zx * (Zx > 0 ? this.upStretch : this.downStretch)) ** 2 + (gx - this.ear[2]) ** 2
      }
      stopLoop(xx) {
        var px;
        null === (px = this.loops[xx]) || void 0 === px || px.stop(), this.loops[xx] = null
      }
    }
    const lx = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function Ix() {
      return !0
    }

    function cx(xx, px, gx, Zx) {
      return (xx - Zx[0]) ** 2 + (px - Zx[1]) ** 2 + (gx - Zx[2]) ** 2
    }

    function vx(xx, px) {
      xx[0] = px[0], xx[1] = px[1], xx[2] = px[2]
    }

    function dx(xx, px, gx, Zx) {
      xx[0] = px, xx[1] = gx, xx[2] = Zx
    }

    function Yx(xx) {
      let [px, gx] = xx;
      return px + Math.random() * (gx - px)
    }
    const qx = 17,
      hx = Math.ceil(4.25),
      nx = 64,
      ox = 6 - .3 * Math.SQRT2,
      Lx = {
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
        blendMode: Ux.g.Add,
        soft: !1
      },
      Tx = {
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
        blendMode: Ux.g.Add,
        soft: !1
      },
      Cx = {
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
        blendMode: Ux.g.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      Hx = {
        ...Cx,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      Bx = [.45, 0, .45],
      ex = [.04, 0, .04],
      Xx = [.08, 0, .08],
      yx = [.35, 0, .35];

    function Dx(xx, px) {
      return Math.ceil((px * xx.life[1] + 1) * xx.count)
    }
    const Jx = Dx(Lx, 4),
      Qx = Dx(Tx, .5),
      Kx = Dx(Cx, .5),
      Wx = Dx(Hx, .6);

    function tx(xx, px, gx, Zx, Px, Ux, bx) {
      xx.xs[px] = gx, xx.ys[px] = Zx, xx.zs[px] = Px, xx.blockIds[px] = Ux, xx.surfaceYs[px] = bx
    }

    function Ox() {
      return {
        xs: new Int32Array(nx),
        ys: new Int32Array(nx),
        zs: new Int32Array(nx),
        blockIds: new Uint16Array(nx),
        surfaceYs: new Float32Array(nx)
      }
    }
    class Vx {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = xx, this.sounds = px, this.lava = new Uint8Array(65536), this.fluidColumn = (0, bx.x)(), this.embers = new Fx.e(Lx, Jx, Bx), this.pops = new Fx.e(Tx, Qx, ex), this.popSmoke = new Fx.e(Cx, Kx, Xx), this.smoke = new Fx.e(Hx, Wx, yx), this.live = Ox(), this.count = 0, this.next = Ox(), this.seen = 0, this.nearLive = Ox(), this.nearCount = 0, this.nearNext = Ox(), this.nearSeen = 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(hx * qx), this.heights = new Int32Array(hx * qx), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0];
        for (const gx of (0, bx.p)("lava")) this.lava[gx] = 1
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.smoke.hide()
      }
      onAfterRender(xx, px) {
        this.frame++;
        const gx = xx.particlesEnabled();
        if (gx || this.sounds) {
          if (this.band < 4) this.sweepBand(xx);
          else {
            const px = performance.now();
            if (px - this.lastSweepMs >= 500) {
              const gx = xx.getPositionView(this.localPlayerId);
              if (!gx) return void this.reset();
              this.lastSweepMs = px, this.startSweep(gx), this.sweepBand(xx)
            }
          }
          this.emit(xx, Math.min(px, 250) / 1e3, gx)
        } else this.reset()
      }
      dispose() {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset()
      }
      reset() {
        var xx;
        this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, null === (xx = this.sounds) || void 0 === xx || xx.stop()
      }
      startSweep(xx) {
        var px;
        this.x0 = Math.floor(xx[0]) - 8, this.y0 = Math.floor(xx[1]) - 5, this.z0 = Math.floor(xx[2]) - 8, this.seen = 0, this.nearSeen = 0, this.ear[0] = xx[0], this.ear[1] = xx[1] + wx, this.ear[2] = xx[2], this.feetY = xx[1], this.band = 0, null === (px = this.sounds) || void 0 === px || px.beginSweep(xx, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(xx) {
        const {
          ids: px,
          heights: gx,
          next: Zx,
          nearNext: Px,
          ear: Ux,
          x0: Fx,
          y0: fx
        } = this, zx = this.z0 + this.band * hx, kx = Math.min(zx + hx, this.z0 + qx), sx = (kx - zx) * qx;
        xx.readColumnTops(Fx, zx, Fx + qx, kx, fx, fx + 5 + 3 + 1, this.lava, px, gx);
        const ax = xx.drawsLoweredFluidTops();
        for (let lx = 0; lx < sx; lx++) {
          var wx;
          const fx = px[lx];
          if (0 === fx) continue;
          const kx = Fx + lx % qx,
            sx = gx[lx],
            Nx = zx + Math.floor(lx / qx);
          if (!xx.isBlockInLoadedChunk(kx, sx + 1, Nx) || 0 !== xx.getBlockId(kx, sx + 1, Nx)) continue;
          null === (wx = this.sounds) || void 0 === wx || wx.offer(kx, sx, Nx, fx), this.seen++;
          const Ix = this.seen <= nx ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            cx = sx + 1 - (ax ? (this.fluidColumn[fx] & bx.e) / 16 : 0);
          Ix < nx && tx(Zx, Ix, kx, sx, Nx, fx, cx);
          const vx = kx + .5 - Ux[0],
            dx = Nx + .5 - Ux[2],
            Yx = Math.max(Math.abs(cx - Ux[1]), Math.abs(cx - this.feetY));
          if (vx * vx + Yx * Yx + dx * dx <= ox * ox) {
            this.nearSeen++;
            const xx = this.nearSeen <= nx ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            xx < nx && tx(Px, xx, kx, sx, Nx, fx, cx)
          }
        }
        var Nx;
        (this.band++, 4 === this.band) && (this.count = Math.min(this.seen, nx), this.next = this.live, this.live = Zx, this.nearCount = Math.min(this.nearSeen, nx), this.nearNext = this.nearLive, this.nearLive = Px, null === (Nx = this.sounds) || void 0 === Nx || Nx.endSweep(xx, Zx, this.count))
      }
      emit(xx, px, gx) {
        const Zx = this.count;
        if (0 === Zx) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var Px;
        (this.emberBudget = Mx(this.emberBudget, Zx, 3, 4, px), this.popBudget = Mx(this.popBudget, this.nearCount, 14, .5, px), this.smokeBudget = Mx(this.smokeBudget, Zx, 6, .6, px), gx && this.emberBudget >= 1 && this.pickCell(xx, this.live, Zx, 0) && this.embers.emit(xx, this.centre, this.frame) && this.emberBudget--, gx && this.smokeBudget >= 1 && this.pickCell(xx, this.live, Zx, 0) && this.smoke.emit(xx, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(xx, this.nearLive, this.nearCount, .3) && (!gx || this.pops.emit(xx, this.centre, this.frame))) && (gx && this.popSmoke.emit(xx, this.centre, this.frame), null === (Px = this.sounds) || void 0 === Px || Px.pop(xx, this.centre), this.popBudget--)
      }
      pickCell(xx, px, gx, Zx) {
        const Px = Math.floor(Math.random() * gx),
          Ux = px.xs[Px],
          bx = px.ys[Px],
          Fx = px.zs[Px];
        if (xx.getBlockId(Ux, bx, Fx) !== px.blockIds[Px] || 0 !== xx.getBlockId(Ux, bx + 1, Fx)) return !1;
        const fx = this.centre;
        return fx[0] = Ux + .5 + Zx * (2 * Math.random() - 1), fx[1] = px.surfaceYs[Px], fx[2] = Fx + .5 + Zx * (2 * Math.random() - 1), !0
      }
    }

    function Mx(xx, px, gx, Zx, Px) {
      return Math.min(xx + Math.min(px / gx, Zx) * Px, 2)
    }

    function Gx(xx, px) {
      let gx;
      const Ux = new Vx(xx, new Nx(xx, px));
      return {
        onCreate(xx) {
          gx = xx,
            function() {
              return "undefined" !== typeof window && (xx = (0, Px.isMobile)(), px = (0, Zx.e)(), xx && null !== px && Sx.has(px));
              var xx, px
            }() && Ux.drawNoParticles()
        },
        onAfterRender(xx) {
          Ux.onAfterRender(gx, xx)
        },
        onClose() {
          Ux.dispose()
        }
      }
    }
    const Sx = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
  },
  39663: (xx, px, gx) => {
    gx.d(px, {
      c: () => Px,
      f: () => Zx
    });
    const Zx = "skyblockSkills",
      Px = "skills_test_gym"
  },
  42256: (xx, px, gx) => {
    var Zx = {
      "./combat_1.png": 42264,
      "./dungeon_crumbling_crypt.png": 42267,
      "./dungeon_frozen_hollow.png": 42272,
      "./dungeon_wildwood_grove.png": 42275,
      "./dungeons.png": 42284,
      "./farming_1.png": 42289,
      "./fishing_1.png": 42294,
      "./hub.png": 42298,
      "./island.png": 42304,
      "./mining_1.png": 42311,
      "./mining_1_bridge.png": 42320,
      "./mining_1_gallery.png": 42327,
      "./mining_1_hollow.png": 42336,
      "./mining_1_village.png": 42339
    };

    function Px(xx) {
      var px = Ux(xx);
      return gx(px)
    }

    function Ux(xx) {
      if (!gx.o(Zx, xx)) {
        var px = new Error("Cannot find module '" + xx + "'");
        throw px.code = "MODULE_NOT_FOUND", px
      }
      return Zx[xx]
    }
    Px.keys = function() {
      return Object.keys(Zx)
    }, Px.resolve = Ux, xx.exports = Px, Px.id = 42256
  },
  42264: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  42267: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  42272: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  42275: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  42284: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  42289: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  42294: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  42298: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  42304: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  42311: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  42320: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  42327: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  42336: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  42339: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);