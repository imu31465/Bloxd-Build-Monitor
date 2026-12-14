export const id = 34;
export const ids = [34, 67];
export const modules = {
  65934: (pp, op, gp) => {
    var Zp = {
      "./combat_1.png": 65936,
      "./dungeon_crumbling_crypt.png": 65940,
      "./dungeon_frozen_hollow.png": 65949,
      "./dungeon_wildwood_grove.png": 65958,
      "./dungeons.png": 65962,
      "./farming_1.png": 65970,
      "./fishing_1.png": 65977,
      "./hub.png": 65984,
      "./island.png": 65988,
      "./mining_1.png": 65992,
      "./mining_1_bridge.png": 65995,
      "./mining_1_gallery.png": 66002,
      "./mining_1_hollow.png": 66007,
      "./mining_1_village.png": 66016
    };

    function Tp(pp) {
      var op = zp(pp);
      return gp(op)
    }

    function zp(pp) {
      if (!gp.o(Zp, pp)) {
        var op = new Error("Cannot find module '" + pp + "'");
        throw op.code = "MODULE_NOT_FOUND", op
      }
      return Zp[pp]
    }
    Tp.keys = function() {
      return Object.keys(Zp)
    }, Tp.resolve = zp, pp.exports = Tp, Tp.id = 65934
  },
  41491: (pp, op, gp) => {
    gp.d(op, {
      c: () => ip,
      f: () => rp,
      h: () => jp,
      k: () => Vp,
      m: () => bp,
      n: () => dp,
      q: () => Up
    });
    var Zp = gp(38201),
      Tp = gp(4273),
      zp = gp(4281),
      Op = gp(11654),
      Dp = gp(1946),
      ap = gp(41109),
      Bp = gp(64),
      Ip = gp(79),
      lp = gp(1620);

    function bp() {
      var pp;
      return (0, Dp.h)(Tp.c, (0, Tp.C)()), (0, lp.jsx)(lp.Fragment, {
        children: null === (pp = (0, Tp.C)()) || void 0 === pp ? void 0 : pp.content
      })
    }

    function jp(pp) {
      var op;
      let {
        show: gp
      } = pp;
      (0, Dp.h)(Tp.c, (0, Tp.C)());
      const ap = null === (op = (0, Tp.C)()) || void 0 === op ? void 0 : op.menu;
      return (0, Bp.useEffect)((() => {
        var pp;
        gp || (null === ap || void 0 === ap || null === (pp = ap.onClose) || void 0 === pp || pp.call(ap), (0, zp.p)())
      }), [gp, ap]), (0, Bp.useEffect)((() => gp ? (0, Op.d)(zp.y, zp.g) : void 0), [gp]), (0, lp.jsx)(Zp.e, {
        showing: gp,
        globallyUniqueKey: "clientGameMenu",
        children: null === ap || void 0 === ap ? void 0 : ap.content
      })
    }
    const qp = new Map;

    function Cp(pp) {
      let op = qp.get(pp);
      return op || (op = new ap.d, qp.set(pp, op)), op
    }

    function ip(pp) {
      let {
        placement: op = "bottom"
      } = pp;
      const gp = (0, Bp.useRef)(null);
      return (0, Bp.useLayoutEffect)((() => Cp(op).claim(gp.current)), [op]), (0, lp.jsx)("div", {
        ref: gp,
        id: `clientGameHud-${op}`,
        style: {
          display: "contents"
        }
      })
    }

    function Up(pp) {
      return (0, ap.e)(Cp(pp))
    }

    function rp(pp) {
      let {
        children: op,
        placement: gp = "bottom"
      } = pp;
      const Zp = Up(gp);
      return Zp ? (0, Ip.createPortal)(op, Zp) : null
    }
    const dp = new ap.d;

    function Vp() {
      const pp = (0, ap.e)(dp);
      return (0, lp.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === pp ? void 0 : {
          "--top-hud-floor": `${pp}px`
        },
        children: (0, lp.jsx)(ip, {
          placement: "topCentre"
        })
      })
    }
  },
  7469: (pp, op, gp) => {
    gp.d(op, {
      e: () => ip,
      g: () => Up
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(64),
      Op = gp(1521),
      Dp = gp(7478),
      ap = gp(2552),
      Bp = gp(4239),
      Ip = gp(7482),
      lp = gp(1620);
    const bp = new WeakMap;
    let jp = 0;

    function qp(pp) {
      let op = bp.get(pp);
      return void 0 === op && (op = jp++, bp.set(pp, op)), op
    }

    function Cp(pp) {
      let {
        piece: op
      } = pp;
      return "space" === op.kind ? (0, lp.jsx)(lp.Fragment, {
        children: op.text
      }) : (0, lp.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${op.delayMs}ms`
        },
        children: (0, lp.jsx)(Dp.b, {
          text: "icon" === op.kind ? `[[${op.icon}]]` : op.text
        })
      })
    }

    function ip(pp) {
      let {
        display: op
      } = pp;
      const {
        selectedLanguage: gp
      } = (0, Op.D)(), Zp = (0, zp.useMemo)((() => (0, Ip.b)((0, Ip.d)(op).plan.pieces)), [op, gp.code]);
      return (0, lp.jsxs)("div", {
        className: Tp()("Dialogue", {
          DialogueAnimateIn: !1 !== op.animateIn
        }),
        children: [op.speakerName && (0, lp.jsx)(ap.d, {
          text: op.speakerName,
          className: "DialogueSpeaker"
        }), (0, lp.jsx)("p", {
          className: "DialogueLine",
          children: Zp.map(((pp, op) => 1 === pp.length && "space" === pp[0].kind ? pp[0].text : (0, lp.jsx)("span", {
            className: "DialogueGlue",
            children: pp.map(((pp, op) => (0, lp.jsx)(Cp, {
              piece: pp
            }, op)))
          }, op)))
        })]
      })
    }
    const Up = (0, zp.memo)((function() {
      const pp = (0, Bp.h)("dialogue");
      return (0, lp.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: pp && (0, lp.jsx)(ip, {
          display: pp
        }, qp(pp))
      })
    }))
  },
  7478: (pp, op, gp) => {
    gp.d(op, {
      b: () => Dp
    });
    var Zp = gp(64),
      Tp = gp(432),
      zp = gp(2759),
      Op = gp(1620);

    function Dp(pp) {
      let {
        text: op
      } = pp;
      const gp = [];
      let Dp = "";
      return (0, Tp.gc)(op).forEach(((pp, op) => {
        if ("string" === typeof pp || !(0, zp.e)(pp.icon)) return void(Dp += "string" === typeof pp ? pp : pp.icon);
        const Tp = Math.max(0, Dp.trimEnd().search(/\S{1,12}$/));
        gp.push((0, Op.jsxs)(Zp.Fragment, {
          children: [Dp.slice(0, Tp), (0, Op.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [Dp.slice(Tp), (0, Op.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": pp.icon,
              children: (0, Op.jsx)(zp.b, {
                itemName: pp.icon,
                amount: 0
              })
            })]
          })]
        }, op)), Dp = ""
      })), gp.push(Dp), (0, Op.jsx)(Op.Fragment, {
        children: gp
      })
    }
  },
  38201: (pp, op, gp) => {
    gp.d(op, {
      e: () => zp
    });
    var Zp = gp(6657),
      Tp = gp(6651);

    function zp(pp) {
      let {
        children: op,
        showing: gp,
        globallyUniqueKey: zp,
        alwaysMountChildren: Op = !1,
        doGameplayStartStopOnShow: Dp = !0,
        keepsMovement: ap = !1
      } = pp;
      return (0, Tp.d)(!0, gp, zp, ap), (0, Zp.e)(Dp, gp), gp || Op ? op : null
    }
  },
  11654: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp,
      d: () => Tp
    });
    let Zp = null;
    const Tp = function(pp) {
        const op = {
          cycle: pp,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Zp = op, () => {
          Zp === op && (Zp = null)
        }
      },
      zp = () => {
        var pp;
        return null !== (pp = Zp) && void 0 !== pp && pp.canCycle() ? Zp.cycle : null
      }
  },
  41189: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp,
      h: () => zp
    });
    const Zp = new WeakMap;

    function Tp(pp, op) {
      return Zp.set(pp, op), pp
    }

    function zp(pp) {
      var op;
      return null !== (op = Zp.get(pp)) && void 0 !== op ? op : null
    }
  },
  65632: (pp, op, gp) => {
    gp.d(op, {
      b: () => Zp
    });
    class Zp {
      constructor(pp, op, gp) {
        this.Zl = pp, this.beforeOpen = op, this.afterClose = gp, this.open = !1, this.Eb = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.Eb && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(pp) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(pp)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.Eb = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.Eb || (this.snapshot = this.buildSnapshot(), this.Zl(this.snapshot))
      }
    }
  },
  65323: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      SkyblockEntityFacing: () => Dp,
      needsSkyblockEntityFacing: () => Op
    });
    var Zp = gp(773),
      Tp = gp(3944),
      zp = gp(54225);

    function Op(pp, op) {
      if (pp.metaInfo === Zp.e || "Iron Guardian" === pp.type || "Gold Guardian" === pp.type) return !0;
      if ("Pig" === pp.type) return "sitting" === pp.pose;
      if ("Person" !== pp.meshKind || void 0 === pp.meshOpts) return !1;
      let gp = null === op || void 0 === op ? void 0 : op.get(pp.meshOpts);
      if (void 0 === gp) {
        var zp, Op;
        const Zp = (0, Tp.i)(pp);
        gp = !1, "pig_napoleon" === (null === Zp || void 0 === Zp || null === (zp = Zp.opts.textures) || void 0 === zp ? void 0 : zp.head) ? gp = !0 : "npc_pig_head" === (null === Zp || void 0 === Zp || null === (Op = Zp.opts.textures) || void 0 === Op ? void 0 : Op.head) && (gp = "sitting" === Zp.opts.pose || "sitting"), op && (op.size >= 256 && op.clear(), op.set(pp.meshOpts, gp))
      }
      return "sitting" === gp ? "sitting" === pp.pose : gp
    }(0, zp.e)("skyblock", ((pp, op) => {
      op.setFacingTolerance(Op(pp) ? 0 : null)
    }));
    class Dp {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = pp, this.alsoVisit = op, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = pp => {
          var op;
          const gp = this.api.getEntityInfo(pp);
          gp && (Op(gp, this.meshFacingCache) && (this.api.setFacingTolerance(pp, 0), this.nextFacing.add(pp)), null === (op = this.alsoVisit) || void 0 === op || op.call(this, pp, gp))
        }
      }
      Ll() {
        const {
          api: pp
        } = this, op = this.nextFacing;
        pp.forEachEntity(this.visit);
        for (const gp of this.facing) op.has(gp) || pp.setFacingTolerance(gp, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = op
      }
      dispose() {
        for (const pp of this.facing) this.api.setFacingTolerance(pp, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  65927: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => cD
    });
    var Zp = gp(45343);
    const Tp = "island";
    var zp = gp(65912);

    function Op(pp, op, gp) {
      const Zp = "local" === op,
        Op = pp.background,
        ap = op => Op ? (0, zp.b)(op[0] - pp.mapOrigin[0], op[2] - pp.mapOrigin[2], Op.bounds) : [50, 50],
        Bp = (pp.insideDungeon ? [] : pp.landmarks).map((pp => {
          var op, Zp;
          return {
            id: pp.id,
            name: gp(pp.visited && pp.nameKey ? null !== (op = pp.mapLabelKey) && void 0 !== op ? op : pp.nameKey : "skyblockGame:mapUnknown"),
            icon: pp.visited && null !== (Zp = pp.icon) && void 0 !== Zp ? Zp : "unknown",
            visited: pp.visited,
            current: !1,
            position: ap(pp.position),
            travelKind: "landmark",
            travelId: pp.id
          }
        })),
        Ip = pp.zones.map((op => {
          var Zp;
          return {
            id: op.id,
            name: gp(op.visited && op.nameKey ? op.nameKey : "skyblockGame:mapUnknown"),
            icon: op.visited && null !== (Zp = op.icon) && void 0 !== Zp ? Zp : "unknown",
            visited: op.visited,
            current: op.id === pp.zoneId,
            position: op.position,
            thumbnail: op.visited ? op.id : void 0,
            travelKind: "zone",
            travelId: op.id
          }
        })),
        lp = pp.insideDungeon || !Op ? [] : pp.portals.map((pp => {
          var op;
          return {
            id: pp.id,
            name: gp(null !== (op = pp.nameKey) && void 0 !== op ? op : "skyblockGame:mapUnknown"),
            icon: pp.visited ? "dungeons" === pp.destination ? "portal_orange" : "portal" : "unknown",
            visited: pp.visited,
            current: !1,
            position: ap(pp.position),
            colour: pp.colour,
            travelKind: "zone",
            travelId: pp.destination
          }
        })),
        bp = Zp ? Bp : Ip,
        jp = bp.filter((pp => pp.visited)).length,
        qp = Op ? (Op.bounds.mapMaxX - Op.bounds.mapMinX) / (Op.bounds.mapMaxZ - Op.bounds.mapMinZ) : 2,
        Cp = Op ? JSON.stringify([Op.bounds, pp.mapOrigin]) : "";
      return {
        local: Zp,
        points: bp,
        portals: Zp ? lp : [],
        progress: bp.length ? gp("skyblockGame:mapDiscovered", {
          current: String(jp),
          total: String(bp.length)
        }) : null,
        percent: bp.length ? 100 * jp / bp.length : 0,
        canTravel: [...bp, ...Zp ? lp : []].some((pp => pp.visited && !pp.current)),
        noLandmarks: Zp && !pp.insideDungeon && 0 === Bp.length,
        background: Op ? {
          imageKey: Op.imageKey,
          fallbackImageKey: pp.zoneId,
          geometryKey: Cp,
          label: gp(Op.labelKey),
          colour: Op.backgroundColour,
          ratio: qp
        } : null,
        connections: Dp(pp.zones),
        minimap: Op ? {
          imageKey: Op.imageKey,
          fallbackImageKey: pp.zoneId,
          geometryKey: Cp,
          label: gp(Op.labelKey),
          colour: Op.backgroundColour,
          caption: gp(pp.zoneId === Tp ? "skyblockGame:zoneIsland" : Op.labelKey),
          width: (Op.bounds.mapMaxX - Op.bounds.mapMinX) / Op.minimapSpan * 100 + "%",
          height: (Op.bounds.mapMaxZ - Op.bounds.mapMinZ) / Op.minimapSpan * 100 + "%",
          markers: [...Bp, ...lp]
        } : null
      }
    }

    function Dp(pp) {
      const op = new Set;
      return pp.flatMap((gp => gp.connections.flatMap((Zp => {
        const Tp = pp.find((pp => pp.id === Zp)),
          zp = [gp.id, Zp].sort().join("|");
        return !Tp || op.has(zp) ? [] : (op.add(zp), [{
          id: `${gp.id}-${Zp}`,
          start: gp.position,
          end: Tp.position,
          explored: gp.visited && Tp.visited
        }])
      }))))
    }
    var ap = gp(65632);
    class Bp extends ap.b {}
    const Ip = "skyblockMapView";
    class lp extends Bp {
      constructor(pp, op, gp) {
        let Tp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          zp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Op = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(pp, Tp, zp), this.requestTravel = op, this.translate = gp, this.now = Op, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = pp => {
          this.tab = pp, this.feedbackKey = "", this.emit()
        }, this.travel = (pp, op) => {
          if (!this.map || this.pending || this.Eb) return;
          const gp = ("zone" === pp ? this.map.zones : this.map.landmarks).find((pp => pp.id === op));
          if (gp) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in gp && !gp.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (gp.visited)
              if ("zone" === pp && op === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const gp = ++this.nextRequestId;
                this.pending = {
                  requestId: gp,
                  expiresAt: this.now() + Zp.b
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: pp,
                  mapTravelTargetId: op,
                  mapTravelRequestId: gp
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
      setTranslator(pp) {
        this.translate = pp, this.emit()
      }
      yl(pp) {
        var op;
        if (!this.Eb)
          if ("entities" !== pp.kind)
            if ("open" !== pp.kind) {
              var gp, Zp;
              if ("snapshot" === pp.kind)(null === (gp = pp.snapshot) || void 0 === gp ? void 0 : gp.zoneId) !== (null === (Zp = this.map) || void 0 === Zp ? void 0 : Zp.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = pp.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === pp.kind) {
                var Tp;
                pp.requestId === (null === (Tp = this.pending) || void 0 === Tp ? void 0 : Tp.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (pp.requestId === (null === (op = this.pending) || void 0 === op ? void 0 : op.requestId)) {
                var zp;
                this.pending = null, this.feedbackKey = null !== (zp = pp.errorKey) && void 0 !== zp ? zp : "", null === pp.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = pp.entities
      }
      Ll() {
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
          presentation: this.map ? Op(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var bp = gp(441);
    const jp = 67.5 * Math.PI / 180;

    function qp(pp, op) {
      const gp = Math.abs(pp);
      if (gp > jp || op.trackHalfWidth <= 0) return null;
      const Zp = op.trackHalfWidth,
        Tp = op.screenHalfWidth / (op.tanHalfFovX * Math.max(.5, Math.cos(op.pitch))),
        zp = Math.min(Math.atan(.6 * Zp / Tp), .75 * jp),
        Op = Tp * Math.tan(zp);
      let Dp;
      if (gp <= zp) Dp = Tp * Math.tan(gp);
      else {
        const pp = jp - zp,
          op = Math.max(0, Tp * pp / (Math.cos(zp) ** 2 * (Zp - Op)) - 1),
          ap = (gp - zp) / pp;
        Dp = Op + (Zp - Op) * (1 + op) * ap / (1 + op * ap)
      }
      return 50 + Math.sign(pp) * Dp * 50 / Zp
    }
    class Cp {
      constructor(pp, op) {
        this.map = pp, this.visited = op, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = op ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const pp = this.map.getSnapshot().map;
        return !pp || pp.insideDungeon ? [] : pp.landmarks.filter((pp => pp.visited === this.visited)).map((pp => {
          var op, gp;
          return {
            id: `landmark:${pp.id}`,
            position: pp.position,
            icon: null !== (op = pp.icon) && void 0 !== op ? op : "unknown",
            nameKey: null !== (gp = pp.nameKey) && void 0 !== gp ? gp : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class ip {
      constructor(pp, op, gp, Zp) {
        this.map = pp, this.kind = op, this.position = gp, this.alive = Zp, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = op, this.range = "enemy" === op ? 48 : 64, this.limit = 12
      }
      kS(pp) {
        if ("enemy" !== this.kind || this.alive(pp.uz)) return this.position(pp.uz)
      }
      getPoints() {
        const pp = [];
        for (const Zp of this.map.getEntities()) {
          if (Zp.kind !== this.kind || "enemy" === this.kind && !this.alive(Zp.compassEntityId)) continue;
          const Tp = this.position(Zp.compassEntityId);
          var op, gp;
          if (Tp) pp.push({
            id: `${this.kind}:${Zp.compassEntityId}`,
            uz: Zp.compassEntityId,
            kind: this.kind,
            icon: null !== (op = Zp.icon) && void 0 !== op ? op : Zp.npcSkin ? `npc_${Zp.npcSkin}` : this.kind,
            displayName: Zp.displayName,
            position: Tp,
            nameKey: null !== (gp = Zp.nameKey) && void 0 !== gp ? gp : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return pp
      }
    }
    class Up {
      constructor(pp) {
        this.map = pp, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const pp = this.map.getSnapshot().map;
        return !pp || pp.insideDungeon ? [] : pp.portals.map((pp => {
          var op;
          return {
            id: "portal:" + pp.id,
            kind: "portal",
            position: pp.position,
            nameKey: null !== (op = pp.nameKey) && void 0 !== op ? op : "skyblockGame:compassUnvisitedZone",
            icon: pp.visited ? "dungeons" === pp.destination ? "portal_orange" : "portal" : "unknown",
            colour: pp.colour
          }
        }))
      }
    }
    class rp {
      constructor(pp) {
        this.target = pp, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const pp = this.target();
        return pp ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: pp.position,
          nameKey: pp.nameKey
        }] : []
      }
    }

    function dp(pp, op, gp) {
      let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pp.position;
      const Tp = Zp[0] - op[0],
        zp = Zp[2] - op[2];
      return {
        ...pp,
        position: Zp,
        offset: bp.d.computeShortestRotation(gp, (0, bp.Db)([Tp, 0, zp])),
        distance: Math.hypot(Tp, Zp[1] - op[1], zp)
      }
    }
    let Vp;

    function vp(pp, op) {
      var gp;
      return (null === (gp = Vp) || void 0 === gp ? void 0 : gp.locale) !== op && (Vp = {
        locale: op,
        near: new Intl.NumberFormat(op, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(op, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (pp < 10 ? Vp.near : Vp.far).format(pp)
    }
    class Sp {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(pp) {
        return this.providers.set(pp.id, pp), this.refreshAt = 0, () => {
          this.providers.get(pp.id) === pp && (this.providers.delete(pp.id), this.refreshAt = 0)
        }
      }
      frame(pp, op, gp) {
        if (gp >= this.refreshAt) {
          this.refreshAt = gp + 200, this.candidates = [];
          for (const op of this.providers.values()) {
            if (!op.enabled) continue;
            const gp = op.getPoints().map((op => {
              const gp = op.position;
              return {
                point: op,
                distance: Math.hypot(gp[0] - pp[0], gp[1] - pp[1], gp[2] - pp[2])
              }
            })).filter((pp => pp.distance <= op.range)).sort(((pp, op) => pp.distance - op.distance)).slice(0, op.limit);
            for (const {
                point: pp
              }
              of gp) this.candidates.push({
              provider: op,
              point: pp
            })
          }
        }
        const Zp = [];
        for (const {
            point: Tp,
            provider: zp
          }
          of this.candidates) {
          if (!zp.enabled) continue;
          const gp = zp.kS ? zp.kS(Tp) : Tp.position;
          if (gp) {
            const zp = dp(Tp, pp, op, gp);
            Math.abs(zp.offset) <= jp && Zp.push(zp)
          }
        }
        return Zp
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var Rp = gp(4281),
      Fp = gp(64);
    const Ap = [{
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
      yp = Ap.length;

    function sp(pp) {
      return pp >= yp ? 1 : pp + 1
    }
    const Jp = "skyblockQuests",
      Lp = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      kp = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function Mp(pp) {
      let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const gp = Math.max(0, Math.floor(pp)),
        Zp = Math.floor(gp % 1e3 / 100),
        Tp = Math.floor(gp / 1e3),
        zp = Tp % 60,
        Op = Math.floor(Tp / 60),
        Dp = Op % 60,
        ap = Math.floor(Op / 60),
        Bp = pp => pp < 10 ? `0${pp}` : String(pp),
        Ip = op ? `.${Zp}` : "";
      return ap > 0 ? `${ap}:${Bp(Dp)}:${Bp(zp)}${Ip}` : `${Dp}:${Bp(zp)}${Ip}`
    }
    const np = "skyblockDevQuests",
      Xp = "none",
      mp = {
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
      Wp = "Compressed Messy Stone",
      cp = {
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
      Gp = ["Stone", "Diorite", "Andesite", "Granite"],
      wp = new Set(Gp),
      Pp = (Object.keys(cp), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const Hp = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function Yp(pp, op) {
      const gp = Math.floor(5 * pp / (2 * op + 1));
      return Math.min(4, Math.max(0, gp))
    }
    var xp = gp(812);
    var Qp = gp(41027);
    var Ep = gp(65286),
      hp = gp(4273),
      tp = gp(20),
      ep = gp(11882);
    const fp = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      Kp = 1e3;

    function Np(pp) {
      return Math.max(0, pp)
    }

    function po(pp) {
      return 1 + .01 * Np(pp)
    }

    function oo(pp) {
      return 1 + .005 * Np(pp)
    }

    function go(pp) {
      return 1 + .005 * Np(pp)
    }

    function Zo(pp) {
      return .01 * Np(pp)
    }

    function To(pp) {
      return 150 / (150 + Np(pp))
    }

    function zo(pp) {
      return 1 + .002 * Np(pp)
    }

    function Oo(pp) {
      return Math.round(10 * pp) / 10
    }

    function Do(pp, op) {
      switch (pp) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: Oo(100 * (oo(op) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: Oo(100 * (po(op) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: Oo(100 * (go(op) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: Oo(100 * Zo(op))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: Oo(100 * (1 - To(op)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: Oo(100 * (zo(op) - 1))
          }
      }
    }

    function ao(pp) {
      return "farming" === pp ? 200 : 100
    }

    function Bo(pp, op) {
      if (!Number.isSafeInteger(pp) || pp < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const gp = ao(op),
        Zp = pp => function(pp, op) {
          return ao(pp) * op * (op + 1) / 2
        }(op, pp);
      let Tp = Math.min(Kp, Math.floor((Math.sqrt(8 * pp / gp + 1) - 1) / 2));
      return Tp < Kp && Zp(Tp + 1) <= pp ? Tp++ : Zp(Tp) > pp && Tp--, {
        totalXp: pp,
        level: Tp,
        xpIntoLevel: pp - Zp(Tp),
        xpForNextLevel: Tp === Kp ? null : gp * (Tp + 1)
      }
    }
    const Io = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function bo(pp) {
      return Io.has(pp)
    }
    const jo = new Set(bp.tb);

    function qo(pp) {
      return jo.has(pp)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const Co = {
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
      io = {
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
      Uo = {
        ...io,
        ...Object.fromEntries(Object.entries(Pp).map((pp => {
          let [op, gp] = pp;
          return [op, 9 * io[gp]]
        })))
      },
      ro = {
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
      Vo = {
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
    const vo = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      So = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function Ro(pp) {
      return `rgb(${So[pp].join(", ")})`
    }

    function Fo(pp, op, gp) {
      if (!gp) return pp(op);
      const Zp = {};
      for (const [Tp, zp] of Object.entries(gp)) Zp[Tp] = "string" === typeof zp ? zp : pp(zp.translationKey);
      return pp(op, Zp)
    }
    class Ao {
      constructor(pp, op) {
        this.now = pp, this.getJournal = op, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(pp) {
        const op = yo(pp);
        if (op) this.pending.push(pp);
        else {
          const op = this.pending.findIndex(yo);
          this.pending.splice(-1 === op ? this.pending.length : op, 0, pp)
        }
        return (null === this.current || null !== this.followUp && !op) && (this.advance(), !0)
      }
      setHeld(pp) {
        return this.held = pp, !pp && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      Ll() {
        const pp = this.getJournal(),
          op = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === op ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === op || void 0 === op ? void 0 : op.kind) && pp && pp.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === op || void 0 === op ? void 0 : op.kind)) {
          const pp = this.findFollowUp(this.current);
          if ("step" !== (null === pp || void 0 === pp ? void 0 : pp.kind) || pp.questId !== op.questId || pp.step.id !== op.step.id) return this.showFollowUp(pp, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(pp, op, gp) {
        var Zp, Tp, zp, Op;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, pp, gp);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, pp);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, pp, op);
        const {
          questCompletionKind: Dp,
          questCompletionNameKey: ap
        } = this.current, Bp = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, Ip = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, lp = "step" === (null === (Zp = this.followUp) || void 0 === Zp ? void 0 : Zp.kind) ? this.followUp : null, bp = "explore" === (null === (Tp = this.followUp) || void 0 === Tp ? void 0 : Tp.kind);
        let jp;
        return jp = bp ? pp("skyblockGame:questExploreTitle") : null !== lp ? "quest" === Dp ? pp("skyblockGame:questNextQuestTitle", {
          quest: pp(lp.questNameKey)
        }) : pp("skyblockGame:questNextStepTitle") : pp("started" === Dp ? "skyblockGame:questStartedTitle" : "quest" === Dp ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? Dp : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: jp,
          name: bp ? op("skyblockGame:questExploreName") : null !== lp ? Fo(op, lp.step.nameKey, lp.step.nameParams) : Fo(op, ap, Bp),
          description: bp ? op("skyblockGame:questExploreDescription") : null === lp ? null : Fo(op, lp.step.descriptionKey, lp.step.descriptionParams),
          reward: null === this.followUp && Ip > 0 ? op("skyblockGame:questCoinRewardSuffix", {
            amount: Ip.toLocaleString(gp)
          }) : null,
          iconItem: null !== (zp = null === lp || void 0 === lp ? void 0 : lp.step.questIconItem) && void 0 !== zp ? zp : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== lp && (null === (Op = this.getJournal()) || void 0 === Op ? void 0 : Op.trackedQuestId) === lp.questId ? lp.step.nameKey : null
        }
      }
      getSkillLevelView(pp, op, gp) {
        let {
          skill: Zp,
          beforeLevel: Tp,
          level: zp
        } = pp;
        const Op = Do(Zp, Tp),
          Dp = Do(Zp, zp);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: op(`skyblockGame:${Zp}`),
          name: op("skyblockGame:skillLevelUp", {
            to: zp.toLocaleString(gp)
          }),
          description: Op.percent === Dp.percent ? null : op(`${Dp.translationKey}Change`, {
            before: Op.percent.toLocaleString(gp),
            after: Dp.percent.toLocaleString(gp)
          }),
          reward: null,
          iconItem: vo[Zp],
          accent: Ro(Zp),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(pp, op) {
        let {
          landmarkNameKey: gp
        } = pp;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: op("skyblockGame:landmarkDiscovered"),
          name: op(gp),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(pp, op, gp) {
        let {
          titleKey: Zp,
          textKey: Tp,
          params: zp = {},
          nameKeys: Op = {},
          iconItem: Dp = null
        } = pp;
        const ap = {
          ...zp
        };
        for (const [Bp, Ip] of Object.entries(Op)) ap[Bp] = op(Ip);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: op(Zp),
          name: gp(Tp, ap),
          description: null,
          reward: null,
          iconItem: Dp,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var pp;
        if (null !== this.followUp) return 5600;
        switch (null === (pp = this.current) || void 0 === pp ? void 0 : pp.questCompletionKind) {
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
      showFollowUp(pp, op) {
        null === pp || this.held ? this.advance() : (this.followUp = pp, this.token++, this.shownAt = this.now(), this.expiresAt = null !== op && void 0 !== op ? op : this.shownAt + this.durationMs())
      }
      findFollowUp(pp) {
        var op;
        const gp = this.getJournal();
        if (!gp || this.hasPendingQuestPopup() || yo(pp)) return null;
        const Zp = "started" === pp.questCompletionKind ? gp.active.some((op => op.id === pp.questCompletionQuestId)) : "quest" === pp.questCompletionKind ? gp.completed.some((op => op.id === pp.questCompletionQuestId)) : [...gp.active, ...gp.completed].some((op => op.id === pp.questCompletionQuestId && op.subquests.some((op => op.id === pp.questCompletionStepId && "completed" === op.status))));
        if (!Zp) return null;
        if ("quest" === pp.questCompletionKind && 0 === gp.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const Tp = gp.active.find((pp => pp.id === gp.trackedQuestId)),
          zp = null !== (op = null === Tp || void 0 === Tp ? void 0 : Tp.subquests.find((pp => "ready" === pp.status))) && void 0 !== op ? op : null === Tp || void 0 === Tp ? void 0 : Tp.subquests.find((pp => "active" === pp.status));
        return zp ? {
          kind: "step",
          questId: Tp.id,
          questNameKey: Tp.nameKey,
          step: zp
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((pp => !yo(pp)))
      }
      advance() {
        var pp;
        this.current = this.held ? null : null !== (pp = this.pending.shift()) && void 0 !== pp ? pp : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function yo(pp) {
      return so(pp.questCompletionKind)
    }

    function so(pp) {
      return "skillLevel" === pp || "landmark" === pp || "npcNote" === pp
    }
    var Jo = gp(65671),
      Lo = gp(65732),
      ko = gp(65469),
      Mo = gp(3961);
    const no = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function Xo(pp) {
      const op = new Mo.h(pp);
      return {
        radius: 45,
        squareness: 3,
        wobbles: no.map((pp => {
          let {
            lobes: gp,
            amount: Zp
          } = pp;
          return {
            lobes: gp[Math.floor(op.next() * gp.length)],
            amount: Zp[0] + op.next() * (Zp[1] - Zp[0]),
            phase: 2 * op.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function mo(pp) {
      let {
        radius: op,
        squareness: gp,
        wobbles: Zp,
        samples: Tp
      } = pp;
      const zp = [];
      for (let Op = 0; Op < Tp; Op++) {
        const pp = 2 * Math.PI * Op / Tp,
          Dp = Math.cos(pp),
          ap = Math.sin(pp),
          Bp = op * (Math.abs(Dp) ** gp + Math.abs(ap) ** gp) ** (-1 / gp) * Zp.reduce(((op, gp) => {
            let {
              lobes: Zp,
              amount: Tp,
              phase: zp
            } = gp;
            return op + Tp * Math.sin(Zp * pp + zp)
          }), 1);
        zp.push(`${(50+Bp*Dp).toFixed(2)} ${(50+Bp*ap).toFixed(2)}`)
      }
      return `M${zp.join("L")}Z`
    }
    var Wo = gp(4674);
    const co = ".InGameHeaderContainer, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class Go {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.Eb = !1, this.mountCompass = pp => {
          var op;
          if (null === (op = this.stopLayout) || void 0 === op || op.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !pp || this.Eb) return;
          const gp = pp.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: pp,
            track: gp,
            label: pp.querySelector(".SkyblockCompassLabel")
          }, gp.replaceChildren();
          for (let Tp = 0; Tp < 4; Tp++) {
            const pp = document.createElement("span");
            pp.className = "SkyblockCompassCardinal", gp.appendChild(pp), this.cardinals.push(pp)
          }
          const Zp = (0, ko.e)(co, [pp], this.layout);
          this.stopLayout = () => {
            Zp(), gp.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = pp => {
          this.terrain = this.Eb ? null : pp, this.render(this.frame)
        }, this.mountMinimapSearchArea = pp => {
          this.mountSearchArea("minimap", pp)
        }, this.mountMapSearchArea = pp => {
          this.mountSearchArea("map", pp)
        }, this.mountPlayer = pp => {
          this.player = this.Eb ? null : pp, this.render(this.frame)
        }, this.mountWaypoint = pp => {
          var op, gp;
          if (null === (op = this.stopWaypoint) || void 0 === op || op.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !pp || this.Eb) return;
          const Zp = pp.querySelector(".SkyblockQuestWaypointMarker");
          Zp.replaceChildren((0, Lo.c)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: pp,
            marker: Zp,
            clip: pp.querySelector(".SkyblockQuestWaypointTextClip"),
            text: pp.querySelector(".SkyblockQuestWaypointText"),
            label: pp.querySelector(".SkyblockQuestWaypointLabel"),
            distance: pp.querySelector(".SkyblockQuestWaypointDistance"),
            hint: pp.querySelector(".SkyblockQuestWaypointHint")
          };
          const Tp = () => {
              this.waypointMarkerSize = {
                width: Zp.offsetWidth,
                height: Zp.offsetHeight
              }, this.waypointInset = {
                x: Zp.offsetWidth / 2 + 8,
                top: Zp.offsetHeight + 8,
                bottom: 8
              }
            },
            zp = new ResizeObserver((() => {
              Tp(), this.render(this.frame)
            }));
          zp.observe(Zp, {
            box: "border-box"
          });
          const Op = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", Op), null === (gp = window.visualViewport) || void 0 === gp || gp.addEventListener("resize", Op), this.stopWaypoint = () => {
            var pp;
            zp.disconnect(), window.removeEventListener("resize", Op), null === (pp = window.visualViewport) || void 0 === pp || pp.removeEventListener("resize", Op)
          }, Op(), Tp(), this.render(this.frame)
        }, this.mountWaypointOrigin = pp => {
          var op;
          if (null === (op = this.stopWaypointOrigin) || void 0 === op || op.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = pp && !this.Eb ? Number(pp.dataset.notificationToken) : null, pp && !this.Eb && !(0, Wo.b)()) {
            const op = {
              nameKey: pp.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = op;
            const gp = () => {
                const gp = pp.getBoundingClientRect();
                op.x = (gp.left + gp.width / 2) / window.innerWidth * 100, op.y = (gp.top + gp.height / 2) / window.innerHeight * 100
              },
              Zp = new ResizeObserver(gp);
            Zp.observe(pp.parentElement), Zp.observe(pp), window.addEventListener("resize", gp), this.stopWaypointOrigin = () => {
              Zp.disconnect(), window.removeEventListener("resize", gp)
            }, gp()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const pp = this.compass.root,
            op = getComputedStyle(pp),
            gp = getComputedStyle(document.documentElement),
            Zp = parseFloat(gp.fontSize),
            Tp = parseFloat(op.getPropertyValue("--compass-icon-size")) * Zp,
            zp = "1" === op.getPropertyValue("--compass-fit-top").trim(),
            Op = zp ? 1 : 8,
            Dp = Array.from(document.querySelectorAll(co), (pp => {
              var op;
              return (null !== (op = pp.querySelector(".MiddleTextTop")) && void 0 !== op ? op : pp).getBoundingClientRect()
            })).filter((pp => pp.width > 0 && pp.height > 0));
          let ap = (parseFloat(gp.getPropertyValue("--notchTop")) || 0) + Op,
            Bp = "";
          if (zp) {
            const op = window.innerWidth / 2,
              gp = pp.getBoundingClientRect().height,
              zp = [ap, ...Dp.map((pp => Math.max(ap, pp.bottom + Op)))].sort(((pp, op) => pp - op));
            for (const pp of zp) {
              let zp = op - 8;
              for (const Zp of Dp) Zp.bottom + Op <= pp || Zp.top >= pp + gp + Op || (zp = Math.min(zp, Zp.right <= op ? op - Zp.right - 8 : Zp.left - op - 8));
              const Ip = 2 * zp - Tp;
              if (Ip >= 16 * Zp) {
                Bp = `${Ip}px`, ap = pp;
                break
              }
            }
          }
          pp.style.maxWidth !== Bp && (pp.style.maxWidth = Bp);
          const Ip = pp.getBoundingClientRect(),
            lp = this.compassSize.trackHalfWidth;
          if (Ip.width > 0) {
            const pp = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: pp.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * Tp / pp.width
          }
          if (!Bp)
            for (const bp of Dp) bp.right > Ip.left - 8 && bp.left < Ip.right + 8 && (ap = Math.max(ap, bp.bottom + Op));
          pp.style.top = `${ap}px`, this.compassSize.trackHalfWidth !== lp && this.render(this.frame)
        }
      }
      mountSearchArea(pp, op) {
        this.searchAreas[pp] = this.Eb ? null : op, this.render(this.frame)
      }
      render(pp) {
        if (this.Eb) return;
        if (this.frame = pp, this.compass && (wo(this.compass.root, !pp), pp)) {
          const op = this.compassSize.trackHalfWidth / 50;
          pp.compass.cardinals.forEach(((pp, gp) => {
            const Zp = this.cardinals[gp];
            Zp.textContent !== pp.name && (Zp.textContent = pp.name), wo(Zp, pp.hidden), Zp.style.translate = pp.left * op + "px"
          }));
          const gp = new Set;
          pp.compass.markers.forEach(((Zp, Tp) => {
            var zp;
            gp.add(Zp.id);
            let Op = this.markers.get(Zp.id);
            Op || (Op = document.createElement("span"), Op.className = "SkyblockCompassMarker", this.markers.set(Zp.id, Op), this.compass.track.appendChild(Op)), Op.dataset.icon !== Zp.icon && (Op.dataset.icon = Zp.icon, Op.replaceChildren((0, Lo.c)(Zp.icon))), Op.style.color = null !== (zp = Zp.colour) && void 0 !== zp ? zp : "", Op.style.translate = Zp.left * op + "px", Op.style.zIndex = String(pp.compass.markers.length - Tp), Op.title !== Zp.name && (Op.title = Zp.name)
          }));
          for (const [pp, Zp] of this.markers) gp.has(pp) || (Zp.remove(), this.markers.delete(pp));
          this.compass.label.textContent !== pp.compass.label && (this.compass.label.textContent = pp.compass.label)
        }
        this.terrain && (wo(this.terrain, !(null !== pp && void 0 !== pp && pp.minimap)), null !== pp && void 0 !== pp && pp.minimap && (this.terrain.style.transform = pp.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", pp.minimap.iconRotation)));
        const op = null === pp || void 0 === pp ? void 0 : pp.searchArea;
        for (const gp of [this.searchAreas.minimap, this.searchAreas.map])
          if (gp && (wo(gp, !op), op)) {
            if (this.searchAreaPath.seed !== op.shapeSeed && (this.searchAreaPath = {
                seed: op.shapeSeed,
                d: mo(Xo(op.shapeSeed))
              }), gp.dataset.shapeSeed !== op.shapeSeed) {
              gp.dataset.shapeSeed = op.shapeSeed;
              for (const pp of gp.querySelectorAll("path")) pp.setAttribute("d", this.searchAreaPath.d)
            }
            gp.style.left = `${op.left}%`, gp.style.top = `${op.top}%`, gp.style.width = `${op.width}%`, gp.style.height = `${op.height}%`
          } if (this.player && (wo(this.player, !(null !== pp && void 0 !== pp && pp.player) || pp.player.hidden), null !== pp && void 0 !== pp && pp.player && (this.player.style.left = `${pp.player.left}%`, this.player.style.top = `${pp.player.top}%`, this.player.style.setProperty("--map-player-rotation", pp.player.rotation))), this.waypoint) {
          const {
            root: op,
            marker: gp,
            clip: Zp,
            text: Tp,
            label: zp,
            distance: Op,
            hint: Dp
          } = this.waypoint, ap = !(null !== pp && void 0 !== pp && pp.waypoint) || null !== pp.waypoint.popupToken && pp.waypoint.popupToken !== this.waypointOriginToken;
          wo(op, ap);
          let Bp = 1;
          const Ip = this.waypointLaunch;
          if (!ap && Ip && pp.waypoint.nameKey === Ip.nameKey) {
            const pp = performance.now();
            Ip.startedAt ??= pp, Bp = Math.min(1, Math.max(0, (pp - Ip.startedAt - 450) / 1e3)), gp.style.opacity = String(Math.min(1, (pp - Ip.startedAt) / 150)), 1 === Bp && (this.waypointLaunch = null)
          } else gp.style.opacity = "", Ip && null !== Ip.startedAt && (this.waypointLaunch = null);
          if (op.classList.toggle("Launching", Bp < 1), null !== pp && void 0 !== pp && pp.waypoint) {
            const op = this.waypointInset,
              ap = "quest_talk" === pp.waypoint.markerIcon ? function(pp, op, gp) {
                if (!pp.text || null === pp.blockHeight || 0 === pp.nearness) return pp;
                const Zp = pp.blockHeight / 100 * gp.height,
                  Tp = -pp.nearness * (Po * Zp + op.width / 2),
                  zp = pp.nearness * (Ho * Zp + op.height / 2);
                return {
                  ...pp,
                  text: {
                    x: pp.text.x + Tp / gp.width * 100,
                    y: pp.text.y + zp / gp.height * 100
                  }
                }
              }(pp.waypoint, this.waypointMarkerSize, this.viewport) : pp.waypoint,
              lp = (0, Jo.b)(ap, op, this.viewport),
              bp = Bp * Bp * (3 - 2 * Bp),
              jp = Bp < 1 ? Ip.x + (lp.x - Ip.x) * bp : lp.x,
              qp = Bp < 1 ? Ip.y + (lp.y - Ip.y) * bp : lp.y;
            gp.style.translate = `${jp}vw ${qp}vh`, Zp.style.clipPath = `inset(${op.top}px ${op.x}px ${op.bottom}px)`, wo(Tp, Bp < 1 || !pp.waypoint.text), Tp.style.opacity = String(1 - pp.waypoint.nearness), pp.waypoint.text && (Tp.style.translate = `${pp.waypoint.text.x}vw ${pp.waypoint.text.y}vh`), zp.textContent !== pp.waypoint.name && (zp.textContent = pp.waypoint.name), this.markerIcon !== pp.waypoint.markerIcon && (this.markerIcon = pp.waypoint.markerIcon, gp.replaceChildren((0, Lo.c)(this.markerIcon))), Op.textContent !== pp.waypoint.distance && (Op.textContent = pp.waypoint.distance), wo(Dp, null === pp.waypoint.hint), null !== pp.waypoint.hint && Dp.textContent !== pp.waypoint.hint && (Dp.textContent = pp.waypoint.hint)
          }
        }
      }
      dispose() {
        var pp, op;
        this.mountWaypointOrigin(null), this.render(null), null === (pp = this.stopLayout) || void 0 === pp || pp.call(this), this.stopLayout = null, null === (op = this.stopWaypoint) || void 0 === op || op.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.Eb = !0
      }
    }

    function wo(pp, op) {
      pp.hidden !== op && (pp.hidden = op)
    }
    const Po = .55,
      Ho = .6;
    var uo = gp(65903);
    const Yo = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class xo {
      constructor(pp, op, gp, Zp) {
        this.map = pp, this.quests = op, this.compass = gp, this.display = new Go, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.Eb = !1, this.snapshot = null, this.texts = new Map, this.translate = Zp
      }
      setTranslator(pp, op) {
        this.translate = pp, this.locale = op, this.metresFormat = new Intl.NumberFormat(op), this.texts.clear()
      }
      translateCached(pp, op) {
        const gp = void 0 === op ? pp : `${pp} ${op}`;
        let Zp = this.texts.get(gp);
        return void 0 === Zp && (this.texts.size >= 500 && this.texts.clear(), Zp = this.translate(pp, void 0 === op ? void 0 : {
          distance: op
        }), this.texts.set(gp, Zp)), Zp
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(pp, op, gp) {
        if (this.Eb) return;
        if (!pp) return this.snapshot = null, void this.display.render(null);
        const Zp = this.map.getSnapshot().map,
          Tp = gp.cameraHeading,
          Op = {
            ...this.display.compassSize,
            tanHalfFovX: gp.tanHalfFovX,
            pitch: gp.cameraPitch
          },
          Dp = [];
        if (Zp)
          for (const zp of this.compass.frame(pp, Tp, op)) {
            const pp = qp(zp.offset, Op);
            null !== pp && Dp.push({
              ...zp,
              left: pp
            })
          }
        const ap = function(pp, op) {
            const gp = [],
              Zp = pp => "quest" === pp.kind ? pp.distance - 1 : pp.distance,
              Tp = [...pp].sort(((pp, op) => Zp(pp) - Zp(op) || pp.id.localeCompare(op.id)));
            for (const zp of Tp) {
              let pp = !1;
              if ("quest" !== zp.kind)
                for (const Zp of gp)
                  if (Math.abs(Zp.left - zp.left) < op) {
                    pp = !0;
                    break
                  } pp || gp.push(zp)
            }
            return gp
          }(Dp, this.display.compassSpacing),
          Bp = function(pp) {
            let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              gp = null;
            for (const Zp of pp) Math.abs(Zp.offset) <= op && (!gp || Zp.distance < gp.distance || Zp.distance === gp.distance && Math.abs(Zp.offset) < Math.abs(gp.offset)) && (gp = Zp);
            return gp
          }(ap),
          Ip = pp => {
            var op;
            return null !== (op = pp.displayName) && void 0 !== op ? op : this.translateCached(pp.nameKey)
          },
          lp = {
            compass: {
              markers: ap.map((pp => ({
                id: pp.id,
                icon: pp.icon,
                colour: pp.colour,
                name: Ip(pp),
                left: pp.left
              }))),
              cardinals: uo.c.map((pp => {
                let {
                  name: op,
                  bearing: gp
                } = pp;
                const Zp = qp(bp.d.computeShortestRotation(Tp, gp), Op);
                return {
                  name: op,
                  left: null !== Zp && void 0 !== Zp ? Zp : 0,
                  hidden: null === Zp
                }
              })),
              label: Bp ? `${Ip(Bp)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",vp(Bp.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== Zp && void 0 !== Zp && Zp.background) {
          const op = pp[0] - Zp.mapOrigin[0],
            gp = pp[2] - Zp.mapOrigin[2],
            {
              rotation: Op,
              transform: Dp
            } = (0, zp.d)(op, gp, Tp, Zp.background.bounds);
          lp.minimap = {
            transform: Dp,
            iconRotation: -Op + "rad"
          };
          const [ap, Bp] = (0, zp.b)(op, gp, Zp.background.bounds);
          lp.player = {
            left: ap,
            top: Bp,
            hidden: ap < 0 || Bp < 0 || ap > 100 || Bp > 100,
            rotation: -Op + "rad"
          }
        }
        const {
          waypoint: jp
        } = this.quests.getSnapshot();
        if ("search" === (null === jp || void 0 === jp ? void 0 : jp.questMarkerIcon) && null !== Zp && void 0 !== Zp && Zp.background) {
          const {
            bounds: pp
          } = Zp.background, [op, gp] = (0, zp.b)(jp.position[0] - Zp.mapOrigin[0], jp.position[2] - Zp.mapOrigin[2], pp);
          lp.searchArea = {
            left: op,
            top: gp,
            width: 6400 / (pp.mapMaxX - pp.mapMinX),
            height: 6400 / (pp.mapMaxZ - pp.mapMinZ),
            shapeSeed: jp.nameKey
          }
        }
        const Cp = this.quests.getNotificationSnapshot(),
          ip = "completion" === (null === Cp || void 0 === Cp ? void 0 : Cp.phase) && !so(Cp.kind);
        if (jp && !ip) {
          const op = Math.hypot(...jp.position.map(((op, gp) => op - pp[gp]))),
            Zp = Math.round(op),
            Tp = "talk" === jp.questMarkerIcon ? Math.min(1, Math.max(0, (10 - op) / 5)) : 0,
            zp = gp.projectWorldPosToViewport(jp.position),
            Op = zp && gp.projectWorldPosToViewport([jp.position[0], jp.position[1] - 1, jp.position[2]]);
          lp.waypoint = {
            ...gp.projectWorldPosToScreenPos(jp.position),
            text: zp,
            nearness: Tp * Tp * (3 - 2 * Tp),
            blockHeight: zp && Op ? Op.y - zp.y : null,
            name: this.translateCached(jp.nameKey),
            nameKey: jp.nameKey,
            markerIcon: jp.questMarkerIcon ? Yo[jp.questMarkerIcon] : "quest",
            popupToken: (null === Cp || void 0 === Cp ? void 0 : Cp.waypointNameKey) === jp.nameKey ? Cp.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(Zp)),
            hint: "search" === jp.questMarkerIcon && Math.hypot(jp.position[0] - pp[0], jp.position[2] - pp[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = lp, this.display.render(lp)
      }
      dispose() {
        this.Eb = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const Qo = "skyblockSkillsView";
    class Eo extends Bp {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          gp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pp => pp,
          Zp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          Tp = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : pp => pp;
        super(pp, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = op, this.translate = gp, this.locale = Zp, this.itemName = Tp, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = pp => {
          this.selected = pp, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(pp, op, gp) {
        this.translate = pp, op !== this.locale && (this.numberFormat = new Intl.NumberFormat(op)), this.locale = op, this.itemName = gp, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(pp) {
        let op = this.skillText.get(pp);
        return op || (op = {
          label: this.translate(`skyblockGame:${pp}`),
          description: this.translate(`skyblockGame:${pp}Description`)
        }, this.skillText.set(pp, op)), op
      }
      sources(pp) {
        if ("mining" === pp || "fishing" === pp) return this.buildSources(pp);
        let op = this.sourceText.get(pp);
        return op || (op = this.buildSources(pp), this.sourceText.set(pp, op)), op
      }
      buildSources(pp) {
        const op = this.translate;
        return "exploration" === pp ? [op("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), op("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === pp ? [op("skyblockGame:logSource", {
          xp: this.number(Co["Maple Log"])
        })] : "combat" === pp ? [op("skyblockGame:creatureKillSource"), op("skyblockGame:noEnvironmentalXp")] : "farming" === pp ? [op("skyblockGame:cropSource", {
          xp: this.number(ro["Wheat|FreshlyGrown"])
        }), op("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), op("skyblockGame:noYoungCropXp")] : Object.entries("mining" === pp ? Uo : Vo).map((pp => {
          let [gp, Zp] = pp;
          return op("skyblockGame:itemXpSource", {
            item: this.itemName(gp),
            xp: this.number(Zp)
          })
        }))
      }
      number(pp) {
        return this.numberFormat.format(pp)
      }
      benefit(pp, op) {
        const gp = Do(pp, op);
        return this.translate(gp.translationKey, {
          bonus: this.number(gp.percent)
        })
      }
      yl(pp) {
        if (!this.Eb) {
          if ("snapshot" === pp.kind) this.progress = pp.progress, this.pending.clear(), this.recent = null;
          else if ("award" === pp.kind && this.progress) {
            const {
              award: op
            } = pp;
            this.progress = {
              ...this.progress,
              [op.skill]: op.after
            };
            for (const [pp, Zp] of this.pending) Zp.skill === op.skill && this.pending.delete(pp);
            const gp = op.after.level > op.before.level;
            this.recordGain(op.skill, op.amount, gp ? ++this.nextLevelUpToken : null), gp && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: op.skill,
              beforeLevel: op.before.level,
              level: op.after.level
            })
          } else {
            if ("rejectBlock" === pp.kind) return void this.rejectBlock(pp.position);
            if ("open" === pp.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(pp, op, gp) {
        if (!this.progress || this.Eb || gp) return;
        const Zp = function(pp, op) {
          const gp = pp.split("|")[0];
          return "Air" === op || op === `Barkless ${pp}` ? Object.hasOwn(Co, gp) ? {
            skill: "foraging",
            amount: Co[gp]
          } : "Air" !== op ? null : Object.hasOwn(Uo, pp) ? {
            skill: "mining",
            amount: Uo[pp]
          } : bo(pp) ? {
            skill: "farming",
            amount: 10
          } : qo(pp) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(ro, pp) ? {
            skill: "farming",
            amount: ro[pp]
          } : Object.hasOwn(cp, pp) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(op, "Air");
        if (!Zp) return;
        const Tp = pp.join(",");
        if (this.pending.has(Tp)) return;
        const zp = this.predictedProgress(Zp.skill).totalXp + Zp.amount;
        Number.isSafeInteger(zp) && (this.pending.set(Tp, {
          ...Zp,
          expires: this.now() + 2e3
        }), this.recordGain(Zp.skill, 0), this.emit())
      }
      rejectBlock(pp) {
        this.pending.delete(pp.join(",")) && this.emit()
      }
      Ll() {
        if (this.Eb) return;
        let pp = !1;
        for (const [op, gp] of this.pending) gp.expires <= this.now() && (this.pending.delete(op), pp = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, pp = !0), pp && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(pp, op) {
        var gp, Zp;
        let Tp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const zp = (null === (gp = this.recent) || void 0 === gp ? void 0 : gp.skill) === pp && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          Op = (null === (Zp = this.recent) || void 0 === Zp ? void 0 : Zp.skill) === pp && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: pp,
          confirmed: zp + op,
          expires: this.now() + 3e3,
          levelUpToken: null !== Tp && void 0 !== Tp ? Tp : Op
        }
      }
      pendingXp(pp) {
        let op = 0;
        for (const gp of this.pending.values()) gp.skill === pp && (op += gp.amount);
        return op
      }
      predictedProgress(pp) {
        const op = this.progress[pp],
          gp = this.pendingXp(pp);
        return gp ? Bo(op.totalXp + gp, pp) : op
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var pp, op, gp;
        const Zp = this.progress ? fp.map((pp => {
            const op = this.predictedProgress(pp);
            return {
              ...this.text(pp),
              icon: vo[pp],
              benefit: this.benefit(pp, op.level),
              sources: this.sources(pp),
              id: pp,
              selected: pp === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(op.level)
              }),
              xp: null === op.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(op.xpIntoLevel),
                target: this.number(op.xpForNextLevel)
              }),
              percent: null === op.xpForNextLevel ? 100 : Math.min(100, op.xpIntoLevel / op.xpForNextLevel * 100)
            }
          })) : [],
          Tp = Zp.find((pp => {
            var op;
            return pp.id === (null === (op = this.recent) || void 0 === op ? void 0 : op.skill)
          })),
          zp = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: Zp,
          detail: null !== (pp = Zp.find((pp => pp.selected))) && void 0 !== pp ? pp : null,
          overallLevel: this.progress ? fp.reduce(((pp, op) => pp + this.predictedProgress(op).level), 0) : null,
          hud: Tp && zp > 0 ? {
            skill: Tp,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(zp)
            }),
            levelUpToken: null !== (op = null === (gp = this.recent) || void 0 === gp ? void 0 : gp.levelUpToken) && void 0 !== op ? op : null,
            colour: Ro(Tp.id)
          } : null
        }
      }
    }
    const ho = Math.max(1600, 600, 950) + 400,
      to = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      eo = "skyblockQuestsView",
      fo = "skyblockQuestNotificationView";
    class Ko extends Bp {
      constructor(pp, op, gp) {
        let Tp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          zp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          Op = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          Dp = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(pp, Tp, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = op, this.translate = gp, this.now = zp, this.locale = Op, this.publishNotification = Dp, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var pp, op;
          this.selected = null !== (pp = null === (op = this.authoritative) || void 0 === op ? void 0 : op.trackedQuestId) && void 0 !== pp ? pp : null, this.show()
        }, this.select = pp => {
          this.selected = pp, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const pp = this.snapshot.detail;
          !this.Eb && null !== pp && void 0 !== pp && pp.canTrack && (this.trackReplyDeadline = this.now() + Zp.b, this.requestTracking(pp.id), this.emit())
        }, this.viewDialogue = () => {
          const pp = this.snapshot.detail;
          var op;
          pp && (null === (op = this.onViewDialogue) || void 0 === op || op.call(this, pp.id))
        }, this.notifications = new Ao(zp, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var pp, op;
        return null !== (pp = null === (op = this.authoritative) || void 0 === op ? void 0 : op.trackedQuestId) && void 0 !== pp ? pp : null
      }
      notify(pp) {
        !this.Eb && this.notifications.enqueue(pp) && this.emitNotification()
      }
      setNotificationsHeld(pp) {
        (this.notifications.setHeld(pp) || pp) && this.emitNotification()
      }
      Ll() {
        var pp, op;
        if (this.Eb) return;
        this.notifications.Ll() && this.emitNotification();
        let gp = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, gp = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, gp = !0);
        const Zp = No(this.authoritative);
        null !== Zp && void 0 !== Zp && null !== (pp = Zp.questClock) && void 0 !== pp && pp.running && this.clockText(Zp) !== (null === (op = this.snapshot.tracked) || void 0 === op ? void 0 : op.clock) && (gp = !0), gp && this.emit()
      }
      setTranslator(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = pp, this.locale = op, this.emitNotification(), this.emit()
      }
      yl(pp) {
        if (!this.Eb)
          if ("completion" === pp.kind) this.notify(pp.questCompletion);
          else if ("landmark" === pp.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: pp.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === pp.kind) {
          var op, gp, Zp;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: pp.npcNoteTitleKey,
            textKey: pp.npcNoteTextKey,
            params: null !== (op = pp.npcNoteParams) && void 0 !== op ? op : {},
            nameKeys: null !== (gp = pp.npcNoteNameKeys) && void 0 !== gp ? gp : {},
            iconItem: null !== (Zp = pp.npcNoteIconItem) && void 0 !== Zp ? Zp : null
          })
        } else if ("open" === pp.kind) this.show();
        else if ("guidance" === pp.kind) this.waypoint = pp.waypoint, this.compassTarget = pp.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === pp.kind) {
          this.authoritative = pp.snapshot, this.notifications.Ll() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const op = this.trackedStepPulse;
          this.updateTrackedStepPulse(pp.snapshot), this.emit(), this.trackedStepPulse > op && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.Eb || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var pp;
        return null !== (pp = this.translateWithIcons) && void 0 !== pp ? pp : this.translate
      }
      clockText(pp) {
        const op = pp.questClock;
        if (!op) return null;
        const gp = op.elapsedMs + (op.running ? this.now() - this.receivedAt : 0);
        return void 0 === op.countdownFromMs ? Mp(gp, !1) : Mp(1e3 * Math.ceil(Math.max(0, op.countdownFromMs - gp) / 1e3), !1)
      }
      updateTrackedStepPulse(pp) {
        var op, gp, Zp;
        const Tp = No(pp);
        if (!Tp) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const zp = pp => Tp.subquests.filter((op => pp(op.status))).map((pp => pp.id)),
          Op = zp((pp => "completed" === pp || "skipped" === pp)),
          Dp = zp((pp => "locked" !== pp)),
          ap = (null === (op = this.trackedSteps) || void 0 === op ? void 0 : op.questId) === Tp.id && Tp.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (ap) {
          const pp = Op.filter((pp => !ap.finished.has(pp))),
            op = zp((pp => "active" === pp || "ready" === pp)).filter((pp => !ap.unlocked.has(pp)));
          pp.length > 0 && this.trackedStepPulse++, (pp.length > 0 || op.length > 0) && (this.trackedChange = {
            finished: new Set(pp),
            unlocked: new Set(op),
            expiresAt: this.now() + ho
          })
        } else {
          var Bp;
          this.trackedStepPulse = (null === (Bp = this.trackedSteps) || void 0 === Bp ? void 0 : Bp.questId) === Tp.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: Tp.id,
          progress: Tp.progress,
          finished: new Set([...null !== (gp = null === ap || void 0 === ap ? void 0 : ap.finished) && void 0 !== gp ? gp : [], ...Op]),
          unlocked: new Set([...null !== (Zp = null === ap || void 0 === ap ? void 0 : ap.unlocked) && void 0 !== Zp ? Zp : [], ...Dp])
        }
      }
      entry(pp, op) {
        var gp, Zp;
        const Tp = pp.id === (null === (gp = this.authoritative) || void 0 === gp ? void 0 : gp.trackedQuestId),
          zp = null !== this.trackReplyDeadline,
          Op = this.questTextTranslator(),
          Dp = pp.subquests.map((op => {
            var gp, Zp, zp, Dp, ap, Bp;
            const Ip = null !== (gp = op.handInNpcName) && void 0 !== gp ? gp : pp.giverName,
              lp = this.translate("skyblockGame:progress", {
                current: op.progress.toLocaleString(this.locale),
                target: op.target.toLocaleString(this.locale)
              }),
              bp = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: Ip ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [op.status],
              jp = "active" === op.status || "ready" === op.status;
            return {
              id: op.id,
              name: Fo(Op, op.nameKey, op.nameParams),
              description: Fo(Op, op.descriptionKey, op.descriptionParams),
              progress: lp,
              status: op.status,
              statusLabel: bp ? this.translate(bp, {
                npc: Ip
              }) : lp,
              iconItem: jp && null !== (Zp = op.questIconItem) && void 0 !== Zp ? Zp : null,
              barPercent: "active" === op.status && op.showsProgressBar ? Math.min(100, 100 * op.progress / op.target) : null,
              justFinished: Tp && null !== (zp = null === (Dp = this.trackedChange) || void 0 === Dp ? void 0 : Dp.finished.has(op.id)) && void 0 !== zp && zp,
              justUnlocked: Tp && null !== (ap = null === (Bp = this.trackedChange) || void 0 === Bp ? void 0 : Bp.unlocked.has(op.id)) && void 0 !== ap && ap
            }
          }));
        return {
          id: pp.id,
          name: Fo(Op, pp.nameKey, pp.nameParams),
          description: Fo(Op, pp.descriptionKey, pp.descriptionParams),
          progress: op ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: pp.progress.toLocaleString(this.locale),
            target: pp.target.toLocaleString(this.locale)
          }),
          completed: op,
          tracked: Tp,
          selected: pp.id === this.selected,
          canTrack: !op && !Tp && !zp,
          trackLabel: this.translate(Tp ? "skyblockGame:trackingQuest" : zp ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== pp.id,
          subquests: Dp,
          focusStep: null !== (Zp = Dp.find((pp => null !== pp.barPercent))) && void 0 !== Zp ? Zp : null,
          clock: this.clockText(pp)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var pp, op, gp, Zp, Tp, zp, Op, Dp, ap, Bp;
        const Ip = [...null !== (pp = null === (op = this.authoritative) || void 0 === op ? void 0 : op.active) && void 0 !== pp ? pp : [], ...null !== (gp = null === (Zp = this.authoritative) || void 0 === Zp ? void 0 : Zp.completed) && void 0 !== gp ? gp : []];
        var lp, bp, jp, qp;
        Ip.some((pp => pp.id === this.selected)) || (this.selected = null !== (lp = null !== (bp = null === (jp = this.authoritative) || void 0 === jp ? void 0 : jp.trackedQuestId) && void 0 !== bp ? bp : null === (qp = Ip[0]) || void 0 === qp ? void 0 : qp.id) && void 0 !== lp ? lp : null);
        const Cp = null !== (Tp = null === (zp = this.authoritative) || void 0 === zp ? void 0 : zp.active.map((pp => this.entry(pp, !1)))) && void 0 !== Tp ? Tp : [];
        Cp.sort(((pp, op) => Number(op.tracked) - Number(pp.tracked)));
        const ip = null !== (Op = null === (Dp = this.authoritative) || void 0 === Dp ? void 0 : Dp.completed.map((pp => this.entry(pp, !0)))) && void 0 !== Op ? Op : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: Cp,
          completed: ip,
          completedExpanded: this.completedExpanded,
          detail: null !== (ap = [...Cp, ...ip].find((pp => pp.selected))) && void 0 !== ap ? ap : null,
          tracked: null !== (Bp = Cp.find((pp => pp.tracked))) && void 0 !== Bp ? Bp : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function No(pp) {
      var op;
      return null !== (op = null === pp || void 0 === pp ? void 0 : pp.active.find((op => op.id === pp.trackedQuestId))) && void 0 !== op ? op : null
    }
    const pg = "skyblockDungeonsView";
    class og extends Bp {
      constructor(pp, op) {
        let gp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          Zp = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(pp, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = op, this.locale = gp, this.requestEnter = Zp, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = pp => {
          this.selected = pp, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const pp = this.pickerEntry(),
            op = null === pp || void 0 === pp ? void 0 : pp.difficulties[this.pageIndex];
          void 0 !== op && null !== op.unlockedBoss && (this.close(), this.requestEnter(pp.id, op.difficulty))
        }
      }
      setTranslator(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = pp, this.locale = op, this.emit()
      }
      yl(pp) {
        var op, gp;
        if (!this.Eb) return "open" === pp.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== pp.kind ? "snapshot" === pp.kind && (this.authoritative = pp.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (op = null === (gp = this.pickerEntry()) || void 0 === gp ? void 0 : gp.difficulties.length) && void 0 !== op ? op : 1) - 1)), null === pp.snapshot && this.open ? this.close() : this.emit()) : this.choose(pp.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(pp) {
        var op;
        const gp = null === (op = this.authoritative) || void 0 === op ? void 0 : op.dungeons.find((op => op.id === pp));
        void 0 !== gp ? this.open && this.pickerDungeonId === pp || (this.pickerDungeonId = pp, this.pageIndex = Math.max(0, gp.difficulties.findLastIndex((pp => null !== pp.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${pp}`)
      }
      turnTo(pp) {
        var op, gp;
        const Zp = null !== (op = null === (gp = this.pickerEntry()) || void 0 === gp ? void 0 : gp.difficulties.length) && void 0 !== op ? op : 0;
        pp < 0 || pp >= Zp || pp === this.pageIndex || (this.pageIndex = pp, this.emit())
      }
      pickerEntry() {
        var pp, op;
        return null !== (pp = null === (op = this.authoritative) || void 0 === op ? void 0 : op.dungeons.find((pp => pp.id === this.pickerDungeonId))) && void 0 !== pp ? pp : null
      }
      difficulty(pp) {
        const op = pp.completions > 0,
          gp = null === pp.bestMs ? null : Mp(pp.bestMs);
        return {
          difficulty: pp.difficulty,
          label: this.translate(Lp[pp.difficulty]),
          colour: kp[pp.difficulty],
          beaten: op,
          bestTime: gp,
          completions: pp.completions,
          summary: op ? [null === gp ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: gp
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: pp.completions.toLocaleString(this.locale)
          })].filter((pp => null !== pp)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(pp) {
        const op = pp.difficulties.map((pp => this.difficulty(pp))),
          gp = op.filter((pp => pp.beaten)).length;
        return {
          id: pp.id,
          name: this.translate(pp.nameKey),
          selected: pp.id === this.selected,
          beatenSummary: `${gp} / ${op.length}`,
          difficulties: op
        }
      }
      picker() {
        const pp = this.pickerEntry();
        if (null === pp || 0 === pp.difficulties.length) return null;
        const op = pp.difficulties.map(((op, gp) => {
          var Zp, Tp, zp, Op;
          const Dp = op.unlockedBoss,
            ap = null === Dp ? this.lockedHint(pp, gp) : null;
          return {
            ...this.difficulty(op),
            unlocked: null !== Dp,
            bossName: null === Dp ? null : this.translate(Dp.bossNameKey),
            bossMobType: null !== (Zp = null === Dp || void 0 === Dp ? void 0 : Dp.bossMobType) && void 0 !== Zp ? Zp : null,
            bossMobVariation: null !== (Tp = null === Dp || void 0 === Dp ? void 0 : Dp.bossMobVariation) && void 0 !== Tp ? Tp : null,
            lockedHint: null !== (zp = null === ap || void 0 === ap ? void 0 : ap.text) && void 0 !== zp ? zp : null,
            lockedHintHighlight: null !== (Op = null === ap || void 0 === ap ? void 0 : ap.highlight) && void 0 !== Op ? Op : null,
            current: gp === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(pp.nameKey),
          pages: op,
          page: op[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < op.length - 1
        }
      }
      lockedHint(pp, op) {
        var gp, Zp, Tp;
        if (0 === op && "number" === typeof pp.combatLevelLock) {
          const op = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: pp.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: op,
            colour: Ro("combat"),
            icon: vo.combat
          })
        }
        const zp = null !== (gp = null === (Zp = this.authoritative) || void 0 === Zp ? void 0 : Zp.dungeons) && void 0 !== gp ? gp : [],
          Op = op > 0 ? pp : null !== (Tp = zp[zp.indexOf(pp) - 1]) && void 0 !== Tp ? Tp : null,
          Dp = op > 0 ? pp.difficulties[op - 1] : null === Op || void 0 === Op ? void 0 : Op.difficulties[0];
        if (null === Op || void 0 === Dp) return null;
        const ap = this.translate(Op.nameKey);
        if (null === Dp.unlockedBoss) return Op === pp ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, Dp.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: ap
        }, Dp.difficulty);
        const Bp = this.translate(Dp.unlockedBoss.bossNameKey);
        return Op === pp ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: Bp
        }, Dp.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: Bp,
            dungeon: ap
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(pp, op, gp) {
        return this.hintHighlighting(pp, op, "difficulty", {
          name: this.translate(Lp[gp]),
          colour: kp[gp],
          icon: null
        })
      }
      hintHighlighting(pp, op, gp, Zp) {
        let {
          name: Tp,
          colour: zp,
          icon: Op
        } = Zp;
        const Dp = this.translate(pp, {
          ...op,
          [gp]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(pp, {
            ...op,
            [gp]: Tp
          }),
          highlight: 2 === Dp.length ? {
            before: Dp[0],
            name: Tp,
            after: Dp[1],
            colour: zp,
            icon: Op
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var pp, op, gp;
        const Zp = null !== (pp = null === (op = this.authoritative) || void 0 === op ? void 0 : op.dungeons) && void 0 !== pp ? pp : [];
        var Tp, zp;
        Zp.some((pp => pp.id === this.selected)) || (this.selected = null !== (Tp = null === (zp = Zp[0]) || void 0 === zp ? void 0 : zp.id) && void 0 !== Tp ? Tp : null);
        const Op = Zp.map((pp => this.entry(pp)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: Op,
          detail: null !== (gp = Op.find((pp => pp.selected))) && void 0 !== gp ? gp : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const gg = ["mining", "farming", "foraging", "fishing", "combat"],
      Zg = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      Tg = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function zg() {
      for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
      return op.map(((pp, op) => ({
        amount: pp,
        coins: Zg[op],
        xp: Tg[op]
      })))
    }
    const Og = zg(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      Dg = zg(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      ag = zg(50, 100, 250, 500, 1e3, 2500, 5e3),
      Bg = zg(25, 50, 100, 250, 500, 1e3),
      Ig = zg(10, 25, 50, 100, 250, 500, 1e3),
      lg = zg(1, 5, 10, 25, 50);

    function bg(pp, op) {
      return {
        id: pp,
        category: "fishing",
        item: op,
        drops: [op],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ig
      }
    }
    const jg = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: Dg
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: ag
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: ag
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: Bg
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: Bg
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: Dg
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: Og
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: Og
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: Og
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: ag
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: Dg
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: Dg
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: Dg
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: ag
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: ag
      }, bg("wheatfish", "Wheatfish"), bg("darter", "Darter"), bg("sunset_minnow", "Sunset Minnow"), bg("root_flounder", "Root Flounder"), bg("greenfin_loach", "Greenfin Loach"), bg("red_strongfish", "Red Strongfish"), bg("green_strongfish", "Green Strongfish"), bg("boomerang_fish", "Boomerang Fish"), bg("seahorse", "Seahorse"), bg("spined_stickleback", "Spined Stickleback"), bg("moon_strongfish", "Moon Strongfish"), bg("boulder_bass", "Boulder Bass"), bg("grass_snapper", "Grass Snapper"), bg("crystal_wheatfish", "Crystalized Wheatfish", lg), bg("moonstone_pupfish", "Moonstone Pupfish", lg), bg("reedglass_minnow", "Reedglass Minnow"), bg("mangrove_herring", "Mangrove Herring"), bg("mudline_perch", "Mudline Perch"), bg("coastal_mullet", "Coastal Mullet"), bg("reef_sardine", "Reef Sardine"), bg("root_perch", "Root Perch"), bg("driftwood_catfish", "Driftwood Catfish"), bg("aether_minnow", "Aether Minnow"), bg("needlefish", "Tri-Pointed Needlefish"), bg("threadfin_bream", "Threadfin Bream"), bg("mudbelly_tilapia", "Mudbelly Tilapia"), bg("rotslab_eel", "Rotslab Eel"), bg("polarflash_electron", "Polarflash Electron"), bg("mireback_carp", "Mireback Carp"), bg("blackwater_bream", "Blackwater Bream"), bg("stone_grouper", "Stone Grouper"), bg("shadeback_ray", "Shadeback Ray"), bg("glacial_silverfish", "Glacial Silverfish"), bg("hatchetfish", "Hatchetfish"), bg("moonlit_boomerang", "Moonlit Boomerang Fish"), bg("murkborne_ray", "Murkborne Ray"), bg("bamboo_catfish", "Bamboo Catfish"), bg("mossback_arapaima", "Mossback Arapaima"), bg("murk_stingray", "Murk Stingray"), bg("channel_sawfish", "Channel Sawfish"), bg("boned_sturgeon", "Boned Sturgeon"), bg("oarfish", "Oarfish"), bg("snakehead", "Snakehead", lg), bg("eldertide_leviathan", "Eldertide Leviathan", lg), bg("pithead", "Pithead"), bg("electric_eel", "Electric Eel"), bg("shadow_darter", "Shadow Darter"), bg("abyss_carp", "Abyss Carp"), bg("nomai_moray", "Nomai Moray"), bg("silver_dragonfish", "Silver Dragonfish"), bg("giant_moray", "Giant Moray"), bg("coelacanth", "Coelacanth", lg), bg("frost_herring", "Frost Herring"), bg("permafrost_halibut", "Permafrost Halibut"), bg("glacial_lanternfish", "Glacial Lanternfish"), bg("frozen_grenadier", "Frozen Grenadier"), bg("blackfin_icefish", "Blackfin Icefish"), bg("moonfish", "Moonfish"), bg("alpha_strongfish", "Alpha Moon Strongfish"), bg("deep_lanternfish", "Deepwater Lanternfish", lg), bg("pearlescent_moonfish", "Pearlescent Moonfish", lg), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: Dg
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: Bg
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: Bg
      }],
      qg = (new Map(jg.map((pp => [pp.id, pp]))), new Map),
      Cg = new Map;
    for (const GD of jg) {
      for (const [pp, op] of Object.entries(null !== (ig = GD.blocks) && void 0 !== ig ? ig : {})) {
        var ig;
        qg.set(pp, {
          collection: GD,
          amount: op
        })
      }
      for (const pp of null !== (Ug = GD.drops) && void 0 !== Ug ? Ug : []) {
        var Ug;
        Cg.set(pp, GD)
      }
    }

    function rg(pp, op) {
      let gp = 0;
      for (; gp < pp.tiers.length && op >= pp.tiers[gp].amount;) gp++;
      return gp
    }
    const dg = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function Vg(pp) {
      return dg[pp - 1]
    }
    const vg = "skyblockCollectionsView";
    class Sg extends Bp {
      constructor(pp, op) {
        let gp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          Zp = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : pp => pp;
        super(pp, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = op, this.locale = gp, this.itemName = Zp, this.counts = null, this.category = "mining", this.selected = jg[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = pp => {
          this.category = pp, this.selected = this.inCategory(pp)[0].id, this.emit()
        }, this.select = pp => {
          this.selected = pp, this.emit()
        }
      }
      setTranslator(pp, op, gp) {
        this.translate = pp, this.locale = op, this.itemName = gp, this.emit()
      }
      yl(pp) {
        if (!this.Eb)
          if ("collOpen" !== pp.kind) {
            (pp.collFull || null === this.counts) && (this.counts = new Map);
            for (const [op, gp] of pp.collCounts) this.counts.set(op, gp);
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
        var pp;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const op = this.inCategory(this.category).map((pp => this.collectionView(pp))),
          gp = jg.reduce(((pp, op) => pp + this.tierOf(op)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: gg.map((pp => this.categoryView(pp))),
          collections: op,
          detail: null !== (pp = op.find((pp => pp.selected))) && void 0 !== pp ? pp : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(gp)
          })
        }
      }
      categoryView(pp) {
        const op = this.inCategory(pp),
          gp = op.reduce(((pp, op) => pp + this.tierOf(op)), 0),
          Zp = op.reduce(((pp, op) => pp + op.tiers.length), 0);
        return {
          id: pp,
          label: this.translate(`skyblockGame:${pp}`),
          icon: vo[pp],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(gp),
            target: this.number(Zp)
          }),
          selected: pp === this.category
        }
      }
      collectionView(pp) {
        var op, gp;
        const Zp = null !== (op = this.counts.get(pp.id)) && void 0 !== op ? op : 0,
          Tp = rg(pp, Zp),
          zp = null !== (gp = pp.tiers[Tp]) && void 0 !== gp ? gp : null,
          Op = 0 === Tp ? 0 : pp.tiers[Tp - 1].amount;
        return {
          id: pp.id,
          name: this.itemName(pp.item),
          icon: pp.item,
          selected: pp.id === this.selected,
          locked: 0 === Zp,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(Zp)
          }),
          tier: 0 === Tp ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(Tp),
          percent: null === zp ? 100 : Math.min(100, (Zp - Op) / (zp.amount - Op) * 100),
          progress: null === zp ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(Zp),
            target: this.number(zp.amount)
          }),
          nextReward: null === zp ? null : this.reward(pp, zp.coins, zp.xp)
        }
      }
      reward(pp, op, gp) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(op),
          xp: this.number(gp),
          skill: this.translate(`skyblockGame:${pp.category}`)
        })
      }
      tierLabel(pp) {
        return this.translate("skyblockGame:collectionTier", {
          tier: Vg(pp)
        })
      }
      tierOf(pp) {
        var op;
        return rg(pp, null !== (op = this.counts.get(pp.id)) && void 0 !== op ? op : 0)
      }
      inCategory(pp) {
        return jg.filter((op => op.category === pp))
      }
      number(pp) {
        return pp.toLocaleString(this.locale)
      }
    }
    const Rg = "skyblockPortalTransitView",
      Fg = "skyblockPortalArrival";
    class Ag {
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.Zl = pp, this.storage = op, this.now = gp, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      yl(pp) {
        const op = {
          zoneNameKey: pp.transitZoneNameKey,
          variation: pp.transitZoneVariation,
          colour: pp.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(Fg, op), this.show("departure", op.zoneNameKey, op.colour, pp.transitDurationMs, pp.transitDurationMs + 1500, (() => {
          this.storage.removeItem(Fg)
        }))
      }
      resumeArrival(pp) {
        const op = this.storage.getItem(Fg);
        this.storage.removeItem(Fg), null === op || op.variation !== pp || this.now() - op.departedAt > 3e4 || this.show("arrival", op.zoneNameKey, op.colour, 3200, 2e4)
      }
      finishArrival(pp) {
        var op;
        "arrival" === (null === (op = this.view) || void 0 === op ? void 0 : op.phase) && this.view.token === pp && (this.clearTimer(), this.view = null, this.Zl(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(pp, op, gp, Zp, Tp, zp) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: pp,
          zoneNameKey: op,
          colour: gp,
          durationMs: Zp
        }, this.Zl(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.Zl(null), null === zp || void 0 === zp || zp()
        }), Tp)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const yg = "skyblockDailyRewardView",
      sg = "skyblockDailyRewardCoin";
    class Jg {
      constructor(pp, op, gp, Zp) {
        let Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          zp = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          Op = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          Dp = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          ap = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.Zl = pp, this.isBusy = op, this.holdQuestPopups = gp, this.onHeldCoinsChanged = Zp, this.onCoinLanded = Tp, this.onStarted = zp, this.onFinished = Op, this.onItemLanded = Dp, this.now = ap, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var pp, op;
        return null !== (pp = null === (op = this.playing) || void 0 === op ? void 0 : op.view) && void 0 !== pp ? pp : null
      }
      getHeldCoins() {
        var pp, op;
        let gp = 0;
        for (const Zp of this.held) gp += Zp.coins;
        return gp - (null !== (pp = null === (op = this.playing) || void 0 === op ? void 0 : op.released) && void 0 !== pp ? pp : 0)
      }
      yl(pp) {
        "dailyRewardClaimed" !== pp.kind ? (this.queue.push(pp), this.Ll()) : this.held.push({
          coins: pp.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      Ll() {
        const pp = this.now();
        if (null === this.playing) return this.releaseUnshown(pp), void this.startNext(pp);
        const op = this.playing,
          gp = pp - op.startedAt,
          Zp = op.view.flyingCoins,
          Tp = function(pp, op) {
            let gp = 0;
            for (; gp < op && kg(gp, op) <= pp;) gp++;
            return gp
          }(gp, Zp);
        if (Tp !== op.landed) {
          for (let pp = Tp - op.landed > 2 ? Tp - 1 : op.landed; pp < Tp; pp++) this.onCoinLanded(pp, Zp);
          op.landed = Tp, op.released = Math.round(op.view.coins * Tp / Zp), this.onHeldCoinsChanged()
        }
        for (; op.itemsLanded < op.view.items.length && 2e3 + 160 * op.itemsLanded + 630 <= gp;) this.onItemLanded(op.itemsLanded), op.itemsLanded++;
        gp >= op.view.durationMs && (this.finish(), this.startNext(pp))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.Zl(null)
      }
      startNext(pp) {
        if (0 === this.queue.length || this.isBusy()) return;
        const op = this.queue.shift();
        this.token++;
        const gp = {
          token: this.token,
          day: op.dailyRewardDay,
          coins: op.dailyRewardCoins,
          items: op.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: op.dailyRewardDay === yp ? 24 : 14
        };
        this.playing = {
          view: gp,
          startedAt: pp,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.Zl(gp), this.onStarted(gp)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.Zl(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(pp) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const op = this.held.length;
        this.held = this.held.filter((op => pp - op.receivedAt < 6e4)), this.held.length !== op && this.onHeldCoinsChanged()
      }
    }

    function Lg(pp, op) {
      return 450 + 715 * pp / (op - 1)
    }

    function kg(pp, op) {
      return Lg(pp, op) + 650
    }
    const Mg = "skyblockMailboxView";
    class ng {
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.Zl = pp, this.isBusy = op, this.onStarted = gp, this.now = Zp, this.waiting = [], this.playing = null, this.token = 0, this.itemName = pp => pp
      }
      getSnapshot() {
        var pp, op;
        return null !== (pp = null === (op = this.playing) || void 0 === op ? void 0 : op.view) && void 0 !== pp ? pp : null
      }
      setItemName(pp) {
        this.itemName = pp
      }
      yl(pp) {
        this.waiting.push(...pp.mailLetters), this.Ll()
      }
      Ll() {
        const pp = this.now();
        null !== this.playing && pp - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.Zl(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(pp)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.Zl(null)
      }
      start(pp) {
        const op = this.waiting.slice(0, 3);
        this.token++;
        const gp = {
          token: this.token,
          letters: op.map((pp => this.toView(pp))),
          more: this.waiting.length - op.length,
          durationMs: 4500 + 700 * op.length
        };
        this.waiting = [], this.playing = {
          view: gp,
          startedAt: pp
        }, this.Zl(gp), this.onStarted(gp)
      }
      toView(pp) {
        return {
          coins: pp.mailCoins,
          items: pp.mailItems.map((pp => {
            var op;
            return {
              itemName: pp.mailItemName,
              amount: pp.mailItemAmount,
              label: null !== (op = pp.mailItemLabel) && void 0 !== op ? op : this.itemName(pp.mailItemName)
            }
          })),
          reasonKey: pp.mailReasonKey,
          reasonParams: pp.mailReasonParams
        }
      }
    }
    const Xg = "skyblockQuestGraphView",
      mg = "skyblockDevQuestJump";

    function Wg(pp) {
      if (0 === pp.length) return "";
      const op = [`M ${pp[0].x} ${pp[0].y}`];
      for (let Zp = 1; Zp < pp.length - 1; Zp++) {
        const gp = pp[Zp + 1];
        op.push(`Q ${pp[Zp].x} ${pp[Zp].y} ${(pp[Zp].x+gp.x)/2} ${(pp[Zp].y+gp.y)/2}`)
      }
      const gp = pp[pp.length - 1];
      return op.push(`L ${gp.x} ${gp.y}`), op.join(" ")
    }

    function cg(pp, op) {
      return pp < op ? `${pp}|${op}` : `${op}|${pp}`
    }
    class Gg extends Bp {
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          zp = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          Op = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          Dp = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(pp, gp, Zp), this.translate = op, this.requestJump = Tp, this.requestArrive = zp, this.storage = Op, this.now = Dp, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = pp => {
          pp !== this.hoveredId && (this.hoveredId = pp, this.emit())
        }, this.jump = pp => {
          this.close(), this.requestJump(pp)
        }
      }
      yl(pp) {
        if (!this.Eb)
          if ("graph" !== pp.kind) {
            if ("jumping" === pp.kind) {
              const op = {
                questId: pp.graphQuestId,
                variation: pp.graphVariation,
                completes: pp.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(mg, op)
            }
          } else {
            const op = ++this.graphCount;
            gp.e(153).then((() => gp(9039))).then((gp => {
              let {
                default: Zp
              } = gp;
              this.Eb || op !== this.graphCount || (this.layout = function(pp, op, gp) {
                var Zp, Tp;
                const zp = new pp.graphlib.Graph;
                zp.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), zp.setDefaultEdgeLabel((() => ({})));
                const Op = new Set;
                for (const Ip of op) Op.add(Ip.graphQuestId), zp.setNode(Ip.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const Dp = gp.filter((pp => Op.has(pp.graphFromId) && Op.has(pp.graphToId) && pp.graphFromId !== pp.graphToId)),
                  ap = new Map;
                for (const Ip of [...Dp].sort(((pp, op) => Number("awaits" === pp.graphEdgeKind) - Number("awaits" === op.graphEdgeKind)))) {
                  const pp = cg(Ip.graphFromId, Ip.graphToId);
                  ap.has(pp) || (ap.set(pp, Ip), zp.setEdge(Ip.graphFromId, Ip.graphToId))
                }
                pp.layout(zp);
                const Bp = zp.graph();
                return {
                  width: Math.ceil(null !== (Zp = Bp.width) && void 0 !== Zp ? Zp : 0),
                  height: Math.ceil(null !== (Tp = Bp.height) && void 0 !== Tp ? Tp : 0),
                  nodes: op.map((pp => {
                    var op, gp;
                    const Zp = zp.node(pp.graphQuestId);
                    return {
                      node: pp,
                      left: (null !== (op = Zp.x) && void 0 !== op ? op : 0) - 95,
                      top: (null !== (gp = Zp.y) && void 0 !== gp ? gp : 0) - 26
                    }
                  })),
                  edges: Dp.map((pp => {
                    var op;
                    const gp = ap.get(cg(pp.graphFromId, pp.graphToId)),
                      Zp = null !== (op = zp.edge(gp.graphFromId, gp.graphToId).points) && void 0 !== op ? op : [];
                    return {
                      edge: pp,
                      key: `${pp.graphFromId}|${pp.graphToId}|${pp.graphEdgeKind}`,
                      path: Wg(gp.graphFromId === pp.graphFromId ? Zp : [...Zp].reverse())
                    }
                  })),
                  plans: new Map(op.map((pp => [pp.graphQuestId, new Set([pp.graphQuestId, ...pp.graphPlanIds])])))
                }
              }(Zp, pp.graphNodes, pp.graphEdges), this.show())
            })).catch((pp => {
              console.error("The quest graph could not be laid out", pp)
            }))
          }
      }
      resumeJump(pp) {
        const op = this.storage.getItem(mg);
        this.storage.removeItem(mg), null === op || op.variation !== pp || this.now() - op.departedAt > 6e4 || this.requestArrive(op.questId, op.completes)
      }
      setTranslator(pp) {
        this.translate = pp, this.emit()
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
        var pp, op;
        return null !== (pp = null === this.hoveredId || null === (op = this.layout) || void 0 === op ? void 0 : op.plans.get(this.hoveredId)) && void 0 !== pp ? pp : new Set
      }
      buildSnapshot() {
        const pp = this.layout;
        if (null === pp) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const op = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: pp.width,
          height: pp.height,
          nodes: pp.nodes.map((pp => {
            let {
              node: gp,
              left: Zp,
              top: Tp
            } = pp;
            return {
              id: gp.graphQuestId,
              name: this.translate(gp.graphNameKey),
              detail: null === gp.graphGiverName ? gp.graphZoneId : `${gp.graphGiverName} \xb7 ${gp.graphZoneId}`,
              state: gp.graphState,
              left: Zp,
              top: Tp,
              inPlan: op.has(gp.graphQuestId),
              hovered: gp.graphQuestId === this.hoveredId
            }
          })),
          edges: pp.edges.map((pp => {
            let {
              edge: gp,
              key: Zp,
              path: Tp
            } = pp;
            return {
              key: Zp,
              kind: gp.graphEdgeKind,
              path: Tp,
              inPlan: op.has(gp.graphFromId) && op.has(gp.graphToId)
            }
          })),
          planning: op.size > 0
        }
      }
    }
    var wg = gp(42082);
    const Pg = 250,
      Hg = 2150,
      ug = -2.8,
      Yg = 2.2,
      xg = -27,
      Qg = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      Eg = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      hg = Math.round(50 + 1e3 * (Eg.delay + Eg.period / 2)),
      tg = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      eg = Array.from({
        length: 26
      }, ((pp, op) => {
        const gp = 2.39996 * op,
          Zp = .5 + .618034 * op % 1 * .23,
          Tp = op % 3 !== 2;
        return {
          rune: Tp ? tg[7 * op % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(gp)*Zp).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(gp)*Zp).toFixed(3)})`,
            "--spin": 40 * (op % 5 - 2) + "deg",
            "--size": (Tp ? 1 + op % 4 * .2 : .3 + op % 2 * .15) + "rem",
            "--duration": `${(1.8+7*op%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*op%3).toFixed(2)}s`
          }
        }
      }));

    function fg(pp, op) {
      return Array.from({
        length: 30 + 3 * pp + (op ? 10 : 0)
      }, ((pp, op) => {
        const gp = op < 4,
          Zp = gp ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          Tp = gp ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          zp = gp ? 2.2 : .6 + Math.random(),
          Op = gp ? .3 : Math.random() < .5 ? .16 : .24,
          Dp = gp ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": Zp,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${Tp.toFixed(2)}rem`,
          "--length": `${zp.toFixed(2)}rem`,
          "--width": `${Op}rem`,
          "--duration": `${Math.round(Dp)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function Kg(pp) {
      let {
        zeta: op,
        period: gp
      } = pp;
      const Zp = 2 * Math.PI / gp;
      return {
        w: Zp,
        decay: op * Zp / Math.sqrt(1 - op * op)
      }
    }
    let Ng = !1;

    function pZ() {
      if (Ng) return;
      Ng = !0;
      const pp = document.createElement("style");
      pp.textContent = function() {
        const pp = Kg(Qg),
          op = Kg(Eg),
          gp = op => Math.exp(-pp.decay * op) * Math.sin(pp.w * op),
          Zp = gp(Math.atan(pp.w / pp.decay) / pp.w),
          Tp = .25,
          zp = 2.15,
          Op = Math.round(215),
          Dp = [];
        for (let ap = 0; ap <= Op; ap++) {
          const pp = ap / Op * zp;
          let Bp = Math.sin(Math.min(pp, Tp) / Tp * Math.PI / 2) ** 2,
            Ip = 0,
            lp = 1,
            bp = 1 - .2 * Bp,
            jp = 1;
          if (pp >= Tp) {
            const Op = pp - Tp,
              Dp = Math.max(0, Op - .05);
            Bp = Math.exp(-Dp / .05), Ip = gp(Dp + Qg.lead * (1 - Math.exp(-Dp / Qg.rush))) / Zp;
            const ap = Dp - Eg.delay,
              qp = ap <= 0 ? 0 : 1 - Math.exp(-op.decay * ap) * (Math.cos(op.w * ap) + op.decay / op.w * Math.sin(op.w * ap)),
              Cp = Math.max(0, (pp - 1.77) / (zp - 1.77));
            lp = (1 + (Eg.to - 1) * qp) * (1 + .08 * Cp), bp = 1.1 + 1.5 * Math.exp(-Op / .07) + .3 * Math.exp(-(((1e3 * Op - hg) / 100) ** 2)) + .8 * Cp, jp = 1 - Cp ** 1.5
          }
          const qp = .15 * Bp + ug * Ip,
            Cp = -.1 * Bp + Yg * Ip,
            ip = 3 * Bp + xg * Ip;
          Dp.push(`${(ap/Op*100).toFixed(3)}% { opacity: ${jp.toFixed(3)}; transform: translate(${qp.toFixed(3)}rem, ${Cp.toFixed(3)}rem) rotate(${ip.toFixed(2)}deg) scale(${lp.toFixed(3)}); filter: brightness(${bp.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${Dp.join(" ")} }`
      }(), document.head.append(pp)
    }
    const oZ = "skyblockForgeView",
      gZ = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class ZZ extends Bp {
      constructor(pp, op, gp, Tp, zp) {
        super(pp, gp, Tp), this.translate = op, this.requestForge = zp, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (pp, op) => {
          var gp, Zp;
          null !== this.forging || (null !== (gp = this.owned[(0, wg.r)(op, pp)]) && void 0 !== gp ? gp : 0) <= 0 || (this.selected[pp] = this.selected[pp] === op ? null : op, this.status = null, null === (Zp = this.onPartSelected) || void 0 === Zp || Zp.call(this), this.emit())
        }, this.forge = pp => {
          var op, gp;
          const Tp = this.selectedParts();
          if (null === Tp || this.awaitingReply || null !== this.forging || !this.open) return;
          const zp = (0, wg.o)(Tp);
          if (null === zp || zp.coalCost > this.coal) return;
          const Op = this.preview(zp),
            Dp = null !== (op = null === (gp = this.onForgeStarted) || void 0 === gp ? void 0 : gp.call(this, Op.tier, Op.named, pp)) && void 0 !== op ? op : () => {};
          if (this.dropArrival(), pp) {
            const pp = {
              id: ++this.forgeId,
              preview: Op,
              timers: [],
              stopSounds: Dp,
              landed: !1,
              reply: null
            };
            pp.timers.push(setTimeout((() => {
              pp.landed = !0, null !== pp.reply && (this.apply(pp.reply), pp.reply = null, this.emit())
            }), Pg), setTimeout((() => {
              this.finishForge(pp)
            }), Hg)), this.forging = pp
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Zp.b), this.emit(), this.requestForge(Tp)
        }, this.snapshot = this.buildSnapshot()
      }
      yl(pp) {
        var op;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === pp.forgeMessageKind) return this.dropForge(), this.apply(pp), this.status = null, this.show(), void(null === (op = this.onOpened) || void 0 === op || op.call(this));
        const gp = this.forging;
        if (null !== gp && null !== pp.forgeRefusalKey) this.dropForge();
        else if (null !== gp && !gp.landed) return void(gp.reply = pp);
        this.apply(pp), this.emit()
      }
      apply(pp) {
        if (this.owned = pp.forgeOwnedParts, this.coal = pp.forgeCoalOwned, this.keepSelectionOwned("open" === pp.forgeMessageKind), null !== pp.forgeForgedSwordId) {
          var op;
          const gp = (0, wg.o)(pp.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (op = null === gp || void 0 === gp ? void 0 : gp.displayName) && void 0 !== op ? op : ""
            }
          }
        } else null !== pp.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: pp.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(pp) {
        this.translate = pp, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(pp) {
        var op;
        this.forging = null;
        const gp = this.selectedParts(),
          Zp = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: pp.id,
          sameSword: null !== gp && (null === (op = (0, wg.o)(gp)) || void 0 === op ? void 0 : op.displayName) === pp.preview.name,
          timer: Zp
        }, this.emit()
      }
      dropForge() {
        const pp = this.forging;
        if (null !== pp) {
          this.forging = null;
          for (const op of pp.timers) clearTimeout(op);
          pp.stopSounds(), null !== pp.reply && this.apply(pp.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var pp, op, gp;
        const Zp = this.selectedParts(),
          Tp = null === Zp ? null : (0, wg.o)(Zp),
          zp = null !== (pp = null === (op = this.forging) || void 0 === op ? void 0 : op.preview) && void 0 !== pp ? pp : null === Tp ? null : this.preview(Tp);
        return {
          enabled: this.received,
          open: this.open,
          slots: wg.m.map((pp => ({
            kind: pp,
            label: this.translate(gZ[pp]),
            parts: this.partsFor(pp)
          }))),
          coalOwned: this.coal,
          preview: zp,
          unformedSword: wg.j[null !== (gp = this.selected.Blade) && void 0 !== gp ? gp : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((pp => pp > 0)),
          canForge: null !== zp && !zp.coalShort && !this.awaitingReply && null === this.forging,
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
      preview(pp) {
        return {
          name: pp.displayName,
          lore: pp.lore,
          baseSword: pp.baseSword,
          enchantmentTier: pp.enchantmentTier,
          tier: Number(pp.enchantmentTier.slice(-1)),
          named: pp.named,
          stats: this.stats(pp),
          effects: pp.effects,
          coalCost: pp.coalCost,
          coalShort: null === this.forging && pp.coalCost > this.coal
        }
      }
      partsFor(pp) {
        const op = [];
        for (const Zp of wg.i) {
          var gp;
          const Tp = (0, wg.r)(Zp, pp),
            zp = null !== (gp = this.owned[Tp]) && void 0 !== gp ? gp : 0;
          zp > 0 && op.push({
            material: Zp,
            itemName: Tp,
            owned: zp,
            selected: this.selected[pp] === Zp,
            placeholder: !1
          })
        }
        if (0 === op.length) {
          const gp = wg.i[0];
          op.push({
            material: gp,
            itemName: (0, wg.r)(gp, pp),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return op
      }
      stats(pp) {
        const op = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${pp.powerMultiplier.toFixed(2)}`,
          better: pp.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${pp.damageMultiplier.toFixed(2)}`,
          better: pp.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/pp.cooldownMultiplier).toFixed(2)}`,
          better: pp.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${pp.knockbackMultiplier.toFixed(2)}`,
          better: pp.knockbackMultiplier > 1
        }];
        return pp.reachBonus > 0 && op.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${pp.reachBonus.toFixed(1)}`,
          better: !0
        }), pp.damageReduction > 0 && op.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*pp.damageReduction)}%`,
          better: !0
        }), op
      }
      selectedParts() {
        const {
          Blade: pp,
          Guard: op,
          Handle: gp
        } = this.selected;
        return null === pp || null === op || null === gp ? null : {
          blade: pp,
          guard: op,
          handle: gp
        }
      }
      keepSelectionOwned(pp) {
        for (const gp of wg.m) {
          var op;
          const Zp = this.selected[gp];
          if (null !== Zp && (null !== (op = this.owned[(0, wg.r)(Zp, gp)]) && void 0 !== op ? op : 0) > 0) continue;
          if (!pp) {
            this.selected[gp] = null;
            continue
          }
          const Tp = [...wg.i].reverse().find((pp => {
            var op;
            return (null !== (op = this.owned[(0, wg.r)(pp, gp)]) && void 0 !== op ? op : 0) > 0
          }));
          this.selected[gp] = null !== Tp && void 0 !== Tp ? Tp : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const TZ = "skyblockSmugglerView",
      zZ = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class OZ extends Bp {
      constructor(pp, op, gp, Tp, zp) {
        super(pp, gp, Tp), this.translate = op, this.requestBuy = zp, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = pp => pp, this.onBought = null, this.buy = pp => {
          const op = this.deals[pp];
          void 0 !== op && !this.awaitingReply && this.open && !this.soldOut.has(pp) && this.canAfford(op) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Zp.b), this.emit(), this.requestBuy(this.day, pp))
        }, this.snapshot = this.buildSnapshot()
      }
      yl(pp) {
        if (this.received = !0, this.day = pp.smugglerDay, this.deals = pp.smugglerDeals, this.rivets = pp.smugglerRivetsOwned, this.crests = pp.smugglerCrestsOwned, this.soldOut = new Set(pp.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + pp.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === pp.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = pp.smugglerBoughtSlot, null !== pp.smugglerBoughtSlot) {
          var op, gp;
          const Zp = this.deals[pp.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === Zp ? "" : this.dealName(Zp),
              amount: String(null !== (op = null === Zp || void 0 === Zp ? void 0 : Zp.smugglerDealAmount) && void 0 !== op ? op : 0)
            }
          }, this.boughtCount++, null === (gp = this.onBought) || void 0 === gp || gp.call(this)
        } else null !== pp.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: pp.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(pp, op, gp) {
        this.translate = pp, void 0 !== gp && (this.itemName = gp), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(pp) {
        if (null !== pp.smugglerDealUniqueName) return pp.smugglerDealUniqueName;
        const op = zZ[pp.smugglerDealItem];
        return void 0 === op ? this.itemName(pp.smugglerDealItem) : this.translate(op)
      }
      canAfford(pp) {
        return pp.smugglerDealRivets <= this.rivets && pp.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((pp, op) => ({
            slot: op,
            itemName: pp.smugglerDealItem,
            displayName: this.dealName(pp),
            enchantmentTier: pp.smugglerDealEnchantmentTier,
            amount: pp.smugglerDealAmount,
            rivets: pp.smugglerDealRivets,
            crests: pp.smugglerDealCrests,
            soldOut: this.soldOut.has(op),
            justBought: this.boughtSlot === op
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
    const DZ = "skyblockPassageView",
      aZ = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function BZ(pp, op) {
      return pp(aZ[op])
    }

    function IZ(pp, op, gp, Zp) {
      const Tp = Math.ceil((gp - Zp) / 864e5),
        zp = BZ(pp, op);
      return Tp > 1 ? pp("skyblockGame:passageNextDays", {
        phase: zp,
        days: String(Tp)
      }) : pp("skyblockGame:passageNextSoon", {
        phase: zp
      })
    }
    class lZ extends Bp {
      constructor(pp, op, gp, Zp) {
        let Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(pp, gp, Zp), this.translate = op, this.now = Tp, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = pp => pp, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      yl(pp) {
        this.message = pp, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(pp, op, gp) {
        this.translate = pp, void 0 !== gp && (this.itemName = gp), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(pp) {
        return {
          itemName: pp.passageFish,
          displayName: this.itemName(pp.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(pp.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const pp = this.message;
        return null === pp ? {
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
          phase: pp.passagePhase,
          phaseName: BZ(this.translate, pp.passagePhase),
          visitors: pp.passageVisitors.map((pp => this.describe(pp))),
          resting: this.describe(pp.passageResting),
          nextPhase: pp.passageNextPhase,
          next: IZ(this.translate, pp.passageNextPhase, pp.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const bZ = "skyblockKeepersChairView";
    class jZ extends Bp {
      constructor(pp, op, gp, Tp, zp) {
        let Op = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(pp, gp, Tp), this.translate = op, this.requestAim = zp, this.now = Op, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = pp => pp, this.aim = pp => {
          !this.awaitingReply && this.open && this.atChair && pp !== this.favoured && (null === pp || this.islands.some((op => op.keepersChairIslandId === pp && op.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Zp.b), this.emit(), this.requestAim(pp))
        }, this.snapshot = this.buildSnapshot()
      }
      yl(pp) {
        var op, gp;
        this.received = !0;
        const Zp = this.favoured,
          Tp = this.atChair;
        var zp;
        return this.islands = pp.keepersChairIslands, this.favoured = pp.keepersChairFavoured, this.passage = null !== (op = pp.keepersChairPassage) && void 0 !== op ? op : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (gp = pp.keepersChairAtChair) || void 0 === gp || gp, "place" === pp.keepersChairMessageKind ? (!Tp && this.atChair && "refused" === (null === (zp = this.status) || void 0 === zp ? void 0 : zp.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === pp.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== pp.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: pp.keepersChairRefusalKey,
          island: null
        } : this.favoured !== Zp && (this.status = null === this.favoured ? {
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
      receivePassage(pp) {
        this.received && (this.passage = pp, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(pp, op, gp) {
        this.translate = pp, void 0 !== gp && (this.itemName = gp), this.emit()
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
      islandName(pp) {
        const op = this.islands.find((op => op.keepersChairIslandId === pp));
        return void 0 === op ? pp : this.translate(op.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const pp = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          op = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((pp => {
            const op = pp.keepersChairFeaturedFish;
            return {
              id: pp.keepersChairIslandId,
              name: this.translate(pp.keepersChairIslandNameKey),
              relit: pp.keepersChairIslandRelit,
              featuredFish: null === op ? null : {
                itemName: op,
                displayName: this.itemName(op)
              },
              favoured: pp.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === pp ? null : {
            tone: pp.tone,
            text: this.translate(pp.key, null === pp.island ? void 0 : {
              island: this.islandName(pp.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === op ? null : {
            phase: op.keepersChairPassagePhase,
            phaseName: BZ(this.translate, op.keepersChairPassagePhase),
            nextPhase: op.keepersChairPassageNextPhase,
            next: IZ(this.translate, op.keepersChairPassageNextPhase, op.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const qZ = "skyblockReachLogView",
      CZ = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      iZ = "Caught Fish",
      UZ = [1, 2, 4];

    function rZ(pp, op) {
      return pp.map((pp => ({
        ...pp,
        reachLogPageFish: pp.reachLogPageFish.map((pp => ({
          ...pp,
          reachLogFishFresh: op(pp)
        })))
      })))
    }
    class dZ extends Bp {
      constructor(pp, op, gp, Tp, zp) {
        super(pp, gp, Tp), this.translate = op, this.requestOpen = zp, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = pp => pp, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Zp.b), this.emit(), this.requestOpen()))
        }, this.selectPage = pp => {
          this.pages.some((op => op.reachLogIslandId === pp)) && (this.selected = pp, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      yl(pp) {
        if (this.received = !0, "status" === pp.reachLogMessageKind) return !0 === pp.reachLogNews && this.markNews(), this.serverFresh = pp.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const op = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== pp.reachLogMessageKind)
          if (this.pageViews = null, this.pages = rZ(pp.reachLogPages, (pp => pp.reachLogFishFresh || this.heldFresh.has(pp.reachLogFishItem))), this.letGoShown = pp.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, op) this.showPages();
          else {
            for (const pp of this.pages)
              for (const op of pp.reachLogPageFish) op.reachLogFishFresh && this.heldFresh.add(op.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(pp, op, gp) {
        this.translate = pp, this.pageViews = null, void 0 !== gp && (this.itemName = gp), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = rZ(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var pp, op, gp, Zp;
        const Tp = this.pages.find((pp => pp.reachLogPageFish.some((pp => pp.reachLogFishFresh))));
        if (void 0 !== Tp) return Tp.reachLogIslandId;
        if (null !== this.selected && this.pages.some((pp => pp.reachLogIslandId === this.selected))) return this.selected;
        return null !== (pp = null !== (op = null === (gp = this.pages.filter((pp => pp.reachLogIslandAwake)).at(-1)) || void 0 === gp ? void 0 : gp.reachLogIslandId) && void 0 !== op ? op : null === (Zp = this.pages[0]) || void 0 === Zp ? void 0 : Zp.reachLogIslandId) && void 0 !== pp ? pp : null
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
        return this.pages.map((pp => {
          var op;
          return {
            id: pp.reachLogIslandId,
            name: this.translate(pp.reachLogIslandNameKey),
            awake: pp.reachLogIslandAwake,
            gold: pp.reachLogPageGold,
            caught: pp.reachLogPageFish.filter((pp => pp.reachLogFishCaught && !pp.reachLogFishVisitor)).length,
            total: pp.reachLogPageFish.filter((pp => !pp.reachLogFishVisitor)).length,
            fish: pp.reachLogPageFish.map((pp => {
              const op = pp.reachLogFishBestKg;
              return {
                itemName: pp.reachLogFishItem,
                name: pp.reachLogFishCaught ? this.itemName(pp.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: pp.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / pp.reachLogFishChance))
                }),
                best: pp.reachLogFishCaught ? null === op ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: op.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: pp.reachLogFishMarks,
                ribbons: UZ.map((op => 0 !== (pp.reachLogFishRibbons & op))),
                glimmer: 0 !== (8 & pp.reachLogFishRibbons),
                halo: 0 !== (32 & pp.reachLogFishRibbons),
                fresh: pp.reachLogFishFresh,
                visitor: pp.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (op = pp.reachLogPageReturner) && void 0 !== op ? op : null)
          }
        }))
      }
      buildReturner(pp) {
        return null === pp ? null : {
          itemName: pp.reachLogReturnerFishItem,
          line: this.translate(pp.reachLogReturnerLineKey, {
            name: this.translate(pp.reachLogReturnerNameKey),
            trinket: this.translate(pp.reachLogReturnerTrinketKey)
          }),
          back: pp.reachLogReturnerBack
        }
      }
      receivePassagePhase(pp) {
        null !== this.passagePhase && this.passagePhase !== pp && (this.pagesCurrent = !1), this.passagePhase = pp
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const VZ = "skyblockLampLightView";
    class vZ {
      constructor(pp, op, gp) {
        this.Zl = pp, this.translate = op, this.requestCommand = gp, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.Eb = !1, this.getSnapshot = () => this.snapshot, this.setRelease = pp => {
          pp ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = pp => {
          this.send("buy", pp)
        }, this.socket = pp => {
          this.send("socket", null !== pp && void 0 !== pp ? pp : Xp)
        }, this.wearTint = pp => {
          this.send("tint", null !== pp && void 0 !== pp ? pp : Xp)
        }, this.setSituation = pp => {
          this.situation = pp, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      yl(pp) {
        if (this.message = pp, null !== pp.lampLightShop && (this.shop = pp.lampLightShop), "open" === pp.lampLightKind && (this.refusalKey = null), "reply" === pp.lampLightKind) {
          var op, gp;
          const zp = pp.lampLightReplyTag,
            Op = null !== zp && zp === (null === (op = this.pendingOff) || void 0 === op ? void 0 : op.tag);
          var Zp, Tp;
          if (Op ? this.settleOff() : null !== zp && zp === (null === (gp = this.pending) || void 0 === gp ? void 0 : gp.tag) && this.settleReply(), this.refusalKey = pp.lampLightRefusalKey, null !== pp.lampLightBought && !Op) this.sparkle = {
            id: pp.lampLightBought,
            count: (null !== (Zp = null === (Tp = this.sparkle) || void 0 === Tp ? void 0 : Tp.count) && void 0 !== Zp ? Zp : 0) + 1
          }
        }
        pp.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === pp.lampLightKind && (this.lastGained = pp.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(pp) {
        pp !== this.atChair && (this.atChair = pp, pp && (this.refusalKey = null), this.emit())
      }
      setTranslator(pp, op) {
        this.translate = pp, this.locale = null !== op && void 0 !== op ? op : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.Eb = !0
      }
      send(pp, op) {
        var gp;
        null === this.pending && "ready" === (null === (gp = this.message) || void 0 === gp ? void 0 : gp.lampLightStatus) && this.atChair && (this.pending = this.request(pp, op, (() => {
          this.pending = null
        })), this.emit())
      }
      request(pp, op, gp) {
        const Tp = ++this.lastTag,
          zp = setTimeout((() => {
            gp(), this.emit()
          }), Zp.b);
        return this.requestCommand({
          lampLightVerb: pp,
          lampLightChoice: op,
          lampLightCommandTag: Tp
        }), {
          tag: Tp,
          timeout: zp
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.Eb || (this.snapshot = this.buildSnapshot(), this.Zl(this.snapshot))
      }
      formatLight(pp) {
        return Math.floor(pp).toLocaleString(this.locale)
      }
      formatPercent(pp) {
        const op = 100 * pp;
        return op >= 10 ? Math.round(op).toLocaleString(this.locale) : op.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(pp, op) {
        if ("bite" === pp) return this.translate("skyblockGame:lampLightBite", {
          seconds: (op.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === pp) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(op.lampLightRareChance)
        });
        if ("notice" === pp) return null === op.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(op.lampLightNoticeChance)
        });
        const gp = "meter" === pp ? op.lampLightMeterCatches : op.lampLightBloomCatches;
        return null === gp ? null : this.translate("meter" === pp ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(gp))
        })
      }
      oddsLines(pp, op) {
        const gp = (pp, op) => {
            var gp;
            return null !== (gp = {
              bite: op.lampLightBiteMs,
              rare: op.lampLightRareChance,
              meter: op.lampLightMeterCatches,
              bloom: op.lampLightBloomCatches,
              notice: op.lampLightNoticeChance
            } [pp]) && void 0 !== gp ? gp : 0
          },
          Zp = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          Tp = [];
        for (const zp of ["bite", "rare", "meter", "bloom", "notice"]) {
          const Op = this.formatOdds(zp, pp),
            Dp = this.formatOdds(zp, op);
          if (null === Op || null === Dp || "bite" !== zp && "rare" !== zp && Op === Dp) continue;
          const ap = gp(zp, op) - gp(zp, pp),
            Bp = Zp[zp] ? ap < 0 : ap > 0;
          Tp.push({
            label: zp,
            before: Op,
            after: Dp,
            tone: Op === Dp ? "same" : Bp ? "better" : "worse"
          })
        }
        return Tp
      }
      charmView(pp, op, gp) {
        const Zp = pp.lampLightCharmId.charAt(0).toUpperCase() + pp.lampLightCharmId.slice(1),
          Tp = "bloom" === this.situation;
        return {
          id: pp.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${Zp}`),
          effect: this.translate(`skyblockGame:lampLightCharm${Zp}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(pp.lampLightCharmCost)
          }),
          owned: pp.lampLightCharmOwned,
          affordable: gp >= pp.lampLightCharmCost,
          socketed: op.lampLightSocketed === pp.lampLightCharmId,
          lines: this.oddsLines(Tp ? op.lampLightBareBloom : op.lampLightBareOpen, Tp ? pp.lampLightCharmBloom : pp.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var pp, op, gp, Zp;
        const Tp = this.message,
          zp = "ready" === (null === Tp || void 0 === Tp ? void 0 : Tp.lampLightStatus) ? this.shop : null,
          Op = null !== (pp = null === Tp || void 0 === Tp ? void 0 : Tp.lampLightBalance) && void 0 !== pp ? pp : 0,
          Dp = this.atChair,
          ap = "loading" === (null === Tp || void 0 === Tp ? void 0 : Tp.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === Tp || void 0 === Tp ? void 0 : Tp.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          Bp = "ready" !== (null === Tp || void 0 === Tp ? void 0 : Tp.lampLightStatus) || Dp ? null !== (op = this.refusalKey) && void 0 !== op ? op : ap : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== Tp && "locked" !== Tp.lampLightStatus,
          status: null !== (gp = null === Tp || void 0 === Tp ? void 0 : Tp.lampLightStatus) && void 0 !== gp ? gp : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(Op)
          }),
          releasing: null !== (Zp = null === Tp || void 0 === Tp ? void 0 : Tp.lampLightReleasing) && void 0 !== Zp && Zp,
          gained: null === Tp || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === Tp || void 0 === Tp ? void 0 : Tp.lampLightStatus) && Dp && null === this.pending,
          situation: this.situation,
          shop: null === zp ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: zp.lampLightOddsRod,
              island: this.translate(zp.lampLightIslandNameKey)
            }),
            heldRod: null !== zp.lampLightHeldRod,
            charms: zp.lampLightCharms.map((pp => this.charmView(pp, zp, Op))),
            tints: zp.lampLightTints.map((pp => {
              const op = pp.lampLightTintId,
                [gp, Zp, Tp] = pp.lampLightTintColour;
              return {
                id: op,
                name: this.translate(`skyblockGame:lampLightTint${op.charAt(0).toUpperCase()}${op.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(pp.lampLightTintCost)
                }),
                owned: pp.lampLightTintOwned,
                affordable: Op >= pp.lampLightTintCost,
                wearing: zp.lampLightTint === op,
                colour: `rgb(${gp}, ${Zp}, ${Tp})`
              }
            })),
            wearingIslandColours: null === zp.lampLightTint
          },
          notice: null === Bp ? null : this.translate(Bp),
          sparkle: this.sparkle
        }
      }
    }
    const SZ = "skyblockMagmawardView";
    class RZ {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Zl = pp, this.now = op, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = Hp.map((() => 0)), this.wornAt = Hp.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      yl(pp) {
        var op, gp;
        const Zp = Hp.map(((op, gp) => !0 === pp.magmawardPiecesWorn[gp]));
        if (!Zp.includes(!0)) return this.snapshot = null, void this.Zl(null);
        const Tp = this.now(),
          zp = this.snapshot;
        null === zp && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const Op = pp.magmawardFuelCarried,
          Dp = !Zp.includes(!1);
        let ap = null !== (op = null === zp || void 0 === zp ? void 0 : zp.pulse) && void 0 !== op ? op : null,
          Bp = null !== (gp = null === zp || void 0 === zp ? void 0 : zp.flare) && void 0 !== gp ? gp : null;
        pp.magmawardFuelBurned ? (ap = "burn", Bp = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = Tp, this.flareAt = Tp) : null !== zp && Op > zp.fuel && (ap = "gain", this.pulseToken++, this.pulseAt = Tp), Dp && null !== zp && !zp.fullSet && (Bp = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = Tp, this.setLitAt = Tp);
        const Ip = Hp.map(((pp, op) => (Zp[op] && null !== zp && !zp.pieces[op].worn && (this.wornTokens[op]++, this.wornAt[op] = Tp), {
          itemName: pp,
          worn: Zp[op],
          wornToken: this.wornTokens[op],
          justWorn: Zp[op] && this.isPlaying(this.wornAt[op], Tp)
        })));
        this.snapshot = {
          pieces: Ip,
          wornCount: Zp.filter(Boolean).length,
          fullSet: Dp,
          fuel: Op,
          fuelState: Op <= 0 ? "empty" : Op <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, Tp) ? ap : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, Tp) ? Bp : null,
          flareToken: this.flareToken,
          setLit: Dp && this.isPlaying(this.setLitAt, Tp),
          setLitToken: this.setLitToken
        }, this.Zl(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Zl(null)
      }
      isPlaying(pp, op) {
        return op - pp < 1200
      }
    }
    const FZ = "skyblockGlowtideView";
    class AZ {
      constructor(pp) {
        this.Zl = pp, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = pp => {
          this.arrow = pp, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      yl(pp) {
        this.bloom = pp.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.Zl(null))
      }
      afterRender(pp, op) {
        const gp = this.bloom;
        if (null === gp || null === pp) return;
        const Zp = gp.glowtideBloomX - pp[0],
          Tp = gp.glowtideBloomZ - pp[2],
          zp = Math.hypot(Zp, Tp),
          Op = this.snapshot,
          Dp = null !== Op && void 0 !== Op && Op.inRange ? 1 : 0,
          ap = zp <= 12.5 + Dp && pp[1] - gp.glowtideBloomY <= 10 + Dp;
        !ap || null !== Op && void 0 !== Op && Op.inRange || this.inRangeToken++;
        const Bp = {
          colour: gp.glowtideBloomColour,
          inRange: ap,
          distance: Math.round(zp),
          inRangeToken: this.inRangeToken
        };
        (null === Op || Bp.colour !== Op.colour || Bp.inRange !== Op.inRange || !ap && Bp.distance !== Op.distance) && (this.snapshot = Bp, this.Zl(Bp));
        const Ip = bp.d.computeShortestRotation(op, (0, bp.Db)([Zp, 0, Tp]));
        null === this.arrow || Math.abs(Ip - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${Ip}rad)`, this.arrowTurn = Ip)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.Zl(null)
      }
    }
    const yZ = "skyblockGlowMeterView";
    class sZ {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Zl = pp, this.now = op, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      yl(pp) {
        const op = this.now(),
          {
            glowMeterFill: gp,
            glowMeterCapacity: Zp
          } = pp,
          Tp = gp >= Zp,
          zp = this.snapshot;
        null !== zp && (Tp && !zp.full && (this.fullToken++, this.fullAt = op), zp.full && !Tp ? (this.burstToken++, this.burstAt = op) : gp > zp.fill && (this.gainToken++, this.gainAt = op)), this.snapshot = {
          fill: gp,
          capacity: Zp,
          ratio: Math.min(1, Math.max(0, gp / Zp)),
          full: Tp,
          rares: pp.glowMeterRares,
          ready: Tp && this.isPlaying(this.fullAt, op),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, op),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, op),
          gainToken: this.gainToken
        }, this.Zl(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Zl(null)
      }
      isPlaying(pp, op) {
        return op - pp < 2e3
      }
    }
    const JZ = "skyblockHushWaitView";
    class LZ {
      constructor(pp) {
        this.Zl = pp, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      yl(pp) {
        let {
          hushWaitMs: op,
          hushWaitTotalMs: gp,
          hushWaitLines: Zp
        } = pp;
        if (this.clearTimers(), this.token++, 0 === Zp.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (op <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: Zp[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const Tp = Math.max(null !== gp && void 0 !== gp ? gp : op, op),
          zp = Tp - op,
          Op = pp => Tp * pp / Zp.length,
          Dp = pp => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: Tp,
              elapsedMs: zp,
              line: Zp[pp],
              lineIndex: pp
            })
          };
        let ap = 0;
        for (; ap + 1 < Zp.length && Op(ap + 1) <= zp;) ap++;
        Dp(ap);
        for (let Bp = ap + 1; Bp < Zp.length; Bp++) this.later(Op(Bp) - zp, (() => {
          Dp(Bp)
        }));
        this.later(op, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(pp) {
        this.snapshot = pp, this.Zl(pp)
      }
      later(pp, op) {
        this.timers.push(setTimeout(op, pp))
      }
      clearTimers() {
        for (const pp of this.timers) clearTimeout(pp);
        this.timers = []
      }
    }
    const kZ = "skyblockTideChartsView",
      MZ = 36e5,
      nZ = 864e5;

    function XZ(pp, op, gp) {
      const [Zp, Tp, zp, Op] = pp.tideChartArea, Dp = Math.floor(op), ap = Math.floor(gp);
      return Dp >= Zp && Dp <= zp && ap >= Tp && ap <= Op
    }

    function mZ(pp, op, gp) {
      const [Zp, Tp, zp, Op] = pp.tideChartWater;
      return function(pp, op, gp, Zp, Tp, zp) {
        const Op = 4 - Yp(Math.floor(Tp) - (pp - gp), gp);
        return 5 * Yp(Math.floor(zp) - (op - Zp), Zp) + Op
      }(Zp, Tp, zp, Op, op, gp)
    }

    function WZ(pp, op, gp) {
      const Zp = pp.tideCharts;
      for (let Tp = 0; Tp < Zp.length; Tp++)
        if (XZ(Zp[Tp], op, gp)) return Zp[Tp];
      return null
    }

    function cZ(pp, op, gp) {
      const Zp = Math.max(0, op - gp);
      return Zp > nZ ? pp("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(Zp / nZ))
      }) : Zp > MZ ? pp("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(Zp / MZ))
      }) : pp("skyblockGame:tideChartsTurnSoon")
    }
    class GZ extends Bp {
      constructor(pp, op, gp, Zp) {
        let Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(pp, gp, Zp), this.translate = op, this.now = Tp, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.hb = pp => {
          this.picked = pp, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      yl(pp) {
        const op = this.message;
        if (null !== op)
          for (const Zp of pp.tideCharts) {
            var gp;
            const pp = op.tideCharts.find((pp => pp.tideChartIsland === Zp.tideChartIsland)),
              Tp = Zp.tideChartLit & ~(null !== (gp = null === pp || void 0 === pp ? void 0 : pp.tideChartLit) && void 0 !== gp ? gp : 0);
            void 0 !== pp && 0 !== Tp && (this.pulse = {
              island: Zp.tideChartIsland,
              cells: Tp,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = pp, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(pp, op) {
        var gp;
        const Zp = null === this.message || Number.isNaN(pp) ? null : WZ(this.message, pp, op),
          Tp = null !== (gp = null === Zp || void 0 === Zp ? void 0 : Zp.tideChartIsland) && void 0 !== gp ? gp : null,
          zp = null === Zp ? -1 : function(pp, op, gp) {
            const [Zp, Tp, zp, Op] = pp.tideChartWater;
            return function(pp, op, gp, Zp, Tp, zp, Op) {
              return ((Tp - pp) / (gp + Op)) ** 2 + ((zp - op) / (Zp + Op)) ** 2 <= 1
            }(Zp, Tp, zp, Op, op, gp, 2) ? mZ(pp, op, gp) : -1
          }(Zp, pp, op);
        return (Tp !== this.hereIsland || zp !== this.hereCell) && (this.hereIsland = Tp, this.hereCell = zp, null !== Tp && (this.lastIsland = Tp), !0)
      }
      afterRender(pp) {
        if (null === this.message) return;
        this.lastX = null === pp ? Number.NaN : pp[0], this.lastZ = null === pp ? Number.NaN : pp[2];
        const op = this.locate(this.lastX, this.lastZ),
          gp = this.expirePulses();
        (op || gp || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const pp = this.now();
        return !(!this.open || pp - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = pp, cZ(this.translate, this.message.tideChartTurnsInMs, pp - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(pp, op) {
        const gp = null === this.message ? null : WZ(this.message, pp, op);
        if (null === gp) return;
        const Zp = mZ(gp, pp, op);
        0 === (gp.tideChartPreBlank & 1 << Zp) && (this.cast = {
          island: gp.tideChartIsland,
          cell: Zp,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const pp = this.now();
        let op = !1;
        return 0 !== this.pulse.cells && pp - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, op = !0), null !== this.cast && pp - this.cast.atMs >= 1500 && (this.cast = null, op = !0), op
      }
      setTranslator(pp) {
        this.translate = pp, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(pp, op) {
        var gp;
        return null !== (gp = pp.tideCharts.find((pp => pp.tideChartIsland === op))) && void 0 !== gp ? gp : null
      }
      describe(pp) {
        var op, gp, Zp;
        const Tp = pp.tideChartIsland,
          zp = [];
        for (let jp = 0; jp < 25; jp++) {
          const op = 1 << jp;
          0 !== (pp.tideChartLit & op) ? zp.push("lit") : 0 !== (pp.tideChartClear & op) ? zp.push("clear") : 0 !== (pp.tideChartPreBlank & op) ? zp.push("shore") : zp.push("water")
        }
        const Op = function(pp) {
            let op = 0;
            for (let gp = pp >>> 0; 0 !== gp; gp &= gp - 1) op++;
            return op
          }(pp.tideChartLit),
          Dp = pp.tideChartInkCount,
          ap = this.translate(pp.tideChartIslandNameKey),
          Bp = this.translate("skyblockGame:tideChartsLit", {
            lit: String(Op),
            ink: String(Dp)
          }),
          Ip = null === pp.tideChartPictureNameKey ? null : this.translate(pp.tideChartPictureNameKey),
          lp = this.hereIsland === Tp && -1 !== this.hereCell ? this.hereCell : null,
          bp = [`${ap}: ${Bp}.`];
        if (null !== Ip && bp.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: Ip
          })), null !== lp) {
          const pp = Math.floor(lp / 5) + 1,
            op = lp % 5 + 1;
          bp.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(pp),
            column: String(op)
          }))
        }
        return {
          island: Tp,
          islandName: ap,
          cells: zp,
          hereCell: lp,
          lit: Op,
          ink: Dp,
          litText: Bp,
          pictureName: Ip,
          gridLabel: bp.join(" "),
          pulseCells: this.pulse.island === Tp ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (op = this.cast) || void 0 === op ? void 0 : op.island) === Tp ? this.cast.cell : null,
          castToken: null !== (gp = null === (Zp = this.cast) || void 0 === Zp ? void 0 : Zp.token) && void 0 !== gp ? gp : 0
        }
      }
      buildSnapshot() {
        var pp, op, gp;
        const Zp = this.message;
        if (null === Zp || 0 === Zp.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const Tp = this.findChart(Zp, this.hereIsland),
          zp = null !== (pp = null !== (op = null !== (gp = this.findChart(Zp, this.open ? this.picked : null)) && void 0 !== gp ? gp : Tp) && void 0 !== op ? op : this.findChart(Zp, this.lastIsland)) && void 0 !== pp ? pp : Zp.tideCharts[0],
          Op = null === Tp ? null : this.describe(Tp);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: Op,
          card: zp === Tp ? Op : this.describe(zp),
          turnsText: cZ(this.translate, Zp.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(Zp.tideChartBookCount)
          }),
          tabs: Zp.tideCharts.map((pp => ({
            island: pp.tideChartIsland,
            name: this.translate(pp.tideChartIslandNameKey),
            selected: pp.tideChartIsland === zp.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const wZ = "skyblockRegularsView",
      PZ = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      HZ = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function uZ(pp, op) {
      return "given" === pp ? op.given : "owed" === pp ? op.owed : op.goal
    }
    class YZ extends Bp {
      constructor(pp, op, gp, Zp) {
        super(pp, gp, Zp), this.translate = op, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = pp => pp, this.openIsland = pp => {
          this.selected = pp, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = pp => {
          this.selected = pp, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      yl(pp) {
        this.message = pp, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const pp = this.openedFromReachLog;
        return this.openedFromReachLog = !1, pp
      }
      setTranslator(pp, op, gp) {
        this.translate = pp, void 0 !== gp && (this.itemName = gp), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(pp, op, gp) {
        return {
          text: this.translate(uZ(pp, op), gp),
          given: "given" === pp
        }
      }
      describeRegular(pp, op) {
        const gp = this.translate,
          Zp = null !== pp.regularKg,
          Tp = pp.regularMeetings,
          zp = Zp ? 0 === Tp ? gp("skyblockGame:regularsNotMet") : 1 === Tp ? gp("skyblockGame:regularsMeetingsOne") : gp("skyblockGame:regularsMeetings", {
            count: Tp
          }) : "";
        return {
          id: pp.regularId,
          name: gp(pp.regularNameKey),
          line: gp(pp.regularLineKey),
          itemName: pp.regularFishItem,
          fishName: this.itemName(pp.regularFishItem),
          tagged: Zp,
          size: null === pp.regularKg ? gp("skyblockGame:regularsNotTagged") : gp("skyblockGame:regularsSize", {
            kg: pp.regularKg.toFixed(1)
          }),
          meetings: zp,
          chance: gp("skyblockGame:regularsChance", {
            count: pp.regularOneInCasts
          }),
          resting: pp.regularRestingToday,
          gifts: [{
            text: gp("skyblockGame:regularsGiftFlare"),
            given: Tp >= 3
          }, this.describeGift(pp.regularTintGift, PZ, {
            tint: gp(pp.regularTintNameKey)
          })],
          history: [...pp.regularHistory].reverse().map((pp => {
            const Zp = pp.regularMeetingKg.toFixed(1),
              Tp = op - pp.regularMeetingDay;
            return Tp <= 0 ? gp("skyblockGame:regularsToday", {
              kg: Zp
            }) : gp("skyblockGame:regularsDaysAgo", {
              days: Tp,
              kg: Zp
            })
          }))
        }
      }
      describeIsland(pp, op) {
        return {
          id: pp.regularsIslandId,
          name: this.translate(pp.regularsIslandNameKey),
          charm: this.describeGift(pp.regularsCharmGift, HZ, {
            charm: this.translate(pp.regularsCharmNameKey)
          }),
          regulars: pp.regularsList.map((pp => this.describeRegular(pp, op)))
        }
      }
      buildSnapshot() {
        var pp, op, gp, Zp;
        const Tp = this.message;
        if (null === Tp) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const zp = Tp.regularsIslands.map((pp => this.describeIsland(pp, Tp.regularsToday))),
          Op = null !== (pp = null !== (op = null === (gp = zp.find((pp => pp.id === this.selected))) || void 0 === gp ? void 0 : gp.id) && void 0 !== op ? op : null === (Zp = zp[0]) || void 0 === Zp ? void 0 : Zp.id) && void 0 !== pp ? pp : "";
        return {
          enabled: !0,
          open: this.open,
          selected: Op,
          islands: zp
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const xZ = "skyblockHiddenWatersView";
    class QZ {
      constructor(pp) {
        this.Zl = pp, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      yl(pp) {
        this.snapshot = function(pp) {
          const [op, gp] = pp.hiddenWatersMapSize, Zp = (pp, Zp) => ({
            left: 1 - pp / op,
            top: Zp / gp
          }), Tp = new Map;
          for (const [Op, Dp] of pp.hiddenWatersGlimpses) {
            var zp;
            const pp = null !== (zp = Tp.get(Op)) && void 0 !== zp ? zp : [];
            pp.push(Dp), Tp.set(Op, pp)
          }
          return {
            found: pp.hiddenWatersFound,
            total: pp.hiddenWatersTotal,
            aspect: gp / op,
            pins: pp.hiddenWatersPins.map((pp => {
              let [op, gp] = pp;
              return Zp(op, gp)
            })),
            islands: pp.hiddenWatersIslands.map((pp => {
              let [Tp, zp, Op, Dp] = pp;
              const {
                left: ap,
                top: Bp
              } = Zp(Op + 1, zp);
              return {
                left: ap,
                top: Bp,
                width: (Op + 1 - Tp) / op,
                height: (Dp + 1 - zp) / gp
              }
            })),
            glimpses: Tp
          }
        }(pp), this.Zl(this.snapshot)
      }
    }
    const EZ = "skyblockDialogueView";
    class hZ extends Bp {
      constructor(pp, op, gp, Zp, Tp) {
        super(pp, gp, Zp), this.translate = op, this.requestDialogue = Tp, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = pp => {
          this.selection = {
            kind: "quest",
            questId: pp
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = pp => {
          this.selection = {
            kind: "character",
            npcId: pp
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      yl(pp) {
        this.received = !0, this.scripts = pp.questDialogueScripts, this.speakers = new Map(pp.questDialogueSpeakers.map((pp => [pp.dialogueSpeakerId, pp]))), this.emit()
      }
      setTranslator(pp) {
        this.translate = pp, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var pp;
        const op = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...op,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const gp = this.selection;
        if ("quest" === gp.kind) {
          const pp = this.scripts.find((pp => pp.dialogueQuestId === gp.questId));
          return {
            ...op,
            characters: [],
            questFocus: gp.questId,
            conversations: pp ? [this.conversation(pp)] : []
          }
        }
        const Zp = [];
        for (let zp = this.scripts.length - 1; zp >= 0; zp--) {
          const pp = this.scripts[zp].dialogueLines;
          for (let op = pp.length - 1; op >= 0; op--) Zp.includes(pp[op].dialogueSpeakerId) || Zp.push(pp[op].dialogueSpeakerId)
        }
        const Tp = null !== gp.npcId && Zp.includes(gp.npcId) ? gp.npcId : null !== (pp = Zp[0]) && void 0 !== pp ? pp : null;
        return {
          ...op,
          characters: Zp.map((pp => {
            var op, gp;
            return {
              id: pp,
              styling: null !== (op = null === (gp = this.speakers.get(pp)) || void 0 === gp ? void 0 : gp.dialogueSpeakerStyling) && void 0 !== op ? op : pp,
              selected: pp === Tp
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((pp => pp.dialogueLines.some((pp => pp.dialogueSpeakerId === Tp)))).map((pp => this.conversation(pp))).reverse()
        }
      }
      conversation(pp) {
        let op = null;
        return {
          questId: pp.dialogueQuestId,
          questName: this.translate(pp.dialogueQuestNameKey),
          completed: pp.dialogueQuestCompleted,
          lines: pp.dialogueLines.map(((pp, gp) => {
            var Zp;
            const Tp = pp.dialogueSpeakerId === op || null === (Zp = this.speakers.get(pp.dialogueSpeakerId)) || void 0 === Zp ? void 0 : Zp.dialogueSpeakerStyling;
            return op = pp.dialogueSpeakerId, {
              key: gp,
              display: {
                line: {
                  translationKey: pp.dialogueLineKey,
                  params: this.params(pp.dialogueLineParams)
                },
                speakerName: Tp,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(pp) {
        if (void 0 !== pp) return Object.fromEntries(Object.entries(pp).map((pp => {
          let [op, gp] = pp;
          return [op, "string" === typeof gp ? gp : this.translate(gp.translationKey)]
        })))
      }
    }
    var tZ = gp(756),
      eZ = gp(1597),
      fZ = gp(106);
    const KZ = "skyblockAutographsView";

    function NZ(pp) {
      const op = tZ.j[pp];
      return {
        label: op.chatTag.map((pp => pp.str)).join(""),
        icon: op.icon,
        colour: op.mainRGB
      }
    }
    class pT extends Bp {
      constructor(pp) {
        let op = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(pp, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = op, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      yl(pp) {
        this.signatures = pp.autographSignatures, pp.autographOpen ? this.show() : this.emit()
      }
      setTranslator(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = op, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var pp;
        const op = null !== (pp = this.signatures) && void 0 !== pp ? pp : [],
          gp = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          Zp = [...op].sort(((pp, op) => Number(null !== op.autographRank) - Number(null !== pp.autographRank) || op.autographSignedAtMs - pp.autographSignedAtMs)).map((pp => ({
            key: `${pp.autographSignedAtMs}|${pp.autographSignerName}`,
            name: (0, eZ.d)(pp.autographSignerName, !fZ.featureFlags.canSeeRealPlayerNames),
            rank: null === pp.autographRank ? null : NZ(pp.autographRank),
            signedOn: gp.format(pp.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: Zp,
          total: Zp.length,
          rankTotal: Zp.filter((pp => null !== pp.rank)).length
        }
      }
    }
    const oT = "skyblockHudView",
      gT = () => {},
      ZT = {
        getItem: () => null,
        setItem: gT,
        removeItem: gT
      };
    class TT {
      constructor(pp) {
        let {
          translate: op,
          translateWithIcons: gp,
          setMenuOpen: Zp = gT,
          dismissMenu: Tp = () => {
            Zp(!1)
          },
          publishSkills: zp = gT,
          publishQuests: Op = gT,
          publishQuestNotification: Dp = gT,
          publishDungeons: ap = gT,
          publishCollections: Bp = gT,
          publishMap: Ip = gT,
          publishHud: bp = gT,
          publishPortalTransit: jp = gT,
          publishDailyReward: qp = gT,
          publishMailbox: Cp = gT,
          publishQuestGraph: ip = gT,
          publishForge: Up = gT,
          publishSmuggler: rp = gT,
          publishKeepersChair: dp = gT,
          publishReachLog: Vp = gT,
          publishLampLight: vp = gT,
          publishMagmaward: Rp = gT,
          publishGlowtide: Fp = gT,
          publishGlowMeter: Ap = gT,
          publishHushWait: yp = gT,
          publishPassage: sp = gT,
          publishTideCharts: Jp = gT,
          publishRegulars: Lp = gT,
          publishHiddenWaters: kp = gT,
          publishDialogue: Mp = gT,
          publishAutographs: np = gT,
          isLoadingScreenUp: Xp = () => !1,
          onDailyRewardCoinLanded: mp = gT,
          onDailyRewardStarted: Wp = gT,
          onDailyRewardFinished: cp = gT,
          onDailyRewardItemLanded: Gp = gT,
          onMailboxStarted: wp = gT,
          journeyStorage: Pp = ZT,
          requestTracking: Hp = gT,
          requestTravel: Yp = gT,
          requestDungeonEnter: xp = gT,
          requestQuestJump: Qp = gT,
          requestQuestArrive: Ep = gT,
          requestForge: hp = gT,
          requestSmuggle: tp = gT,
          requestKeepersChairAim: ep = gT,
          requestReachLogOpen: fp = gT,
          requestLampLight: Kp = gT,
          requestDialogue: Np = gT
        } = pp;
        this.navigation = void 0, this.map = void 0, this.compass = new Sp, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = pp => pp, this.close = () => {
          for (const pp of this.panels) pp.close()
        }, this.setMenuOpen = Zp, this.publishHud = bp, this.portalTransit = new Ag(jp, Pp), this.magmaward = new RZ(Rp), this.glowtide = new AZ(Fp), this.glowMeter = new sZ(Ap), this.hushWait = new LZ(yp), this.dailyReward = new Jg(qp, (() => Xp() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (pp => {
          this.quests.setNotificationsHeld(pp)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), mp, Wp, cp, Gp);
        const po = pp => {
          this.panels.some((pp => pp.isOpen())) || (pp ? Tp() : this.setMenuOpen(!1))
        };
        this.skills = new Eo(zp, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), op, void 0, void 0, po), this.quests = new Ko(Op, Hp, op, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, po, Dp), this.dungeons = new og(ap, op, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, po, xp), this.collections = new Sg(Bp, op, (() => {
          this.beforePanelOpen(this.collections)
        }), po), this.map = new lp(Ip, Yp, op, (() => {
          this.beforePanelOpen(this.map)
        }), po), this.questGraph = new Gg(ip, op, (() => {
          this.beforePanelOpen(this.questGraph)
        }), po, Qp, Ep, Pp), this.forge = new ZZ(Up, op, (() => {
          this.beforePanelOpen(this.forge)
        }), po, hp), this.smuggler = new OZ(rp, op, (() => {
          this.beforePanelOpen(this.smuggler)
        }), po, tp), this.lampLight = new vZ(vp, op, Kp), this.keepersChair = new jZ(dp, op, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (pp => {
          this.lampLight.onChairClosed(), po(pp)
        }), ep), this.reachLog = new dZ(Vp, op, (() => {
          this.beforePanelOpen(this.reachLog)
        }), po, fp), this.passage = new lZ(sp, op, (() => {
          this.beforePanelOpen(this.passage)
        }), po), this.tideCharts = new GZ(Jp, op, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), po), this.regulars = new YZ(Lp, op, (() => {
          this.beforePanelOpen(this.regulars)
        }), (pp => {
          this.regulars.takeReturnToReachLog() && !pp && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), po(pp)
        })), this.hiddenWaters = new QZ(kp), this.dialogue = new hZ(Mp, op, (() => {
          this.beforePanelOpen(this.dialogue)
        }), po, Np), this.autographs = new pT(np, (() => {
          this.beforePanelOpen(this.autographs)
        }), po), this.mailbox = new ng(Cp, (() => Xp() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), wp), this.quests.translateWithIcons = null !== gp && void 0 !== gp ? gp : null, this.skills.onLevelUp = pp => {
          this.quests.notify(pp)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new xo(this.map, this.quests, this.compass, op)
      }
      getHudSnapshot() {
        const pp = this.hudSnapshot,
          op = this.dailyReward.getHeldCoins();
        return null === pp || op <= 0 || !("hudPurseCoins" in pp) ? pp : {
          ...pp,
          hudPurseCoins: Math.max(0, pp.hudPurseCoins - op)
        }
      }
      receiveHud(pp) {
        this.hudSnapshot = pp, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(pp) {
        this.setMenuOpen(!0);
        const op = pp === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = pp;
        for (const gp of this.panels) gp === pp || op && gp === this.reachLog || gp.close();
        this.openingPanel = null
      }
      setTranslator(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : op => this.resolveItemName(op, pp);
        this.quests.translateWithIcons = null !== gp && void 0 !== gp ? gp : null, this.navigation.setTranslator(pp, op), this.lampLight.setTranslator(pp, op), this.mailbox.setItemName(Zp);
        for (const Tp of this.panels) Tp.setTranslator(pp, op, Zp)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const pp of this.panels) pp.dispose()
      }
    }
    var zT = gp(1396),
      OT = gp.n(zT),
      DT = gp(18),
      aT = gp(41491),
      BT = gp(6167),
      IT = gp(2759),
      lT = gp(2552),
      bT = gp(38292),
      jT = gp(1521),
      qT = gp(1946),
      CT = gp(1620);

    function iT(pp) {
      let {
        controller: op,
        minimap: gp,
        children: Zp
      } = pp;
      const Tp = (0, qT.h)(oT, op.getHudSnapshot()),
        [zp, Op] = (0, Fp.useState)(op.skills.getSnapshot().overallLevel);
      (0, qT.f)(Qo, (pp => {
        Op(pp.overallLevel)
      }));
      const Dp = (0, Fp.useRef)(null);
      (0, qT.f)(sg, (pp => {
        ! function(pp, op) {
          if (null === pp || "function" !== typeof pp.animate) return;
          const gp = op ? 1.35 : 1.15;
          pp.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${gp})`
          }, {
            transform: "scale(1)"
          }], {
            duration: op ? 320 : 160,
            easing: "ease-out"
          }), pp.classList.toggle("Receiving", !op), op && (pp.classList.remove("Shine"), pp.offsetWidth, pp.classList.add("Shine"))
        }(Dp.current, pp)
      }));
      const {
        t: ap
      } = (0, jT.D)(), {
        isTouchScreen: Bp
      } = (0, DT.m)(["isTouchScreen"]), [Ip, lp] = (0, Fp.useState)(null);
      return (0, BT.p)(Ip, ".SkyblockRightHud"), null !== Tp || gp ? (0, CT.jsx)(aT.f, {
        placement: "topRight",
        children: (0, CT.jsxs)("div", {
          className: OT()("SkyblockRightHud", {
            TouchScreen: Bp
          }),
          children: [gp, null !== Tp && (0, CT.jsxs)("div", {
            ref: lp,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in Tp ? (0, CT.jsx)("div", {
              className: "SkyblockHudHelp",
              children: Tp.hudHelpText
            }) : (0, CT.jsxs)(CT.Fragment, {
              children: [(0, CT.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, CT.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, CT.jsx)("strong", {
                    style: {
                      color: bp.E.cyanUiText
                    },
                    children: ap(Tp.hudZoneNameKey)
                  }), null !== zp && (0, CT.jsx)("span", {
                    style: {
                      color: bp.E.goldUiText
                    },
                    children: ap("skyblockGame:level", {
                      level: (0, bT.g)(zp)
                    })
                  })]
                }), (0, CT.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: Dp,
                  children: [(0, CT.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, CT.jsx)(IT.b, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, bT.g)(Tp.hudPurseCoins)]
                })]
              }), Tp.hudClockText.length > 0 && (0, CT.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, CT.jsx)(lT.d, {
                  text: Tp.hudClockText
                })
              })]
            }), Zp, "hudZoneNameKey" in Tp && (0, CT.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var UT = gp(65729);

    function rT(pp) {
      let {
        controller: op
      } = pp;
      const {
        t: gp
      } = (0, jT.D)();
      return (0, CT.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: op.display.mountPlayer,
        title: gp("skyblockGame:mapYouAreHere"),
        children: (0, CT.jsx)(UT.e, {
          icon: "player"
        })
      })
    }
    const dT = gp(65934),
      VT = Object.fromEntries(dT.keys().map((pp => [pp.replace(/^\.\/(.*)\.png$/, "$1"), dT(pp)])));

    function vT(pp, op) {
      var gp;
      return null !== (gp = VT[pp]) && void 0 !== gp ? gp : VT[op]
    }

    function ST(pp) {
      let {
        imageKey: op,
        fallbackImageKey: gp,
        geometryKey: Zp,
        alt: Tp,
        className: zp
      } = pp;
      const [Op, Dp] = (0, Fp.useState)((() => function(pp, op) {
        return [{
          id: 0,
          imageKey: pp,
          geometryKey: op,
          phase: "shown"
        }]
      }(op, Zp))), ap = function(pp, op, gp) {
        const Zp = pp[pp.length - 1];
        if (Zp.imageKey === op && Zp.geometryKey === gp) return pp;
        const Tp = {
          id: Zp.id + 1,
          imageKey: op,
          geometryKey: gp,
          phase: "entering"
        };
        return Zp.geometryKey === gp ? [{
          ...Zp,
          phase: "leaving"
        }, Tp] : [Tp]
      }(Op, op, Zp);
      return ap !== Op && Dp(ap), (0, CT.jsx)(CT.Fragment, {
        children: ap.map((pp => (0, CT.jsx)("img", {
          className: OT()("SkyblockMapTerrainImage", zp, {
            Entering: "entering" === pp.phase,
            Leaving: "leaving" === pp.phase
          }),
          src: vT(pp.imageKey, gp),
          alt: "leaving" === pp.phase ? "" : Tp,
          onAnimationEnd: () => {
            Dp((op => function(pp, op) {
              return pp.flatMap((pp => pp.id !== op ? [pp] : "leaving" === pp.phase ? [] : [{
                ...pp,
                phase: "shown"
              }]))
            }(op, pp.id)))
          }
        }, pp.id)))
      })
    }
    var RT = gp(6654),
      FT = gp(1954);

    function AT(pp) {
      if ("Tab" !== pp.key) return;
      const op = Array.from(pp.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        gp = op.indexOf(document.activeElement);
      var Zp;
      if (pp.shiftKey && gp <= 0) pp.preventDefault(), null === (Zp = op.at(-1)) || void 0 === Zp || Zp.focus();
      else if (!pp.shiftKey && (-1 === gp || gp === op.length - 1)) {
        var Tp;
        pp.preventDefault(), null === (Tp = op[0]) || void 0 === Tp || Tp.focus()
      }
    }

    function yT() {
      const pp = (0, Fp.useRef)(null);
      return (0, Fp.useCallback)((op => {
        var gp;
        op ? (pp.current = document.activeElement, op.focus()) : null === (gp = pp.current) || void 0 === gp || gp.focus()
      }), [])
    }

    function sT(pp) {
      let {
        percent: op,
        label: gp,
        levelUpToken: Zp,
        colour: Tp
      } = pp;
      return (0, CT.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": gp,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": op,
        "aria-valuetext": gp,
        children: [(0, CT.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${op/100})`
          }
        }), null !== Zp && void 0 !== Zp && (0, CT.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": Tp
          }
        }, Zp)]
      })
    }

    function JT(pp) {
      let {
        mount: op
      } = pp;
      return (0, CT.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: op,
        hidden: !0,
        children: (0, CT.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, CT.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, CT.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function LT(pp, op, gp, Zp) {
      (0, Fp.useLayoutEffect)((() => {
        const Tp = pp.current;
        if (!gp || null === op || void 0 === op || !op.local || !Tp) return;
        const zp = Array.from(Tp.querySelectorAll(".SkyblockMapNode")),
          Op = [...op.points, ...op.portals],
          Dp = () => {
            const pp = Tp.clientWidth,
              gp = Tp.clientHeight,
              Dp = zp.map(((Tp, zp) => {
                const Dp = Op[zp];
                return {
                  id: Dp.id,
                  portal: zp >= op.points.length,
                  x: Dp.position[0] * pp / 100,
                  y: Dp.position[1] * gp / 100,
                  width: Tp.offsetWidth / Zp,
                  height: Tp.offsetHeight / Zp
                }
              })),
              ap = new Map(Op.map(((pp, op) => [pp.id, zp[op]])));
            for (const op of function(pp, op, gp) {
                const Zp = [],
                  Tp = [...pp].sort(((pp, op) => Number(op.portal) - Number(pp.portal) || pp.id.localeCompare(op.id)));
                for (const zp of Tp) {
                  const pp = pp => Math.max(zp.width / 2, Math.min(op - zp.width / 2, pp)),
                    Tp = pp => Math.max(zp.height / 2, Math.min(gp - zp.height / 2, pp)),
                    Op = [pp(zp.x)],
                    Dp = [Tp(zp.y)];
                  for (const op of Zp) Op.push(pp(op.x - (op.width + zp.width) / 2 - 4), pp(op.x + (op.width + zp.width) / 2 + 4)), Dp.push(Tp(op.y - (op.height + zp.height) / 2 - 4), Tp(op.y + (op.height + zp.height) / 2 + 4));
                  let ap = {
                      ...zp,
                      x: Op[0],
                      y: Dp[0]
                    },
                    Bp = 1 / 0,
                    Ip = 1 / 0;
                  for (const op of new Set(Op))
                    for (const pp of new Set(Dp)) {
                      let gp = 0;
                      for (const Op of Zp) gp += Math.max(0, (zp.width + Op.width) / 2 + 4 - Math.abs(op - Op.x)) * Math.max(0, (zp.height + Op.height) / 2 + 4 - Math.abs(pp - Op.y));
                      const Tp = (op - zp.x) ** 2 + (pp - zp.y) ** 2;
                      (gp < Bp || gp === Bp && Tp < Ip) && (ap = {
                        ...zp,
                        x: op,
                        y: pp
                      }, Bp = gp, Ip = Tp)
                    }
                  Zp.push(ap)
                }
                return Zp
              }(Dp, pp, gp)) {
              const pp = ap.get(op.id);
              pp.style.left = `${op.x}px`, pp.style.top = `${op.y}px`
            }
          };
        Dp();
        const ap = new ResizeObserver(Dp);
        ap.observe(Tp);
        for (const pp of zp) ap.observe(pp);
        return () => {
          ap.disconnect()
        }
      }), [pp, op, gp, Zp])
    }
    var kT = gp(65714),
      MT = gp(65699);

    function nT(pp) {
      var op, gp, Zp, Tp;
      let {
        controller: zp,
        navigation: Op
      } = pp;
      const Dp = (0, qT.h)(Ip, zp.getSnapshot()),
        {
          t: ap
        } = (0, jT.D)(),
        Bp = yT(),
        lp = Dp.presentation,
        bp = (0, Fp.useRef)(null),
        jp = (0, Fp.useRef)(null),
        qp = Boolean(Dp.open && (null === lp || void 0 === lp ? void 0 : lp.local) && lp.background),
        Cp = (0, kT.e)(bp, qp, `${Dp.open}|${Dp.tab}|${null===lp||void 0===lp||null===(op=lp.background)||void 0===op?void 0:op.geometryKey}`, null !== (gp = null === lp || void 0 === lp || null === (Zp = lp.background) || void 0 === Zp ? void 0 : Zp.ratio) && void 0 !== gp ? gp : 2);
      if (LT(jp, lp, Dp.open, Cp.view.zoom), !lp || !Dp.open) return null;
      const ip = lp.local ? lp.background : null,
        Up = {
          "--map-ratio": String(null !== (Tp = null === ip || void 0 === ip ? void 0 : ip.ratio) && void 0 !== Tp ? Tp : 2),
          backgroundColor: null === ip || void 0 === ip ? void 0 : ip.colour
        },
        rp = {
          "--map-zoom": String(Cp.view.zoom),
          transform: `translate(${100*Cp.view.x}%, ${100*Cp.view.y}%) scale(${Cp.view.zoom})`
        };
      return (0, CT.jsx)(RT.c, {
        show: Dp.open,
        close: zp.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, CT.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: Bp,
          onKeyDown: AT,
          children: [(0, CT.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, CT.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, CT.jsx)("h2", {
                id: "skyblockMapTitle",
                children: ap("skyblockGame:map")
              }), lp.minimap && (0, CT.jsx)("p", {
                children: lp.minimap.caption
              })]
            }), (0, CT.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((pp => (0, CT.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": pp === Dp.tab ? "true" : void 0,
                className: OT()({
                  Selected: pp === Dp.tab
                }),
                "aria-pressed": pp === Dp.tab,
                onClick: () => {
                  zp.selectTab(pp)
                },
                children: ap("local" === pp ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, pp)))
            }), (0, CT.jsx)(FT.i, {
              padIgnore: !0,
              onClick: zp.dismiss
            })]
          }), (0, CT.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, CT.jsxs)("div", {
              ref: bp,
              className: OT()("SkyblockMapCanvas", {
                Local: lp.local,
                Overview: !lp.local,
                Zoomed: Cp.view.zoom > 1
              }),
              style: Up,
              children: [(0, CT.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: qp ? rp : void 0,
                children: (0, CT.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: jp,
                  children: [ip && (0, CT.jsx)(ST, {
                    className: "SkyblockMapTerrain",
                    imageKey: ip.imageKey,
                    fallbackImageKey: ip.fallbackImageKey,
                    geometryKey: ip.geometryKey,
                    alt: ip.label
                  }), lp.local && (0, CT.jsx)(JT, {
                    mount: Op.display.mountMapSearchArea
                  }), !lp.local && (0, CT.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: lp.connections.map((pp => (0, CT.jsx)("line", {
                      className: OT()({
                        Explored: pp.explored
                      }),
                      x1: pp.start[0],
                      y1: pp.start[1],
                      x2: pp.end[0],
                      y2: pp.end[1]
                    }, pp.id)))
                  }), lp.points.map((pp => {
                    const op = !lp.local && pp.thumbnail ? VT[pp.thumbnail] : void 0;
                    return (0, CT.jsxs)("div", {
                      className: OT()("SkyblockMapNode", {
                        Current: pp.current
                      }),
                      style: {
                        left: `${pp.position[0]}%`,
                        top: `${pp.position[1]}%`
                      },
                      children: [(0, CT.jsxs)(FT.d, {
                        className: OT()("SkyblockMapPin", {
                          Unknown: !pp.visited,
                          Current: pp.current
                        }),
                        disabled: Dp.pending,
                        onClick: () => {
                          zp.travel(pp.travelKind, pp.travelId)
                        },
                        children: [op && (0, CT.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: op,
                          alt: ""
                        }), !op && (0, CT.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, CT.jsx)(UT.e, {
                            icon: pp.icon
                          })
                        }), (0, CT.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: pp.name
                        })]
                      }), pp.current && (0, CT.jsx)("span", {
                        className: OT()("SkyblockMapHereBadge", {
                          Above: pp.position[1] > 50
                        }),
                        children: ap("skyblockGame:mapYouAreHere")
                      })]
                    }, pp.id)
                  })), lp.portals.map((pp => (0, CT.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${pp.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${pp.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, CT.jsxs)(FT.d, {
                      className: "SkyblockMapPin",
                      disabled: Dp.pending,
                      onClick: () => {
                        zp.travel(pp.travelKind, pp.travelId)
                      },
                      children: [(0, CT.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: pp.colour
                        },
                        "aria-hidden": "true",
                        children: (0, CT.jsx)(UT.e, {
                          icon: pp.icon
                        })
                      }), (0, CT.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: pp.name
                      })]
                    })
                  }, pp.id))), lp.local && (0, CT.jsx)(rT, {
                    controller: Op
                  })]
                })
              }), qp && (0, CT.jsx)(MT.e, {
                zoom: Cp,
                zoomInLabel: ap("skyblockGame:mapZoomIn"),
                zoomOutLabel: ap("skyblockGame:mapZoomOut")
              }), (0, CT.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: Dp.feedback
              })]
            })
          }), (0, CT.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [lp.progress && (0, CT.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, CT.jsx)("span", {
                children: lp.progress
              }), (0, CT.jsx)(sT, {
                percent: lp.percent,
                label: lp.progress
              })]
            }), lp.noLandmarks && (0, CT.jsx)("span", {
              children: ap("skyblockGame:mapNoLandmarks")
            }), lp.canTravel && (0, CT.jsx)("span", {
              className: "SkyblockMapHint",
              children: ap("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function XT(pp) {
      let {
        view: op,
        controller: gp,
        navigation: Zp
      } = pp;
      const {
        t: Tp
      } = (0, jT.D)(), {
        isTouchScreen: zp
      } = (0, DT.m)(["isTouchScreen"]);
      return (0, CT.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": Tp("skyblockGame:mapLocal"),
        children: [zp && (0, CT.jsx)(FT.d, {
          className: "SkyblockMinimapOpen",
          onClick: gp.showLocal,
          children: Tp("skyblockGame:map")
        }), (0, CT.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: op.colour
          },
          children: [(0, CT.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: Zp.display.mountTerrain,
            style: {
              width: op.width,
              height: op.height
            },
            children: [(0, CT.jsx)(ST, {
              imageKey: op.imageKey,
              fallbackImageKey: op.fallbackImageKey,
              geometryKey: op.geometryKey,
              alt: op.label
            }), (0, CT.jsx)(JT, {
              mount: Zp.display.mountMinimapSearchArea
            }), op.markers.map((pp => (0, CT.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${pp.position[0]}%`,
                top: `${pp.position[1]}%`,
                color: pp.colour
              },
              title: pp.name,
              children: (0, CT.jsx)(UT.e, {
                icon: pp.icon
              })
            }, pp.id)))]
          }), (0, CT.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: Tp("skyblockGame:mapYouAreHere"),
            children: (0, CT.jsx)(UT.e, {
              icon: "player"
            })
          })]
        }), (0, CT.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: op.caption
        })]
      })
    }

    function mT(pp) {
      let {
        controller: op
      } = pp;
      return (0, CT.jsxs)("div", {
        className: "SkyblockCompass",
        ref: op.display.mountCompass,
        children: [(0, CT.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, CT.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, CT.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function WT(pp) {
      let {
        controller: op,
        surface: gp
      } = pp;
      const {
        t: Zp
      } = (0, jT.D)(), Tp = (0, qT.h)(Qo, op.getSnapshot()), zp = yT();
      return Tp.enabled ? (0, CT.jsxs)(CT.Fragment, {
        children: ["hud" === gp && (0, CT.jsx)(aT.f, {
          placement: "statBars",
          children: Tp.hud && (0, CT.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": Tp.hud.colour
            },
            children: [(0, CT.jsx)(sT, {
              percent: Tp.hud.skill.percent,
              label: Tp.hud.skill.xp,
              levelUpToken: Tp.hud.levelUpToken,
              colour: Tp.hud.colour
            }), (0, CT.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, CT.jsxs)("span", {
                children: [Tp.hud.skill.label, " \xb7 ", Tp.hud.skill.level]
              }), (0, CT.jsx)("span", {
                children: Tp.hud.gain
              })]
            })]
          })
        }), "hud" === gp && (0, CT.jsx)(aT.f, {
          children: Tp.hud && (0, CT.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, CT.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, CT.jsx)("strong", {
                children: Tp.hud.skill.label
              }), (0, CT.jsx)("span", {
                children: Tp.hud.gain
              })]
            }), (0, CT.jsx)(sT, {
              percent: Tp.hud.skill.percent,
              label: Tp.hud.skill.xp,
              levelUpToken: Tp.hud.levelUpToken,
              colour: Tp.hud.colour
            }), (0, CT.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, CT.jsx)("span", {
                children: Tp.hud.skill.level
              }), (0, CT.jsx)("span", {
                children: Tp.hud.skill.xp
              })]
            })]
          })
        }), "menu" === gp && (0, CT.jsx)(RT.c, {
          show: Tp.open,
          close: op.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, CT.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: zp,
            onKeyDown: AT,
            children: [(0, CT.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, CT.jsxs)("div", {
                children: [(0, CT.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: Zp("skyblockGame:skills")
                }), (0, CT.jsx)("p", {
                  children: Zp("skyblockGame:skillsIntro")
                })]
              }), (0, CT.jsx)(FT.i, {
                padIgnore: !0,
                onClick: op.dismiss
              })]
            }), (0, CT.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, CT.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: Tp.skills.map((pp => (0, CT.jsxs)(FT.d, {
                  className: OT()("SkyblockSkillCard", {
                    Selected: pp.selected
                  }),
                  ariaPressed: pp.selected,
                  onClick: () => {
                    op.select(pp.id)
                  },
                  children: [(0, CT.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, CT.jsx)(IT.b, {
                      itemName: pp.icon,
                      amount: 0
                    })
                  }), (0, CT.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, CT.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, CT.jsx)("strong", {
                        children: pp.label
                      }), (0, CT.jsx)("span", {
                        children: pp.level
                      })]
                    }), (0, CT.jsx)(sT, {
                      percent: pp.percent,
                      label: `${pp.label}: ${pp.xp}`
                    }), (0, CT.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: pp.xp
                    })]
                  })]
                }, pp.id)))
              }), Tp.detail && (0, CT.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, CT.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, CT.jsx)(IT.b, {
                    itemName: Tp.detail.icon,
                    amount: 0
                  })
                }), (0, CT.jsx)("h3", {
                  children: Tp.detail.label
                }), (0, CT.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: Tp.detail.level
                }), (0, CT.jsx)("p", {
                  children: Tp.detail.description
                }), (0, CT.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, CT.jsx)("strong", {
                    children: Zp("skyblockGame:currentBenefit")
                  }), (0, CT.jsx)("span", {
                    children: Tp.detail.benefit
                  })]
                }), (0, CT.jsx)(sT, {
                  percent: Tp.detail.percent,
                  label: Tp.detail.xp
                }), (0, CT.jsx)("p", {
                  children: Tp.detail.xp
                }), (0, CT.jsx)("h4", {
                  children: Zp("skyblockGame:earnXp")
                }), (0, CT.jsx)("ul", {
                  children: Tp.detail.sources.map((pp => (0, CT.jsx)("li", {
                    children: pp
                  }, pp)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var cT = gp(1847),
      GT = gp(7478),
      wT = gp(432);

    function PT(pp) {
      let {
        item: op
      } = pp;
      return (0, CT.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, CT.jsx)(IT.b, {
          itemName: op,
          amount: 0
        })
      })
    }

    function HT(pp) {
      let {
        name: op,
        percent: gp,
        progress: Zp
      } = pp;
      return (0, CT.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, CT.jsx)(sT, {
          percent: gp,
          label: `${(0,wT.rb)(op)}: ${Zp}`
        }), (0, CT.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: Zp
        })]
      })
    }

    function uT(pp) {
      let {
        subquests: op,
        showDescriptions: gp = !1
      } = pp;
      return (0, CT.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: op.map((pp => {
          const op = gp && "completed" === pp.status,
            Zp = (0, CT.jsxs)("li", {
              className: OT()("SkyblockQuestStep", pp.status, {
                JustFinished: pp.justFinished,
                JustUnlocked: pp.justUnlocked
              }),
              tabIndex: op ? 0 : void 0,
              children: [null !== pp.iconItem && (0, CT.jsx)(PT, {
                item: pp.iconItem
              }), null === pp.iconItem && (0, CT.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === pp.status ? "\u2713" : "skipped" === pp.status ? "\u2212" : "\u25cb"
              }), (0, CT.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, CT.jsx)("strong", {
                  children: (0, CT.jsx)(GT.b, {
                    text: pp.name
                  })
                }), gp && !op && (0, CT.jsx)("span", {
                  children: (0, CT.jsx)(GT.b, {
                    text: pp.description
                  })
                }), null !== pp.barPercent && (0, CT.jsx)(HT, {
                  name: pp.name,
                  percent: pp.barPercent,
                  progress: pp.progress
                }), null === pp.barPercent && !op && (0, CT.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: pp.statusLabel
                })]
              })]
            }, pp.id);
          return op ? (0, CT.jsx)(cT.d, {
            delayShow: 200,
            tooltipInner: (0, CT.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, CT.jsx)("span", {
                children: (0, CT.jsx)(GT.b, {
                  text: pp.description
                })
              }), (0, CT.jsx)("strong", {
                children: pp.statusLabel
              })]
            }),
            children: Zp
          }, pp.id) : Zp
        }))
      })
    }

    function YT(pp) {
      let {
        quest: op,
        select: gp
      } = pp;
      const {
        t: Zp
      } = (0, jT.D)(), Tp = op.focusStep;
      return (0, CT.jsxs)(FT.d, {
        className: OT()("SkyblockQuestCard", {
          Selected: op.selected,
          Tracked: op.tracked
        }),
        onClick: () => {
          gp(op.id)
        },
        children: [(0, CT.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, CT.jsx)("strong", {
            children: (0, CT.jsx)(GT.b, {
              text: op.name
            })
          }), op.tracked && (0, CT.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: Zp("skyblockGame:currentQuest")
          })]
        }), Tp && (0, CT.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== Tp.iconItem && (0, CT.jsx)(PT, {
            item: Tp.iconItem
          }), (0, CT.jsx)(HT, {
            name: Tp.name,
            percent: Tp.barPercent,
            progress: Tp.progress
          })]
        }), (0, CT.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: op.progress
        })]
      })
    }

    function xT(pp) {
      let {
        controller: op,
        surface: gp
      } = pp;
      const Zp = (0, qT.h)(eo, op.getSnapshot()),
        {
          t: Tp
        } = (0, jT.D)(),
        zp = yT();
      return Zp.enabled ? (0, CT.jsxs)(CT.Fragment, {
        children: ["hud" === gp && (0, CT.jsx)(CT.Fragment, {
          children: Zp.tracked && (0, CT.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: to,
            children: (0, CT.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [Zp.trackedStepPulse > 0 && (0, CT.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, Zp.trackedStepPulse), (0, CT.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: Tp("skyblockGame:currentQuest")
              }), (0, CT.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, CT.jsx)("strong", {
                  children: (0, CT.jsx)(GT.b, {
                    text: Zp.tracked.name
                  })
                }), null !== Zp.tracked.clock && (0, CT.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: Zp.tracked.clock
                })]
              }), (0, CT.jsx)(uT, {
                subquests: Zp.tracked.subquests
              })]
            })
          })
        }), "menu" === gp && (0, CT.jsx)(RT.c, {
          show: Zp.open,
          close: op.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, CT.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: zp,
            onKeyDown: AT,
            children: [(0, CT.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, CT.jsx)("div", {
                children: (0, CT.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: Tp("skyblockGame:quests")
                })
              }), (0, CT.jsx)(FT.i, {
                padIgnore: !0,
                onClick: op.dismiss
              })]
            }), (0, CT.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, CT.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, CT.jsx)("h3", {
                  children: Tp("skyblockGame:current")
                }), 0 === Zp.active.length && (0, CT.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: Tp("skyblockGame:noActiveQuests")
                }), Zp.active.map((pp => (0, CT.jsx)(YT, {
                  quest: pp,
                  select: op.select
                }, pp.id))), (0, CT.jsx)("h3", {
                  children: (0, CT.jsxs)("button", {
                    type: "button",
                    className: OT()("SkyblockQuestSectionToggle", {
                      Expanded: Zp.completedExpanded
                    }),
                    "aria-expanded": Zp.completedExpanded,
                    onClick: op.toggleCompleted,
                    children: [(0, CT.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), Tp("skyblockGame:completed"), (0, CT.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: Zp.completed.length
                    })]
                  })
                }), Zp.completedExpanded && 0 === Zp.completed.length && (0, CT.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: Tp("skyblockGame:noCompletedQuests")
                }), Zp.completedExpanded && Zp.completed.map((pp => (0, CT.jsx)(YT, {
                  quest: pp,
                  select: op.select
                }, pp.id)))]
              }), Zp.detail && (0, CT.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [Zp.detail.completed && (0, CT.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: Tp("skyblockGame:completedQuest")
                }), (0, CT.jsx)("h3", {
                  children: (0, CT.jsx)(GT.b, {
                    text: Zp.detail.name
                  })
                }), (0, CT.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, CT.jsx)(GT.b, {
                    text: Zp.detail.description
                  })
                }), (0, CT.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [Zp.detail.progress, null !== Zp.detail.clock && (0, CT.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: Zp.detail.clock
                  })]
                }), (0, CT.jsx)(uT, {
                  subquests: Zp.detail.subquests,
                  showDescriptions: !0
                }), Zp.detail.tracked && (0, CT.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: Zp.detail.trackLabel
                }), !Zp.detail.completed && !Zp.detail.tracked && (0, CT.jsx)(FT.m, {
                  onClick: op.trackSelected,
                  disabled: !Zp.detail.canTrack,
                  children: Zp.detail.trackLabel
                }), Zp.detail.canViewDialogue && (0, CT.jsx)(FT.d, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: op.viewDialogue,
                  children: Tp("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var QT = gp(1875),
      ET = gp(4773);

    function hT(pp, op, gp, Zp, Tp) {
      const zp = pp => "linear" === Tp ? pp : {
          oO: Tp,
          point: pp
        },
        Op = {};
      for (const [Dp, ap] of Zp)
        for (const [op, gp] of Object.entries(pp(Dp, ap, zp))) Op[op] ??= {
          timeline: []
        }, Op[op].timeline.push(gp);
      return {
        ez: op,
        loop: gp,
        Kz: Op
      }
    }
    const tT = .547,
      eT = .022,
      fT = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      KT = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function NT(pp, op, gp) {
      const {
        drop: Zp = 0,
        shift: Tp = 0,
        torso: zp = 0,
        nod: Op = 0,
        tilt: Dp = 0,
        legs: ap = [0, 0],
        arms: Bp = 0,
        spread: Ip = 0
      } = op, lp = tT * Math.cos(zp) - eT * Math.sin(zp), bp = tT * Math.sin(zp) + eT * Math.cos(zp), jp = gp([0, -Zp, Tp]);
      return {
        LowerBody: {
          timeFraction: pp,
          position: jp,
          rotation: gp([0, 0, 0])
        },
        UpperBody: {
          timeFraction: pp,
          position: jp,
          rotation: gp([zp, 0, Dp])
        },
        HeadMesh: {
          timeFraction: pp,
          position: gp([0, lp - tT - Zp, bp - eT + Tp]),
          rotation: gp([zp + Op, 0, Dp])
        },
        LegLeftMesh: {
          timeFraction: pp,
          rotation: gp([ap[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: pp,
          rotation: gp([ap[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: pp,
          rotation: gp([Bp, 0, Ip])
        },
        ArmRightMesh: {
          timeFraction: pp,
          rotation: gp([Bp, 0, -Ip])
        }
      }
    }

    function pz(pp, op, gp) {
      return hT(NT, pp, op, gp, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function oz(pp) {
      return "number" === typeof pp ? [pp, pp] : pp
    }

    function gz(pp, op, gp) {
      const {
        rise: Zp = 0,
        shift: Tp = 0,
        torso: zp = 0,
        twist: Op = 0,
        tilt: Dp = 0,
        nod: ap = 0,
        cock: Bp = 0,
        arms: Ip = 0,
        spread: lp = 0
      } = op, [bp, jp] = oz(Ip), [qp, Cp] = oz(lp);
      return {
        TorsoNode: {
          timeFraction: pp,
          position: gp([0, Zp, Tp]),
          rotation: gp([zp, Op, Dp])
        },
        HeadMesh: {
          timeFraction: pp,
          rotation: gp([ap, 0, Bp])
        },
        ArmLeftMesh: {
          timeFraction: pp,
          rotation: gp([bp, 0, qp])
        },
        ArmRightMesh: {
          timeFraction: pp,
          rotation: gp([jp, 0, -Cp])
        }
      }
    }
    const Zz = [1.0625, -1, 0];

    function Tz(pp) {
      return "number" === typeof pp ? [pp, pp] : pp
    }

    function zz(pp, op, gp) {
      const {
        drop: Zp = 0,
        shift: Tp = 0,
        torso: zp = 0,
        tilt: Op = 0,
        nod: Dp = 0,
        cock: ap = 0,
        legs: Bp = [0, 0],
        arms: Ip = 0,
        spread: lp = 0
      } = op, [bp, jp] = Tz(Ip), [qp, Cp] = Tz(lp), ip = -zp, Up = -Op, [rp, dp, Vp] = function(pp, op) {
        const [gp, Zp, Tp] = [-Zz[0], Zz[1], -Zz[2]], zp = gp * Math.cos(op) - Zp * Math.sin(op), Op = gp * Math.sin(op) + Zp * Math.cos(op);
        return [zp - gp, -(Op * Math.cos(pp) - Tp * Math.sin(pp) - Zp), Op * Math.sin(pp) + Tp * Math.cos(pp) - Tp]
      }(ip, Up), vp = gp([0, -Zp, Tp]);
      return {
        TorsoNode: {
          timeFraction: pp,
          position: gp([rp, dp - Zp, Vp + Tp]),
          rotation: gp([ip, 0, Up])
        },
        HeadMesh: {
          timeFraction: pp,
          rotation: gp([-Dp, 0, -ap])
        },
        ArmLeftMesh: {
          timeFraction: pp,
          rotation: gp([-bp, 0, -qp])
        },
        ArmRightMesh: {
          timeFraction: pp,
          rotation: gp([-jp, 0, Cp])
        },
        LegLeftMesh: {
          timeFraction: pp,
          position: vp,
          rotation: gp([-Bp[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: pp,
          position: vp,
          rotation: gp([-Bp[1], 0, 0])
        }
      }
    }
    var Oz = gp(41198),
      Dz = gp(44455),
      az = gp(41189);

    function Bz(pp, op, gp) {
      var Zp, Tp;
      const zp = function() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return pp + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - pp) * gp
        },
        [Op, Dp] = null !== (Zp = pp.legs) && void 0 !== Zp ? Zp : [0, 0],
        [ap, Bp] = null !== (Tp = op.legs) && void 0 !== Tp ? Tp : [0, 0];
      return {
        drop: zp(pp.drop, op.drop),
        shift: zp(pp.shift, op.shift),
        torso: zp(pp.torso, op.torso),
        nod: zp(pp.nod, op.nod),
        tilt: zp(pp.tilt, op.tilt),
        legs: [zp(Op, ap), zp(Dp, Bp)],
        arms: zp(pp.arms, op.arms),
        spread: zp(pp.spread, op.spread)
      }
    }
    const Iz = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      lz = pz(4400, !0, [
        [0, Iz],
        [.16, {
          ...Iz,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, Iz],
        [.44, {
          ...Iz,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, Bz(Iz, fT, .7)],
        [.66, Bz(Iz, fT, .78)],
        [.74, Bz(Iz, KT, .65)],
        [.86, {
          ...Iz,
          drop: .14
        }],
        [1, Iz]
      ], "catmull-rom-spline"),
      bz = {
        ...Iz,
        drop: .14,
        torso: .3,
        spread: .4
      },
      jz = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      qz = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      Cz = {
        caveGolem: lz,
        magmaGolem: pz(3600, !0, [
          [0, bz],
          [.12, {
            ...bz,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...bz,
            tilt: -.08
          }],
          [.4, {
            ...bz,
            tilt: .06,
            drop: .11
          }],
          [.52, Bz(bz, fT, .9)],
          [.62, Bz(bz, KT, .8)],
          [.7, Bz(bz, KT, .45)],
          [.78, Bz(bz, KT, .85)],
          [.9, {
            ...bz,
            drop: .17
          }],
          [1, bz]
        ], "catmull-rom-spline"),
        frostWraith: function(pp, op, gp) {
          return hT(gz, pp, op, gp, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, jz],
          [.14, {
            ...jz,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...jz,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...jz,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...jz,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...jz,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...jz,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...jz,
            rise: .16,
            tilt: -.04
          }],
          [1, jz]
        ], "catmull-rom-spline"),
        tikiTerror: function(pp, op, gp) {
          return hT(zz, pp, op, gp, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, qz],
          [.16, {
            ...qz,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, qz],
          [.44, {
            ...qz,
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
            ...qz,
            drop: .1
          }],
          [1, qz]
        ], "catmull-rom-spline")
      },
      iz = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      Uz = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      rz = Object.fromEntries(Object.entries(Cz).map((pp => {
        let [op, gp] = pp;
        return [op, (0, az.d)((0, Oz.h)(gp), op)]
      })));

    function dz(pp) {
      const op = function(pp) {
        var op;
        const gp = (0, Dz.d)(pp).poseRig;
        return null !== (op = Uz[pp]) && void 0 !== op ? op : void 0 === gp ? null : iz[gp]
      }(pp);
      return null === op ? null : rz[op]
    }

    function Vz(pp) {
      return {
        "--difficulty-colour": pp
      }
    }
    const vz = (0, Fp.lazy)((() => (0, ET.d)(gp.e(276).then((() => gp(67839))), (pp => pp.MobPreview))));

    function Sz(pp) {
      var op, gp, Zp;
      let {
        picker: Tp,
        controller: zp
      } = pp;
      const {
        t: Op
      } = (0, jT.D)(), Dp = yT(), {
        page: ap
      } = Tp;
      return (0, CT.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: Dp,
        onKeyDown: pp => {
          "ArrowLeft" === pp.key ? (pp.preventDefault(), pp.stopPropagation(), zp.previous()) : "ArrowRight" === pp.key ? (pp.preventDefault(), pp.stopPropagation(), zp.next()) : AT(pp)
        },
        style: Vz(ap.colour),
        children: [(0, CT.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, CT.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: Tp.dungeonName
          }), (0, CT.jsx)(FT.i, {
            padIgnore: !0,
            onClick: zp.dismiss
          })]
        }), (0, CT.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, CT.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, CT.jsx)(FT.d, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !Tp.canPrevious,
              onClick: zp.previous,
              children: (0, CT.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, CT.jsx)(QT.e, {
                  name: "angle-up"
                })
              })
            }), (0, CT.jsxs)("div", {
              className: OT()("SkyblockBossPickerBoss", {
                Locked: !ap.unlocked
              }),
              children: [null !== ap.bossMobType && (0, CT.jsx)(Fp.Suspense, {
                fallback: (0, CT.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, CT.jsx)(vz, {
                  className: "SkyblockBossPickerModel",
                  mobType: ap.bossMobType,
                  variation: ap.bossMobVariation,
                  animation: null !== (op = dz(ap.bossMobType)) && void 0 !== op ? op : void 0
                })
              }), null === ap.bossMobType && (0, CT.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, CT.jsx)(FT.d, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !Tp.canNext,
              onClick: zp.next,
              children: (0, CT.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, CT.jsx)(QT.e, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, CT.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, CT.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [ap.beaten && (0, CT.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), ap.label]
            }), (0, CT.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (gp = ap.bossName) && void 0 !== gp ? gp : "???"
            }), (0, CT.jsxs)("span", {
              className: OT()("SkyblockBossPickerRecord", {
                Locked: null !== ap.lockedHint
              }),
              children: [null !== ap.lockedHintHighlight && (0, CT.jsxs)(CT.Fragment, {
                children: [ap.lockedHintHighlight.before, (0, CT.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: Vz(ap.lockedHintHighlight.colour),
                  children: [null !== ap.lockedHintHighlight.icon && (0, CT.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, CT.jsx)(IT.b, {
                      itemName: ap.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), ap.lockedHintHighlight.name]
                }), ap.lockedHintHighlight.after]
              }), null === ap.lockedHintHighlight && (null !== (Zp = ap.lockedHint) && void 0 !== Zp ? Zp : ap.summary)]
            })]
          }), (0, CT.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: Tp.pages.map((pp => (0, CT.jsx)("span", {
              className: OT()("SkyblockBossPickerDot", {
                Current: pp.current,
                Locked: !pp.unlocked
              }),
              style: Vz(pp.colour)
            }, pp.difficulty)))
          }), (0, CT.jsx)(FT.s, {
            className: "SkyblockBossPickerFight",
            disabled: !ap.unlocked,
            onClick: zp.enter,
            children: Op("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function Rz(pp) {
      let {
        dungeon: op,
        select: gp
      } = pp;
      return (0, CT.jsxs)(FT.d, {
        className: OT()("SkyblockDungeonCard", {
          Selected: op.selected
        }),
        onClick: () => {
          gp(op.id)
        },
        children: [(0, CT.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, CT.jsx)("strong", {
            children: op.name
          }), (0, CT.jsx)("span", {
            children: op.beatenSummary
          })]
        }), (0, CT.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: op.difficulties.map((pp => (0, CT.jsxs)("span", {
            className: OT()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: pp.beaten
            }),
            style: Vz(pp.colour),
            title: pp.summary,
            children: [pp.beaten && (0, CT.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), pp.label]
          }, pp.difficulty)))
        })]
      })
    }

    function Fz(pp) {
      let {
        controller: op
      } = pp;
      const gp = (0, qT.h)(pg, op.getSnapshot()),
        {
          t: Zp
        } = (0, jT.D)(),
        Tp = yT();
      return gp.enabled ? (0, CT.jsxs)(RT.c, {
        show: gp.open,
        close: op.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [gp.picker && (0, CT.jsx)(Sz, {
          picker: gp.picker,
          controller: op
        }), !gp.picker && (0, CT.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: Tp,
          onKeyDown: AT,
          children: [(0, CT.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, CT.jsxs)("div", {
              children: [(0, CT.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: Zp("skyblockGame:dungeons")
              }), (0, CT.jsx)("p", {
                children: Zp("skyblockGame:dungeonsIntro")
              })]
            }), (0, CT.jsx)(FT.i, {
              padIgnore: !0,
              onClick: op.dismiss
            })]
          }), (0, CT.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, CT.jsx)("div", {
              className: "SkyblockDungeonList",
              children: gp.dungeons.map((pp => (0, CT.jsx)(Rz, {
                dungeon: pp,
                select: op.select
              }, pp.id)))
            }), gp.detail && (0, CT.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, CT.jsx)("h3", {
                children: gp.detail.name
              }), (0, CT.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: gp.detail.difficulties.map((pp => (0, CT.jsxs)("li", {
                  className: OT()("SkyblockDungeonRecord", {
                    Beaten: pp.beaten
                  }),
                  children: [(0, CT.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: Vz(pp.colour),
                    children: [pp.beaten && (0, CT.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), pp.label]
                  }), (0, CT.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: pp.summary
                  })]
                }, pp.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function Az(pp) {
      let {
        collection: op,
        select: gp
      } = pp;
      return (0, CT.jsxs)(FT.d, {
        className: OT()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: op.selected,
          Locked: op.locked
        }),
        ariaPressed: op.selected,
        onClick: () => {
          gp(op.id)
        },
        children: [(0, CT.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, CT.jsx)(IT.b, {
            itemName: op.icon,
            amount: 0
          })
        }), (0, CT.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, CT.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, CT.jsx)("strong", {
              children: op.name
            }), (0, CT.jsx)("span", {
              children: op.tier
            })]
          }), (0, CT.jsx)(sT, {
            percent: op.percent,
            label: `${op.name}: ${op.progress}`
          }), (0, CT.jsx)("span", {
            className: "SkyblockSkillXp",
            children: op.progress
          })]
        })]
      })
    }

    function yz(pp) {
      let {
        collection: op
      } = pp;
      const {
        t: gp
      } = (0, jT.D)();
      return (0, CT.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, CT.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, CT.jsx)(IT.b, {
            itemName: op.icon,
            amount: 0
          })
        }), (0, CT.jsx)("h3", {
          children: op.name
        }), (0, CT.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: op.tier
        }), (0, CT.jsx)("p", {
          children: op.locked ? gp("skyblockGame:collectionLocked") : op.count
        }), null !== op.nextReward && (0, CT.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, CT.jsx)("strong", {
            children: gp("skyblockGame:collectionNextReward")
          }), (0, CT.jsx)("span", {
            children: op.nextReward
          })]
        }), (0, CT.jsx)(sT, {
          percent: op.percent,
          label: op.progress
        }), (0, CT.jsx)("p", {
          children: op.progress
        })]
      })
    }

    function sz(pp) {
      let {
        controller: op
      } = pp;
      const gp = (0, qT.h)(vg, op.getSnapshot()),
        {
          t: Zp
        } = (0, jT.D)(),
        Tp = yT();
      return gp.enabled ? (0, CT.jsx)(RT.c, {
        show: gp.open,
        close: op.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, CT.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: Tp,
          onKeyDown: AT,
          children: [(0, CT.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, CT.jsxs)("div", {
              children: [(0, CT.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: Zp("skyblockGame:collections")
              }), (0, CT.jsxs)("p", {
                children: [Zp("skyblockGame:collectionsIntro"), " ", gp.tiersUnlocked]
              })]
            }), (0, CT.jsx)(FT.i, {
              padIgnore: !0,
              onClick: op.dismiss
            })]
          }), (0, CT.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: gp.categories.map((pp => (0, CT.jsxs)(FT.d, {
              className: OT()("SkyblockCollectionCategory", {
                Selected: pp.selected
              }),
              ariaPressed: pp.selected,
              padTabSelected: pp.selected,
              onClick: () => {
                op.selectCategory(pp.id)
              },
              children: [(0, CT.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, CT.jsx)(IT.b, {
                  itemName: pp.icon,
                  amount: 0
                })
              }), (0, CT.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, CT.jsx)("strong", {
                  children: pp.label
                }), (0, CT.jsx)("span", {
                  children: pp.tiers
                })]
              })]
            }, pp.id)))
          }), (0, CT.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, CT.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: gp.collections.map((pp => (0, CT.jsx)(Az, {
                collection: pp,
                select: op.select
              }, pp.id)))
            }), gp.detail && (0, CT.jsx)(yz, {
              collection: gp.detail
            })]
          })]
        })
      }) : null
    }
    const Jz = ["completed", "active", "available", "locked"],
      Lz = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function kz(pp) {
      let {
        controller: op
      } = pp;
      const gp = (0, qT.h)(Xg, op.getSnapshot()),
        {
          t: Zp
        } = (0, jT.D)(),
        Tp = yT();
      return gp.enabled ? (0, CT.jsx)(RT.c, {
        show: gp.open,
        close: op.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, CT.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: Tp,
          onKeyDown: AT,
          children: [(0, CT.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, CT.jsxs)("div", {
              children: [(0, CT.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: Zp("skyblockDevQuests:title")
              }), (0, CT.jsx)("p", {
                children: Zp("skyblockDevQuests:intro")
              })]
            }), (0, CT.jsx)(FT.i, {
              onClick: op.dismiss
            })]
          }), (0, CT.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [Jz.map((pp => (0, CT.jsx)("span", {
              className: OT()("SkyblockQuestGraphLegendState", pp),
              children: Zp(`skyblockDevQuests:state_${pp}`)
            }, pp))), Lz.map((pp => (0, CT.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, CT.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, CT.jsx)("line", {
                  className: OT()("SkyblockQuestGraphEdge", pp),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), Zp(`skyblockDevQuests:edge_${pp}`)]
            }, pp)))]
          }), (0, CT.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, CT.jsxs)("div", {
              className: OT()("SkyblockQuestGraphCanvas", {
                Planning: gp.planning
              }),
              style: {
                width: gp.width,
                height: gp.height
              },
              children: [(0, CT.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: gp.width,
                height: gp.height,
                "aria-hidden": "true",
                children: [(0, CT.jsx)("defs", {
                  children: (0, CT.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, CT.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), gp.edges.map((pp => (0, CT.jsx)("path", {
                  className: OT()("SkyblockQuestGraphEdge", pp.kind, {
                    InPlan: pp.inPlan
                  }),
                  d: pp.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, pp.key)))]
              }), gp.nodes.map((pp => (0, CT.jsxs)("button", {
                type: "button",
                className: OT()("SkyblockQuestGraphNode", pp.state, {
                  InPlan: pp.inPlan,
                  Hovered: pp.hovered
                }),
                style: {
                  left: pp.left,
                  top: pp.top,
                  width: 190,
                  height: 52
                },
                title: pp.id,
                onMouseEnter: () => {
                  op.hover(pp.id)
                },
                onMouseLeave: () => {
                  op.hover(null)
                },
                onFocus: () => {
                  op.hover(pp.id)
                },
                onBlur: () => {
                  op.hover(null)
                },
                onClick: () => {
                  op.jump(pp.id)
                },
                children: [(0, CT.jsx)("strong", {
                  children: pp.name
                }), (0, CT.jsx)("span", {
                  children: pp.detail
                })]
              }, pp.id)))]
            })
          })]
        })
      }) : null
    }
    const Mz = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      nz = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${hg}ms`,
        "--forge-duration": "2150ms"
      },
      Xz = Array.from({
        length: 18
      }, ((pp, op) => ({
        "--ember-left": `${(4+92*(.618034*op%1)).toFixed(1)}%`,
        "--ember-size": 3 + op % 3 * 2 + "px",
        "--ember-drift": 14 * (op % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*op%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*op%8).toFixed(2)}s`
      })));

    function mz(pp) {
      if (pp.style.removeProperty("--part-size"), null === pp.parentElement || "wrap" === getComputedStyle(pp.parentElement).flexWrap) return;
      const op = [...pp.children],
        gp = getComputedStyle(pp),
        Zp = parseFloat(gp.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        Tp = (pp.clientHeight - parseFloat(gp.rowGap) * (op.length - 1)) / op.length,
        zp = op.map((pp => {
          const op = getComputedStyle(pp),
            gp = pp.querySelector("h3"),
            zp = pp.querySelector(".SkyblockForgeParts");
          if (null === gp || null === zp) return Zp;
          const Op = Tp - parseFloat(op.paddingTop) - parseFloat(op.paddingBottom) - gp.offsetHeight - parseFloat(getComputedStyle(gp).marginBottom),
            Dp = parseFloat(getComputedStyle(zp).columnGap),
            ap = zp.children.length;
          let Bp = 0;
          for (let Zp = 1; Zp <= ap; Zp++) {
            const pp = Math.ceil(ap / Zp);
            Bp = Math.max(Bp, Math.min((zp.clientWidth - Dp * (Zp - 1)) / Zp, (Op - Dp * (pp - 1)) / pp))
          }
          return Bp
        }));
      pp.style.setProperty("--part-size", `${Math.floor(Math.max(Zp,Math.min(...zp)))}px`)
    }

    function Wz(pp) {
      var op, gp, Zp, Tp, zp;
      let {
        controller: Op
      } = pp;
      const Dp = (0, qT.h)(oZ, Op.getSnapshot()),
        {
          t: ap
        } = (0, jT.D)(),
        Bp = yT(),
        Ip = function() {
          const pp = (0, Fp.useRef)(null),
            op = (0, Fp.useRef)(null);
          return (0, Fp.useLayoutEffect)((() => {
            null !== pp.current && mz(pp.current)
          })), (0, Fp.useCallback)((gp => {
            var Zp;
            null === (Zp = op.current) || void 0 === Zp || Zp.disconnect(), op.current = null, pp.current = gp, null !== gp && (op.current = new ResizeObserver((() => {
              mz(gp)
            })), op.current.observe(gp))
          }), [])
        }(),
        lp = function(pp) {
          const op = (0, Fp.useRef)(null);
          return (0, Fp.useLayoutEffect)((() => {
            const pp = op.current;
            if (null !== pp) {
              pp.style.removeProperty("font-size");
              for (let op = 1.7; op > 1.1 && pp.scrollWidth > pp.clientWidth; op -= .1) pp.style.fontSize = op - .1 + "rem"
            }
          }), [pp]), (0, Fp.useCallback)((pp => {
            op.current = pp
          }), [])
        }(null === (op = Dp.preview) || void 0 === op ? void 0 : op.name),
        jp = (0, Fp.useRef)(null),
        qp = (0, Fp.useRef)({}),
        Cp = Dp.forging,
        ip = null !== (gp = null === Cp || void 0 === Cp ? void 0 : Cp.preview.tier) && void 0 !== gp ? gp : 0,
        Up = null !== (Zp = null === Cp || void 0 === Cp ? void 0 : Cp.preview.named) && void 0 !== Zp && Zp,
        rp = (0, Fp.useMemo)((() => {
          return null === Cp ? null : {
            flames: (pp = ip, op = Up, Array.from({
              length: 26 + 6 * pp + (op ? 20 : 0)
            }, ((pp, op) => {
              const gp = op < 6,
                Zp = Math.random() * Math.PI * 2,
                Tp = gp ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                zp = Math.cos(Zp) * Tp,
                Op = Math.sin(Zp) * Tp - 2 - 3 * Math.random(),
                Dp = Math.random(),
                [ap, Bp, Ip] = gp ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : Dp < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : Dp < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [Dp < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": ap,
                "--x0": `${(.15*zp).toFixed(2)}rem`,
                "--y0": `${(.15*Op).toFixed(2)}rem`,
                "--x": `${zp.toFixed(2)}rem`,
                "--y": `${Op.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${Bp.toFixed(2)}rem`,
                "--duration": `${Math.round(Ip)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: fg(ip, Up)
          };
          var pp, op
        }), [null === Cp || void 0 === Cp ? void 0 : Cp.id]);
      if (!Dp.enabled) return null;
      const dp = Dp.preview,
        Vp = Dp.arriving,
        vp = null !== Vp && !Vp.sameSword,
        Sp = null !== dp && (0, CT.jsx)(IT.b, {
          itemName: dp.baseSword,
          amount: 0,
          enchantmentTier: dp.enchantmentTier
        });
      return (0, CT.jsx)(RT.c, {
        show: Dp.open,
        close: Op.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, CT.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: Bp,
          onKeyDown: AT,
          children: [(0, CT.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: Xz.map(((pp, op) => (0, CT.jsx)("span", {
              style: pp
            }, op)))
          }), (0, CT.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, CT.jsxs)("div", {
              children: [(0, CT.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: ap("skyblockGame:forgeTitle")
              }), (0, CT.jsx)("p", {
                children: ap("skyblockGame:forgeIntro")
              })]
            }), (0, CT.jsx)(FT.i, {
              onClick: Op.dismiss
            })]
          }), (0, CT.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, CT.jsx)("div", {
              ref: Ip,
              className: OT()("SkyblockForgeSlots", {
                Locked: null !== Cp
              }),
              children: Dp.slots.map((pp => (0, CT.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, CT.jsx)("h3", {
                  children: pp.label
                }), (0, CT.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: pp.parts.map((op => (0, CT.jsx)("button", {
                    type: "button",
                    className: OT()("SkyblockForgePart", {
                      Selected: op.selected,
                      Missing: op.placeholder
                    }),
                    disabled: op.placeholder,
                    title: op.placeholder ? ap("skyblockGame:forgePickParts") : op.itemName,
                    "aria-pressed": op.selected,
                    onClick: () => {
                      Op.select(pp.kind, op.material)
                    },
                    children: (0, CT.jsx)(IT.b, {
                      itemName: op.itemName,
                      amount: op.owned
                    })
                  }, op.material)))
                })]
              }, pp.kind)))
            }), (0, CT.jsxs)("div", {
              className: OT()("SkyblockForgeAnvil", {
                Named: null === dp || void 0 === dp ? void 0 : dp.named
              }),
              style: {
                "--tier": null === dp ? "transparent" : bp.ob[dp.enchantmentTier]
              },
              children: [(0, CT.jsxs)("div", {
                className: OT()("SkyblockForgeAltar", {
                  Forging: null !== Cp
                }),
                style: null === Cp ? void 0 : nz,
                children: [(0, CT.jsxs)("div", {
                  className: OT()("SkyblockForgeMount", {
                    Arrive: null !== Vp
                  }),
                  children: [null === dp && (0, CT.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, CT.jsx)(IT.b, {
                      itemName: Dp.unformedSword,
                      amount: 0
                    })
                  }), null !== dp && (0, CT.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== dp && null === Cp && (0, CT.jsx)("div", {
                    ref: jp,
                    className: "SkyblockForgeFloat",
                    children: (0, CT.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: Sp
                    })
                  }), null !== dp && (0, CT.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: eg.map(((pp, op) => (0, CT.jsx)("span", {
                      className: OT()({
                        Rune: "" !== pp.rune
                      }),
                      style: pp.style,
                      children: pp.rune
                    }, op)))
                  }), null !== Cp && null !== rp && (0, CT.jsxs)(CT.Fragment, {
                    children: [(0, CT.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, CT.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: rp.flames.map(((pp, op) => (0, CT.jsx)("span", {
                        style: pp
                      }, op)))
                    }), (0, CT.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: qp.current,
                      children: (0, CT.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: Sp
                      })
                    }), (0, CT.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, CT.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (ip >= 4 || Up) && (0, CT.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, CT.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: rp.sparks.map(((pp, op) => (0, CT.jsx)("span", {
                        style: pp
                      }, op)))
                    }), (0, CT.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, CT.jsx)("p", {
                  className: OT()("SkyblockForgeStatus", null === (Tp = Dp.status) || void 0 === Tp ? void 0 : Tp.tone),
                  children: null === (zp = Dp.status) || void 0 === zp ? void 0 : zp.text
                })]
              }), null === dp && (0, CT.jsx)("p", {
                className: OT()("SkyblockForgeName Waiting", {
                  ArriveText: vp
                }),
                children: ap(Dp.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== dp && (0, CT.jsx)("h3", {
                ref: lp,
                className: OT()("SkyblockForgeName", {
                  ArriveText: vp
                }),
                title: dp.name,
                children: dp.name
              }), (null === dp || void 0 === dp ? void 0 : dp.named) && (0, CT.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: ap("skyblockGame:forgeSecret")
              }), (0, CT.jsxs)(FT.s, {
                className: "SkyblockForgeButton",
                disabled: !Dp.canForge,
                title: null === dp ? void 0 : ap("skyblockGame:forgeCoalOwned", {
                  owned: String(Dp.coalOwned)
                }),
                onClick: () => {
                  qp.current = function(pp) {
                    const op = null === pp ? "none" : getComputedStyle(pp).transform,
                      gp = new DOMMatrixReadOnly("none" === op ? void 0 : op);
                    return {
                      "--settle-y": `${gp.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(gp.b,gp.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(jp.current), pZ(), Op.forge(!(0, Wo.b)())
                },
                children: [ap("skyblockGame:forgeButton"), null !== dp && (0, CT.jsxs)("span", {
                  className: OT()("SkyblockForgeCost", {
                    Short: dp.coalShort
                  }),
                  children: [(0, CT.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, CT.jsx)(IT.b, {
                      itemName: wg.e,
                      amount: 0
                    })
                  }), dp.coalCost]
                })]
              })]
            }), (0, CT.jsxs)("div", {
              className: OT()("SkyblockForgeDetails", {
                Named: null === dp || void 0 === dp ? void 0 : dp.named
              }),
              children: [(0, CT.jsx)("p", {
                className: OT()("SkyblockForgeLore", {
                  ArriveText: vp
                }),
                title: null === dp || void 0 === dp ? void 0 : dp.lore,
                children: null === dp || void 0 === dp ? void 0 : dp.lore
              }), (0, CT.jsxs)("dl", {
                className: OT()("SkyblockForgeStats", {
                  ArriveText: vp
                }),
                children: [null === dp && Mz.map((pp => (0, CT.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, CT.jsx)("dt", {
                    children: ap(pp)
                  }), (0, CT.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, pp))), null === dp || void 0 === dp ? void 0 : dp.stats.map((pp => (0, CT.jsxs)("div", {
                  className: OT()("SkyblockForgeStat", {
                    Better: pp.better
                  }),
                  children: [(0, CT.jsx)("dt", {
                    children: pp.label
                  }), (0, CT.jsx)("dd", {
                    children: pp.value
                  })]
                }, pp.label)))]
              }), (0, CT.jsx)("ul", {
                className: OT()("SkyblockForgeEffects", {
                  ArriveText: vp
                }),
                children: null === dp || void 0 === dp ? void 0 : dp.effects.map((pp => (0, CT.jsx)("li", {
                  children: pp
                }, pp)))
              })]
            })]
          })]
        })
      })
    }
    var cz = gp(65757);

    function Gz(pp) {
      let {
        itemName: op,
        amount: gp,
        owned: Zp
      } = pp;
      return (0, CT.jsxs)("span", {
        className: OT()("SmugglerPackPrice", {
          Short: gp > Zp
        }),
        children: [(0, CT.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, CT.jsx)(IT.b, {
            itemName: op,
            amount: 0
          })
        }), (0, CT.jsx)("span", {
          children: (0, bT.g)(gp)
        })]
      })
    }

    function wz(pp, op) {
      return op.justBought ? pp.justBought : op.soldOut ? pp.soldOut : pp.buy
    }

    function Pz(pp) {
      let {
        keys: op,
        deal: gp,
        pending: Zp,
        boughtCount: Tp,
        onBuy: zp
      } = pp;
      const {
        t: Op
      } = (0, jT.D)(), Dp = function(pp) {
        return pp.prices.every((pp => {
          let {
            amount: op,
            owned: gp
          } = pp;
          return op <= gp
        }))
      }(gp);
      return (0, CT.jsxs)("div", {
        className: OT()("SmugglerPackPocket", {
          Bought: gp.justBought,
          Unaffordable: !Dp,
          SoldOut: gp.soldOut && !gp.justBought
        }),
        children: [(0, CT.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, CT.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, CT.jsx)(IT.b, {
            itemName: gp.itemName,
            amount: 0,
            enchantmentTier: gp.enchantmentTier
          }), gp.amount > 1 && (0, CT.jsx)("span", {
            className: "SmugglerPackAmount",
            children: Op(op.amount, {
              amount: gp.amount
            })
          })]
        }), (0, CT.jsx)("h3", {
          children: gp.displayName
        }), (0, CT.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, CT.jsx)("div", {
            className: "SmugglerPackPrices",
            children: gp.prices.map((pp => (0, CT.jsx)(Gz, {
              ...pp
            }, pp.itemName)))
          }), (0, CT.jsx)(FT.d, {
            className: "SmugglerPackBuy",
            disabled: gp.soldOut || !Dp || Zp,
            onClick: () => {
              zp(gp.slot)
            },
            children: Op(wz(op, gp))
          })]
        })]
      }, gp.justBought ? Tp : 0)
    }

    function Hz(pp) {
      let {
        keys: op,
        open: gp,
        onDismiss: Zp,
        wallet: Tp,
        deals: zp,
        rotatesAtMs: Op,
        status: Dp,
        pending: ap,
        boughtCount: Bp,
        onBuy: Ip,
        panelRef: lp,
        onKeyDown: bp
      } = pp;
      const {
        t: jp
      } = (0, jT.D)(), qp = (0, cz.d)(op, Op, gp);
      return (0, CT.jsx)(RT.c, {
        show: gp,
        close: Zp,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, CT.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: lp,
          onKeyDown: bp,
          children: [(0, CT.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, CT.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, CT.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, CT.jsxs)("div", {
              children: [(0, CT.jsx)("h2", {
                id: "smugglerPackTitle",
                children: jp(op.title)
              }), (0, CT.jsx)("p", {
                children: jp(op.intro)
              })]
            }), (0, CT.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, CT.jsx)("div", {
                className: "SmugglerPackWallet",
                children: Tp.map((pp => {
                  let {
                    itemName: op,
                    amount: gp
                  } = pp;
                  return (0, CT.jsx)(Gz, {
                    itemName: op,
                    amount: gp,
                    owned: gp
                  }, op)
                }))
              }), (0, CT.jsx)(FT.i, {
                onClick: Zp
              })]
            })]
          }), (0, CT.jsx)("div", {
            className: "SmugglerPackPockets",
            children: zp.map((pp => (0, CT.jsx)(Pz, {
              keys: op,
              deal: pp,
              pending: ap,
              boughtCount: Bp,
              onBuy: Ip
            }, pp.slot)))
          }), (0, CT.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, CT.jsx)("span", {
              className: "SmugglerPackRotates",
              children: qp
            }), null !== Dp && (0, CT.jsx)("span", {
              className: OT()("SmugglerPackStatus", Dp.tone),
              children: Dp.text
            })]
          })]
        })
      })
    }
    const uz = "Doom Rivet",
      Yz = "Doom Crest",
      xz = {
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

    function Qz(pp) {
      let {
        controller: op
      } = pp;
      const gp = (0, qT.h)(TZ, op.getSnapshot()),
        Zp = yT();
      return gp.enabled ? (0, CT.jsx)(Hz, {
        keys: xz,
        open: gp.open,
        onDismiss: op.dismiss,
        wallet: [{
          itemName: uz,
          amount: gp.rivetsOwned
        }, {
          itemName: Yz,
          amount: gp.crestsOwned
        }],
        deals: gp.deals.map((pp => ({
          ...pp,
          prices: [{
            itemName: uz,
            amount: pp.rivets,
            owned: gp.rivetsOwned
          }, {
            itemName: Yz,
            amount: pp.crests,
            owned: gp.crestsOwned
          }].filter((pp => {
            let {
              amount: op
            } = pp;
            return op > 0
          }))
        }))),
        rotatesAtMs: gp.rotatesAtMs,
        status: gp.status,
        pending: gp.pending,
        boughtCount: gp.boughtCount,
        onBuy: op.buy,
        panelRef: Zp,
        onKeyDown: AT
      }) : null
    }

    function Ez(pp) {
      let {
        phase: op,
        className: gp
      } = pp;
      return (0, CT.jsx)("span", {
        className: OT()("SkyblockMoon", `Moon-${op}`, gp),
        "aria-hidden": "true"
      })
    }

    function hz(pp) {
      let {
        controller: op
      } = pp;
      const gp = (0, qT.h)(DZ, op.getSnapshot()),
        {
          t: Zp
        } = (0, jT.D)();
      return gp.enabled ? (0, CT.jsx)(aT.f, {
        placement: "statBars",
        children: (0, CT.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: OT()("SkyblockPassageChip", gp.open && "Open"),
          "aria-label": Zp("skyblockGame:passageChipLabel", {
            phase: gp.phaseName
          }),
          title: Zp("skyblockGame:passageChipLabel", {
            phase: gp.phaseName
          }),
          onMouseDown: pp => {
            pp.preventDefault()
          },
          onClick: op.toggle,
          children: (0, CT.jsx)(Ez, {
            phase: gp.phase
          }, gp.phase)
        })
      }) : null
    }

    function tz(pp) {
      let {
        fish: op
      } = pp;
      return (0, CT.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, CT.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, CT.jsx)(IT.b, {
            itemName: op.itemName,
            amount: 0
          })
        }), (0, CT.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, CT.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: op.displayName
          }), (0, CT.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: op.where
          })]
        })]
      })
    }

    function ez(pp) {
      let {
        controller: op
      } = pp;
      const gp = (0, qT.h)(DZ, op.getSnapshot()),
        {
          t: Zp
        } = (0, jT.D)(),
        Tp = yT();
      return gp.enabled ? (0, CT.jsx)(RT.c, {
        show: gp.open,
        close: op.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, CT.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: Tp,
          onKeyDown: AT,
          children: [(0, CT.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, CT.jsx)(Ez, {
              phase: gp.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, CT.jsxs)("div", {
              children: [(0, CT.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: Zp("skyblockGame:passageTitle")
              }), (0, CT.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: gp.phaseName
              })]
            }), (0, CT.jsx)(FT.i, {
              padIgnore: !0,
              onClick: op.dismiss
            })]
          }), (0, CT.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: Zp("skyblockGame:passageIntro")
          }), (0, CT.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, CT.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, CT.jsx)("h3", {
                children: Zp("skyblockGame:passageVisiting")
              }), (0, CT.jsx)("ul", {
                className: "SkyblockPassageList",
                children: gp.visitors.map((pp => (0, CT.jsx)(tz, {
                  fish: pp
                }, pp.itemName)))
              })]
            }), (0, CT.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== gp.resting && (0, CT.jsxs)(CT.Fragment, {
                children: [(0, CT.jsx)("h3", {
                  children: Zp("skyblockGame:passageResting")
                }), (0, CT.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, CT.jsx)(tz, {
                    fish: gp.resting
                  })
                })]
              }), (0, CT.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, CT.jsx)(Ez, {
                  phase: gp.nextPhase
                }), (0, CT.jsx)("span", {
                  children: gp.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function fz() {
      return (0, CT.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((pp => (0, CT.jsx)("i", {
          style: {
            "--sparkle-index": pp
          }
        }, pp)))
      })
    }

    function Kz(pp) {
      var op;
      let {
        charm: gp,
        view: Zp,
        controller: Tp
      } = pp;
      const {
        t: zp
      } = (0, jT.D)(), Op = Zp.shop, Dp = (null === (op = Zp.sparkle) || void 0 === op ? void 0 : op.id) === gp.id;
      return (0, CT.jsxs)("li", {
        className: OT()("SkyblockLampLightCharm", gp.owned && "Owned", gp.socketed && "Socketed"),
        children: [Dp && (0, CT.jsx)(fz, {}, Zp.sparkle.count), (0, CT.jsx)("h4", {
          children: gp.name
        }), (0, CT.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: gp.effect
        }), (0, CT.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: gp.lines.map((pp => (0, CT.jsxs)("li", {
            className: OT()("SkyblockLampLightOddsLine", "better" === pp.tone ? "Better" : "worse" === pp.tone ? "Worse" : "Same"),
            children: [(0, CT.jsx)("span", {
              className: "Before",
              children: pp.before
            }), (0, CT.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, CT.jsx)("span", {
              className: "After",
              children: pp.after
            })]
          }, pp.label)))
        }), (0, CT.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: gp.owned ? gp.socketed ? (0, CT.jsxs)(CT.Fragment, {
            children: [(0, CT.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: zp("skyblockGame:lampLightSocketed")
            }), (0, CT.jsx)(FT.Y, {
              disabled: !Zp.canCommand,
              ariaLabel: zp("skyblockGame:lampLightRemoveLabel", {
                charm: gp.name
              }),
              onClick: () => {
                Tp.socket(null)
              },
              children: zp("skyblockGame:lampLightRemove")
            })]
          }) : (0, CT.jsx)(FT.d, {
            disabled: !Zp.canCommand || !Op.heldRod,
            ariaLabel: zp("skyblockGame:lampLightSocketLabel", {
              charm: gp.name
            }),
            onClick: () => {
              Tp.socket(gp.id)
            },
            children: zp("skyblockGame:lampLightSocket")
          }) : (0, CT.jsx)(FT.d, {
            disabled: !Zp.canCommand || !gp.affordable,
            ariaLabel: zp("skyblockGame:lampLightBuyLabel", {
              item: gp.name,
              cost: gp.cost
            }),
            onClick: () => {
              Tp.buy(gp.id)
            },
            children: gp.cost
          })
        })]
      })
    }

    function Nz(pp) {
      var op;
      let {
        tint: gp,
        view: Zp,
        controller: Tp
      } = pp;
      const {
        t: zp
      } = (0, jT.D)();
      return (0, CT.jsxs)("li", {
        className: OT()("SkyblockLampLightTint", gp.wearing && "Wearing"),
        style: {
          "--tint-colour": gp.colour
        },
        children: [(null === (op = Zp.sparkle) || void 0 === op ? void 0 : op.id) === gp.id && (0, CT.jsx)(fz, {}, Zp.sparkle.count), (0, CT.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, CT.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: gp.name
        }), gp.wearing ? (0, CT.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: zp("skyblockGame:lampLightWearing")
        }) : (0, CT.jsx)(FT.d, {
          disabled: !Zp.canCommand || !gp.owned && !gp.affordable,
          ariaLabel: gp.owned ? zp("skyblockGame:lampLightWearLabel", {
            tint: gp.name
          }) : zp("skyblockGame:lampLightBuyLabel", {
            item: gp.name,
            cost: gp.cost
          }),
          onClick: () => {
            gp.owned ? Tp.wearTint(gp.id) : Tp.buy(gp.id)
          },
          children: gp.owned ? zp("skyblockGame:lampLightWear") : gp.cost
        })]
      })
    }

    function pO(pp) {
      let {
        controller: op
      } = pp;
      const gp = (0, qT.h)(VZ, op.getSnapshot()),
        {
          t: Zp
        } = (0, jT.D)(),
        Tp = gp.shop;
      return (0, CT.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, CT.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, CT.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: gp.balance
          }), (0, CT.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": gp.releasing,
            className: OT()("SkyblockLampLightSwitch", gp.releasing && "On"),
            disabled: gp.releasing ? "ready" !== gp.status : !gp.canCommand,
            onClick: () => {
              op.setRelease(!gp.releasing)
            },
            children: [(0, CT.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, CT.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), Zp("skyblockGame:lampLightRelease")]
          }), (0, CT.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: Zp("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== gp.notice && (0, CT.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: gp.notice
        }), null !== Tp && (0, CT.jsxs)(CT.Fragment, {
          children: [(0, CT.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, CT.jsx)("h3", {
              children: Zp("skyblockGame:lampLightCharms")
            }), (0, CT.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: Tp.oddsFor
            }), (0, CT.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((pp => (0, CT.jsx)("button", {
                type: "button",
                "aria-pressed": gp.situation === pp,
                className: OT()("SkyblockLampLightSituation", gp.situation === pp && "Selected"),
                onClick: () => {
                  op.setSituation(pp)
                },
                children: Zp("open" === pp ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, pp)))
            })]
          }), !Tp.heldRod && (0, CT.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: Zp("skyblockGame:lampLightHoldRod")
          }), (0, CT.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: Tp.charms.map((pp => (0, CT.jsx)(Kz, {
              charm: pp,
              view: gp,
              controller: op
            }, pp.id)))
          }), (0, CT.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, CT.jsx)("h3", {
              children: Zp("skyblockGame:lampLightTints")
            })
          }), (0, CT.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, CT.jsxs)("li", {
              className: OT()("SkyblockLampLightTint", "Islands", Tp.wearingIslandColours && "Wearing"),
              children: [(0, CT.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, CT.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: Zp("skyblockGame:lampLightIslandColours")
              }), Tp.wearingIslandColours ? (0, CT.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: Zp("skyblockGame:lampLightWearing")
              }) : (0, CT.jsx)(FT.d, {
                disabled: !gp.canCommand,
                ariaLabel: Zp("skyblockGame:lampLightWearLabel", {
                  tint: Zp("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  op.wearTint(null)
                },
                children: Zp("skyblockGame:lampLightWear")
              })]
            }), Tp.tints.map((pp => (0, CT.jsx)(Nz, {
              tint: pp,
              view: gp,
              controller: op
            }, pp.id)))]
          })]
        })]
      })
    }

    function oO(pp) {
      let {
        controller: op
      } = pp;
      const gp = (0, qT.h)(VZ, op.getSnapshot()),
        {
          t: Zp
        } = (0, jT.D)();
      return gp.releasing ? (0, CT.jsx)(aT.f, {
        children: (0, CT.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            op.setRelease(!1)
          },
          children: [(0, CT.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, CT.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [Zp("skyblockGame:lampLightReleasing"), " \xb7 ", gp.balance]
          }), (0, CT.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: Zp("skyblockGame:lampLightKeepCatches")
          }), null !== gp.gained && (0, CT.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: gp.gained.text
          }, gp.gained.count)]
        })
      }) : null
    }

    function gO(pp) {
      let {
        island: op,
        view: gp,
        aim: Zp
      } = pp;
      const {
        t: Tp
      } = (0, jT.D)(), zp = op.featuredFish;
      return (0, CT.jsxs)("li", {
        className: OT()("SkyblockKeepersChairIsland", `Island-${op.id}`, op.favoured && "Aimed", !op.relit && "Dark"),
        children: [(0, CT.jsx)("h3", {
          children: op.name
        }), op.relit && null !== zp ? (0, CT.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, CT.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: Tp("skyblockGame:keepersChairTideNotice")
          }), (0, CT.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, CT.jsx)(IT.b, {
              itemName: zp.itemName,
              amount: 0
            })
          }), (0, CT.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: zp.displayName
          })]
        }) : (0, CT.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, CT.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: Tp("skyblockGame:keepersChairDark")
          })
        }), op.relit && (op.favoured ? (0, CT.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: Tp("skyblockGame:keepersChairAimed")
        }) : (0, CT.jsx)(FT.d, {
          className: "SkyblockKeepersChairAim",
          disabled: !gp.canAim,
          ariaLabel: Tp("skyblockGame:keepersChairAimLabel", {
            island: op.name
          }),
          onClick: () => {
            Zp(op.id)
          },
          children: Tp("skyblockGame:keepersChairAim")
        }))]
      }, op.favoured ? gp.aimedCount : 0)
    }

    function ZO(pp) {
      let {
        controller: op,
        lampLight: gp
      } = pp;
      const Zp = (0, qT.h)(bZ, op.getSnapshot()),
        Tp = (0, qT.h)(VZ, gp.getSnapshot()),
        [zp, Op] = (0, Fp.useState)("lamp"),
        {
          t: Dp
        } = (0, jT.D)(),
        ap = yT();
      if (!Zp.enabled) return null;
      const Bp = "light" === zp && Tp.enabled;
      return (0, CT.jsx)(RT.c, {
        show: Zp.open,
        close: op.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, CT.jsxs)("section", {
          className: OT()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", Bp && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: ap,
          onKeyDown: AT,
          children: [(0, CT.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, CT.jsxs)("div", {
              children: [(0, CT.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: Dp("skyblockGame:keepersChairTitle")
              }), (0, CT.jsx)("p", {
                children: Dp(Bp ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, CT.jsx)(FT.i, {
              padIgnore: !0,
              ariaLabel: Dp("skyblockGame:keepersChairClose"),
              onClick: op.dismiss
            })]
          }), Tp.enabled && (0, CT.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((pp => (0, CT.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === pp === Bp,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === pp === Bp ? "true" : void 0,
              className: OT()("SkyblockKeepersChairTab", "light" === pp === Bp && "Selected"),
              onClick: () => {
                Op(pp)
              },
              children: [Dp("lamp" === pp ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === pp && (0, CT.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: Tp.balance
              })]
            }, pp)))
          }), Bp ? (0, CT.jsx)(pO, {
            controller: gp
          }) : (0, CT.jsx)(TO, {
            view: Zp,
            controller: op
          })]
        })
      })
    }

    function TO(pp) {
      let {
        view: op,
        controller: gp
      } = pp;
      const {
        t: Zp
      } = (0, jT.D)();
      return (0, CT.jsxs)(CT.Fragment, {
        children: [(0, CT.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: op.islands.map((pp => (0, CT.jsx)(gO, {
            island: pp,
            view: op,
            aim: gp.aim
          }, pp.id)))
        }), null !== op.almanac && (0, CT.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, CT.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: Zp("skyblockGame:passageTitle")
          }), (0, CT.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, CT.jsx)(Ez, {
              phase: op.almanac.phase
            }), op.almanac.phaseName]
          }), (0, CT.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, CT.jsx)(Ez, {
              phase: op.almanac.nextPhase
            }), op.almanac.next]
          })]
        }), (0, CT.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, CT.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: Zp("skyblockGame:keepersChairFavour")
          }), op.aimed && (0, CT.jsx)(FT.Y, {
            className: "SkyblockKeepersChairRest",
            disabled: !op.canAim,
            onClick: () => {
              gp.aim(null)
            },
            children: Zp("skyblockGame:keepersChairRest")
          })]
        }), null !== op.status && (0, CT.jsx)("p", {
          className: OT()("SkyblockKeepersChairStatus", "refused" === op.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: op.status.text
        })]
      })
    }

    function zO(pp) {
      let {
        controller: op
      } = pp;
      const {
        t: gp
      } = (0, jT.D)(), Zp = (0, qT.h)(qZ, op.getSnapshot());
      if (!Zp.enabled) return null;
      const Tp = Zp.freshCount > 0 ? gp("skyblockGame:reachLogOpenNews", {
        count: Zp.freshCount
      }) : gp("skyblockGame:reachLogOpen");
      return (0, CT.jsx)(aT.f, {
        placement: "statBars",
        children: (0, CT.jsxs)("button", {
          type: "button",
          className: OT()("SkyblockReachLogButton", Zp.freshCount > 0 && "HasNews", Zp.pending && "Pending"),
          "aria-label": Tp,
          title: Tp,
          onClick: op.ask,
          children: [Zp.news && (0, CT.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${Zp.newsToken}`), (0, CT.jsx)("span", {
            className: OT()("SkyblockReachLogIcon", Zp.news && "Jump"),
            "aria-hidden": "true",
            children: (0, CT.jsx)(IT.b, {
              itemName: iZ,
              amount: 0
            })
          }, `icon:${Zp.newsToken}`), Zp.freshCount > 0 && (0, CT.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: Zp.freshCount
          })]
        })
      })
    }

    function OO(pp) {
      let {
        gift: op
      } = pp;
      return (0, CT.jsx)("li", {
        className: OT()("SkyblockRegularsGift", op.given && "Given"),
        children: op.text
      })
    }

    function DO(pp) {
      let {
        regular: op
      } = pp;
      const {
        t: gp
      } = (0, jT.D)();
      return (0, CT.jsxs)("li", {
        className: OT()("SkyblockRegularsCard", op.tagged ? "Tagged" : "Untagged", op.resting && "Resting"),
        children: [(0, CT.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, CT.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: op.fishName,
            children: (0, CT.jsx)(IT.b, {
              itemName: op.itemName,
              amount: 0
            })
          }), (0, CT.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, CT.jsx)("h3", {
              children: op.name
            }), (0, CT.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: op.fishName
            })]
          })]
        }), (0, CT.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: op.line
        }), (0, CT.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, CT.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: op.size
          }), op.tagged && (0, CT.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: op.resting ? gp("skyblockGame:regularsResting") : op.meetings
          })]
        }), (0, CT.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: op.chance
        }), (0, CT.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: op.gifts.map((pp => (0, CT.jsx)(OO, {
            gift: pp
          }, pp.text)))
        }), op.history.length > 0 && (0, CT.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: op.history.map(((pp, op) => (0, CT.jsx)("li", {
            children: pp
          }, op)))
        })]
      })
    }

    function aO(pp) {
      let {
        controller: op,
        island: gp
      } = pp;
      const {
        t: Zp
      } = (0, jT.D)(), Tp = (0, qT.h)(wZ, op.getSnapshot()), zp = Tp.islands.find((pp => pp.id === gp));
      if (!Tp.enabled || void 0 === zp) return null;
      const Op = Zp("skyblockGame:regularsOpen");
      return (0, CT.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": Op,
        title: Op,
        onClick: () => {
          op.openIsland(gp)
        },
        children: [(0, CT.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: Zp("skyblockGame:regularsTitle")
        }), zp.regulars.map((pp => (0, CT.jsx)("span", {
          className: OT()("SkyblockRegularsStripIcon", pp.tagged && "Tagged"),
          title: pp.name,
          children: (0, CT.jsx)(IT.b, {
            itemName: pp.itemName,
            amount: 0
          })
        }, pp.id)))]
      })
    }

    function BO(pp) {
      var op;
      let {
        controller: gp
      } = pp;
      const Zp = (0, qT.h)(wZ, gp.getSnapshot()),
        {
          t: Tp
        } = (0, jT.D)(),
        zp = yT();
      if (!Zp.enabled) return null;
      const Op = null !== (op = Zp.islands.find((pp => pp.id === Zp.selected))) && void 0 !== op ? op : null;
      return (0, CT.jsx)(RT.c, {
        show: Zp.open,
        close: gp.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, CT.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: zp,
          onKeyDown: AT,
          children: [(0, CT.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, CT.jsxs)("div", {
              children: [(0, CT.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: Tp("skyblockGame:regularsTitle")
              }), (0, CT.jsx)("p", {
                children: Tp("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, CT.jsx)(FT.i, {
              padIgnore: !0,
              onClick: gp.dismiss
            })]
          }), (0, CT.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: Zp.islands.map((pp => {
              const op = pp.id === Zp.selected;
              return (0, CT.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": op,
                "data-pad-tab": !0,
                "data-pad-selected": op ? "true" : void 0,
                className: OT()("SkyblockReachLogTab", `Island-${pp.id}`, op && "Selected", pp.charm.given && "GoldPage"),
                onClick: () => {
                  gp.selectIsland(pp.id)
                },
                children: (0, CT.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: pp.name
                })
              }, pp.id)
            }))
          }), (0, CT.jsxs)("div", {
            className: OT()("SkyblockRegularsPage", null !== Op && `Island-${Op.id}`),
            role: "tabpanel",
            children: [(0, CT.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: Tp("skyblockGame:regularsHow")
            }), null !== Op && (0, CT.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: Op.regulars.map((pp => (0, CT.jsx)(DO, {
                regular: pp
              }, pp.id)))
            })]
          }), null !== Op && (0, CT.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, CT.jsx)("span", {
              className: OT()("SkyblockRegularsCharm", Op.charm.given && "Given"),
              children: Op.charm.text
            })
          })]
        })
      })
    }
    const IO = [{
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
      lO = Array.from({
        length: 6
      }, ((pp, op) => ({
        "--x": `${(88*(.618034*op%1)).toFixed(1)}%`,
        "--y": `${(10+37*op%70).toFixed(1)}%`,
        "--size": 7 + op % 3 * 3 + "rem",
        "--drift-x": 3 * (op % 3 - 1) + "rem",
        "--drift-y": 2 * (op % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + op % 4 * 3 + "s",
        "--delay": 2.5 * -op + "s"
      }))),
      bO = Array.from({
        length: 14
      }, ((pp, op) => ({
        "--left": `${(3+94*((.618034*op+.3)%1)).toFixed(1)}%`,
        "--size": 4 + op % 4 * 2 + "px",
        "--sway": op % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*op%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*op%12).toFixed(2)}s`
      }))),
      jO = (0, Fp.memo)((function(pp) {
        let {
          island: op
        } = pp;
        return (0, CT.jsxs)("div", {
          className: OT()("SkyblockReachLogDepths", null !== op && `Island-${op}`),
          "aria-hidden": "true",
          children: [IO.map(((pp, op) => (0, CT.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: pp
          }, `shaft${op}`))), lO.map(((pp, op) => (0, CT.jsx)("span", {
            className: OT()("SkyblockReachLogMote", op % 2 === 1 && "Violet"),
            style: pp
          }, `mote${op}`))), bO.map(((pp, op) => (0, CT.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: pp
          }, `bubble${op}`)))]
        })
      })),
      qO = 100;

    function CO(pp) {
      let {
        view: op
      } = pp;
      const {
        t: gp
      } = (0, jT.D)();
      if (null === op || 0 === op.total) return null;
      const Zp = qO * op.aspect,
        Tp = gp("skyblockGame:hiddenWatersCount", {
          found: op.found,
          total: op.total
        });
      return (0, CT.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${gp("skyblockGame:hiddenWatersTitle")}: ${Tp}`,
        children: [(0, CT.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${Zp}`,
          "aria-hidden": "true",
          children: [op.islands.map(((pp, op) => (0, CT.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (pp.left + pp.width / 2) * qO,
            cy: (pp.top + pp.height / 2) * Zp,
            rx: pp.width / 2 * qO,
            ry: pp.height / 2 * Zp
          }, op))), op.pins.map(((pp, op) => (0, CT.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: pp.left * qO,
            cy: pp.top * Zp,
            r: 13
          }, op)))]
        }), (0, CT.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, CT.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: gp("skyblockGame:hiddenWatersTitle")
          }), (0, CT.jsx)("span", {
            className: op.found === op.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: Tp
          })]
        })]
      })
    }

    function iO(pp) {
      let {
        view: op,
        island: gp
      } = pp;
      const {
        t: Zp
      } = (0, jT.D)(), Tp = null === op || void 0 === op ? void 0 : op.glimpses.get(gp);
      return void 0 === Tp || 0 === Tp.length ? null : (0, CT.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, CT.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: Zp("skyblockGame:hiddenWatersGlimpsed")
        }), (0, CT.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: Tp.map((pp => (0, CT.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, CT.jsx)(IT.b, {
              itemName: pp,
              amount: 0
            })
          }, pp)))
        })]
      })
    }
    const UO = ["Bronze", "Silver", "Gold"],
      rO = [{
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
      dO = rO.slice(0, 2);

    function VO(pp) {
      return pp ? rO : dO
    }

    function vO(pp) {
      let {
        fish: op,
        letGoShown: gp
      } = pp;
      const {
        t: Zp
      } = (0, jT.D)();
      return (0, CT.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [UO.map(((pp, gp) => {
          const Tp = gp < op.marks;
          return (0, CT.jsx)("span", {
            className: OT()("SkyblockReachLogPip", pp, Tp && "Earned", Tp && op.fresh && gp === op.marks - 1 && "Newest"),
            title: Zp(CZ[gp])
          }, pp)
        })), (0, CT.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), VO(gp).map(((pp, gp) => (0, CT.jsx)("span", {
          className: OT()("SkyblockReachLogRibbon", pp.className, !0 === op.ribbons[gp] && "Earned"),
          title: Zp(pp.titleKey)
        }, pp.className)))]
      })
    }

    function SO(pp) {
      let {
        letGoShown: op,
        haloShown: gp
      } = pp;
      const {
        t: Zp
      } = (0, jT.D)();
      return (0, CT.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, CT.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Zp("skyblockGame:reachLogMarks"),
          children: [(0, CT.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), Zp("skyblockGame:reachLogLegendMarks")]
        }), VO(op).map((pp => (0, CT.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Zp(pp.titleKey),
          children: [(0, CT.jsx)("span", {
            className: OT()("SkyblockReachLogRibbon", pp.className, "Earned")
          }), Zp(pp.legendKey)]
        }, pp.className))), (0, CT.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Zp("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, CT.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), Zp("skyblockGame:reachLogLegendGlimmer")]
        }), gp && (0, CT.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Zp("skyblockGame:reachLogHaloTitle"),
          children: [(0, CT.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), Zp("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function RO(pp) {
      let {
        returner: op
      } = pp;
      return (0, CT.jsxs)("div", {
        className: OT()("SkyblockReachLogReturner", op.back && "Back"),
        children: [(0, CT.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, CT.jsx)(IT.b, {
            itemName: op.itemName,
            amount: 0
          })
        }), (0, CT.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: op.line
        })]
      })
    }

    function FO(pp) {
      let {
        fish: op,
        letGoShown: gp
      } = pp;
      const {
        t: Zp
      } = (0, jT.D)();
      return (0, CT.jsxs)("li", {
        className: OT()("SkyblockReachLogCard", op.caught ? "Caught" : "Unknown", op.marks >= 3 && "GoldCard", op.fresh && "Fresh", op.visitor && "Visitor"),
        children: [op.visitor && (0, CT.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: Zp("skyblockGame:reachLogVisitor")
        }), op.fresh && Array.from({
          length: 4
        }, ((pp, op) => (0, CT.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, op))), (0, CT.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [op.halo && (0, CT.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: Zp("skyblockGame:reachLogHaloTitle")
          }), (0, CT.jsx)(IT.b, {
            itemName: op.itemName,
            amount: 0
          }), op.glimmer && (0, CT.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: Zp("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, CT.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: op.name
        }), (0, CT.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: op.chance
        }), (0, CT.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: op.best
        }), (0, CT.jsx)(vO, {
          fish: op,
          letGoShown: gp
        })]
      })
    }

    function AO(pp) {
      let {
        page: op,
        letGoShown: gp,
        hiddenWaters: Zp
      } = pp;
      const {
        t: Tp
      } = (0, jT.D)();
      return op.awake ? (0, CT.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: op.fish.map((pp => (0, CT.jsx)(FO, {
          fish: pp,
          letGoShown: gp
        }, pp.itemName)))
      }) : (0, CT.jsxs)(CT.Fragment, {
        children: [(0, CT.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: Tp("skyblockGame:reachLogAsleep")
        }), (0, CT.jsx)(iO, {
          view: Zp,
          island: op.id
        })]
      })
    }

    function yO(pp) {
      var op, gp;
      let {
        controller: Zp,
        regulars: Tp,
        hiddenWaters: zp
      } = pp;
      const Op = (0, qT.h)(qZ, Zp.getSnapshot()),
        Dp = function(pp) {
          return (0, qT.h)(xZ, pp.getSnapshot())
        }(zp),
        ap = (0, qT.h)(wZ, Tp.getSnapshot()),
        {
          t: Bp
        } = (0, jT.D)(),
        Ip = yT();
      if (!Op.enabled) return null;
      const lp = null !== (op = Op.pages.find((pp => pp.id === Op.selected))) && void 0 !== op ? op : null;
      return (0, CT.jsx)(RT.c, {
        show: Op.open,
        close: Zp.dismiss,
        togglePointerLock: !1,
        className: OT()("SkyblockSkillsOverlay", ap.open && "SkyblockReachLogUnderLedger"),
        children: (0, CT.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: Ip,
          onKeyDown: AT,
          children: [(0, CT.jsx)(jO, {
            island: null !== (gp = null === lp || void 0 === lp ? void 0 : lp.id) && void 0 !== gp ? gp : null
          }), (0, CT.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, CT.jsxs)("div", {
              children: [(0, CT.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: Bp("skyblockGame:reachLogTitle")
              }), (0, CT.jsx)("p", {
                children: Bp("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, CT.jsx)(CO, {
              view: Dp
            }), (0, CT.jsx)(FT.i, {
              padIgnore: !0,
              onClick: Zp.dismiss
            })]
          }), (0, CT.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: Op.pages.map((pp => {
              const op = pp.id === Op.selected,
                gp = pp.fish.some((pp => pp.fresh));
              return (0, CT.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": op,
                "data-pad-tab": !0,
                "data-pad-selected": op ? "true" : void 0,
                className: OT()("SkyblockReachLogTab", `Island-${pp.id}`, op && "Selected", !pp.awake && "Asleep", pp.gold && "GoldPage", gp && "HasNews"),
                onClick: () => {
                  Zp.selectPage(pp.id)
                },
                children: [(0, CT.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: pp.name
                }), pp.awake && (0, CT.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: Bp("skyblockGame:reachLogCaughtCount", {
                    caught: pp.caught,
                    total: pp.total
                  })
                })]
              }, pp.id)
            }))
          }), (0, CT.jsxs)("div", {
            className: OT()("SkyblockReachLogPage", null !== lp && `Island-${lp.id}`),
            role: "tabpanel",
            children: [null !== lp && (0, CT.jsx)(AO, {
              page: lp,
              letGoShown: Op.letGoShown,
              hiddenWaters: Dp
            }), !0 === (null === lp || void 0 === lp ? void 0 : lp.awake) && null !== lp.returner && (0, CT.jsx)(RO, {
              returner: lp.returner
            }), !0 === (null === lp || void 0 === lp ? void 0 : lp.awake) && (0, CT.jsx)(aO, {
              controller: Tp,
              island: lp.id
            })]
          }), (0, CT.jsx)("footer", {
            className: OT()("SkyblockReachLogFooter", null !== lp && `Island-${lp.id}`, !0 === (null === lp || void 0 === lp ? void 0 : lp.gold) && "GoldPage"),
            children: !0 === (null === lp || void 0 === lp ? void 0 : lp.gold) ? (0, CT.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: Bp("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, CT.jsxs)(CT.Fragment, {
              children: [(0, CT.jsx)(SO, {
                letGoShown: Op.letGoShown,
                haloShown: !0 === (null === lp || void 0 === lp ? void 0 : lp.fish.some((pp => pp.halo)))
              }), (0, CT.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: Bp("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var sO = gp(7469);

    function JO(pp) {
      let {
        conversation: op,
        completedLabel: gp
      } = pp;
      return (0, CT.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, CT.jsxs)("header", {
          children: [(0, CT.jsx)("h3", {
            children: op.questName
          }), op.completed && (0, CT.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: gp
          })]
        }), op.lines.map((pp => (0, CT.jsx)(sO.e, {
          display: pp.display
        }, pp.key)))]
      })
    }

    function LO(pp) {
      let {
        controller: op
      } = pp;
      const {
        t: gp
      } = (0, jT.D)(), Zp = (0, qT.h)(EZ, op.getSnapshot()), Tp = yT();
      if (!Zp.enabled) return null;
      const zp = !Zp.loading && 0 === Zp.conversations.length;
      return (0, CT.jsx)(RT.c, {
        show: Zp.open,
        close: op.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, CT.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: Tp,
          onKeyDown: AT,
          children: [(0, CT.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, CT.jsxs)("div", {
              children: [(0, CT.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: gp("skyblockDialogue:title")
              }), (0, CT.jsx)("p", {
                children: gp("skyblockDialogue:intro")
              })]
            }), (0, CT.jsx)(FT.i, {
              padIgnore: !0,
              onClick: op.dismiss
            })]
          }), (0, CT.jsxs)("div", {
            className: OT()("SkyblockDialogueBody", {
              SingleColumn: null !== Zp.questFocus || 0 === Zp.characters.length
            }),
            children: [null === Zp.questFocus && Zp.characters.length > 0 && (0, CT.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: Zp.characters.map((pp => (0, CT.jsx)(FT.d, {
                className: OT()("SkyblockDialogueCharacter", {
                  Selected: pp.selected
                }),
                onClick: () => {
                  op.selectCharacter(pp.id)
                },
                children: (0, CT.jsx)(lT.d, {
                  text: pp.styling
                })
              }, pp.id)))
            }), (0, CT.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== Zp.questFocus && (0, CT.jsx)(FT.d, {
                className: "SkyblockDialogueBack",
                onClick: op.showCharacters,
                children: gp("skyblockDialogue:allCharacters")
              }), Zp.loading && (0, CT.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: gp("skyblockDialogue:loading")
              }), zp && (0, CT.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: gp(null === Zp.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), Zp.conversations.map((pp => (0, CT.jsx)(JO, {
                conversation: pp,
                completedLabel: Zp.completedLabel
              }, pp.questId)))]
            })]
          })]
        })
      })
    }

    function kO(pp) {
      let {
        controller: op
      } = pp;
      const gp = (0, qT.h)(KZ, op.getSnapshot()),
        {
          t: Zp
        } = (0, jT.D)(),
        Tp = yT();
      return gp.enabled ? (0, CT.jsx)(RT.c, {
        show: gp.open,
        close: op.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, CT.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: Tp,
          onKeyDown: AT,
          children: [(0, CT.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, CT.jsxs)("div", {
              children: [(0, CT.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: Zp("skyblockGame:autographBook")
              }), (0, CT.jsx)("p", {
                children: Zp("skyblockGame:autographBookIntro")
              })]
            }), (0, CT.jsx)(FT.i, {
              padIgnore: !0,
              onClick: op.dismiss
            })]
          }), (0, CT.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, CT.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, CT.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, CT.jsx)("strong", {
                  children: gp.total
                }), (0, CT.jsx)("span", {
                  children: Zp("skyblockGame:autographTotal")
                })]
              }), (0, CT.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, CT.jsx)("strong", {
                  children: gp.rankTotal
                }), (0, CT.jsx)("span", {
                  children: Zp("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === gp.entries.length ? (0, CT.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: Zp("skyblockGame:autographBookEmpty")
            }) : (0, CT.jsx)("ul", {
              className: "SkyblockAutographList",
              children: gp.entries.map((pp => (0, CT.jsxs)("li", {
                className: OT()("SkyblockAutograph", {
                  Ranked: null !== pp.rank
                }),
                style: null === pp.rank ? void 0 : {
                  color: pp.rank.colour
                },
                children: [null !== pp.rank && (0, CT.jsx)(QT.e, {
                  className: "SkyblockAutographRankIcon",
                  name: pp.rank.icon,
                  kit: (0, QT.g)(pp.rank.icon)
                }), (0, CT.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, CT.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: pp.name
                  }), (0, CT.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== pp.rank && (0, CT.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: pp.rank.label
                    }), (0, CT.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: pp.signedOn
                    })]
                  })]
                })]
              }, pp.key)))
            })]
          })]
        })
      }) : null
    }
    const MO = (0, Fp.memo)((function(pp) {
        let {
          controller: op
        } = pp;
        return (0, CT.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: op.display.mountWaypoint,
          children: [(0, CT.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, CT.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, CT.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, CT.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, CT.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, CT.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      nO = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function XO(pp) {
      return "next" === pp.phase ? "\u2192" : nO[pp.kind]
    }
    const mO = (0, Fp.memo)((function(pp) {
      let {
        controller: op,
        display: gp
      } = pp;
      const Zp = (0, qT.h)(fo, op.getNotificationSnapshot()),
        [Tp, zp] = (0, Fp.useState)(!1);
      return (0, qT.f)("qteStateUpdated", (pp => {
        zp(pp.isActive)
      })), (0, CT.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (Tp ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [Zp && (0, CT.jsxs)("div", {
          className: `SkyblockQuestNotification ${Zp.kind} ${Zp.phase}`,
          style: {
            "--quest-notification-duration": `${Zp.durationMs}ms`,
            ...Zp.accent && {
              "--quest-notification-accent": Zp.accent
            }
          },
          children: [(0, CT.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (Zp.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, CT.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: XO(Zp)
            }), Zp.iconItem && (0, CT.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, CT.jsx)(IT.b, {
                itemName: Zp.iconItem,
                amount: 0
              })
            })]
          }), (0, CT.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, CT.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: Zp.title
            }), (0, CT.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, CT.jsx)(GT.b, {
                text: Zp.name
              })
            }), Zp.description && (0, CT.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, CT.jsx)(GT.b, {
                text: Zp.description
              })
            }), Zp.reward && (0, CT.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, CT.jsx)(GT.b, {
                text: Zp.reward
              })
            })]
          })]
        }, Zp.token), (null === Zp || void 0 === Zp ? void 0 : Zp.waypointNameKey) && (0, CT.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": Zp.waypointNameKey,
          "data-notification-token": Zp.token,
          ref: gp.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${Zp.token}`)]
      })
    }));

    function WO(pp) {
      const op = parseInt(pp.replace("#", ""), 16);
      return `${op>>16&255}, ${op>>8&255}, ${255&op}`
    }
    const cO = (0, Fp.memo)((function(pp) {
      let {
        controller: op
      } = pp;
      const {
        t: gp
      } = (0, jT.D)(), Zp = (0, qT.h)(Rg, op.getSnapshot());
      if (!Zp) return null;
      const Tp = "arrival" === Zp.phase;
      return (0, CT.jsxs)("div", {
        className: OT()("SkyblockPortalTransit", {
          Departure: !Tp,
          Arrival: Tp
        }),
        style: {
          "--portal-rgb": WO(Zp.colour),
          "--portal-duration": `${Zp.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, CT.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, CT.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            op.finishArrival(Zp.token)
          }
        }), (0, CT.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, CT.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !Tp && (0, CT.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: gp("skyblockGame:portalTransitHeading")
          }), (0, CT.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: gp(Zp.zoneNameKey)
          })]
        })]
      }, Zp.token)
    }));

    function GO() {
      const pp = document.querySelector(".SkyblockHudCoins"),
        op = null === pp || void 0 === pp ? void 0 : pp.getBoundingClientRect();
      return op && op.width > 0 ? {
        x: op.left + Math.min(op.width, 24) / 2,
        y: op.top + op.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function wO(pp) {
      return {
        x: pp.left + pp.width / 2,
        y: pp.top + pp.height / 2
      }
    }

    function PO() {
      var pp;
      const op = null === (pp = document.querySelector(".HotBar")) || void 0 === pp ? void 0 : pp.getBoundingClientRect();
      return op && op.width > 0 ? wO(op) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function HO(pp) {
      let {
        items: op,
        origins: gp,
        target: Zp
      } = pp;
      return (0, CT.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: op.map(((pp, op) => {
          const Tp = gp[op];
          return (0, CT.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${Tp.x}px`,
              top: `${Tp.y}px`,
              "--item-dx": Zp.x - Tp.x + "px",
              "--item-dy": Zp.y - Tp.y + "px",
              "--item-delay": 2e3 + 160 * op + "ms",
              "--item-flight": "700ms"
            },
            children: (0, CT.jsx)(IT.b, {
              itemName: pp.dailyRewardItemName,
              amount: 0
            })
          }, pp.dailyRewardItemName)
        }))
      })
    }

    function uO(pp, op) {
      const gp = -Math.PI / 2 + 1.25 * (pp / (op - 1) * 2 - 1),
        Zp = 70 + pp % 3 * 22;
      return {
        x: Math.cos(gp) * Zp,
        y: Math.sin(gp) * Zp * .7
      }
    }

    function YO(pp) {
      let {
        origin: op,
        target: gp,
        count: Zp
      } = pp;
      const Tp = [];
      for (let zp = 0; zp < Zp; zp++) {
        const pp = uO(zp, Zp);
        Tp.push((0, CT.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${op.x}px`,
            top: `${op.y}px`,
            "--coin-bx": `${pp.x}px`,
            "--coin-by": `${pp.y}px`,
            "--coin-dx": gp.x - op.x + "px",
            "--coin-dy": gp.y - op.y + "px",
            "--coin-delay": `${Lg(zp,Zp)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, CT.jsx)(IT.b, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, zp))
      }
      return (0, CT.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: Tp
      })
    }

    function xO(pp) {
      let {
        day: op
      } = pp;
      const gp = Ap[op - 1];
      return (0, CT.jsxs)(CT.Fragment, {
        children: [(0, CT.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, CT.jsx)(IT.b, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, bT.g)(gp.dailyRewardCoins)]
        }), gp.dailyRewardItems.map((pp => (0, CT.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, CT.jsx)(IT.b, {
            itemName: pp.dailyRewardItemName,
            amount: 0
          }), "\xd7", pp.dailyRewardItemAmount]
        }, pp.dailyRewardItemName)))]
      })
    }

    function QO(pp) {
      let {
        day: op
      } = pp;
      const gp = sp(op);
      return (0, CT.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: Ap.map(((pp, Zp) => {
          const Tp = Zp + 1;
          return (0, CT.jsxs)("li", {
            className: OT()("SkyblockDailyRewardTile", {
              Claimed: Tp < op && Tp !== gp,
              Today: Tp === op,
              Tomorrow: Tp === gp,
              Jackpot: Tp === yp
            }),
            children: [(0, CT.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: Tp
            }), (0, CT.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, CT.jsx)(IT.b, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, bT.g)(pp.dailyRewardCoins)]
            }), pp.dailyRewardItems.map((pp => (0, CT.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, CT.jsx)(IT.b, {
                itemName: pp.dailyRewardItemName,
                amount: 0
              }), "\xd7", pp.dailyRewardItemAmount]
            }, pp.dailyRewardItemName)))]
          }, Tp)
        }))
      })
    }

    function EO(pp) {
      let {
        view: op
      } = pp;
      const {
        t: gp
      } = (0, jT.D)(), Zp = (0, Fp.useRef)(null), Tp = (0, Fp.useRef)(null), [zp, Op] = (0, Fp.useState)(null);
      (0, Fp.useLayoutEffect)((() => {
        var pp;
        const op = null === (pp = Zp.current) || void 0 === pp ? void 0 : pp.getBoundingClientRect();
        if (op) {
          var gp, zp;
          const pp = Array.from(null !== (gp = null === (zp = Tp.current) || void 0 === zp ? void 0 : zp.children) && void 0 !== gp ? gp : [], (pp => wO(pp.getBoundingClientRect())));
          Op({
            origin: wO(op),
            target: GO(),
            itemOrigins: pp,
            itemTarget: PO()
          })
        }
      }), []);
      const Dp = sp(op.day),
        ap = function(pp, op) {
          const [gp, Zp] = (0, Fp.useState)((() => (0, Wo.b)() ? pp : 0));
          return (0, Fp.useEffect)((() => {
            if ((0, Wo.b)()) return;
            const gp = performance.now();
            let Tp = 0;
            const zp = Op => {
              const Dp = Math.min(Math.max((Op - gp) / op, 0), 1);
              Zp(Math.round(pp * (1 - (1 - Dp) ** 3))), Dp < 1 && (Tp = requestAnimationFrame(zp))
            };
            return Tp = requestAnimationFrame(zp), () => {
              cancelAnimationFrame(Tp)
            }
          }), [pp, op]), gp
        }(op.coins, 450);
      return (0, CT.jsxs)("div", {
        className: OT()("SkyblockDailyReward", {
          Jackpot: op.day === yp
        }),
        style: {
          "--daily-duration": `${op.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, CT.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, CT.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, CT.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, CT.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: gp("skyblockGame:dailyRewardTitle")
            }), (0, CT.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: gp("skyblockGame:dailyRewardDay", {
                day: String(op.day)
              })
            })]
          }), (0, CT.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: Zp,
            children: [(0, CT.jsx)(IT.b, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, CT.jsxs)("span", {
              children: ["+", (0, bT.g)(ap)]
            })]
          }), op.items.length > 0 && (0, CT.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: Tp,
            children: op.items.map((pp => (0, CT.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, CT.jsx)(IT.b, {
                itemName: pp.dailyRewardItemName,
                amount: 0
              }), "\xd7", pp.dailyRewardItemAmount]
            }, pp.dailyRewardItemName)))
          }), (0, CT.jsx)(QO, {
            day: op.day
          }), (0, CT.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [gp("skyblockGame:dailyRewardComeBack"), (0, CT.jsx)(xO, {
              day: Dp
            })]
          })]
        }), null !== zp && (0, CT.jsx)(YO, {
          origin: zp.origin,
          target: zp.target,
          count: op.flyingCoins
        }), null !== zp && zp.itemOrigins.length === op.items.length && (0, CT.jsx)(HO, {
          items: op.items,
          origins: zp.itemOrigins,
          target: zp.itemTarget
        })]
      })
    }
    const hO = (0, Fp.memo)((function(pp) {
        let {
          controller: op
        } = pp;
        const gp = (0, qT.h)(yg, op.getSnapshot());
        return gp ? (0, CT.jsx)(EO, {
          view: gp
        }, gp.token) : null
      })),
      tO = "Gold Coin";

    function eO(pp) {
      return 650 + 220 * pp
    }

    function fO(pp) {
      return {
        "--letter-delay": `${eO(pp)}ms`,
        "--letter-land": `${eO(pp)+300}ms`
      }
    }

    function KO(pp) {
      let {
        letterCount: op
      } = pp;
      return (0, CT.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, CT.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, CT.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, CT.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: op
        }, ((pp, op) => (0, CT.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: fO(op),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, op)))]
      })
    }

    function NO(pp) {
      var op, gp, Zp;
      let {
        letter: Tp,
        index: zp
      } = pp;
      const {
        t: Op
      } = (0, jT.D)(), Dp = null !== (op = null === (gp = Tp.items[0]) || void 0 === gp ? void 0 : gp.itemName) && void 0 !== op ? op : tO;
      return (0, CT.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: fO(zp),
        children: [(0, CT.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, CT.jsx)(IT.b, {
            itemName: Dp,
            amount: 0
          })
        }), (0, CT.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: Op(Tp.reasonKey, null !== (Zp = Tp.reasonParams) && void 0 !== Zp ? Zp : void 0)
        }), (0, CT.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [Tp.coins > 0 && (0, CT.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, CT.jsx)(IT.b, {
              itemName: tO,
              amount: 0
            }), "+", (0, bT.g)(Tp.coins)]
          }), Tp.items.map(((pp, op) => (0, CT.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, CT.jsx)(IT.b, {
              itemName: pp.itemName,
              amount: 0
            }), pp.label, " \xd7", pp.amount]
          }, op)))]
        })]
      })
    }

    function pD(pp) {
      let {
        view: op
      } = pp;
      const {
        t: gp
      } = (0, jT.D)();
      return (0, CT.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${op.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${eO(op.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, CT.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, CT.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, CT.jsx)(KO, {
              letterCount: op.letters.length
            }), (0, CT.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: gp("skyblockGame:mailboxTitle")
            })]
          }), (0, CT.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: op.letters.map(((pp, op) => (0, CT.jsx)(NO, {
              letter: pp,
              index: op
            }, op)))
          }), op.more > 0 && (0, CT.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: gp("skyblockGame:mailboxMore", {
              count: String(op.more)
            })
          })]
        })
      })
    }
    const oD = (0, Fp.memo)((function(pp) {
      let {
        controller: op
      } = pp;
      const gp = (0, qT.h)(Mg, op.getSnapshot());
      return gp ? (0, CT.jsx)(pD, {
        view: gp
      }, gp.token) : null
    }));

    function gD(pp) {
      let {
        controller: op
      } = pp;
      const {
        t: gp
      } = (0, jT.D)(), Zp = (0, qT.h)(SZ, op.getSnapshot());
      if (null === Zp) return null;
      const Tp = Zp.fullSet ? "empty" === Zp.fuelState ? {
        text: gp("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: gp("skyblockGame:magmawardHudFullSet", {
          worn: String(Zp.wornCount)
        }),
        tone: "partial"
      };
      return (0, CT.jsx)(aT.f, {
        placement: "statBars",
        children: (0, CT.jsxs)("div", {
          className: OT()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${Zp.fuelState}`, {
            "SkyblockMagmawardHud-partial": !Zp.fullSet,
            "SkyblockMagmawardHud-armed": Zp.fullSet && "empty" !== Zp.fuelState
          }),
          children: [null !== Zp.flare && (0, CT.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${Zp.flare}`
          }, `flare:${Zp.flareToken}`), (0, CT.jsx)("div", {
            className: OT()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: Zp.setLit
            }),
            children: Zp.pieces.map(((pp, op) => (0, CT.jsx)("div", {
              className: OT()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: pp.worn,
                SkyblockMagmawardPieceJustWorn: pp.justWorn
              }),
              children: (0, CT.jsx)(IT.b, {
                itemName: pp.itemName,
                amount: 0
              })
            }, `${op}:${pp.wornToken}`)))
          }, `pieces:${Zp.setLitToken}`), (0, CT.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, CT.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, CT.jsxs)("div", {
              className: OT()("SkyblockMagmawardFuelCounter", Zp.pulse && `SkyblockMagmawardFuelCounter-${Zp.pulse}`),
              children: [(0, CT.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, CT.jsx)(IT.b, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, CT.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: Zp.fuel
              })]
            }, `counter:${Zp.pulseToken}`), "burn" === Zp.pulse && (0, CT.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${Zp.pulseToken}`)]
          }), Tp && (0, CT.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${Tp.tone} SmallTextBold`,
            children: Tp.text
          })]
        })
      })
    }

    function ZD(pp) {
      let {
        controller: op
      } = pp;
      const {
        t: gp,
        selectedLanguage: Zp
      } = (0, jT.D)(), Tp = (0, qT.h)(FZ, op.getSnapshot());
      return null === Tp ? null : (0, CT.jsx)(aT.f, {
        placement: "statBars",
        children: (0, CT.jsxs)("div", {
          className: OT()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: Tp.inRange
          }),
          style: {
            "--glowtide-colour": Tp.colour
          },
          "aria-label": gp("skyblockGame:glowtideChipLabel"),
          children: [(0, CT.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), Tp.inRange ? (0, CT.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: gp("skyblockGame:glowtideChipInRange")
          }, `call:${Tp.inRangeToken}`) : (0, CT.jsxs)(CT.Fragment, {
            children: [(0, CT.jsx)("div", {
              ref: op.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, CT.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: gp("skyblockGame:waypointDistance", {
                distance: vp(Tp.distance, Zp.code)
              })
            })]
          })]
        })
      })
    }

    function TD(pp) {
      let {
        controller: op
      } = pp;
      const {
        t: gp
      } = (0, jT.D)(), Zp = (0, qT.h)(yZ, op.getSnapshot());
      return null === Zp ? null : (0, CT.jsx)(aT.f, {
        placement: "statBars",
        children: (0, CT.jsxs)("div", {
          className: OT()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: Zp.full
          }),
          "aria-label": gp("skyblockGame:glowMeterLabel", {
            fill: String(Zp.fill),
            capacity: String(Zp.capacity)
          }),
          children: [Zp.burst && (0, CT.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${Zp.burstToken}`), (0, CT.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, CT.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${Zp.ratio})`
              }
            }), Zp.gained && (0, CT.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${Zp.gainToken}`), Zp.full && Array.from({
              length: 5
            }, ((pp, op) => (0, CT.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, op)))]
          }), Zp.full && Zp.rares.map((pp => (0, CT.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, CT.jsx)(IT.b, {
              itemName: pp,
              amount: 0
            })
          }, pp))), Zp.ready && (0, CT.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, CT.jsx)("span", {
              children: gp("skyblockGame:glowMeterReady")
            })
          }, `ready:${Zp.fullToken}`)]
        })
      })
    }

    function zD(pp) {
      let {
        controller: op
      } = pp;
      const {
        t: gp
      } = (0, jT.D)(), Zp = (0, qT.h)(JZ, op.getSnapshot());
      if (null === Zp) return null;
      const Tp = "waiting" === Zp.phase,
        zp = {
          animationDuration: `${Zp.waitMs}ms`,
          animationDelay: -Zp.elapsedMs + "ms"
        },
        Op = Tp ? void 0 : {
          animationDuration: `${Zp.waitMs}ms`
        };
      return (0, CT.jsxs)("div", {
        className: Tp ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [Tp && (0, CT.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((pp, op) => (0, CT.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, op))), (0, CT.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: zp
          }), (0, CT.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, CT.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, CT.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: zp
            })]
          }), (0, CT.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, CT.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: Op,
          children: gp(Zp.line)
        }, Zp.lineIndex)]
      }, Zp.token)
    }

    function OD(pp) {
      let {
        chart: op,
        showHere: gp,
        className: Zp
      } = pp;
      return (0, CT.jsx)("div", {
        className: OT()("SkyblockTideChartGrid", Zp, null !== op.pictureName && "Complete"),
        "aria-hidden": "true",
        children: op.cells.map(((pp, Zp) => {
          const Tp = 0 !== (op.pulseCells & 1 << Zp),
            zp = op.castCell === Zp;
          return (0, CT.jsx)("span", {
            className: OT()("SkyblockTideChartCell", `Cell-${pp}`, Tp && "Pulse", zp && "Cast", gp && op.hereCell === Zp && "Here")
          }, `${Zp}:${Tp?`p${op.pulseToken}`:""}:${zp?`c${op.castToken}`:""}`)
        }))
      })
    }

    function DD(pp) {
      let {
        controller: op
      } = pp;
      const gp = (0, qT.h)(kZ, op.getSnapshot()),
        {
          t: Zp
        } = (0, jT.D)(),
        Tp = gp.chip;
      if (!gp.enabled || null === Tp) return null;
      const zp = Zp("skyblockGame:tideChartsChipLabel", {
        island: Tp.islandName,
        lit: String(Tp.lit),
        ink: String(Tp.ink)
      });
      return (0, CT.jsx)(aT.f, {
        placement: "statBars",
        children: (0, CT.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: OT()("SkyblockTideChartsChip", gp.open && "Open", null !== Tp.pictureName && "Complete"),
          "aria-label": zp,
          title: zp,
          onMouseDown: pp => {
            pp.preventDefault()
          },
          onClick: op.toggle,
          children: [(0, CT.jsx)(OD, {
            chart: Tp,
            showHere: !1,
            className: "Mini"
          }), (0, CT.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [Tp.lit, "/", Tp.ink]
          })]
        })
      })
    }

    function aD(pp) {
      let {
        controller: op
      } = pp;
      const gp = (0, qT.h)(kZ, op.getSnapshot()),
        {
          t: Zp
        } = (0, jT.D)(),
        Tp = yT(),
        zp = gp.card;
      return gp.enabled && null !== zp ? (0, CT.jsx)(RT.c, {
        show: gp.open,
        close: op.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, CT.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: Tp,
          onKeyDown: AT,
          children: [(0, CT.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, CT.jsxs)("div", {
              children: [(0, CT.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: Zp("skyblockGame:tideChartsTitle")
              }), (0, CT.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: Zp("skyblockGame:tideChartsIntro")
              })]
            }), (0, CT.jsx)(FT.i, {
              padIgnore: !0,
              ariaLabel: Zp("skyblockGame:tideChartsClose"),
              onClick: op.dismiss
            })]
          }), gp.tabs.length > 1 && (0, CT.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": Zp("skyblockGame:tideChartsIslands"),
            children: gp.tabs.map((pp => (0, CT.jsx)("button", {
              type: "button",
              className: OT()("SkyblockTideChartsTab", pp.selected && "Selected"),
              "aria-pressed": pp.selected,
              onClick: () => {
                op.hb(pp.island)
              },
              children: pp.name
            }, pp.island)))
          }), (0, CT.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, CT.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": zp.gridLabel,
              children: (0, CT.jsx)(OD, {
                chart: zp,
                showHere: !0,
                className: "Large"
              })
            }), (0, CT.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, CT.jsx)("h3", {
                children: zp.islandName
              }), (0, CT.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: zp.litText
              }), null === zp.pictureName ? (0, CT.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: Zp("skyblockGame:tideChartsPictureHidden")
              }) : (0, CT.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: Zp("skyblockGame:tideChartsPictureRevealed", {
                  picture: zp.pictureName
                })
              }, zp.pictureName), (0, CT.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, CT.jsxs)("li", {
                  children: [(0, CT.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), Zp("skyblockGame:tideChartsLegendLit")]
                }), (0, CT.jsxs)("li", {
                  children: [(0, CT.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), Zp("skyblockGame:tideChartsLegendClear")]
                }), null !== zp.hereCell && (0, CT.jsxs)("li", {
                  children: [(0, CT.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), Zp("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, CT.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, CT.jsx)("span", {
                  children: gp.turnsText
                }), (0, CT.jsx)("span", {
                  children: gp.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }
    var BD = gp(1401);

    function ID(pp) {
      var op;
      let {
        controller: gp
      } = pp;
      const {
        selectedLanguage: Zp
      } = (0, jT.D)(), Tp = Zp.code;
      (0, Fp.useEffect)((() => {
        gp.setTranslator(((pp, op) => (0, jT.y)(Tp, pp, op)), Tp, ((pp, op) => (0, jT.u)(Tp, pp, op)))
      }), [gp, Tp]);
      const zp = (0, qT.h)(Ip, gp.map.getSnapshot()),
        Op = null !== (0, BD.l)();
      return (0, CT.jsxs)(CT.Fragment, {
        children: [(0, CT.jsx)(mO, {
          controller: gp.quests,
          display: gp.navigation.display
        }), zp.enabled && !Op && (0, CT.jsx)(mT, {
          controller: gp.navigation
        }), (0, CT.jsx)(iT, {
          controller: gp,
          minimap: zp.enabled && (null === (op = zp.presentation) || void 0 === op ? void 0 : op.minimap) && (0, CT.jsx)(XT, {
            view: zp.presentation.minimap,
            navigation: gp.navigation,
            controller: gp.map
          }),
          children: (0, CT.jsx)(xT, {
            controller: gp.quests,
            surface: "hud"
          })
        }), (0, CT.jsx)(MO, {
          controller: gp.navigation
        }), (0, CT.jsx)(cO, {
          controller: gp.portalTransit
        }), (0, CT.jsx)(hO, {
          controller: gp.dailyReward
        }), (0, CT.jsx)(oD, {
          controller: gp.mailbox
        }), (0, CT.jsx)(gD, {
          controller: gp.magmaward
        }), (0, CT.jsx)(ZD, {
          controller: gp.glowtide
        }), (0, CT.jsx)(hz, {
          controller: gp.passage
        }), (0, CT.jsx)(DD, {
          controller: gp.tideCharts
        }), (0, CT.jsx)(TD, {
          controller: gp.glowMeter
        }), (0, CT.jsx)(zO, {
          controller: gp.reachLog
        }), (0, CT.jsx)(zD, {
          controller: gp.hushWait
        }), (0, CT.jsx)(oO, {
          controller: gp.lampLight
        }), (0, CT.jsx)(WT, {
          controller: gp.skills,
          surface: "hud"
        })]
      })
    }

    function lD(pp) {
      let {
        controller: op
      } = pp;
      return (0, CT.jsxs)(CT.Fragment, {
        children: [(0, CT.jsx)(nT, {
          controller: op.map,
          navigation: op.navigation
        }), (0, CT.jsx)(WT, {
          controller: op.skills,
          surface: "menu"
        }), (0, CT.jsx)(xT, {
          controller: op.quests,
          surface: "menu"
        }), (0, CT.jsx)(Fz, {
          controller: op.dungeons
        }), (0, CT.jsx)(sz, {
          controller: op.collections
        }), (0, CT.jsx)(kz, {
          controller: op.questGraph
        }), (0, CT.jsx)(Wz, {
          controller: op.forge
        }), (0, CT.jsx)(Qz, {
          controller: op.smuggler
        }), (0, CT.jsx)(ZO, {
          controller: op.keepersChair,
          lampLight: op.lampLight
        }), (0, CT.jsx)(yO, {
          controller: op.reachLog,
          regulars: op.regulars,
          hiddenWaters: op.hiddenWaters
        }), (0, CT.jsx)(BO, {
          controller: op.regulars
        }), (0, CT.jsx)(ez, {
          controller: op.passage
        }), (0, CT.jsx)(aD, {
          controller: op.tideCharts
        }), (0, CT.jsx)(LO, {
          controller: op.dialogue
        }), (0, CT.jsx)(kO, {
          controller: op.autographs
        })]
      })
    }
    var bD = gp(12324);
    const jD = Pg + hg;

    function qD(pp, op) {
      const gp = [{
        sound: "rpgKnifeSlice1",
        beat: Pg,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: Pg,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: Pg,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: Pg,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: Pg,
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
        hb: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: jD + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        hb: !0,
        beat: jD + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: jD + 60,
        lead: 180,
        volume: .5 + .06 * pp,
        rate: .82 + .07 * pp
      }];
      return pp >= 4 && gp.push({
        sound: "exp_levelup",
        beat: jD + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), op && gp.push({
        sound: "trumpetFlare",
        beat: jD + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), gp.push({
        sound: "harp_pling",
        beat: Hg,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), gp
    }
    class CD {
      constructor(pp) {
        this.deps = pp, this.pending = new Map, this.localHook = null
      }
      hookWaiting(pp, op) {
        this.pending.delete(pp);
        const gp = this.deps.now();
        if (null === op) {
          var Zp;
          if ((null === (Zp = this.localHook) || void 0 === Zp ? void 0 : Zp.hookId) === pp) {
            const pp = gp >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(pp)
          }
          return
        }
        const Tp = gp + op;
        this.settle(pp, Tp) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(pp, {
          untilMs: gp + 1e3,
          biteAtMs: Tp
        }))
      }
      getLocalHook() {
        var pp, op;
        return null !== (pp = null === (op = this.localHook) || void 0 === op ? void 0 : op.hookId) && void 0 !== pp ? pp : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const pp = this.deps.now();
        for (const [op, {
            untilMs: gp,
            biteAtMs: Zp
          }] of this.pending)(this.settle(op, Zp) || pp > gp) && this.pending.delete(op)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(pp, op) {
        const gp = this.deps.getLineOwner(pp);
        if (null === gp) return !1;
        if (!this.deps.isLocalPlayer(gp)) return !0;
        if (this.localHook = {
            hookId: pp,
            biteAtMs: op
          }, !this.deps.isHushWaiting()) {
          const [op, gp] = this.deps.getHookPosition(pp);
          this.deps.onCastLanded(op, gp)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var iD = gp(3944);
    const UD = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      rD = {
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
    class dD {
      constructor(pp) {
        this.deps = pp, this.tell = null
      }
      receiveTell(pp) {
        let {
          biteTellTier: op
        } = pp;
        this.tell = {
          tier: op,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(pp) {
        const op = this.tell;
        if (this.tell = null, !pp) return;
        const gp = null !== op && this.deps.now() - op.atMs <= 3e3 ? op.tier : 0;
        this.deps.vibrate(UD[gp])
      }
      burstAtHook() {
        const pp = this.tell,
          op = this.deps.getLocalHookPosition();
        null === pp || pp.burst || null === op || (pp.burst = !0, this.deps.playParticles(function(pp, op) {
          let [gp, Zp, Tp] = op;
          const {
            count: zp,
            rise: Op,
            colour: Dp
          } = rD[pp], [ap, Bp, Ip] = Dp;
          return {
            texture: "glint",
            pos1: [gp - .3, Zp, Tp - .3],
            pos2: [gp + .3, Zp + .2, Tp + .3],
            dir1: [-.6, Op, -.6],
            dir2: [.6, 1.4 * Op, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: zp,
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
              minColor: [ap, Bp, Ip, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [ap, Bp, Ip, 0],
              maxColor: [ap, Bp, Ip, 0]
            }],
            blendMode: iD.e.Add,
            hideDist: 48
          }
        }(pp.tier, op)))
      }
    }
    var VD = gp(1574),
      vD = gp(2616),
      SD = gp(33),
      RD = gp(65691),
      FD = gp(937);
    const AD = FD.e.Hb * FD.e.playerEyeToHeightRatio;
    class yD {
      constructor(pp) {
        this.host = pp, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      yl(pp) {
        this.lava = pp, this.nextUpdateAt = 0
      }
      Ll() {
        var pp;
        const op = this.host.now();
        if (op < this.nextUpdateAt) return;
        this.nextUpdateAt = op + 250;
        const gp = this.host.playerPosition(),
          Zp = gp && this.findNearest([gp[0], gp[1] + AD, gp[2]]);
        if (!Zp || Zp.distance >= 40) return void this.stop();
        const Tp = .5 * Math.min(1, (40 - Zp.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(Tp) : this.loop = this.host.play("lavaFlow", Tp, Zp.position, 40 + AD, 9, !0), null === (pp = this.loop) || void 0 === pp || pp.setPosition(Zp.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var pp;
        null === (pp = this.loop) || void 0 === pp || pp.stop(), this.loop = null
      }
      findNearest(pp) {
        let op = -1,
          gp = 1 / 0;
        for (let Zp = 0; Zp < this.lava.length; Zp += 3) {
          const Tp = this.lava[Zp] - pp[0],
            zp = this.lava[Zp + 1] - pp[1],
            Op = this.lava[Zp + 2] - pp[2],
            Dp = Tp * Tp + zp * zp + Op * Op;
          Dp < gp && (gp = Dp, op = Zp)
        }
        return op < 0 ? null : {
          position: [this.lava[op], this.lava[op + 1], this.lava[op + 2]],
          distance: Math.sqrt(gp)
        }
      }
    }
    var sD = gp(2751),
      JD = gp(65323);
    const LD = {
      "Grey Portal": "Gray"
    };
    for (const GD of bp.Mc) LD[`${GD} Portal`] = GD;
    const kD = Object.keys(LD),
      MD = Object.fromEntries(kD.map((pp => [pp, (0, bp.S)(bp.E[`${(0,bp.Id)(LD[pp])}Team`])])));
    Object.fromEntries(kD.map((pp => [pp, bp.E[`${(0,bp.Id)(LD[pp])}UiText`]])));
    class nD {
      constructor(pp, op) {
        this.presentation = pp, this.portal = op, this.unlocked = void 0
      }
      yl(pp) {
        const op = !1 === this.unlocked && pp;
        this.unlocked = pp, this.Ll();
        const {
          min: gp,
          max: Zp,
          unlockedBlock: Tp
        } = this.portal;
        if (op && this.presentation.hasChunk(...gp)) {
          const [pp, op, zp] = MD[Tp];
          this.presentation.playParticles({
            pos1: [...gp],
            pos2: Zp.map((pp => pp + 1)),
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
              minColor: [pp, op, zp, 1],
              maxColor: [Math.min(255, pp + 55), Math.min(255, op + 55), Math.min(255, zp + 90), 1]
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
      Ll() {
        var pp;
        const op = this.unlocked ? this.portal.unlockedBlock : null !== (pp = this.portal.lockedBlock) && void 0 !== pp ? pp : "Light Gray Portal",
          {
            min: gp,
            max: Zp
          } = this.portal;
        for (let Tp = gp[0]; Tp <= Zp[0]; Tp++)
          for (let pp = gp[1]; pp <= Zp[1]; pp++)
            for (let zp = gp[2]; zp <= Zp[2]; zp++) this.presentation.hasChunk(Tp, pp, zp) && this.presentation.oV(Tp, pp, zp) !== op && this.presentation.Nl(Tp, pp, zp, op)
      }
    }
    var XD = gp(1415),
      mD = gp(65742);
    gp(65735);
    const WD = {
        farming_1: {
          raises: pp => "NPC" === pp.type && "chef" === pp.variation,
          rise: .4
        },
        fishing_1: {
          raises: pp => "Draugr Warper" === pp.type,
          rise: .4
        }
      },
      cD = (pp, op, gp, Zp) => {
        let {
          localPlayerId: zp
        } = Zp;
        const Op = new TT({
          translate: (pp, op) => (0, jT.y)(VD.f.get().getCurrentLanguageCode(), pp, op),
          translateWithIcons: (pp, op) => (0, jT.u)(VD.f.get().getCurrentLanguageCode(), pp, op),
          setMenuOpen: pp => {
            pp ? (0, hp.E)() : (0, hp.l)()
          },
          dismissMenu: hp.p,
          publishSkills: pp => {
            tp.e.Zl(Qo, pp, !0)
          },
          publishQuests: pp => {
            tp.e.Zl(eo, pp, !0)
          },
          publishQuestNotification: pp => {
            tp.e.Zl(fo, pp, !0)
          },
          publishDungeons: pp => {
            tp.e.Zl(pg, pp, !0)
          },
          publishCollections: pp => {
            tp.e.Zl(vg, pp, !0)
          },
          publishMap: pp => {
            tp.e.Zl(Ip, pp, !0)
          },
          publishHud: pp => {
            tp.e.Zl(oT, pp, !0)
          },
          publishPortalTransit: pp => {
            tp.e.Zl(Rg, pp, !0)
          },
          isLoadingScreenUp: () => DT.b.get("loadingOverlayVisible"),
          publishDailyReward: pp => {
            tp.e.Zl(yg, pp, !0)
          },
          publishMailbox: pp => {
            tp.e.Zl(Mg, pp, !0)
          },
          publishQuestGraph: pp => {
            tp.e.Zl(Xg, pp, !0)
          },
          publishForge: pp => {
            tp.e.Zl(oZ, pp, !0)
          },
          publishSmuggler: pp => {
            tp.e.Zl(TZ, pp, !0)
          },
          publishKeepersChair: pp => {
            tp.e.Zl(bZ, pp, !0)
          },
          publishReachLog: pp => {
            tp.e.Zl(qZ, pp, !0)
          },
          publishLampLight: pp => {
            tp.e.Zl(VZ, pp, !0)
          },
          publishMagmaward: pp => {
            tp.e.Zl(SZ, pp, !0)
          },
          publishGlowtide: pp => {
            tp.e.Zl(FZ, pp, !0)
          },
          publishGlowMeter: pp => {
            tp.e.Zl(yZ, pp, !0)
          },
          publishHushWait: pp => {
            tp.e.Zl(JZ, pp, !0)
          },
          publishPassage: pp => {
            tp.e.Zl(DZ, pp, !0)
          },
          publishTideCharts: pp => {
            tp.e.Zl(kZ, pp, !0)
          },
          publishRegulars: pp => {
            tp.e.Zl(wZ, pp, !0)
          },
          publishHiddenWaters: pp => {
            tp.e.Zl(xZ, pp, !0)
          },
          publishDialogue: pp => {
            tp.e.Zl(EZ, pp, !0)
          },
          publishAutographs: pp => {
            tp.e.Zl(KZ, pp, !0)
          },
          onDailyRewardStarted: pp => {
            kp.playSound(zp, pp.day === yp ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (pp, op) => {
            kp.playSound(zp, "exp_collect", .35, 1 + .6 * pp / (op - 1)), tp.e.Zl(sg, pp === op - 1)
          },
          onDailyRewardItemLanded: pp => {
            kp.playSound(zp, "pickUp", .6, 1 + .15 * pp)
          },
          onMailboxStarted: () => {
            kp.playSound(zp, "rpgMetalClick", .6, 1), kp.playSound(zp, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            kp.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: SD.n,
          requestTracking: pp => {
            kp.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: pp
            })
          },
          requestDungeonEnter: (pp, op) => {
            kp.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: pp,
              dungeonEnterDifficulty: op
            })
          },
          requestQuestJump: pp => {
            kp.sendMessageToServer(np, {
              devQuestsAction: "jump",
              devQuestsQuestId: pp
            })
          },
          requestQuestArrive: (pp, op) => {
            kp.sendMessageToServer(np, {
              devQuestsAction: "arrive",
              devQuestsQuestId: pp,
              devQuestsCompletes: op
            })
          },
          requestForge: pp => {
            let {
              blade: op,
              guard: gp,
              handle: Zp
            } = pp;
            kp.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: op,
              forgeGuard: gp,
              forgeHandle: Zp
            })
          },
          requestDialogue: () => {
            kp.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (pp, op) => {
            kp.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: pp,
              smugglerSlot: op
            })
          },
          requestKeepersChairAim: pp => {
            kp.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: pp
            })
          },
          requestReachLogOpen: () => {
            kp.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: pp => {
            kp.sendMessageToServer("skyblockLampLightCommand", pp)
          },
          requestTravel: pp => {
            kp.sendMessageToServer("skyblockMapTravel", pp)
          }
        });
        let Dp, ap, Bp, lp, jp, qp, dp, Vp, vp, Sp, Ap, sp, Lp, kp, Mp = null;
        const Xp = WD[null !== gp && void 0 !== gp ? gp : ""],
          Gp = (pp, op) => {
            null !== Xp && void 0 !== Xp && Xp.raises(op) && kp.setNametagOffset(pp, Xp.rise)
          },
          Hp = new dD({
            getLocalHookPosition: () => {
              const pp = Yp.getLocalHook();
              return null !== pp && kp.checkValid(pp) ? kp.kS(pp) : null
            },
            playParticles: pp => {
              kp.playParticleEffect(pp)
            },
            vibrate: pp => {
              ep.c.play("fishBite", pp)
            },
            now: () => performance.now()
          }),
          Yp = new CD({
            getLineOwner: pp => kp.checkValid(pp) ? kp.getLineOwner(pp) : null,
            isLocalPlayer: pp => kp.isLocalPlayer(pp),
            getHookPosition: pp => {
              const [op, , gp] = kp.kS(pp);
              return [op, gp]
            },
            isHushWaiting: () => {
              var pp;
              return "waiting" === (null === (pp = Op.hushWait.getSnapshot()) || void 0 === pp ? void 0 : pp.phase)
            },
            onCastLanded: (pp, op) => {
              Op.tideCharts.castLanded(pp, op)
            },
            onLocalHookSettled: () => {
              Hp.onLocalHookSettled()
            },
            onLocalWaitEnded: pp => {
              Hp.onLocalWaitEnded(pp)
            },
            now: () => performance.now()
          }),
          fp = new yD({
            now: () => performance.now(),
            playerPosition: () => kp.checkValid(zp) ? kp.kS(zp) : null,
            play: (pp, op, gp, Zp, Tp, Op) => kp.playSound(zp, pp, op, 1, {
              wp: gp,
              maxHearDist: Zp,
              refDistance: Tp
            }, Op)
          }),
          Kp = new Map;
        let Np;
        return {
          plugins: {
            lavaParticles: (0, Ep.d)(zp, (() => !fp.listsLava))
          },
          onCreate: pp => {
            kp = pp, Mp = new JD.SkyblockEntityFacing(pp, Xp ? Gp : null), Op.portalTransit.resumeArrival(null !== gp && void 0 !== gp ? gp : null), (null !== gp && void 0 !== gp ? gp : Tp) === Tp && (Np = tp.e.subscribe("appManagerUpdated|menuStack", (pp => {
              const op = (0, XD.z)(pp);
              "inventory" === (null === op || void 0 === op ? void 0 : op.menu) && "Workbench" === op.opt && "cross_to_hub" === Op.quests.getTrackedQuestId() && kp.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [Zp, Tp] of Object.entries(null !== (op = mp[null !== gp && void 0 !== gp ? gp : ""]) && void 0 !== op ? op : {})) {
              var op;
              Kp.set(Zp, new nD({
                hasChunk: (op, gp, Zp) => pp.isBlockInLoadedChunk(op, gp, Zp),
                oV: (op, gp, Zp) => pp.blockIdToBlockName(pp.getBlockId(op, gp, Zp)),
                Nl: (op, gp, Zp, Tp) => {
                  pp.Nl(op, gp, Zp, Tp)
                },
                playParticles: op => {
                  pp.playParticleEffect(op)
                }
              }, Tp))
            }
            Lp = (0, sD.h)((pp => (0, Lo.e)(pp) ? (0, Lo.c)(pp) : null)), Op.resolveItemName = (op, gp) => {
              const Zp = pp.getItemStat(zp, op, "displayName");
              return Zp && "object" === typeof Zp && "translationKey" in Zp ? gp(Zp.translationKey, (0, jT.r)(Zp.params, vD.b.shown)) : "string" === typeof Zp ? gp(Zp) : op
            }, Op.quests.notifications.onShown = pp => {
              "quest" === pp ? kp.playSound(zp, "magicAccent1", 1, 1) : "skillLevel" === pp ? kp.playSound(zp, "magicAccent1", 1, .6) : "landmark" === pp ? kp.playSound(zp, "trumpetFlare", 1, .6) : "npcNote" === pp ? kp.playSound(zp, "magicAccent2", .8, 1.1) : "started" === pp ? kp.playSound(zp, (0, bD.g)("bigDrumSwish"), 1, 1) : kp.playSound(zp, (0, bD.g)("rpgHandleSmallLeather"), 1, 1)
            }, Op.forge.onPartSelected = () => {
              kp.playSound(zp, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, Op.forge.onOpened = () => {
              ! function(pp) {
                pp.preloadSounds(qD(4, !0).map((pp => pp.sound)))
              }(pp)
            }, Op.forge.onForgeStarted = (op, gp, Zp) => function(pp, op, gp, Zp, Tp) {
              const zp = [],
                Op = [],
                Dp = gp => {
                  const Zp = pp.playSound(op, gp.hb ? (0, bD.g)(gp.sound) : gp.sound, gp.volume, gp.rate);
                  Zp && (Op.push(Zp), void 0 !== gp.cutAfter && zp.push(setTimeout((() => {
                    Zp.fade(Zp.getVolume(), 0, 300)
                  }), gp.cutAfter)))
                };
              for (const ap of qD(gp, Zp)) Tp ? zp.push(setTimeout((() => {
                Dp(ap)
              }), Math.max(0, ap.beat - ap.lead / ap.rate))) : ap.beat !== Pg && "magicAccent2" !== ap.sound && "trumpetFlare" !== ap.sound || Dp(ap);
              return () => {
                for (const pp of zp) clearTimeout(pp);
                for (const pp of Op) pp.fade(pp.getVolume(), 0, 120)
              }
            }(pp, zp, op, gp, Zp), Op.smuggler.onBought = () => {
              (0, RD.c)(kp, zp)
            }, Op.compass.register(new Cp(Op.map, !0)), Op.compass.register(new Cp(Op.map, !1)), Op.compass.register(new Up(Op.map)), Op.compass.register(new rp((() => Op.quests.getSnapshot().compassTarget)));
            for (const gp of ["enemy", "npc"]) Op.compass.register(new ip(Op.map, gp, (op => pp.checkValid(op) ? pp.kS(op) : void 0), (op => pp.isAlive(op))))
          },
          onAfterRender: (pp, op) => {
            const gp = kp.checkValid(zp) ? kp.kS(zp) : null;
            Op.navigation.afterRender(gp, performance.now(), op), Op.glowtide.afterRender(gp, op.cameraHeading), Op.tideCharts.afterRender(gp), Yp.afterRender()
          },
          onClose: () => {
            var pp, op, gp, Zp, Tp, zp, Ip, bp, qp, Cp, ip, Up, rp, Rp, Fp;
            Np && tp.e.unsubscribe(Np), null === (pp = Lp) || void 0 === pp || pp(), fp.dispose(), null === (op = Mp) || void 0 === op || op.dispose(), Yp.dispose(), Op.dispose(), null === (gp = Dp) || void 0 === gp || gp(), null === (Zp = ap) || void 0 === Zp || Zp(), null === (Tp = Bp) || void 0 === Tp || Tp(), null === (zp = lp) || void 0 === zp || zp(), null === (Ip = jp) || void 0 === Ip || Ip(), null === (bp = dp) || void 0 === bp || bp(), null === (qp = undefined) || void 0 === qp || qp(), null === (Cp = Vp) || void 0 === Cp || Cp(), null === (ip = vp) || void 0 === ip || ip(), null === (Up = Sp) || void 0 === Up || Up(), null === (rp = Ap) || void 0 === rp || rp(), null === (Rp = undefined) || void 0 === Rp || Rp(), null === (Fp = sp) || void 0 === Fp || Fp()
          },
          onPlayerChangeBlock: (pp, op, Zp, Tp, Dp, ap) => {
            if (pp === zp && "Air" === ap) {
              const pp = kp.getClientOption(zp, "creative");
              Op.skills.predictBlock([op, Zp, Tp], Dp, pp);
              const ap = function(pp, op) {
                  if ("hub" === op || "farming_1" === op || "mining_1" === op) return !wp.has(pp) || "hub" !== op && "mining_1" !== op ? Object.hasOwn(cp, pp) ? cp[pp] : void 0 : Wp
                }(Dp, gp),
                Bp = ("hub" === gp || "mining_1" === gp) && (bp.bd.some((pp => pp === Dp)) || Object.hasOwn(Pp, Dp) || "mining_1" === gp && "Block of Coal" === Dp);
              pp || void 0 === ap && !Bp || kp.Nl(op, Zp, Tp, null !== ap && void 0 !== ap ? ap : Wp)
            }
          },
          onPlayerAttackEntity: (pp, op) => {
            if (pp !== zp || "Player" !== kp.getEntityType(op)) return;
            const [gp, Zp, Tp] = kp.kS(op);
            kp.burstParticlePreset("critical", [gp, Zp + 1, Tp], 10)
          },
          onChangeBlockFail: pp => {
            for (const {
                Zp: op
              }
              of pp) Op.skills.rejectBlock(op)
          },
          onReceivedMessageFromServer: (pp, op) => {
            if ("skyblockGatedPortal" === pp) {
              var gp;
              const [pp, Zp] = op;
              return void(null === (gp = Kp.get(pp)) || void 0 === gp || gp.yl(Zp))
            }
            if ("skyblockDailyReward" === pp) return void Op.dailyReward.yl(op);
            if ("skyblockMailbox" === pp) return void Op.mailbox.yl(op);
            if ("skyblockPortalTransit" === pp) return void Op.portalTransit.yl(op);
            if ("skyblockLava" === pp) return void fp.yl(op);
            if ("skyblockForge" === pp) return void Op.forge.yl(op);
            if ("skyblockMagmaward" === pp) return void Op.magmaward.yl(op);
            if ("skyblockGlowtide" === pp) return void Op.glowtide.yl(op);
            if ("skyblockGlowMeter" === pp) return void Op.glowMeter.yl(op);
            if ("skyblockHushWait" === pp) return void Op.hushWait.yl(op);
            if ("skyblockPassage" === pp) {
              const pp = op;
              return Op.passage.yl(pp), Op.reachLog.receivePassagePhase(pp.passagePhase), Sp ??= (0, Rp.v)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: Op.passage.show
              }), void Op.keepersChair.receivePassage({
                keepersChairPassagePhase: pp.passagePhase,
                keepersChairPassageNextPhase: pp.passageNextPhase,
                keepersChairPassageTurnsInMs: pp.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === pp) {
              const pp = op;
              return Op.tideCharts.yl(pp), void(pp.tideCharts.length > 0 && (Ap ??= (0, Rp.v)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: Op.tideCharts.show
              })))
            }
            if (pp === xp.v) {
              var Zp;
              const {
                hookId: pp,
                waiting: gp
              } = op;
              return void Yp.hookWaiting(pp, null !== (Zp = null === gp || void 0 === gp ? void 0 : gp.remainingMs) && void 0 !== Zp ? Zp : null)
            }
            if ("skyblockBiteTell" === pp) return void Hp.receiveTell(op);
            if ("skyblockSmuggler" === pp) return void Op.smuggler.yl(op);
            if ("skyblockKeepersChair" === pp) return Op.keepersChair.yl(op), void Op.lampLight.setAtChair(Op.keepersChair.isAtChair());
            if ("skyblockLampLight" === pp) {
              const pp = op;
              var Tp;
              if (Op.lampLight.yl(pp), pp.lampLightReleasing) vp ??= (0, Rp.v)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  Op.lampLight.setRelease(!1)
                }
              });
              else null === (Tp = vp) || void 0 === Tp || Tp(), vp = void 0;
              return
            }
            if ("skyblockRegulars" === pp) return void Op.regulars.yl(op);
            if ("skyblockHiddenWaters" === pp) return void Op.hiddenWaters.yl(op);
            if ("skyblockReachLog" === pp) return Op.reachLog.yl(op), void(Vp ??= (0, Rp.v)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: iZ
              },
              onClick: Op.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === pp) {
              for (const [pp, gp, Zp, Tp] of op) kp.Nl(pp, gp, Zp, Tp);
              return
            }
            if ("skyblockHud" === pp) Op.receiveHud(op);
            else if ("skyblockMap" === pp) Op.map.yl(op);
            else if (pp === Qp.h) Op.skills.yl(op);
            else if (pp === Jp && "dialogue" === op.kind) Op.dialogue.yl(op);
            else if (pp === Jp) Op.quests.yl(op);
            else if ("skyblockDungeons" === pp) Op.dungeons.yl(op);
            else if ("sbCollections" === pp) Op.collections.yl(op);
            else if ("skyblockQuestGraph" === pp) Op.questGraph.yl(op);
            else {
              if ("skyblockAutographs" !== pp) return;
              Op.autographs.yl(op)
            }
            if (!ap && Op.map.getSnapshot().enabled) {
              const pp = (0, Rp.v)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: Op.map.show
                }),
                op = (0, hp.L)(Op.map.show);
              ap = () => {
                pp(), op()
              }
            }!Bp && Op.skills.getSnapshot().enabled && (Bp = (0, Rp.v)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: Op.skills.show
            })), !dp && Op.collections.getSnapshot().enabled && (dp = (0, Rp.v)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: Op.collections.show
            })), !lp && Op.quests.getSnapshot().enabled && (lp = (0, Rp.v)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: Op.quests.show
            })), !sp && Op.autographs.getSnapshot().enabled && (sp = (0, Rp.v)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: Op.autographs.show
            }));
            const zp = Op.dungeons.getSnapshot().enabled;
            var Ip;
            (Bp || lp || zp) && qp !== zp && (qp = zp, null === (Ip = jp) || void 0 === Ip || Ip(), jp = (0, Rp.v)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: mD
              },
              disabled: !zp,
              panel: !0,
              onClick: Op.dungeons.show
            }));
            Dp || (Dp = (0, hp.Q)((0, Fp.createElement)(ID, {
              controller: Op
            }), {
              content: (0, Fp.createElement)(lD, {
                controller: Op
              }),
              onClose: Op.close
            }))
          },
          Ll: () => {
            var pp;
            for (const op of Kp.values()) op.Ll();
            fp.Ll(), null === (pp = Mp) || void 0 === pp || pp.Ll(), Op.skills.Ll(), Op.quests.Ll(), Op.dailyReward.Ll(), Op.mailbox.Ll(), Op.map.Ll()
          }
        }
      }
  },
  65903: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp,
      g: () => Tp
    });
    var Zp = gp(441);
    const Tp = (0, Zp.Db)([0, 0, -1]),
      zp = [{
        name: "S",
        bearing: (0, Zp.Db)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, Zp.Db)([-1, 0, 0])
      }, {
        name: "N",
        bearing: Tp
      }, {
        name: "W",
        bearing: (0, Zp.Db)([1, 0, 0])
      }]
  },
  65469: (pp, op, gp) => {
    function Zp(pp, op, gp) {
      const Zp = new Set,
        Tp = new ResizeObserver(gp),
        zp = () => {
          const op = new Set(document.querySelectorAll(pp));
          let zp = !1;
          for (const pp of Zp) op.has(pp) || (Tp.unobserve(pp), Zp.delete(pp), zp = !0);
          for (const pp of op) Zp.has(pp) || (Tp.observe(pp), Op.observe(pp, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), Zp.add(pp));
          zp && gp()
        },
        Op = new MutationObserver((op => {
          op.some((pp => "attributes" === pp.type)) && gp(), op.some((op => function(pp, op, gp) {
            if ("childList" !== pp.type) return !1;
            for (const Zp of pp.addedNodes)
              if (Zp instanceof Element && (Zp.matches(op) || Zp.querySelector(op))) return !0;
            for (const Zp of pp.removedNodes)
              if (Zp instanceof Element)
                for (const pp of gp)
                  if (Zp.contains(pp)) return !0;
            return !1
          }(op, pp, Zp))) && zp()
        }));
      Op.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const Dp of op) Tp.observe(Dp);
      return window.addEventListener("resize", gp), zp(), gp(), () => {
        Tp.disconnect(), Op.disconnect(), window.removeEventListener("resize", gp)
      }
    }
    gp.d(op, {
      e: () => Zp
    })
  },
  65912: (pp, op, gp) => {
    gp.d(op, {
      b: () => Tp,
      d: () => zp
    });
    var Zp = gp(65903);

    function Tp(pp, op, gp) {
      return [100 * (gp.mapMaxX - pp) / (gp.mapMaxX - gp.mapMinX), 100 * (op - gp.mapMinZ) / (gp.mapMaxZ - gp.mapMinZ)]
    }

    function zp(pp, op, gp, zp) {
      const [Op, Dp] = Tp(pp, op, zp), ap = Zp.g - gp;
      return {
        rotation: ap,
        transform: `rotate(${ap}rad) translate(-${Op}%, -${Dp}%)`
      }
    }
  },
  11882: (pp, op, gp) => {
    gp.d(op, {
      b: () => Dp,
      c: () => ap
    });
    var Zp = gp(18),
      Tp = gp(1817),
      zp = gp(106);
    const Op = {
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

    function Dp() {
      return (0, zp.isMobile)() && "function" === typeof navigator.vibrate
    }
    const ap = new class {
      constructor(pp) {
        this.deps = pp, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(pp, op) {
        var gp;
        if (!this.deps.enabled()) return;
        const Zp = Op[pp],
          Tp = null !== op && void 0 !== op ? op : Zp.pattern;
        if (null === Tp) return void console.warn("No vibration pattern for", pp);
        const zp = this.deps.now();
        zp - this.lastAnyAt < 40 && Zp.priority < this.playingPriority || zp - (null !== (gp = this.lastAt.get(pp)) && void 0 !== gp ? gp : -1 / 0) < Zp.minGapMs || zp < this.playingUntil && Zp.priority < this.playingPriority || (this.lastAt.set(pp, zp), this.lastAnyAt = zp, this.playingUntil = zp + Tp.reduce(((pp, op) => pp + op), 0), this.playingPriority = Zp.priority, this.deps.vibrate(Tp))
      }
    }({
      vibrate: pp => {
        navigator.vibrate([...pp])
      },
      now: () => performance.now(),
      enabled: () => Dp() && Zp.b.get("isTouchScreen") && Zp.b.get("clientEscMenuOptions").vibration && !(0, Tp.f)()
    })
  },
  41109: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp,
      e: () => zp
    });
    var Zp = gp(64);
    class Tp {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(pp) {
        if (pp !== this.value) {
          this.value = pp;
          for (const pp of this.listeners) pp()
        }
      }
      claim(pp) {
        return this.set(pp), () => {
          this.value === pp && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(pp) {
        return this.listeners.add(pp), () => {
          this.listeners.delete(pp)
        }
      }
    }

    function zp(pp) {
      const [op, gp] = (0, Zp.useState)((() => pp.get()));
      return (0, Zp.useEffect)((() => (gp(pp.get()), pp.subscribe((() => {
        gp(pp.get())
      })))), [pp]), op
    }
  },
  44455: (pp, op, gp) => {
    gp.d(op, {
      d: () => qp
    });
    var Zp = gp(937),
      Tp = gp(44233);
    const zp = 1.2,
      Op = {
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
        qa: .5,
        yZp: !1
      },
      Dp = {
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
        qa: .5,
        yZp: !1
      },
      ap = {
        physicsBodyDimensions: {
          width: Zp.e.Pb,
          height: Zp.e.Hb
        },
        hitBoxDimensions: {
          width: Zp.e.Pb + .4,
          height: Zp.e.Hb + .6
        },
        eyeHeight: Zp.e.Hb * Zp.e.playerEyeToHeightRatio,
        rideHeight: Zp.e.Hb - .3,
        qa: .5,
        yZp: !1
      },
      Bp = {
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
        qa: .5,
        yZp: !1
      },
      Ip = {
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
        qa: .5,
        yZp: !1
      },
      lp = {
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
        qa: .5,
        yZp: !1
      },
      bp = {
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
        qa: .5,
        yZp: !1
      },
      jp = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: Zp.e.Pb,
            height: Zp.e.Hb
          },
          hitBoxDimensions: {
            width: Zp.e.Pb + .4,
            height: Zp.e.Hb + .6
          },
          eyeHeight: Zp.e.Hb * Zp.e.playerEyeToHeightRatio,
          rideHeight: Zp.e.Hb - .1,
          qa: Tp.b.qa,
          yZp: !0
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
        },
        Camel: {
          modelScale: zp,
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
        },
        "Cave Golem": Op,
        "Draugr Zombie": {
          ...ap,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": ap,
        "Frost Golem": Op,
        "Frost Zombie": {
          ...ap,
          defaultPose: "zombie"
        },
        "Frost Skeleton": ap,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: Zp.e.Pb,
            height: Zp.e.Hb
          },
          hitBoxDimensions: {
            width: Zp.e.Pb + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          qa: .5,
          yZp: !1
        },
        Wolf: Bp,
        Bear: Ip,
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
          qa: .5,
          yZp: !1
        },
        Stag: lp,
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
          qa: .5,
          yZp: !1
        },
        Gorilla: bp,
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
          qa: .5,
          yZp: !1
        },
        "Draugr Huntress": ap,
        "Magma Golem": Op,
        "Spirit Golem": Op,
        "Spirit Wolf": Bp,
        "Spirit Bear": Ip,
        "Spirit Stag": lp,
        "Spirit Gorilla": bp,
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: Zp.e.Pb,
            height: Zp.e.Hb
          },
          hitBoxDimensions: {
            width: Zp.e.Pb + .4,
            height: Zp.e.Hb + .6
          },
          eyeHeight: Zp.e.Hb * Zp.e.playerEyeToHeightRatio,
          rideHeight: Zp.e.Hb - .1,
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: Zp.e.Pb,
            height: Zp.e.Hb
          },
          hitBoxDimensions: {
            width: Zp.e.Pb + .4,
            height: Zp.e.Hb + .6
          },
          eyeHeight: Zp.e.Hb * Zp.e.playerEyeToHeightRatio,
          rideHeight: Zp.e.Hb - .1,
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
        },
        Zombie: {
          ...ap,
          defaultPose: "zombie"
        },
        Skeleton: ap,
        Mummy: {
          ...ap,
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
        },
        "Iron Guardian": Dp,
        "Gold Guardian": Dp,
        "Diamond Guardian": Dp,
        "Moonstone Guardian": Dp,
        "Iron Goofy Golem": Dp,
        "Gold Goofy Golem": Dp,
        "Diamond Goofy Golem": Dp,
        "Moonstone Goofy Golem": Dp,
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
          qa: .5,
          yZp: !1
        }
      };

    function qp(pp) {
      return jp[pp]
    }
  },
  42087: (pp, op, gp) => {
    gp.d(op, {
      e: () => Zp
    });
    const Zp = {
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
  41027: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp,
      h: () => Zp
    });
    const Zp = "skyblockSkills",
      Tp = "skills_test_gym"
  },
  65936: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  65940: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  65949: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  65958: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  65962: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  65970: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  65977: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  65984: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  65988: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  65992: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  65995: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  66002: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  66007: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  66016: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);