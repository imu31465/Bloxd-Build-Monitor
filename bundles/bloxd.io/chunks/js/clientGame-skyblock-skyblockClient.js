export const id = 34;
export const ids = [34, 67];
export const modules = {
  64752: (xx, Ex, Hx) => {
    var Kx = {
      "./combat_1.png": 64761,
      "./dungeon_crumbling_crypt.png": 64769,
      "./dungeon_frozen_hollow.png": 64771,
      "./dungeon_wildwood_grove.png": 64776,
      "./dungeons.png": 64784,
      "./farming_1.png": 64788,
      "./fishing_1.png": 64795,
      "./hub.png": 64803,
      "./island.png": 64807,
      "./mining_1.png": 64813,
      "./mining_1_bridge.png": 64822,
      "./mining_1_gallery.png": 64828,
      "./mining_1_hollow.png": 64831,
      "./mining_1_village.png": 64838
    };

    function rx(xx) {
      var Ex = vx(xx);
      return Hx(Ex)
    }

    function vx(xx) {
      if (!Hx.o(Kx, xx)) {
        var Ex = new Error("Cannot find module '" + xx + "'");
        throw Ex.code = "MODULE_NOT_FOUND", Ex
      }
      return Kx[xx]
    }
    rx.keys = function() {
      return Object.keys(Kx)
    }, rx.resolve = vx, xx.exports = rx, rx.id = 64752
  },
  40687: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Yx,
      g: () => dx,
      h: () => Px,
      i: () => ux,
      l: () => hx,
      n: () => Gx,
      p: () => Sx
    });
    var Kx = Hx(37471),
      rx = Hx(4058),
      vx = Hx(4066),
      Bx = Hx(11376),
      ox = Hx(1766),
      fx = Hx(40256),
      cx = Hx(76),
      Tx = Hx(89),
      px = Hx(1482);

    function hx() {
      var xx;
      return (0, ox.j)(rx.i, (0, rx.C)()), (0, px.jsx)(px.Fragment, {
        children: null === (xx = (0, rx.C)()) || void 0 === xx ? void 0 : xx.content
      })
    }

    function Px(xx) {
      var Ex;
      let {
        show: Hx
      } = xx;
      (0, ox.j)(rx.i, (0, rx.C)());
      const fx = null === (Ex = (0, rx.C)()) || void 0 === Ex ? void 0 : Ex.menu;
      return (0, cx.useEffect)((() => {
        var xx;
        Hx || (null === fx || void 0 === fx || null === (xx = fx.onClose) || void 0 === xx || xx.call(fx), (0, vx.s)())
      }), [Hx, fx]), (0, cx.useEffect)((() => Hx ? (0, Bx.f)(vx.z, vx.f) : void 0), [Hx]), (0, px.jsx)(Kx.b, {
        showing: Hx,
        globallyUniqueKey: "clientGameMenu",
        children: null === fx || void 0 === fx ? void 0 : fx.content
      })
    }
    const Zx = new Map;

    function jx(xx) {
      let Ex = Zx.get(xx);
      return Ex || (Ex = new fx.e, Zx.set(xx, Ex)), Ex
    }

    function Yx(xx) {
      let {
        placement: Ex = "bottom"
      } = xx;
      const Hx = (0, cx.useRef)(null);
      return (0, cx.useLayoutEffect)((() => jx(Ex).claim(Hx.current)), [Ex]), (0, px.jsx)("div", {
        ref: Hx,
        id: `clientGameHud-${Ex}`,
        style: {
          display: "contents"
        }
      })
    }

    function Sx(xx) {
      return (0, fx.i)(jx(xx))
    }

    function dx(xx) {
      let {
        children: Ex,
        placement: Hx = "bottom"
      } = xx;
      const Kx = Sx(Hx);
      return Kx ? (0, Tx.createPortal)(Ex, Kx) : null
    }
    const Gx = new fx.e;

    function ux() {
      const xx = (0, fx.i)(Gx);
      return (0, px.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === xx ? void 0 : {
          "--top-hud-floor": `${xx}px`
        },
        children: (0, px.jsx)(Yx, {
          placement: "topCentre"
        })
      })
    }
  },
  7198: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Yx,
      g: () => Sx
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(76),
      Bx = Hx(1391),
      ox = Hx(7205),
      fx = Hx(2395),
      cx = Hx(4028),
      Tx = Hx(7210),
      px = Hx(1482);
    const hx = new WeakMap;
    let Px = 0;

    function Zx(xx) {
      let Ex = hx.get(xx);
      return void 0 === Ex && (Ex = Px++, hx.set(xx, Ex)), Ex
    }

    function jx(xx) {
      let {
        piece: Ex
      } = xx;
      return "space" === Ex.kind ? (0, px.jsx)(px.Fragment, {
        children: Ex.text
      }) : (0, px.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${Ex.delayMs}ms`
        },
        children: (0, px.jsx)(ox.c, {
          text: "icon" === Ex.kind ? `[[${Ex.icon}]]` : Ex.text
        })
      })
    }

    function Yx(xx) {
      let {
        display: Ex
      } = xx;
      const {
        selectedLanguage: Hx
      } = (0, Bx.J)(), Kx = (0, vx.useMemo)((() => (0, Tx.e)((0, Tx.f)(Ex).plan.pieces)), [Ex, Hx.code]);
      return (0, px.jsxs)("div", {
        className: rx()("Dialogue", {
          DialogueAnimateIn: !1 !== Ex.animateIn
        }),
        children: [Ex.speakerName && (0, px.jsx)(fx.c, {
          text: Ex.speakerName,
          className: "DialogueSpeaker"
        }), (0, px.jsx)("p", {
          className: "DialogueLine",
          children: Kx.map(((xx, Ex) => 1 === xx.length && "space" === xx[0].kind ? xx[0].text : (0, px.jsx)("span", {
            className: "DialogueGlue",
            children: xx.map(((xx, Ex) => (0, px.jsx)(jx, {
              piece: xx
            }, Ex)))
          }, Ex)))
        })]
      })
    }
    const Sx = (0, vx.memo)((function() {
      const xx = (0, cx.l)("dialogue");
      return (0, px.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: xx && (0, px.jsx)(Yx, {
          display: xx
        }, Zx(xx))
      })
    }))
  },
  7205: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => ox
    });
    var Kx = Hx(76),
      rx = Hx(452),
      vx = Hx(2557),
      Bx = Hx(1482);

    function ox(xx) {
      let {
        text: Ex
      } = xx;
      const Hx = [];
      let ox = "";
      return (0, rx.hc)(Ex).forEach(((xx, Ex) => {
        if ("string" === typeof xx || !(0, vx.i)(xx.icon)) return void(ox += "string" === typeof xx ? xx : xx.icon);
        const rx = Math.max(0, ox.trimEnd().search(/\S{1,12}$/));
        Hx.push((0, Bx.jsxs)(Kx.Fragment, {
          children: [ox.slice(0, rx), (0, Bx.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [ox.slice(rx), (0, Bx.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": xx.icon,
              children: (0, Bx.jsx)(vx.e, {
                itemName: xx.icon,
                amount: 0
              })
            })]
          })]
        }, Ex)), ox = ""
      })), Hx.push(ox), (0, Bx.jsx)(Bx.Fragment, {
        children: Hx
      })
    }
  },
  37471: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => vx
    });
    var Kx = Hx(6418),
      rx = Hx(6404);

    function vx(xx) {
      let {
        children: Ex,
        showing: Hx,
        globallyUniqueKey: vx,
        alwaysMountChildren: Bx = !1,
        doGameplayStartStopOnShow: ox = !0,
        keepsMovement: fx = !1
      } = xx;
      return (0, rx.b)(!0, Hx, vx, fx), (0, Kx.e)(ox, Hx), Hx || Bx ? Ex : null
    }
  },
  11376: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => vx,
      f: () => rx
    });
    let Kx = null;
    const rx = function(xx) {
        const Ex = {
          cycle: xx,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Kx = Ex, () => {
          Kx === Ex && (Kx = null)
        }
      },
      vx = () => {
        var xx;
        return null !== (xx = Kx) && void 0 !== xx && xx.canCycle() ? Kx.cycle : null
      }
  },
  40397: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => rx,
      f: () => vx
    });
    const Kx = new WeakMap;

    function rx(xx, Ex) {
      return Kx.set(xx, Ex), xx
    }

    function vx(xx) {
      var Ex;
      return null !== (Ex = Kx.get(xx)) && void 0 !== Ex ? Ex : null
    }
  },
  64467: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Kx
    });
    class Kx {
      constructor(xx, Ex, Hx) {
        this.ap = xx, this.beforeOpen = Ex, this.afterClose = Hx, this.open = !1, this.hP = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.hP && (this.open = !0, this.beforeOpen(this), this.emit())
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
        this.open = !1, this.emit(), this.hP = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.hP || (this.snapshot = this.buildSnapshot(), this.ap(this.snapshot))
      }
    }
  },
  64163: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      SkyblockEntityFacing: () => ox,
      needsSkyblockEntityFacing: () => Bx
    });
    var Kx = Hx(732),
      rx = Hx(3722),
      vx = Hx(53009);

    function Bx(xx, Ex) {
      if (xx.metaInfo === Kx.c || "Iron Guardian" === xx.type || "Gold Guardian" === xx.type) return !0;
      if ("Pig" === xx.type) return "sitting" === xx.pose;
      if ("Person" !== xx.meshKind || void 0 === xx.meshOpts) return !1;
      let Hx = null === Ex || void 0 === Ex ? void 0 : Ex.get(xx.meshOpts);
      if (void 0 === Hx) {
        var vx, Bx;
        const Kx = (0, rx.j)(xx);
        Hx = !1, "pig_napoleon" === (null === Kx || void 0 === Kx || null === (vx = Kx.opts.textures) || void 0 === vx ? void 0 : vx.head) ? Hx = !0 : "npc_pig_head" === (null === Kx || void 0 === Kx || null === (Bx = Kx.opts.textures) || void 0 === Bx ? void 0 : Bx.head) && (Hx = "sitting" === Kx.opts.pose || "sitting"), Ex && (Ex.size >= 256 && Ex.clear(), Ex.set(xx.meshOpts, Hx))
      }
      return "sitting" === Hx ? "sitting" === xx.pose : Hx
    }(0, vx.h)("skyblock", ((xx, Ex) => {
      Ex.setFacingTolerance(Bx(xx) ? 0 : null)
    }));
    class ox {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = xx, this.alsoVisit = Ex, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = xx => {
          var Ex;
          const Hx = this.api.getEntityInfo(xx);
          Hx && (Bx(Hx, this.meshFacingCache) && (this.api.setFacingTolerance(xx, 0), this.nextFacing.add(xx)), null === (Ex = this.alsoVisit) || void 0 === Ex || Ex.call(this, xx, Hx))
        }
      }
      zp() {
        const {
          api: xx
        } = this, Ex = this.nextFacing;
        xx.forEachEntity(this.visit);
        for (const Hx of this.facing) Ex.has(Hx) || xx.setFacingTolerance(Hx, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = Ex
      }
      dispose() {
        for (const xx of this.facing) this.api.setFacingTolerance(xx, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  64746: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => qo
    });
    var Kx = Hx(44395);
    const rx = "island";
    var vx = Hx(64728);

    function Bx(xx, Ex, Hx) {
      const Kx = "local" === Ex,
        Bx = xx.background,
        fx = Ex => Bx ? (0, vx.b)(Ex[0] - xx.mapOrigin[0], Ex[2] - xx.mapOrigin[2], Bx.bounds) : [50, 50],
        cx = (xx.insideDungeon ? [] : xx.landmarks).map((xx => {
          var Ex, Kx;
          return {
            id: xx.id,
            name: Hx(xx.visited && xx.nameKey ? null !== (Ex = xx.mapLabelKey) && void 0 !== Ex ? Ex : xx.nameKey : "skyblockGame:mapUnknown"),
            icon: xx.visited && null !== (Kx = xx.icon) && void 0 !== Kx ? Kx : "unknown",
            visited: xx.visited,
            current: !1,
            position: fx(xx.position),
            travelKind: "landmark",
            travelId: xx.id
          }
        })),
        Tx = xx.zones.map((Ex => {
          var Kx;
          return {
            id: Ex.id,
            name: Hx(Ex.visited && Ex.nameKey ? Ex.nameKey : "skyblockGame:mapUnknown"),
            icon: Ex.visited && null !== (Kx = Ex.icon) && void 0 !== Kx ? Kx : "unknown",
            visited: Ex.visited,
            current: Ex.id === xx.zoneId,
            position: Ex.position,
            thumbnail: Ex.visited ? Ex.id : void 0,
            travelKind: "zone",
            travelId: Ex.id
          }
        })),
        px = xx.insideDungeon || !Bx ? [] : xx.portals.map((xx => {
          var Ex;
          return {
            id: xx.id,
            name: Hx(null !== (Ex = xx.nameKey) && void 0 !== Ex ? Ex : "skyblockGame:mapUnknown"),
            icon: xx.visited ? "dungeons" === xx.destination ? "portal_orange" : "portal" : "unknown",
            visited: xx.visited,
            current: !1,
            position: fx(xx.position),
            colour: xx.colour,
            travelKind: "zone",
            travelId: xx.destination
          }
        })),
        hx = Kx ? cx : Tx,
        Px = hx.filter((xx => xx.visited)).length,
        Zx = Bx ? (Bx.bounds.mapMaxX - Bx.bounds.mapMinX) / (Bx.bounds.mapMaxZ - Bx.bounds.mapMinZ) : 2,
        jx = Bx ? JSON.stringify([Bx.bounds, xx.mapOrigin]) : "";
      return {
        local: Kx,
        points: hx,
        portals: Kx ? px : [],
        progress: hx.length ? Hx("skyblockGame:mapDiscovered", {
          current: String(Px),
          total: String(hx.length)
        }) : null,
        percent: hx.length ? 100 * Px / hx.length : 0,
        canTravel: [...hx, ...Kx ? px : []].some((xx => xx.visited && !xx.current)),
        noLandmarks: Kx && !xx.insideDungeon && 0 === cx.length,
        background: Bx ? {
          imageKey: Bx.imageKey,
          fallbackImageKey: xx.zoneId,
          geometryKey: jx,
          label: Hx(Bx.labelKey),
          colour: Bx.backgroundColour,
          ratio: Zx
        } : null,
        connections: ox(xx.zones),
        minimap: Bx ? {
          imageKey: Bx.imageKey,
          fallbackImageKey: xx.zoneId,
          geometryKey: jx,
          label: Hx(Bx.labelKey),
          colour: Bx.backgroundColour,
          caption: Hx(xx.zoneId === rx ? "skyblockGame:zoneIsland" : Bx.labelKey),
          width: (Bx.bounds.mapMaxX - Bx.bounds.mapMinX) / Bx.minimapSpan * 100 + "%",
          height: (Bx.bounds.mapMaxZ - Bx.bounds.mapMinZ) / Bx.minimapSpan * 100 + "%",
          markers: [...cx, ...px]
        } : null
      }
    }

    function ox(xx) {
      const Ex = new Set;
      return xx.flatMap((Hx => Hx.connections.flatMap((Kx => {
        const rx = xx.find((xx => xx.id === Kx)),
          vx = [Hx.id, Kx].sort().join("|");
        return !rx || Ex.has(vx) ? [] : (Ex.add(vx), [{
          id: `${Hx.id}-${Kx}`,
          start: Hx.position,
          end: rx.position,
          explored: Hx.visited && rx.visited
        }])
      }))))
    }
    var fx = Hx(64467);
    class cx extends fx.c {}
    const Tx = "skyblockMapView";
    class px extends cx {
      constructor(xx, Ex, Hx) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          vx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Bx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(xx, rx, vx), this.requestTravel = Ex, this.translate = Hx, this.now = Bx, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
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
        }, this.travel = (xx, Ex) => {
          if (!this.map || this.pending || this.hP) return;
          const Hx = ("zone" === xx ? this.map.zones : this.map.landmarks).find((xx => xx.id === Ex));
          if (Hx) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in Hx && !Hx.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (Hx.visited)
              if ("zone" === xx && Ex === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const Hx = ++this.nextRequestId;
                this.pending = {
                  requestId: Hx,
                  expiresAt: this.now() + Kx.c
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: xx,
                  mapTravelTargetId: Ex,
                  mapTravelRequestId: Hx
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
      Lp(xx) {
        var Ex;
        if (!this.hP)
          if ("entities" !== xx.kind)
            if ("open" !== xx.kind) {
              var Hx, Kx;
              if ("snapshot" === xx.kind)(null === (Hx = xx.snapshot) || void 0 === Hx ? void 0 : Hx.zoneId) !== (null === (Kx = this.map) || void 0 === Kx ? void 0 : Kx.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = xx.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === xx.kind) {
                var rx;
                xx.requestId === (null === (rx = this.pending) || void 0 === rx ? void 0 : rx.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (xx.requestId === (null === (Ex = this.pending) || void 0 === Ex ? void 0 : Ex.requestId)) {
                var vx;
                this.pending = null, this.feedbackKey = null !== (vx = xx.errorKey) && void 0 !== vx ? vx : "", null === xx.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = xx.entities
      }
      zp() {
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
          presentation: this.map ? Bx(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var hx = Hx(468);
    const Px = 67.5 * Math.PI / 180;

    function Zx(xx, Ex) {
      const Hx = Math.abs(xx);
      if (Hx > Px || Ex.trackHalfWidth <= 0) return null;
      const Kx = Ex.trackHalfWidth,
        rx = Ex.screenHalfWidth / (Ex.tanHalfFovX * Math.max(.5, Math.cos(Ex.pitch))),
        vx = Math.min(Math.atan(.6 * Kx / rx), .75 * Px),
        Bx = rx * Math.tan(vx);
      let ox;
      if (Hx <= vx) ox = rx * Math.tan(Hx);
      else {
        const xx = Px - vx,
          Ex = Math.max(0, rx * xx / (Math.cos(vx) ** 2 * (Kx - Bx)) - 1),
          fx = (Hx - vx) / xx;
        ox = Bx + (Kx - Bx) * (1 + Ex) * fx / (1 + Ex * fx)
      }
      return 50 + Math.sign(xx) * ox * 50 / Kx
    }
    class jx {
      constructor(xx, Ex) {
        this.map = xx, this.visited = Ex, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = Ex ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const xx = this.map.getSnapshot().map;
        return !xx || xx.insideDungeon ? [] : xx.landmarks.filter((xx => xx.visited === this.visited)).map((xx => {
          var Ex, Hx;
          return {
            id: `landmark:${xx.id}`,
            position: xx.position,
            icon: null !== (Ex = xx.icon) && void 0 !== Ex ? Ex : "unknown",
            nameKey: null !== (Hx = xx.nameKey) && void 0 !== Hx ? Hx : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class Yx {
      constructor(xx, Ex, Hx, Kx) {
        this.map = xx, this.kind = Ex, this.position = Hx, this.alive = Kx, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = Ex, this.range = "enemy" === Ex ? 48 : 64, this.limit = 12
      }
      kG(xx) {
        if ("enemy" !== this.kind || this.alive(xx.nr)) return this.position(xx.nr)
      }
      getPoints() {
        const xx = [];
        for (const Kx of this.map.getEntities()) {
          if (Kx.kind !== this.kind || "enemy" === this.kind && !this.alive(Kx.compassEntityId)) continue;
          const rx = this.position(Kx.compassEntityId);
          var Ex, Hx;
          if (rx) xx.push({
            id: `${this.kind}:${Kx.compassEntityId}`,
            nr: Kx.compassEntityId,
            kind: this.kind,
            icon: null !== (Ex = Kx.icon) && void 0 !== Ex ? Ex : Kx.npcSkin ? `npc_${Kx.npcSkin}` : this.kind,
            displayName: Kx.displayName,
            position: rx,
            nameKey: null !== (Hx = Kx.nameKey) && void 0 !== Hx ? Hx : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return xx
      }
    }
    class Sx {
      constructor(xx) {
        this.map = xx, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const xx = this.map.getSnapshot().map;
        return !xx || xx.insideDungeon ? [] : xx.portals.map((xx => {
          var Ex;
          return {
            id: "portal:" + xx.id,
            kind: "portal",
            position: xx.position,
            nameKey: null !== (Ex = xx.nameKey) && void 0 !== Ex ? Ex : "skyblockGame:compassUnvisitedZone",
            icon: xx.visited ? "dungeons" === xx.destination ? "portal_orange" : "portal" : "unknown",
            colour: xx.colour
          }
        }))
      }
    }
    class dx {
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

    function Gx(xx, Ex, Hx) {
      let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xx.position;
      const rx = Kx[0] - Ex[0],
        vx = Kx[2] - Ex[2];
      return {
        ...xx,
        position: Kx,
        offset: hx.e.computeShortestRotation(Hx, (0, hx.Cb)([rx, 0, vx])),
        distance: Math.hypot(rx, Kx[1] - Ex[1], vx)
      }
    }
    let ux;

    function ax(xx, Ex) {
      var Hx;
      return (null === (Hx = ux) || void 0 === Hx ? void 0 : Hx.locale) !== Ex && (ux = {
        locale: Ex,
        near: new Intl.NumberFormat(Ex, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(Ex, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (xx < 10 ? ux.near : ux.far).format(xx)
    }
    class Rx {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(xx) {
        return this.providers.set(xx.id, xx), this.refreshAt = 0, () => {
          this.providers.get(xx.id) === xx && (this.providers.delete(xx.id), this.refreshAt = 0)
        }
      }
      frame(xx, Ex, Hx) {
        if (Hx >= this.refreshAt) {
          this.refreshAt = Hx + 200, this.candidates = [];
          for (const Ex of this.providers.values()) {
            if (!Ex.enabled) continue;
            const Hx = Ex.getPoints().map((Ex => {
              const Hx = Ex.position;
              return {
                point: Ex,
                distance: Math.hypot(Hx[0] - xx[0], Hx[1] - xx[1], Hx[2] - xx[2])
              }
            })).filter((xx => xx.distance <= Ex.range)).sort(((xx, Ex) => xx.distance - Ex.distance)).slice(0, Ex.limit);
            for (const {
                point: xx
              }
              of Hx) this.candidates.push({
              provider: Ex,
              point: xx
            })
          }
        }
        const Kx = [];
        for (const {
            point: rx,
            provider: vx
          }
          of this.candidates) {
          if (!vx.enabled) continue;
          const Hx = vx.kG ? vx.kG(rx) : rx.position;
          if (Hx) {
            const vx = Gx(rx, xx, Ex, Hx);
            Math.abs(vx.offset) <= Px && Kx.push(vx)
          }
        }
        return Kx
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var tx = Hx(4066),
      Ax = Hx(76);
    const bx = [{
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
      Qx = bx.length;

    function nx(xx) {
      return xx >= Qx ? 1 : xx + 1
    }
    const wx = "skyblockQuests",
      Dx = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      Fx = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function Xx(xx) {
      let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const Hx = Math.max(0, Math.floor(xx)),
        Kx = Math.floor(Hx % 1e3 / 100),
        rx = Math.floor(Hx / 1e3),
        vx = rx % 60,
        Bx = Math.floor(rx / 60),
        ox = Bx % 60,
        fx = Math.floor(Bx / 60),
        cx = xx => xx < 10 ? `0${xx}` : String(xx),
        Tx = Ex ? `.${Kx}` : "";
      return fx > 0 ? `${fx}:${cx(ox)}:${cx(vx)}${Tx}` : `${ox}:${cx(vx)}${Tx}`
    }
    const qx = "skyblockDevQuests",
      gx = "none",
      Vx = {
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
      Ix = "Compressed Messy Stone",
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
      yx = ["Stone", "Diorite", "Andesite", "Granite"],
      Ux = new Set(yx),
      kx = (Object.keys(lx), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const Mx = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function Jx(xx, Ex) {
      const Hx = Math.floor(5 * xx / (2 * Ex + 1));
      return Math.min(4, Math.max(0, Hx))
    }
    var ex = Hx(759);
    var mx = Hx(40183);
    var Lx = Hx(64134),
      Ox = Hx(4058),
      Wx = Hx(30),
      ix = Hx(11604);
    const zx = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      Nx = 1e3;

    function Cx(xx) {
      return Math.max(0, xx)
    }

    function sx(xx) {
      return 1 + .01 * Cx(xx)
    }

    function xE(xx) {
      return 1 + .005 * Cx(xx)
    }

    function EE(xx) {
      return 1 + .005 * Cx(xx)
    }

    function HE(xx) {
      return .01 * Cx(xx)
    }

    function KE(xx) {
      return 150 / (150 + Cx(xx))
    }

    function rE(xx) {
      return 1 + .002 * Cx(xx)
    }

    function vE(xx) {
      return Math.round(10 * xx) / 10
    }

    function BE(xx, Ex) {
      switch (xx) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: vE(100 * (xE(Ex) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: vE(100 * (sx(Ex) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: vE(100 * (EE(Ex) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: vE(100 * HE(Ex))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: vE(100 * (1 - KE(Ex)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: vE(100 * (rE(Ex) - 1))
          }
      }
    }

    function oE(xx) {
      return "farming" === xx ? 200 : 100
    }

    function fE(xx, Ex) {
      if (!Number.isSafeInteger(xx) || xx < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const Hx = oE(Ex),
        Kx = xx => function(xx, Ex) {
          return oE(xx) * Ex * (Ex + 1) / 2
        }(Ex, xx);
      let rx = Math.min(Nx, Math.floor((Math.sqrt(8 * xx / Hx + 1) - 1) / 2));
      return rx < Nx && Kx(rx + 1) <= xx ? rx++ : Kx(rx) > xx && rx--, {
        totalXp: xx,
        level: rx,
        xpIntoLevel: xx - Kx(rx),
        xpForNextLevel: rx === Nx ? null : Hx * (rx + 1)
      }
    }
    const cE = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function TE(xx) {
      return cE.has(xx)
    }
    const pE = new Set(hx.pb);

    function hE(xx) {
      return pE.has(xx)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const PE = {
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
      ZE = {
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
      jE = {
        ...ZE,
        ...Object.fromEntries(Object.entries(kx).map((xx => {
          let [Ex, Hx] = xx;
          return [Ex, 9 * ZE[Hx]]
        })))
      },
      YE = {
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
      SE = {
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
    const dE = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      GE = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function uE(xx) {
      return `rgb(${GE[xx].join(", ")})`
    }

    function aE(xx, Ex, Hx) {
      if (!Hx) return xx(Ex);
      const Kx = {};
      for (const [rx, vx] of Object.entries(Hx)) Kx[rx] = "string" === typeof vx ? vx : xx(vx.translationKey);
      return xx(Ex, Kx)
    }
    class RE {
      constructor(xx, Ex) {
        this.now = xx, this.getJournal = Ex, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(xx) {
        const Ex = tE(xx);
        if (Ex) this.pending.push(xx);
        else {
          const Ex = this.pending.findIndex(tE);
          this.pending.splice(-1 === Ex ? this.pending.length : Ex, 0, xx)
        }
        return (null === this.current || null !== this.followUp && !Ex) && (this.advance(), !0)
      }
      setHeld(xx) {
        return this.held = xx, !xx && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      zp() {
        const xx = this.getJournal(),
          Ex = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === Ex ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === Ex || void 0 === Ex ? void 0 : Ex.kind) && xx && xx.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === Ex || void 0 === Ex ? void 0 : Ex.kind)) {
          const xx = this.findFollowUp(this.current);
          if ("step" !== (null === xx || void 0 === xx ? void 0 : xx.kind) || xx.questId !== Ex.questId || xx.step.id !== Ex.step.id) return this.showFollowUp(xx, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(xx, Ex, Hx) {
        var Kx, rx, vx, Bx;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, xx, Hx);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, xx);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, xx, Ex);
        const {
          questCompletionKind: ox,
          questCompletionNameKey: fx
        } = this.current, cx = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, Tx = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, px = "step" === (null === (Kx = this.followUp) || void 0 === Kx ? void 0 : Kx.kind) ? this.followUp : null, hx = "explore" === (null === (rx = this.followUp) || void 0 === rx ? void 0 : rx.kind);
        let Px;
        return Px = hx ? xx("skyblockGame:questExploreTitle") : null !== px ? "quest" === ox ? xx("skyblockGame:questNextQuestTitle", {
          quest: xx(px.questNameKey)
        }) : xx("skyblockGame:questNextStepTitle") : xx("started" === ox ? "skyblockGame:questStartedTitle" : "quest" === ox ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? ox : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: Px,
          name: hx ? Ex("skyblockGame:questExploreName") : null !== px ? aE(Ex, px.step.nameKey, px.step.nameParams) : aE(Ex, fx, cx),
          description: hx ? Ex("skyblockGame:questExploreDescription") : null === px ? null : aE(Ex, px.step.descriptionKey, px.step.descriptionParams),
          reward: null === this.followUp && Tx > 0 ? Ex("skyblockGame:questCoinRewardSuffix", {
            amount: Tx.toLocaleString(Hx)
          }) : null,
          iconItem: null !== (vx = null === px || void 0 === px ? void 0 : px.step.questIconItem) && void 0 !== vx ? vx : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== px && (null === (Bx = this.getJournal()) || void 0 === Bx ? void 0 : Bx.trackedQuestId) === px.questId ? px.step.nameKey : null
        }
      }
      getSkillLevelView(xx, Ex, Hx) {
        let {
          skill: Kx,
          beforeLevel: rx,
          level: vx
        } = xx;
        const Bx = BE(Kx, rx),
          ox = BE(Kx, vx);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: Ex(`skyblockGame:${Kx}`),
          name: Ex("skyblockGame:skillLevelUp", {
            to: vx.toLocaleString(Hx)
          }),
          description: Bx.percent === ox.percent ? null : Ex(`${ox.translationKey}Change`, {
            before: Bx.percent.toLocaleString(Hx),
            after: ox.percent.toLocaleString(Hx)
          }),
          reward: null,
          iconItem: dE[Kx],
          accent: uE(Kx),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(xx, Ex) {
        let {
          landmarkNameKey: Hx
        } = xx;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: Ex("skyblockGame:landmarkDiscovered"),
          name: Ex(Hx),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(xx, Ex, Hx) {
        let {
          titleKey: Kx,
          textKey: rx,
          params: vx = {},
          nameKeys: Bx = {},
          iconItem: ox = null
        } = xx;
        const fx = {
          ...vx
        };
        for (const [cx, Tx] of Object.entries(Bx)) fx[cx] = Ex(Tx);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: Ex(Kx),
          name: Hx(rx, fx),
          description: null,
          reward: null,
          iconItem: ox,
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
      showFollowUp(xx, Ex) {
        null === xx || this.held ? this.advance() : (this.followUp = xx, this.token++, this.shownAt = this.now(), this.expiresAt = null !== Ex && void 0 !== Ex ? Ex : this.shownAt + this.durationMs())
      }
      findFollowUp(xx) {
        var Ex;
        const Hx = this.getJournal();
        if (!Hx || this.hasPendingQuestPopup() || tE(xx)) return null;
        const Kx = "started" === xx.questCompletionKind ? Hx.active.some((Ex => Ex.id === xx.questCompletionQuestId)) : "quest" === xx.questCompletionKind ? Hx.completed.some((Ex => Ex.id === xx.questCompletionQuestId)) : [...Hx.active, ...Hx.completed].some((Ex => Ex.id === xx.questCompletionQuestId && Ex.subquests.some((Ex => Ex.id === xx.questCompletionStepId && "completed" === Ex.status))));
        if (!Kx) return null;
        if ("quest" === xx.questCompletionKind && 0 === Hx.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const rx = Hx.active.find((xx => xx.id === Hx.trackedQuestId)),
          vx = null !== (Ex = null === rx || void 0 === rx ? void 0 : rx.subquests.find((xx => "ready" === xx.status))) && void 0 !== Ex ? Ex : null === rx || void 0 === rx ? void 0 : rx.subquests.find((xx => "active" === xx.status));
        return vx ? {
          kind: "step",
          questId: rx.id,
          questNameKey: rx.nameKey,
          step: vx
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((xx => !tE(xx)))
      }
      advance() {
        var xx;
        this.current = this.held ? null : null !== (xx = this.pending.shift()) && void 0 !== xx ? xx : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function tE(xx) {
      return AE(xx.questCompletionKind)
    }

    function AE(xx) {
      return "skillLevel" === xx || "landmark" === xx || "npcNote" === xx
    }
    var bE = Hx(64514),
      QE = Hx(64572),
      nE = Hx(64302),
      wE = Hx(3737);
    const DE = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function FE(xx) {
      const Ex = new wE.f(xx);
      return {
        radius: 45,
        squareness: 3,
        wobbles: DE.map((xx => {
          let {
            lobes: Hx,
            amount: Kx
          } = xx;
          return {
            lobes: Hx[Math.floor(Ex.next() * Hx.length)],
            amount: Kx[0] + Ex.next() * (Kx[1] - Kx[0]),
            phase: 2 * Ex.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function XE(xx) {
      let {
        radius: Ex,
        squareness: Hx,
        wobbles: Kx,
        samples: rx
      } = xx;
      const vx = [];
      for (let Bx = 0; Bx < rx; Bx++) {
        const xx = 2 * Math.PI * Bx / rx,
          ox = Math.cos(xx),
          fx = Math.sin(xx),
          cx = Ex * (Math.abs(ox) ** Hx + Math.abs(fx) ** Hx) ** (-1 / Hx) * Kx.reduce(((Ex, Hx) => {
            let {
              lobes: Kx,
              amount: rx,
              phase: vx
            } = Hx;
            return Ex + rx * Math.sin(Kx * xx + vx)
          }), 1);
        vx.push(`${(50+cx*ox).toFixed(2)} ${(50+cx*fx).toFixed(2)}`)
      }
      return `M${vx.join("L")}Z`
    }
    var qE = Hx(4631);
    const gE = ".InGameHeaderContainer, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class VE {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.hP = !1, this.mountCompass = xx => {
          var Ex;
          if (null === (Ex = this.stopLayout) || void 0 === Ex || Ex.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !xx || this.hP) return;
          const Hx = xx.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: xx,
            track: Hx,
            label: xx.querySelector(".SkyblockCompassLabel")
          }, Hx.replaceChildren();
          for (let rx = 0; rx < 4; rx++) {
            const xx = document.createElement("span");
            xx.className = "SkyblockCompassCardinal", Hx.appendChild(xx), this.cardinals.push(xx)
          }
          const Kx = (0, nE.c)(gE, [xx], this.layout);
          this.stopLayout = () => {
            Kx(), Hx.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = xx => {
          this.terrain = this.hP ? null : xx, this.render(this.frame)
        }, this.mountMinimapSearchArea = xx => {
          this.mountSearchArea("minimap", xx)
        }, this.mountMapSearchArea = xx => {
          this.mountSearchArea("map", xx)
        }, this.mountPlayer = xx => {
          this.player = this.hP ? null : xx, this.render(this.frame)
        }, this.mountWaypoint = xx => {
          var Ex, Hx;
          if (null === (Ex = this.stopWaypoint) || void 0 === Ex || Ex.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !xx || this.hP) return;
          const Kx = xx.querySelector(".SkyblockQuestWaypointMarker");
          Kx.replaceChildren((0, QE.b)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: xx,
            marker: Kx,
            clip: xx.querySelector(".SkyblockQuestWaypointTextClip"),
            text: xx.querySelector(".SkyblockQuestWaypointText"),
            label: xx.querySelector(".SkyblockQuestWaypointLabel"),
            distance: xx.querySelector(".SkyblockQuestWaypointDistance"),
            hint: xx.querySelector(".SkyblockQuestWaypointHint")
          };
          const rx = () => {
              this.waypointMarkerSize = {
                width: Kx.offsetWidth,
                height: Kx.offsetHeight
              }, this.waypointInset = {
                x: Kx.offsetWidth / 2 + 8,
                top: Kx.offsetHeight + 8,
                bottom: 8
              }
            },
            vx = new ResizeObserver((() => {
              rx(), this.render(this.frame)
            }));
          vx.observe(Kx, {
            box: "border-box"
          });
          const Bx = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", Bx), null === (Hx = window.visualViewport) || void 0 === Hx || Hx.addEventListener("resize", Bx), this.stopWaypoint = () => {
            var xx;
            vx.disconnect(), window.removeEventListener("resize", Bx), null === (xx = window.visualViewport) || void 0 === xx || xx.removeEventListener("resize", Bx)
          }, Bx(), rx(), this.render(this.frame)
        }, this.mountWaypointOrigin = xx => {
          var Ex;
          if (null === (Ex = this.stopWaypointOrigin) || void 0 === Ex || Ex.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = xx && !this.hP ? Number(xx.dataset.notificationToken) : null, xx && !this.hP && !(0, qE.b)()) {
            const Ex = {
              nameKey: xx.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = Ex;
            const Hx = () => {
                const Hx = xx.getBoundingClientRect();
                Ex.x = (Hx.left + Hx.width / 2) / window.innerWidth * 100, Ex.y = (Hx.top + Hx.height / 2) / window.innerHeight * 100
              },
              Kx = new ResizeObserver(Hx);
            Kx.observe(xx.parentElement), Kx.observe(xx), window.addEventListener("resize", Hx), this.stopWaypointOrigin = () => {
              Kx.disconnect(), window.removeEventListener("resize", Hx)
            }, Hx()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const xx = this.compass.root,
            Ex = getComputedStyle(xx),
            Hx = getComputedStyle(document.documentElement),
            Kx = parseFloat(Hx.fontSize),
            rx = parseFloat(Ex.getPropertyValue("--compass-icon-size")) * Kx,
            vx = "1" === Ex.getPropertyValue("--compass-fit-top").trim(),
            Bx = vx ? 1 : 8,
            ox = Array.from(document.querySelectorAll(gE), (xx => {
              var Ex;
              return (null !== (Ex = xx.querySelector(".MiddleTextTop")) && void 0 !== Ex ? Ex : xx).getBoundingClientRect()
            })).filter((xx => xx.width > 0 && xx.height > 0));
          let fx = (parseFloat(Hx.getPropertyValue("--notchTop")) || 0) + Bx,
            cx = "";
          if (vx) {
            const Ex = window.innerWidth / 2,
              Hx = xx.getBoundingClientRect().height,
              vx = [fx, ...ox.map((xx => Math.max(fx, xx.bottom + Bx)))].sort(((xx, Ex) => xx - Ex));
            for (const xx of vx) {
              let vx = Ex - 8;
              for (const Kx of ox) Kx.bottom + Bx <= xx || Kx.top >= xx + Hx + Bx || (vx = Math.min(vx, Kx.right <= Ex ? Ex - Kx.right - 8 : Kx.left - Ex - 8));
              const Tx = 2 * vx - rx;
              if (Tx >= 16 * Kx) {
                cx = `${Tx}px`, fx = xx;
                break
              }
            }
          }
          xx.style.maxWidth !== cx && (xx.style.maxWidth = cx);
          const Tx = xx.getBoundingClientRect(),
            px = this.compassSize.trackHalfWidth;
          if (Tx.width > 0) {
            const xx = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: xx.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * rx / xx.width
          }
          if (!cx)
            for (const hx of ox) hx.right > Tx.left - 8 && hx.left < Tx.right + 8 && (fx = Math.max(fx, hx.bottom + Bx));
          xx.style.top = `${fx}px`, this.compassSize.trackHalfWidth !== px && this.render(this.frame)
        }
      }
      mountSearchArea(xx, Ex) {
        this.searchAreas[xx] = this.hP ? null : Ex, this.render(this.frame)
      }
      render(xx) {
        if (this.hP) return;
        if (this.frame = xx, this.compass && (IE(this.compass.root, !xx), xx)) {
          const Ex = this.compassSize.trackHalfWidth / 50;
          xx.compass.cardinals.forEach(((xx, Hx) => {
            const Kx = this.cardinals[Hx];
            Kx.textContent !== xx.name && (Kx.textContent = xx.name), IE(Kx, xx.hidden), Kx.style.translate = xx.left * Ex + "px"
          }));
          const Hx = new Set;
          xx.compass.markers.forEach(((Kx, rx) => {
            var vx;
            Hx.add(Kx.id);
            let Bx = this.markers.get(Kx.id);
            Bx || (Bx = document.createElement("span"), Bx.className = "SkyblockCompassMarker", this.markers.set(Kx.id, Bx), this.compass.track.appendChild(Bx)), Bx.dataset.icon !== Kx.icon && (Bx.dataset.icon = Kx.icon, Bx.replaceChildren((0, QE.b)(Kx.icon))), Bx.style.color = null !== (vx = Kx.colour) && void 0 !== vx ? vx : "", Bx.style.translate = Kx.left * Ex + "px", Bx.style.zIndex = String(xx.compass.markers.length - rx), Bx.title !== Kx.name && (Bx.title = Kx.name)
          }));
          for (const [xx, Kx] of this.markers) Hx.has(xx) || (Kx.remove(), this.markers.delete(xx));
          this.compass.label.textContent !== xx.compass.label && (this.compass.label.textContent = xx.compass.label)
        }
        this.terrain && (IE(this.terrain, !(null !== xx && void 0 !== xx && xx.minimap)), null !== xx && void 0 !== xx && xx.minimap && (this.terrain.style.transform = xx.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", xx.minimap.iconRotation)));
        const Ex = null === xx || void 0 === xx ? void 0 : xx.searchArea;
        for (const Hx of [this.searchAreas.minimap, this.searchAreas.map])
          if (Hx && (IE(Hx, !Ex), Ex)) {
            if (this.searchAreaPath.seed !== Ex.shapeSeed && (this.searchAreaPath = {
                seed: Ex.shapeSeed,
                d: XE(FE(Ex.shapeSeed))
              }), Hx.dataset.shapeSeed !== Ex.shapeSeed) {
              Hx.dataset.shapeSeed = Ex.shapeSeed;
              for (const xx of Hx.querySelectorAll("path")) xx.setAttribute("d", this.searchAreaPath.d)
            }
            Hx.style.left = `${Ex.left}%`, Hx.style.top = `${Ex.top}%`, Hx.style.width = `${Ex.width}%`, Hx.style.height = `${Ex.height}%`
          } if (this.player && (IE(this.player, !(null !== xx && void 0 !== xx && xx.player) || xx.player.hidden), null !== xx && void 0 !== xx && xx.player && (this.player.style.left = `${xx.player.left}%`, this.player.style.top = `${xx.player.top}%`, this.player.style.setProperty("--map-player-rotation", xx.player.rotation))), this.waypoint) {
          const {
            root: Ex,
            marker: Hx,
            clip: Kx,
            text: rx,
            label: vx,
            distance: Bx,
            hint: ox
          } = this.waypoint, fx = !(null !== xx && void 0 !== xx && xx.waypoint) || null !== xx.waypoint.popupToken && xx.waypoint.popupToken !== this.waypointOriginToken;
          IE(Ex, fx);
          let cx = 1;
          const Tx = this.waypointLaunch;
          if (!fx && Tx && xx.waypoint.nameKey === Tx.nameKey) {
            const xx = performance.now();
            Tx.startedAt ??= xx, cx = Math.min(1, Math.max(0, (xx - Tx.startedAt - 450) / 1e3)), Hx.style.opacity = String(Math.min(1, (xx - Tx.startedAt) / 150)), 1 === cx && (this.waypointLaunch = null)
          } else Hx.style.opacity = "", Tx && null !== Tx.startedAt && (this.waypointLaunch = null);
          if (Ex.classList.toggle("Launching", cx < 1), null !== xx && void 0 !== xx && xx.waypoint) {
            const Ex = this.waypointInset,
              fx = "quest_talk" === xx.waypoint.markerIcon ? function(xx, Ex, Hx) {
                if (!xx.text || null === xx.blockHeight || 0 === xx.nearness) return xx;
                const Kx = xx.blockHeight / 100 * Hx.height,
                  rx = -xx.nearness * (lE * Kx + Ex.width / 2),
                  vx = xx.nearness * (yE * Kx + Ex.height / 2);
                return {
                  ...xx,
                  text: {
                    x: xx.text.x + rx / Hx.width * 100,
                    y: xx.text.y + vx / Hx.height * 100
                  }
                }
              }(xx.waypoint, this.waypointMarkerSize, this.viewport) : xx.waypoint,
              px = (0, bE.d)(fx, Ex, this.viewport),
              hx = cx * cx * (3 - 2 * cx),
              Px = cx < 1 ? Tx.x + (px.x - Tx.x) * hx : px.x,
              Zx = cx < 1 ? Tx.y + (px.y - Tx.y) * hx : px.y;
            Hx.style.translate = `${Px}vw ${Zx}vh`, Kx.style.clipPath = `inset(${Ex.top}px ${Ex.x}px ${Ex.bottom}px)`, IE(rx, cx < 1 || !xx.waypoint.text), rx.style.opacity = String(1 - xx.waypoint.nearness), xx.waypoint.text && (rx.style.translate = `${xx.waypoint.text.x}vw ${xx.waypoint.text.y}vh`), vx.textContent !== xx.waypoint.name && (vx.textContent = xx.waypoint.name), this.markerIcon !== xx.waypoint.markerIcon && (this.markerIcon = xx.waypoint.markerIcon, Hx.replaceChildren((0, QE.b)(this.markerIcon))), Bx.textContent !== xx.waypoint.distance && (Bx.textContent = xx.waypoint.distance), IE(ox, null === xx.waypoint.hint), null !== xx.waypoint.hint && ox.textContent !== xx.waypoint.hint && (ox.textContent = xx.waypoint.hint)
          }
        }
      }
      dispose() {
        var xx, Ex;
        this.mountWaypointOrigin(null), this.render(null), null === (xx = this.stopLayout) || void 0 === xx || xx.call(this), this.stopLayout = null, null === (Ex = this.stopWaypoint) || void 0 === Ex || Ex.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.hP = !0
      }
    }

    function IE(xx, Ex) {
      xx.hidden !== Ex && (xx.hidden = Ex)
    }
    const lE = .55,
      yE = .6;
    var UE = Hx(64724);
    const kE = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class ME {
      constructor(xx, Ex, Hx, Kx) {
        this.map = xx, this.quests = Ex, this.compass = Hx, this.display = new VE, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.hP = !1, this.snapshot = null, this.texts = new Map, this.translate = Kx
      }
      setTranslator(xx, Ex) {
        this.translate = xx, this.locale = Ex, this.metresFormat = new Intl.NumberFormat(Ex), this.texts.clear()
      }
      translateCached(xx, Ex) {
        const Hx = void 0 === Ex ? xx : `${xx} ${Ex}`;
        let Kx = this.texts.get(Hx);
        return void 0 === Kx && (this.texts.size >= 500 && this.texts.clear(), Kx = this.translate(xx, void 0 === Ex ? void 0 : {
          distance: Ex
        }), this.texts.set(Hx, Kx)), Kx
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(xx, Ex, Hx) {
        if (this.hP) return;
        if (!xx) return this.snapshot = null, void this.display.render(null);
        const Kx = this.map.getSnapshot().map,
          rx = Hx.cameraHeading,
          Bx = {
            ...this.display.compassSize,
            tanHalfFovX: Hx.tanHalfFovX,
            pitch: Hx.cameraPitch
          },
          ox = [];
        if (Kx)
          for (const vx of this.compass.frame(xx, rx, Ex)) {
            const xx = Zx(vx.offset, Bx);
            null !== xx && ox.push({
              ...vx,
              left: xx
            })
          }
        const fx = function(xx, Ex) {
            const Hx = [],
              Kx = xx => "quest" === xx.kind ? xx.distance - 1 : xx.distance,
              rx = [...xx].sort(((xx, Ex) => Kx(xx) - Kx(Ex) || xx.id.localeCompare(Ex.id)));
            for (const vx of rx) {
              let xx = !1;
              if ("quest" !== vx.kind)
                for (const Kx of Hx)
                  if (Math.abs(Kx.left - vx.left) < Ex) {
                    xx = !0;
                    break
                  } xx || Hx.push(vx)
            }
            return Hx
          }(ox, this.display.compassSpacing),
          cx = function(xx) {
            let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              Hx = null;
            for (const Kx of xx) Math.abs(Kx.offset) <= Ex && (!Hx || Kx.distance < Hx.distance || Kx.distance === Hx.distance && Math.abs(Kx.offset) < Math.abs(Hx.offset)) && (Hx = Kx);
            return Hx
          }(fx),
          Tx = xx => {
            var Ex;
            return null !== (Ex = xx.displayName) && void 0 !== Ex ? Ex : this.translateCached(xx.nameKey)
          },
          px = {
            compass: {
              markers: fx.map((xx => ({
                id: xx.id,
                icon: xx.icon,
                colour: xx.colour,
                name: Tx(xx),
                left: xx.left
              }))),
              cardinals: UE.e.map((xx => {
                let {
                  name: Ex,
                  bearing: Hx
                } = xx;
                const Kx = Zx(hx.e.computeShortestRotation(rx, Hx), Bx);
                return {
                  name: Ex,
                  left: null !== Kx && void 0 !== Kx ? Kx : 0,
                  hidden: null === Kx
                }
              })),
              label: cx ? `${Tx(cx)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",ax(cx.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== Kx && void 0 !== Kx && Kx.background) {
          const Ex = xx[0] - Kx.mapOrigin[0],
            Hx = xx[2] - Kx.mapOrigin[2],
            {
              rotation: Bx,
              transform: ox
            } = (0, vx.c)(Ex, Hx, rx, Kx.background.bounds);
          px.minimap = {
            transform: ox,
            iconRotation: -Bx + "rad"
          };
          const [fx, cx] = (0, vx.b)(Ex, Hx, Kx.background.bounds);
          px.player = {
            left: fx,
            top: cx,
            hidden: fx < 0 || cx < 0 || fx > 100 || cx > 100,
            rotation: -Bx + "rad"
          }
        }
        const {
          waypoint: Px
        } = this.quests.getSnapshot();
        if ("search" === (null === Px || void 0 === Px ? void 0 : Px.questMarkerIcon) && null !== Kx && void 0 !== Kx && Kx.background) {
          const {
            bounds: xx
          } = Kx.background, [Ex, Hx] = (0, vx.b)(Px.position[0] - Kx.mapOrigin[0], Px.position[2] - Kx.mapOrigin[2], xx);
          px.searchArea = {
            left: Ex,
            top: Hx,
            width: 6400 / (xx.mapMaxX - xx.mapMinX),
            height: 6400 / (xx.mapMaxZ - xx.mapMinZ),
            shapeSeed: Px.nameKey
          }
        }
        const jx = this.quests.getNotificationSnapshot(),
          Yx = "completion" === (null === jx || void 0 === jx ? void 0 : jx.phase) && !AE(jx.kind);
        if (Px && !Yx) {
          const Ex = Math.hypot(...Px.position.map(((Ex, Hx) => Ex - xx[Hx]))),
            Kx = Math.round(Ex),
            rx = "talk" === Px.questMarkerIcon ? Math.min(1, Math.max(0, (10 - Ex) / 5)) : 0,
            vx = Hx.projectWorldPosToViewport(Px.position),
            Bx = vx && Hx.projectWorldPosToViewport([Px.position[0], Px.position[1] - 1, Px.position[2]]);
          px.waypoint = {
            ...Hx.projectWorldPosToScreenPos(Px.position),
            text: vx,
            nearness: rx * rx * (3 - 2 * rx),
            blockHeight: vx && Bx ? Bx.y - vx.y : null,
            name: this.translateCached(Px.nameKey),
            nameKey: Px.nameKey,
            markerIcon: Px.questMarkerIcon ? kE[Px.questMarkerIcon] : "quest",
            popupToken: (null === jx || void 0 === jx ? void 0 : jx.waypointNameKey) === Px.nameKey ? jx.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(Kx)),
            hint: "search" === Px.questMarkerIcon && Math.hypot(Px.position[0] - xx[0], Px.position[2] - xx[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = px, this.display.render(px)
      }
      dispose() {
        this.hP = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const JE = "skyblockSkillsView";
    class eE extends cx {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Hx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xx => xx,
          Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          rx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : xx => xx;
        super(xx, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = Ex, this.translate = Hx, this.locale = Kx, this.itemName = rx, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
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
      setTranslator(xx, Ex, Hx) {
        this.translate = xx, Ex !== this.locale && (this.numberFormat = new Intl.NumberFormat(Ex)), this.locale = Ex, this.itemName = Hx, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(xx) {
        let Ex = this.skillText.get(xx);
        return Ex || (Ex = {
          label: this.translate(`skyblockGame:${xx}`),
          description: this.translate(`skyblockGame:${xx}Description`)
        }, this.skillText.set(xx, Ex)), Ex
      }
      sources(xx) {
        if ("mining" === xx || "fishing" === xx) return this.buildSources(xx);
        let Ex = this.sourceText.get(xx);
        return Ex || (Ex = this.buildSources(xx), this.sourceText.set(xx, Ex)), Ex
      }
      buildSources(xx) {
        const Ex = this.translate;
        return "exploration" === xx ? [Ex("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), Ex("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === xx ? [Ex("skyblockGame:logSource", {
          xp: this.number(PE["Maple Log"])
        })] : "combat" === xx ? [Ex("skyblockGame:creatureKillSource"), Ex("skyblockGame:noEnvironmentalXp")] : "farming" === xx ? [Ex("skyblockGame:cropSource", {
          xp: this.number(YE["Wheat|FreshlyGrown"])
        }), Ex("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), Ex("skyblockGame:noYoungCropXp")] : Object.entries("mining" === xx ? jE : SE).map((xx => {
          let [Hx, Kx] = xx;
          return Ex("skyblockGame:itemXpSource", {
            item: this.itemName(Hx),
            xp: this.number(Kx)
          })
        }))
      }
      number(xx) {
        return this.numberFormat.format(xx)
      }
      benefit(xx, Ex) {
        const Hx = BE(xx, Ex);
        return this.translate(Hx.translationKey, {
          bonus: this.number(Hx.percent)
        })
      }
      Lp(xx) {
        if (!this.hP) {
          if ("snapshot" === xx.kind) this.progress = xx.progress, this.pending.clear(), this.recent = null;
          else if ("award" === xx.kind && this.progress) {
            const {
              award: Ex
            } = xx;
            this.progress = {
              ...this.progress,
              [Ex.skill]: Ex.after
            };
            for (const [xx, Kx] of this.pending) Kx.skill === Ex.skill && this.pending.delete(xx);
            const Hx = Ex.after.level > Ex.before.level;
            this.recordGain(Ex.skill, Ex.amount, Hx ? ++this.nextLevelUpToken : null), Hx && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: Ex.skill,
              beforeLevel: Ex.before.level,
              level: Ex.after.level
            })
          } else {
            if ("rejectBlock" === xx.kind) return void this.rejectBlock(xx.position);
            if ("open" === xx.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(xx, Ex, Hx) {
        if (!this.progress || this.hP || Hx) return;
        const Kx = function(xx, Ex) {
          const Hx = xx.split("|")[0];
          return "Air" === Ex || Ex === `Barkless ${xx}` ? Object.hasOwn(PE, Hx) ? {
            skill: "foraging",
            amount: PE[Hx]
          } : "Air" !== Ex ? null : Object.hasOwn(jE, xx) ? {
            skill: "mining",
            amount: jE[xx]
          } : TE(xx) ? {
            skill: "farming",
            amount: 10
          } : hE(xx) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(YE, xx) ? {
            skill: "farming",
            amount: YE[xx]
          } : Object.hasOwn(lx, xx) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(Ex, "Air");
        if (!Kx) return;
        const rx = xx.join(",");
        if (this.pending.has(rx)) return;
        const vx = this.predictedProgress(Kx.skill).totalXp + Kx.amount;
        Number.isSafeInteger(vx) && (this.pending.set(rx, {
          ...Kx,
          expires: this.now() + 2e3
        }), this.recordGain(Kx.skill, 0), this.emit())
      }
      rejectBlock(xx) {
        this.pending.delete(xx.join(",")) && this.emit()
      }
      zp() {
        if (this.hP) return;
        let xx = !1;
        for (const [Ex, Hx] of this.pending) Hx.expires <= this.now() && (this.pending.delete(Ex), xx = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, xx = !0), xx && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(xx, Ex) {
        var Hx, Kx;
        let rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const vx = (null === (Hx = this.recent) || void 0 === Hx ? void 0 : Hx.skill) === xx && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          Bx = (null === (Kx = this.recent) || void 0 === Kx ? void 0 : Kx.skill) === xx && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: xx,
          confirmed: vx + Ex,
          expires: this.now() + 3e3,
          levelUpToken: null !== rx && void 0 !== rx ? rx : Bx
        }
      }
      pendingXp(xx) {
        let Ex = 0;
        for (const Hx of this.pending.values()) Hx.skill === xx && (Ex += Hx.amount);
        return Ex
      }
      predictedProgress(xx) {
        const Ex = this.progress[xx],
          Hx = this.pendingXp(xx);
        return Hx ? fE(Ex.totalXp + Hx, xx) : Ex
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var xx, Ex, Hx;
        const Kx = this.progress ? zx.map((xx => {
            const Ex = this.predictedProgress(xx);
            return {
              ...this.text(xx),
              icon: dE[xx],
              benefit: this.benefit(xx, Ex.level),
              sources: this.sources(xx),
              id: xx,
              selected: xx === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(Ex.level)
              }),
              xp: null === Ex.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(Ex.xpIntoLevel),
                target: this.number(Ex.xpForNextLevel)
              }),
              percent: null === Ex.xpForNextLevel ? 100 : Math.min(100, Ex.xpIntoLevel / Ex.xpForNextLevel * 100)
            }
          })) : [],
          rx = Kx.find((xx => {
            var Ex;
            return xx.id === (null === (Ex = this.recent) || void 0 === Ex ? void 0 : Ex.skill)
          })),
          vx = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: Kx,
          detail: null !== (xx = Kx.find((xx => xx.selected))) && void 0 !== xx ? xx : null,
          overallLevel: this.progress ? zx.reduce(((xx, Ex) => xx + this.predictedProgress(Ex).level), 0) : null,
          hud: rx && vx > 0 ? {
            skill: rx,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(vx)
            }),
            levelUpToken: null !== (Ex = null === (Hx = this.recent) || void 0 === Hx ? void 0 : Hx.levelUpToken) && void 0 !== Ex ? Ex : null,
            colour: uE(rx.id)
          } : null
        }
      }
    }
    const mE = Math.max(1600, 600, 950) + 400,
      LE = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      OE = "skyblockQuestsView",
      WE = "skyblockQuestNotificationView";
    class iE extends cx {
      constructor(xx, Ex, Hx) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          vx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          Bx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          ox = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(xx, rx, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = Ex, this.translate = Hx, this.now = vx, this.locale = Bx, this.publishNotification = ox, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var xx, Ex;
          this.selected = null !== (xx = null === (Ex = this.authoritative) || void 0 === Ex ? void 0 : Ex.trackedQuestId) && void 0 !== xx ? xx : null, this.show()
        }, this.select = xx => {
          this.selected = xx, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const xx = this.snapshot.detail;
          !this.hP && null !== xx && void 0 !== xx && xx.canTrack && (this.trackReplyDeadline = this.now() + Kx.c, this.requestTracking(xx.id), this.emit())
        }, this.viewDialogue = () => {
          const xx = this.snapshot.detail;
          var Ex;
          xx && (null === (Ex = this.onViewDialogue) || void 0 === Ex || Ex.call(this, xx.id))
        }, this.notifications = new RE(vx, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var xx, Ex;
        return null !== (xx = null === (Ex = this.authoritative) || void 0 === Ex ? void 0 : Ex.trackedQuestId) && void 0 !== xx ? xx : null
      }
      notify(xx) {
        !this.hP && this.notifications.enqueue(xx) && this.emitNotification()
      }
      setNotificationsHeld(xx) {
        (this.notifications.setHeld(xx) || xx) && this.emitNotification()
      }
      zp() {
        var xx, Ex;
        if (this.hP) return;
        this.notifications.zp() && this.emitNotification();
        let Hx = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, Hx = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, Hx = !0);
        const Kx = zE(this.authoritative);
        null !== Kx && void 0 !== Kx && null !== (xx = Kx.questClock) && void 0 !== xx && xx.running && this.clockText(Kx) !== (null === (Ex = this.snapshot.tracked) || void 0 === Ex ? void 0 : Ex.clock) && (Hx = !0), Hx && this.emit()
      }
      setTranslator(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = xx, this.locale = Ex, this.emitNotification(), this.emit()
      }
      Lp(xx) {
        if (!this.hP)
          if ("completion" === xx.kind) this.notify(xx.questCompletion);
          else if ("landmark" === xx.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: xx.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === xx.kind) {
          var Ex, Hx, Kx;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: xx.npcNoteTitleKey,
            textKey: xx.npcNoteTextKey,
            params: null !== (Ex = xx.npcNoteParams) && void 0 !== Ex ? Ex : {},
            nameKeys: null !== (Hx = xx.npcNoteNameKeys) && void 0 !== Hx ? Hx : {},
            iconItem: null !== (Kx = xx.npcNoteIconItem) && void 0 !== Kx ? Kx : null
          })
        } else if ("open" === xx.kind) this.show();
        else if ("guidance" === xx.kind) this.waypoint = xx.waypoint, this.compassTarget = xx.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === xx.kind) {
          this.authoritative = xx.snapshot, this.notifications.zp() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const Ex = this.trackedStepPulse;
          this.updateTrackedStepPulse(xx.snapshot), this.emit(), this.trackedStepPulse > Ex && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.hP || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var xx;
        return null !== (xx = this.translateWithIcons) && void 0 !== xx ? xx : this.translate
      }
      clockText(xx) {
        const Ex = xx.questClock;
        if (!Ex) return null;
        const Hx = Ex.elapsedMs + (Ex.running ? this.now() - this.receivedAt : 0);
        return void 0 === Ex.countdownFromMs ? Xx(Hx, !1) : Xx(1e3 * Math.ceil(Math.max(0, Ex.countdownFromMs - Hx) / 1e3), !1)
      }
      updateTrackedStepPulse(xx) {
        var Ex, Hx, Kx;
        const rx = zE(xx);
        if (!rx) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const vx = xx => rx.subquests.filter((Ex => xx(Ex.status))).map((xx => xx.id)),
          Bx = vx((xx => "completed" === xx || "skipped" === xx)),
          ox = vx((xx => "locked" !== xx)),
          fx = (null === (Ex = this.trackedSteps) || void 0 === Ex ? void 0 : Ex.questId) === rx.id && rx.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (fx) {
          const xx = Bx.filter((xx => !fx.finished.has(xx))),
            Ex = vx((xx => "active" === xx || "ready" === xx)).filter((xx => !fx.unlocked.has(xx)));
          xx.length > 0 && this.trackedStepPulse++, (xx.length > 0 || Ex.length > 0) && (this.trackedChange = {
            finished: new Set(xx),
            unlocked: new Set(Ex),
            expiresAt: this.now() + mE
          })
        } else {
          var cx;
          this.trackedStepPulse = (null === (cx = this.trackedSteps) || void 0 === cx ? void 0 : cx.questId) === rx.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: rx.id,
          progress: rx.progress,
          finished: new Set([...null !== (Hx = null === fx || void 0 === fx ? void 0 : fx.finished) && void 0 !== Hx ? Hx : [], ...Bx]),
          unlocked: new Set([...null !== (Kx = null === fx || void 0 === fx ? void 0 : fx.unlocked) && void 0 !== Kx ? Kx : [], ...ox])
        }
      }
      entry(xx, Ex) {
        var Hx, Kx;
        const rx = xx.id === (null === (Hx = this.authoritative) || void 0 === Hx ? void 0 : Hx.trackedQuestId),
          vx = null !== this.trackReplyDeadline,
          Bx = this.questTextTranslator(),
          ox = xx.subquests.map((Ex => {
            var Hx, Kx, vx, ox, fx, cx;
            const Tx = null !== (Hx = Ex.handInNpcName) && void 0 !== Hx ? Hx : xx.giverName,
              px = this.translate("skyblockGame:progress", {
                current: Ex.progress.toLocaleString(this.locale),
                target: Ex.target.toLocaleString(this.locale)
              }),
              hx = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: Tx ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [Ex.status],
              Px = "active" === Ex.status || "ready" === Ex.status;
            return {
              id: Ex.id,
              name: aE(Bx, Ex.nameKey, Ex.nameParams),
              description: aE(Bx, Ex.descriptionKey, Ex.descriptionParams),
              progress: px,
              status: Ex.status,
              statusLabel: hx ? this.translate(hx, {
                npc: Tx
              }) : px,
              iconItem: Px && null !== (Kx = Ex.questIconItem) && void 0 !== Kx ? Kx : null,
              barPercent: "active" === Ex.status && Ex.showsProgressBar ? Math.min(100, 100 * Ex.progress / Ex.target) : null,
              justFinished: rx && null !== (vx = null === (ox = this.trackedChange) || void 0 === ox ? void 0 : ox.finished.has(Ex.id)) && void 0 !== vx && vx,
              justUnlocked: rx && null !== (fx = null === (cx = this.trackedChange) || void 0 === cx ? void 0 : cx.unlocked.has(Ex.id)) && void 0 !== fx && fx
            }
          }));
        return {
          id: xx.id,
          name: aE(Bx, xx.nameKey, xx.nameParams),
          description: aE(Bx, xx.descriptionKey, xx.descriptionParams),
          progress: Ex ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: xx.progress.toLocaleString(this.locale),
            target: xx.target.toLocaleString(this.locale)
          }),
          completed: Ex,
          tracked: rx,
          selected: xx.id === this.selected,
          canTrack: !Ex && !rx && !vx,
          trackLabel: this.translate(rx ? "skyblockGame:trackingQuest" : vx ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== xx.id,
          subquests: ox,
          focusStep: null !== (Kx = ox.find((xx => null !== xx.barPercent))) && void 0 !== Kx ? Kx : null,
          clock: this.clockText(xx)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx, cx;
        const Tx = [...null !== (xx = null === (Ex = this.authoritative) || void 0 === Ex ? void 0 : Ex.active) && void 0 !== xx ? xx : [], ...null !== (Hx = null === (Kx = this.authoritative) || void 0 === Kx ? void 0 : Kx.completed) && void 0 !== Hx ? Hx : []];
        var px, hx, Px, Zx;
        Tx.some((xx => xx.id === this.selected)) || (this.selected = null !== (px = null !== (hx = null === (Px = this.authoritative) || void 0 === Px ? void 0 : Px.trackedQuestId) && void 0 !== hx ? hx : null === (Zx = Tx[0]) || void 0 === Zx ? void 0 : Zx.id) && void 0 !== px ? px : null);
        const jx = null !== (rx = null === (vx = this.authoritative) || void 0 === vx ? void 0 : vx.active.map((xx => this.entry(xx, !1)))) && void 0 !== rx ? rx : [];
        jx.sort(((xx, Ex) => Number(Ex.tracked) - Number(xx.tracked)));
        const Yx = null !== (Bx = null === (ox = this.authoritative) || void 0 === ox ? void 0 : ox.completed.map((xx => this.entry(xx, !0)))) && void 0 !== Bx ? Bx : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: jx,
          completed: Yx,
          completedExpanded: this.completedExpanded,
          detail: null !== (fx = [...jx, ...Yx].find((xx => xx.selected))) && void 0 !== fx ? fx : null,
          tracked: null !== (cx = jx.find((xx => xx.tracked))) && void 0 !== cx ? cx : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function zE(xx) {
      var Ex;
      return null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.active.find((Ex => Ex.id === xx.trackedQuestId))) && void 0 !== Ex ? Ex : null
    }
    const NE = "skyblockDungeonsView";
    class CE extends cx {
      constructor(xx, Ex) {
        let Hx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          Kx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(xx, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = Ex, this.locale = Hx, this.requestEnter = Kx, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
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
            Ex = null === xx || void 0 === xx ? void 0 : xx.difficulties[this.pageIndex];
          void 0 !== Ex && null !== Ex.unlockedBoss && (this.close(), this.requestEnter(xx.id, Ex.difficulty))
        }
      }
      setTranslator(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = xx, this.locale = Ex, this.emit()
      }
      Lp(xx) {
        var Ex, Hx;
        if (!this.hP) return "open" === xx.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== xx.kind ? "snapshot" === xx.kind && (this.authoritative = xx.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (Ex = null === (Hx = this.pickerEntry()) || void 0 === Hx ? void 0 : Hx.difficulties.length) && void 0 !== Ex ? Ex : 1) - 1)), null === xx.snapshot && this.open ? this.close() : this.emit()) : this.choose(xx.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(xx) {
        var Ex;
        const Hx = null === (Ex = this.authoritative) || void 0 === Ex ? void 0 : Ex.dungeons.find((Ex => Ex.id === xx));
        void 0 !== Hx ? this.open && this.pickerDungeonId === xx || (this.pickerDungeonId = xx, this.pageIndex = Math.max(0, Hx.difficulties.findLastIndex((xx => null !== xx.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${xx}`)
      }
      turnTo(xx) {
        var Ex, Hx;
        const Kx = null !== (Ex = null === (Hx = this.pickerEntry()) || void 0 === Hx ? void 0 : Hx.difficulties.length) && void 0 !== Ex ? Ex : 0;
        xx < 0 || xx >= Kx || xx === this.pageIndex || (this.pageIndex = xx, this.emit())
      }
      pickerEntry() {
        var xx, Ex;
        return null !== (xx = null === (Ex = this.authoritative) || void 0 === Ex ? void 0 : Ex.dungeons.find((xx => xx.id === this.pickerDungeonId))) && void 0 !== xx ? xx : null
      }
      difficulty(xx) {
        const Ex = xx.completions > 0,
          Hx = null === xx.bestMs ? null : Xx(xx.bestMs);
        return {
          difficulty: xx.difficulty,
          label: this.translate(Dx[xx.difficulty]),
          colour: Fx[xx.difficulty],
          beaten: Ex,
          bestTime: Hx,
          completions: xx.completions,
          summary: Ex ? [null === Hx ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: Hx
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: xx.completions.toLocaleString(this.locale)
          })].filter((xx => null !== xx)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(xx) {
        const Ex = xx.difficulties.map((xx => this.difficulty(xx))),
          Hx = Ex.filter((xx => xx.beaten)).length;
        return {
          id: xx.id,
          name: this.translate(xx.nameKey),
          selected: xx.id === this.selected,
          beatenSummary: `${Hx} / ${Ex.length}`,
          difficulties: Ex
        }
      }
      picker() {
        const xx = this.pickerEntry();
        if (null === xx || 0 === xx.difficulties.length) return null;
        const Ex = xx.difficulties.map(((Ex, Hx) => {
          var Kx, rx, vx, Bx;
          const ox = Ex.unlockedBoss,
            fx = null === ox ? this.lockedHint(xx, Hx) : null;
          return {
            ...this.difficulty(Ex),
            unlocked: null !== ox,
            bossName: null === ox ? null : this.translate(ox.bossNameKey),
            bossMobType: null !== (Kx = null === ox || void 0 === ox ? void 0 : ox.bossMobType) && void 0 !== Kx ? Kx : null,
            bossMobVariation: null !== (rx = null === ox || void 0 === ox ? void 0 : ox.bossMobVariation) && void 0 !== rx ? rx : null,
            lockedHint: null !== (vx = null === fx || void 0 === fx ? void 0 : fx.text) && void 0 !== vx ? vx : null,
            lockedHintHighlight: null !== (Bx = null === fx || void 0 === fx ? void 0 : fx.highlight) && void 0 !== Bx ? Bx : null,
            current: Hx === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(xx.nameKey),
          pages: Ex,
          page: Ex[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < Ex.length - 1
        }
      }
      lockedHint(xx, Ex) {
        var Hx, Kx, rx;
        if (0 === Ex && "number" === typeof xx.combatLevelLock) {
          const Ex = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: xx.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: Ex,
            colour: uE("combat"),
            icon: dE.combat
          })
        }
        const vx = null !== (Hx = null === (Kx = this.authoritative) || void 0 === Kx ? void 0 : Kx.dungeons) && void 0 !== Hx ? Hx : [],
          Bx = Ex > 0 ? xx : null !== (rx = vx[vx.indexOf(xx) - 1]) && void 0 !== rx ? rx : null,
          ox = Ex > 0 ? xx.difficulties[Ex - 1] : null === Bx || void 0 === Bx ? void 0 : Bx.difficulties[0];
        if (null === Bx || void 0 === ox) return null;
        const fx = this.translate(Bx.nameKey);
        if (null === ox.unlockedBoss) return Bx === xx ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, ox.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: fx
        }, ox.difficulty);
        const cx = this.translate(ox.unlockedBoss.bossNameKey);
        return Bx === xx ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: cx
        }, ox.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: cx,
            dungeon: fx
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(xx, Ex, Hx) {
        return this.hintHighlighting(xx, Ex, "difficulty", {
          name: this.translate(Dx[Hx]),
          colour: Fx[Hx],
          icon: null
        })
      }
      hintHighlighting(xx, Ex, Hx, Kx) {
        let {
          name: rx,
          colour: vx,
          icon: Bx
        } = Kx;
        const ox = this.translate(xx, {
          ...Ex,
          [Hx]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(xx, {
            ...Ex,
            [Hx]: rx
          }),
          highlight: 2 === ox.length ? {
            before: ox[0],
            name: rx,
            after: ox[1],
            colour: vx,
            icon: Bx
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var xx, Ex, Hx;
        const Kx = null !== (xx = null === (Ex = this.authoritative) || void 0 === Ex ? void 0 : Ex.dungeons) && void 0 !== xx ? xx : [];
        var rx, vx;
        Kx.some((xx => xx.id === this.selected)) || (this.selected = null !== (rx = null === (vx = Kx[0]) || void 0 === vx ? void 0 : vx.id) && void 0 !== rx ? rx : null);
        const Bx = Kx.map((xx => this.entry(xx)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: Bx,
          detail: null !== (Hx = Bx.find((xx => xx.selected))) && void 0 !== Hx ? Hx : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const sE = ["mining", "farming", "foraging", "fishing", "combat"],
      xH = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      EH = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function HH() {
      for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
      return Ex.map(((xx, Ex) => ({
        amount: xx,
        coins: xH[Ex],
        xp: EH[Ex]
      })))
    }
    const KH = HH(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      rH = HH(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      vH = HH(50, 100, 250, 500, 1e3, 2500, 5e3),
      BH = HH(25, 50, 100, 250, 500, 1e3),
      oH = HH(10, 25, 50, 100, 250, 500, 1e3),
      fH = HH(1, 5, 10, 25, 50);

    function cH(xx, Ex) {
      return {
        id: xx,
        category: "fishing",
        item: Ex,
        drops: [Ex],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oH
      }
    }
    const TH = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: rH
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: vH
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: vH
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: BH
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: BH
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: rH
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: KH
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: KH
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: KH
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: vH
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: rH
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: rH
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: rH
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: vH
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: vH
      }, cH("wheatfish", "Wheatfish"), cH("darter", "Darter"), cH("sunset_minnow", "Sunset Minnow"), cH("root_flounder", "Root Flounder"), cH("greenfin_loach", "Greenfin Loach"), cH("red_strongfish", "Red Strongfish"), cH("green_strongfish", "Green Strongfish"), cH("boomerang_fish", "Boomerang Fish"), cH("seahorse", "Seahorse"), cH("spined_stickleback", "Spined Stickleback"), cH("moon_strongfish", "Moon Strongfish"), cH("boulder_bass", "Boulder Bass"), cH("grass_snapper", "Grass Snapper"), cH("crystal_wheatfish", "Crystalized Wheatfish", fH), cH("moonstone_pupfish", "Moonstone Pupfish", fH), cH("reedglass_minnow", "Reedglass Minnow"), cH("mangrove_herring", "Mangrove Herring"), cH("mudline_perch", "Mudline Perch"), cH("coastal_mullet", "Coastal Mullet"), cH("reef_sardine", "Reef Sardine"), cH("root_perch", "Root Perch"), cH("driftwood_catfish", "Driftwood Catfish"), cH("aether_minnow", "Aether Minnow"), cH("needlefish", "Tri-Pointed Needlefish"), cH("threadfin_bream", "Threadfin Bream"), cH("mudbelly_tilapia", "Mudbelly Tilapia"), cH("rotslab_eel", "Rotslab Eel"), cH("polarflash_electron", "Polarflash Electron"), cH("mireback_carp", "Mireback Carp"), cH("blackwater_bream", "Blackwater Bream"), cH("stone_grouper", "Stone Grouper"), cH("shadeback_ray", "Shadeback Ray"), cH("glacial_silverfish", "Glacial Silverfish"), cH("hatchetfish", "Hatchetfish"), cH("moonlit_boomerang", "Moonlit Boomerang Fish"), cH("murkborne_ray", "Murkborne Ray"), cH("bamboo_catfish", "Bamboo Catfish"), cH("mossback_arapaima", "Mossback Arapaima"), cH("murk_stingray", "Murk Stingray"), cH("channel_sawfish", "Channel Sawfish"), cH("boned_sturgeon", "Boned Sturgeon"), cH("oarfish", "Oarfish"), cH("snakehead", "Snakehead", fH), cH("eldertide_leviathan", "Eldertide Leviathan", fH), cH("pithead", "Pithead"), cH("electric_eel", "Electric Eel"), cH("shadow_darter", "Shadow Darter"), cH("abyss_carp", "Abyss Carp"), cH("nomai_moray", "Nomai Moray"), cH("silver_dragonfish", "Silver Dragonfish"), cH("giant_moray", "Giant Moray"), cH("coelacanth", "Coelacanth", fH), cH("frost_herring", "Frost Herring"), cH("permafrost_halibut", "Permafrost Halibut"), cH("glacial_lanternfish", "Glacial Lanternfish"), cH("frozen_grenadier", "Frozen Grenadier"), cH("blackfin_icefish", "Blackfin Icefish"), cH("moonfish", "Moonfish"), cH("alpha_strongfish", "Alpha Moon Strongfish"), cH("deep_lanternfish", "Deepwater Lanternfish", fH), cH("pearlescent_moonfish", "Pearlescent Moonfish", fH), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: rH
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: BH
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: BH
      }],
      pH = (new Map(TH.map((xx => [xx.id, xx]))), new Map),
      hH = new Map;
    for (const go of TH) {
      for (const [xx, Ex] of Object.entries(null !== (PH = go.blocks) && void 0 !== PH ? PH : {})) {
        var PH;
        pH.set(xx, {
          collection: go,
          amount: Ex
        })
      }
      for (const xx of null !== (ZH = go.drops) && void 0 !== ZH ? ZH : []) {
        var ZH;
        hH.set(xx, go)
      }
    }

    function jH(xx, Ex) {
      let Hx = 0;
      for (; Hx < xx.tiers.length && Ex >= xx.tiers[Hx].amount;) Hx++;
      return Hx
    }
    const YH = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function SH(xx) {
      return YH[xx - 1]
    }
    const dH = "skyblockCollectionsView";
    class GH extends cx {
      constructor(xx, Ex) {
        let Hx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          Kx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : xx => xx;
        super(xx, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = Ex, this.locale = Hx, this.itemName = Kx, this.counts = null, this.category = "mining", this.selected = TH[0].id, this.snapshot = {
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
      setTranslator(xx, Ex, Hx) {
        this.translate = xx, this.locale = Ex, this.itemName = Hx, this.emit()
      }
      Lp(xx) {
        if (!this.hP)
          if ("collOpen" !== xx.kind) {
            (xx.collFull || null === this.counts) && (this.counts = new Map);
            for (const [Ex, Hx] of xx.collCounts) this.counts.set(Ex, Hx);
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
        const Ex = this.inCategory(this.category).map((xx => this.collectionView(xx))),
          Hx = TH.reduce(((xx, Ex) => xx + this.tierOf(Ex)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: sE.map((xx => this.categoryView(xx))),
          collections: Ex,
          detail: null !== (xx = Ex.find((xx => xx.selected))) && void 0 !== xx ? xx : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(Hx)
          })
        }
      }
      categoryView(xx) {
        const Ex = this.inCategory(xx),
          Hx = Ex.reduce(((xx, Ex) => xx + this.tierOf(Ex)), 0),
          Kx = Ex.reduce(((xx, Ex) => xx + Ex.tiers.length), 0);
        return {
          id: xx,
          label: this.translate(`skyblockGame:${xx}`),
          icon: dE[xx],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(Hx),
            target: this.number(Kx)
          }),
          selected: xx === this.category
        }
      }
      collectionView(xx) {
        var Ex, Hx;
        const Kx = null !== (Ex = this.counts.get(xx.id)) && void 0 !== Ex ? Ex : 0,
          rx = jH(xx, Kx),
          vx = null !== (Hx = xx.tiers[rx]) && void 0 !== Hx ? Hx : null,
          Bx = 0 === rx ? 0 : xx.tiers[rx - 1].amount;
        return {
          id: xx.id,
          name: this.itemName(xx.item),
          icon: xx.item,
          selected: xx.id === this.selected,
          locked: 0 === Kx,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(Kx)
          }),
          tier: 0 === rx ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(rx),
          percent: null === vx ? 100 : Math.min(100, (Kx - Bx) / (vx.amount - Bx) * 100),
          progress: null === vx ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(Kx),
            target: this.number(vx.amount)
          }),
          nextReward: null === vx ? null : this.reward(xx, vx.coins, vx.xp)
        }
      }
      reward(xx, Ex, Hx) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(Ex),
          xp: this.number(Hx),
          skill: this.translate(`skyblockGame:${xx.category}`)
        })
      }
      tierLabel(xx) {
        return this.translate("skyblockGame:collectionTier", {
          tier: SH(xx)
        })
      }
      tierOf(xx) {
        var Ex;
        return jH(xx, null !== (Ex = this.counts.get(xx.id)) && void 0 !== Ex ? Ex : 0)
      }
      inCategory(xx) {
        return TH.filter((Ex => Ex.category === xx))
      }
      number(xx) {
        return xx.toLocaleString(this.locale)
      }
    }
    const uH = "skyblockPortalTransitView",
      aH = "skyblockPortalArrival";
    class RH {
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.ap = xx, this.storage = Ex, this.now = Hx, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      Lp(xx) {
        const Ex = {
          zoneNameKey: xx.transitZoneNameKey,
          variation: xx.transitZoneVariation,
          colour: xx.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(aH, Ex), this.show("departure", Ex.zoneNameKey, Ex.colour, xx.transitDurationMs, xx.transitDurationMs + 1500, (() => {
          this.storage.removeItem(aH)
        }))
      }
      resumeArrival(xx) {
        const Ex = this.storage.getItem(aH);
        this.storage.removeItem(aH), null === Ex || Ex.variation !== xx || this.now() - Ex.departedAt > 3e4 || this.show("arrival", Ex.zoneNameKey, Ex.colour, 3200, 2e4)
      }
      finishArrival(xx) {
        var Ex;
        "arrival" === (null === (Ex = this.view) || void 0 === Ex ? void 0 : Ex.phase) && this.view.token === xx && (this.clearTimer(), this.view = null, this.ap(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(xx, Ex, Hx, Kx, rx, vx) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: xx,
          zoneNameKey: Ex,
          colour: Hx,
          durationMs: Kx
        }, this.ap(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.ap(null), null === vx || void 0 === vx || vx()
        }), rx)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const tH = "skyblockDailyRewardView",
      AH = "skyblockDailyRewardCoin";
    class bH {
      constructor(xx, Ex, Hx, Kx) {
        let rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          vx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          Bx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          ox = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          fx = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.ap = xx, this.isBusy = Ex, this.holdQuestPopups = Hx, this.onHeldCoinsChanged = Kx, this.onCoinLanded = rx, this.onStarted = vx, this.onFinished = Bx, this.onItemLanded = ox, this.now = fx, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var xx, Ex;
        return null !== (xx = null === (Ex = this.playing) || void 0 === Ex ? void 0 : Ex.view) && void 0 !== xx ? xx : null
      }
      getHeldCoins() {
        var xx, Ex;
        let Hx = 0;
        for (const Kx of this.held) Hx += Kx.coins;
        return Hx - (null !== (xx = null === (Ex = this.playing) || void 0 === Ex ? void 0 : Ex.released) && void 0 !== xx ? xx : 0)
      }
      Lp(xx) {
        "dailyRewardClaimed" !== xx.kind ? (this.queue.push(xx), this.zp()) : this.held.push({
          coins: xx.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      zp() {
        const xx = this.now();
        if (null === this.playing) return this.releaseUnshown(xx), void this.startNext(xx);
        const Ex = this.playing,
          Hx = xx - Ex.startedAt,
          Kx = Ex.view.flyingCoins,
          rx = function(xx, Ex) {
            let Hx = 0;
            for (; Hx < Ex && nH(Hx, Ex) <= xx;) Hx++;
            return Hx
          }(Hx, Kx);
        if (rx !== Ex.landed) {
          for (let xx = rx - Ex.landed > 2 ? rx - 1 : Ex.landed; xx < rx; xx++) this.onCoinLanded(xx, Kx);
          Ex.landed = rx, Ex.released = Math.round(Ex.view.coins * rx / Kx), this.onHeldCoinsChanged()
        }
        for (; Ex.itemsLanded < Ex.view.items.length && 2e3 + 160 * Ex.itemsLanded + 630 <= Hx;) this.onItemLanded(Ex.itemsLanded), Ex.itemsLanded++;
        Hx >= Ex.view.durationMs && (this.finish(), this.startNext(xx))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.ap(null)
      }
      startNext(xx) {
        if (0 === this.queue.length || this.isBusy()) return;
        const Ex = this.queue.shift();
        this.token++;
        const Hx = {
          token: this.token,
          day: Ex.dailyRewardDay,
          coins: Ex.dailyRewardCoins,
          items: Ex.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: Ex.dailyRewardDay === Qx ? 24 : 14
        };
        this.playing = {
          view: Hx,
          startedAt: xx,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.ap(Hx), this.onStarted(Hx)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.ap(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(xx) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const Ex = this.held.length;
        this.held = this.held.filter((Ex => xx - Ex.receivedAt < 6e4)), this.held.length !== Ex && this.onHeldCoinsChanged()
      }
    }

    function QH(xx, Ex) {
      return 450 + 715 * xx / (Ex - 1)
    }

    function nH(xx, Ex) {
      return QH(xx, Ex) + 650
    }
    const wH = "skyblockMailboxView";
    class DH {
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.ap = xx, this.isBusy = Ex, this.onStarted = Hx, this.now = Kx, this.waiting = [], this.playing = null, this.token = 0, this.itemName = xx => xx
      }
      getSnapshot() {
        var xx, Ex;
        return null !== (xx = null === (Ex = this.playing) || void 0 === Ex ? void 0 : Ex.view) && void 0 !== xx ? xx : null
      }
      setItemName(xx) {
        this.itemName = xx
      }
      Lp(xx) {
        this.waiting.push(...xx.mailLetters), this.zp()
      }
      zp() {
        const xx = this.now();
        null !== this.playing && xx - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.ap(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(xx)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.ap(null)
      }
      start(xx) {
        const Ex = this.waiting.slice(0, 3);
        this.token++;
        const Hx = {
          token: this.token,
          letters: Ex.map((xx => this.toView(xx))),
          more: this.waiting.length - Ex.length,
          durationMs: 4500 + 700 * Ex.length
        };
        this.waiting = [], this.playing = {
          view: Hx,
          startedAt: xx
        }, this.ap(Hx), this.onStarted(Hx)
      }
      toView(xx) {
        return {
          coins: xx.mailCoins,
          items: xx.mailItems.map((xx => {
            var Ex;
            return {
              itemName: xx.mailItemName,
              amount: xx.mailItemAmount,
              label: null !== (Ex = xx.mailItemLabel) && void 0 !== Ex ? Ex : this.itemName(xx.mailItemName)
            }
          })),
          reasonKey: xx.mailReasonKey,
          reasonParams: xx.mailReasonParams
        }
      }
    }
    const FH = "skyblockQuestGraphView",
      XH = "skyblockDevQuestJump";

    function qH(xx) {
      if (0 === xx.length) return "";
      const Ex = [`M ${xx[0].x} ${xx[0].y}`];
      for (let Kx = 1; Kx < xx.length - 1; Kx++) {
        const Hx = xx[Kx + 1];
        Ex.push(`Q ${xx[Kx].x} ${xx[Kx].y} ${(xx[Kx].x+Hx.x)/2} ${(xx[Kx].y+Hx.y)/2}`)
      }
      const Hx = xx[xx.length - 1];
      return Ex.push(`L ${Hx.x} ${Hx.y}`), Ex.join(" ")
    }

    function gH(xx, Ex) {
      return xx < Ex ? `${xx}|${Ex}` : `${Ex}|${xx}`
    }
    class VH extends cx {
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          vx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          Bx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          ox = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(xx, Hx, Kx), this.translate = Ex, this.requestJump = rx, this.requestArrive = vx, this.storage = Bx, this.now = ox, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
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
      Lp(xx) {
        if (!this.hP)
          if ("graph" !== xx.kind) {
            if ("jumping" === xx.kind) {
              const Ex = {
                questId: xx.graphQuestId,
                variation: xx.graphVariation,
                completes: xx.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(XH, Ex)
            }
          } else {
            const Ex = ++this.graphCount;
            Hx.e(152).then((() => Hx(8803))).then((Hx => {
              let {
                default: Kx
              } = Hx;
              this.hP || Ex !== this.graphCount || (this.layout = function(xx, Ex, Hx) {
                var Kx, rx;
                const vx = new xx.graphlib.Graph;
                vx.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), vx.setDefaultEdgeLabel((() => ({})));
                const Bx = new Set;
                for (const Tx of Ex) Bx.add(Tx.graphQuestId), vx.setNode(Tx.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const ox = Hx.filter((xx => Bx.has(xx.graphFromId) && Bx.has(xx.graphToId) && xx.graphFromId !== xx.graphToId)),
                  fx = new Map;
                for (const Tx of [...ox].sort(((xx, Ex) => Number("awaits" === xx.graphEdgeKind) - Number("awaits" === Ex.graphEdgeKind)))) {
                  const xx = gH(Tx.graphFromId, Tx.graphToId);
                  fx.has(xx) || (fx.set(xx, Tx), vx.setEdge(Tx.graphFromId, Tx.graphToId))
                }
                xx.layout(vx);
                const cx = vx.graph();
                return {
                  width: Math.ceil(null !== (Kx = cx.width) && void 0 !== Kx ? Kx : 0),
                  height: Math.ceil(null !== (rx = cx.height) && void 0 !== rx ? rx : 0),
                  nodes: Ex.map((xx => {
                    var Ex, Hx;
                    const Kx = vx.node(xx.graphQuestId);
                    return {
                      node: xx,
                      left: (null !== (Ex = Kx.x) && void 0 !== Ex ? Ex : 0) - 95,
                      top: (null !== (Hx = Kx.y) && void 0 !== Hx ? Hx : 0) - 26
                    }
                  })),
                  edges: ox.map((xx => {
                    var Ex;
                    const Hx = fx.get(gH(xx.graphFromId, xx.graphToId)),
                      Kx = null !== (Ex = vx.edge(Hx.graphFromId, Hx.graphToId).points) && void 0 !== Ex ? Ex : [];
                    return {
                      edge: xx,
                      key: `${xx.graphFromId}|${xx.graphToId}|${xx.graphEdgeKind}`,
                      path: qH(Hx.graphFromId === xx.graphFromId ? Kx : [...Kx].reverse())
                    }
                  })),
                  plans: new Map(Ex.map((xx => [xx.graphQuestId, new Set([xx.graphQuestId, ...xx.graphPlanIds])])))
                }
              }(Kx, xx.graphNodes, xx.graphEdges), this.show())
            })).catch((xx => {
              console.error("The quest graph could not be laid out", xx)
            }))
          }
      }
      resumeJump(xx) {
        const Ex = this.storage.getItem(XH);
        this.storage.removeItem(XH), null === Ex || Ex.variation !== xx || this.now() - Ex.departedAt > 6e4 || this.requestArrive(Ex.questId, Ex.completes)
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
        var xx, Ex;
        return null !== (xx = null === this.hoveredId || null === (Ex = this.layout) || void 0 === Ex ? void 0 : Ex.plans.get(this.hoveredId)) && void 0 !== xx ? xx : new Set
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
        const Ex = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: xx.width,
          height: xx.height,
          nodes: xx.nodes.map((xx => {
            let {
              node: Hx,
              left: Kx,
              top: rx
            } = xx;
            return {
              id: Hx.graphQuestId,
              name: this.translate(Hx.graphNameKey),
              detail: null === Hx.graphGiverName ? Hx.graphZoneId : `${Hx.graphGiverName} \xb7 ${Hx.graphZoneId}`,
              state: Hx.graphState,
              left: Kx,
              top: rx,
              inPlan: Ex.has(Hx.graphQuestId),
              hovered: Hx.graphQuestId === this.hoveredId
            }
          })),
          edges: xx.edges.map((xx => {
            let {
              edge: Hx,
              key: Kx,
              path: rx
            } = xx;
            return {
              key: Kx,
              kind: Hx.graphEdgeKind,
              path: rx,
              inPlan: Ex.has(Hx.graphFromId) && Ex.has(Hx.graphToId)
            }
          })),
          planning: Ex.size > 0
        }
      }
    }
    var IH = Hx(41281);
    const lH = 250,
      yH = 2150,
      UH = -2.8,
      kH = 2.2,
      MH = -27,
      JH = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      eH = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      mH = Math.round(50 + 1e3 * (eH.delay + eH.period / 2)),
      LH = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      OH = Array.from({
        length: 26
      }, ((xx, Ex) => {
        const Hx = 2.39996 * Ex,
          Kx = .5 + .618034 * Ex % 1 * .23,
          rx = Ex % 3 !== 2;
        return {
          rune: rx ? LH[7 * Ex % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(Hx)*Kx).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(Hx)*Kx).toFixed(3)})`,
            "--spin": 40 * (Ex % 5 - 2) + "deg",
            "--size": (rx ? 1 + Ex % 4 * .2 : .3 + Ex % 2 * .15) + "rem",
            "--duration": `${(1.8+7*Ex%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*Ex%3).toFixed(2)}s`
          }
        }
      }));

    function WH(xx, Ex) {
      return Array.from({
        length: 30 + 3 * xx + (Ex ? 10 : 0)
      }, ((xx, Ex) => {
        const Hx = Ex < 4,
          Kx = Hx ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          rx = Hx ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          vx = Hx ? 2.2 : .6 + Math.random(),
          Bx = Hx ? .3 : Math.random() < .5 ? .16 : .24,
          ox = Hx ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": Kx,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${rx.toFixed(2)}rem`,
          "--length": `${vx.toFixed(2)}rem`,
          "--width": `${Bx}rem`,
          "--duration": `${Math.round(ox)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function iH(xx) {
      let {
        zeta: Ex,
        period: Hx
      } = xx;
      const Kx = 2 * Math.PI / Hx;
      return {
        w: Kx,
        decay: Ex * Kx / Math.sqrt(1 - Ex * Ex)
      }
    }
    let zH = !1;

    function NH() {
      if (zH) return;
      zH = !0;
      const xx = document.createElement("style");
      xx.textContent = function() {
        const xx = iH(JH),
          Ex = iH(eH),
          Hx = Ex => Math.exp(-xx.decay * Ex) * Math.sin(xx.w * Ex),
          Kx = Hx(Math.atan(xx.w / xx.decay) / xx.w),
          rx = .25,
          vx = 2.15,
          Bx = Math.round(215),
          ox = [];
        for (let fx = 0; fx <= Bx; fx++) {
          const xx = fx / Bx * vx;
          let cx = Math.sin(Math.min(xx, rx) / rx * Math.PI / 2) ** 2,
            Tx = 0,
            px = 1,
            hx = 1 - .2 * cx,
            Px = 1;
          if (xx >= rx) {
            const Bx = xx - rx,
              ox = Math.max(0, Bx - .05);
            cx = Math.exp(-ox / .05), Tx = Hx(ox + JH.lead * (1 - Math.exp(-ox / JH.rush))) / Kx;
            const fx = ox - eH.delay,
              Zx = fx <= 0 ? 0 : 1 - Math.exp(-Ex.decay * fx) * (Math.cos(Ex.w * fx) + Ex.decay / Ex.w * Math.sin(Ex.w * fx)),
              jx = Math.max(0, (xx - 1.77) / (vx - 1.77));
            px = (1 + (eH.to - 1) * Zx) * (1 + .08 * jx), hx = 1.1 + 1.5 * Math.exp(-Bx / .07) + .3 * Math.exp(-(((1e3 * Bx - mH) / 100) ** 2)) + .8 * jx, Px = 1 - jx ** 1.5
          }
          const Zx = .15 * cx + UH * Tx,
            jx = -.1 * cx + kH * Tx,
            Yx = 3 * cx + MH * Tx;
          ox.push(`${(fx/Bx*100).toFixed(3)}% { opacity: ${Px.toFixed(3)}; transform: translate(${Zx.toFixed(3)}rem, ${jx.toFixed(3)}rem) rotate(${Yx.toFixed(2)}deg) scale(${px.toFixed(3)}); filter: brightness(${hx.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${ox.join(" ")} }`
      }(), document.head.append(xx)
    }
    const CH = "skyblockForgeView",
      sH = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class xK extends cx {
      constructor(xx, Ex, Hx, rx, vx) {
        super(xx, Hx, rx), this.translate = Ex, this.requestForge = vx, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (xx, Ex) => {
          var Hx, Kx;
          null !== this.forging || (null !== (Hx = this.owned[(0, IH.r)(Ex, xx)]) && void 0 !== Hx ? Hx : 0) <= 0 || (this.selected[xx] = this.selected[xx] === Ex ? null : Ex, this.status = null, null === (Kx = this.onPartSelected) || void 0 === Kx || Kx.call(this), this.emit())
        }, this.forge = xx => {
          var Ex, Hx;
          const rx = this.selectedParts();
          if (null === rx || this.awaitingReply || null !== this.forging || !this.open) return;
          const vx = (0, IH.p)(rx);
          if (null === vx || vx.coalCost > this.coal) return;
          const Bx = this.preview(vx),
            ox = null !== (Ex = null === (Hx = this.onForgeStarted) || void 0 === Hx ? void 0 : Hx.call(this, Bx.tier, Bx.named, xx)) && void 0 !== Ex ? Ex : () => {};
          if (this.dropArrival(), xx) {
            const xx = {
              id: ++this.forgeId,
              preview: Bx,
              timers: [],
              stopSounds: ox,
              landed: !1,
              reply: null
            };
            xx.timers.push(setTimeout((() => {
              xx.landed = !0, null !== xx.reply && (this.apply(xx.reply), xx.reply = null, this.emit())
            }), lH), setTimeout((() => {
              this.finishForge(xx)
            }), yH)), this.forging = xx
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Kx.c), this.emit(), this.requestForge(rx)
        }, this.snapshot = this.buildSnapshot()
      }
      Lp(xx) {
        var Ex;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === xx.forgeMessageKind) return this.dropForge(), this.apply(xx), this.status = null, this.show(), void(null === (Ex = this.onOpened) || void 0 === Ex || Ex.call(this));
        const Hx = this.forging;
        if (null !== Hx && null !== xx.forgeRefusalKey) this.dropForge();
        else if (null !== Hx && !Hx.landed) return void(Hx.reply = xx);
        this.apply(xx), this.emit()
      }
      apply(xx) {
        if (this.owned = xx.forgeOwnedParts, this.coal = xx.forgeCoalOwned, this.keepSelectionOwned("open" === xx.forgeMessageKind), null !== xx.forgeForgedSwordId) {
          var Ex;
          const Hx = (0, IH.p)(xx.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (Ex = null === Hx || void 0 === Hx ? void 0 : Hx.displayName) && void 0 !== Ex ? Ex : ""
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
        var Ex;
        this.forging = null;
        const Hx = this.selectedParts(),
          Kx = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: xx.id,
          sameSword: null !== Hx && (null === (Ex = (0, IH.p)(Hx)) || void 0 === Ex ? void 0 : Ex.displayName) === xx.preview.name,
          timer: Kx
        }, this.emit()
      }
      dropForge() {
        const xx = this.forging;
        if (null !== xx) {
          this.forging = null;
          for (const Ex of xx.timers) clearTimeout(Ex);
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
        var xx, Ex, Hx;
        const Kx = this.selectedParts(),
          rx = null === Kx ? null : (0, IH.p)(Kx),
          vx = null !== (xx = null === (Ex = this.forging) || void 0 === Ex ? void 0 : Ex.preview) && void 0 !== xx ? xx : null === rx ? null : this.preview(rx);
        return {
          enabled: this.received,
          open: this.open,
          slots: IH.l.map((xx => ({
            kind: xx,
            label: this.translate(sH[xx]),
            parts: this.partsFor(xx)
          }))),
          coalOwned: this.coal,
          preview: vx,
          unformedSword: IH.j[null !== (Hx = this.selected.Blade) && void 0 !== Hx ? Hx : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((xx => xx > 0)),
          canForge: null !== vx && !vx.coalShort && !this.awaitingReply && null === this.forging,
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
        const Ex = [];
        for (const Kx of IH.f) {
          var Hx;
          const rx = (0, IH.r)(Kx, xx),
            vx = null !== (Hx = this.owned[rx]) && void 0 !== Hx ? Hx : 0;
          vx > 0 && Ex.push({
            material: Kx,
            itemName: rx,
            owned: vx,
            selected: this.selected[xx] === Kx,
            placeholder: !1
          })
        }
        if (0 === Ex.length) {
          const Hx = IH.f[0];
          Ex.push({
            material: Hx,
            itemName: (0, IH.r)(Hx, xx),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return Ex
      }
      stats(xx) {
        const Ex = [{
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
        return xx.reachBonus > 0 && Ex.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${xx.reachBonus.toFixed(1)}`,
          better: !0
        }), xx.damageReduction > 0 && Ex.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*xx.damageReduction)}%`,
          better: !0
        }), Ex
      }
      selectedParts() {
        const {
          Blade: xx,
          Guard: Ex,
          Handle: Hx
        } = this.selected;
        return null === xx || null === Ex || null === Hx ? null : {
          blade: xx,
          guard: Ex,
          handle: Hx
        }
      }
      keepSelectionOwned(xx) {
        for (const Hx of IH.l) {
          var Ex;
          const Kx = this.selected[Hx];
          if (null !== Kx && (null !== (Ex = this.owned[(0, IH.r)(Kx, Hx)]) && void 0 !== Ex ? Ex : 0) > 0) continue;
          if (!xx) {
            this.selected[Hx] = null;
            continue
          }
          const rx = [...IH.f].reverse().find((xx => {
            var Ex;
            return (null !== (Ex = this.owned[(0, IH.r)(xx, Hx)]) && void 0 !== Ex ? Ex : 0) > 0
          }));
          this.selected[Hx] = null !== rx && void 0 !== rx ? rx : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const EK = "skyblockSmugglerView",
      HK = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class KK extends cx {
      constructor(xx, Ex, Hx, rx, vx) {
        super(xx, Hx, rx), this.translate = Ex, this.requestBuy = vx, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = xx => xx, this.onBought = null, this.buy = xx => {
          const Ex = this.deals[xx];
          void 0 !== Ex && !this.awaitingReply && this.open && !this.soldOut.has(xx) && this.canAfford(Ex) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Kx.c), this.emit(), this.requestBuy(this.day, xx))
        }, this.snapshot = this.buildSnapshot()
      }
      Lp(xx) {
        if (this.received = !0, this.day = xx.smugglerDay, this.deals = xx.smugglerDeals, this.rivets = xx.smugglerRivetsOwned, this.crests = xx.smugglerCrestsOwned, this.soldOut = new Set(xx.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + xx.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === xx.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = xx.smugglerBoughtSlot, null !== xx.smugglerBoughtSlot) {
          var Ex, Hx;
          const Kx = this.deals[xx.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === Kx ? "" : this.dealName(Kx),
              amount: String(null !== (Ex = null === Kx || void 0 === Kx ? void 0 : Kx.smugglerDealAmount) && void 0 !== Ex ? Ex : 0)
            }
          }, this.boughtCount++, null === (Hx = this.onBought) || void 0 === Hx || Hx.call(this)
        } else null !== xx.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: xx.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(xx, Ex, Hx) {
        this.translate = xx, void 0 !== Hx && (this.itemName = Hx), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(xx) {
        if (null !== xx.smugglerDealUniqueName) return xx.smugglerDealUniqueName;
        const Ex = HK[xx.smugglerDealItem];
        return void 0 === Ex ? this.itemName(xx.smugglerDealItem) : this.translate(Ex)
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
          deals: this.deals.map(((xx, Ex) => ({
            slot: Ex,
            itemName: xx.smugglerDealItem,
            displayName: this.dealName(xx),
            enchantmentTier: xx.smugglerDealEnchantmentTier,
            amount: xx.smugglerDealAmount,
            rivets: xx.smugglerDealRivets,
            crests: xx.smugglerDealCrests,
            soldOut: this.soldOut.has(Ex),
            justBought: this.boughtSlot === Ex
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
    const rK = "skyblockPassageView",
      vK = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function BK(xx, Ex) {
      return xx(vK[Ex])
    }

    function oK(xx, Ex, Hx, Kx) {
      const rx = Math.ceil((Hx - Kx) / 864e5),
        vx = BK(xx, Ex);
      return rx > 1 ? xx("skyblockGame:passageNextDays", {
        phase: vx,
        days: String(rx)
      }) : xx("skyblockGame:passageNextSoon", {
        phase: vx
      })
    }
    class fK extends cx {
      constructor(xx, Ex, Hx, Kx) {
        let rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(xx, Hx, Kx), this.translate = Ex, this.now = rx, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = xx => xx, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      Lp(xx) {
        this.message = xx, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(xx, Ex, Hx) {
        this.translate = xx, void 0 !== Hx && (this.itemName = Hx), this.emit()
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
          phaseName: BK(this.translate, xx.passagePhase),
          visitors: xx.passageVisitors.map((xx => this.describe(xx))),
          resting: this.describe(xx.passageResting),
          nextPhase: xx.passageNextPhase,
          next: oK(this.translate, xx.passageNextPhase, xx.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const cK = "skyblockKeepersChairView";
    class TK extends cx {
      constructor(xx, Ex, Hx, rx, vx) {
        let Bx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(xx, Hx, rx), this.translate = Ex, this.requestAim = vx, this.now = Bx, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = xx => xx, this.aim = xx => {
          !this.awaitingReply && this.open && this.atChair && xx !== this.favoured && (null === xx || this.islands.some((Ex => Ex.keepersChairIslandId === xx && Ex.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Kx.c), this.emit(), this.requestAim(xx))
        }, this.snapshot = this.buildSnapshot()
      }
      Lp(xx) {
        var Ex, Hx;
        this.received = !0;
        const Kx = this.favoured,
          rx = this.atChair;
        var vx;
        return this.islands = xx.keepersChairIslands, this.favoured = xx.keepersChairFavoured, this.passage = null !== (Ex = xx.keepersChairPassage) && void 0 !== Ex ? Ex : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (Hx = xx.keepersChairAtChair) || void 0 === Hx || Hx, "place" === xx.keepersChairMessageKind ? (!rx && this.atChair && "refused" === (null === (vx = this.status) || void 0 === vx ? void 0 : vx.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === xx.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== xx.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: xx.keepersChairRefusalKey,
          island: null
        } : this.favoured !== Kx && (this.status = null === this.favoured ? {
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
      setTranslator(xx, Ex, Hx) {
        this.translate = xx, void 0 !== Hx && (this.itemName = Hx), this.emit()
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
        const Ex = this.islands.find((Ex => Ex.keepersChairIslandId === xx));
        return void 0 === Ex ? xx : this.translate(Ex.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const xx = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          Ex = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((xx => {
            const Ex = xx.keepersChairFeaturedFish;
            return {
              id: xx.keepersChairIslandId,
              name: this.translate(xx.keepersChairIslandNameKey),
              relit: xx.keepersChairIslandRelit,
              featuredFish: null === Ex ? null : {
                itemName: Ex,
                displayName: this.itemName(Ex)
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
          almanac: null === Ex ? null : {
            phase: Ex.keepersChairPassagePhase,
            phaseName: BK(this.translate, Ex.keepersChairPassagePhase),
            nextPhase: Ex.keepersChairPassageNextPhase,
            next: oK(this.translate, Ex.keepersChairPassageNextPhase, Ex.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const pK = "skyblockReachLogView",
      hK = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      PK = "Caught Fish",
      ZK = [1, 2, 4];

    function jK(xx, Ex) {
      return xx.map((xx => ({
        ...xx,
        reachLogPageFish: xx.reachLogPageFish.map((xx => ({
          ...xx,
          reachLogFishFresh: Ex(xx)
        })))
      })))
    }
    class YK extends cx {
      constructor(xx, Ex, Hx, rx, vx) {
        super(xx, Hx, rx), this.translate = Ex, this.requestOpen = vx, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = xx => xx, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Kx.c), this.emit(), this.requestOpen()))
        }, this.selectPage = xx => {
          this.pages.some((Ex => Ex.reachLogIslandId === xx)) && (this.selected = xx, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      Lp(xx) {
        if (this.received = !0, "status" === xx.reachLogMessageKind) return !0 === xx.reachLogNews && this.markNews(), this.serverFresh = xx.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const Ex = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== xx.reachLogMessageKind)
          if (this.pageViews = null, this.pages = jK(xx.reachLogPages, (xx => xx.reachLogFishFresh || this.heldFresh.has(xx.reachLogFishItem))), this.letGoShown = xx.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, Ex) this.showPages();
          else {
            for (const xx of this.pages)
              for (const Ex of xx.reachLogPageFish) Ex.reachLogFishFresh && this.heldFresh.add(Ex.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(xx, Ex, Hx) {
        this.translate = xx, this.pageViews = null, void 0 !== Hx && (this.itemName = Hx), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = jK(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var xx, Ex, Hx, Kx;
        const rx = this.pages.find((xx => xx.reachLogPageFish.some((xx => xx.reachLogFishFresh))));
        if (void 0 !== rx) return rx.reachLogIslandId;
        if (null !== this.selected && this.pages.some((xx => xx.reachLogIslandId === this.selected))) return this.selected;
        return null !== (xx = null !== (Ex = null === (Hx = this.pages.filter((xx => xx.reachLogIslandAwake)).at(-1)) || void 0 === Hx ? void 0 : Hx.reachLogIslandId) && void 0 !== Ex ? Ex : null === (Kx = this.pages[0]) || void 0 === Kx ? void 0 : Kx.reachLogIslandId) && void 0 !== xx ? xx : null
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
          var Ex;
          return {
            id: xx.reachLogIslandId,
            name: this.translate(xx.reachLogIslandNameKey),
            awake: xx.reachLogIslandAwake,
            gold: xx.reachLogPageGold,
            caught: xx.reachLogPageFish.filter((xx => xx.reachLogFishCaught && !xx.reachLogFishVisitor)).length,
            total: xx.reachLogPageFish.filter((xx => !xx.reachLogFishVisitor)).length,
            fish: xx.reachLogPageFish.map((xx => {
              const Ex = xx.reachLogFishBestKg;
              return {
                itemName: xx.reachLogFishItem,
                name: xx.reachLogFishCaught ? this.itemName(xx.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: xx.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / xx.reachLogFishChance))
                }),
                best: xx.reachLogFishCaught ? null === Ex ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: Ex.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: xx.reachLogFishMarks,
                ribbons: ZK.map((Ex => 0 !== (xx.reachLogFishRibbons & Ex))),
                glimmer: 0 !== (8 & xx.reachLogFishRibbons),
                halo: 0 !== (32 & xx.reachLogFishRibbons),
                fresh: xx.reachLogFishFresh,
                visitor: xx.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (Ex = xx.reachLogPageReturner) && void 0 !== Ex ? Ex : null)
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
    const SK = "skyblockLampLightView";
    class dK {
      constructor(xx, Ex, Hx) {
        this.ap = xx, this.translate = Ex, this.requestCommand = Hx, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.hP = !1, this.getSnapshot = () => this.snapshot, this.setRelease = xx => {
          xx ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = xx => {
          this.send("buy", xx)
        }, this.socket = xx => {
          this.send("socket", null !== xx && void 0 !== xx ? xx : gx)
        }, this.wearTint = xx => {
          this.send("tint", null !== xx && void 0 !== xx ? xx : gx)
        }, this.setSituation = xx => {
          this.situation = xx, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Lp(xx) {
        if (this.message = xx, null !== xx.lampLightShop && (this.shop = xx.lampLightShop), "open" === xx.lampLightKind && (this.refusalKey = null), "reply" === xx.lampLightKind) {
          var Ex, Hx;
          const vx = xx.lampLightReplyTag,
            Bx = null !== vx && vx === (null === (Ex = this.pendingOff) || void 0 === Ex ? void 0 : Ex.tag);
          var Kx, rx;
          if (Bx ? this.settleOff() : null !== vx && vx === (null === (Hx = this.pending) || void 0 === Hx ? void 0 : Hx.tag) && this.settleReply(), this.refusalKey = xx.lampLightRefusalKey, null !== xx.lampLightBought && !Bx) this.sparkle = {
            id: xx.lampLightBought,
            count: (null !== (Kx = null === (rx = this.sparkle) || void 0 === rx ? void 0 : rx.count) && void 0 !== Kx ? Kx : 0) + 1
          }
        }
        xx.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === xx.lampLightKind && (this.lastGained = xx.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(xx) {
        xx !== this.atChair && (this.atChair = xx, xx && (this.refusalKey = null), this.emit())
      }
      setTranslator(xx, Ex) {
        this.translate = xx, this.locale = null !== Ex && void 0 !== Ex ? Ex : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.hP = !0
      }
      send(xx, Ex) {
        var Hx;
        null === this.pending && "ready" === (null === (Hx = this.message) || void 0 === Hx ? void 0 : Hx.lampLightStatus) && this.atChair && (this.pending = this.request(xx, Ex, (() => {
          this.pending = null
        })), this.emit())
      }
      request(xx, Ex, Hx) {
        const rx = ++this.lastTag,
          vx = setTimeout((() => {
            Hx(), this.emit()
          }), Kx.c);
        return this.requestCommand({
          lampLightVerb: xx,
          lampLightChoice: Ex,
          lampLightCommandTag: rx
        }), {
          tag: rx,
          timeout: vx
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.hP || (this.snapshot = this.buildSnapshot(), this.ap(this.snapshot))
      }
      formatLight(xx) {
        return Math.floor(xx).toLocaleString(this.locale)
      }
      formatPercent(xx) {
        const Ex = 100 * xx;
        return Ex >= 10 ? Math.round(Ex).toLocaleString(this.locale) : Ex.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(xx, Ex) {
        if ("bite" === xx) return this.translate("skyblockGame:lampLightBite", {
          seconds: (Ex.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === xx) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(Ex.lampLightRareChance)
        });
        if ("notice" === xx) return null === Ex.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(Ex.lampLightNoticeChance)
        });
        const Hx = "meter" === xx ? Ex.lampLightMeterCatches : Ex.lampLightBloomCatches;
        return null === Hx ? null : this.translate("meter" === xx ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(Hx))
        })
      }
      oddsLines(xx, Ex) {
        const Hx = (xx, Ex) => {
            var Hx;
            return null !== (Hx = {
              bite: Ex.lampLightBiteMs,
              rare: Ex.lampLightRareChance,
              meter: Ex.lampLightMeterCatches,
              bloom: Ex.lampLightBloomCatches,
              notice: Ex.lampLightNoticeChance
            } [xx]) && void 0 !== Hx ? Hx : 0
          },
          Kx = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          rx = [];
        for (const vx of ["bite", "rare", "meter", "bloom", "notice"]) {
          const Bx = this.formatOdds(vx, xx),
            ox = this.formatOdds(vx, Ex);
          if (null === Bx || null === ox || "bite" !== vx && "rare" !== vx && Bx === ox) continue;
          const fx = Hx(vx, Ex) - Hx(vx, xx),
            cx = Kx[vx] ? fx < 0 : fx > 0;
          rx.push({
            label: vx,
            before: Bx,
            after: ox,
            tone: Bx === ox ? "same" : cx ? "better" : "worse"
          })
        }
        return rx
      }
      charmView(xx, Ex, Hx) {
        const Kx = xx.lampLightCharmId.charAt(0).toUpperCase() + xx.lampLightCharmId.slice(1),
          rx = "bloom" === this.situation;
        return {
          id: xx.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${Kx}`),
          effect: this.translate(`skyblockGame:lampLightCharm${Kx}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(xx.lampLightCharmCost)
          }),
          owned: xx.lampLightCharmOwned,
          affordable: Hx >= xx.lampLightCharmCost,
          socketed: Ex.lampLightSocketed === xx.lampLightCharmId,
          lines: this.oddsLines(rx ? Ex.lampLightBareBloom : Ex.lampLightBareOpen, rx ? xx.lampLightCharmBloom : xx.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var xx, Ex, Hx, Kx;
        const rx = this.message,
          vx = "ready" === (null === rx || void 0 === rx ? void 0 : rx.lampLightStatus) ? this.shop : null,
          Bx = null !== (xx = null === rx || void 0 === rx ? void 0 : rx.lampLightBalance) && void 0 !== xx ? xx : 0,
          ox = this.atChair,
          fx = "loading" === (null === rx || void 0 === rx ? void 0 : rx.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === rx || void 0 === rx ? void 0 : rx.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          cx = "ready" !== (null === rx || void 0 === rx ? void 0 : rx.lampLightStatus) || ox ? null !== (Ex = this.refusalKey) && void 0 !== Ex ? Ex : fx : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== rx && "locked" !== rx.lampLightStatus,
          status: null !== (Hx = null === rx || void 0 === rx ? void 0 : rx.lampLightStatus) && void 0 !== Hx ? Hx : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(Bx)
          }),
          releasing: null !== (Kx = null === rx || void 0 === rx ? void 0 : rx.lampLightReleasing) && void 0 !== Kx && Kx,
          gained: null === rx || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === rx || void 0 === rx ? void 0 : rx.lampLightStatus) && ox && null === this.pending,
          situation: this.situation,
          shop: null === vx ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: vx.lampLightOddsRod,
              island: this.translate(vx.lampLightIslandNameKey)
            }),
            heldRod: null !== vx.lampLightHeldRod,
            charms: vx.lampLightCharms.map((xx => this.charmView(xx, vx, Bx))),
            tints: vx.lampLightTints.map((xx => {
              const Ex = xx.lampLightTintId,
                [Hx, Kx, rx] = xx.lampLightTintColour;
              return {
                id: Ex,
                name: this.translate(`skyblockGame:lampLightTint${Ex.charAt(0).toUpperCase()}${Ex.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(xx.lampLightTintCost)
                }),
                owned: xx.lampLightTintOwned,
                affordable: Bx >= xx.lampLightTintCost,
                wearing: vx.lampLightTint === Ex,
                colour: `rgb(${Hx}, ${Kx}, ${rx})`
              }
            })),
            wearingIslandColours: null === vx.lampLightTint
          },
          notice: null === cx ? null : this.translate(cx),
          sparkle: this.sparkle
        }
      }
    }
    const GK = "skyblockMagmawardView";
    class uK {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.ap = xx, this.now = Ex, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = Mx.map((() => 0)), this.wornAt = Mx.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      Lp(xx) {
        var Ex, Hx;
        const Kx = Mx.map(((Ex, Hx) => !0 === xx.magmawardPiecesWorn[Hx]));
        if (!Kx.includes(!0)) return this.snapshot = null, void this.ap(null);
        const rx = this.now(),
          vx = this.snapshot;
        null === vx && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const Bx = xx.magmawardFuelCarried,
          ox = !Kx.includes(!1);
        let fx = null !== (Ex = null === vx || void 0 === vx ? void 0 : vx.pulse) && void 0 !== Ex ? Ex : null,
          cx = null !== (Hx = null === vx || void 0 === vx ? void 0 : vx.flare) && void 0 !== Hx ? Hx : null;
        xx.magmawardFuelBurned ? (fx = "burn", cx = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = rx, this.flareAt = rx) : null !== vx && Bx > vx.fuel && (fx = "gain", this.pulseToken++, this.pulseAt = rx), ox && null !== vx && !vx.fullSet && (cx = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = rx, this.setLitAt = rx);
        const Tx = Mx.map(((xx, Ex) => (Kx[Ex] && null !== vx && !vx.pieces[Ex].worn && (this.wornTokens[Ex]++, this.wornAt[Ex] = rx), {
          itemName: xx,
          worn: Kx[Ex],
          wornToken: this.wornTokens[Ex],
          justWorn: Kx[Ex] && this.isPlaying(this.wornAt[Ex], rx)
        })));
        this.snapshot = {
          pieces: Tx,
          wornCount: Kx.filter(Boolean).length,
          fullSet: ox,
          fuel: Bx,
          fuelState: Bx <= 0 ? "empty" : Bx <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, rx) ? fx : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, rx) ? cx : null,
          flareToken: this.flareToken,
          setLit: ox && this.isPlaying(this.setLitAt, rx),
          setLitToken: this.setLitToken
        }, this.ap(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.ap(null)
      }
      isPlaying(xx, Ex) {
        return Ex - xx < 1200
      }
    }
    const aK = "skyblockGlowtideView";
    class RK {
      constructor(xx) {
        this.ap = xx, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = xx => {
          this.arrow = xx, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      Lp(xx) {
        this.bloom = xx.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.ap(null))
      }
      afterRender(xx, Ex) {
        const Hx = this.bloom;
        if (null === Hx || null === xx) return;
        const Kx = Hx.glowtideBloomX - xx[0],
          rx = Hx.glowtideBloomZ - xx[2],
          vx = Math.hypot(Kx, rx),
          Bx = this.snapshot,
          ox = null !== Bx && void 0 !== Bx && Bx.inRange ? 1 : 0,
          fx = vx <= 12.5 + ox && xx[1] - Hx.glowtideBloomY <= 10 + ox;
        !fx || null !== Bx && void 0 !== Bx && Bx.inRange || this.inRangeToken++;
        const cx = {
          colour: Hx.glowtideBloomColour,
          inRange: fx,
          distance: Math.round(vx),
          inRangeToken: this.inRangeToken
        };
        (null === Bx || cx.colour !== Bx.colour || cx.inRange !== Bx.inRange || !fx && cx.distance !== Bx.distance) && (this.snapshot = cx, this.ap(cx));
        const Tx = hx.e.computeShortestRotation(Ex, (0, hx.Cb)([Kx, 0, rx]));
        null === this.arrow || Math.abs(Tx - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${Tx}rad)`, this.arrowTurn = Tx)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.ap(null)
      }
    }
    const tK = "skyblockGlowMeterView";
    class AK {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.ap = xx, this.now = Ex, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      Lp(xx) {
        const Ex = this.now(),
          {
            glowMeterFill: Hx,
            glowMeterCapacity: Kx
          } = xx,
          rx = Hx >= Kx,
          vx = this.snapshot;
        null !== vx && (rx && !vx.full && (this.fullToken++, this.fullAt = Ex), vx.full && !rx ? (this.burstToken++, this.burstAt = Ex) : Hx > vx.fill && (this.gainToken++, this.gainAt = Ex)), this.snapshot = {
          fill: Hx,
          capacity: Kx,
          ratio: Math.min(1, Math.max(0, Hx / Kx)),
          full: rx,
          rares: xx.glowMeterRares,
          ready: rx && this.isPlaying(this.fullAt, Ex),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, Ex),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, Ex),
          gainToken: this.gainToken
        }, this.ap(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.ap(null)
      }
      isPlaying(xx, Ex) {
        return Ex - xx < 2e3
      }
    }
    const bK = "skyblockHushWaitView";
    class QK {
      constructor(xx) {
        this.ap = xx, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      Lp(xx) {
        let {
          hushWaitMs: Ex,
          hushWaitTotalMs: Hx,
          hushWaitLines: Kx
        } = xx;
        if (this.clearTimers(), this.token++, 0 === Kx.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (Ex <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: Kx[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const rx = Math.max(null !== Hx && void 0 !== Hx ? Hx : Ex, Ex),
          vx = rx - Ex,
          Bx = xx => rx * xx / Kx.length,
          ox = xx => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: rx,
              elapsedMs: vx,
              line: Kx[xx],
              lineIndex: xx
            })
          };
        let fx = 0;
        for (; fx + 1 < Kx.length && Bx(fx + 1) <= vx;) fx++;
        ox(fx);
        for (let cx = fx + 1; cx < Kx.length; cx++) this.later(Bx(cx) - vx, (() => {
          ox(cx)
        }));
        this.later(Ex, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(xx) {
        this.snapshot = xx, this.ap(xx)
      }
      later(xx, Ex) {
        this.timers.push(setTimeout(Ex, xx))
      }
      clearTimers() {
        for (const xx of this.timers) clearTimeout(xx);
        this.timers = []
      }
    }
    const nK = "skyblockTideChartsView",
      wK = 36e5,
      DK = 864e5;

    function FK(xx, Ex, Hx) {
      const [Kx, rx, vx, Bx] = xx.tideChartArea, ox = Math.floor(Ex), fx = Math.floor(Hx);
      return ox >= Kx && ox <= vx && fx >= rx && fx <= Bx
    }

    function XK(xx, Ex, Hx) {
      const [Kx, rx, vx, Bx] = xx.tideChartWater;
      return function(xx, Ex, Hx, Kx, rx, vx) {
        const Bx = 4 - Jx(Math.floor(rx) - (xx - Hx), Hx);
        return 5 * Jx(Math.floor(vx) - (Ex - Kx), Kx) + Bx
      }(Kx, rx, vx, Bx, Ex, Hx)
    }

    function qK(xx, Ex, Hx) {
      const Kx = xx.tideCharts;
      for (let rx = 0; rx < Kx.length; rx++)
        if (FK(Kx[rx], Ex, Hx)) return Kx[rx];
      return null
    }

    function gK(xx, Ex, Hx) {
      const Kx = Math.max(0, Ex - Hx);
      return Kx > DK ? xx("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(Kx / DK))
      }) : Kx > wK ? xx("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(Kx / wK))
      }) : xx("skyblockGame:tideChartsTurnSoon")
    }
    class VK extends cx {
      constructor(xx, Ex, Hx, Kx) {
        let rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(xx, Hx, Kx), this.translate = Ex, this.now = rx, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.PP = xx => {
          this.picked = xx, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Lp(xx) {
        const Ex = this.message;
        if (null !== Ex)
          for (const Kx of xx.tideCharts) {
            var Hx;
            const xx = Ex.tideCharts.find((xx => xx.tideChartIsland === Kx.tideChartIsland)),
              rx = Kx.tideChartLit & ~(null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.tideChartLit) && void 0 !== Hx ? Hx : 0);
            void 0 !== xx && 0 !== rx && (this.pulse = {
              island: Kx.tideChartIsland,
              cells: rx,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = xx, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(xx, Ex) {
        var Hx;
        const Kx = null === this.message || Number.isNaN(xx) ? null : qK(this.message, xx, Ex),
          rx = null !== (Hx = null === Kx || void 0 === Kx ? void 0 : Kx.tideChartIsland) && void 0 !== Hx ? Hx : null,
          vx = null === Kx ? -1 : function(xx, Ex, Hx) {
            const [Kx, rx, vx, Bx] = xx.tideChartWater;
            return function(xx, Ex, Hx, Kx, rx, vx, Bx) {
              return ((rx - xx) / (Hx + Bx)) ** 2 + ((vx - Ex) / (Kx + Bx)) ** 2 <= 1
            }(Kx, rx, vx, Bx, Ex, Hx, 2) ? XK(xx, Ex, Hx) : -1
          }(Kx, xx, Ex);
        return (rx !== this.hereIsland || vx !== this.hereCell) && (this.hereIsland = rx, this.hereCell = vx, null !== rx && (this.lastIsland = rx), !0)
      }
      afterRender(xx) {
        if (null === this.message) return;
        this.lastX = null === xx ? Number.NaN : xx[0], this.lastZ = null === xx ? Number.NaN : xx[2];
        const Ex = this.locate(this.lastX, this.lastZ),
          Hx = this.expirePulses();
        (Ex || Hx || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const xx = this.now();
        return !(!this.open || xx - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = xx, gK(this.translate, this.message.tideChartTurnsInMs, xx - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(xx, Ex) {
        const Hx = null === this.message ? null : qK(this.message, xx, Ex);
        if (null === Hx) return;
        const Kx = XK(Hx, xx, Ex);
        0 === (Hx.tideChartPreBlank & 1 << Kx) && (this.cast = {
          island: Hx.tideChartIsland,
          cell: Kx,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const xx = this.now();
        let Ex = !1;
        return 0 !== this.pulse.cells && xx - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, Ex = !0), null !== this.cast && xx - this.cast.atMs >= 1500 && (this.cast = null, Ex = !0), Ex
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
      findChart(xx, Ex) {
        var Hx;
        return null !== (Hx = xx.tideCharts.find((xx => xx.tideChartIsland === Ex))) && void 0 !== Hx ? Hx : null
      }
      describe(xx) {
        var Ex, Hx, Kx;
        const rx = xx.tideChartIsland,
          vx = [];
        for (let Px = 0; Px < 25; Px++) {
          const Ex = 1 << Px;
          0 !== (xx.tideChartLit & Ex) ? vx.push("lit") : 0 !== (xx.tideChartClear & Ex) ? vx.push("clear") : 0 !== (xx.tideChartPreBlank & Ex) ? vx.push("shore") : vx.push("water")
        }
        const Bx = function(xx) {
            let Ex = 0;
            for (let Hx = xx >>> 0; 0 !== Hx; Hx &= Hx - 1) Ex++;
            return Ex
          }(xx.tideChartLit),
          ox = xx.tideChartInkCount,
          fx = this.translate(xx.tideChartIslandNameKey),
          cx = this.translate("skyblockGame:tideChartsLit", {
            lit: String(Bx),
            ink: String(ox)
          }),
          Tx = null === xx.tideChartPictureNameKey ? null : this.translate(xx.tideChartPictureNameKey),
          px = this.hereIsland === rx && -1 !== this.hereCell ? this.hereCell : null,
          hx = [`${fx}: ${cx}.`];
        if (null !== Tx && hx.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: Tx
          })), null !== px) {
          const xx = Math.floor(px / 5) + 1,
            Ex = px % 5 + 1;
          hx.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(xx),
            column: String(Ex)
          }))
        }
        return {
          island: rx,
          islandName: fx,
          cells: vx,
          hereCell: px,
          lit: Bx,
          ink: ox,
          litText: cx,
          pictureName: Tx,
          gridLabel: hx.join(" "),
          pulseCells: this.pulse.island === rx ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (Ex = this.cast) || void 0 === Ex ? void 0 : Ex.island) === rx ? this.cast.cell : null,
          castToken: null !== (Hx = null === (Kx = this.cast) || void 0 === Kx ? void 0 : Kx.token) && void 0 !== Hx ? Hx : 0
        }
      }
      buildSnapshot() {
        var xx, Ex, Hx;
        const Kx = this.message;
        if (null === Kx || 0 === Kx.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const rx = this.findChart(Kx, this.hereIsland),
          vx = null !== (xx = null !== (Ex = null !== (Hx = this.findChart(Kx, this.open ? this.picked : null)) && void 0 !== Hx ? Hx : rx) && void 0 !== Ex ? Ex : this.findChart(Kx, this.lastIsland)) && void 0 !== xx ? xx : Kx.tideCharts[0],
          Bx = null === rx ? null : this.describe(rx);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: Bx,
          card: vx === rx ? Bx : this.describe(vx),
          turnsText: gK(this.translate, Kx.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(Kx.tideChartBookCount)
          }),
          tabs: Kx.tideCharts.map((xx => ({
            island: xx.tideChartIsland,
            name: this.translate(xx.tideChartIslandNameKey),
            selected: xx.tideChartIsland === vx.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const IK = "skyblockRegularsView",
      lK = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      yK = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function UK(xx, Ex) {
      return "given" === xx ? Ex.given : "owed" === xx ? Ex.owed : Ex.goal
    }
    class kK extends cx {
      constructor(xx, Ex, Hx, Kx) {
        super(xx, Hx, Kx), this.translate = Ex, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = xx => xx, this.openIsland = xx => {
          this.selected = xx, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = xx => {
          this.selected = xx, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Lp(xx) {
        this.message = xx, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const xx = this.openedFromReachLog;
        return this.openedFromReachLog = !1, xx
      }
      setTranslator(xx, Ex, Hx) {
        this.translate = xx, void 0 !== Hx && (this.itemName = Hx), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(xx, Ex, Hx) {
        return {
          text: this.translate(UK(xx, Ex), Hx),
          given: "given" === xx
        }
      }
      describeRegular(xx, Ex) {
        const Hx = this.translate,
          Kx = null !== xx.regularKg,
          rx = xx.regularMeetings,
          vx = Kx ? 0 === rx ? Hx("skyblockGame:regularsNotMet") : 1 === rx ? Hx("skyblockGame:regularsMeetingsOne") : Hx("skyblockGame:regularsMeetings", {
            count: rx
          }) : "";
        return {
          id: xx.regularId,
          name: Hx(xx.regularNameKey),
          line: Hx(xx.regularLineKey),
          itemName: xx.regularFishItem,
          fishName: this.itemName(xx.regularFishItem),
          tagged: Kx,
          size: null === xx.regularKg ? Hx("skyblockGame:regularsNotTagged") : Hx("skyblockGame:regularsSize", {
            kg: xx.regularKg.toFixed(1)
          }),
          meetings: vx,
          chance: Hx("skyblockGame:regularsChance", {
            count: xx.regularOneInCasts
          }),
          resting: xx.regularRestingToday,
          gifts: [{
            text: Hx("skyblockGame:regularsGiftFlare"),
            given: rx >= 3
          }, this.describeGift(xx.regularTintGift, lK, {
            tint: Hx(xx.regularTintNameKey)
          })],
          history: [...xx.regularHistory].reverse().map((xx => {
            const Kx = xx.regularMeetingKg.toFixed(1),
              rx = Ex - xx.regularMeetingDay;
            return rx <= 0 ? Hx("skyblockGame:regularsToday", {
              kg: Kx
            }) : Hx("skyblockGame:regularsDaysAgo", {
              days: rx,
              kg: Kx
            })
          }))
        }
      }
      describeIsland(xx, Ex) {
        return {
          id: xx.regularsIslandId,
          name: this.translate(xx.regularsIslandNameKey),
          charm: this.describeGift(xx.regularsCharmGift, yK, {
            charm: this.translate(xx.regularsCharmNameKey)
          }),
          regulars: xx.regularsList.map((xx => this.describeRegular(xx, Ex)))
        }
      }
      buildSnapshot() {
        var xx, Ex, Hx, Kx;
        const rx = this.message;
        if (null === rx) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const vx = rx.regularsIslands.map((xx => this.describeIsland(xx, rx.regularsToday))),
          Bx = null !== (xx = null !== (Ex = null === (Hx = vx.find((xx => xx.id === this.selected))) || void 0 === Hx ? void 0 : Hx.id) && void 0 !== Ex ? Ex : null === (Kx = vx[0]) || void 0 === Kx ? void 0 : Kx.id) && void 0 !== xx ? xx : "";
        return {
          enabled: !0,
          open: this.open,
          selected: Bx,
          islands: vx
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const MK = "skyblockHiddenWatersView";
    class JK {
      constructor(xx) {
        this.ap = xx, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      Lp(xx) {
        this.snapshot = function(xx) {
          const [Ex, Hx] = xx.hiddenWatersMapSize, Kx = (xx, Kx) => ({
            left: 1 - xx / Ex,
            top: Kx / Hx
          }), rx = new Map;
          for (const [Bx, ox] of xx.hiddenWatersGlimpses) {
            var vx;
            const xx = null !== (vx = rx.get(Bx)) && void 0 !== vx ? vx : [];
            xx.push(ox), rx.set(Bx, xx)
          }
          return {
            found: xx.hiddenWatersFound,
            total: xx.hiddenWatersTotal,
            aspect: Hx / Ex,
            pins: xx.hiddenWatersPins.map((xx => {
              let [Ex, Hx] = xx;
              return Kx(Ex, Hx)
            })),
            islands: xx.hiddenWatersIslands.map((xx => {
              let [rx, vx, Bx, ox] = xx;
              const {
                left: fx,
                top: cx
              } = Kx(Bx + 1, vx);
              return {
                left: fx,
                top: cx,
                width: (Bx + 1 - rx) / Ex,
                height: (ox + 1 - vx) / Hx
              }
            })),
            glimpses: rx
          }
        }(xx), this.ap(this.snapshot)
      }
    }
    const eK = "skyblockDialogueView";
    class mK extends cx {
      constructor(xx, Ex, Hx, Kx, rx) {
        super(xx, Hx, Kx), this.translate = Ex, this.requestDialogue = rx, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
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
      Lp(xx) {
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
        const Ex = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...Ex,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const Hx = this.selection;
        if ("quest" === Hx.kind) {
          const xx = this.scripts.find((xx => xx.dialogueQuestId === Hx.questId));
          return {
            ...Ex,
            characters: [],
            questFocus: Hx.questId,
            conversations: xx ? [this.conversation(xx)] : []
          }
        }
        const Kx = [];
        for (let vx = this.scripts.length - 1; vx >= 0; vx--) {
          const xx = this.scripts[vx].dialogueLines;
          for (let Ex = xx.length - 1; Ex >= 0; Ex--) Kx.includes(xx[Ex].dialogueSpeakerId) || Kx.push(xx[Ex].dialogueSpeakerId)
        }
        const rx = null !== Hx.npcId && Kx.includes(Hx.npcId) ? Hx.npcId : null !== (xx = Kx[0]) && void 0 !== xx ? xx : null;
        return {
          ...Ex,
          characters: Kx.map((xx => {
            var Ex, Hx;
            return {
              id: xx,
              styling: null !== (Ex = null === (Hx = this.speakers.get(xx)) || void 0 === Hx ? void 0 : Hx.dialogueSpeakerStyling) && void 0 !== Ex ? Ex : xx,
              selected: xx === rx
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((xx => xx.dialogueLines.some((xx => xx.dialogueSpeakerId === rx)))).map((xx => this.conversation(xx))).reverse()
        }
      }
      conversation(xx) {
        let Ex = null;
        return {
          questId: xx.dialogueQuestId,
          questName: this.translate(xx.dialogueQuestNameKey),
          completed: xx.dialogueQuestCompleted,
          lines: xx.dialogueLines.map(((xx, Hx) => {
            var Kx;
            const rx = xx.dialogueSpeakerId === Ex || null === (Kx = this.speakers.get(xx.dialogueSpeakerId)) || void 0 === Kx ? void 0 : Kx.dialogueSpeakerStyling;
            return Ex = xx.dialogueSpeakerId, {
              key: Hx,
              display: {
                line: {
                  translationKey: xx.dialogueLineKey,
                  params: this.params(xx.dialogueLineParams)
                },
                speakerName: rx,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(xx) {
        if (void 0 !== xx) return Object.fromEntries(Object.entries(xx).map((xx => {
          let [Ex, Hx] = xx;
          return [Ex, "string" === typeof Hx ? Hx : this.translate(Hx.translationKey)]
        })))
      }
    }
    var LK = Hx(720),
      OK = Hx(1460),
      WK = Hx(113);
    const iK = "skyblockAutographsView";

    function zK(xx) {
      const Ex = LK.h[xx];
      return {
        label: Ex.chatTag.map((xx => xx.str)).join(""),
        icon: Ex.icon,
        colour: Ex.mainRGB
      }
    }
    class NK extends cx {
      constructor(xx) {
        let Ex = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = Ex, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      Lp(xx) {
        this.signatures = xx.autographSignatures, xx.autographOpen ? this.show() : this.emit()
      }
      setTranslator(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = Ex, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var xx;
        const Ex = null !== (xx = this.signatures) && void 0 !== xx ? xx : [],
          Hx = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          Kx = [...Ex].sort(((xx, Ex) => Number(null !== Ex.autographRank) - Number(null !== xx.autographRank) || Ex.autographSignedAtMs - xx.autographSignedAtMs)).map((xx => ({
            key: `${xx.autographSignedAtMs}|${xx.autographSignerName}`,
            name: (0, OK.d)(xx.autographSignerName, !WK.featureFlags.canSeeRealPlayerNames),
            rank: null === xx.autographRank ? null : zK(xx.autographRank),
            signedOn: Hx.format(xx.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: Kx,
          total: Kx.length,
          rankTotal: Kx.filter((xx => null !== xx.rank)).length
        }
      }
    }
    const CK = "skyblockHudView",
      sK = () => {},
      xr = {
        getItem: () => null,
        setItem: sK,
        removeItem: sK
      };
    class Er {
      constructor(xx) {
        let {
          translate: Ex,
          translateWithIcons: Hx,
          setMenuOpen: Kx = sK,
          dismissMenu: rx = () => {
            Kx(!1)
          },
          publishSkills: vx = sK,
          publishQuests: Bx = sK,
          publishQuestNotification: ox = sK,
          publishDungeons: fx = sK,
          publishCollections: cx = sK,
          publishMap: Tx = sK,
          publishHud: hx = sK,
          publishPortalTransit: Px = sK,
          publishDailyReward: Zx = sK,
          publishMailbox: jx = sK,
          publishQuestGraph: Yx = sK,
          publishForge: Sx = sK,
          publishSmuggler: dx = sK,
          publishKeepersChair: Gx = sK,
          publishReachLog: ux = sK,
          publishLampLight: ax = sK,
          publishMagmaward: tx = sK,
          publishGlowtide: Ax = sK,
          publishGlowMeter: bx = sK,
          publishHushWait: Qx = sK,
          publishPassage: nx = sK,
          publishTideCharts: wx = sK,
          publishRegulars: Dx = sK,
          publishHiddenWaters: Fx = sK,
          publishDialogue: Xx = sK,
          publishAutographs: qx = sK,
          isLoadingScreenUp: gx = () => !1,
          onDailyRewardCoinLanded: Vx = sK,
          onDailyRewardStarted: Ix = sK,
          onDailyRewardFinished: lx = sK,
          onDailyRewardItemLanded: yx = sK,
          onMailboxStarted: Ux = sK,
          journeyStorage: kx = xr,
          requestTracking: Mx = sK,
          requestTravel: Jx = sK,
          requestDungeonEnter: ex = sK,
          requestQuestJump: mx = sK,
          requestQuestArrive: Lx = sK,
          requestForge: Ox = sK,
          requestSmuggle: Wx = sK,
          requestKeepersChairAim: ix = sK,
          requestReachLogOpen: zx = sK,
          requestLampLight: Nx = sK,
          requestDialogue: Cx = sK
        } = xx;
        this.navigation = void 0, this.map = void 0, this.compass = new Rx, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = xx => xx, this.close = () => {
          for (const xx of this.panels) xx.close()
        }, this.setMenuOpen = Kx, this.publishHud = hx, this.portalTransit = new RH(Px, kx), this.magmaward = new uK(tx), this.glowtide = new RK(Ax), this.glowMeter = new AK(bx), this.hushWait = new QK(Qx), this.dailyReward = new bH(Zx, (() => gx() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (xx => {
          this.quests.setNotificationsHeld(xx)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), Vx, Ix, lx, yx);
        const sx = xx => {
          this.panels.some((xx => xx.isOpen())) || (xx ? rx() : this.setMenuOpen(!1))
        };
        this.skills = new eE(vx, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), Ex, void 0, void 0, sx), this.quests = new iE(Bx, Mx, Ex, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, sx, ox), this.dungeons = new CE(fx, Ex, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, sx, ex), this.collections = new GH(cx, Ex, (() => {
          this.beforePanelOpen(this.collections)
        }), sx), this.map = new px(Tx, Jx, Ex, (() => {
          this.beforePanelOpen(this.map)
        }), sx), this.questGraph = new VH(Yx, Ex, (() => {
          this.beforePanelOpen(this.questGraph)
        }), sx, mx, Lx, kx), this.forge = new xK(Sx, Ex, (() => {
          this.beforePanelOpen(this.forge)
        }), sx, Ox), this.smuggler = new KK(dx, Ex, (() => {
          this.beforePanelOpen(this.smuggler)
        }), sx, Wx), this.lampLight = new dK(ax, Ex, Nx), this.keepersChair = new TK(Gx, Ex, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (xx => {
          this.lampLight.onChairClosed(), sx(xx)
        }), ix), this.reachLog = new YK(ux, Ex, (() => {
          this.beforePanelOpen(this.reachLog)
        }), sx, zx), this.passage = new fK(nx, Ex, (() => {
          this.beforePanelOpen(this.passage)
        }), sx), this.tideCharts = new VK(wx, Ex, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), sx), this.regulars = new kK(Dx, Ex, (() => {
          this.beforePanelOpen(this.regulars)
        }), (xx => {
          this.regulars.takeReturnToReachLog() && !xx && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), sx(xx)
        })), this.hiddenWaters = new JK(Fx), this.dialogue = new mK(Xx, Ex, (() => {
          this.beforePanelOpen(this.dialogue)
        }), sx, Cx), this.autographs = new NK(qx, (() => {
          this.beforePanelOpen(this.autographs)
        }), sx), this.mailbox = new DH(jx, (() => gx() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), Ux), this.quests.translateWithIcons = null !== Hx && void 0 !== Hx ? Hx : null, this.skills.onLevelUp = xx => {
          this.quests.notify(xx)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new ME(this.map, this.quests, this.compass, Ex)
      }
      getHudSnapshot() {
        const xx = this.hudSnapshot,
          Ex = this.dailyReward.getHeldCoins();
        return null === xx || Ex <= 0 || !("hudPurseCoins" in xx) ? xx : {
          ...xx,
          hudPurseCoins: Math.max(0, xx.hudPurseCoins - Ex)
        }
      }
      receiveHud(xx) {
        this.hudSnapshot = xx, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(xx) {
        this.setMenuOpen(!0);
        const Ex = xx === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = xx;
        for (const Hx of this.panels) Hx === xx || Ex && Hx === this.reachLog || Hx.close();
        this.openingPanel = null
      }
      setTranslator(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ex => this.resolveItemName(Ex, xx);
        this.quests.translateWithIcons = null !== Hx && void 0 !== Hx ? Hx : null, this.navigation.setTranslator(xx, Ex), this.lampLight.setTranslator(xx, Ex), this.mailbox.setItemName(Kx);
        for (const rx of this.panels) rx.setTranslator(xx, Ex, Kx)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const xx of this.panels) xx.dispose()
      }
    }
    var Hr = Hx(1311),
      Kr = Hx.n(Hr),
      rr = Hx(25),
      vr = Hx(40687),
      Br = Hx(5866),
      or = Hx(2557),
      fr = Hx(2395),
      cr = Hx(37539),
      Tr = Hx(1391),
      pr = Hx(1766),
      hr = Hx(1482);

    function Pr(xx) {
      let {
        controller: Ex,
        minimap: Hx,
        children: Kx
      } = xx;
      const rx = (0, pr.j)(CK, Ex.getHudSnapshot()),
        [vx, Bx] = (0, Ax.useState)(Ex.skills.getSnapshot().overallLevel);
      (0, pr.g)(JE, (xx => {
        Bx(xx.overallLevel)
      }));
      const ox = (0, Ax.useRef)(null);
      (0, pr.g)(AH, (xx => {
        ! function(xx, Ex) {
          if (null === xx || "function" !== typeof xx.animate) return;
          const Hx = Ex ? 1.35 : 1.15;
          xx.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${Hx})`
          }, {
            transform: "scale(1)"
          }], {
            duration: Ex ? 320 : 160,
            easing: "ease-out"
          }), xx.classList.toggle("Receiving", !Ex), Ex && (xx.classList.remove("Shine"), xx.offsetWidth, xx.classList.add("Shine"))
        }(ox.current, xx)
      }));
      const {
        t: fx
      } = (0, Tr.J)(), {
        isTouchScreen: cx
      } = (0, rr.j)(["isTouchScreen"]), [Tx, px] = (0, Ax.useState)(null);
      return (0, Br.r)(Tx, ".SkyblockRightHud"), null !== rx || Hx ? (0, hr.jsx)(vr.g, {
        placement: "topRight",
        children: (0, hr.jsxs)("div", {
          className: Kr()("SkyblockRightHud", {
            TouchScreen: cx
          }),
          children: [Hx, null !== rx && (0, hr.jsxs)("div", {
            ref: px,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in rx ? (0, hr.jsx)("div", {
              className: "SkyblockHudHelp",
              children: rx.hudHelpText
            }) : (0, hr.jsxs)(hr.Fragment, {
              children: [(0, hr.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, hr.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, hr.jsx)("strong", {
                    style: {
                      color: hx.A.cyanUiText
                    },
                    children: fx(rx.hudZoneNameKey)
                  }), null !== vx && (0, hr.jsx)("span", {
                    style: {
                      color: hx.A.goldUiText
                    },
                    children: fx("skyblockGame:level", {
                      level: (0, cr.d)(vx)
                    })
                  })]
                }), (0, hr.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: ox,
                  children: [(0, hr.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, hr.jsx)(or.e, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, cr.d)(rx.hudPurseCoins)]
                })]
              }), rx.hudClockText.length > 0 && (0, hr.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, hr.jsx)(fr.c, {
                  text: rx.hudClockText
                })
              })]
            }), Kx, "hudZoneNameKey" in rx && (0, hr.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var Zr = Hx(64567);

    function jr(xx) {
      let {
        controller: Ex
      } = xx;
      const {
        t: Hx
      } = (0, Tr.J)();
      return (0, hr.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: Ex.display.mountPlayer,
        title: Hx("skyblockGame:mapYouAreHere"),
        children: (0, hr.jsx)(Zr.e, {
          icon: "player"
        })
      })
    }
    const Yr = Hx(64752),
      Sr = Object.fromEntries(Yr.keys().map((xx => [xx.replace(/^\.\/(.*)\.png$/, "$1"), Yr(xx)])));

    function dr(xx, Ex) {
      var Hx;
      return null !== (Hx = Sr[xx]) && void 0 !== Hx ? Hx : Sr[Ex]
    }

    function Gr(xx) {
      let {
        imageKey: Ex,
        fallbackImageKey: Hx,
        geometryKey: Kx,
        alt: rx,
        className: vx
      } = xx;
      const [Bx, ox] = (0, Ax.useState)((() => function(xx, Ex) {
        return [{
          id: 0,
          imageKey: xx,
          geometryKey: Ex,
          phase: "shown"
        }]
      }(Ex, Kx))), fx = function(xx, Ex, Hx) {
        const Kx = xx[xx.length - 1];
        if (Kx.imageKey === Ex && Kx.geometryKey === Hx) return xx;
        const rx = {
          id: Kx.id + 1,
          imageKey: Ex,
          geometryKey: Hx,
          phase: "entering"
        };
        return Kx.geometryKey === Hx ? [{
          ...Kx,
          phase: "leaving"
        }, rx] : [rx]
      }(Bx, Ex, Kx);
      return fx !== Bx && ox(fx), (0, hr.jsx)(hr.Fragment, {
        children: fx.map((xx => (0, hr.jsx)("img", {
          className: Kr()("SkyblockMapTerrainImage", vx, {
            Entering: "entering" === xx.phase,
            Leaving: "leaving" === xx.phase
          }),
          src: dr(xx.imageKey, Hx),
          alt: "leaving" === xx.phase ? "" : rx,
          onAnimationEnd: () => {
            ox((Ex => function(xx, Ex) {
              return xx.flatMap((xx => xx.id !== Ex ? [xx] : "leaving" === xx.phase ? [] : [{
                ...xx,
                phase: "shown"
              }]))
            }(Ex, xx.id)))
          }
        }, xx.id)))
      })
    }
    var ur = Hx(6412),
      ar = Hx(1772);

    function Rr(xx) {
      if ("Tab" !== xx.key) return;
      const Ex = Array.from(xx.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        Hx = Ex.indexOf(document.activeElement);
      var Kx;
      if (xx.shiftKey && Hx <= 0) xx.preventDefault(), null === (Kx = Ex.at(-1)) || void 0 === Kx || Kx.focus();
      else if (!xx.shiftKey && (-1 === Hx || Hx === Ex.length - 1)) {
        var rx;
        xx.preventDefault(), null === (rx = Ex[0]) || void 0 === rx || rx.focus()
      }
    }

    function tr() {
      const xx = (0, Ax.useRef)(null);
      return (0, Ax.useCallback)((Ex => {
        var Hx;
        Ex ? (xx.current = document.activeElement, Ex.focus()) : null === (Hx = xx.current) || void 0 === Hx || Hx.focus()
      }), [])
    }

    function Ar(xx) {
      let {
        percent: Ex,
        label: Hx,
        levelUpToken: Kx,
        colour: rx
      } = xx;
      return (0, hr.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": Hx,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Ex,
        "aria-valuetext": Hx,
        children: [(0, hr.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${Ex/100})`
          }
        }), null !== Kx && void 0 !== Kx && (0, hr.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": rx
          }
        }, Kx)]
      })
    }

    function br(xx) {
      let {
        mount: Ex
      } = xx;
      return (0, hr.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: Ex,
        hidden: !0,
        children: (0, hr.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, hr.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, hr.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function Qr(xx, Ex, Hx, Kx) {
      (0, Ax.useLayoutEffect)((() => {
        const rx = xx.current;
        if (!Hx || null === Ex || void 0 === Ex || !Ex.local || !rx) return;
        const vx = Array.from(rx.querySelectorAll(".SkyblockMapNode")),
          Bx = [...Ex.points, ...Ex.portals],
          ox = () => {
            const xx = rx.clientWidth,
              Hx = rx.clientHeight,
              ox = vx.map(((rx, vx) => {
                const ox = Bx[vx];
                return {
                  id: ox.id,
                  portal: vx >= Ex.points.length,
                  x: ox.position[0] * xx / 100,
                  y: ox.position[1] * Hx / 100,
                  width: rx.offsetWidth / Kx,
                  height: rx.offsetHeight / Kx
                }
              })),
              fx = new Map(Bx.map(((xx, Ex) => [xx.id, vx[Ex]])));
            for (const Ex of function(xx, Ex, Hx) {
                const Kx = [],
                  rx = [...xx].sort(((xx, Ex) => Number(Ex.portal) - Number(xx.portal) || xx.id.localeCompare(Ex.id)));
                for (const vx of rx) {
                  const xx = xx => Math.max(vx.width / 2, Math.min(Ex - vx.width / 2, xx)),
                    rx = xx => Math.max(vx.height / 2, Math.min(Hx - vx.height / 2, xx)),
                    Bx = [xx(vx.x)],
                    ox = [rx(vx.y)];
                  for (const Ex of Kx) Bx.push(xx(Ex.x - (Ex.width + vx.width) / 2 - 4), xx(Ex.x + (Ex.width + vx.width) / 2 + 4)), ox.push(rx(Ex.y - (Ex.height + vx.height) / 2 - 4), rx(Ex.y + (Ex.height + vx.height) / 2 + 4));
                  let fx = {
                      ...vx,
                      x: Bx[0],
                      y: ox[0]
                    },
                    cx = 1 / 0,
                    Tx = 1 / 0;
                  for (const Ex of new Set(Bx))
                    for (const xx of new Set(ox)) {
                      let Hx = 0;
                      for (const Bx of Kx) Hx += Math.max(0, (vx.width + Bx.width) / 2 + 4 - Math.abs(Ex - Bx.x)) * Math.max(0, (vx.height + Bx.height) / 2 + 4 - Math.abs(xx - Bx.y));
                      const rx = (Ex - vx.x) ** 2 + (xx - vx.y) ** 2;
                      (Hx < cx || Hx === cx && rx < Tx) && (fx = {
                        ...vx,
                        x: Ex,
                        y: xx
                      }, cx = Hx, Tx = rx)
                    }
                  Kx.push(fx)
                }
                return Kx
              }(ox, xx, Hx)) {
              const xx = fx.get(Ex.id);
              xx.style.left = `${Ex.x}px`, xx.style.top = `${Ex.y}px`
            }
          };
        ox();
        const fx = new ResizeObserver(ox);
        fx.observe(rx);
        for (const xx of vx) fx.observe(xx);
        return () => {
          fx.disconnect()
        }
      }), [xx, Ex, Hx, Kx])
    }
    var nr = Hx(64561),
      wr = Hx(64548);

    function Dr(xx) {
      var Ex, Hx, Kx, rx;
      let {
        controller: vx,
        navigation: Bx
      } = xx;
      const ox = (0, pr.j)(Tx, vx.getSnapshot()),
        {
          t: fx
        } = (0, Tr.J)(),
        cx = tr(),
        px = ox.presentation,
        hx = (0, Ax.useRef)(null),
        Px = (0, Ax.useRef)(null),
        Zx = Boolean(ox.open && (null === px || void 0 === px ? void 0 : px.local) && px.background),
        jx = (0, nr.d)(hx, Zx, `${ox.open}|${ox.tab}|${null===px||void 0===px||null===(Ex=px.background)||void 0===Ex?void 0:Ex.geometryKey}`, null !== (Hx = null === px || void 0 === px || null === (Kx = px.background) || void 0 === Kx ? void 0 : Kx.ratio) && void 0 !== Hx ? Hx : 2);
      if (Qr(Px, px, ox.open, jx.view.zoom), !px || !ox.open) return null;
      const Yx = px.local ? px.background : null,
        Sx = {
          "--map-ratio": String(null !== (rx = null === Yx || void 0 === Yx ? void 0 : Yx.ratio) && void 0 !== rx ? rx : 2),
          backgroundColor: null === Yx || void 0 === Yx ? void 0 : Yx.colour
        },
        dx = {
          "--map-zoom": String(jx.view.zoom),
          transform: `translate(${100*jx.view.x}%, ${100*jx.view.y}%) scale(${jx.view.zoom})`
        };
      return (0, hr.jsx)(ur.b, {
        show: ox.open,
        close: vx.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, hr.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: cx,
          onKeyDown: Rr,
          children: [(0, hr.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, hr.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, hr.jsx)("h2", {
                id: "skyblockMapTitle",
                children: fx("skyblockGame:map")
              }), px.minimap && (0, hr.jsx)("p", {
                children: px.minimap.caption
              })]
            }), (0, hr.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((xx => (0, hr.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": xx === ox.tab ? "true" : void 0,
                className: Kr()({
                  Selected: xx === ox.tab
                }),
                "aria-pressed": xx === ox.tab,
                onClick: () => {
                  vx.selectTab(xx)
                },
                children: fx("local" === xx ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, xx)))
            }), (0, hr.jsx)(ar.k, {
              padIgnore: !0,
              onClick: vx.dismiss
            })]
          }), (0, hr.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, hr.jsxs)("div", {
              ref: hx,
              className: Kr()("SkyblockMapCanvas", {
                Local: px.local,
                Overview: !px.local,
                Zoomed: jx.view.zoom > 1
              }),
              style: Sx,
              children: [(0, hr.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: Zx ? dx : void 0,
                children: (0, hr.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: Px,
                  children: [Yx && (0, hr.jsx)(Gr, {
                    className: "SkyblockMapTerrain",
                    imageKey: Yx.imageKey,
                    fallbackImageKey: Yx.fallbackImageKey,
                    geometryKey: Yx.geometryKey,
                    alt: Yx.label
                  }), px.local && (0, hr.jsx)(br, {
                    mount: Bx.display.mountMapSearchArea
                  }), !px.local && (0, hr.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: px.connections.map((xx => (0, hr.jsx)("line", {
                      className: Kr()({
                        Explored: xx.explored
                      }),
                      x1: xx.start[0],
                      y1: xx.start[1],
                      x2: xx.end[0],
                      y2: xx.end[1]
                    }, xx.id)))
                  }), px.points.map((xx => {
                    const Ex = !px.local && xx.thumbnail ? Sr[xx.thumbnail] : void 0;
                    return (0, hr.jsxs)("div", {
                      className: Kr()("SkyblockMapNode", {
                        Current: xx.current
                      }),
                      style: {
                        left: `${xx.position[0]}%`,
                        top: `${xx.position[1]}%`
                      },
                      children: [(0, hr.jsxs)(ar.f, {
                        className: Kr()("SkyblockMapPin", {
                          Unknown: !xx.visited,
                          Current: xx.current
                        }),
                        disabled: ox.pending,
                        onClick: () => {
                          vx.travel(xx.travelKind, xx.travelId)
                        },
                        children: [Ex && (0, hr.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: Ex,
                          alt: ""
                        }), !Ex && (0, hr.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, hr.jsx)(Zr.e, {
                            icon: xx.icon
                          })
                        }), (0, hr.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: xx.name
                        })]
                      }), xx.current && (0, hr.jsx)("span", {
                        className: Kr()("SkyblockMapHereBadge", {
                          Above: xx.position[1] > 50
                        }),
                        children: fx("skyblockGame:mapYouAreHere")
                      })]
                    }, xx.id)
                  })), px.portals.map((xx => (0, hr.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${xx.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${xx.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, hr.jsxs)(ar.f, {
                      className: "SkyblockMapPin",
                      disabled: ox.pending,
                      onClick: () => {
                        vx.travel(xx.travelKind, xx.travelId)
                      },
                      children: [(0, hr.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: xx.colour
                        },
                        "aria-hidden": "true",
                        children: (0, hr.jsx)(Zr.e, {
                          icon: xx.icon
                        })
                      }), (0, hr.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: xx.name
                      })]
                    })
                  }, xx.id))), px.local && (0, hr.jsx)(jr, {
                    controller: Bx
                  })]
                })
              }), Zx && (0, hr.jsx)(wr.d, {
                zoom: jx,
                zoomInLabel: fx("skyblockGame:mapZoomIn"),
                zoomOutLabel: fx("skyblockGame:mapZoomOut")
              }), (0, hr.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: ox.feedback
              })]
            })
          }), (0, hr.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [px.progress && (0, hr.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, hr.jsx)("span", {
                children: px.progress
              }), (0, hr.jsx)(Ar, {
                percent: px.percent,
                label: px.progress
              })]
            }), px.noLandmarks && (0, hr.jsx)("span", {
              children: fx("skyblockGame:mapNoLandmarks")
            }), px.canTravel && (0, hr.jsx)("span", {
              className: "SkyblockMapHint",
              children: fx("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function Fr(xx) {
      let {
        view: Ex,
        controller: Hx,
        navigation: Kx
      } = xx;
      const {
        t: rx
      } = (0, Tr.J)(), {
        isTouchScreen: vx
      } = (0, rr.j)(["isTouchScreen"]);
      return (0, hr.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": rx("skyblockGame:mapLocal"),
        children: [vx && (0, hr.jsx)(ar.f, {
          className: "SkyblockMinimapOpen",
          onClick: Hx.showLocal,
          children: rx("skyblockGame:map")
        }), (0, hr.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: Ex.colour
          },
          children: [(0, hr.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: Kx.display.mountTerrain,
            style: {
              width: Ex.width,
              height: Ex.height
            },
            children: [(0, hr.jsx)(Gr, {
              imageKey: Ex.imageKey,
              fallbackImageKey: Ex.fallbackImageKey,
              geometryKey: Ex.geometryKey,
              alt: Ex.label
            }), (0, hr.jsx)(br, {
              mount: Kx.display.mountMinimapSearchArea
            }), Ex.markers.map((xx => (0, hr.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${xx.position[0]}%`,
                top: `${xx.position[1]}%`,
                color: xx.colour
              },
              title: xx.name,
              children: (0, hr.jsx)(Zr.e, {
                icon: xx.icon
              })
            }, xx.id)))]
          }), (0, hr.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: rx("skyblockGame:mapYouAreHere"),
            children: (0, hr.jsx)(Zr.e, {
              icon: "player"
            })
          })]
        }), (0, hr.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: Ex.caption
        })]
      })
    }

    function Xr(xx) {
      let {
        controller: Ex
      } = xx;
      return (0, hr.jsxs)("div", {
        className: "SkyblockCompass",
        ref: Ex.display.mountCompass,
        children: [(0, hr.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, hr.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, hr.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function qr(xx) {
      let {
        controller: Ex,
        surface: Hx
      } = xx;
      const {
        t: Kx
      } = (0, Tr.J)(), rx = (0, pr.j)(JE, Ex.getSnapshot()), vx = tr();
      return rx.enabled ? (0, hr.jsxs)(hr.Fragment, {
        children: ["hud" === Hx && (0, hr.jsx)(vr.g, {
          placement: "statBars",
          children: rx.hud && (0, hr.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": rx.hud.colour
            },
            children: [(0, hr.jsx)(Ar, {
              percent: rx.hud.skill.percent,
              label: rx.hud.skill.xp,
              levelUpToken: rx.hud.levelUpToken,
              colour: rx.hud.colour
            }), (0, hr.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, hr.jsxs)("span", {
                children: [rx.hud.skill.label, " \xb7 ", rx.hud.skill.level]
              }), (0, hr.jsx)("span", {
                children: rx.hud.gain
              })]
            })]
          })
        }), "hud" === Hx && (0, hr.jsx)(vr.g, {
          children: rx.hud && (0, hr.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, hr.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, hr.jsx)("strong", {
                children: rx.hud.skill.label
              }), (0, hr.jsx)("span", {
                children: rx.hud.gain
              })]
            }), (0, hr.jsx)(Ar, {
              percent: rx.hud.skill.percent,
              label: rx.hud.skill.xp,
              levelUpToken: rx.hud.levelUpToken,
              colour: rx.hud.colour
            }), (0, hr.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, hr.jsx)("span", {
                children: rx.hud.skill.level
              }), (0, hr.jsx)("span", {
                children: rx.hud.skill.xp
              })]
            })]
          })
        }), "menu" === Hx && (0, hr.jsx)(ur.b, {
          show: rx.open,
          close: Ex.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, hr.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: vx,
            onKeyDown: Rr,
            children: [(0, hr.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, hr.jsxs)("div", {
                children: [(0, hr.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: Kx("skyblockGame:skills")
                }), (0, hr.jsx)("p", {
                  children: Kx("skyblockGame:skillsIntro")
                })]
              }), (0, hr.jsx)(ar.k, {
                padIgnore: !0,
                onClick: Ex.dismiss
              })]
            }), (0, hr.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, hr.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: rx.skills.map((xx => (0, hr.jsxs)(ar.f, {
                  className: Kr()("SkyblockSkillCard", {
                    Selected: xx.selected
                  }),
                  ariaPressed: xx.selected,
                  onClick: () => {
                    Ex.select(xx.id)
                  },
                  children: [(0, hr.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, hr.jsx)(or.e, {
                      itemName: xx.icon,
                      amount: 0
                    })
                  }), (0, hr.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, hr.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, hr.jsx)("strong", {
                        children: xx.label
                      }), (0, hr.jsx)("span", {
                        children: xx.level
                      })]
                    }), (0, hr.jsx)(Ar, {
                      percent: xx.percent,
                      label: `${xx.label}: ${xx.xp}`
                    }), (0, hr.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: xx.xp
                    })]
                  })]
                }, xx.id)))
              }), rx.detail && (0, hr.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, hr.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, hr.jsx)(or.e, {
                    itemName: rx.detail.icon,
                    amount: 0
                  })
                }), (0, hr.jsx)("h3", {
                  children: rx.detail.label
                }), (0, hr.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: rx.detail.level
                }), (0, hr.jsx)("p", {
                  children: rx.detail.description
                }), (0, hr.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, hr.jsx)("strong", {
                    children: Kx("skyblockGame:currentBenefit")
                  }), (0, hr.jsx)("span", {
                    children: rx.detail.benefit
                  })]
                }), (0, hr.jsx)(Ar, {
                  percent: rx.detail.percent,
                  label: rx.detail.xp
                }), (0, hr.jsx)("p", {
                  children: rx.detail.xp
                }), (0, hr.jsx)("h4", {
                  children: Kx("skyblockGame:earnXp")
                }), (0, hr.jsx)("ul", {
                  children: rx.detail.sources.map((xx => (0, hr.jsx)("li", {
                    children: xx
                  }, xx)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var gr = Hx(1670),
      Vr = Hx(7205),
      Ir = Hx(452);

    function lr(xx) {
      let {
        item: Ex
      } = xx;
      return (0, hr.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, hr.jsx)(or.e, {
          itemName: Ex,
          amount: 0
        })
      })
    }

    function yr(xx) {
      let {
        name: Ex,
        percent: Hx,
        progress: Kx
      } = xx;
      return (0, hr.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, hr.jsx)(Ar, {
          percent: Hx,
          label: `${(0,Ir.vb)(Ex)}: ${Kx}`
        }), (0, hr.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: Kx
        })]
      })
    }

    function Ur(xx) {
      let {
        subquests: Ex,
        showDescriptions: Hx = !1
      } = xx;
      return (0, hr.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: Ex.map((xx => {
          const Ex = Hx && "completed" === xx.status,
            Kx = (0, hr.jsxs)("li", {
              className: Kr()("SkyblockQuestStep", xx.status, {
                JustFinished: xx.justFinished,
                JustUnlocked: xx.justUnlocked
              }),
              tabIndex: Ex ? 0 : void 0,
              children: [null !== xx.iconItem && (0, hr.jsx)(lr, {
                item: xx.iconItem
              }), null === xx.iconItem && (0, hr.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === xx.status ? "\u2713" : "skipped" === xx.status ? "\u2212" : "\u25cb"
              }), (0, hr.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, hr.jsx)("strong", {
                  children: (0, hr.jsx)(Vr.c, {
                    text: xx.name
                  })
                }), Hx && !Ex && (0, hr.jsx)("span", {
                  children: (0, hr.jsx)(Vr.c, {
                    text: xx.description
                  })
                }), null !== xx.barPercent && (0, hr.jsx)(yr, {
                  name: xx.name,
                  percent: xx.barPercent,
                  progress: xx.progress
                }), null === xx.barPercent && !Ex && (0, hr.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: xx.statusLabel
                })]
              })]
            }, xx.id);
          return Ex ? (0, hr.jsx)(gr.g, {
            delayShow: 200,
            tooltipInner: (0, hr.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, hr.jsx)("span", {
                children: (0, hr.jsx)(Vr.c, {
                  text: xx.description
                })
              }), (0, hr.jsx)("strong", {
                children: xx.statusLabel
              })]
            }),
            children: Kx
          }, xx.id) : Kx
        }))
      })
    }

    function kr(xx) {
      let {
        quest: Ex,
        select: Hx
      } = xx;
      const {
        t: Kx
      } = (0, Tr.J)(), rx = Ex.focusStep;
      return (0, hr.jsxs)(ar.f, {
        className: Kr()("SkyblockQuestCard", {
          Selected: Ex.selected,
          Tracked: Ex.tracked
        }),
        onClick: () => {
          Hx(Ex.id)
        },
        children: [(0, hr.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, hr.jsx)("strong", {
            children: (0, hr.jsx)(Vr.c, {
              text: Ex.name
            })
          }), Ex.tracked && (0, hr.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: Kx("skyblockGame:currentQuest")
          })]
        }), rx && (0, hr.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== rx.iconItem && (0, hr.jsx)(lr, {
            item: rx.iconItem
          }), (0, hr.jsx)(yr, {
            name: rx.name,
            percent: rx.barPercent,
            progress: rx.progress
          })]
        }), (0, hr.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: Ex.progress
        })]
      })
    }

    function Mr(xx) {
      let {
        controller: Ex,
        surface: Hx
      } = xx;
      const Kx = (0, pr.j)(OE, Ex.getSnapshot()),
        {
          t: rx
        } = (0, Tr.J)(),
        vx = tr();
      return Kx.enabled ? (0, hr.jsxs)(hr.Fragment, {
        children: ["hud" === Hx && (0, hr.jsx)(hr.Fragment, {
          children: Kx.tracked && (0, hr.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: LE,
            children: (0, hr.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [Kx.trackedStepPulse > 0 && (0, hr.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, Kx.trackedStepPulse), (0, hr.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: rx("skyblockGame:currentQuest")
              }), (0, hr.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, hr.jsx)("strong", {
                  children: (0, hr.jsx)(Vr.c, {
                    text: Kx.tracked.name
                  })
                }), null !== Kx.tracked.clock && (0, hr.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: Kx.tracked.clock
                })]
              }), (0, hr.jsx)(Ur, {
                subquests: Kx.tracked.subquests
              })]
            })
          })
        }), "menu" === Hx && (0, hr.jsx)(ur.b, {
          show: Kx.open,
          close: Ex.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, hr.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: vx,
            onKeyDown: Rr,
            children: [(0, hr.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, hr.jsx)("div", {
                children: (0, hr.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: rx("skyblockGame:quests")
                })
              }), (0, hr.jsx)(ar.k, {
                padIgnore: !0,
                onClick: Ex.dismiss
              })]
            }), (0, hr.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, hr.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, hr.jsx)("h3", {
                  children: rx("skyblockGame:current")
                }), 0 === Kx.active.length && (0, hr.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: rx("skyblockGame:noActiveQuests")
                }), Kx.active.map((xx => (0, hr.jsx)(kr, {
                  quest: xx,
                  select: Ex.select
                }, xx.id))), (0, hr.jsx)("h3", {
                  children: (0, hr.jsxs)("button", {
                    type: "button",
                    className: Kr()("SkyblockQuestSectionToggle", {
                      Expanded: Kx.completedExpanded
                    }),
                    "aria-expanded": Kx.completedExpanded,
                    onClick: Ex.toggleCompleted,
                    children: [(0, hr.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), rx("skyblockGame:completed"), (0, hr.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: Kx.completed.length
                    })]
                  })
                }), Kx.completedExpanded && 0 === Kx.completed.length && (0, hr.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: rx("skyblockGame:noCompletedQuests")
                }), Kx.completedExpanded && Kx.completed.map((xx => (0, hr.jsx)(kr, {
                  quest: xx,
                  select: Ex.select
                }, xx.id)))]
              }), Kx.detail && (0, hr.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [Kx.detail.completed && (0, hr.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: rx("skyblockGame:completedQuest")
                }), (0, hr.jsx)("h3", {
                  children: (0, hr.jsx)(Vr.c, {
                    text: Kx.detail.name
                  })
                }), (0, hr.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, hr.jsx)(Vr.c, {
                    text: Kx.detail.description
                  })
                }), (0, hr.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [Kx.detail.progress, null !== Kx.detail.clock && (0, hr.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: Kx.detail.clock
                  })]
                }), (0, hr.jsx)(Ur, {
                  subquests: Kx.detail.subquests,
                  showDescriptions: !0
                }), Kx.detail.tracked && (0, hr.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: Kx.detail.trackLabel
                }), !Kx.detail.completed && !Kx.detail.tracked && (0, hr.jsx)(ar.m, {
                  onClick: Ex.trackSelected,
                  disabled: !Kx.detail.canTrack,
                  children: Kx.detail.trackLabel
                }), Kx.detail.canViewDialogue && (0, hr.jsx)(ar.f, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: Ex.viewDialogue,
                  children: rx("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Jr = Hx(1700),
      er = Hx(4548);

    function mr(xx, Ex, Hx, Kx, rx) {
      const vx = xx => "linear" === rx ? xx : {
          kr: rx,
          point: xx
        },
        Bx = {};
      for (const [ox, fx] of Kx)
        for (const [Ex, Hx] of Object.entries(xx(ox, fx, vx))) Bx[Ex] ??= {
          timeline: []
        }, Bx[Ex].timeline.push(Hx);
      return {
        Vr: Ex,
        loop: Hx,
        lr: Bx
      }
    }
    const Lr = .547,
      Or = .022,
      Wr = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      ir = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function zr(xx, Ex, Hx) {
      const {
        drop: Kx = 0,
        shift: rx = 0,
        torso: vx = 0,
        nod: Bx = 0,
        tilt: ox = 0,
        legs: fx = [0, 0],
        arms: cx = 0,
        spread: Tx = 0
      } = Ex, px = Lr * Math.cos(vx) - Or * Math.sin(vx), hx = Lr * Math.sin(vx) + Or * Math.cos(vx), Px = Hx([0, -Kx, rx]);
      return {
        LowerBody: {
          timeFraction: xx,
          position: Px,
          rotation: Hx([0, 0, 0])
        },
        UpperBody: {
          timeFraction: xx,
          position: Px,
          rotation: Hx([vx, 0, ox])
        },
        HeadMesh: {
          timeFraction: xx,
          position: Hx([0, px - Lr - Kx, hx - Or + rx]),
          rotation: Hx([vx + Bx, 0, ox])
        },
        LegLeftMesh: {
          timeFraction: xx,
          rotation: Hx([fx[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: xx,
          rotation: Hx([fx[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: xx,
          rotation: Hx([cx, 0, Tx])
        },
        ArmRightMesh: {
          timeFraction: xx,
          rotation: Hx([cx, 0, -Tx])
        }
      }
    }

    function Nr(xx, Ex, Hx) {
      return mr(zr, xx, Ex, Hx, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function Cr(xx) {
      return "number" === typeof xx ? [xx, xx] : xx
    }

    function sr(xx, Ex, Hx) {
      const {
        rise: Kx = 0,
        shift: rx = 0,
        torso: vx = 0,
        twist: Bx = 0,
        tilt: ox = 0,
        nod: fx = 0,
        cock: cx = 0,
        arms: Tx = 0,
        spread: px = 0
      } = Ex, [hx, Px] = Cr(Tx), [Zx, jx] = Cr(px);
      return {
        TorsoNode: {
          timeFraction: xx,
          position: Hx([0, Kx, rx]),
          rotation: Hx([vx, Bx, ox])
        },
        HeadMesh: {
          timeFraction: xx,
          rotation: Hx([fx, 0, cx])
        },
        ArmLeftMesh: {
          timeFraction: xx,
          rotation: Hx([hx, 0, Zx])
        },
        ArmRightMesh: {
          timeFraction: xx,
          rotation: Hx([Px, 0, -jx])
        }
      }
    }
    const xv = [1.0625, -1, 0];

    function Ev(xx) {
      return "number" === typeof xx ? [xx, xx] : xx
    }

    function Hv(xx, Ex, Hx) {
      const {
        drop: Kx = 0,
        shift: rx = 0,
        torso: vx = 0,
        tilt: Bx = 0,
        nod: ox = 0,
        cock: fx = 0,
        legs: cx = [0, 0],
        arms: Tx = 0,
        spread: px = 0
      } = Ex, [hx, Px] = Ev(Tx), [Zx, jx] = Ev(px), Yx = -vx, Sx = -Bx, [dx, Gx, ux] = function(xx, Ex) {
        const [Hx, Kx, rx] = [-xv[0], xv[1], -xv[2]], vx = Hx * Math.cos(Ex) - Kx * Math.sin(Ex), Bx = Hx * Math.sin(Ex) + Kx * Math.cos(Ex);
        return [vx - Hx, -(Bx * Math.cos(xx) - rx * Math.sin(xx) - Kx), Bx * Math.sin(xx) + rx * Math.cos(xx) - rx]
      }(Yx, Sx), ax = Hx([0, -Kx, rx]);
      return {
        TorsoNode: {
          timeFraction: xx,
          position: Hx([dx, Gx - Kx, ux + rx]),
          rotation: Hx([Yx, 0, Sx])
        },
        HeadMesh: {
          timeFraction: xx,
          rotation: Hx([-ox, 0, -fx])
        },
        ArmLeftMesh: {
          timeFraction: xx,
          rotation: Hx([-hx, 0, -Zx])
        },
        ArmRightMesh: {
          timeFraction: xx,
          rotation: Hx([-Px, 0, jx])
        },
        LegLeftMesh: {
          timeFraction: xx,
          position: ax,
          rotation: Hx([-cx[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: xx,
          position: ax,
          rotation: Hx([-cx[1], 0, 0])
        }
      }
    }
    var Kv = Hx(40402),
      rv = Hx(43533),
      vv = Hx(40397);

    function Bv(xx, Ex, Hx) {
      var Kx, rx;
      const vx = function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return xx + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - xx) * Hx
        },
        [Bx, ox] = null !== (Kx = xx.legs) && void 0 !== Kx ? Kx : [0, 0],
        [fx, cx] = null !== (rx = Ex.legs) && void 0 !== rx ? rx : [0, 0];
      return {
        drop: vx(xx.drop, Ex.drop),
        shift: vx(xx.shift, Ex.shift),
        torso: vx(xx.torso, Ex.torso),
        nod: vx(xx.nod, Ex.nod),
        tilt: vx(xx.tilt, Ex.tilt),
        legs: [vx(Bx, fx), vx(ox, cx)],
        arms: vx(xx.arms, Ex.arms),
        spread: vx(xx.spread, Ex.spread)
      }
    }
    const ov = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      fv = Nr(4400, !0, [
        [0, ov],
        [.16, {
          ...ov,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, ov],
        [.44, {
          ...ov,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, Bv(ov, Wr, .7)],
        [.66, Bv(ov, Wr, .78)],
        [.74, Bv(ov, ir, .65)],
        [.86, {
          ...ov,
          drop: .14
        }],
        [1, ov]
      ], "catmull-rom-spline"),
      cv = {
        ...ov,
        drop: .14,
        torso: .3,
        spread: .4
      },
      Tv = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      pv = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      hv = {
        caveGolem: fv,
        magmaGolem: Nr(3600, !0, [
          [0, cv],
          [.12, {
            ...cv,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...cv,
            tilt: -.08
          }],
          [.4, {
            ...cv,
            tilt: .06,
            drop: .11
          }],
          [.52, Bv(cv, Wr, .9)],
          [.62, Bv(cv, ir, .8)],
          [.7, Bv(cv, ir, .45)],
          [.78, Bv(cv, ir, .85)],
          [.9, {
            ...cv,
            drop: .17
          }],
          [1, cv]
        ], "catmull-rom-spline"),
        frostWraith: function(xx, Ex, Hx) {
          return mr(sr, xx, Ex, Hx, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, Tv],
          [.14, {
            ...Tv,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...Tv,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...Tv,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...Tv,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...Tv,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...Tv,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...Tv,
            rise: .16,
            tilt: -.04
          }],
          [1, Tv]
        ], "catmull-rom-spline"),
        tikiTerror: function(xx, Ex, Hx) {
          return mr(Hv, xx, Ex, Hx, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, pv],
          [.16, {
            ...pv,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, pv],
          [.44, {
            ...pv,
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
            ...pv,
            drop: .1
          }],
          [1, pv]
        ], "catmull-rom-spline")
      },
      Pv = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      Zv = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      jv = Object.fromEntries(Object.entries(hv).map((xx => {
        let [Ex, Hx] = xx;
        return [Ex, (0, vv.d)((0, Kv.f)(Hx), Ex)]
      })));

    function Yv(xx) {
      const Ex = function(xx) {
        var Ex;
        const Hx = (0, rv.b)(xx).poseRig;
        return null !== (Ex = Zv[xx]) && void 0 !== Ex ? Ex : void 0 === Hx ? null : Pv[Hx]
      }(xx);
      return null === Ex ? null : jv[Ex]
    }

    function Sv(xx) {
      return {
        "--difficulty-colour": xx
      }
    }
    const dv = (0, Ax.lazy)((() => (0, er.d)(Hx.e(263).then((() => Hx(66742))), (xx => xx.MobPreview))));

    function Gv(xx) {
      var Ex, Hx, Kx;
      let {
        picker: rx,
        controller: vx
      } = xx;
      const {
        t: Bx
      } = (0, Tr.J)(), ox = tr(), {
        page: fx
      } = rx;
      return (0, hr.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: ox,
        onKeyDown: xx => {
          "ArrowLeft" === xx.key ? (xx.preventDefault(), xx.stopPropagation(), vx.previous()) : "ArrowRight" === xx.key ? (xx.preventDefault(), xx.stopPropagation(), vx.next()) : Rr(xx)
        },
        style: Sv(fx.colour),
        children: [(0, hr.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, hr.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: rx.dungeonName
          }), (0, hr.jsx)(ar.k, {
            padIgnore: !0,
            onClick: vx.dismiss
          })]
        }), (0, hr.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, hr.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, hr.jsx)(ar.f, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !rx.canPrevious,
              onClick: vx.previous,
              children: (0, hr.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, hr.jsx)(Jr.c, {
                  name: "angle-up"
                })
              })
            }), (0, hr.jsxs)("div", {
              className: Kr()("SkyblockBossPickerBoss", {
                Locked: !fx.unlocked
              }),
              children: [null !== fx.bossMobType && (0, hr.jsx)(Ax.Suspense, {
                fallback: (0, hr.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, hr.jsx)(dv, {
                  className: "SkyblockBossPickerModel",
                  mobType: fx.bossMobType,
                  variation: fx.bossMobVariation,
                  animation: null !== (Ex = Yv(fx.bossMobType)) && void 0 !== Ex ? Ex : void 0
                })
              }), null === fx.bossMobType && (0, hr.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, hr.jsx)(ar.f, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !rx.canNext,
              onClick: vx.next,
              children: (0, hr.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, hr.jsx)(Jr.c, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, hr.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, hr.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [fx.beaten && (0, hr.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), fx.label]
            }), (0, hr.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (Hx = fx.bossName) && void 0 !== Hx ? Hx : "???"
            }), (0, hr.jsxs)("span", {
              className: Kr()("SkyblockBossPickerRecord", {
                Locked: null !== fx.lockedHint
              }),
              children: [null !== fx.lockedHintHighlight && (0, hr.jsxs)(hr.Fragment, {
                children: [fx.lockedHintHighlight.before, (0, hr.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: Sv(fx.lockedHintHighlight.colour),
                  children: [null !== fx.lockedHintHighlight.icon && (0, hr.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, hr.jsx)(or.e, {
                      itemName: fx.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), fx.lockedHintHighlight.name]
                }), fx.lockedHintHighlight.after]
              }), null === fx.lockedHintHighlight && (null !== (Kx = fx.lockedHint) && void 0 !== Kx ? Kx : fx.summary)]
            })]
          }), (0, hr.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: rx.pages.map((xx => (0, hr.jsx)("span", {
              className: Kr()("SkyblockBossPickerDot", {
                Current: xx.current,
                Locked: !xx.unlocked
              }),
              style: Sv(xx.colour)
            }, xx.difficulty)))
          }), (0, hr.jsx)(ar.u, {
            className: "SkyblockBossPickerFight",
            disabled: !fx.unlocked,
            onClick: vx.enter,
            children: Bx("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function uv(xx) {
      let {
        dungeon: Ex,
        select: Hx
      } = xx;
      return (0, hr.jsxs)(ar.f, {
        className: Kr()("SkyblockDungeonCard", {
          Selected: Ex.selected
        }),
        onClick: () => {
          Hx(Ex.id)
        },
        children: [(0, hr.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, hr.jsx)("strong", {
            children: Ex.name
          }), (0, hr.jsx)("span", {
            children: Ex.beatenSummary
          })]
        }), (0, hr.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: Ex.difficulties.map((xx => (0, hr.jsxs)("span", {
            className: Kr()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: xx.beaten
            }),
            style: Sv(xx.colour),
            title: xx.summary,
            children: [xx.beaten && (0, hr.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), xx.label]
          }, xx.difficulty)))
        })]
      })
    }

    function av(xx) {
      let {
        controller: Ex
      } = xx;
      const Hx = (0, pr.j)(NE, Ex.getSnapshot()),
        {
          t: Kx
        } = (0, Tr.J)(),
        rx = tr();
      return Hx.enabled ? (0, hr.jsxs)(ur.b, {
        show: Hx.open,
        close: Ex.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [Hx.picker && (0, hr.jsx)(Gv, {
          picker: Hx.picker,
          controller: Ex
        }), !Hx.picker && (0, hr.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: rx,
          onKeyDown: Rr,
          children: [(0, hr.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, hr.jsxs)("div", {
              children: [(0, hr.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: Kx("skyblockGame:dungeons")
              }), (0, hr.jsx)("p", {
                children: Kx("skyblockGame:dungeonsIntro")
              })]
            }), (0, hr.jsx)(ar.k, {
              padIgnore: !0,
              onClick: Ex.dismiss
            })]
          }), (0, hr.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, hr.jsx)("div", {
              className: "SkyblockDungeonList",
              children: Hx.dungeons.map((xx => (0, hr.jsx)(uv, {
                dungeon: xx,
                select: Ex.select
              }, xx.id)))
            }), Hx.detail && (0, hr.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, hr.jsx)("h3", {
                children: Hx.detail.name
              }), (0, hr.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: Hx.detail.difficulties.map((xx => (0, hr.jsxs)("li", {
                  className: Kr()("SkyblockDungeonRecord", {
                    Beaten: xx.beaten
                  }),
                  children: [(0, hr.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: Sv(xx.colour),
                    children: [xx.beaten && (0, hr.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), xx.label]
                  }), (0, hr.jsx)("span", {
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

    function Rv(xx) {
      let {
        collection: Ex,
        select: Hx
      } = xx;
      return (0, hr.jsxs)(ar.f, {
        className: Kr()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: Ex.selected,
          Locked: Ex.locked
        }),
        ariaPressed: Ex.selected,
        onClick: () => {
          Hx(Ex.id)
        },
        children: [(0, hr.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, hr.jsx)(or.e, {
            itemName: Ex.icon,
            amount: 0
          })
        }), (0, hr.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, hr.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, hr.jsx)("strong", {
              children: Ex.name
            }), (0, hr.jsx)("span", {
              children: Ex.tier
            })]
          }), (0, hr.jsx)(Ar, {
            percent: Ex.percent,
            label: `${Ex.name}: ${Ex.progress}`
          }), (0, hr.jsx)("span", {
            className: "SkyblockSkillXp",
            children: Ex.progress
          })]
        })]
      })
    }

    function tv(xx) {
      let {
        collection: Ex
      } = xx;
      const {
        t: Hx
      } = (0, Tr.J)();
      return (0, hr.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, hr.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, hr.jsx)(or.e, {
            itemName: Ex.icon,
            amount: 0
          })
        }), (0, hr.jsx)("h3", {
          children: Ex.name
        }), (0, hr.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: Ex.tier
        }), (0, hr.jsx)("p", {
          children: Ex.locked ? Hx("skyblockGame:collectionLocked") : Ex.count
        }), null !== Ex.nextReward && (0, hr.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, hr.jsx)("strong", {
            children: Hx("skyblockGame:collectionNextReward")
          }), (0, hr.jsx)("span", {
            children: Ex.nextReward
          })]
        }), (0, hr.jsx)(Ar, {
          percent: Ex.percent,
          label: Ex.progress
        }), (0, hr.jsx)("p", {
          children: Ex.progress
        })]
      })
    }

    function Av(xx) {
      let {
        controller: Ex
      } = xx;
      const Hx = (0, pr.j)(dH, Ex.getSnapshot()),
        {
          t: Kx
        } = (0, Tr.J)(),
        rx = tr();
      return Hx.enabled ? (0, hr.jsx)(ur.b, {
        show: Hx.open,
        close: Ex.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, hr.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: rx,
          onKeyDown: Rr,
          children: [(0, hr.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, hr.jsxs)("div", {
              children: [(0, hr.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: Kx("skyblockGame:collections")
              }), (0, hr.jsxs)("p", {
                children: [Kx("skyblockGame:collectionsIntro"), " ", Hx.tiersUnlocked]
              })]
            }), (0, hr.jsx)(ar.k, {
              padIgnore: !0,
              onClick: Ex.dismiss
            })]
          }), (0, hr.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: Hx.categories.map((xx => (0, hr.jsxs)(ar.f, {
              className: Kr()("SkyblockCollectionCategory", {
                Selected: xx.selected
              }),
              ariaPressed: xx.selected,
              padTabSelected: xx.selected,
              onClick: () => {
                Ex.selectCategory(xx.id)
              },
              children: [(0, hr.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, hr.jsx)(or.e, {
                  itemName: xx.icon,
                  amount: 0
                })
              }), (0, hr.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, hr.jsx)("strong", {
                  children: xx.label
                }), (0, hr.jsx)("span", {
                  children: xx.tiers
                })]
              })]
            }, xx.id)))
          }), (0, hr.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, hr.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: Hx.collections.map((xx => (0, hr.jsx)(Rv, {
                collection: xx,
                select: Ex.select
              }, xx.id)))
            }), Hx.detail && (0, hr.jsx)(tv, {
              collection: Hx.detail
            })]
          })]
        })
      }) : null
    }
    const bv = ["completed", "active", "available", "locked"],
      Qv = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function nv(xx) {
      let {
        controller: Ex
      } = xx;
      const Hx = (0, pr.j)(FH, Ex.getSnapshot()),
        {
          t: Kx
        } = (0, Tr.J)(),
        rx = tr();
      return Hx.enabled ? (0, hr.jsx)(ur.b, {
        show: Hx.open,
        close: Ex.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, hr.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: rx,
          onKeyDown: Rr,
          children: [(0, hr.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, hr.jsxs)("div", {
              children: [(0, hr.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: Kx("skyblockDevQuests:title")
              }), (0, hr.jsx)("p", {
                children: Kx("skyblockDevQuests:intro")
              })]
            }), (0, hr.jsx)(ar.k, {
              onClick: Ex.dismiss
            })]
          }), (0, hr.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [bv.map((xx => (0, hr.jsx)("span", {
              className: Kr()("SkyblockQuestGraphLegendState", xx),
              children: Kx(`skyblockDevQuests:state_${xx}`)
            }, xx))), Qv.map((xx => (0, hr.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, hr.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, hr.jsx)("line", {
                  className: Kr()("SkyblockQuestGraphEdge", xx),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), Kx(`skyblockDevQuests:edge_${xx}`)]
            }, xx)))]
          }), (0, hr.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, hr.jsxs)("div", {
              className: Kr()("SkyblockQuestGraphCanvas", {
                Planning: Hx.planning
              }),
              style: {
                width: Hx.width,
                height: Hx.height
              },
              children: [(0, hr.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: Hx.width,
                height: Hx.height,
                "aria-hidden": "true",
                children: [(0, hr.jsx)("defs", {
                  children: (0, hr.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, hr.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), Hx.edges.map((xx => (0, hr.jsx)("path", {
                  className: Kr()("SkyblockQuestGraphEdge", xx.kind, {
                    InPlan: xx.inPlan
                  }),
                  d: xx.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, xx.key)))]
              }), Hx.nodes.map((xx => (0, hr.jsxs)("button", {
                type: "button",
                className: Kr()("SkyblockQuestGraphNode", xx.state, {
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
                  Ex.hover(xx.id)
                },
                onMouseLeave: () => {
                  Ex.hover(null)
                },
                onFocus: () => {
                  Ex.hover(xx.id)
                },
                onBlur: () => {
                  Ex.hover(null)
                },
                onClick: () => {
                  Ex.jump(xx.id)
                },
                children: [(0, hr.jsx)("strong", {
                  children: xx.name
                }), (0, hr.jsx)("span", {
                  children: xx.detail
                })]
              }, xx.id)))]
            })
          })]
        })
      }) : null
    }
    const wv = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      Dv = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${mH}ms`,
        "--forge-duration": "2150ms"
      },
      Fv = Array.from({
        length: 18
      }, ((xx, Ex) => ({
        "--ember-left": `${(4+92*(.618034*Ex%1)).toFixed(1)}%`,
        "--ember-size": 3 + Ex % 3 * 2 + "px",
        "--ember-drift": 14 * (Ex % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*Ex%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*Ex%8).toFixed(2)}s`
      })));

    function Xv(xx) {
      if (xx.style.removeProperty("--part-size"), null === xx.parentElement || "wrap" === getComputedStyle(xx.parentElement).flexWrap) return;
      const Ex = [...xx.children],
        Hx = getComputedStyle(xx),
        Kx = parseFloat(Hx.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        rx = (xx.clientHeight - parseFloat(Hx.rowGap) * (Ex.length - 1)) / Ex.length,
        vx = Ex.map((xx => {
          const Ex = getComputedStyle(xx),
            Hx = xx.querySelector("h3"),
            vx = xx.querySelector(".SkyblockForgeParts");
          if (null === Hx || null === vx) return Kx;
          const Bx = rx - parseFloat(Ex.paddingTop) - parseFloat(Ex.paddingBottom) - Hx.offsetHeight - parseFloat(getComputedStyle(Hx).marginBottom),
            ox = parseFloat(getComputedStyle(vx).columnGap),
            fx = vx.children.length;
          let cx = 0;
          for (let Kx = 1; Kx <= fx; Kx++) {
            const xx = Math.ceil(fx / Kx);
            cx = Math.max(cx, Math.min((vx.clientWidth - ox * (Kx - 1)) / Kx, (Bx - ox * (xx - 1)) / xx))
          }
          return cx
        }));
      xx.style.setProperty("--part-size", `${Math.floor(Math.max(Kx,Math.min(...vx)))}px`)
    }

    function qv(xx) {
      var Ex, Hx, Kx, rx, vx;
      let {
        controller: Bx
      } = xx;
      const ox = (0, pr.j)(CH, Bx.getSnapshot()),
        {
          t: fx
        } = (0, Tr.J)(),
        cx = tr(),
        Tx = function() {
          const xx = (0, Ax.useRef)(null),
            Ex = (0, Ax.useRef)(null);
          return (0, Ax.useLayoutEffect)((() => {
            null !== xx.current && Xv(xx.current)
          })), (0, Ax.useCallback)((Hx => {
            var Kx;
            null === (Kx = Ex.current) || void 0 === Kx || Kx.disconnect(), Ex.current = null, xx.current = Hx, null !== Hx && (Ex.current = new ResizeObserver((() => {
              Xv(Hx)
            })), Ex.current.observe(Hx))
          }), [])
        }(),
        px = function(xx) {
          const Ex = (0, Ax.useRef)(null);
          return (0, Ax.useLayoutEffect)((() => {
            const xx = Ex.current;
            if (null !== xx) {
              xx.style.removeProperty("font-size");
              for (let Ex = 1.7; Ex > 1.1 && xx.scrollWidth > xx.clientWidth; Ex -= .1) xx.style.fontSize = Ex - .1 + "rem"
            }
          }), [xx]), (0, Ax.useCallback)((xx => {
            Ex.current = xx
          }), [])
        }(null === (Ex = ox.preview) || void 0 === Ex ? void 0 : Ex.name),
        Px = (0, Ax.useRef)(null),
        Zx = (0, Ax.useRef)({}),
        jx = ox.forging,
        Yx = null !== (Hx = null === jx || void 0 === jx ? void 0 : jx.preview.tier) && void 0 !== Hx ? Hx : 0,
        Sx = null !== (Kx = null === jx || void 0 === jx ? void 0 : jx.preview.named) && void 0 !== Kx && Kx,
        dx = (0, Ax.useMemo)((() => {
          return null === jx ? null : {
            flames: (xx = Yx, Ex = Sx, Array.from({
              length: 26 + 6 * xx + (Ex ? 20 : 0)
            }, ((xx, Ex) => {
              const Hx = Ex < 6,
                Kx = Math.random() * Math.PI * 2,
                rx = Hx ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                vx = Math.cos(Kx) * rx,
                Bx = Math.sin(Kx) * rx - 2 - 3 * Math.random(),
                ox = Math.random(),
                [fx, cx, Tx] = Hx ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : ox < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : ox < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [ox < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": fx,
                "--x0": `${(.15*vx).toFixed(2)}rem`,
                "--y0": `${(.15*Bx).toFixed(2)}rem`,
                "--x": `${vx.toFixed(2)}rem`,
                "--y": `${Bx.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${cx.toFixed(2)}rem`,
                "--duration": `${Math.round(Tx)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: WH(Yx, Sx)
          };
          var xx, Ex
        }), [null === jx || void 0 === jx ? void 0 : jx.id]);
      if (!ox.enabled) return null;
      const Gx = ox.preview,
        ux = ox.arriving,
        ax = null !== ux && !ux.sameSword,
        Rx = null !== Gx && (0, hr.jsx)(or.e, {
          itemName: Gx.baseSword,
          amount: 0,
          enchantmentTier: Gx.enchantmentTier
        });
      return (0, hr.jsx)(ur.b, {
        show: ox.open,
        close: Bx.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, hr.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: cx,
          onKeyDown: Rr,
          children: [(0, hr.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: Fv.map(((xx, Ex) => (0, hr.jsx)("span", {
              style: xx
            }, Ex)))
          }), (0, hr.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, hr.jsxs)("div", {
              children: [(0, hr.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: fx("skyblockGame:forgeTitle")
              }), (0, hr.jsx)("p", {
                children: fx("skyblockGame:forgeIntro")
              })]
            }), (0, hr.jsx)(ar.k, {
              onClick: Bx.dismiss
            })]
          }), (0, hr.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, hr.jsx)("div", {
              ref: Tx,
              className: Kr()("SkyblockForgeSlots", {
                Locked: null !== jx
              }),
              children: ox.slots.map((xx => (0, hr.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, hr.jsx)("h3", {
                  children: xx.label
                }), (0, hr.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: xx.parts.map((Ex => (0, hr.jsx)("button", {
                    type: "button",
                    className: Kr()("SkyblockForgePart", {
                      Selected: Ex.selected,
                      Missing: Ex.placeholder
                    }),
                    disabled: Ex.placeholder,
                    title: Ex.placeholder ? fx("skyblockGame:forgePickParts") : Ex.itemName,
                    "aria-pressed": Ex.selected,
                    onClick: () => {
                      Bx.select(xx.kind, Ex.material)
                    },
                    children: (0, hr.jsx)(or.e, {
                      itemName: Ex.itemName,
                      amount: Ex.owned
                    })
                  }, Ex.material)))
                })]
              }, xx.kind)))
            }), (0, hr.jsxs)("div", {
              className: Kr()("SkyblockForgeAnvil", {
                Named: null === Gx || void 0 === Gx ? void 0 : Gx.named
              }),
              style: {
                "--tier": null === Gx ? "transparent" : hx.mb[Gx.enchantmentTier]
              },
              children: [(0, hr.jsxs)("div", {
                className: Kr()("SkyblockForgeAltar", {
                  Forging: null !== jx
                }),
                style: null === jx ? void 0 : Dv,
                children: [(0, hr.jsxs)("div", {
                  className: Kr()("SkyblockForgeMount", {
                    Arrive: null !== ux
                  }),
                  children: [null === Gx && (0, hr.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, hr.jsx)(or.e, {
                      itemName: ox.unformedSword,
                      amount: 0
                    })
                  }), null !== Gx && (0, hr.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== Gx && null === jx && (0, hr.jsx)("div", {
                    ref: Px,
                    className: "SkyblockForgeFloat",
                    children: (0, hr.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: Rx
                    })
                  }), null !== Gx && (0, hr.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: OH.map(((xx, Ex) => (0, hr.jsx)("span", {
                      className: Kr()({
                        Rune: "" !== xx.rune
                      }),
                      style: xx.style,
                      children: xx.rune
                    }, Ex)))
                  }), null !== jx && null !== dx && (0, hr.jsxs)(hr.Fragment, {
                    children: [(0, hr.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, hr.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: dx.flames.map(((xx, Ex) => (0, hr.jsx)("span", {
                        style: xx
                      }, Ex)))
                    }), (0, hr.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: Zx.current,
                      children: (0, hr.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: Rx
                      })
                    }), (0, hr.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, hr.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (Yx >= 4 || Sx) && (0, hr.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, hr.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: dx.sparks.map(((xx, Ex) => (0, hr.jsx)("span", {
                        style: xx
                      }, Ex)))
                    }), (0, hr.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, hr.jsx)("p", {
                  className: Kr()("SkyblockForgeStatus", null === (rx = ox.status) || void 0 === rx ? void 0 : rx.tone),
                  children: null === (vx = ox.status) || void 0 === vx ? void 0 : vx.text
                })]
              }), null === Gx && (0, hr.jsx)("p", {
                className: Kr()("SkyblockForgeName Waiting", {
                  ArriveText: ax
                }),
                children: fx(ox.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== Gx && (0, hr.jsx)("h3", {
                ref: px,
                className: Kr()("SkyblockForgeName", {
                  ArriveText: ax
                }),
                title: Gx.name,
                children: Gx.name
              }), (null === Gx || void 0 === Gx ? void 0 : Gx.named) && (0, hr.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: fx("skyblockGame:forgeSecret")
              }), (0, hr.jsxs)(ar.u, {
                className: "SkyblockForgeButton",
                disabled: !ox.canForge,
                title: null === Gx ? void 0 : fx("skyblockGame:forgeCoalOwned", {
                  owned: String(ox.coalOwned)
                }),
                onClick: () => {
                  Zx.current = function(xx) {
                    const Ex = null === xx ? "none" : getComputedStyle(xx).transform,
                      Hx = new DOMMatrixReadOnly("none" === Ex ? void 0 : Ex);
                    return {
                      "--settle-y": `${Hx.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(Hx.b,Hx.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(Px.current), NH(), Bx.forge(!(0, qE.b)())
                },
                children: [fx("skyblockGame:forgeButton"), null !== Gx && (0, hr.jsxs)("span", {
                  className: Kr()("SkyblockForgeCost", {
                    Short: Gx.coalShort
                  }),
                  children: [(0, hr.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, hr.jsx)(or.e, {
                      itemName: IH.c,
                      amount: 0
                    })
                  }), Gx.coalCost]
                })]
              })]
            }), (0, hr.jsxs)("div", {
              className: Kr()("SkyblockForgeDetails", {
                Named: null === Gx || void 0 === Gx ? void 0 : Gx.named
              }),
              children: [(0, hr.jsx)("p", {
                className: Kr()("SkyblockForgeLore", {
                  ArriveText: ax
                }),
                title: null === Gx || void 0 === Gx ? void 0 : Gx.lore,
                children: null === Gx || void 0 === Gx ? void 0 : Gx.lore
              }), (0, hr.jsxs)("dl", {
                className: Kr()("SkyblockForgeStats", {
                  ArriveText: ax
                }),
                children: [null === Gx && wv.map((xx => (0, hr.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, hr.jsx)("dt", {
                    children: fx(xx)
                  }), (0, hr.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, xx))), null === Gx || void 0 === Gx ? void 0 : Gx.stats.map((xx => (0, hr.jsxs)("div", {
                  className: Kr()("SkyblockForgeStat", {
                    Better: xx.better
                  }),
                  children: [(0, hr.jsx)("dt", {
                    children: xx.label
                  }), (0, hr.jsx)("dd", {
                    children: xx.value
                  })]
                }, xx.label)))]
              }), (0, hr.jsx)("ul", {
                className: Kr()("SkyblockForgeEffects", {
                  ArriveText: ax
                }),
                children: null === Gx || void 0 === Gx ? void 0 : Gx.effects.map((xx => (0, hr.jsx)("li", {
                  children: xx
                }, xx)))
              })]
            })]
          })]
        })
      })
    }
    var gv = Hx(64597);

    function Vv(xx) {
      let {
        itemName: Ex,
        amount: Hx,
        owned: Kx
      } = xx;
      return (0, hr.jsxs)("span", {
        className: Kr()("SmugglerPackPrice", {
          Short: Hx > Kx
        }),
        children: [(0, hr.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, hr.jsx)(or.e, {
            itemName: Ex,
            amount: 0
          })
        }), (0, hr.jsx)("span", {
          children: (0, cr.d)(Hx)
        })]
      })
    }

    function Iv(xx, Ex) {
      return Ex.justBought ? xx.justBought : Ex.soldOut ? xx.soldOut : xx.buy
    }

    function lv(xx) {
      let {
        keys: Ex,
        deal: Hx,
        pending: Kx,
        boughtCount: rx,
        onBuy: vx
      } = xx;
      const {
        t: Bx
      } = (0, Tr.J)(), ox = function(xx) {
        return xx.prices.every((xx => {
          let {
            amount: Ex,
            owned: Hx
          } = xx;
          return Ex <= Hx
        }))
      }(Hx);
      return (0, hr.jsxs)("div", {
        className: Kr()("SmugglerPackPocket", {
          Bought: Hx.justBought,
          Unaffordable: !ox,
          SoldOut: Hx.soldOut && !Hx.justBought
        }),
        children: [(0, hr.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, hr.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, hr.jsx)(or.e, {
            itemName: Hx.itemName,
            amount: 0,
            enchantmentTier: Hx.enchantmentTier
          }), Hx.amount > 1 && (0, hr.jsx)("span", {
            className: "SmugglerPackAmount",
            children: Bx(Ex.amount, {
              amount: Hx.amount
            })
          })]
        }), (0, hr.jsx)("h3", {
          children: Hx.displayName
        }), (0, hr.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, hr.jsx)("div", {
            className: "SmugglerPackPrices",
            children: Hx.prices.map((xx => (0, hr.jsx)(Vv, {
              ...xx
            }, xx.itemName)))
          }), (0, hr.jsx)(ar.f, {
            className: "SmugglerPackBuy",
            disabled: Hx.soldOut || !ox || Kx,
            onClick: () => {
              vx(Hx.slot)
            },
            children: Bx(Iv(Ex, Hx))
          })]
        })]
      }, Hx.justBought ? rx : 0)
    }

    function yv(xx) {
      let {
        keys: Ex,
        open: Hx,
        onDismiss: Kx,
        wallet: rx,
        deals: vx,
        rotatesAtMs: Bx,
        status: ox,
        pending: fx,
        boughtCount: cx,
        onBuy: Tx,
        panelRef: px,
        onKeyDown: hx
      } = xx;
      const {
        t: Px
      } = (0, Tr.J)(), Zx = (0, gv.c)(Ex, Bx, Hx);
      return (0, hr.jsx)(ur.b, {
        show: Hx,
        close: Kx,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, hr.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: px,
          onKeyDown: hx,
          children: [(0, hr.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, hr.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, hr.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, hr.jsxs)("div", {
              children: [(0, hr.jsx)("h2", {
                id: "smugglerPackTitle",
                children: Px(Ex.title)
              }), (0, hr.jsx)("p", {
                children: Px(Ex.intro)
              })]
            }), (0, hr.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, hr.jsx)("div", {
                className: "SmugglerPackWallet",
                children: rx.map((xx => {
                  let {
                    itemName: Ex,
                    amount: Hx
                  } = xx;
                  return (0, hr.jsx)(Vv, {
                    itemName: Ex,
                    amount: Hx,
                    owned: Hx
                  }, Ex)
                }))
              }), (0, hr.jsx)(ar.k, {
                onClick: Kx
              })]
            })]
          }), (0, hr.jsx)("div", {
            className: "SmugglerPackPockets",
            children: vx.map((xx => (0, hr.jsx)(lv, {
              keys: Ex,
              deal: xx,
              pending: fx,
              boughtCount: cx,
              onBuy: Tx
            }, xx.slot)))
          }), (0, hr.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, hr.jsx)("span", {
              className: "SmugglerPackRotates",
              children: Zx
            }), null !== ox && (0, hr.jsx)("span", {
              className: Kr()("SmugglerPackStatus", ox.tone),
              children: ox.text
            })]
          })]
        })
      })
    }
    const Uv = "Doom Rivet",
      kv = "Doom Crest",
      Mv = {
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

    function Jv(xx) {
      let {
        controller: Ex
      } = xx;
      const Hx = (0, pr.j)(EK, Ex.getSnapshot()),
        Kx = tr();
      return Hx.enabled ? (0, hr.jsx)(yv, {
        keys: Mv,
        open: Hx.open,
        onDismiss: Ex.dismiss,
        wallet: [{
          itemName: Uv,
          amount: Hx.rivetsOwned
        }, {
          itemName: kv,
          amount: Hx.crestsOwned
        }],
        deals: Hx.deals.map((xx => ({
          ...xx,
          prices: [{
            itemName: Uv,
            amount: xx.rivets,
            owned: Hx.rivetsOwned
          }, {
            itemName: kv,
            amount: xx.crests,
            owned: Hx.crestsOwned
          }].filter((xx => {
            let {
              amount: Ex
            } = xx;
            return Ex > 0
          }))
        }))),
        rotatesAtMs: Hx.rotatesAtMs,
        status: Hx.status,
        pending: Hx.pending,
        boughtCount: Hx.boughtCount,
        onBuy: Ex.buy,
        panelRef: Kx,
        onKeyDown: Rr
      }) : null
    }

    function ev(xx) {
      let {
        phase: Ex,
        className: Hx
      } = xx;
      return (0, hr.jsx)("span", {
        className: Kr()("SkyblockMoon", `Moon-${Ex}`, Hx),
        "aria-hidden": "true"
      })
    }

    function mv(xx) {
      let {
        controller: Ex
      } = xx;
      const Hx = (0, pr.j)(rK, Ex.getSnapshot()),
        {
          t: Kx
        } = (0, Tr.J)();
      return Hx.enabled ? (0, hr.jsx)(vr.g, {
        placement: "statBars",
        children: (0, hr.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: Kr()("SkyblockPassageChip", Hx.open && "Open"),
          "aria-label": Kx("skyblockGame:passageChipLabel", {
            phase: Hx.phaseName
          }),
          title: Kx("skyblockGame:passageChipLabel", {
            phase: Hx.phaseName
          }),
          onMouseDown: xx => {
            xx.preventDefault()
          },
          onClick: Ex.toggle,
          children: (0, hr.jsx)(ev, {
            phase: Hx.phase
          }, Hx.phase)
        })
      }) : null
    }

    function Lv(xx) {
      let {
        fish: Ex
      } = xx;
      return (0, hr.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, hr.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, hr.jsx)(or.e, {
            itemName: Ex.itemName,
            amount: 0
          })
        }), (0, hr.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, hr.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: Ex.displayName
          }), (0, hr.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: Ex.where
          })]
        })]
      })
    }

    function Ov(xx) {
      let {
        controller: Ex
      } = xx;
      const Hx = (0, pr.j)(rK, Ex.getSnapshot()),
        {
          t: Kx
        } = (0, Tr.J)(),
        rx = tr();
      return Hx.enabled ? (0, hr.jsx)(ur.b, {
        show: Hx.open,
        close: Ex.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, hr.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: rx,
          onKeyDown: Rr,
          children: [(0, hr.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, hr.jsx)(ev, {
              phase: Hx.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, hr.jsxs)("div", {
              children: [(0, hr.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: Kx("skyblockGame:passageTitle")
              }), (0, hr.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: Hx.phaseName
              })]
            }), (0, hr.jsx)(ar.k, {
              padIgnore: !0,
              onClick: Ex.dismiss
            })]
          }), (0, hr.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: Kx("skyblockGame:passageIntro")
          }), (0, hr.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, hr.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, hr.jsx)("h3", {
                children: Kx("skyblockGame:passageVisiting")
              }), (0, hr.jsx)("ul", {
                className: "SkyblockPassageList",
                children: Hx.visitors.map((xx => (0, hr.jsx)(Lv, {
                  fish: xx
                }, xx.itemName)))
              })]
            }), (0, hr.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== Hx.resting && (0, hr.jsxs)(hr.Fragment, {
                children: [(0, hr.jsx)("h3", {
                  children: Kx("skyblockGame:passageResting")
                }), (0, hr.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, hr.jsx)(Lv, {
                    fish: Hx.resting
                  })
                })]
              }), (0, hr.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, hr.jsx)(ev, {
                  phase: Hx.nextPhase
                }), (0, hr.jsx)("span", {
                  children: Hx.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function Wv() {
      return (0, hr.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((xx => (0, hr.jsx)("i", {
          style: {
            "--sparkle-index": xx
          }
        }, xx)))
      })
    }

    function iv(xx) {
      var Ex;
      let {
        charm: Hx,
        view: Kx,
        controller: rx
      } = xx;
      const {
        t: vx
      } = (0, Tr.J)(), Bx = Kx.shop, ox = (null === (Ex = Kx.sparkle) || void 0 === Ex ? void 0 : Ex.id) === Hx.id;
      return (0, hr.jsxs)("li", {
        className: Kr()("SkyblockLampLightCharm", Hx.owned && "Owned", Hx.socketed && "Socketed"),
        children: [ox && (0, hr.jsx)(Wv, {}, Kx.sparkle.count), (0, hr.jsx)("h4", {
          children: Hx.name
        }), (0, hr.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: Hx.effect
        }), (0, hr.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: Hx.lines.map((xx => (0, hr.jsxs)("li", {
            className: Kr()("SkyblockLampLightOddsLine", "better" === xx.tone ? "Better" : "worse" === xx.tone ? "Worse" : "Same"),
            children: [(0, hr.jsx)("span", {
              className: "Before",
              children: xx.before
            }), (0, hr.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, hr.jsx)("span", {
              className: "After",
              children: xx.after
            })]
          }, xx.label)))
        }), (0, hr.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: Hx.owned ? Hx.socketed ? (0, hr.jsxs)(hr.Fragment, {
            children: [(0, hr.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: vx("skyblockGame:lampLightSocketed")
            }), (0, hr.jsx)(ar.ab, {
              disabled: !Kx.canCommand,
              ariaLabel: vx("skyblockGame:lampLightRemoveLabel", {
                charm: Hx.name
              }),
              onClick: () => {
                rx.socket(null)
              },
              children: vx("skyblockGame:lampLightRemove")
            })]
          }) : (0, hr.jsx)(ar.f, {
            disabled: !Kx.canCommand || !Bx.heldRod,
            ariaLabel: vx("skyblockGame:lampLightSocketLabel", {
              charm: Hx.name
            }),
            onClick: () => {
              rx.socket(Hx.id)
            },
            children: vx("skyblockGame:lampLightSocket")
          }) : (0, hr.jsx)(ar.f, {
            disabled: !Kx.canCommand || !Hx.affordable,
            ariaLabel: vx("skyblockGame:lampLightBuyLabel", {
              item: Hx.name,
              cost: Hx.cost
            }),
            onClick: () => {
              rx.buy(Hx.id)
            },
            children: Hx.cost
          })
        })]
      })
    }

    function zv(xx) {
      var Ex;
      let {
        tint: Hx,
        view: Kx,
        controller: rx
      } = xx;
      const {
        t: vx
      } = (0, Tr.J)();
      return (0, hr.jsxs)("li", {
        className: Kr()("SkyblockLampLightTint", Hx.wearing && "Wearing"),
        style: {
          "--tint-colour": Hx.colour
        },
        children: [(null === (Ex = Kx.sparkle) || void 0 === Ex ? void 0 : Ex.id) === Hx.id && (0, hr.jsx)(Wv, {}, Kx.sparkle.count), (0, hr.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, hr.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: Hx.name
        }), Hx.wearing ? (0, hr.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: vx("skyblockGame:lampLightWearing")
        }) : (0, hr.jsx)(ar.f, {
          disabled: !Kx.canCommand || !Hx.owned && !Hx.affordable,
          ariaLabel: Hx.owned ? vx("skyblockGame:lampLightWearLabel", {
            tint: Hx.name
          }) : vx("skyblockGame:lampLightBuyLabel", {
            item: Hx.name,
            cost: Hx.cost
          }),
          onClick: () => {
            Hx.owned ? rx.wearTint(Hx.id) : rx.buy(Hx.id)
          },
          children: Hx.owned ? vx("skyblockGame:lampLightWear") : Hx.cost
        })]
      })
    }

    function Nv(xx) {
      let {
        controller: Ex
      } = xx;
      const Hx = (0, pr.j)(SK, Ex.getSnapshot()),
        {
          t: Kx
        } = (0, Tr.J)(),
        rx = Hx.shop;
      return (0, hr.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, hr.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, hr.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: Hx.balance
          }), (0, hr.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": Hx.releasing,
            className: Kr()("SkyblockLampLightSwitch", Hx.releasing && "On"),
            disabled: Hx.releasing ? "ready" !== Hx.status : !Hx.canCommand,
            onClick: () => {
              Ex.setRelease(!Hx.releasing)
            },
            children: [(0, hr.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, hr.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), Kx("skyblockGame:lampLightRelease")]
          }), (0, hr.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: Kx("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== Hx.notice && (0, hr.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: Hx.notice
        }), null !== rx && (0, hr.jsxs)(hr.Fragment, {
          children: [(0, hr.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, hr.jsx)("h3", {
              children: Kx("skyblockGame:lampLightCharms")
            }), (0, hr.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: rx.oddsFor
            }), (0, hr.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((xx => (0, hr.jsx)("button", {
                type: "button",
                "aria-pressed": Hx.situation === xx,
                className: Kr()("SkyblockLampLightSituation", Hx.situation === xx && "Selected"),
                onClick: () => {
                  Ex.setSituation(xx)
                },
                children: Kx("open" === xx ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, xx)))
            })]
          }), !rx.heldRod && (0, hr.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: Kx("skyblockGame:lampLightHoldRod")
          }), (0, hr.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: rx.charms.map((xx => (0, hr.jsx)(iv, {
              charm: xx,
              view: Hx,
              controller: Ex
            }, xx.id)))
          }), (0, hr.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, hr.jsx)("h3", {
              children: Kx("skyblockGame:lampLightTints")
            })
          }), (0, hr.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, hr.jsxs)("li", {
              className: Kr()("SkyblockLampLightTint", "Islands", rx.wearingIslandColours && "Wearing"),
              children: [(0, hr.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, hr.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: Kx("skyblockGame:lampLightIslandColours")
              }), rx.wearingIslandColours ? (0, hr.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: Kx("skyblockGame:lampLightWearing")
              }) : (0, hr.jsx)(ar.f, {
                disabled: !Hx.canCommand,
                ariaLabel: Kx("skyblockGame:lampLightWearLabel", {
                  tint: Kx("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  Ex.wearTint(null)
                },
                children: Kx("skyblockGame:lampLightWear")
              })]
            }), rx.tints.map((xx => (0, hr.jsx)(zv, {
              tint: xx,
              view: Hx,
              controller: Ex
            }, xx.id)))]
          })]
        })]
      })
    }

    function Cv(xx) {
      let {
        controller: Ex
      } = xx;
      const Hx = (0, pr.j)(SK, Ex.getSnapshot()),
        {
          t: Kx
        } = (0, Tr.J)();
      return Hx.releasing ? (0, hr.jsx)(vr.g, {
        children: (0, hr.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            Ex.setRelease(!1)
          },
          children: [(0, hr.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, hr.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [Kx("skyblockGame:lampLightReleasing"), " \xb7 ", Hx.balance]
          }), (0, hr.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: Kx("skyblockGame:lampLightKeepCatches")
          }), null !== Hx.gained && (0, hr.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: Hx.gained.text
          }, Hx.gained.count)]
        })
      }) : null
    }

    function sv(xx) {
      let {
        island: Ex,
        view: Hx,
        aim: Kx
      } = xx;
      const {
        t: rx
      } = (0, Tr.J)(), vx = Ex.featuredFish;
      return (0, hr.jsxs)("li", {
        className: Kr()("SkyblockKeepersChairIsland", `Island-${Ex.id}`, Ex.favoured && "Aimed", !Ex.relit && "Dark"),
        children: [(0, hr.jsx)("h3", {
          children: Ex.name
        }), Ex.relit && null !== vx ? (0, hr.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, hr.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: rx("skyblockGame:keepersChairTideNotice")
          }), (0, hr.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, hr.jsx)(or.e, {
              itemName: vx.itemName,
              amount: 0
            })
          }), (0, hr.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: vx.displayName
          })]
        }) : (0, hr.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, hr.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: rx("skyblockGame:keepersChairDark")
          })
        }), Ex.relit && (Ex.favoured ? (0, hr.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: rx("skyblockGame:keepersChairAimed")
        }) : (0, hr.jsx)(ar.f, {
          className: "SkyblockKeepersChairAim",
          disabled: !Hx.canAim,
          ariaLabel: rx("skyblockGame:keepersChairAimLabel", {
            island: Ex.name
          }),
          onClick: () => {
            Kx(Ex.id)
          },
          children: rx("skyblockGame:keepersChairAim")
        }))]
      }, Ex.favoured ? Hx.aimedCount : 0)
    }

    function xB(xx) {
      let {
        controller: Ex,
        lampLight: Hx
      } = xx;
      const Kx = (0, pr.j)(cK, Ex.getSnapshot()),
        rx = (0, pr.j)(SK, Hx.getSnapshot()),
        [vx, Bx] = (0, Ax.useState)("lamp"),
        {
          t: ox
        } = (0, Tr.J)(),
        fx = tr();
      if (!Kx.enabled) return null;
      const cx = "light" === vx && rx.enabled;
      return (0, hr.jsx)(ur.b, {
        show: Kx.open,
        close: Ex.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, hr.jsxs)("section", {
          className: Kr()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", cx && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: fx,
          onKeyDown: Rr,
          children: [(0, hr.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, hr.jsxs)("div", {
              children: [(0, hr.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: ox("skyblockGame:keepersChairTitle")
              }), (0, hr.jsx)("p", {
                children: ox(cx ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, hr.jsx)(ar.k, {
              padIgnore: !0,
              ariaLabel: ox("skyblockGame:keepersChairClose"),
              onClick: Ex.dismiss
            })]
          }), rx.enabled && (0, hr.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((xx => (0, hr.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === xx === cx,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === xx === cx ? "true" : void 0,
              className: Kr()("SkyblockKeepersChairTab", "light" === xx === cx && "Selected"),
              onClick: () => {
                Bx(xx)
              },
              children: [ox("lamp" === xx ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === xx && (0, hr.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: rx.balance
              })]
            }, xx)))
          }), cx ? (0, hr.jsx)(Nv, {
            controller: Hx
          }) : (0, hr.jsx)(EB, {
            view: Kx,
            controller: Ex
          })]
        })
      })
    }

    function EB(xx) {
      let {
        view: Ex,
        controller: Hx
      } = xx;
      const {
        t: Kx
      } = (0, Tr.J)();
      return (0, hr.jsxs)(hr.Fragment, {
        children: [(0, hr.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: Ex.islands.map((xx => (0, hr.jsx)(sv, {
            island: xx,
            view: Ex,
            aim: Hx.aim
          }, xx.id)))
        }), null !== Ex.almanac && (0, hr.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, hr.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: Kx("skyblockGame:passageTitle")
          }), (0, hr.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, hr.jsx)(ev, {
              phase: Ex.almanac.phase
            }), Ex.almanac.phaseName]
          }), (0, hr.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, hr.jsx)(ev, {
              phase: Ex.almanac.nextPhase
            }), Ex.almanac.next]
          })]
        }), (0, hr.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, hr.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: Kx("skyblockGame:keepersChairFavour")
          }), Ex.aimed && (0, hr.jsx)(ar.ab, {
            className: "SkyblockKeepersChairRest",
            disabled: !Ex.canAim,
            onClick: () => {
              Hx.aim(null)
            },
            children: Kx("skyblockGame:keepersChairRest")
          })]
        }), null !== Ex.status && (0, hr.jsx)("p", {
          className: Kr()("SkyblockKeepersChairStatus", "refused" === Ex.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: Ex.status.text
        })]
      })
    }

    function HB(xx) {
      let {
        controller: Ex
      } = xx;
      const {
        t: Hx
      } = (0, Tr.J)(), Kx = (0, pr.j)(pK, Ex.getSnapshot());
      if (!Kx.enabled) return null;
      const rx = Kx.freshCount > 0 ? Hx("skyblockGame:reachLogOpenNews", {
        count: Kx.freshCount
      }) : Hx("skyblockGame:reachLogOpen");
      return (0, hr.jsx)(vr.g, {
        placement: "statBars",
        children: (0, hr.jsxs)("button", {
          type: "button",
          className: Kr()("SkyblockReachLogButton", Kx.freshCount > 0 && "HasNews", Kx.pending && "Pending"),
          "aria-label": rx,
          title: rx,
          onClick: Ex.ask,
          children: [Kx.news && (0, hr.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${Kx.newsToken}`), (0, hr.jsx)("span", {
            className: Kr()("SkyblockReachLogIcon", Kx.news && "Jump"),
            "aria-hidden": "true",
            children: (0, hr.jsx)(or.e, {
              itemName: PK,
              amount: 0
            })
          }, `icon:${Kx.newsToken}`), Kx.freshCount > 0 && (0, hr.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: Kx.freshCount
          })]
        })
      })
    }

    function KB(xx) {
      let {
        gift: Ex
      } = xx;
      return (0, hr.jsx)("li", {
        className: Kr()("SkyblockRegularsGift", Ex.given && "Given"),
        children: Ex.text
      })
    }

    function rB(xx) {
      let {
        regular: Ex
      } = xx;
      const {
        t: Hx
      } = (0, Tr.J)();
      return (0, hr.jsxs)("li", {
        className: Kr()("SkyblockRegularsCard", Ex.tagged ? "Tagged" : "Untagged", Ex.resting && "Resting"),
        children: [(0, hr.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, hr.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: Ex.fishName,
            children: (0, hr.jsx)(or.e, {
              itemName: Ex.itemName,
              amount: 0
            })
          }), (0, hr.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, hr.jsx)("h3", {
              children: Ex.name
            }), (0, hr.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: Ex.fishName
            })]
          })]
        }), (0, hr.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: Ex.line
        }), (0, hr.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, hr.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: Ex.size
          }), Ex.tagged && (0, hr.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: Ex.resting ? Hx("skyblockGame:regularsResting") : Ex.meetings
          })]
        }), (0, hr.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: Ex.chance
        }), (0, hr.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: Ex.gifts.map((xx => (0, hr.jsx)(KB, {
            gift: xx
          }, xx.text)))
        }), Ex.history.length > 0 && (0, hr.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: Ex.history.map(((xx, Ex) => (0, hr.jsx)("li", {
            children: xx
          }, Ex)))
        })]
      })
    }

    function vB(xx) {
      let {
        controller: Ex,
        island: Hx
      } = xx;
      const {
        t: Kx
      } = (0, Tr.J)(), rx = (0, pr.j)(IK, Ex.getSnapshot()), vx = rx.islands.find((xx => xx.id === Hx));
      if (!rx.enabled || void 0 === vx) return null;
      const Bx = Kx("skyblockGame:regularsOpen");
      return (0, hr.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": Bx,
        title: Bx,
        onClick: () => {
          Ex.openIsland(Hx)
        },
        children: [(0, hr.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: Kx("skyblockGame:regularsTitle")
        }), vx.regulars.map((xx => (0, hr.jsx)("span", {
          className: Kr()("SkyblockRegularsStripIcon", xx.tagged && "Tagged"),
          title: xx.name,
          children: (0, hr.jsx)(or.e, {
            itemName: xx.itemName,
            amount: 0
          })
        }, xx.id)))]
      })
    }

    function BB(xx) {
      var Ex;
      let {
        controller: Hx
      } = xx;
      const Kx = (0, pr.j)(IK, Hx.getSnapshot()),
        {
          t: rx
        } = (0, Tr.J)(),
        vx = tr();
      if (!Kx.enabled) return null;
      const Bx = null !== (Ex = Kx.islands.find((xx => xx.id === Kx.selected))) && void 0 !== Ex ? Ex : null;
      return (0, hr.jsx)(ur.b, {
        show: Kx.open,
        close: Hx.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, hr.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: vx,
          onKeyDown: Rr,
          children: [(0, hr.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, hr.jsxs)("div", {
              children: [(0, hr.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: rx("skyblockGame:regularsTitle")
              }), (0, hr.jsx)("p", {
                children: rx("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, hr.jsx)(ar.k, {
              padIgnore: !0,
              onClick: Hx.dismiss
            })]
          }), (0, hr.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: Kx.islands.map((xx => {
              const Ex = xx.id === Kx.selected;
              return (0, hr.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": Ex,
                "data-pad-tab": !0,
                "data-pad-selected": Ex ? "true" : void 0,
                className: Kr()("SkyblockReachLogTab", `Island-${xx.id}`, Ex && "Selected", xx.charm.given && "GoldPage"),
                onClick: () => {
                  Hx.selectIsland(xx.id)
                },
                children: (0, hr.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: xx.name
                })
              }, xx.id)
            }))
          }), (0, hr.jsxs)("div", {
            className: Kr()("SkyblockRegularsPage", null !== Bx && `Island-${Bx.id}`),
            role: "tabpanel",
            children: [(0, hr.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: rx("skyblockGame:regularsHow")
            }), null !== Bx && (0, hr.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: Bx.regulars.map((xx => (0, hr.jsx)(rB, {
                regular: xx
              }, xx.id)))
            })]
          }), null !== Bx && (0, hr.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, hr.jsx)("span", {
              className: Kr()("SkyblockRegularsCharm", Bx.charm.given && "Given"),
              children: Bx.charm.text
            })
          })]
        })
      })
    }
    const oB = [{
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
      fB = Array.from({
        length: 6
      }, ((xx, Ex) => ({
        "--x": `${(88*(.618034*Ex%1)).toFixed(1)}%`,
        "--y": `${(10+37*Ex%70).toFixed(1)}%`,
        "--size": 7 + Ex % 3 * 3 + "rem",
        "--drift-x": 3 * (Ex % 3 - 1) + "rem",
        "--drift-y": 2 * (Ex % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + Ex % 4 * 3 + "s",
        "--delay": 2.5 * -Ex + "s"
      }))),
      cB = Array.from({
        length: 14
      }, ((xx, Ex) => ({
        "--left": `${(3+94*((.618034*Ex+.3)%1)).toFixed(1)}%`,
        "--size": 4 + Ex % 4 * 2 + "px",
        "--sway": Ex % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*Ex%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*Ex%12).toFixed(2)}s`
      }))),
      TB = (0, Ax.memo)((function(xx) {
        let {
          island: Ex
        } = xx;
        return (0, hr.jsxs)("div", {
          className: Kr()("SkyblockReachLogDepths", null !== Ex && `Island-${Ex}`),
          "aria-hidden": "true",
          children: [oB.map(((xx, Ex) => (0, hr.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: xx
          }, `shaft${Ex}`))), fB.map(((xx, Ex) => (0, hr.jsx)("span", {
            className: Kr()("SkyblockReachLogMote", Ex % 2 === 1 && "Violet"),
            style: xx
          }, `mote${Ex}`))), cB.map(((xx, Ex) => (0, hr.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: xx
          }, `bubble${Ex}`)))]
        })
      })),
      pB = 100;

    function hB(xx) {
      let {
        view: Ex
      } = xx;
      const {
        t: Hx
      } = (0, Tr.J)();
      if (null === Ex || 0 === Ex.total) return null;
      const Kx = pB * Ex.aspect,
        rx = Hx("skyblockGame:hiddenWatersCount", {
          found: Ex.found,
          total: Ex.total
        });
      return (0, hr.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${Hx("skyblockGame:hiddenWatersTitle")}: ${rx}`,
        children: [(0, hr.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${Kx}`,
          "aria-hidden": "true",
          children: [Ex.islands.map(((xx, Ex) => (0, hr.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (xx.left + xx.width / 2) * pB,
            cy: (xx.top + xx.height / 2) * Kx,
            rx: xx.width / 2 * pB,
            ry: xx.height / 2 * Kx
          }, Ex))), Ex.pins.map(((xx, Ex) => (0, hr.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: xx.left * pB,
            cy: xx.top * Kx,
            r: 13
          }, Ex)))]
        }), (0, hr.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, hr.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: Hx("skyblockGame:hiddenWatersTitle")
          }), (0, hr.jsx)("span", {
            className: Ex.found === Ex.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: rx
          })]
        })]
      })
    }

    function PB(xx) {
      let {
        view: Ex,
        island: Hx
      } = xx;
      const {
        t: Kx
      } = (0, Tr.J)(), rx = null === Ex || void 0 === Ex ? void 0 : Ex.glimpses.get(Hx);
      return void 0 === rx || 0 === rx.length ? null : (0, hr.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, hr.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: Kx("skyblockGame:hiddenWatersGlimpsed")
        }), (0, hr.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: rx.map((xx => (0, hr.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, hr.jsx)(or.e, {
              itemName: xx,
              amount: 0
            })
          }, xx)))
        })]
      })
    }
    const ZB = ["Bronze", "Silver", "Gold"],
      jB = [{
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
      YB = jB.slice(0, 2);

    function SB(xx) {
      return xx ? jB : YB
    }

    function dB(xx) {
      let {
        fish: Ex,
        letGoShown: Hx
      } = xx;
      const {
        t: Kx
      } = (0, Tr.J)();
      return (0, hr.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [ZB.map(((xx, Hx) => {
          const rx = Hx < Ex.marks;
          return (0, hr.jsx)("span", {
            className: Kr()("SkyblockReachLogPip", xx, rx && "Earned", rx && Ex.fresh && Hx === Ex.marks - 1 && "Newest"),
            title: Kx(hK[Hx])
          }, xx)
        })), (0, hr.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), SB(Hx).map(((xx, Hx) => (0, hr.jsx)("span", {
          className: Kr()("SkyblockReachLogRibbon", xx.className, !0 === Ex.ribbons[Hx] && "Earned"),
          title: Kx(xx.titleKey)
        }, xx.className)))]
      })
    }

    function GB(xx) {
      let {
        letGoShown: Ex,
        haloShown: Hx
      } = xx;
      const {
        t: Kx
      } = (0, Tr.J)();
      return (0, hr.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, hr.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Kx("skyblockGame:reachLogMarks"),
          children: [(0, hr.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), Kx("skyblockGame:reachLogLegendMarks")]
        }), SB(Ex).map((xx => (0, hr.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Kx(xx.titleKey),
          children: [(0, hr.jsx)("span", {
            className: Kr()("SkyblockReachLogRibbon", xx.className, "Earned")
          }), Kx(xx.legendKey)]
        }, xx.className))), (0, hr.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Kx("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, hr.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), Kx("skyblockGame:reachLogLegendGlimmer")]
        }), Hx && (0, hr.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Kx("skyblockGame:reachLogHaloTitle"),
          children: [(0, hr.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), Kx("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function uB(xx) {
      let {
        returner: Ex
      } = xx;
      return (0, hr.jsxs)("div", {
        className: Kr()("SkyblockReachLogReturner", Ex.back && "Back"),
        children: [(0, hr.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, hr.jsx)(or.e, {
            itemName: Ex.itemName,
            amount: 0
          })
        }), (0, hr.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: Ex.line
        })]
      })
    }

    function aB(xx) {
      let {
        fish: Ex,
        letGoShown: Hx
      } = xx;
      const {
        t: Kx
      } = (0, Tr.J)();
      return (0, hr.jsxs)("li", {
        className: Kr()("SkyblockReachLogCard", Ex.caught ? "Caught" : "Unknown", Ex.marks >= 3 && "GoldCard", Ex.fresh && "Fresh", Ex.visitor && "Visitor"),
        children: [Ex.visitor && (0, hr.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: Kx("skyblockGame:reachLogVisitor")
        }), Ex.fresh && Array.from({
          length: 4
        }, ((xx, Ex) => (0, hr.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, Ex))), (0, hr.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [Ex.halo && (0, hr.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: Kx("skyblockGame:reachLogHaloTitle")
          }), (0, hr.jsx)(or.e, {
            itemName: Ex.itemName,
            amount: 0
          }), Ex.glimmer && (0, hr.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: Kx("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, hr.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: Ex.name
        }), (0, hr.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: Ex.chance
        }), (0, hr.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: Ex.best
        }), (0, hr.jsx)(dB, {
          fish: Ex,
          letGoShown: Hx
        })]
      })
    }

    function RB(xx) {
      let {
        page: Ex,
        letGoShown: Hx,
        hiddenWaters: Kx
      } = xx;
      const {
        t: rx
      } = (0, Tr.J)();
      return Ex.awake ? (0, hr.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: Ex.fish.map((xx => (0, hr.jsx)(aB, {
          fish: xx,
          letGoShown: Hx
        }, xx.itemName)))
      }) : (0, hr.jsxs)(hr.Fragment, {
        children: [(0, hr.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: rx("skyblockGame:reachLogAsleep")
        }), (0, hr.jsx)(PB, {
          view: Kx,
          island: Ex.id
        })]
      })
    }

    function tB(xx) {
      var Ex, Hx;
      let {
        controller: Kx,
        regulars: rx,
        hiddenWaters: vx
      } = xx;
      const Bx = (0, pr.j)(pK, Kx.getSnapshot()),
        ox = function(xx) {
          return (0, pr.j)(MK, xx.getSnapshot())
        }(vx),
        fx = (0, pr.j)(IK, rx.getSnapshot()),
        {
          t: cx
        } = (0, Tr.J)(),
        Tx = tr();
      if (!Bx.enabled) return null;
      const px = null !== (Ex = Bx.pages.find((xx => xx.id === Bx.selected))) && void 0 !== Ex ? Ex : null;
      return (0, hr.jsx)(ur.b, {
        show: Bx.open,
        close: Kx.dismiss,
        togglePointerLock: !1,
        className: Kr()("SkyblockSkillsOverlay", fx.open && "SkyblockReachLogUnderLedger"),
        children: (0, hr.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: Tx,
          onKeyDown: Rr,
          children: [(0, hr.jsx)(TB, {
            island: null !== (Hx = null === px || void 0 === px ? void 0 : px.id) && void 0 !== Hx ? Hx : null
          }), (0, hr.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, hr.jsxs)("div", {
              children: [(0, hr.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: cx("skyblockGame:reachLogTitle")
              }), (0, hr.jsx)("p", {
                children: cx("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, hr.jsx)(hB, {
              view: ox
            }), (0, hr.jsx)(ar.k, {
              padIgnore: !0,
              onClick: Kx.dismiss
            })]
          }), (0, hr.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: Bx.pages.map((xx => {
              const Ex = xx.id === Bx.selected,
                Hx = xx.fish.some((xx => xx.fresh));
              return (0, hr.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": Ex,
                "data-pad-tab": !0,
                "data-pad-selected": Ex ? "true" : void 0,
                className: Kr()("SkyblockReachLogTab", `Island-${xx.id}`, Ex && "Selected", !xx.awake && "Asleep", xx.gold && "GoldPage", Hx && "HasNews"),
                onClick: () => {
                  Kx.selectPage(xx.id)
                },
                children: [(0, hr.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: xx.name
                }), xx.awake && (0, hr.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: cx("skyblockGame:reachLogCaughtCount", {
                    caught: xx.caught,
                    total: xx.total
                  })
                })]
              }, xx.id)
            }))
          }), (0, hr.jsxs)("div", {
            className: Kr()("SkyblockReachLogPage", null !== px && `Island-${px.id}`),
            role: "tabpanel",
            children: [null !== px && (0, hr.jsx)(RB, {
              page: px,
              letGoShown: Bx.letGoShown,
              hiddenWaters: ox
            }), !0 === (null === px || void 0 === px ? void 0 : px.awake) && null !== px.returner && (0, hr.jsx)(uB, {
              returner: px.returner
            }), !0 === (null === px || void 0 === px ? void 0 : px.awake) && (0, hr.jsx)(vB, {
              controller: rx,
              island: px.id
            })]
          }), (0, hr.jsx)("footer", {
            className: Kr()("SkyblockReachLogFooter", null !== px && `Island-${px.id}`, !0 === (null === px || void 0 === px ? void 0 : px.gold) && "GoldPage"),
            children: !0 === (null === px || void 0 === px ? void 0 : px.gold) ? (0, hr.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: cx("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, hr.jsxs)(hr.Fragment, {
              children: [(0, hr.jsx)(GB, {
                letGoShown: Bx.letGoShown,
                haloShown: !0 === (null === px || void 0 === px ? void 0 : px.fish.some((xx => xx.halo)))
              }), (0, hr.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: cx("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var AB = Hx(7198);

    function bB(xx) {
      let {
        conversation: Ex,
        completedLabel: Hx
      } = xx;
      return (0, hr.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, hr.jsxs)("header", {
          children: [(0, hr.jsx)("h3", {
            children: Ex.questName
          }), Ex.completed && (0, hr.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: Hx
          })]
        }), Ex.lines.map((xx => (0, hr.jsx)(AB.c, {
          display: xx.display
        }, xx.key)))]
      })
    }

    function QB(xx) {
      let {
        controller: Ex
      } = xx;
      const {
        t: Hx
      } = (0, Tr.J)(), Kx = (0, pr.j)(eK, Ex.getSnapshot()), rx = tr();
      if (!Kx.enabled) return null;
      const vx = !Kx.loading && 0 === Kx.conversations.length;
      return (0, hr.jsx)(ur.b, {
        show: Kx.open,
        close: Ex.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, hr.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: rx,
          onKeyDown: Rr,
          children: [(0, hr.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, hr.jsxs)("div", {
              children: [(0, hr.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: Hx("skyblockDialogue:title")
              }), (0, hr.jsx)("p", {
                children: Hx("skyblockDialogue:intro")
              })]
            }), (0, hr.jsx)(ar.k, {
              padIgnore: !0,
              onClick: Ex.dismiss
            })]
          }), (0, hr.jsxs)("div", {
            className: Kr()("SkyblockDialogueBody", {
              SingleColumn: null !== Kx.questFocus || 0 === Kx.characters.length
            }),
            children: [null === Kx.questFocus && Kx.characters.length > 0 && (0, hr.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: Kx.characters.map((xx => (0, hr.jsx)(ar.f, {
                className: Kr()("SkyblockDialogueCharacter", {
                  Selected: xx.selected
                }),
                onClick: () => {
                  Ex.selectCharacter(xx.id)
                },
                children: (0, hr.jsx)(fr.c, {
                  text: xx.styling
                })
              }, xx.id)))
            }), (0, hr.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== Kx.questFocus && (0, hr.jsx)(ar.f, {
                className: "SkyblockDialogueBack",
                onClick: Ex.showCharacters,
                children: Hx("skyblockDialogue:allCharacters")
              }), Kx.loading && (0, hr.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: Hx("skyblockDialogue:loading")
              }), vx && (0, hr.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: Hx(null === Kx.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), Kx.conversations.map((xx => (0, hr.jsx)(bB, {
                conversation: xx,
                completedLabel: Kx.completedLabel
              }, xx.questId)))]
            })]
          })]
        })
      })
    }

    function nB(xx) {
      let {
        controller: Ex
      } = xx;
      const Hx = (0, pr.j)(iK, Ex.getSnapshot()),
        {
          t: Kx
        } = (0, Tr.J)(),
        rx = tr();
      return Hx.enabled ? (0, hr.jsx)(ur.b, {
        show: Hx.open,
        close: Ex.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, hr.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: rx,
          onKeyDown: Rr,
          children: [(0, hr.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, hr.jsxs)("div", {
              children: [(0, hr.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: Kx("skyblockGame:autographBook")
              }), (0, hr.jsx)("p", {
                children: Kx("skyblockGame:autographBookIntro")
              })]
            }), (0, hr.jsx)(ar.k, {
              padIgnore: !0,
              onClick: Ex.dismiss
            })]
          }), (0, hr.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, hr.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, hr.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, hr.jsx)("strong", {
                  children: Hx.total
                }), (0, hr.jsx)("span", {
                  children: Kx("skyblockGame:autographTotal")
                })]
              }), (0, hr.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, hr.jsx)("strong", {
                  children: Hx.rankTotal
                }), (0, hr.jsx)("span", {
                  children: Kx("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === Hx.entries.length ? (0, hr.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: Kx("skyblockGame:autographBookEmpty")
            }) : (0, hr.jsx)("ul", {
              className: "SkyblockAutographList",
              children: Hx.entries.map((xx => (0, hr.jsxs)("li", {
                className: Kr()("SkyblockAutograph", {
                  Ranked: null !== xx.rank
                }),
                style: null === xx.rank ? void 0 : {
                  color: xx.rank.colour
                },
                children: [null !== xx.rank && (0, hr.jsx)(Jr.c, {
                  className: "SkyblockAutographRankIcon",
                  name: xx.rank.icon,
                  kit: (0, Jr.e)(xx.rank.icon)
                }), (0, hr.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, hr.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: xx.name
                  }), (0, hr.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== xx.rank && (0, hr.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: xx.rank.label
                    }), (0, hr.jsx)("span", {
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
    const wB = (0, Ax.memo)((function(xx) {
        let {
          controller: Ex
        } = xx;
        return (0, hr.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: Ex.display.mountWaypoint,
          children: [(0, hr.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, hr.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, hr.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, hr.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, hr.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, hr.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      DB = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function FB(xx) {
      return "next" === xx.phase ? "\u2192" : DB[xx.kind]
    }
    const XB = (0, Ax.memo)((function(xx) {
      let {
        controller: Ex,
        display: Hx
      } = xx;
      const Kx = (0, pr.j)(WE, Ex.getNotificationSnapshot()),
        [rx, vx] = (0, Ax.useState)(!1);
      return (0, pr.g)("qteStateUpdated", (xx => {
        vx(xx.isActive)
      })), (0, hr.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (rx ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [Kx && (0, hr.jsxs)("div", {
          className: `SkyblockQuestNotification ${Kx.kind} ${Kx.phase}`,
          style: {
            "--quest-notification-duration": `${Kx.durationMs}ms`,
            ...Kx.accent && {
              "--quest-notification-accent": Kx.accent
            }
          },
          children: [(0, hr.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (Kx.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, hr.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: FB(Kx)
            }), Kx.iconItem && (0, hr.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, hr.jsx)(or.e, {
                itemName: Kx.iconItem,
                amount: 0
              })
            })]
          }), (0, hr.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, hr.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: Kx.title
            }), (0, hr.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, hr.jsx)(Vr.c, {
                text: Kx.name
              })
            }), Kx.description && (0, hr.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, hr.jsx)(Vr.c, {
                text: Kx.description
              })
            }), Kx.reward && (0, hr.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, hr.jsx)(Vr.c, {
                text: Kx.reward
              })
            })]
          })]
        }, Kx.token), (null === Kx || void 0 === Kx ? void 0 : Kx.waypointNameKey) && (0, hr.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": Kx.waypointNameKey,
          "data-notification-token": Kx.token,
          ref: Hx.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${Kx.token}`)]
      })
    }));

    function qB(xx) {
      const Ex = parseInt(xx.replace("#", ""), 16);
      return `${Ex>>16&255}, ${Ex>>8&255}, ${255&Ex}`
    }
    const gB = (0, Ax.memo)((function(xx) {
      let {
        controller: Ex
      } = xx;
      const {
        t: Hx
      } = (0, Tr.J)(), Kx = (0, pr.j)(uH, Ex.getSnapshot());
      if (!Kx) return null;
      const rx = "arrival" === Kx.phase;
      return (0, hr.jsxs)("div", {
        className: Kr()("SkyblockPortalTransit", {
          Departure: !rx,
          Arrival: rx
        }),
        style: {
          "--portal-rgb": qB(Kx.colour),
          "--portal-duration": `${Kx.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, hr.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, hr.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            Ex.finishArrival(Kx.token)
          }
        }), (0, hr.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, hr.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !rx && (0, hr.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: Hx("skyblockGame:portalTransitHeading")
          }), (0, hr.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: Hx(Kx.zoneNameKey)
          })]
        })]
      }, Kx.token)
    }));

    function VB() {
      const xx = document.querySelector(".SkyblockHudCoins"),
        Ex = null === xx || void 0 === xx ? void 0 : xx.getBoundingClientRect();
      return Ex && Ex.width > 0 ? {
        x: Ex.left + Math.min(Ex.width, 24) / 2,
        y: Ex.top + Ex.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function IB(xx) {
      return {
        x: xx.left + xx.width / 2,
        y: xx.top + xx.height / 2
      }
    }

    function lB() {
      var xx;
      const Ex = null === (xx = document.querySelector(".HotBar")) || void 0 === xx ? void 0 : xx.getBoundingClientRect();
      return Ex && Ex.width > 0 ? IB(Ex) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function yB(xx) {
      let {
        items: Ex,
        origins: Hx,
        target: Kx
      } = xx;
      return (0, hr.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: Ex.map(((xx, Ex) => {
          const rx = Hx[Ex];
          return (0, hr.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${rx.x}px`,
              top: `${rx.y}px`,
              "--item-dx": Kx.x - rx.x + "px",
              "--item-dy": Kx.y - rx.y + "px",
              "--item-delay": 2e3 + 160 * Ex + "ms",
              "--item-flight": "700ms"
            },
            children: (0, hr.jsx)(or.e, {
              itemName: xx.dailyRewardItemName,
              amount: 0
            })
          }, xx.dailyRewardItemName)
        }))
      })
    }

    function UB(xx, Ex) {
      const Hx = -Math.PI / 2 + 1.25 * (xx / (Ex - 1) * 2 - 1),
        Kx = 70 + xx % 3 * 22;
      return {
        x: Math.cos(Hx) * Kx,
        y: Math.sin(Hx) * Kx * .7
      }
    }

    function kB(xx) {
      let {
        origin: Ex,
        target: Hx,
        count: Kx
      } = xx;
      const rx = [];
      for (let vx = 0; vx < Kx; vx++) {
        const xx = UB(vx, Kx);
        rx.push((0, hr.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${Ex.x}px`,
            top: `${Ex.y}px`,
            "--coin-bx": `${xx.x}px`,
            "--coin-by": `${xx.y}px`,
            "--coin-dx": Hx.x - Ex.x + "px",
            "--coin-dy": Hx.y - Ex.y + "px",
            "--coin-delay": `${QH(vx,Kx)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, hr.jsx)(or.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, vx))
      }
      return (0, hr.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: rx
      })
    }

    function MB(xx) {
      let {
        day: Ex
      } = xx;
      const Hx = bx[Ex - 1];
      return (0, hr.jsxs)(hr.Fragment, {
        children: [(0, hr.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, hr.jsx)(or.e, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, cr.d)(Hx.dailyRewardCoins)]
        }), Hx.dailyRewardItems.map((xx => (0, hr.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, hr.jsx)(or.e, {
            itemName: xx.dailyRewardItemName,
            amount: 0
          }), "\xd7", xx.dailyRewardItemAmount]
        }, xx.dailyRewardItemName)))]
      })
    }

    function JB(xx) {
      let {
        day: Ex
      } = xx;
      const Hx = nx(Ex);
      return (0, hr.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: bx.map(((xx, Kx) => {
          const rx = Kx + 1;
          return (0, hr.jsxs)("li", {
            className: Kr()("SkyblockDailyRewardTile", {
              Claimed: rx < Ex && rx !== Hx,
              Today: rx === Ex,
              Tomorrow: rx === Hx,
              Jackpot: rx === Qx
            }),
            children: [(0, hr.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: rx
            }), (0, hr.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, hr.jsx)(or.e, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, cr.d)(xx.dailyRewardCoins)]
            }), xx.dailyRewardItems.map((xx => (0, hr.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, hr.jsx)(or.e, {
                itemName: xx.dailyRewardItemName,
                amount: 0
              }), "\xd7", xx.dailyRewardItemAmount]
            }, xx.dailyRewardItemName)))]
          }, rx)
        }))
      })
    }

    function eB(xx) {
      let {
        view: Ex
      } = xx;
      const {
        t: Hx
      } = (0, Tr.J)(), Kx = (0, Ax.useRef)(null), rx = (0, Ax.useRef)(null), [vx, Bx] = (0, Ax.useState)(null);
      (0, Ax.useLayoutEffect)((() => {
        var xx;
        const Ex = null === (xx = Kx.current) || void 0 === xx ? void 0 : xx.getBoundingClientRect();
        if (Ex) {
          var Hx, vx;
          const xx = Array.from(null !== (Hx = null === (vx = rx.current) || void 0 === vx ? void 0 : vx.children) && void 0 !== Hx ? Hx : [], (xx => IB(xx.getBoundingClientRect())));
          Bx({
            origin: IB(Ex),
            target: VB(),
            itemOrigins: xx,
            itemTarget: lB()
          })
        }
      }), []);
      const ox = nx(Ex.day),
        fx = function(xx, Ex) {
          const [Hx, Kx] = (0, Ax.useState)((() => (0, qE.b)() ? xx : 0));
          return (0, Ax.useEffect)((() => {
            if ((0, qE.b)()) return;
            const Hx = performance.now();
            let rx = 0;
            const vx = Bx => {
              const ox = Math.min(Math.max((Bx - Hx) / Ex, 0), 1);
              Kx(Math.round(xx * (1 - (1 - ox) ** 3))), ox < 1 && (rx = requestAnimationFrame(vx))
            };
            return rx = requestAnimationFrame(vx), () => {
              cancelAnimationFrame(rx)
            }
          }), [xx, Ex]), Hx
        }(Ex.coins, 450);
      return (0, hr.jsxs)("div", {
        className: Kr()("SkyblockDailyReward", {
          Jackpot: Ex.day === Qx
        }),
        style: {
          "--daily-duration": `${Ex.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, hr.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, hr.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, hr.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, hr.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: Hx("skyblockGame:dailyRewardTitle")
            }), (0, hr.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: Hx("skyblockGame:dailyRewardDay", {
                day: String(Ex.day)
              })
            })]
          }), (0, hr.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: Kx,
            children: [(0, hr.jsx)(or.e, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, hr.jsxs)("span", {
              children: ["+", (0, cr.d)(fx)]
            })]
          }), Ex.items.length > 0 && (0, hr.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: rx,
            children: Ex.items.map((xx => (0, hr.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, hr.jsx)(or.e, {
                itemName: xx.dailyRewardItemName,
                amount: 0
              }), "\xd7", xx.dailyRewardItemAmount]
            }, xx.dailyRewardItemName)))
          }), (0, hr.jsx)(JB, {
            day: Ex.day
          }), (0, hr.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [Hx("skyblockGame:dailyRewardComeBack"), (0, hr.jsx)(MB, {
              day: ox
            })]
          })]
        }), null !== vx && (0, hr.jsx)(kB, {
          origin: vx.origin,
          target: vx.target,
          count: Ex.flyingCoins
        }), null !== vx && vx.itemOrigins.length === Ex.items.length && (0, hr.jsx)(yB, {
          items: Ex.items,
          origins: vx.itemOrigins,
          target: vx.itemTarget
        })]
      })
    }
    const mB = (0, Ax.memo)((function(xx) {
        let {
          controller: Ex
        } = xx;
        const Hx = (0, pr.j)(tH, Ex.getSnapshot());
        return Hx ? (0, hr.jsx)(eB, {
          view: Hx
        }, Hx.token) : null
      })),
      LB = "Gold Coin";

    function OB(xx) {
      return 650 + 220 * xx
    }

    function WB(xx) {
      return {
        "--letter-delay": `${OB(xx)}ms`,
        "--letter-land": `${OB(xx)+300}ms`
      }
    }

    function iB(xx) {
      let {
        letterCount: Ex
      } = xx;
      return (0, hr.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, hr.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, hr.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, hr.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: Ex
        }, ((xx, Ex) => (0, hr.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: WB(Ex),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, Ex)))]
      })
    }

    function zB(xx) {
      var Ex, Hx, Kx;
      let {
        letter: rx,
        index: vx
      } = xx;
      const {
        t: Bx
      } = (0, Tr.J)(), ox = null !== (Ex = null === (Hx = rx.items[0]) || void 0 === Hx ? void 0 : Hx.itemName) && void 0 !== Ex ? Ex : LB;
      return (0, hr.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: WB(vx),
        children: [(0, hr.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, hr.jsx)(or.e, {
            itemName: ox,
            amount: 0
          })
        }), (0, hr.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: Bx(rx.reasonKey, null !== (Kx = rx.reasonParams) && void 0 !== Kx ? Kx : void 0)
        }), (0, hr.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [rx.coins > 0 && (0, hr.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, hr.jsx)(or.e, {
              itemName: LB,
              amount: 0
            }), "+", (0, cr.d)(rx.coins)]
          }), rx.items.map(((xx, Ex) => (0, hr.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, hr.jsx)(or.e, {
              itemName: xx.itemName,
              amount: 0
            }), xx.label, " \xd7", xx.amount]
          }, Ex)))]
        })]
      })
    }

    function NB(xx) {
      let {
        view: Ex
      } = xx;
      const {
        t: Hx
      } = (0, Tr.J)();
      return (0, hr.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${Ex.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${OB(Ex.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, hr.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, hr.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, hr.jsx)(iB, {
              letterCount: Ex.letters.length
            }), (0, hr.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: Hx("skyblockGame:mailboxTitle")
            })]
          }), (0, hr.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: Ex.letters.map(((xx, Ex) => (0, hr.jsx)(zB, {
              letter: xx,
              index: Ex
            }, Ex)))
          }), Ex.more > 0 && (0, hr.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: Hx("skyblockGame:mailboxMore", {
              count: String(Ex.more)
            })
          })]
        })
      })
    }
    const CB = (0, Ax.memo)((function(xx) {
      let {
        controller: Ex
      } = xx;
      const Hx = (0, pr.j)(wH, Ex.getSnapshot());
      return Hx ? (0, hr.jsx)(NB, {
        view: Hx
      }, Hx.token) : null
    }));

    function sB(xx) {
      let {
        controller: Ex
      } = xx;
      const {
        t: Hx
      } = (0, Tr.J)(), Kx = (0, pr.j)(GK, Ex.getSnapshot());
      if (null === Kx) return null;
      const rx = Kx.fullSet ? "empty" === Kx.fuelState ? {
        text: Hx("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: Hx("skyblockGame:magmawardHudFullSet", {
          worn: String(Kx.wornCount)
        }),
        tone: "partial"
      };
      return (0, hr.jsx)(vr.g, {
        placement: "statBars",
        children: (0, hr.jsxs)("div", {
          className: Kr()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${Kx.fuelState}`, {
            "SkyblockMagmawardHud-partial": !Kx.fullSet,
            "SkyblockMagmawardHud-armed": Kx.fullSet && "empty" !== Kx.fuelState
          }),
          children: [null !== Kx.flare && (0, hr.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${Kx.flare}`
          }, `flare:${Kx.flareToken}`), (0, hr.jsx)("div", {
            className: Kr()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: Kx.setLit
            }),
            children: Kx.pieces.map(((xx, Ex) => (0, hr.jsx)("div", {
              className: Kr()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: xx.worn,
                SkyblockMagmawardPieceJustWorn: xx.justWorn
              }),
              children: (0, hr.jsx)(or.e, {
                itemName: xx.itemName,
                amount: 0
              })
            }, `${Ex}:${xx.wornToken}`)))
          }, `pieces:${Kx.setLitToken}`), (0, hr.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, hr.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, hr.jsxs)("div", {
              className: Kr()("SkyblockMagmawardFuelCounter", Kx.pulse && `SkyblockMagmawardFuelCounter-${Kx.pulse}`),
              children: [(0, hr.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, hr.jsx)(or.e, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, hr.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: Kx.fuel
              })]
            }, `counter:${Kx.pulseToken}`), "burn" === Kx.pulse && (0, hr.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${Kx.pulseToken}`)]
          }), rx && (0, hr.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${rx.tone} SmallTextBold`,
            children: rx.text
          })]
        })
      })
    }

    function xo(xx) {
      let {
        controller: Ex
      } = xx;
      const {
        t: Hx,
        selectedLanguage: Kx
      } = (0, Tr.J)(), rx = (0, pr.j)(aK, Ex.getSnapshot());
      return null === rx ? null : (0, hr.jsx)(vr.g, {
        placement: "statBars",
        children: (0, hr.jsxs)("div", {
          className: Kr()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: rx.inRange
          }),
          style: {
            "--glowtide-colour": rx.colour
          },
          "aria-label": Hx("skyblockGame:glowtideChipLabel"),
          children: [(0, hr.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), rx.inRange ? (0, hr.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: Hx("skyblockGame:glowtideChipInRange")
          }, `call:${rx.inRangeToken}`) : (0, hr.jsxs)(hr.Fragment, {
            children: [(0, hr.jsx)("div", {
              ref: Ex.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, hr.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: Hx("skyblockGame:waypointDistance", {
                distance: ax(rx.distance, Kx.code)
              })
            })]
          })]
        })
      })
    }

    function Eo(xx) {
      let {
        controller: Ex
      } = xx;
      const {
        t: Hx
      } = (0, Tr.J)(), Kx = (0, pr.j)(tK, Ex.getSnapshot());
      return null === Kx ? null : (0, hr.jsx)(vr.g, {
        placement: "statBars",
        children: (0, hr.jsxs)("div", {
          className: Kr()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: Kx.full
          }),
          "aria-label": Hx("skyblockGame:glowMeterLabel", {
            fill: String(Kx.fill),
            capacity: String(Kx.capacity)
          }),
          children: [Kx.burst && (0, hr.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${Kx.burstToken}`), (0, hr.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, hr.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${Kx.ratio})`
              }
            }), Kx.gained && (0, hr.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${Kx.gainToken}`), Kx.full && Array.from({
              length: 5
            }, ((xx, Ex) => (0, hr.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, Ex)))]
          }), Kx.full && Kx.rares.map((xx => (0, hr.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, hr.jsx)(or.e, {
              itemName: xx,
              amount: 0
            })
          }, xx))), Kx.ready && (0, hr.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, hr.jsx)("span", {
              children: Hx("skyblockGame:glowMeterReady")
            })
          }, `ready:${Kx.fullToken}`)]
        })
      })
    }

    function Ho(xx) {
      let {
        controller: Ex
      } = xx;
      const {
        t: Hx
      } = (0, Tr.J)(), Kx = (0, pr.j)(bK, Ex.getSnapshot());
      if (null === Kx) return null;
      const rx = "waiting" === Kx.phase,
        vx = {
          animationDuration: `${Kx.waitMs}ms`,
          animationDelay: -Kx.elapsedMs + "ms"
        },
        Bx = rx ? void 0 : {
          animationDuration: `${Kx.waitMs}ms`
        };
      return (0, hr.jsxs)("div", {
        className: rx ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [rx && (0, hr.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((xx, Ex) => (0, hr.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, Ex))), (0, hr.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: vx
          }), (0, hr.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, hr.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, hr.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: vx
            })]
          }), (0, hr.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, hr.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: Bx,
          children: Hx(Kx.line)
        }, Kx.lineIndex)]
      }, Kx.token)
    }

    function Ko(xx) {
      let {
        chart: Ex,
        showHere: Hx,
        className: Kx
      } = xx;
      return (0, hr.jsx)("div", {
        className: Kr()("SkyblockTideChartGrid", Kx, null !== Ex.pictureName && "Complete"),
        "aria-hidden": "true",
        children: Ex.cells.map(((xx, Kx) => {
          const rx = 0 !== (Ex.pulseCells & 1 << Kx),
            vx = Ex.castCell === Kx;
          return (0, hr.jsx)("span", {
            className: Kr()("SkyblockTideChartCell", `Cell-${xx}`, rx && "Pulse", vx && "Cast", Hx && Ex.hereCell === Kx && "Here")
          }, `${Kx}:${rx?`p${Ex.pulseToken}`:""}:${vx?`c${Ex.castToken}`:""}`)
        }))
      })
    }

    function ro(xx) {
      let {
        controller: Ex
      } = xx;
      const Hx = (0, pr.j)(nK, Ex.getSnapshot()),
        {
          t: Kx
        } = (0, Tr.J)(),
        rx = Hx.chip;
      if (!Hx.enabled || null === rx) return null;
      const vx = Kx("skyblockGame:tideChartsChipLabel", {
        island: rx.islandName,
        lit: String(rx.lit),
        ink: String(rx.ink)
      });
      return (0, hr.jsx)(vr.g, {
        placement: "statBars",
        children: (0, hr.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: Kr()("SkyblockTideChartsChip", Hx.open && "Open", null !== rx.pictureName && "Complete"),
          "aria-label": vx,
          title: vx,
          onMouseDown: xx => {
            xx.preventDefault()
          },
          onClick: Ex.toggle,
          children: [(0, hr.jsx)(Ko, {
            chart: rx,
            showHere: !1,
            className: "Mini"
          }), (0, hr.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [rx.lit, "/", rx.ink]
          })]
        })
      })
    }

    function vo(xx) {
      let {
        controller: Ex
      } = xx;
      const Hx = (0, pr.j)(nK, Ex.getSnapshot()),
        {
          t: Kx
        } = (0, Tr.J)(),
        rx = tr(),
        vx = Hx.card;
      return Hx.enabled && null !== vx ? (0, hr.jsx)(ur.b, {
        show: Hx.open,
        close: Ex.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, hr.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: rx,
          onKeyDown: Rr,
          children: [(0, hr.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, hr.jsxs)("div", {
              children: [(0, hr.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: Kx("skyblockGame:tideChartsTitle")
              }), (0, hr.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: Kx("skyblockGame:tideChartsIntro")
              })]
            }), (0, hr.jsx)(ar.k, {
              padIgnore: !0,
              ariaLabel: Kx("skyblockGame:tideChartsClose"),
              onClick: Ex.dismiss
            })]
          }), Hx.tabs.length > 1 && (0, hr.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": Kx("skyblockGame:tideChartsIslands"),
            children: Hx.tabs.map((xx => (0, hr.jsx)("button", {
              type: "button",
              className: Kr()("SkyblockTideChartsTab", xx.selected && "Selected"),
              "aria-pressed": xx.selected,
              onClick: () => {
                Ex.PP(xx.island)
              },
              children: xx.name
            }, xx.island)))
          }), (0, hr.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, hr.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": vx.gridLabel,
              children: (0, hr.jsx)(Ko, {
                chart: vx,
                showHere: !0,
                className: "Large"
              })
            }), (0, hr.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, hr.jsx)("h3", {
                children: vx.islandName
              }), (0, hr.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: vx.litText
              }), null === vx.pictureName ? (0, hr.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: Kx("skyblockGame:tideChartsPictureHidden")
              }) : (0, hr.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: Kx("skyblockGame:tideChartsPictureRevealed", {
                  picture: vx.pictureName
                })
              }, vx.pictureName), (0, hr.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, hr.jsxs)("li", {
                  children: [(0, hr.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), Kx("skyblockGame:tideChartsLegendLit")]
                }), (0, hr.jsxs)("li", {
                  children: [(0, hr.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), Kx("skyblockGame:tideChartsLegendClear")]
                }), null !== vx.hereCell && (0, hr.jsxs)("li", {
                  children: [(0, hr.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), Kx("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, hr.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, hr.jsx)("span", {
                  children: Hx.turnsText
                }), (0, hr.jsx)("span", {
                  children: Hx.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function Bo(xx) {
      var Ex;
      let {
        controller: Hx
      } = xx;
      const {
        selectedLanguage: Kx
      } = (0, Tr.J)(), rx = Kx.code;
      (0, Ax.useEffect)((() => {
        Hx.setTranslator(((xx, Ex) => (0, Tr.E)(rx, xx, Ex)), rx, ((xx, Ex) => (0, Tr.z)(rx, xx, Ex)))
      }), [Hx, rx]);
      const vx = (0, pr.j)(Tx, Hx.map.getSnapshot()),
        {
          openInGameMenuName: Bx
        } = (0, rr.j)(["openInGameMenuName"]);
      return (0, hr.jsxs)(hr.Fragment, {
        children: [(0, hr.jsx)(XB, {
          controller: Hx.quests,
          display: Hx.navigation.display
        }), vx.enabled && !Bx && (0, hr.jsx)(Xr, {
          controller: Hx.navigation
        }), (0, hr.jsx)(Pr, {
          controller: Hx,
          minimap: vx.enabled && (null === (Ex = vx.presentation) || void 0 === Ex ? void 0 : Ex.minimap) && (0, hr.jsx)(Fr, {
            view: vx.presentation.minimap,
            navigation: Hx.navigation,
            controller: Hx.map
          }),
          children: (0, hr.jsx)(Mr, {
            controller: Hx.quests,
            surface: "hud"
          })
        }), (0, hr.jsx)(wB, {
          controller: Hx.navigation
        }), (0, hr.jsx)(gB, {
          controller: Hx.portalTransit
        }), (0, hr.jsx)(mB, {
          controller: Hx.dailyReward
        }), (0, hr.jsx)(CB, {
          controller: Hx.mailbox
        }), (0, hr.jsx)(sB, {
          controller: Hx.magmaward
        }), (0, hr.jsx)(xo, {
          controller: Hx.glowtide
        }), (0, hr.jsx)(mv, {
          controller: Hx.passage
        }), (0, hr.jsx)(ro, {
          controller: Hx.tideCharts
        }), (0, hr.jsx)(Eo, {
          controller: Hx.glowMeter
        }), (0, hr.jsx)(HB, {
          controller: Hx.reachLog
        }), (0, hr.jsx)(Ho, {
          controller: Hx.hushWait
        }), (0, hr.jsx)(Cv, {
          controller: Hx.lampLight
        }), (0, hr.jsx)(qr, {
          controller: Hx.skills,
          surface: "hud"
        })]
      })
    }

    function oo(xx) {
      let {
        controller: Ex
      } = xx;
      return (0, hr.jsxs)(hr.Fragment, {
        children: [(0, hr.jsx)(Dr, {
          controller: Ex.map,
          navigation: Ex.navigation
        }), (0, hr.jsx)(qr, {
          controller: Ex.skills,
          surface: "menu"
        }), (0, hr.jsx)(Mr, {
          controller: Ex.quests,
          surface: "menu"
        }), (0, hr.jsx)(av, {
          controller: Ex.dungeons
        }), (0, hr.jsx)(Av, {
          controller: Ex.collections
        }), (0, hr.jsx)(nv, {
          controller: Ex.questGraph
        }), (0, hr.jsx)(qv, {
          controller: Ex.forge
        }), (0, hr.jsx)(Jv, {
          controller: Ex.smuggler
        }), (0, hr.jsx)(xB, {
          controller: Ex.keepersChair,
          lampLight: Ex.lampLight
        }), (0, hr.jsx)(tB, {
          controller: Ex.reachLog,
          regulars: Ex.regulars,
          hiddenWaters: Ex.hiddenWaters
        }), (0, hr.jsx)(BB, {
          controller: Ex.regulars
        }), (0, hr.jsx)(Ov, {
          controller: Ex.passage
        }), (0, hr.jsx)(vo, {
          controller: Ex.tideCharts
        }), (0, hr.jsx)(QB, {
          controller: Ex.dialogue
        }), (0, hr.jsx)(nB, {
          controller: Ex.autographs
        })]
      })
    }
    var fo = Hx(12032);
    const co = lH + mH;

    function To(xx, Ex) {
      const Hx = [{
        sound: "rpgKnifeSlice1",
        beat: lH,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: lH,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: lH,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: lH,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: lH,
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
        PP: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: co + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        PP: !0,
        beat: co + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: co + 60,
        lead: 180,
        volume: .5 + .06 * xx,
        rate: .82 + .07 * xx
      }];
      return xx >= 4 && Hx.push({
        sound: "exp_levelup",
        beat: co + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), Ex && Hx.push({
        sound: "trumpetFlare",
        beat: co + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), Hx.push({
        sound: "harp_pling",
        beat: yH,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), Hx
    }
    class po {
      constructor(xx) {
        this.deps = xx, this.pending = new Map, this.localHook = null
      }
      hookWaiting(xx, Ex) {
        this.pending.delete(xx);
        const Hx = this.deps.now();
        if (null === Ex) {
          var Kx;
          if ((null === (Kx = this.localHook) || void 0 === Kx ? void 0 : Kx.hookId) === xx) {
            const xx = Hx >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(xx)
          }
          return
        }
        const rx = Hx + Ex;
        this.settle(xx, rx) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(xx, {
          untilMs: Hx + 1e3,
          biteAtMs: rx
        }))
      }
      getLocalHook() {
        var xx, Ex;
        return null !== (xx = null === (Ex = this.localHook) || void 0 === Ex ? void 0 : Ex.hookId) && void 0 !== xx ? xx : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const xx = this.deps.now();
        for (const [Ex, {
            untilMs: Hx,
            biteAtMs: Kx
          }] of this.pending)(this.settle(Ex, Kx) || xx > Hx) && this.pending.delete(Ex)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(xx, Ex) {
        const Hx = this.deps.getLineOwner(xx);
        if (null === Hx) return !1;
        if (!this.deps.isLocalPlayer(Hx)) return !0;
        if (this.localHook = {
            hookId: xx,
            biteAtMs: Ex
          }, !this.deps.isHushWaiting()) {
          const [Ex, Hx] = this.deps.getHookPosition(xx);
          this.deps.onCastLanded(Ex, Hx)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var ho = Hx(3722);
    const Po = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      Zo = {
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
    class jo {
      constructor(xx) {
        this.deps = xx, this.tell = null
      }
      receiveTell(xx) {
        let {
          biteTellTier: Ex
        } = xx;
        this.tell = {
          tier: Ex,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(xx) {
        const Ex = this.tell;
        if (this.tell = null, !xx) return;
        const Hx = null !== Ex && this.deps.now() - Ex.atMs <= 3e3 ? Ex.tier : 0;
        this.deps.vibrate(Po[Hx])
      }
      burstAtHook() {
        const xx = this.tell,
          Ex = this.deps.getLocalHookPosition();
        null === xx || xx.burst || null === Ex || (xx.burst = !0, this.deps.playParticles(function(xx, Ex) {
          let [Hx, Kx, rx] = Ex;
          const {
            count: vx,
            rise: Bx,
            colour: ox
          } = Zo[xx], [fx, cx, Tx] = ox;
          return {
            texture: "glint",
            pos1: [Hx - .3, Kx, rx - .3],
            pos2: [Hx + .3, Kx + .2, rx + .3],
            dir1: [-.6, Bx, -.6],
            dir2: [.6, 1.4 * Bx, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: vx,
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
              minColor: [fx, cx, Tx, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [fx, cx, Tx, 0],
              maxColor: [fx, cx, Tx, 0]
            }],
            blendMode: ho.f.Add,
            hideDist: 48
          }
        }(xx.tier, Ex)))
      }
    }
    var Yo = Hx(1435),
      So = Hx(2440),
      Go = Hx(42),
      uo = Hx(64533),
      ao = Hx(873);
    const Ro = ao.f.oP * ao.f.playerEyeToHeightRatio;
    class to {
      constructor(xx) {
        this.host = xx, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      Lp(xx) {
        this.lava = xx, this.nextUpdateAt = 0
      }
      zp() {
        var xx;
        const Ex = this.host.now();
        if (Ex < this.nextUpdateAt) return;
        this.nextUpdateAt = Ex + 250;
        const Hx = this.host.playerPosition(),
          Kx = Hx && this.findNearest([Hx[0], Hx[1] + Ro, Hx[2]]);
        if (!Kx || Kx.distance >= 40) return void this.stop();
        const rx = .5 * Math.min(1, (40 - Kx.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(rx) : this.loop = this.host.play("lavaFlow", rx, Kx.position, 40 + Ro, 9, !0), null === (xx = this.loop) || void 0 === xx || xx.setPosition(Kx.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var xx;
        null === (xx = this.loop) || void 0 === xx || xx.stop(), this.loop = null
      }
      findNearest(xx) {
        let Ex = -1,
          Hx = 1 / 0;
        for (let Kx = 0; Kx < this.lava.length; Kx += 3) {
          const rx = this.lava[Kx] - xx[0],
            vx = this.lava[Kx + 1] - xx[1],
            Bx = this.lava[Kx + 2] - xx[2],
            ox = rx * rx + vx * vx + Bx * Bx;
          ox < Hx && (Hx = ox, Ex = Kx)
        }
        return Ex < 0 ? null : {
          position: [this.lava[Ex], this.lava[Ex + 1], this.lava[Ex + 2]],
          distance: Math.sqrt(Hx)
        }
      }
    }
    var Ao = Hx(2548),
      bo = Hx(64163);
    const Qo = {
      "Grey Portal": "Gray"
    };
    for (const go of hx.Uc) Qo[`${go} Portal`] = go;
    const no = Object.keys(Qo),
      wo = Object.fromEntries(no.map((xx => [xx, (0, hx.P)(hx.A[`${(0,hx.Zd)(Qo[xx])}Team`])])));
    Object.fromEntries(no.map((xx => [xx, hx.A[`${(0,hx.Zd)(Qo[xx])}UiText`]])));
    class Do {
      constructor(xx, Ex) {
        this.presentation = xx, this.portal = Ex, this.unlocked = void 0
      }
      Lp(xx) {
        const Ex = !1 === this.unlocked && xx;
        this.unlocked = xx, this.zp();
        const {
          min: Hx,
          max: Kx,
          unlockedBlock: rx
        } = this.portal;
        if (Ex && this.presentation.hasChunk(...Hx)) {
          const [xx, Ex, vx] = wo[rx];
          this.presentation.playParticles({
            pos1: [...Hx],
            pos2: Kx.map((xx => xx + 1)),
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
              minColor: [xx, Ex, vx, 1],
              maxColor: [Math.min(255, xx + 55), Math.min(255, Ex + 55), Math.min(255, vx + 90), 1]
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
      zp() {
        var xx;
        const Ex = this.unlocked ? this.portal.unlockedBlock : null !== (xx = this.portal.lockedBlock) && void 0 !== xx ? xx : "Light Gray Portal",
          {
            min: Hx,
            max: Kx
          } = this.portal;
        for (let rx = Hx[0]; rx <= Kx[0]; rx++)
          for (let xx = Hx[1]; xx <= Kx[1]; xx++)
            for (let vx = Hx[2]; vx <= Kx[2]; vx++) this.presentation.hasChunk(rx, xx, vx) && this.presentation.xG(rx, xx, vx) !== Ex && this.presentation.Sh(rx, xx, vx, Ex)
      }
    }
    var Fo = Hx(64583);
    Hx(64574);
    const Xo = {
        farming_1: {
          raises: xx => "NPC" === xx.type && "chef" === xx.variation,
          rise: .4
        },
        fishing_1: {
          raises: xx => "Draugr Warper" === xx.type,
          rise: .4
        }
      },
      qo = (xx, Ex, Hx, Kx) => {
        let {
          localPlayerId: vx
        } = Kx;
        const Bx = new Er({
          translate: (xx, Ex) => (0, Tr.E)(Yo.c.get().getCurrentLanguageCode(), xx, Ex),
          translateWithIcons: (xx, Ex) => (0, Tr.z)(Yo.c.get().getCurrentLanguageCode(), xx, Ex),
          setMenuOpen: xx => {
            xx ? (0, Ox.D)() : (0, Ox.n)()
          },
          dismissMenu: Ox.r,
          publishSkills: xx => {
            Wx.l.ap(JE, xx, !0)
          },
          publishQuests: xx => {
            Wx.l.ap(OE, xx, !0)
          },
          publishQuestNotification: xx => {
            Wx.l.ap(WE, xx, !0)
          },
          publishDungeons: xx => {
            Wx.l.ap(NE, xx, !0)
          },
          publishCollections: xx => {
            Wx.l.ap(dH, xx, !0)
          },
          publishMap: xx => {
            Wx.l.ap(Tx, xx, !0)
          },
          publishHud: xx => {
            Wx.l.ap(CK, xx, !0)
          },
          publishPortalTransit: xx => {
            Wx.l.ap(uH, xx, !0)
          },
          isLoadingScreenUp: () => rr.d.get("loadingOverlayVisible"),
          publishDailyReward: xx => {
            Wx.l.ap(tH, xx, !0)
          },
          publishMailbox: xx => {
            Wx.l.ap(wH, xx, !0)
          },
          publishQuestGraph: xx => {
            Wx.l.ap(FH, xx, !0)
          },
          publishForge: xx => {
            Wx.l.ap(CH, xx, !0)
          },
          publishSmuggler: xx => {
            Wx.l.ap(EK, xx, !0)
          },
          publishKeepersChair: xx => {
            Wx.l.ap(cK, xx, !0)
          },
          publishReachLog: xx => {
            Wx.l.ap(pK, xx, !0)
          },
          publishLampLight: xx => {
            Wx.l.ap(SK, xx, !0)
          },
          publishMagmaward: xx => {
            Wx.l.ap(GK, xx, !0)
          },
          publishGlowtide: xx => {
            Wx.l.ap(aK, xx, !0)
          },
          publishGlowMeter: xx => {
            Wx.l.ap(tK, xx, !0)
          },
          publishHushWait: xx => {
            Wx.l.ap(bK, xx, !0)
          },
          publishPassage: xx => {
            Wx.l.ap(rK, xx, !0)
          },
          publishTideCharts: xx => {
            Wx.l.ap(nK, xx, !0)
          },
          publishRegulars: xx => {
            Wx.l.ap(IK, xx, !0)
          },
          publishHiddenWaters: xx => {
            Wx.l.ap(MK, xx, !0)
          },
          publishDialogue: xx => {
            Wx.l.ap(eK, xx, !0)
          },
          publishAutographs: xx => {
            Wx.l.ap(iK, xx, !0)
          },
          onDailyRewardStarted: xx => {
            Fx.playSound(vx, xx.day === Qx ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (xx, Ex) => {
            Fx.playSound(vx, "exp_collect", .35, 1 + .6 * xx / (Ex - 1)), Wx.l.ap(AH, xx === Ex - 1)
          },
          onDailyRewardItemLanded: xx => {
            Fx.playSound(vx, "pickUp", .6, 1 + .15 * xx)
          },
          onMailboxStarted: () => {
            Fx.playSound(vx, "rpgMetalClick", .6, 1), Fx.playSound(vx, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            Fx.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: Go.m,
          requestTracking: xx => {
            Fx.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: xx
            })
          },
          requestDungeonEnter: (xx, Ex) => {
            Fx.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: xx,
              dungeonEnterDifficulty: Ex
            })
          },
          requestQuestJump: xx => {
            Fx.sendMessageToServer(qx, {
              devQuestsAction: "jump",
              devQuestsQuestId: xx
            })
          },
          requestQuestArrive: (xx, Ex) => {
            Fx.sendMessageToServer(qx, {
              devQuestsAction: "arrive",
              devQuestsQuestId: xx,
              devQuestsCompletes: Ex
            })
          },
          requestForge: xx => {
            let {
              blade: Ex,
              guard: Hx,
              handle: Kx
            } = xx;
            Fx.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: Ex,
              forgeGuard: Hx,
              forgeHandle: Kx
            })
          },
          requestDialogue: () => {
            Fx.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (xx, Ex) => {
            Fx.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: xx,
              smugglerSlot: Ex
            })
          },
          requestKeepersChairAim: xx => {
            Fx.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: xx
            })
          },
          requestReachLogOpen: () => {
            Fx.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: xx => {
            Fx.sendMessageToServer("skyblockLampLightCommand", xx)
          },
          requestTravel: xx => {
            Fx.sendMessageToServer("skyblockMapTravel", xx)
          }
        });
        let ox, fx, cx, px, Px, Zx, Gx, ux, ax, Rx, bx, nx, Dx, Fx, Xx = null;
        const gx = Xo[null !== Hx && void 0 !== Hx ? Hx : ""],
          yx = (xx, Ex) => {
            null !== gx && void 0 !== gx && gx.raises(Ex) && Fx.setNametagOffset(xx, gx.rise)
          },
          Mx = new jo({
            getLocalHookPosition: () => {
              const xx = Jx.getLocalHook();
              return null !== xx && Fx.checkValid(xx) ? Fx.kG(xx) : null
            },
            playParticles: xx => {
              Fx.playParticleEffect(xx)
            },
            vibrate: xx => {
              ix.g.play("fishBite", xx)
            },
            now: () => performance.now()
          }),
          Jx = new po({
            getLineOwner: xx => Fx.checkValid(xx) ? Fx.getLineOwner(xx) : null,
            isLocalPlayer: xx => Fx.isLocalPlayer(xx),
            getHookPosition: xx => {
              const [Ex, , Hx] = Fx.kG(xx);
              return [Ex, Hx]
            },
            isHushWaiting: () => {
              var xx;
              return "waiting" === (null === (xx = Bx.hushWait.getSnapshot()) || void 0 === xx ? void 0 : xx.phase)
            },
            onCastLanded: (xx, Ex) => {
              Bx.tideCharts.castLanded(xx, Ex)
            },
            onLocalHookSettled: () => {
              Mx.onLocalHookSettled()
            },
            onLocalWaitEnded: xx => {
              Mx.onLocalWaitEnded(xx)
            },
            now: () => performance.now()
          }),
          zx = new to({
            now: () => performance.now(),
            playerPosition: () => Fx.checkValid(vx) ? Fx.kG(vx) : null,
            play: (xx, Ex, Hx, Kx, rx, Bx) => Fx.playSound(vx, xx, Ex, 1, {
              Cx: Hx,
              maxHearDist: Kx,
              refDistance: rx
            }, Bx)
          }),
          Nx = new Map;
        let Cx;
        return {
          plugins: {
            lavaParticles: (0, Lx.e)(vx, (() => !zx.listsLava))
          },
          onCreate: xx => {
            Fx = xx, Xx = new bo.SkyblockEntityFacing(xx, gx ? yx : null), Bx.portalTransit.resumeArrival(null !== Hx && void 0 !== Hx ? Hx : null), (null !== Hx && void 0 !== Hx ? Hx : rx) === rx && (Cx = Wx.l.subscribe("toggleMenu", (xx => {
              "inventory|Workbench" === xx && "cross_to_hub" === Bx.quests.getTrackedQuestId() && Fx.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [Kx, rx] of Object.entries(null !== (Ex = Vx[null !== Hx && void 0 !== Hx ? Hx : ""]) && void 0 !== Ex ? Ex : {})) {
              var Ex;
              Nx.set(Kx, new Do({
                hasChunk: (Ex, Hx, Kx) => xx.isBlockInLoadedChunk(Ex, Hx, Kx),
                xG: (Ex, Hx, Kx) => xx.blockIdToBlockName(xx.getBlockId(Ex, Hx, Kx)),
                Sh: (Ex, Hx, Kx, rx) => {
                  xx.Sh(Ex, Hx, Kx, rx)
                },
                playParticles: Ex => {
                  xx.playParticleEffect(Ex)
                }
              }, rx))
            }
            Dx = (0, Ao.g)((xx => (0, QE.e)(xx) ? (0, QE.b)(xx) : null)), Bx.resolveItemName = (Ex, Hx) => {
              const Kx = xx.getItemStat(vx, Ex, "displayName");
              return Kx && "object" === typeof Kx && "translationKey" in Kx ? Hx(Kx.translationKey, (0, Tr.v)(Kx.params, So.c.shown)) : "string" === typeof Kx ? Hx(Kx) : Ex
            }, Bx.quests.notifications.onShown = xx => {
              "quest" === xx ? Fx.playSound(vx, "magicAccent1", 1, 1) : "skillLevel" === xx ? Fx.playSound(vx, "magicAccent1", 1, .6) : "landmark" === xx ? Fx.playSound(vx, "trumpetFlare", 1, .6) : "npcNote" === xx ? Fx.playSound(vx, "magicAccent2", .8, 1.1) : "started" === xx ? Fx.playSound(vx, (0, fo.i)("bigDrumSwish"), 1, 1) : Fx.playSound(vx, (0, fo.i)("rpgHandleSmallLeather"), 1, 1)
            }, Bx.forge.onPartSelected = () => {
              Fx.playSound(vx, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, Bx.forge.onOpened = () => {
              ! function(xx) {
                xx.preloadSounds(To(4, !0).map((xx => xx.sound)))
              }(xx)
            }, Bx.forge.onForgeStarted = (Ex, Hx, Kx) => function(xx, Ex, Hx, Kx, rx) {
              const vx = [],
                Bx = [],
                ox = Hx => {
                  const Kx = xx.playSound(Ex, Hx.PP ? (0, fo.i)(Hx.sound) : Hx.sound, Hx.volume, Hx.rate);
                  Kx && (Bx.push(Kx), void 0 !== Hx.cutAfter && vx.push(setTimeout((() => {
                    Kx.fade(Kx.getVolume(), 0, 300)
                  }), Hx.cutAfter)))
                };
              for (const fx of To(Hx, Kx)) rx ? vx.push(setTimeout((() => {
                ox(fx)
              }), Math.max(0, fx.beat - fx.lead / fx.rate))) : fx.beat !== lH && "magicAccent2" !== fx.sound && "trumpetFlare" !== fx.sound || ox(fx);
              return () => {
                for (const xx of vx) clearTimeout(xx);
                for (const xx of Bx) xx.fade(xx.getVolume(), 0, 120)
              }
            }(xx, vx, Ex, Hx, Kx), Bx.smuggler.onBought = () => {
              (0, uo.c)(Fx, vx)
            }, Bx.compass.register(new jx(Bx.map, !0)), Bx.compass.register(new jx(Bx.map, !1)), Bx.compass.register(new Sx(Bx.map)), Bx.compass.register(new dx((() => Bx.quests.getSnapshot().compassTarget)));
            for (const Hx of ["enemy", "npc"]) Bx.compass.register(new Yx(Bx.map, Hx, (Ex => xx.checkValid(Ex) ? xx.kG(Ex) : void 0), (Ex => xx.isAlive(Ex))))
          },
          onAfterRender: (xx, Ex) => {
            const Hx = Fx.checkValid(vx) ? Fx.kG(vx) : null;
            Bx.navigation.afterRender(Hx, performance.now(), Ex), Bx.glowtide.afterRender(Hx, Ex.cameraHeading), Bx.tideCharts.afterRender(Hx), Jx.afterRender()
          },
          onClose: () => {
            var xx, Ex, Hx, Kx, rx, vx, Tx, hx, Zx, jx, Yx, Sx, dx, tx, Ax;
            Cx && Wx.l.unsubscribe(Cx), null === (xx = Dx) || void 0 === xx || xx(), zx.dispose(), null === (Ex = Xx) || void 0 === Ex || Ex.dispose(), Jx.dispose(), Bx.dispose(), null === (Hx = ox) || void 0 === Hx || Hx(), null === (Kx = fx) || void 0 === Kx || Kx(), null === (rx = cx) || void 0 === rx || rx(), null === (vx = px) || void 0 === vx || vx(), null === (Tx = Px) || void 0 === Tx || Tx(), null === (hx = Gx) || void 0 === hx || hx(), null === (Zx = undefined) || void 0 === Zx || Zx(), null === (jx = ux) || void 0 === jx || jx(), null === (Yx = ax) || void 0 === Yx || Yx(), null === (Sx = Rx) || void 0 === Sx || Sx(), null === (dx = bx) || void 0 === dx || dx(), null === (tx = undefined) || void 0 === tx || tx(), null === (Ax = nx) || void 0 === Ax || Ax()
          },
          onPlayerChangeBlock: (xx, Ex, Kx, rx, ox, fx) => {
            if (xx === vx && "Air" === fx) {
              const xx = Fx.getClientOption(vx, "creative");
              Bx.skills.predictBlock([Ex, Kx, rx], ox, xx);
              const fx = function(xx, Ex) {
                  if ("hub" === Ex || "farming_1" === Ex || "mining_1" === Ex) return !Ux.has(xx) || "hub" !== Ex && "mining_1" !== Ex ? Object.hasOwn(lx, xx) ? lx[xx] : void 0 : Ix
                }(ox, Hx),
                cx = ("hub" === Hx || "mining_1" === Hx) && (hx.pd.some((xx => xx === ox)) || Object.hasOwn(kx, ox) || "mining_1" === Hx && "Block of Coal" === ox);
              xx || void 0 === fx && !cx || Fx.Sh(Ex, Kx, rx, null !== fx && void 0 !== fx ? fx : Ix)
            }
          },
          onPlayerAttackEntity: (xx, Ex) => {
            if (xx !== vx || "Player" !== Fx.getEntityType(Ex)) return;
            const [Hx, Kx, rx] = Fx.kG(Ex);
            Fx.burstParticlePreset("critical", [Hx, Kx + 1, rx], 10)
          },
          onChangeBlockFail: xx => {
            for (const {
                yE: Ex
              }
              of xx) Bx.skills.rejectBlock(Ex)
          },
          onReceivedMessageFromServer: (xx, Ex) => {
            if ("skyblockGatedPortal" === xx) {
              var Hx;
              const [xx, Kx] = Ex;
              return void(null === (Hx = Nx.get(xx)) || void 0 === Hx || Hx.Lp(Kx))
            }
            if ("skyblockDailyReward" === xx) return void Bx.dailyReward.Lp(Ex);
            if ("skyblockMailbox" === xx) return void Bx.mailbox.Lp(Ex);
            if ("skyblockPortalTransit" === xx) return void Bx.portalTransit.Lp(Ex);
            if ("skyblockLava" === xx) return void zx.Lp(Ex);
            if ("skyblockForge" === xx) return void Bx.forge.Lp(Ex);
            if ("skyblockMagmaward" === xx) return void Bx.magmaward.Lp(Ex);
            if ("skyblockGlowtide" === xx) return void Bx.glowtide.Lp(Ex);
            if ("skyblockGlowMeter" === xx) return void Bx.glowMeter.Lp(Ex);
            if ("skyblockHushWait" === xx) return void Bx.hushWait.Lp(Ex);
            if ("skyblockPassage" === xx) {
              const xx = Ex;
              return Bx.passage.Lp(xx), Bx.reachLog.receivePassagePhase(xx.passagePhase), Rx ??= (0, tx.x)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: Bx.passage.show
              }), void Bx.keepersChair.receivePassage({
                keepersChairPassagePhase: xx.passagePhase,
                keepersChairPassageNextPhase: xx.passageNextPhase,
                keepersChairPassageTurnsInMs: xx.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === xx) {
              const xx = Ex;
              return Bx.tideCharts.Lp(xx), void(xx.tideCharts.length > 0 && (bx ??= (0, tx.x)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: Bx.tideCharts.show
              })))
            }
            if (xx === ex.u) {
              var Kx;
              const {
                hookId: xx,
                waiting: Hx
              } = Ex;
              return void Jx.hookWaiting(xx, null !== (Kx = null === Hx || void 0 === Hx ? void 0 : Hx.remainingMs) && void 0 !== Kx ? Kx : null)
            }
            if ("skyblockBiteTell" === xx) return void Mx.receiveTell(Ex);
            if ("skyblockSmuggler" === xx) return void Bx.smuggler.Lp(Ex);
            if ("skyblockKeepersChair" === xx) return Bx.keepersChair.Lp(Ex), void Bx.lampLight.setAtChair(Bx.keepersChair.isAtChair());
            if ("skyblockLampLight" === xx) {
              const xx = Ex;
              var rx;
              if (Bx.lampLight.Lp(xx), xx.lampLightReleasing) ax ??= (0, tx.x)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  Bx.lampLight.setRelease(!1)
                }
              });
              else null === (rx = ax) || void 0 === rx || rx(), ax = void 0;
              return
            }
            if ("skyblockRegulars" === xx) return void Bx.regulars.Lp(Ex);
            if ("skyblockHiddenWaters" === xx) return void Bx.hiddenWaters.Lp(Ex);
            if ("skyblockReachLog" === xx) return Bx.reachLog.Lp(Ex), void(ux ??= (0, tx.x)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: PK
              },
              onClick: Bx.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === xx) {
              for (const [xx, Hx, Kx, rx] of Ex) Fx.Sh(xx, Hx, Kx, rx);
              return
            }
            if ("skyblockHud" === xx) Bx.receiveHud(Ex);
            else if ("skyblockMap" === xx) Bx.map.Lp(Ex);
            else if (xx === mx.d) Bx.skills.Lp(Ex);
            else if (xx === wx && "dialogue" === Ex.kind) Bx.dialogue.Lp(Ex);
            else if (xx === wx) Bx.quests.Lp(Ex);
            else if ("skyblockDungeons" === xx) Bx.dungeons.Lp(Ex);
            else if ("sbCollections" === xx) Bx.collections.Lp(Ex);
            else if ("skyblockQuestGraph" === xx) Bx.questGraph.Lp(Ex);
            else {
              if ("skyblockAutographs" !== xx) return;
              Bx.autographs.Lp(Ex)
            }
            if (!fx && Bx.map.getSnapshot().enabled) {
              const xx = (0, tx.x)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: Bx.map.show
                }),
                Ex = (0, Ox.K)(Bx.map.show);
              fx = () => {
                xx(), Ex()
              }
            }!cx && Bx.skills.getSnapshot().enabled && (cx = (0, tx.x)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: Bx.skills.show
            })), !Gx && Bx.collections.getSnapshot().enabled && (Gx = (0, tx.x)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: Bx.collections.show
            })), !px && Bx.quests.getSnapshot().enabled && (px = (0, tx.x)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: Bx.quests.show
            })), !nx && Bx.autographs.getSnapshot().enabled && (nx = (0, tx.x)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: Bx.autographs.show
            }));
            const vx = Bx.dungeons.getSnapshot().enabled;
            var Tx;
            (cx || px || vx) && Zx !== vx && (Zx = vx, null === (Tx = Px) || void 0 === Tx || Tx(), Px = (0, tx.x)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: Fo
              },
              disabled: !vx,
              panel: !0,
              onClick: Bx.dungeons.show
            }));
            ox || (ox = (0, Ox.O)((0, Ax.createElement)(Bo, {
              controller: Bx
            }), {
              content: (0, Ax.createElement)(oo, {
                controller: Bx
              }),
              onClose: Bx.close
            }))
          },
          zp: () => {
            var xx;
            for (const Ex of Nx.values()) Ex.zp();
            zx.zp(), null === (xx = Xx) || void 0 === xx || xx.zp(), Bx.skills.zp(), Bx.quests.zp(), Bx.dailyReward.zp(), Bx.mailbox.zp(), Bx.map.zp()
          }
        }
      }
  },
  64724: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => vx,
      f: () => rx
    });
    var Kx = Hx(468);
    const rx = (0, Kx.Cb)([0, 0, -1]),
      vx = [{
        name: "S",
        bearing: (0, Kx.Cb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, Kx.Cb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: rx
      }, {
        name: "W",
        bearing: (0, Kx.Cb)([1, 0, 0])
      }]
  },
  64302: (xx, Ex, Hx) => {
    function Kx(xx, Ex, Hx) {
      const Kx = new Set,
        rx = new ResizeObserver(Hx),
        vx = () => {
          const Ex = new Set(document.querySelectorAll(xx));
          let vx = !1;
          for (const xx of Kx) Ex.has(xx) || (rx.unobserve(xx), Kx.delete(xx), vx = !0);
          for (const xx of Ex) Kx.has(xx) || (rx.observe(xx), Bx.observe(xx, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), Kx.add(xx));
          vx && Hx()
        },
        Bx = new MutationObserver((Ex => {
          Ex.some((xx => "attributes" === xx.type)) && Hx(), Ex.some((Ex => function(xx, Ex, Hx) {
            if ("childList" !== xx.type) return !1;
            for (const Kx of xx.addedNodes)
              if (Kx instanceof Element && (Kx.matches(Ex) || Kx.querySelector(Ex))) return !0;
            for (const Kx of xx.removedNodes)
              if (Kx instanceof Element)
                for (const xx of Hx)
                  if (Kx.contains(xx)) return !0;
            return !1
          }(Ex, xx, Kx))) && vx()
        }));
      Bx.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const ox of Ex) rx.observe(ox);
      return window.addEventListener("resize", Hx), vx(), Hx(), () => {
        rx.disconnect(), Bx.disconnect(), window.removeEventListener("resize", Hx)
      }
    }
    Hx.d(Ex, {
      c: () => Kx
    })
  },
  64728: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => rx,
      c: () => vx
    });
    var Kx = Hx(64724);

    function rx(xx, Ex, Hx) {
      return [100 * (Hx.mapMaxX - xx) / (Hx.mapMaxX - Hx.mapMinX), 100 * (Ex - Hx.mapMinZ) / (Hx.mapMaxZ - Hx.mapMinZ)]
    }

    function vx(xx, Ex, Hx, vx) {
      const [Bx, ox] = rx(xx, Ex, vx), fx = Kx.f - Hx;
      return {
        rotation: fx,
        transform: `rotate(${fx}rad) translate(-${Bx}%, -${ox}%)`
      }
    }
  },
  11604: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => ox,
      g: () => fx
    });
    var Kx = Hx(25),
      rx = Hx(1646),
      vx = Hx(113);
    const Bx = {
      blockMined: {
        pattern: [18],
        priority: 1,
        minGapMs: 120
      },
      hitLanded: {
        pattern: [20],
        priority: 2,
        minGapMs: 80
      },
      damageTaken: {
        pattern: [45],
        priority: 3,
        minGapMs: 250
      },
      fishBite: {
        pattern: null,
        priority: 3,
        minGapMs: 0
      },
      death: {
        pattern: [60, 70, 120],
        priority: 4,
        minGapMs: 0
      },
      lockReady: {
        pattern: [8],
        priority: 2,
        minGapMs: 0
      },
      lockLocked: {
        pattern: [15, 50, 15],
        priority: 2,
        minGapMs: 0
      },
      autorunLedgeStop: {
        pattern: [40],
        priority: 3,
        minGapMs: 0
      },
      badgePickedUp: {
        pattern: [10],
        priority: 1,
        minGapMs: 0
      }
    };

    function ox() {
      return (0, vx.isMobile)() && "function" === typeof navigator.vibrate
    }
    const fx = new class {
      constructor(xx) {
        this.deps = xx, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(xx, Ex) {
        var Hx;
        if (!this.deps.enabled()) return;
        const Kx = Bx[xx],
          rx = null !== Ex && void 0 !== Ex ? Ex : Kx.pattern;
        if (null === rx) return void console.warn("No vibration pattern for", xx);
        const vx = this.deps.now();
        vx - this.lastAnyAt < 40 && Kx.priority < this.playingPriority || vx - (null !== (Hx = this.lastAt.get(xx)) && void 0 !== Hx ? Hx : -1 / 0) < Kx.minGapMs || vx < this.playingUntil && Kx.priority < this.playingPriority || (this.lastAt.set(xx, vx), this.lastAnyAt = vx, this.playingUntil = vx + rx.reduce(((xx, Ex) => xx + Ex), 0), this.playingPriority = Kx.priority, this.deps.vibrate(rx))
      }
    }({
      vibrate: xx => {
        navigator.vibrate([...xx])
      },
      now: () => performance.now(),
      enabled: () => ox() && Kx.d.get("isTouchScreen") && Kx.d.get("clientEscMenuOptions").vibration && !(0, rx.e)()
    })
  },
  40256: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => rx,
      i: () => vx
    });
    var Kx = Hx(76);
    class rx {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(xx) {
        if (xx !== this.value) {
          this.value = xx;
          for (const xx of this.listeners) xx()
        }
      }
      claim(xx) {
        return this.set(xx), () => {
          this.value === xx && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
    }

    function vx(xx) {
      const [Ex, Hx] = (0, Kx.useState)((() => xx.get()));
      return (0, Kx.useEffect)((() => (Hx(xx.get()), xx.subscribe((() => {
        Hx(xx.get())
      })))), [xx]), Ex
    }
  },
  43533: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Zx
    });
    var Kx = Hx(873),
      rx = Hx(43304);
    const vx = 1.2,
      Bx = {
        poseRig: "golem",
        physicsBodyDimensions: {
          width: .5,
          height: 2.5
        },
        hitBoxDimensions: {
          width: 2.2,
          height: 2.8
        },
        eyeHeight: 2.3,
        rideHeight: 2.3,
        IT: .5,
        bKx: !1
      },
      ox = {
        physicsBodyDimensions: {
          width: .5,
          height: 2.5
        },
        hitBoxDimensions: {
          width: 1.8,
          height: 2.6
        },
        eyeHeight: 2.3,
        rideHeight: 2.3,
        IT: .5,
        bKx: !1
      },
      fx = {
        physicsBodyDimensions: {
          width: Kx.f.BP,
          height: Kx.f.oP
        },
        hitBoxDimensions: {
          width: Kx.f.BP + .4,
          height: Kx.f.oP + .6
        },
        eyeHeight: Kx.f.oP * Kx.f.playerEyeToHeightRatio,
        rideHeight: Kx.f.oP - .3,
        IT: .5,
        bKx: !1
      },
      cx = {
        physicsBodyDimensions: {
          width: .5,
          height: .95
        },
        hitBoxDimensions: {
          width: 1.6,
          height: 1.1
        },
        eyeHeight: .9,
        rideHeight: .5,
        IT: .5,
        bKx: !1
      },
      Tx = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.8
        },
        hitBoxDimensions: {
          width: 1.7,
          height: 1.9
        },
        eyeHeight: 1.3,
        rideHeight: 1.3,
        IT: .5,
        bKx: !1
      },
      px = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.9
        },
        hitBoxDimensions: {
          width: 1.5,
          height: 2.1
        },
        eyeHeight: 1.9,
        rideHeight: 1,
        IT: .5,
        bKx: !1
      },
      hx = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.9
        },
        hitBoxDimensions: {
          width: 1.5,
          height: 2.4
        },
        eyeHeight: 2,
        rideHeight: 1.8,
        IT: .5,
        bKx: !1
      },
      Px = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: Kx.f.BP,
            height: Kx.f.oP
          },
          hitBoxDimensions: {
            width: Kx.f.BP + .4,
            height: Kx.f.oP + .6
          },
          eyeHeight: Kx.f.oP * Kx.f.playerEyeToHeightRatio,
          rideHeight: Kx.f.oP - .1,
          IT: rx.d.IT,
          bKx: !0
        },
        Pig: {
          poseNameRise: {
            sitting: 1.4
          },
          physicsBodyDimensions: {
            width: .5,
            height: .8
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 1.2
          },
          eyeHeight: .8,
          rideHeight: .5,
          IT: .5,
          bKx: !1
        },
        Cow: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.1
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.4
          },
          eyeHeight: 1.2,
          rideHeight: 1,
          IT: .5,
          bKx: !1
        },
        Sheep: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.1
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.3
          },
          eyeHeight: 1.2,
          rideHeight: .8,
          IT: .5,
          bKx: !1
        },
        Horse: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.9,
          rideHeight: .9,
          IT: .5,
          bKx: !1
        },
        Camel: {
          modelScale: vx,
          physicsBodyDimensions: {
            width: .6,
            height: 2.52
          },
          hitBoxDimensions: {
            width: 1.92,
            height: 2.76
          },
          eyeHeight: 2.52,
          rideHeight: 1.7999999999999998,
          IT: .5,
          bKx: !1
        },
        Slime: {
          physicsBodyDimensions: {
            width: .6,
            height: .8
          },
          hitBoxDimensions: {
            width: 1,
            height: .9
          },
          eyeHeight: .5,
          rideHeight: .5,
          IT: .5,
          bKx: !1
        },
        "Cave Golem": Bx,
        "Draugr Zombie": {
          ...fx,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": fx,
        "Frost Golem": Bx,
        "Frost Zombie": {
          ...fx,
          defaultPose: "zombie"
        },
        "Frost Skeleton": fx,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: Kx.f.BP,
            height: Kx.f.oP
          },
          hitBoxDimensions: {
            width: Kx.f.BP + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          IT: .5,
          bKx: !1
        },
        Wolf: cx,
        Bear: Tx,
        Deer: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.8,
          rideHeight: .8,
          IT: .5,
          bKx: !1
        },
        Stag: px,
        "Gold Watermelon Stag": {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.9,
          rideHeight: 1,
          IT: .5,
          bKx: !1
        },
        Gorilla: hx,
        Wildcat: {
          physicsBodyDimensions: {
            width: .5,
            height: .7
          },
          hitBoxDimensions: {
            width: 1.5,
            height: .7
          },
          eyeHeight: .55,
          rideHeight: .4,
          IT: .5,
          bKx: !1
        },
        "Draugr Huntress": fx,
        "Magma Golem": Bx,
        "Spirit Golem": Bx,
        "Spirit Wolf": cx,
        "Spirit Bear": Tx,
        "Spirit Stag": px,
        "Spirit Gorilla": hx,
        "Draugr Warper": {
          physicsBodyDimensions: {
            width: .5,
            height: 2.5
          },
          hitBoxDimensions: {
            width: .6,
            height: 3
          },
          eyeHeight: 2.4,
          rideHeight: 2.8,
          IT: .5,
          bKx: !1
        },
        "Frost Wraith": {
          poseRig: "wraith",
          physicsBodyDimensions: {
            width: .5,
            height: 2.7
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.8
          },
          eyeHeight: 2.3,
          rideHeight: 2.6,
          IT: .5,
          bKx: !1
        },
        "Draugr Reaver": {
          physicsBodyDimensions: {
            width: .5,
            height: 2.6
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.7
          },
          eyeHeight: 2.2,
          rideHeight: 2.5,
          IT: .5,
          bKx: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: Kx.f.BP,
            height: Kx.f.oP
          },
          hitBoxDimensions: {
            width: Kx.f.BP + .4,
            height: Kx.f.oP + .6
          },
          eyeHeight: Kx.f.oP * Kx.f.playerEyeToHeightRatio,
          rideHeight: Kx.f.oP - .1,
          IT: .5,
          bKx: !1
        },
        67: {
          physicsBodyDimensions: {
            width: .5,
            height: 2.5
          },
          hitBoxDimensions: {
            width: 3,
            height: 2.5
          },
          eyeHeight: 1.9,
          rideHeight: 2.5,
          IT: .5,
          bKx: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: Kx.f.BP,
            height: Kx.f.oP
          },
          hitBoxDimensions: {
            width: Kx.f.BP + .4,
            height: Kx.f.oP + .6
          },
          eyeHeight: Kx.f.oP * Kx.f.playerEyeToHeightRatio,
          rideHeight: Kx.f.oP - .1,
          IT: .5,
          bKx: !1
        },
        "Capitano Explovissimo": {
          physicsBodyDimensions: {
            width: .5,
            height: 1.8
          },
          hitBoxDimensions: {
            width: .5,
            height: 2.5
          },
          eyeHeight: 1.5,
          rideHeight: 2,
          IT: .5,
          bKx: !1
        },
        "Desert Fennec": {
          physicsBodyDimensions: {
            width: .4,
            height: .8
          },
          hitBoxDimensions: {
            width: .8,
            height: .8
          },
          eyeHeight: .65,
          rideHeight: .6,
          IT: .5,
          bKx: !1
        },
        "Armour Collector": {
          physicsBodyDimensions: {
            width: 1,
            height: 3.5
          },
          hitBoxDimensions: {
            width: 2,
            height: 3.7
          },
          eyeHeight: 3.1,
          rideHeight: 3.6,
          IT: .5,
          bKx: !1
        },
        "Furnace Knight": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.4
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 2.5
          },
          eyeHeight: 2,
          rideHeight: 2.45,
          IT: .5,
          bKx: !1
        },
        "Lil Knight": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.4
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 2.55
          },
          eyeHeight: 2,
          rideHeight: 2.5,
          IT: .5,
          bKx: !1
        },
        "Glass Gremlin": {
          physicsBodyDimensions: {
            width: .6,
            height: 2.5
          },
          hitBoxDimensions: {
            width: 1,
            height: 2.6
          },
          eyeHeight: 2.2,
          rideHeight: 2.55,
          IT: .5,
          bKx: !1
        },
        "Glass Bro": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.1
          },
          hitBoxDimensions: {
            width: 1.3,
            height: 2.2
          },
          eyeHeight: 1.8,
          rideHeight: 2.1,
          IT: .5,
          bKx: !1
        },
        "Lord Vulcan": {
          physicsBodyDimensions: {
            width: 1.2,
            height: 5.4
          },
          hitBoxDimensions: {
            width: 2.4,
            height: 5.4
          },
          eyeHeight: 4.1,
          rideHeight: 5.4,
          IT: .5,
          bKx: !1
        },
        Zombie: {
          ...fx,
          defaultPose: "zombie"
        },
        Skeleton: fx,
        Mummy: {
          ...fx,
          defaultPose: "zombie"
        },
        Scorpion: {
          physicsBodyDimensions: {
            width: 1,
            height: .9
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.4
          },
          eyeHeight: .6,
          rideHeight: .9,
          IT: .5,
          bKx: !1
        },
        Vulcanite: {
          physicsBodyDimensions: {
            width: .8,
            height: 2
          },
          hitBoxDimensions: {
            width: 1.3,
            height: 2.1
          },
          eyeHeight: 1.6,
          rideHeight: 2.1,
          IT: .5,
          bKx: !1
        },
        "Evil Tome": {
          physicsBodyDimensions: {
            width: .6,
            height: .9
          },
          hitBoxDimensions: {
            width: .9,
            height: .95
          },
          eyeHeight: .6,
          rideHeight: .95,
          IT: .5,
          bKx: !1
        },
        "Magma Toad": {
          physicsBodyDimensions: {
            width: 1,
            height: 1
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 1.15
          },
          eyeHeight: 1,
          rideHeight: 1.1,
          IT: .5,
          bKx: !1
        },
        Stalker: {
          physicsBodyDimensions: {
            width: .5,
            height: 2.6
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.9
          },
          eyeHeight: 2.4,
          rideHeight: 2.5,
          IT: .5,
          bKx: !1
        },
        Crone: {
          turnRate: 1.2,
          physicsBodyDimensions: {
            width: .6,
            height: 2.9
          },
          hitBoxDimensions: {
            width: .7,
            height: 3.2
          },
          eyeHeight: 2.7,
          rideHeight: 2.8,
          IT: .5,
          bKx: !1
        },
        "Iron Guardian": ox,
        "Gold Guardian": ox,
        "Diamond Guardian": ox,
        "Moonstone Guardian": ox,
        "Iron Goofy Golem": ox,
        "Gold Goofy Golem": ox,
        "Diamond Goofy Golem": ox,
        "Moonstone Goofy Golem": ox,
        "Tiki Terror": {
          poseRig: "tiki",
          physicsBodyDimensions: {
            width: 1,
            height: 4.3
          },
          hitBoxDimensions: {
            width: 2.4,
            height: 4.5
          },
          eyeHeight: 3.9,
          rideHeight: 4.3,
          IT: .5,
          bKx: !1
        }
      };

    function Zx(xx) {
      return Px[xx]
    }
  },
  41290: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Kx
    });
    const Kx = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  },
  40183: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => rx,
      d: () => Kx
    });
    const Kx = "skyblockSkills",
      rx = "skills_test_gym"
  },
  64761: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  64769: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  64771: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  64776: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  64784: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  64788: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  64795: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  64803: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  64807: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  64813: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  64822: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  64828: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  64831: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  64838: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);