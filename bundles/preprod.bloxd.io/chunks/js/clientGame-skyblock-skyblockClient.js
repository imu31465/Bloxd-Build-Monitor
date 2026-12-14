export const id = 34;
export const ids = [34, 67];
export const modules = {
  64768: (TT, wT, NT) => {
    var dT = {
      "./combat_1.png": 64772,
      "./dungeon_crumbling_crypt.png": 64778,
      "./dungeon_frozen_hollow.png": 64782,
      "./dungeon_wildwood_grove.png": 64788,
      "./dungeons.png": 64797,
      "./farming_1.png": 64801,
      "./fishing_1.png": 64805,
      "./hub.png": 64808,
      "./island.png": 64810,
      "./mining_1.png": 64815,
      "./mining_1_bridge.png": 64820,
      "./mining_1_gallery.png": 64827,
      "./mining_1_hollow.png": 64834,
      "./mining_1_village.png": 64838
    };

    function yT(TT) {
      var wT = rT(TT);
      return NT(wT)
    }

    function rT(TT) {
      if (!NT.o(dT, TT)) {
        var wT = new Error("Cannot find module '" + TT + "'");
        throw wT.code = "MODULE_NOT_FOUND", wT
      }
      return dT[TT]
    }
    yT.keys = function() {
      return Object.keys(dT)
    }, yT.resolve = rT, TT.exports = yT, yT.id = 64768
  },
  40474: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => RT,
      g: () => AT,
      k: () => WT,
      m: () => MT,
      o: () => mT,
      r: () => DT,
      t: () => ST
    });
    var dT = NT(37346),
      yT = NT(4103),
      rT = NT(4105),
      xT = NT(11384),
      YT = NT(1826),
      GT = NT(40089),
      oT = NT(78),
      VT = NT(93),
      hT = NT(1513);

    function mT() {
      var TT;
      return (0, YT.j)(yT.h, (0, yT.D)()), (0, hT.jsx)(hT.Fragment, {
        children: null === (TT = (0, yT.D)()) || void 0 === TT ? void 0 : TT.content
      })
    }

    function WT(TT) {
      var wT;
      let {
        show: NT
      } = TT;
      (0, YT.j)(yT.h, (0, yT.D)());
      const GT = null === (wT = (0, yT.D)()) || void 0 === wT ? void 0 : wT.menu;
      return (0, oT.useEffect)((() => {
        var TT;
        NT || (null === GT || void 0 === GT || null === (TT = GT.onClose) || void 0 === TT || TT.call(GT), (0, rT.o)())
      }), [NT, GT]), (0, oT.useEffect)((() => NT ? (0, xT.f)(rT.u, rT.f) : void 0), [NT]), (0, hT.jsx)(dT.e, {
        showing: NT,
        globallyUniqueKey: "clientGameMenu",
        children: null === GT || void 0 === GT ? void 0 : GT.content
      })
    }
    const BT = new Map;

    function FT(TT) {
      let wT = BT.get(TT);
      return wT || (wT = new GT.e, BT.set(TT, wT)), wT
    }

    function RT(TT) {
      let {
        placement: wT = "bottom"
      } = TT;
      const NT = (0, oT.useRef)(null);
      return (0, oT.useLayoutEffect)((() => FT(wT).claim(NT.current)), [wT]), (0, hT.jsx)("div", {
        ref: NT,
        id: `clientGameHud-${wT}`,
        style: {
          display: "contents"
        }
      })
    }

    function ST(TT) {
      return (0, GT.h)(FT(TT))
    }

    function AT(TT) {
      let {
        children: wT,
        placement: NT = "bottom"
      } = TT;
      const dT = ST(NT);
      return dT ? (0, VT.createPortal)(wT, dT) : null
    }
    const DT = new GT.e;

    function MT() {
      const TT = (0, GT.h)(DT);
      return (0, hT.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === TT ? void 0 : {
          "--top-hud-floor": `${TT}px`
        },
        children: (0, hT.jsx)(RT, {
          placement: "topCentre"
        })
      })
    }
  },
  7283: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => RT,
      f: () => ST
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(78),
      xT = NT(1414),
      YT = NT(7285),
      GT = NT(2445),
      oT = NT(4081),
      VT = NT(7290),
      hT = NT(1513);
    const mT = new WeakMap;
    let WT = 0;

    function BT(TT) {
      let wT = mT.get(TT);
      return void 0 === wT && (wT = WT++, mT.set(TT, wT)), wT
    }

    function FT(TT) {
      let {
        piece: wT
      } = TT;
      return "space" === wT.kind ? (0, hT.jsx)(hT.Fragment, {
        children: wT.text
      }) : (0, hT.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${wT.delayMs}ms`
        },
        children: (0, hT.jsx)(YT.c, {
          text: "icon" === wT.kind ? `[[${wT.icon}]]` : wT.text
        })
      })
    }

    function RT(TT) {
      let {
        display: wT
      } = TT;
      const {
        selectedLanguage: NT
      } = (0, xT.G)(), dT = (0, rT.useMemo)((() => (0, VT.c)((0, VT.e)(wT).plan.pieces)), [wT, NT.code]);
      return (0, hT.jsxs)("div", {
        className: yT()("Dialogue", {
          DialogueAnimateIn: !1 !== wT.animateIn
        }),
        children: [wT.speakerName && (0, hT.jsx)(GT.d, {
          text: wT.speakerName,
          className: "DialogueSpeaker"
        }), (0, hT.jsx)("p", {
          className: "DialogueLine",
          children: dT.map(((TT, wT) => 1 === TT.length && "space" === TT[0].kind ? TT[0].text : (0, hT.jsx)("span", {
            className: "DialogueGlue",
            children: TT.map(((TT, wT) => (0, hT.jsx)(FT, {
              piece: TT
            }, wT)))
          }, wT)))
        })]
      })
    }
    const ST = (0, rT.memo)((function() {
      const TT = (0, oT.l)("dialogue");
      return (0, hT.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: TT && (0, hT.jsx)(RT, {
          display: TT
        }, BT(TT))
      })
    }))
  },
  7285: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => YT
    });
    var dT = NT(78),
      yT = NT(425),
      rT = NT(2628),
      xT = NT(1513);

    function YT(TT) {
      let {
        text: wT
      } = TT;
      const NT = [];
      let YT = "";
      return (0, yT.ec)(wT).forEach(((TT, wT) => {
        if ("string" === typeof TT || !(0, rT.d)(TT.icon)) return void(YT += "string" === typeof TT ? TT : TT.icon);
        const yT = Math.max(0, YT.trimEnd().search(/\S{1,12}$/));
        NT.push((0, xT.jsxs)(dT.Fragment, {
          children: [YT.slice(0, yT), (0, xT.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [YT.slice(yT), (0, xT.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": TT.icon,
              children: (0, xT.jsx)(rT.b, {
                itemName: TT.icon,
                amount: 0
              })
            })]
          })]
        }, wT)), YT = ""
      })), NT.push(YT), (0, xT.jsx)(xT.Fragment, {
        children: NT
      })
    }
  },
  37346: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT
    });
    var dT = NT(6498),
      yT = NT(6485);

    function rT(TT) {
      let {
        children: wT,
        showing: NT,
        globallyUniqueKey: rT,
        alwaysMountChildren: xT = !1,
        doGameplayStartStopOnShow: YT = !0,
        keepsMovement: GT = !1
      } = TT;
      return (0, yT.b)(!0, NT, rT, GT), (0, dT.e)(YT, NT), NT || xT ? wT : null
    }
  },
  11384: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT,
      f: () => yT
    });
    let dT = null;
    const yT = function(TT) {
        const wT = {
          cycle: TT,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return dT = wT, () => {
          dT === wT && (dT = null)
        }
      },
      rT = () => {
        var TT;
        return null !== (TT = dT) && void 0 !== TT && TT.canCycle() ? dT.cycle : null
      }
  },
  40156: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => yT,
      e: () => rT
    });
    const dT = new WeakMap;

    function yT(TT, wT) {
      return dT.set(TT, wT), TT
    }

    function rT(TT) {
      var wT;
      return null !== (wT = dT.get(TT)) && void 0 !== wT ? wT : null
    }
  },
  64446: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => dT
    });
    class dT {
      constructor(TT, wT, NT) {
        this.Xh = TT, this.beforeOpen = wT, this.afterClose = NT, this.open = !1, this.kW = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.kW && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(TT) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(TT)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.kW = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.kW || (this.snapshot = this.buildSnapshot(), this.Xh(this.snapshot))
      }
    }
  },
  64120: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      SkyblockEntityFacing: () => YT,
      needsSkyblockEntityFacing: () => xT
    });
    var dT = NT(718),
      yT = NT(3777),
      rT = NT(53e3);

    function xT(TT, wT) {
      if (TT.metaInfo === dT.b || "Iron Guardian" === TT.type || "Gold Guardian" === TT.type) return !0;
      if ("Pig" === TT.type) return "sitting" === TT.pose;
      if ("Person" !== TT.meshKind || void 0 === TT.meshOpts) return !1;
      let NT = null === wT || void 0 === wT ? void 0 : wT.get(TT.meshOpts);
      if (void 0 === NT) {
        var rT, xT;
        const dT = (0, yT.k)(TT);
        NT = !1, "pig_napoleon" === (null === dT || void 0 === dT || null === (rT = dT.opts.textures) || void 0 === rT ? void 0 : rT.head) ? NT = !0 : "npc_pig_head" === (null === dT || void 0 === dT || null === (xT = dT.opts.textures) || void 0 === xT ? void 0 : xT.head) && (NT = "sitting" === dT.opts.pose || "sitting"), wT && (wT.size >= 256 && wT.clear(), wT.set(TT.meshOpts, NT))
      }
      return "sitting" === NT ? "sitting" === TT.pose : NT
    }(0, rT.e)("skyblock", ((TT, wT) => {
      wT.setFacingTolerance(xT(TT) ? 0 : null)
    }));
    class YT {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = TT, this.alsoVisit = wT, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = TT => {
          var wT;
          const NT = this.api.getEntityInfo(TT);
          NT && (xT(NT, this.meshFacingCache) && (this.api.setFacingTolerance(TT, 0), this.nextFacing.add(TT)), null === (wT = this.alsoVisit) || void 0 === wT || wT.call(this, TT, NT))
        }
      }
      wm() {
        const {
          api: TT
        } = this, wT = this.nextFacing;
        TT.forEachEntity(this.visit);
        for (const NT of this.facing) wT.has(NT) || TT.setFacingTolerance(NT, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = wT
      }
      dispose() {
        for (const TT of this.facing) this.api.setFacingTolerance(TT, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  64763: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => KY
    });
    var dT = NT(44061);
    const yT = "island";
    var rT = NT(64747);

    function xT(TT, wT, NT) {
      const dT = "local" === wT,
        xT = TT.background,
        GT = wT => xT ? (0, rT.b)(wT[0] - TT.mapOrigin[0], wT[2] - TT.mapOrigin[2], xT.bounds) : [50, 50],
        oT = (TT.insideDungeon ? [] : TT.landmarks).map((TT => {
          var wT, dT;
          return {
            id: TT.id,
            name: NT(TT.visited && TT.nameKey ? null !== (wT = TT.mapLabelKey) && void 0 !== wT ? wT : TT.nameKey : "skyblockGame:mapUnknown"),
            icon: TT.visited && null !== (dT = TT.icon) && void 0 !== dT ? dT : "unknown",
            visited: TT.visited,
            current: !1,
            position: GT(TT.position),
            travelKind: "landmark",
            travelId: TT.id
          }
        })),
        VT = TT.zones.map((wT => {
          var dT;
          return {
            id: wT.id,
            name: NT(wT.visited && wT.nameKey ? wT.nameKey : "skyblockGame:mapUnknown"),
            icon: wT.visited && null !== (dT = wT.icon) && void 0 !== dT ? dT : "unknown",
            visited: wT.visited,
            current: wT.id === TT.zoneId,
            position: wT.position,
            thumbnail: wT.visited ? wT.id : void 0,
            travelKind: "zone",
            travelId: wT.id
          }
        })),
        hT = TT.insideDungeon || !xT ? [] : TT.portals.map((TT => {
          var wT;
          return {
            id: TT.id,
            name: NT(null !== (wT = TT.nameKey) && void 0 !== wT ? wT : "skyblockGame:mapUnknown"),
            icon: TT.visited ? "dungeons" === TT.destination ? "portal_orange" : "portal" : "unknown",
            visited: TT.visited,
            current: !1,
            position: GT(TT.position),
            colour: TT.colour,
            travelKind: "zone",
            travelId: TT.destination
          }
        })),
        mT = dT ? oT : VT,
        WT = mT.filter((TT => TT.visited)).length,
        BT = xT ? (xT.bounds.mapMaxX - xT.bounds.mapMinX) / (xT.bounds.mapMaxZ - xT.bounds.mapMinZ) : 2,
        FT = xT ? JSON.stringify([xT.bounds, TT.mapOrigin]) : "";
      return {
        local: dT,
        points: mT,
        portals: dT ? hT : [],
        progress: mT.length ? NT("skyblockGame:mapDiscovered", {
          current: String(WT),
          total: String(mT.length)
        }) : null,
        percent: mT.length ? 100 * WT / mT.length : 0,
        canTravel: [...mT, ...dT ? hT : []].some((TT => TT.visited && !TT.current)),
        noLandmarks: dT && !TT.insideDungeon && 0 === oT.length,
        background: xT ? {
          imageKey: xT.imageKey,
          fallbackImageKey: TT.zoneId,
          geometryKey: FT,
          label: NT(xT.labelKey),
          colour: xT.backgroundColour,
          ratio: BT
        } : null,
        connections: YT(TT.zones),
        minimap: xT ? {
          imageKey: xT.imageKey,
          fallbackImageKey: TT.zoneId,
          geometryKey: FT,
          label: NT(xT.labelKey),
          colour: xT.backgroundColour,
          caption: NT(TT.zoneId === yT ? "skyblockGame:zoneIsland" : xT.labelKey),
          width: (xT.bounds.mapMaxX - xT.bounds.mapMinX) / xT.minimapSpan * 100 + "%",
          height: (xT.bounds.mapMaxZ - xT.bounds.mapMinZ) / xT.minimapSpan * 100 + "%",
          markers: [...oT, ...hT]
        } : null
      }
    }

    function YT(TT) {
      const wT = new Set;
      return TT.flatMap((NT => NT.connections.flatMap((dT => {
        const yT = TT.find((TT => TT.id === dT)),
          rT = [NT.id, dT].sort().join("|");
        return !yT || wT.has(rT) ? [] : (wT.add(rT), [{
          id: `${NT.id}-${dT}`,
          start: NT.position,
          end: yT.position,
          explored: NT.visited && yT.visited
        }])
      }))))
    }
    var GT = NT(64446);
    class oT extends GT.b {}
    const VT = "skyblockMapView";
    class hT extends oT {
      constructor(TT, wT, NT) {
        let yT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          rT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          xT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(TT, yT, rT), this.requestTravel = wT, this.translate = NT, this.now = xT, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = TT => {
          this.tab = TT, this.feedbackKey = "", this.emit()
        }, this.travel = (TT, wT) => {
          if (!this.map || this.pending || this.kW) return;
          const NT = ("zone" === TT ? this.map.zones : this.map.landmarks).find((TT => TT.id === wT));
          if (NT) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in NT && !NT.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (NT.visited)
              if ("zone" === TT && wT === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const NT = ++this.nextRequestId;
                this.pending = {
                  requestId: NT,
                  expiresAt: this.now() + dT.e
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: TT,
                  mapTravelTargetId: wT,
                  mapTravelRequestId: NT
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
      setTranslator(TT) {
        this.translate = TT, this.emit()
      }
      Qh(TT) {
        var wT;
        if (!this.kW)
          if ("entities" !== TT.kind)
            if ("open" !== TT.kind) {
              var NT, dT;
              if ("snapshot" === TT.kind)(null === (NT = TT.snapshot) || void 0 === NT ? void 0 : NT.zoneId) !== (null === (dT = this.map) || void 0 === dT ? void 0 : dT.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = TT.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === TT.kind) {
                var yT;
                TT.requestId === (null === (yT = this.pending) || void 0 === yT ? void 0 : yT.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (TT.requestId === (null === (wT = this.pending) || void 0 === wT ? void 0 : wT.requestId)) {
                var rT;
                this.pending = null, this.feedbackKey = null !== (rT = TT.errorKey) && void 0 !== rT ? rT : "", null === TT.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = TT.entities
      }
      wm() {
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
          presentation: this.map ? xT(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var mT = NT(433);
    const WT = 67.5 * Math.PI / 180;

    function BT(TT, wT) {
      const NT = Math.abs(TT);
      if (NT > WT || wT.trackHalfWidth <= 0) return null;
      const dT = wT.trackHalfWidth,
        yT = wT.screenHalfWidth / (wT.tanHalfFovX * Math.max(.5, Math.cos(wT.pitch))),
        rT = Math.min(Math.atan(.6 * dT / yT), .75 * WT),
        xT = yT * Math.tan(rT);
      let YT;
      if (NT <= rT) YT = yT * Math.tan(NT);
      else {
        const TT = WT - rT,
          wT = Math.max(0, yT * TT / (Math.cos(rT) ** 2 * (dT - xT)) - 1),
          GT = (NT - rT) / TT;
        YT = xT + (dT - xT) * (1 + wT) * GT / (1 + wT * GT)
      }
      return 50 + Math.sign(TT) * YT * 50 / dT
    }
    class FT {
      constructor(TT, wT) {
        this.map = TT, this.visited = wT, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = wT ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const TT = this.map.getSnapshot().map;
        return !TT || TT.insideDungeon ? [] : TT.landmarks.filter((TT => TT.visited === this.visited)).map((TT => {
          var wT, NT;
          return {
            id: `landmark:${TT.id}`,
            position: TT.position,
            icon: null !== (wT = TT.icon) && void 0 !== wT ? wT : "unknown",
            nameKey: null !== (NT = TT.nameKey) && void 0 !== NT ? NT : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class RT {
      constructor(TT, wT, NT, dT) {
        this.map = TT, this.kind = wT, this.position = NT, this.alive = dT, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = wT, this.range = "enemy" === wT ? 48 : 64, this.limit = 12
      }
      XM(TT) {
        if ("enemy" !== this.kind || this.alive(TT.Xy)) return this.position(TT.Xy)
      }
      getPoints() {
        const TT = [];
        for (const dT of this.map.getEntities()) {
          if (dT.kind !== this.kind || "enemy" === this.kind && !this.alive(dT.compassEntityId)) continue;
          const yT = this.position(dT.compassEntityId);
          var wT, NT;
          if (yT) TT.push({
            id: `${this.kind}:${dT.compassEntityId}`,
            Xy: dT.compassEntityId,
            kind: this.kind,
            icon: null !== (wT = dT.icon) && void 0 !== wT ? wT : dT.npcSkin ? `npc_${dT.npcSkin}` : this.kind,
            displayName: dT.displayName,
            position: yT,
            nameKey: null !== (NT = dT.nameKey) && void 0 !== NT ? NT : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return TT
      }
    }
    class ST {
      constructor(TT) {
        this.map = TT, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const TT = this.map.getSnapshot().map;
        return !TT || TT.insideDungeon ? [] : TT.portals.map((TT => {
          var wT;
          return {
            id: "portal:" + TT.id,
            kind: "portal",
            position: TT.position,
            nameKey: null !== (wT = TT.nameKey) && void 0 !== wT ? wT : "skyblockGame:compassUnvisitedZone",
            icon: TT.visited ? "dungeons" === TT.destination ? "portal_orange" : "portal" : "unknown",
            colour: TT.colour
          }
        }))
      }
    }
    class AT {
      constructor(TT) {
        this.target = TT, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const TT = this.target();
        return TT ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: TT.position,
          nameKey: TT.nameKey
        }] : []
      }
    }

    function DT(TT, wT, NT) {
      let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : TT.position;
      const yT = dT[0] - wT[0],
        rT = dT[2] - wT[2];
      return {
        ...TT,
        position: dT,
        offset: mT.d.computeShortestRotation(NT, (0, mT.Ib)([yT, 0, rT])),
        distance: Math.hypot(yT, dT[1] - wT[1], rT)
      }
    }
    let MT;

    function uT(TT, wT) {
      var NT;
      return (null === (NT = MT) || void 0 === NT ? void 0 : NT.locale) !== wT && (MT = {
        locale: wT,
        near: new Intl.NumberFormat(wT, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(wT, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (TT < 10 ? MT.near : MT.far).format(TT)
    }
    class fT {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(TT) {
        return this.providers.set(TT.id, TT), this.refreshAt = 0, () => {
          this.providers.get(TT.id) === TT && (this.providers.delete(TT.id), this.refreshAt = 0)
        }
      }
      frame(TT, wT, NT) {
        if (NT >= this.refreshAt) {
          this.refreshAt = NT + 200, this.candidates = [];
          for (const wT of this.providers.values()) {
            if (!wT.enabled) continue;
            const NT = wT.getPoints().map((wT => {
              const NT = wT.position;
              return {
                point: wT,
                distance: Math.hypot(NT[0] - TT[0], NT[1] - TT[1], NT[2] - TT[2])
              }
            })).filter((TT => TT.distance <= wT.range)).sort(((TT, wT) => TT.distance - wT.distance)).slice(0, wT.limit);
            for (const {
                point: TT
              }
              of NT) this.candidates.push({
              provider: wT,
              point: TT
            })
          }
        }
        const dT = [];
        for (const {
            point: yT,
            provider: rT
          }
          of this.candidates) {
          if (!rT.enabled) continue;
          const NT = rT.XM ? rT.XM(yT) : yT.position;
          if (NT) {
            const rT = DT(yT, TT, wT, NT);
            Math.abs(rT.offset) <= WT && dT.push(rT)
          }
        }
        return dT
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var kT = NT(4105),
      XT = NT(78);
    const UT = [{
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
      lT = UT.length;

    function bT(TT) {
      return TT >= lT ? 1 : TT + 1
    }
    const gT = "skyblockQuests",
      eT = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      LT = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function ET(TT) {
      let wT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const NT = Math.max(0, Math.floor(TT)),
        dT = Math.floor(NT % 1e3 / 100),
        yT = Math.floor(NT / 1e3),
        rT = yT % 60,
        xT = Math.floor(yT / 60),
        YT = xT % 60,
        GT = Math.floor(xT / 60),
        oT = TT => TT < 10 ? `0${TT}` : String(TT),
        VT = wT ? `.${dT}` : "";
      return GT > 0 ? `${GT}:${oT(YT)}:${oT(rT)}${VT}` : `${YT}:${oT(rT)}${VT}`
    }
    const iT = "skyblockDevQuests",
      cT = "none",
      KT = {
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
      jT = "Compressed Messy Stone",
      PT = {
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
      qT = ["Stone", "Diorite", "Andesite", "Granite"],
      zT = new Set(qT),
      sT = (Object.keys(PT), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const aT = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function pT(TT, wT) {
      const NT = Math.floor(5 * TT / (2 * wT + 1));
      return Math.min(4, Math.max(0, NT))
    }
    var nT = NT(757);
    var vT = NT(40017);
    var JT = NT(64092),
      OT = NT(4103),
      CT = NT(32),
      ZT = NT(11603);
    const IT = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      tT = 1e3;

    function QT(TT) {
      return Math.max(0, TT)
    }

    function HT(TT) {
      return 1 + .01 * QT(TT)
    }

    function Tw(TT) {
      return 1 + .005 * QT(TT)
    }

    function ww(TT) {
      return 1 + .005 * QT(TT)
    }

    function Nw(TT) {
      return .01 * QT(TT)
    }

    function dw(TT) {
      return 150 / (150 + QT(TT))
    }

    function yw(TT) {
      return 1 + .002 * QT(TT)
    }

    function rw(TT) {
      return Math.round(10 * TT) / 10
    }

    function xw(TT, wT) {
      switch (TT) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: rw(100 * (Tw(wT) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: rw(100 * (HT(wT) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: rw(100 * (ww(wT) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: rw(100 * Nw(wT))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: rw(100 * (1 - dw(wT)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: rw(100 * (yw(wT) - 1))
          }
      }
    }

    function Yw(TT) {
      return "farming" === TT ? 200 : 100
    }

    function Gw(TT, wT) {
      if (!Number.isSafeInteger(TT) || TT < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const NT = Yw(wT),
        dT = TT => function(TT, wT) {
          return Yw(TT) * wT * (wT + 1) / 2
        }(wT, TT);
      let yT = Math.min(tT, Math.floor((Math.sqrt(8 * TT / NT + 1) - 1) / 2));
      return yT < tT && dT(yT + 1) <= TT ? yT++ : dT(yT) > TT && yT--, {
        totalXp: TT,
        level: yT,
        xpIntoLevel: TT - dT(yT),
        xpForNextLevel: yT === tT ? null : NT * (yT + 1)
      }
    }
    const ow = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function Vw(TT) {
      return ow.has(TT)
    }
    const hw = new Set(mT.Bb);

    function mw(TT) {
      return hw.has(TT)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const Ww = {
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
      Bw = {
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
      Fw = {
        ...Bw,
        ...Object.fromEntries(Object.entries(sT).map((TT => {
          let [wT, NT] = TT;
          return [wT, 9 * Bw[NT]]
        })))
      },
      Rw = {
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
      Sw = {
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
    const Aw = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      Dw = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function Mw(TT) {
      return `rgb(${Dw[TT].join(", ")})`
    }

    function uw(TT, wT, NT) {
      if (!NT) return TT(wT);
      const dT = {};
      for (const [yT, rT] of Object.entries(NT)) dT[yT] = "string" === typeof rT ? rT : TT(rT.translationKey);
      return TT(wT, dT)
    }
    class fw {
      constructor(TT, wT) {
        this.now = TT, this.getJournal = wT, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(TT) {
        const wT = kw(TT);
        if (wT) this.pending.push(TT);
        else {
          const wT = this.pending.findIndex(kw);
          this.pending.splice(-1 === wT ? this.pending.length : wT, 0, TT)
        }
        return (null === this.current || null !== this.followUp && !wT) && (this.advance(), !0)
      }
      setHeld(TT) {
        return this.held = TT, !TT && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      wm() {
        const TT = this.getJournal(),
          wT = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === wT ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === wT || void 0 === wT ? void 0 : wT.kind) && TT && TT.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === wT || void 0 === wT ? void 0 : wT.kind)) {
          const TT = this.findFollowUp(this.current);
          if ("step" !== (null === TT || void 0 === TT ? void 0 : TT.kind) || TT.questId !== wT.questId || TT.step.id !== wT.step.id) return this.showFollowUp(TT, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(TT, wT, NT) {
        var dT, yT, rT, xT;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, TT, NT);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, TT);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, TT, wT);
        const {
          questCompletionKind: YT,
          questCompletionNameKey: GT
        } = this.current, oT = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, VT = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, hT = "step" === (null === (dT = this.followUp) || void 0 === dT ? void 0 : dT.kind) ? this.followUp : null, mT = "explore" === (null === (yT = this.followUp) || void 0 === yT ? void 0 : yT.kind);
        let WT;
        return WT = mT ? TT("skyblockGame:questExploreTitle") : null !== hT ? "quest" === YT ? TT("skyblockGame:questNextQuestTitle", {
          quest: TT(hT.questNameKey)
        }) : TT("skyblockGame:questNextStepTitle") : TT("started" === YT ? "skyblockGame:questStartedTitle" : "quest" === YT ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? YT : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: WT,
          name: mT ? wT("skyblockGame:questExploreName") : null !== hT ? uw(wT, hT.step.nameKey, hT.step.nameParams) : uw(wT, GT, oT),
          description: mT ? wT("skyblockGame:questExploreDescription") : null === hT ? null : uw(wT, hT.step.descriptionKey, hT.step.descriptionParams),
          reward: null === this.followUp && VT > 0 ? wT("skyblockGame:questCoinRewardSuffix", {
            amount: VT.toLocaleString(NT)
          }) : null,
          iconItem: null !== (rT = null === hT || void 0 === hT ? void 0 : hT.step.questIconItem) && void 0 !== rT ? rT : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== hT && (null === (xT = this.getJournal()) || void 0 === xT ? void 0 : xT.trackedQuestId) === hT.questId ? hT.step.nameKey : null
        }
      }
      getSkillLevelView(TT, wT, NT) {
        let {
          skill: dT,
          beforeLevel: yT,
          level: rT
        } = TT;
        const xT = xw(dT, yT),
          YT = xw(dT, rT);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: wT(`skyblockGame:${dT}`),
          name: wT("skyblockGame:skillLevelUp", {
            to: rT.toLocaleString(NT)
          }),
          description: xT.percent === YT.percent ? null : wT(`${YT.translationKey}Change`, {
            before: xT.percent.toLocaleString(NT),
            after: YT.percent.toLocaleString(NT)
          }),
          reward: null,
          iconItem: Aw[dT],
          accent: Mw(dT),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(TT, wT) {
        let {
          landmarkNameKey: NT
        } = TT;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: wT("skyblockGame:landmarkDiscovered"),
          name: wT(NT),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(TT, wT, NT) {
        let {
          titleKey: dT,
          textKey: yT,
          params: rT = {},
          nameKeys: xT = {},
          iconItem: YT = null
        } = TT;
        const GT = {
          ...rT
        };
        for (const [oT, VT] of Object.entries(xT)) GT[oT] = wT(VT);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: wT(dT),
          name: NT(yT, GT),
          description: null,
          reward: null,
          iconItem: YT,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var TT;
        if (null !== this.followUp) return 5600;
        switch (null === (TT = this.current) || void 0 === TT ? void 0 : TT.questCompletionKind) {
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
      showFollowUp(TT, wT) {
        null === TT || this.held ? this.advance() : (this.followUp = TT, this.token++, this.shownAt = this.now(), this.expiresAt = null !== wT && void 0 !== wT ? wT : this.shownAt + this.durationMs())
      }
      findFollowUp(TT) {
        var wT;
        const NT = this.getJournal();
        if (!NT || this.hasPendingQuestPopup() || kw(TT)) return null;
        const dT = "started" === TT.questCompletionKind ? NT.active.some((wT => wT.id === TT.questCompletionQuestId)) : "quest" === TT.questCompletionKind ? NT.completed.some((wT => wT.id === TT.questCompletionQuestId)) : [...NT.active, ...NT.completed].some((wT => wT.id === TT.questCompletionQuestId && wT.subquests.some((wT => wT.id === TT.questCompletionStepId && "completed" === wT.status))));
        if (!dT) return null;
        if ("quest" === TT.questCompletionKind && 0 === NT.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const yT = NT.active.find((TT => TT.id === NT.trackedQuestId)),
          rT = null !== (wT = null === yT || void 0 === yT ? void 0 : yT.subquests.find((TT => "ready" === TT.status))) && void 0 !== wT ? wT : null === yT || void 0 === yT ? void 0 : yT.subquests.find((TT => "active" === TT.status));
        return rT ? {
          kind: "step",
          questId: yT.id,
          questNameKey: yT.nameKey,
          step: rT
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((TT => !kw(TT)))
      }
      advance() {
        var TT;
        this.current = this.held ? null : null !== (TT = this.pending.shift()) && void 0 !== TT ? TT : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function kw(TT) {
      return Xw(TT.questCompletionKind)
    }

    function Xw(TT) {
      return "skillLevel" === TT || "landmark" === TT || "npcNote" === TT
    }
    var Uw = NT(64488),
      lw = NT(64543),
      bw = NT(64272),
      gw = NT(3789);
    const ew = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function Lw(TT) {
      const wT = new gw.j(TT);
      return {
        radius: 45,
        squareness: 3,
        wobbles: ew.map((TT => {
          let {
            lobes: NT,
            amount: dT
          } = TT;
          return {
            lobes: NT[Math.floor(wT.next() * NT.length)],
            amount: dT[0] + wT.next() * (dT[1] - dT[0]),
            phase: 2 * wT.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function Ew(TT) {
      let {
        radius: wT,
        squareness: NT,
        wobbles: dT,
        samples: yT
      } = TT;
      const rT = [];
      for (let xT = 0; xT < yT; xT++) {
        const TT = 2 * Math.PI * xT / yT,
          YT = Math.cos(TT),
          GT = Math.sin(TT),
          oT = wT * (Math.abs(YT) ** NT + Math.abs(GT) ** NT) ** (-1 / NT) * dT.reduce(((wT, NT) => {
            let {
              lobes: dT,
              amount: yT,
              phase: rT
            } = NT;
            return wT + yT * Math.sin(dT * TT + rT)
          }), 1);
        rT.push(`${(50+oT*YT).toFixed(2)} ${(50+oT*GT).toFixed(2)}`)
      }
      return `M${rT.join("L")}Z`
    }
    var iw = NT(4536);
    const Kw = ".InGameHeaderContainer, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class jw {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.kW = !1, this.mountCompass = TT => {
          var wT;
          if (null === (wT = this.stopLayout) || void 0 === wT || wT.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !TT || this.kW) return;
          const NT = TT.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: TT,
            track: NT,
            label: TT.querySelector(".SkyblockCompassLabel")
          }, NT.replaceChildren();
          for (let yT = 0; yT < 4; yT++) {
            const TT = document.createElement("span");
            TT.className = "SkyblockCompassCardinal", NT.appendChild(TT), this.cardinals.push(TT)
          }
          const dT = (0, bw.b)(Kw, [TT], this.layout);
          this.stopLayout = () => {
            dT(), NT.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = TT => {
          this.terrain = this.kW ? null : TT, this.render(this.frame)
        }, this.mountMinimapSearchArea = TT => {
          this.mountSearchArea("minimap", TT)
        }, this.mountMapSearchArea = TT => {
          this.mountSearchArea("map", TT)
        }, this.mountPlayer = TT => {
          this.player = this.kW ? null : TT, this.render(this.frame)
        }, this.mountWaypoint = TT => {
          var wT, NT;
          if (null === (wT = this.stopWaypoint) || void 0 === wT || wT.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !TT || this.kW) return;
          const dT = TT.querySelector(".SkyblockQuestWaypointMarker");
          dT.replaceChildren((0, lw.b)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: TT,
            marker: dT,
            clip: TT.querySelector(".SkyblockQuestWaypointTextClip"),
            text: TT.querySelector(".SkyblockQuestWaypointText"),
            label: TT.querySelector(".SkyblockQuestWaypointLabel"),
            distance: TT.querySelector(".SkyblockQuestWaypointDistance"),
            hint: TT.querySelector(".SkyblockQuestWaypointHint")
          };
          const yT = () => {
              this.waypointMarkerSize = {
                width: dT.offsetWidth,
                height: dT.offsetHeight
              }, this.waypointInset = {
                x: dT.offsetWidth / 2 + 8,
                top: dT.offsetHeight + 8,
                bottom: 8
              }
            },
            rT = new ResizeObserver((() => {
              yT(), this.render(this.frame)
            }));
          rT.observe(dT, {
            box: "border-box"
          });
          const xT = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", xT), null === (NT = window.visualViewport) || void 0 === NT || NT.addEventListener("resize", xT), this.stopWaypoint = () => {
            var TT;
            rT.disconnect(), window.removeEventListener("resize", xT), null === (TT = window.visualViewport) || void 0 === TT || TT.removeEventListener("resize", xT)
          }, xT(), yT(), this.render(this.frame)
        }, this.mountWaypointOrigin = TT => {
          var wT;
          if (null === (wT = this.stopWaypointOrigin) || void 0 === wT || wT.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = TT && !this.kW ? Number(TT.dataset.notificationToken) : null, TT && !this.kW && !(0, iw.c)()) {
            const wT = {
              nameKey: TT.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = wT;
            const NT = () => {
                const NT = TT.getBoundingClientRect();
                wT.x = (NT.left + NT.width / 2) / window.innerWidth * 100, wT.y = (NT.top + NT.height / 2) / window.innerHeight * 100
              },
              dT = new ResizeObserver(NT);
            dT.observe(TT.parentElement), dT.observe(TT), window.addEventListener("resize", NT), this.stopWaypointOrigin = () => {
              dT.disconnect(), window.removeEventListener("resize", NT)
            }, NT()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const TT = this.compass.root,
            wT = getComputedStyle(TT),
            NT = getComputedStyle(document.documentElement),
            dT = parseFloat(NT.fontSize),
            yT = parseFloat(wT.getPropertyValue("--compass-icon-size")) * dT,
            rT = "1" === wT.getPropertyValue("--compass-fit-top").trim(),
            xT = rT ? 1 : 8,
            YT = Array.from(document.querySelectorAll(Kw), (TT => {
              var wT;
              return (null !== (wT = TT.querySelector(".MiddleTextTop")) && void 0 !== wT ? wT : TT).getBoundingClientRect()
            })).filter((TT => TT.width > 0 && TT.height > 0));
          let GT = (parseFloat(NT.getPropertyValue("--notchTop")) || 0) + xT,
            oT = "";
          if (rT) {
            const wT = window.innerWidth / 2,
              NT = TT.getBoundingClientRect().height,
              rT = [GT, ...YT.map((TT => Math.max(GT, TT.bottom + xT)))].sort(((TT, wT) => TT - wT));
            for (const TT of rT) {
              let rT = wT - 8;
              for (const dT of YT) dT.bottom + xT <= TT || dT.top >= TT + NT + xT || (rT = Math.min(rT, dT.right <= wT ? wT - dT.right - 8 : dT.left - wT - 8));
              const VT = 2 * rT - yT;
              if (VT >= 16 * dT) {
                oT = `${VT}px`, GT = TT;
                break
              }
            }
          }
          TT.style.maxWidth !== oT && (TT.style.maxWidth = oT);
          const VT = TT.getBoundingClientRect(),
            hT = this.compassSize.trackHalfWidth;
          if (VT.width > 0) {
            const TT = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: TT.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * yT / TT.width
          }
          if (!oT)
            for (const mT of YT) mT.right > VT.left - 8 && mT.left < VT.right + 8 && (GT = Math.max(GT, mT.bottom + xT));
          TT.style.top = `${GT}px`, this.compassSize.trackHalfWidth !== hT && this.render(this.frame)
        }
      }
      mountSearchArea(TT, wT) {
        this.searchAreas[TT] = this.kW ? null : wT, this.render(this.frame)
      }
      render(TT) {
        if (this.kW) return;
        if (this.frame = TT, this.compass && (Pw(this.compass.root, !TT), TT)) {
          const wT = this.compassSize.trackHalfWidth / 50;
          TT.compass.cardinals.forEach(((TT, NT) => {
            const dT = this.cardinals[NT];
            dT.textContent !== TT.name && (dT.textContent = TT.name), Pw(dT, TT.hidden), dT.style.translate = TT.left * wT + "px"
          }));
          const NT = new Set;
          TT.compass.markers.forEach(((dT, yT) => {
            var rT;
            NT.add(dT.id);
            let xT = this.markers.get(dT.id);
            xT || (xT = document.createElement("span"), xT.className = "SkyblockCompassMarker", this.markers.set(dT.id, xT), this.compass.track.appendChild(xT)), xT.dataset.icon !== dT.icon && (xT.dataset.icon = dT.icon, xT.replaceChildren((0, lw.b)(dT.icon))), xT.style.color = null !== (rT = dT.colour) && void 0 !== rT ? rT : "", xT.style.translate = dT.left * wT + "px", xT.style.zIndex = String(TT.compass.markers.length - yT), xT.title !== dT.name && (xT.title = dT.name)
          }));
          for (const [TT, dT] of this.markers) NT.has(TT) || (dT.remove(), this.markers.delete(TT));
          this.compass.label.textContent !== TT.compass.label && (this.compass.label.textContent = TT.compass.label)
        }
        this.terrain && (Pw(this.terrain, !(null !== TT && void 0 !== TT && TT.minimap)), null !== TT && void 0 !== TT && TT.minimap && (this.terrain.style.transform = TT.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", TT.minimap.iconRotation)));
        const wT = null === TT || void 0 === TT ? void 0 : TT.searchArea;
        for (const NT of [this.searchAreas.minimap, this.searchAreas.map])
          if (NT && (Pw(NT, !wT), wT)) {
            if (this.searchAreaPath.seed !== wT.shapeSeed && (this.searchAreaPath = {
                seed: wT.shapeSeed,
                d: Ew(Lw(wT.shapeSeed))
              }), NT.dataset.shapeSeed !== wT.shapeSeed) {
              NT.dataset.shapeSeed = wT.shapeSeed;
              for (const TT of NT.querySelectorAll("path")) TT.setAttribute("d", this.searchAreaPath.d)
            }
            NT.style.left = `${wT.left}%`, NT.style.top = `${wT.top}%`, NT.style.width = `${wT.width}%`, NT.style.height = `${wT.height}%`
          } if (this.player && (Pw(this.player, !(null !== TT && void 0 !== TT && TT.player) || TT.player.hidden), null !== TT && void 0 !== TT && TT.player && (this.player.style.left = `${TT.player.left}%`, this.player.style.top = `${TT.player.top}%`, this.player.style.setProperty("--map-player-rotation", TT.player.rotation))), this.waypoint) {
          const {
            root: wT,
            marker: NT,
            clip: dT,
            text: yT,
            label: rT,
            distance: xT,
            hint: YT
          } = this.waypoint, GT = !(null !== TT && void 0 !== TT && TT.waypoint) || null !== TT.waypoint.popupToken && TT.waypoint.popupToken !== this.waypointOriginToken;
          Pw(wT, GT);
          let oT = 1;
          const VT = this.waypointLaunch;
          if (!GT && VT && TT.waypoint.nameKey === VT.nameKey) {
            const TT = performance.now();
            VT.startedAt ??= TT, oT = Math.min(1, Math.max(0, (TT - VT.startedAt - 450) / 1e3)), NT.style.opacity = String(Math.min(1, (TT - VT.startedAt) / 150)), 1 === oT && (this.waypointLaunch = null)
          } else NT.style.opacity = "", VT && null !== VT.startedAt && (this.waypointLaunch = null);
          if (wT.classList.toggle("Launching", oT < 1), null !== TT && void 0 !== TT && TT.waypoint) {
            const wT = this.waypointInset,
              GT = "quest_talk" === TT.waypoint.markerIcon ? function(TT, wT, NT) {
                if (!TT.text || null === TT.blockHeight || 0 === TT.nearness) return TT;
                const dT = TT.blockHeight / 100 * NT.height,
                  yT = -TT.nearness * (qw * dT + wT.width / 2),
                  rT = TT.nearness * (zw * dT + wT.height / 2);
                return {
                  ...TT,
                  text: {
                    x: TT.text.x + yT / NT.width * 100,
                    y: TT.text.y + rT / NT.height * 100
                  }
                }
              }(TT.waypoint, this.waypointMarkerSize, this.viewport) : TT.waypoint,
              hT = (0, Uw.c)(GT, wT, this.viewport),
              mT = oT * oT * (3 - 2 * oT),
              WT = oT < 1 ? VT.x + (hT.x - VT.x) * mT : hT.x,
              BT = oT < 1 ? VT.y + (hT.y - VT.y) * mT : hT.y;
            NT.style.translate = `${WT}vw ${BT}vh`, dT.style.clipPath = `inset(${wT.top}px ${wT.x}px ${wT.bottom}px)`, Pw(yT, oT < 1 || !TT.waypoint.text), yT.style.opacity = String(1 - TT.waypoint.nearness), TT.waypoint.text && (yT.style.translate = `${TT.waypoint.text.x}vw ${TT.waypoint.text.y}vh`), rT.textContent !== TT.waypoint.name && (rT.textContent = TT.waypoint.name), this.markerIcon !== TT.waypoint.markerIcon && (this.markerIcon = TT.waypoint.markerIcon, NT.replaceChildren((0, lw.b)(this.markerIcon))), xT.textContent !== TT.waypoint.distance && (xT.textContent = TT.waypoint.distance), Pw(YT, null === TT.waypoint.hint), null !== TT.waypoint.hint && YT.textContent !== TT.waypoint.hint && (YT.textContent = TT.waypoint.hint)
          }
        }
      }
      dispose() {
        var TT, wT;
        this.mountWaypointOrigin(null), this.render(null), null === (TT = this.stopLayout) || void 0 === TT || TT.call(this), this.stopLayout = null, null === (wT = this.stopWaypoint) || void 0 === wT || wT.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.kW = !0
      }
    }

    function Pw(TT, wT) {
      TT.hidden !== wT && (TT.hidden = wT)
    }
    const qw = .55,
      zw = .6;
    var sw = NT(64739);
    const aw = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class pw {
      constructor(TT, wT, NT, dT) {
        this.map = TT, this.quests = wT, this.compass = NT, this.display = new jw, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.kW = !1, this.snapshot = null, this.texts = new Map, this.translate = dT
      }
      setTranslator(TT, wT) {
        this.translate = TT, this.locale = wT, this.metresFormat = new Intl.NumberFormat(wT), this.texts.clear()
      }
      translateCached(TT, wT) {
        const NT = void 0 === wT ? TT : `${TT} ${wT}`;
        let dT = this.texts.get(NT);
        return void 0 === dT && (this.texts.size >= 500 && this.texts.clear(), dT = this.translate(TT, void 0 === wT ? void 0 : {
          distance: wT
        }), this.texts.set(NT, dT)), dT
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(TT, wT, NT) {
        if (this.kW) return;
        if (!TT) return this.snapshot = null, void this.display.render(null);
        const dT = this.map.getSnapshot().map,
          yT = NT.cameraHeading,
          xT = {
            ...this.display.compassSize,
            tanHalfFovX: NT.tanHalfFovX,
            pitch: NT.cameraPitch
          },
          YT = [];
        if (dT)
          for (const rT of this.compass.frame(TT, yT, wT)) {
            const TT = BT(rT.offset, xT);
            null !== TT && YT.push({
              ...rT,
              left: TT
            })
          }
        const GT = function(TT, wT) {
            const NT = [],
              dT = TT => "quest" === TT.kind ? TT.distance - 1 : TT.distance,
              yT = [...TT].sort(((TT, wT) => dT(TT) - dT(wT) || TT.id.localeCompare(wT.id)));
            for (const rT of yT) {
              let TT = !1;
              if ("quest" !== rT.kind)
                for (const dT of NT)
                  if (Math.abs(dT.left - rT.left) < wT) {
                    TT = !0;
                    break
                  } TT || NT.push(rT)
            }
            return NT
          }(YT, this.display.compassSpacing),
          oT = function(TT) {
            let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              NT = null;
            for (const dT of TT) Math.abs(dT.offset) <= wT && (!NT || dT.distance < NT.distance || dT.distance === NT.distance && Math.abs(dT.offset) < Math.abs(NT.offset)) && (NT = dT);
            return NT
          }(GT),
          VT = TT => {
            var wT;
            return null !== (wT = TT.displayName) && void 0 !== wT ? wT : this.translateCached(TT.nameKey)
          },
          hT = {
            compass: {
              markers: GT.map((TT => ({
                id: TT.id,
                icon: TT.icon,
                colour: TT.colour,
                name: VT(TT),
                left: TT.left
              }))),
              cardinals: sw.b.map((TT => {
                let {
                  name: wT,
                  bearing: NT
                } = TT;
                const dT = BT(mT.d.computeShortestRotation(yT, NT), xT);
                return {
                  name: wT,
                  left: null !== dT && void 0 !== dT ? dT : 0,
                  hidden: null === dT
                }
              })),
              label: oT ? `${VT(oT)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",uT(oT.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== dT && void 0 !== dT && dT.background) {
          const wT = TT[0] - dT.mapOrigin[0],
            NT = TT[2] - dT.mapOrigin[2],
            {
              rotation: xT,
              transform: YT
            } = (0, rT.e)(wT, NT, yT, dT.background.bounds);
          hT.minimap = {
            transform: YT,
            iconRotation: -xT + "rad"
          };
          const [GT, oT] = (0, rT.b)(wT, NT, dT.background.bounds);
          hT.player = {
            left: GT,
            top: oT,
            hidden: GT < 0 || oT < 0 || GT > 100 || oT > 100,
            rotation: -xT + "rad"
          }
        }
        const {
          waypoint: WT
        } = this.quests.getSnapshot();
        if ("search" === (null === WT || void 0 === WT ? void 0 : WT.questMarkerIcon) && null !== dT && void 0 !== dT && dT.background) {
          const {
            bounds: TT
          } = dT.background, [wT, NT] = (0, rT.b)(WT.position[0] - dT.mapOrigin[0], WT.position[2] - dT.mapOrigin[2], TT);
          hT.searchArea = {
            left: wT,
            top: NT,
            width: 6400 / (TT.mapMaxX - TT.mapMinX),
            height: 6400 / (TT.mapMaxZ - TT.mapMinZ),
            shapeSeed: WT.nameKey
          }
        }
        const FT = this.quests.getNotificationSnapshot(),
          RT = "completion" === (null === FT || void 0 === FT ? void 0 : FT.phase) && !Xw(FT.kind);
        if (WT && !RT) {
          const wT = Math.hypot(...WT.position.map(((wT, NT) => wT - TT[NT]))),
            dT = Math.round(wT),
            yT = "talk" === WT.questMarkerIcon ? Math.min(1, Math.max(0, (10 - wT) / 5)) : 0,
            rT = NT.projectWorldPosToViewport(WT.position),
            xT = rT && NT.projectWorldPosToViewport([WT.position[0], WT.position[1] - 1, WT.position[2]]);
          hT.waypoint = {
            ...NT.projectWorldPosToScreenPos(WT.position),
            text: rT,
            nearness: yT * yT * (3 - 2 * yT),
            blockHeight: rT && xT ? xT.y - rT.y : null,
            name: this.translateCached(WT.nameKey),
            nameKey: WT.nameKey,
            markerIcon: WT.questMarkerIcon ? aw[WT.questMarkerIcon] : "quest",
            popupToken: (null === FT || void 0 === FT ? void 0 : FT.waypointNameKey) === WT.nameKey ? FT.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(dT)),
            hint: "search" === WT.questMarkerIcon && Math.hypot(WT.position[0] - TT[0], WT.position[2] - TT[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = hT, this.display.render(hT)
      }
      dispose() {
        this.kW = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const nw = "skyblockSkillsView";
    class vw extends oT {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          NT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : TT => TT,
          dT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          yT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : TT => TT;
        super(TT, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = wT, this.translate = NT, this.locale = dT, this.itemName = yT, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = TT => {
          this.selected = TT, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(TT, wT, NT) {
        this.translate = TT, wT !== this.locale && (this.numberFormat = new Intl.NumberFormat(wT)), this.locale = wT, this.itemName = NT, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(TT) {
        let wT = this.skillText.get(TT);
        return wT || (wT = {
          label: this.translate(`skyblockGame:${TT}`),
          description: this.translate(`skyblockGame:${TT}Description`)
        }, this.skillText.set(TT, wT)), wT
      }
      sources(TT) {
        if ("mining" === TT || "fishing" === TT) return this.buildSources(TT);
        let wT = this.sourceText.get(TT);
        return wT || (wT = this.buildSources(TT), this.sourceText.set(TT, wT)), wT
      }
      buildSources(TT) {
        const wT = this.translate;
        return "exploration" === TT ? [wT("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), wT("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === TT ? [wT("skyblockGame:logSource", {
          xp: this.number(Ww["Maple Log"])
        })] : "combat" === TT ? [wT("skyblockGame:creatureKillSource"), wT("skyblockGame:noEnvironmentalXp")] : "farming" === TT ? [wT("skyblockGame:cropSource", {
          xp: this.number(Rw["Wheat|FreshlyGrown"])
        }), wT("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), wT("skyblockGame:noYoungCropXp")] : Object.entries("mining" === TT ? Fw : Sw).map((TT => {
          let [NT, dT] = TT;
          return wT("skyblockGame:itemXpSource", {
            item: this.itemName(NT),
            xp: this.number(dT)
          })
        }))
      }
      number(TT) {
        return this.numberFormat.format(TT)
      }
      benefit(TT, wT) {
        const NT = xw(TT, wT);
        return this.translate(NT.translationKey, {
          bonus: this.number(NT.percent)
        })
      }
      Qh(TT) {
        if (!this.kW) {
          if ("snapshot" === TT.kind) this.progress = TT.progress, this.pending.clear(), this.recent = null;
          else if ("award" === TT.kind && this.progress) {
            const {
              award: wT
            } = TT;
            this.progress = {
              ...this.progress,
              [wT.skill]: wT.after
            };
            for (const [TT, dT] of this.pending) dT.skill === wT.skill && this.pending.delete(TT);
            const NT = wT.after.level > wT.before.level;
            this.recordGain(wT.skill, wT.amount, NT ? ++this.nextLevelUpToken : null), NT && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: wT.skill,
              beforeLevel: wT.before.level,
              level: wT.after.level
            })
          } else {
            if ("rejectBlock" === TT.kind) return void this.rejectBlock(TT.position);
            if ("open" === TT.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(TT, wT, NT) {
        if (!this.progress || this.kW || NT) return;
        const dT = function(TT, wT) {
          const NT = TT.split("|")[0];
          return "Air" === wT || wT === `Barkless ${TT}` ? Object.hasOwn(Ww, NT) ? {
            skill: "foraging",
            amount: Ww[NT]
          } : "Air" !== wT ? null : Object.hasOwn(Fw, TT) ? {
            skill: "mining",
            amount: Fw[TT]
          } : Vw(TT) ? {
            skill: "farming",
            amount: 10
          } : mw(TT) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(Rw, TT) ? {
            skill: "farming",
            amount: Rw[TT]
          } : Object.hasOwn(PT, TT) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(wT, "Air");
        if (!dT) return;
        const yT = TT.join(",");
        if (this.pending.has(yT)) return;
        const rT = this.predictedProgress(dT.skill).totalXp + dT.amount;
        Number.isSafeInteger(rT) && (this.pending.set(yT, {
          ...dT,
          expires: this.now() + 2e3
        }), this.recordGain(dT.skill, 0), this.emit())
      }
      rejectBlock(TT) {
        this.pending.delete(TT.join(",")) && this.emit()
      }
      wm() {
        if (this.kW) return;
        let TT = !1;
        for (const [wT, NT] of this.pending) NT.expires <= this.now() && (this.pending.delete(wT), TT = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, TT = !0), TT && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(TT, wT) {
        var NT, dT;
        let yT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const rT = (null === (NT = this.recent) || void 0 === NT ? void 0 : NT.skill) === TT && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          xT = (null === (dT = this.recent) || void 0 === dT ? void 0 : dT.skill) === TT && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: TT,
          confirmed: rT + wT,
          expires: this.now() + 3e3,
          levelUpToken: null !== yT && void 0 !== yT ? yT : xT
        }
      }
      pendingXp(TT) {
        let wT = 0;
        for (const NT of this.pending.values()) NT.skill === TT && (wT += NT.amount);
        return wT
      }
      predictedProgress(TT) {
        const wT = this.progress[TT],
          NT = this.pendingXp(TT);
        return NT ? Gw(wT.totalXp + NT, TT) : wT
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var TT, wT, NT;
        const dT = this.progress ? IT.map((TT => {
            const wT = this.predictedProgress(TT);
            return {
              ...this.text(TT),
              icon: Aw[TT],
              benefit: this.benefit(TT, wT.level),
              sources: this.sources(TT),
              id: TT,
              selected: TT === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(wT.level)
              }),
              xp: null === wT.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(wT.xpIntoLevel),
                target: this.number(wT.xpForNextLevel)
              }),
              percent: null === wT.xpForNextLevel ? 100 : Math.min(100, wT.xpIntoLevel / wT.xpForNextLevel * 100)
            }
          })) : [],
          yT = dT.find((TT => {
            var wT;
            return TT.id === (null === (wT = this.recent) || void 0 === wT ? void 0 : wT.skill)
          })),
          rT = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: dT,
          detail: null !== (TT = dT.find((TT => TT.selected))) && void 0 !== TT ? TT : null,
          overallLevel: this.progress ? IT.reduce(((TT, wT) => TT + this.predictedProgress(wT).level), 0) : null,
          hud: yT && rT > 0 ? {
            skill: yT,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(rT)
            }),
            levelUpToken: null !== (wT = null === (NT = this.recent) || void 0 === NT ? void 0 : NT.levelUpToken) && void 0 !== wT ? wT : null,
            colour: Mw(yT.id)
          } : null
        }
      }
    }
    const Jw = Math.max(1600, 600, 950) + 400,
      Ow = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      Cw = "skyblockQuestsView",
      Zw = "skyblockQuestNotificationView";
    class Iw extends oT {
      constructor(TT, wT, NT) {
        let yT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          rT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          xT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          YT = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(TT, yT, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = wT, this.translate = NT, this.now = rT, this.locale = xT, this.publishNotification = YT, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var TT, wT;
          this.selected = null !== (TT = null === (wT = this.authoritative) || void 0 === wT ? void 0 : wT.trackedQuestId) && void 0 !== TT ? TT : null, this.show()
        }, this.select = TT => {
          this.selected = TT, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const TT = this.snapshot.detail;
          !this.kW && null !== TT && void 0 !== TT && TT.canTrack && (this.trackReplyDeadline = this.now() + dT.e, this.requestTracking(TT.id), this.emit())
        }, this.viewDialogue = () => {
          const TT = this.snapshot.detail;
          var wT;
          TT && (null === (wT = this.onViewDialogue) || void 0 === wT || wT.call(this, TT.id))
        }, this.notifications = new fw(rT, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var TT, wT;
        return null !== (TT = null === (wT = this.authoritative) || void 0 === wT ? void 0 : wT.trackedQuestId) && void 0 !== TT ? TT : null
      }
      notify(TT) {
        !this.kW && this.notifications.enqueue(TT) && this.emitNotification()
      }
      setNotificationsHeld(TT) {
        (this.notifications.setHeld(TT) || TT) && this.emitNotification()
      }
      wm() {
        var TT, wT;
        if (this.kW) return;
        this.notifications.wm() && this.emitNotification();
        let NT = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, NT = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, NT = !0);
        const dT = tw(this.authoritative);
        null !== dT && void 0 !== dT && null !== (TT = dT.questClock) && void 0 !== TT && TT.running && this.clockText(dT) !== (null === (wT = this.snapshot.tracked) || void 0 === wT ? void 0 : wT.clock) && (NT = !0), NT && this.emit()
      }
      setTranslator(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = TT, this.locale = wT, this.emitNotification(), this.emit()
      }
      Qh(TT) {
        if (!this.kW)
          if ("completion" === TT.kind) this.notify(TT.questCompletion);
          else if ("landmark" === TT.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: TT.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === TT.kind) {
          var wT, NT, dT;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: TT.npcNoteTitleKey,
            textKey: TT.npcNoteTextKey,
            params: null !== (wT = TT.npcNoteParams) && void 0 !== wT ? wT : {},
            nameKeys: null !== (NT = TT.npcNoteNameKeys) && void 0 !== NT ? NT : {},
            iconItem: null !== (dT = TT.npcNoteIconItem) && void 0 !== dT ? dT : null
          })
        } else if ("open" === TT.kind) this.show();
        else if ("guidance" === TT.kind) this.waypoint = TT.waypoint, this.compassTarget = TT.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === TT.kind) {
          this.authoritative = TT.snapshot, this.notifications.wm() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const wT = this.trackedStepPulse;
          this.updateTrackedStepPulse(TT.snapshot), this.emit(), this.trackedStepPulse > wT && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.kW || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var TT;
        return null !== (TT = this.translateWithIcons) && void 0 !== TT ? TT : this.translate
      }
      clockText(TT) {
        const wT = TT.questClock;
        if (!wT) return null;
        const NT = wT.elapsedMs + (wT.running ? this.now() - this.receivedAt : 0);
        return void 0 === wT.countdownFromMs ? ET(NT, !1) : ET(1e3 * Math.ceil(Math.max(0, wT.countdownFromMs - NT) / 1e3), !1)
      }
      updateTrackedStepPulse(TT) {
        var wT, NT, dT;
        const yT = tw(TT);
        if (!yT) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const rT = TT => yT.subquests.filter((wT => TT(wT.status))).map((TT => TT.id)),
          xT = rT((TT => "completed" === TT || "skipped" === TT)),
          YT = rT((TT => "locked" !== TT)),
          GT = (null === (wT = this.trackedSteps) || void 0 === wT ? void 0 : wT.questId) === yT.id && yT.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (GT) {
          const TT = xT.filter((TT => !GT.finished.has(TT))),
            wT = rT((TT => "active" === TT || "ready" === TT)).filter((TT => !GT.unlocked.has(TT)));
          TT.length > 0 && this.trackedStepPulse++, (TT.length > 0 || wT.length > 0) && (this.trackedChange = {
            finished: new Set(TT),
            unlocked: new Set(wT),
            expiresAt: this.now() + Jw
          })
        } else {
          var oT;
          this.trackedStepPulse = (null === (oT = this.trackedSteps) || void 0 === oT ? void 0 : oT.questId) === yT.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: yT.id,
          progress: yT.progress,
          finished: new Set([...null !== (NT = null === GT || void 0 === GT ? void 0 : GT.finished) && void 0 !== NT ? NT : [], ...xT]),
          unlocked: new Set([...null !== (dT = null === GT || void 0 === GT ? void 0 : GT.unlocked) && void 0 !== dT ? dT : [], ...YT])
        }
      }
      entry(TT, wT) {
        var NT, dT;
        const yT = TT.id === (null === (NT = this.authoritative) || void 0 === NT ? void 0 : NT.trackedQuestId),
          rT = null !== this.trackReplyDeadline,
          xT = this.questTextTranslator(),
          YT = TT.subquests.map((wT => {
            var NT, dT, rT, YT, GT, oT;
            const VT = null !== (NT = wT.handInNpcName) && void 0 !== NT ? NT : TT.giverName,
              hT = this.translate("skyblockGame:progress", {
                current: wT.progress.toLocaleString(this.locale),
                target: wT.target.toLocaleString(this.locale)
              }),
              mT = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: VT ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [wT.status],
              WT = "active" === wT.status || "ready" === wT.status;
            return {
              id: wT.id,
              name: uw(xT, wT.nameKey, wT.nameParams),
              description: uw(xT, wT.descriptionKey, wT.descriptionParams),
              progress: hT,
              status: wT.status,
              statusLabel: mT ? this.translate(mT, {
                npc: VT
              }) : hT,
              iconItem: WT && null !== (dT = wT.questIconItem) && void 0 !== dT ? dT : null,
              barPercent: "active" === wT.status && wT.showsProgressBar ? Math.min(100, 100 * wT.progress / wT.target) : null,
              justFinished: yT && null !== (rT = null === (YT = this.trackedChange) || void 0 === YT ? void 0 : YT.finished.has(wT.id)) && void 0 !== rT && rT,
              justUnlocked: yT && null !== (GT = null === (oT = this.trackedChange) || void 0 === oT ? void 0 : oT.unlocked.has(wT.id)) && void 0 !== GT && GT
            }
          }));
        return {
          id: TT.id,
          name: uw(xT, TT.nameKey, TT.nameParams),
          description: uw(xT, TT.descriptionKey, TT.descriptionParams),
          progress: wT ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: TT.progress.toLocaleString(this.locale),
            target: TT.target.toLocaleString(this.locale)
          }),
          completed: wT,
          tracked: yT,
          selected: TT.id === this.selected,
          canTrack: !wT && !yT && !rT,
          trackLabel: this.translate(yT ? "skyblockGame:trackingQuest" : rT ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== TT.id,
          subquests: YT,
          focusStep: null !== (dT = YT.find((TT => null !== TT.barPercent))) && void 0 !== dT ? dT : null,
          clock: this.clockText(TT)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var TT, wT, NT, dT, yT, rT, xT, YT, GT, oT;
        const VT = [...null !== (TT = null === (wT = this.authoritative) || void 0 === wT ? void 0 : wT.active) && void 0 !== TT ? TT : [], ...null !== (NT = null === (dT = this.authoritative) || void 0 === dT ? void 0 : dT.completed) && void 0 !== NT ? NT : []];
        var hT, mT, WT, BT;
        VT.some((TT => TT.id === this.selected)) || (this.selected = null !== (hT = null !== (mT = null === (WT = this.authoritative) || void 0 === WT ? void 0 : WT.trackedQuestId) && void 0 !== mT ? mT : null === (BT = VT[0]) || void 0 === BT ? void 0 : BT.id) && void 0 !== hT ? hT : null);
        const FT = null !== (yT = null === (rT = this.authoritative) || void 0 === rT ? void 0 : rT.active.map((TT => this.entry(TT, !1)))) && void 0 !== yT ? yT : [];
        FT.sort(((TT, wT) => Number(wT.tracked) - Number(TT.tracked)));
        const RT = null !== (xT = null === (YT = this.authoritative) || void 0 === YT ? void 0 : YT.completed.map((TT => this.entry(TT, !0)))) && void 0 !== xT ? xT : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: FT,
          completed: RT,
          completedExpanded: this.completedExpanded,
          detail: null !== (GT = [...FT, ...RT].find((TT => TT.selected))) && void 0 !== GT ? GT : null,
          tracked: null !== (oT = FT.find((TT => TT.tracked))) && void 0 !== oT ? oT : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function tw(TT) {
      var wT;
      return null !== (wT = null === TT || void 0 === TT ? void 0 : TT.active.find((wT => wT.id === TT.trackedQuestId))) && void 0 !== wT ? wT : null
    }
    const Qw = "skyblockDungeonsView";
    class Hw extends oT {
      constructor(TT, wT) {
        let NT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          dT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(TT, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = wT, this.locale = NT, this.requestEnter = dT, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = TT => {
          this.selected = TT, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const TT = this.pickerEntry(),
            wT = null === TT || void 0 === TT ? void 0 : TT.difficulties[this.pageIndex];
          void 0 !== wT && null !== wT.unlockedBoss && (this.close(), this.requestEnter(TT.id, wT.difficulty))
        }
      }
      setTranslator(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = TT, this.locale = wT, this.emit()
      }
      Qh(TT) {
        var wT, NT;
        if (!this.kW) return "open" === TT.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== TT.kind ? "snapshot" === TT.kind && (this.authoritative = TT.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (wT = null === (NT = this.pickerEntry()) || void 0 === NT ? void 0 : NT.difficulties.length) && void 0 !== wT ? wT : 1) - 1)), null === TT.snapshot && this.open ? this.close() : this.emit()) : this.choose(TT.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(TT) {
        var wT;
        const NT = null === (wT = this.authoritative) || void 0 === wT ? void 0 : wT.dungeons.find((wT => wT.id === TT));
        void 0 !== NT ? this.open && this.pickerDungeonId === TT || (this.pickerDungeonId = TT, this.pageIndex = Math.max(0, NT.difficulties.findLastIndex((TT => null !== TT.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${TT}`)
      }
      turnTo(TT) {
        var wT, NT;
        const dT = null !== (wT = null === (NT = this.pickerEntry()) || void 0 === NT ? void 0 : NT.difficulties.length) && void 0 !== wT ? wT : 0;
        TT < 0 || TT >= dT || TT === this.pageIndex || (this.pageIndex = TT, this.emit())
      }
      pickerEntry() {
        var TT, wT;
        return null !== (TT = null === (wT = this.authoritative) || void 0 === wT ? void 0 : wT.dungeons.find((TT => TT.id === this.pickerDungeonId))) && void 0 !== TT ? TT : null
      }
      difficulty(TT) {
        const wT = TT.completions > 0,
          NT = null === TT.bestMs ? null : ET(TT.bestMs);
        return {
          difficulty: TT.difficulty,
          label: this.translate(eT[TT.difficulty]),
          colour: LT[TT.difficulty],
          beaten: wT,
          bestTime: NT,
          completions: TT.completions,
          summary: wT ? [null === NT ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: NT
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: TT.completions.toLocaleString(this.locale)
          })].filter((TT => null !== TT)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(TT) {
        const wT = TT.difficulties.map((TT => this.difficulty(TT))),
          NT = wT.filter((TT => TT.beaten)).length;
        return {
          id: TT.id,
          name: this.translate(TT.nameKey),
          selected: TT.id === this.selected,
          beatenSummary: `${NT} / ${wT.length}`,
          difficulties: wT
        }
      }
      picker() {
        const TT = this.pickerEntry();
        if (null === TT || 0 === TT.difficulties.length) return null;
        const wT = TT.difficulties.map(((wT, NT) => {
          var dT, yT, rT, xT;
          const YT = wT.unlockedBoss,
            GT = null === YT ? this.lockedHint(TT, NT) : null;
          return {
            ...this.difficulty(wT),
            unlocked: null !== YT,
            bossName: null === YT ? null : this.translate(YT.bossNameKey),
            bossMobType: null !== (dT = null === YT || void 0 === YT ? void 0 : YT.bossMobType) && void 0 !== dT ? dT : null,
            bossMobVariation: null !== (yT = null === YT || void 0 === YT ? void 0 : YT.bossMobVariation) && void 0 !== yT ? yT : null,
            lockedHint: null !== (rT = null === GT || void 0 === GT ? void 0 : GT.text) && void 0 !== rT ? rT : null,
            lockedHintHighlight: null !== (xT = null === GT || void 0 === GT ? void 0 : GT.highlight) && void 0 !== xT ? xT : null,
            current: NT === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(TT.nameKey),
          pages: wT,
          page: wT[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < wT.length - 1
        }
      }
      lockedHint(TT, wT) {
        var NT, dT, yT;
        if (0 === wT && "number" === typeof TT.combatLevelLock) {
          const wT = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: TT.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: wT,
            colour: Mw("combat"),
            icon: Aw.combat
          })
        }
        const rT = null !== (NT = null === (dT = this.authoritative) || void 0 === dT ? void 0 : dT.dungeons) && void 0 !== NT ? NT : [],
          xT = wT > 0 ? TT : null !== (yT = rT[rT.indexOf(TT) - 1]) && void 0 !== yT ? yT : null,
          YT = wT > 0 ? TT.difficulties[wT - 1] : null === xT || void 0 === xT ? void 0 : xT.difficulties[0];
        if (null === xT || void 0 === YT) return null;
        const GT = this.translate(xT.nameKey);
        if (null === YT.unlockedBoss) return xT === TT ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, YT.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: GT
        }, YT.difficulty);
        const oT = this.translate(YT.unlockedBoss.bossNameKey);
        return xT === TT ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: oT
        }, YT.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: oT,
            dungeon: GT
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(TT, wT, NT) {
        return this.hintHighlighting(TT, wT, "difficulty", {
          name: this.translate(eT[NT]),
          colour: LT[NT],
          icon: null
        })
      }
      hintHighlighting(TT, wT, NT, dT) {
        let {
          name: yT,
          colour: rT,
          icon: xT
        } = dT;
        const YT = this.translate(TT, {
          ...wT,
          [NT]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(TT, {
            ...wT,
            [NT]: yT
          }),
          highlight: 2 === YT.length ? {
            before: YT[0],
            name: yT,
            after: YT[1],
            colour: rT,
            icon: xT
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var TT, wT, NT;
        const dT = null !== (TT = null === (wT = this.authoritative) || void 0 === wT ? void 0 : wT.dungeons) && void 0 !== TT ? TT : [];
        var yT, rT;
        dT.some((TT => TT.id === this.selected)) || (this.selected = null !== (yT = null === (rT = dT[0]) || void 0 === rT ? void 0 : rT.id) && void 0 !== yT ? yT : null);
        const xT = dT.map((TT => this.entry(TT)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: xT,
          detail: null !== (NT = xT.find((TT => TT.selected))) && void 0 !== NT ? NT : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const TN = ["mining", "farming", "foraging", "fishing", "combat"],
      wN = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      NN = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function dN() {
      for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
      return wT.map(((TT, wT) => ({
        amount: TT,
        coins: wN[wT],
        xp: NN[wT]
      })))
    }
    const yN = dN(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      rN = dN(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      xN = dN(50, 100, 250, 500, 1e3, 2500, 5e3),
      YN = dN(25, 50, 100, 250, 500, 1e3),
      GN = dN(10, 25, 50, 100, 250, 500, 1e3),
      oN = dN(1, 5, 10, 25, 50);

    function VN(TT, wT) {
      return {
        id: TT,
        category: "fishing",
        item: wT,
        drops: [wT],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : GN
      }
    }
    const hN = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: rN
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: xN
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: xN
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: YN
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: YN
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: rN
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: yN
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: yN
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: yN
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: xN
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: rN
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: rN
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: rN
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: xN
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: xN
      }, VN("wheatfish", "Wheatfish"), VN("darter", "Darter"), VN("sunset_minnow", "Sunset Minnow"), VN("root_flounder", "Root Flounder"), VN("greenfin_loach", "Greenfin Loach"), VN("red_strongfish", "Red Strongfish"), VN("green_strongfish", "Green Strongfish"), VN("boomerang_fish", "Boomerang Fish"), VN("seahorse", "Seahorse"), VN("spined_stickleback", "Spined Stickleback"), VN("moon_strongfish", "Moon Strongfish"), VN("boulder_bass", "Boulder Bass"), VN("grass_snapper", "Grass Snapper"), VN("crystal_wheatfish", "Crystalized Wheatfish", oN), VN("moonstone_pupfish", "Moonstone Pupfish", oN), VN("reedglass_minnow", "Reedglass Minnow"), VN("mangrove_herring", "Mangrove Herring"), VN("mudline_perch", "Mudline Perch"), VN("coastal_mullet", "Coastal Mullet"), VN("reef_sardine", "Reef Sardine"), VN("root_perch", "Root Perch"), VN("driftwood_catfish", "Driftwood Catfish"), VN("aether_minnow", "Aether Minnow"), VN("needlefish", "Tri-Pointed Needlefish"), VN("threadfin_bream", "Threadfin Bream"), VN("mudbelly_tilapia", "Mudbelly Tilapia"), VN("rotslab_eel", "Rotslab Eel"), VN("polarflash_electron", "Polarflash Electron"), VN("mireback_carp", "Mireback Carp"), VN("blackwater_bream", "Blackwater Bream"), VN("stone_grouper", "Stone Grouper"), VN("shadeback_ray", "Shadeback Ray"), VN("glacial_silverfish", "Glacial Silverfish"), VN("hatchetfish", "Hatchetfish"), VN("moonlit_boomerang", "Moonlit Boomerang Fish"), VN("murkborne_ray", "Murkborne Ray"), VN("bamboo_catfish", "Bamboo Catfish"), VN("mossback_arapaima", "Mossback Arapaima"), VN("murk_stingray", "Murk Stingray"), VN("channel_sawfish", "Channel Sawfish"), VN("boned_sturgeon", "Boned Sturgeon"), VN("oarfish", "Oarfish"), VN("snakehead", "Snakehead", oN), VN("eldertide_leviathan", "Eldertide Leviathan", oN), VN("pithead", "Pithead"), VN("electric_eel", "Electric Eel"), VN("shadow_darter", "Shadow Darter"), VN("abyss_carp", "Abyss Carp"), VN("nomai_moray", "Nomai Moray"), VN("silver_dragonfish", "Silver Dragonfish"), VN("giant_moray", "Giant Moray"), VN("coelacanth", "Coelacanth", oN), VN("frost_herring", "Frost Herring"), VN("permafrost_halibut", "Permafrost Halibut"), VN("glacial_lanternfish", "Glacial Lanternfish"), VN("frozen_grenadier", "Frozen Grenadier"), VN("blackfin_icefish", "Blackfin Icefish"), VN("moonfish", "Moonfish"), VN("alpha_strongfish", "Alpha Moon Strongfish"), VN("deep_lanternfish", "Deepwater Lanternfish", oN), VN("pearlescent_moonfish", "Pearlescent Moonfish", oN), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: rN
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: YN
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: YN
      }],
      mN = (new Map(hN.map((TT => [TT.id, TT]))), new Map),
      WN = new Map;
    for (const jY of hN) {
      for (const [TT, wT] of Object.entries(null !== (BN = jY.blocks) && void 0 !== BN ? BN : {})) {
        var BN;
        mN.set(TT, {
          collection: jY,
          amount: wT
        })
      }
      for (const TT of null !== (FN = jY.drops) && void 0 !== FN ? FN : []) {
        var FN;
        WN.set(TT, jY)
      }
    }

    function RN(TT, wT) {
      let NT = 0;
      for (; NT < TT.tiers.length && wT >= TT.tiers[NT].amount;) NT++;
      return NT
    }
    const SN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function AN(TT) {
      return SN[TT - 1]
    }
    const DN = "skyblockCollectionsView";
    class MN extends oT {
      constructor(TT, wT) {
        let NT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          dT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : TT => TT;
        super(TT, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = wT, this.locale = NT, this.itemName = dT, this.counts = null, this.category = "mining", this.selected = hN[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = TT => {
          this.category = TT, this.selected = this.inCategory(TT)[0].id, this.emit()
        }, this.select = TT => {
          this.selected = TT, this.emit()
        }
      }
      setTranslator(TT, wT, NT) {
        this.translate = TT, this.locale = wT, this.itemName = NT, this.emit()
      }
      Qh(TT) {
        if (!this.kW)
          if ("collOpen" !== TT.kind) {
            (TT.collFull || null === this.counts) && (this.counts = new Map);
            for (const [wT, NT] of TT.collCounts) this.counts.set(wT, NT);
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
        var TT;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const wT = this.inCategory(this.category).map((TT => this.collectionView(TT))),
          NT = hN.reduce(((TT, wT) => TT + this.tierOf(wT)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: TN.map((TT => this.categoryView(TT))),
          collections: wT,
          detail: null !== (TT = wT.find((TT => TT.selected))) && void 0 !== TT ? TT : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(NT)
          })
        }
      }
      categoryView(TT) {
        const wT = this.inCategory(TT),
          NT = wT.reduce(((TT, wT) => TT + this.tierOf(wT)), 0),
          dT = wT.reduce(((TT, wT) => TT + wT.tiers.length), 0);
        return {
          id: TT,
          label: this.translate(`skyblockGame:${TT}`),
          icon: Aw[TT],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(NT),
            target: this.number(dT)
          }),
          selected: TT === this.category
        }
      }
      collectionView(TT) {
        var wT, NT;
        const dT = null !== (wT = this.counts.get(TT.id)) && void 0 !== wT ? wT : 0,
          yT = RN(TT, dT),
          rT = null !== (NT = TT.tiers[yT]) && void 0 !== NT ? NT : null,
          xT = 0 === yT ? 0 : TT.tiers[yT - 1].amount;
        return {
          id: TT.id,
          name: this.itemName(TT.item),
          icon: TT.item,
          selected: TT.id === this.selected,
          locked: 0 === dT,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(dT)
          }),
          tier: 0 === yT ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(yT),
          percent: null === rT ? 100 : Math.min(100, (dT - xT) / (rT.amount - xT) * 100),
          progress: null === rT ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(dT),
            target: this.number(rT.amount)
          }),
          nextReward: null === rT ? null : this.reward(TT, rT.coins, rT.xp)
        }
      }
      reward(TT, wT, NT) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(wT),
          xp: this.number(NT),
          skill: this.translate(`skyblockGame:${TT.category}`)
        })
      }
      tierLabel(TT) {
        return this.translate("skyblockGame:collectionTier", {
          tier: AN(TT)
        })
      }
      tierOf(TT) {
        var wT;
        return RN(TT, null !== (wT = this.counts.get(TT.id)) && void 0 !== wT ? wT : 0)
      }
      inCategory(TT) {
        return hN.filter((wT => wT.category === TT))
      }
      number(TT) {
        return TT.toLocaleString(this.locale)
      }
    }
    const uN = "skyblockPortalTransitView",
      fN = "skyblockPortalArrival";
    class kN {
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.Xh = TT, this.storage = wT, this.now = NT, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      Qh(TT) {
        const wT = {
          zoneNameKey: TT.transitZoneNameKey,
          variation: TT.transitZoneVariation,
          colour: TT.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(fN, wT), this.show("departure", wT.zoneNameKey, wT.colour, TT.transitDurationMs, TT.transitDurationMs + 1500, (() => {
          this.storage.removeItem(fN)
        }))
      }
      resumeArrival(TT) {
        const wT = this.storage.getItem(fN);
        this.storage.removeItem(fN), null === wT || wT.variation !== TT || this.now() - wT.departedAt > 3e4 || this.show("arrival", wT.zoneNameKey, wT.colour, 3200, 2e4)
      }
      finishArrival(TT) {
        var wT;
        "arrival" === (null === (wT = this.view) || void 0 === wT ? void 0 : wT.phase) && this.view.token === TT && (this.clearTimer(), this.view = null, this.Xh(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(TT, wT, NT, dT, yT, rT) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: TT,
          zoneNameKey: wT,
          colour: NT,
          durationMs: dT
        }, this.Xh(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.Xh(null), null === rT || void 0 === rT || rT()
        }), yT)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const XN = "skyblockDailyRewardView",
      UN = "skyblockDailyRewardCoin";
    class lN {
      constructor(TT, wT, NT, dT) {
        let yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          rT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          xT = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          YT = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          GT = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.Xh = TT, this.isBusy = wT, this.holdQuestPopups = NT, this.onHeldCoinsChanged = dT, this.onCoinLanded = yT, this.onStarted = rT, this.onFinished = xT, this.onItemLanded = YT, this.now = GT, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var TT, wT;
        return null !== (TT = null === (wT = this.playing) || void 0 === wT ? void 0 : wT.view) && void 0 !== TT ? TT : null
      }
      getHeldCoins() {
        var TT, wT;
        let NT = 0;
        for (const dT of this.held) NT += dT.coins;
        return NT - (null !== (TT = null === (wT = this.playing) || void 0 === wT ? void 0 : wT.released) && void 0 !== TT ? TT : 0)
      }
      Qh(TT) {
        "dailyRewardClaimed" !== TT.kind ? (this.queue.push(TT), this.wm()) : this.held.push({
          coins: TT.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      wm() {
        const TT = this.now();
        if (null === this.playing) return this.releaseUnshown(TT), void this.startNext(TT);
        const wT = this.playing,
          NT = TT - wT.startedAt,
          dT = wT.view.flyingCoins,
          yT = function(TT, wT) {
            let NT = 0;
            for (; NT < wT && gN(NT, wT) <= TT;) NT++;
            return NT
          }(NT, dT);
        if (yT !== wT.landed) {
          for (let TT = yT - wT.landed > 2 ? yT - 1 : wT.landed; TT < yT; TT++) this.onCoinLanded(TT, dT);
          wT.landed = yT, wT.released = Math.round(wT.view.coins * yT / dT), this.onHeldCoinsChanged()
        }
        for (; wT.itemsLanded < wT.view.items.length && 2e3 + 160 * wT.itemsLanded + 630 <= NT;) this.onItemLanded(wT.itemsLanded), wT.itemsLanded++;
        NT >= wT.view.durationMs && (this.finish(), this.startNext(TT))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.Xh(null)
      }
      startNext(TT) {
        if (0 === this.queue.length || this.isBusy()) return;
        const wT = this.queue.shift();
        this.token++;
        const NT = {
          token: this.token,
          day: wT.dailyRewardDay,
          coins: wT.dailyRewardCoins,
          items: wT.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: wT.dailyRewardDay === lT ? 24 : 14
        };
        this.playing = {
          view: NT,
          startedAt: TT,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.Xh(NT), this.onStarted(NT)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.Xh(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(TT) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const wT = this.held.length;
        this.held = this.held.filter((wT => TT - wT.receivedAt < 6e4)), this.held.length !== wT && this.onHeldCoinsChanged()
      }
    }

    function bN(TT, wT) {
      return 450 + 715 * TT / (wT - 1)
    }

    function gN(TT, wT) {
      return bN(TT, wT) + 650
    }
    const eN = "skyblockMailboxView";
    class LN {
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.Xh = TT, this.isBusy = wT, this.onStarted = NT, this.now = dT, this.waiting = [], this.playing = null, this.token = 0, this.itemName = TT => TT
      }
      getSnapshot() {
        var TT, wT;
        return null !== (TT = null === (wT = this.playing) || void 0 === wT ? void 0 : wT.view) && void 0 !== TT ? TT : null
      }
      setItemName(TT) {
        this.itemName = TT
      }
      Qh(TT) {
        this.waiting.push(...TT.mailLetters), this.wm()
      }
      wm() {
        const TT = this.now();
        null !== this.playing && TT - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.Xh(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(TT)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.Xh(null)
      }
      start(TT) {
        const wT = this.waiting.slice(0, 3);
        this.token++;
        const NT = {
          token: this.token,
          letters: wT.map((TT => this.toView(TT))),
          more: this.waiting.length - wT.length,
          durationMs: 4500 + 700 * wT.length
        };
        this.waiting = [], this.playing = {
          view: NT,
          startedAt: TT
        }, this.Xh(NT), this.onStarted(NT)
      }
      toView(TT) {
        return {
          coins: TT.mailCoins,
          items: TT.mailItems.map((TT => {
            var wT;
            return {
              itemName: TT.mailItemName,
              amount: TT.mailItemAmount,
              label: null !== (wT = TT.mailItemLabel) && void 0 !== wT ? wT : this.itemName(TT.mailItemName)
            }
          })),
          reasonKey: TT.mailReasonKey,
          reasonParams: TT.mailReasonParams
        }
      }
    }
    const EN = "skyblockQuestGraphView",
      iN = "skyblockDevQuestJump";

    function cN(TT) {
      if (0 === TT.length) return "";
      const wT = [`M ${TT[0].x} ${TT[0].y}`];
      for (let dT = 1; dT < TT.length - 1; dT++) {
        const NT = TT[dT + 1];
        wT.push(`Q ${TT[dT].x} ${TT[dT].y} ${(TT[dT].x+NT.x)/2} ${(TT[dT].y+NT.y)/2}`)
      }
      const NT = TT[TT.length - 1];
      return wT.push(`L ${NT.x} ${NT.y}`), wT.join(" ")
    }

    function KN(TT, wT) {
      return TT < wT ? `${TT}|${wT}` : `${wT}|${TT}`
    }
    class jN extends oT {
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          rT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          xT = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          YT = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(TT, NT, dT), this.translate = wT, this.requestJump = yT, this.requestArrive = rT, this.storage = xT, this.now = YT, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = TT => {
          TT !== this.hoveredId && (this.hoveredId = TT, this.emit())
        }, this.jump = TT => {
          this.close(), this.requestJump(TT)
        }
      }
      Qh(TT) {
        if (!this.kW)
          if ("graph" !== TT.kind) {
            if ("jumping" === TT.kind) {
              const wT = {
                questId: TT.graphQuestId,
                variation: TT.graphVariation,
                completes: TT.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(iN, wT)
            }
          } else {
            const wT = ++this.graphCount;
            NT.e(152).then((() => NT(8784))).then((NT => {
              let {
                default: dT
              } = NT;
              this.kW || wT !== this.graphCount || (this.layout = function(TT, wT, NT) {
                var dT, yT;
                const rT = new TT.graphlib.Graph;
                rT.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), rT.setDefaultEdgeLabel((() => ({})));
                const xT = new Set;
                for (const VT of wT) xT.add(VT.graphQuestId), rT.setNode(VT.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const YT = NT.filter((TT => xT.has(TT.graphFromId) && xT.has(TT.graphToId) && TT.graphFromId !== TT.graphToId)),
                  GT = new Map;
                for (const VT of [...YT].sort(((TT, wT) => Number("awaits" === TT.graphEdgeKind) - Number("awaits" === wT.graphEdgeKind)))) {
                  const TT = KN(VT.graphFromId, VT.graphToId);
                  GT.has(TT) || (GT.set(TT, VT), rT.setEdge(VT.graphFromId, VT.graphToId))
                }
                TT.layout(rT);
                const oT = rT.graph();
                return {
                  width: Math.ceil(null !== (dT = oT.width) && void 0 !== dT ? dT : 0),
                  height: Math.ceil(null !== (yT = oT.height) && void 0 !== yT ? yT : 0),
                  nodes: wT.map((TT => {
                    var wT, NT;
                    const dT = rT.node(TT.graphQuestId);
                    return {
                      node: TT,
                      left: (null !== (wT = dT.x) && void 0 !== wT ? wT : 0) - 95,
                      top: (null !== (NT = dT.y) && void 0 !== NT ? NT : 0) - 26
                    }
                  })),
                  edges: YT.map((TT => {
                    var wT;
                    const NT = GT.get(KN(TT.graphFromId, TT.graphToId)),
                      dT = null !== (wT = rT.edge(NT.graphFromId, NT.graphToId).points) && void 0 !== wT ? wT : [];
                    return {
                      edge: TT,
                      key: `${TT.graphFromId}|${TT.graphToId}|${TT.graphEdgeKind}`,
                      path: cN(NT.graphFromId === TT.graphFromId ? dT : [...dT].reverse())
                    }
                  })),
                  plans: new Map(wT.map((TT => [TT.graphQuestId, new Set([TT.graphQuestId, ...TT.graphPlanIds])])))
                }
              }(dT, TT.graphNodes, TT.graphEdges), this.show())
            })).catch((TT => {
              console.error("The quest graph could not be laid out", TT)
            }))
          }
      }
      resumeJump(TT) {
        const wT = this.storage.getItem(iN);
        this.storage.removeItem(iN), null === wT || wT.variation !== TT || this.now() - wT.departedAt > 6e4 || this.requestArrive(wT.questId, wT.completes)
      }
      setTranslator(TT) {
        this.translate = TT, this.emit()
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
        var TT, wT;
        return null !== (TT = null === this.hoveredId || null === (wT = this.layout) || void 0 === wT ? void 0 : wT.plans.get(this.hoveredId)) && void 0 !== TT ? TT : new Set
      }
      buildSnapshot() {
        const TT = this.layout;
        if (null === TT) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const wT = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: TT.width,
          height: TT.height,
          nodes: TT.nodes.map((TT => {
            let {
              node: NT,
              left: dT,
              top: yT
            } = TT;
            return {
              id: NT.graphQuestId,
              name: this.translate(NT.graphNameKey),
              detail: null === NT.graphGiverName ? NT.graphZoneId : `${NT.graphGiverName} \xb7 ${NT.graphZoneId}`,
              state: NT.graphState,
              left: dT,
              top: yT,
              inPlan: wT.has(NT.graphQuestId),
              hovered: NT.graphQuestId === this.hoveredId
            }
          })),
          edges: TT.edges.map((TT => {
            let {
              edge: NT,
              key: dT,
              path: yT
            } = TT;
            return {
              key: dT,
              kind: NT.graphEdgeKind,
              path: yT,
              inPlan: wT.has(NT.graphFromId) && wT.has(NT.graphToId)
            }
          })),
          planning: wT.size > 0
        }
      }
    }
    var PN = NT(41074);
    const qN = 250,
      zN = 2150,
      sN = -2.8,
      aN = 2.2,
      pN = -27,
      nN = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      vN = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      JN = Math.round(50 + 1e3 * (vN.delay + vN.period / 2)),
      ON = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      CN = Array.from({
        length: 26
      }, ((TT, wT) => {
        const NT = 2.39996 * wT,
          dT = .5 + .618034 * wT % 1 * .23,
          yT = wT % 3 !== 2;
        return {
          rune: yT ? ON[7 * wT % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(NT)*dT).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(NT)*dT).toFixed(3)})`,
            "--spin": 40 * (wT % 5 - 2) + "deg",
            "--size": (yT ? 1 + wT % 4 * .2 : .3 + wT % 2 * .15) + "rem",
            "--duration": `${(1.8+7*wT%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*wT%3).toFixed(2)}s`
          }
        }
      }));

    function ZN(TT, wT) {
      return Array.from({
        length: 30 + 3 * TT + (wT ? 10 : 0)
      }, ((TT, wT) => {
        const NT = wT < 4,
          dT = NT ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          yT = NT ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          rT = NT ? 2.2 : .6 + Math.random(),
          xT = NT ? .3 : Math.random() < .5 ? .16 : .24,
          YT = NT ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": dT,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${yT.toFixed(2)}rem`,
          "--length": `${rT.toFixed(2)}rem`,
          "--width": `${xT}rem`,
          "--duration": `${Math.round(YT)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function IN(TT) {
      let {
        zeta: wT,
        period: NT
      } = TT;
      const dT = 2 * Math.PI / NT;
      return {
        w: dT,
        decay: wT * dT / Math.sqrt(1 - wT * wT)
      }
    }
    let tN = !1;

    function QN() {
      if (tN) return;
      tN = !0;
      const TT = document.createElement("style");
      TT.textContent = function() {
        const TT = IN(nN),
          wT = IN(vN),
          NT = wT => Math.exp(-TT.decay * wT) * Math.sin(TT.w * wT),
          dT = NT(Math.atan(TT.w / TT.decay) / TT.w),
          yT = .25,
          rT = 2.15,
          xT = Math.round(215),
          YT = [];
        for (let GT = 0; GT <= xT; GT++) {
          const TT = GT / xT * rT;
          let oT = Math.sin(Math.min(TT, yT) / yT * Math.PI / 2) ** 2,
            VT = 0,
            hT = 1,
            mT = 1 - .2 * oT,
            WT = 1;
          if (TT >= yT) {
            const xT = TT - yT,
              YT = Math.max(0, xT - .05);
            oT = Math.exp(-YT / .05), VT = NT(YT + nN.lead * (1 - Math.exp(-YT / nN.rush))) / dT;
            const GT = YT - vN.delay,
              BT = GT <= 0 ? 0 : 1 - Math.exp(-wT.decay * GT) * (Math.cos(wT.w * GT) + wT.decay / wT.w * Math.sin(wT.w * GT)),
              FT = Math.max(0, (TT - 1.77) / (rT - 1.77));
            hT = (1 + (vN.to - 1) * BT) * (1 + .08 * FT), mT = 1.1 + 1.5 * Math.exp(-xT / .07) + .3 * Math.exp(-(((1e3 * xT - JN) / 100) ** 2)) + .8 * FT, WT = 1 - FT ** 1.5
          }
          const BT = .15 * oT + sN * VT,
            FT = -.1 * oT + aN * VT,
            RT = 3 * oT + pN * VT;
          YT.push(`${(GT/xT*100).toFixed(3)}% { opacity: ${WT.toFixed(3)}; transform: translate(${BT.toFixed(3)}rem, ${FT.toFixed(3)}rem) rotate(${RT.toFixed(2)}deg) scale(${hT.toFixed(3)}); filter: brightness(${mT.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${YT.join(" ")} }`
      }(), document.head.append(TT)
    }
    const HN = "skyblockForgeView",
      Td = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class wd extends oT {
      constructor(TT, wT, NT, yT, rT) {
        super(TT, NT, yT), this.translate = wT, this.requestForge = rT, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (TT, wT) => {
          var NT, dT;
          null !== this.forging || (null !== (NT = this.owned[(0, PN.p)(wT, TT)]) && void 0 !== NT ? NT : 0) <= 0 || (this.selected[TT] = this.selected[TT] === wT ? null : wT, this.status = null, null === (dT = this.onPartSelected) || void 0 === dT || dT.call(this), this.emit())
        }, this.forge = TT => {
          var wT, NT;
          const yT = this.selectedParts();
          if (null === yT || this.awaitingReply || null !== this.forging || !this.open) return;
          const rT = (0, PN.n)(yT);
          if (null === rT || rT.coalCost > this.coal) return;
          const xT = this.preview(rT),
            YT = null !== (wT = null === (NT = this.onForgeStarted) || void 0 === NT ? void 0 : NT.call(this, xT.tier, xT.named, TT)) && void 0 !== wT ? wT : () => {};
          if (this.dropArrival(), TT) {
            const TT = {
              id: ++this.forgeId,
              preview: xT,
              timers: [],
              stopSounds: YT,
              landed: !1,
              reply: null
            };
            TT.timers.push(setTimeout((() => {
              TT.landed = !0, null !== TT.reply && (this.apply(TT.reply), TT.reply = null, this.emit())
            }), qN), setTimeout((() => {
              this.finishForge(TT)
            }), zN)), this.forging = TT
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), dT.e), this.emit(), this.requestForge(yT)
        }, this.snapshot = this.buildSnapshot()
      }
      Qh(TT) {
        var wT;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === TT.forgeMessageKind) return this.dropForge(), this.apply(TT), this.status = null, this.show(), void(null === (wT = this.onOpened) || void 0 === wT || wT.call(this));
        const NT = this.forging;
        if (null !== NT && null !== TT.forgeRefusalKey) this.dropForge();
        else if (null !== NT && !NT.landed) return void(NT.reply = TT);
        this.apply(TT), this.emit()
      }
      apply(TT) {
        if (this.owned = TT.forgeOwnedParts, this.coal = TT.forgeCoalOwned, this.keepSelectionOwned("open" === TT.forgeMessageKind), null !== TT.forgeForgedSwordId) {
          var wT;
          const NT = (0, PN.n)(TT.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (wT = null === NT || void 0 === NT ? void 0 : NT.displayName) && void 0 !== wT ? wT : ""
            }
          }
        } else null !== TT.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: TT.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(TT) {
        this.translate = TT, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(TT) {
        var wT;
        this.forging = null;
        const NT = this.selectedParts(),
          dT = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: TT.id,
          sameSword: null !== NT && (null === (wT = (0, PN.n)(NT)) || void 0 === wT ? void 0 : wT.displayName) === TT.preview.name,
          timer: dT
        }, this.emit()
      }
      dropForge() {
        const TT = this.forging;
        if (null !== TT) {
          this.forging = null;
          for (const wT of TT.timers) clearTimeout(wT);
          TT.stopSounds(), null !== TT.reply && this.apply(TT.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var TT, wT, NT;
        const dT = this.selectedParts(),
          yT = null === dT ? null : (0, PN.n)(dT),
          rT = null !== (TT = null === (wT = this.forging) || void 0 === wT ? void 0 : wT.preview) && void 0 !== TT ? TT : null === yT ? null : this.preview(yT);
        return {
          enabled: this.received,
          open: this.open,
          slots: PN.k.map((TT => ({
            kind: TT,
            label: this.translate(Td[TT]),
            parts: this.partsFor(TT)
          }))),
          coalOwned: this.coal,
          preview: rT,
          unformedSword: PN.i[null !== (NT = this.selected.Blade) && void 0 !== NT ? NT : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((TT => TT > 0)),
          canForge: null !== rT && !rT.coalShort && !this.awaitingReply && null === this.forging,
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
      preview(TT) {
        return {
          name: TT.displayName,
          lore: TT.lore,
          baseSword: TT.baseSword,
          enchantmentTier: TT.enchantmentTier,
          tier: Number(TT.enchantmentTier.slice(-1)),
          named: TT.named,
          stats: this.stats(TT),
          effects: TT.effects,
          coalCost: TT.coalCost,
          coalShort: null === this.forging && TT.coalCost > this.coal
        }
      }
      partsFor(TT) {
        const wT = [];
        for (const dT of PN.e) {
          var NT;
          const yT = (0, PN.p)(dT, TT),
            rT = null !== (NT = this.owned[yT]) && void 0 !== NT ? NT : 0;
          rT > 0 && wT.push({
            material: dT,
            itemName: yT,
            owned: rT,
            selected: this.selected[TT] === dT,
            placeholder: !1
          })
        }
        if (0 === wT.length) {
          const NT = PN.e[0];
          wT.push({
            material: NT,
            itemName: (0, PN.p)(NT, TT),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return wT
      }
      stats(TT) {
        const wT = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${TT.powerMultiplier.toFixed(2)}`,
          better: TT.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${TT.damageMultiplier.toFixed(2)}`,
          better: TT.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/TT.cooldownMultiplier).toFixed(2)}`,
          better: TT.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${TT.knockbackMultiplier.toFixed(2)}`,
          better: TT.knockbackMultiplier > 1
        }];
        return TT.reachBonus > 0 && wT.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${TT.reachBonus.toFixed(1)}`,
          better: !0
        }), TT.damageReduction > 0 && wT.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*TT.damageReduction)}%`,
          better: !0
        }), wT
      }
      selectedParts() {
        const {
          Blade: TT,
          Guard: wT,
          Handle: NT
        } = this.selected;
        return null === TT || null === wT || null === NT ? null : {
          blade: TT,
          guard: wT,
          handle: NT
        }
      }
      keepSelectionOwned(TT) {
        for (const NT of PN.k) {
          var wT;
          const dT = this.selected[NT];
          if (null !== dT && (null !== (wT = this.owned[(0, PN.p)(dT, NT)]) && void 0 !== wT ? wT : 0) > 0) continue;
          if (!TT) {
            this.selected[NT] = null;
            continue
          }
          const yT = [...PN.e].reverse().find((TT => {
            var wT;
            return (null !== (wT = this.owned[(0, PN.p)(TT, NT)]) && void 0 !== wT ? wT : 0) > 0
          }));
          this.selected[NT] = null !== yT && void 0 !== yT ? yT : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const Nd = "skyblockSmugglerView",
      dd = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class yd extends oT {
      constructor(TT, wT, NT, yT, rT) {
        super(TT, NT, yT), this.translate = wT, this.requestBuy = rT, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = TT => TT, this.onBought = null, this.buy = TT => {
          const wT = this.deals[TT];
          void 0 !== wT && !this.awaitingReply && this.open && !this.soldOut.has(TT) && this.canAfford(wT) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), dT.e), this.emit(), this.requestBuy(this.day, TT))
        }, this.snapshot = this.buildSnapshot()
      }
      Qh(TT) {
        if (this.received = !0, this.day = TT.smugglerDay, this.deals = TT.smugglerDeals, this.rivets = TT.smugglerRivetsOwned, this.crests = TT.smugglerCrestsOwned, this.soldOut = new Set(TT.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + TT.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === TT.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = TT.smugglerBoughtSlot, null !== TT.smugglerBoughtSlot) {
          var wT, NT;
          const dT = this.deals[TT.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === dT ? "" : this.dealName(dT),
              amount: String(null !== (wT = null === dT || void 0 === dT ? void 0 : dT.smugglerDealAmount) && void 0 !== wT ? wT : 0)
            }
          }, this.boughtCount++, null === (NT = this.onBought) || void 0 === NT || NT.call(this)
        } else null !== TT.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: TT.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(TT, wT, NT) {
        this.translate = TT, void 0 !== NT && (this.itemName = NT), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(TT) {
        if (null !== TT.smugglerDealUniqueName) return TT.smugglerDealUniqueName;
        const wT = dd[TT.smugglerDealItem];
        return void 0 === wT ? this.itemName(TT.smugglerDealItem) : this.translate(wT)
      }
      canAfford(TT) {
        return TT.smugglerDealRivets <= this.rivets && TT.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((TT, wT) => ({
            slot: wT,
            itemName: TT.smugglerDealItem,
            displayName: this.dealName(TT),
            enchantmentTier: TT.smugglerDealEnchantmentTier,
            amount: TT.smugglerDealAmount,
            rivets: TT.smugglerDealRivets,
            crests: TT.smugglerDealCrests,
            soldOut: this.soldOut.has(wT),
            justBought: this.boughtSlot === wT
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
    const rd = "skyblockPassageView",
      xd = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function Yd(TT, wT) {
      return TT(xd[wT])
    }

    function Gd(TT, wT, NT, dT) {
      const yT = Math.ceil((NT - dT) / 864e5),
        rT = Yd(TT, wT);
      return yT > 1 ? TT("skyblockGame:passageNextDays", {
        phase: rT,
        days: String(yT)
      }) : TT("skyblockGame:passageNextSoon", {
        phase: rT
      })
    }
    class od extends oT {
      constructor(TT, wT, NT, dT) {
        let yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(TT, NT, dT), this.translate = wT, this.now = yT, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = TT => TT, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      Qh(TT) {
        this.message = TT, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(TT, wT, NT) {
        this.translate = TT, void 0 !== NT && (this.itemName = NT), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(TT) {
        return {
          itemName: TT.passageFish,
          displayName: this.itemName(TT.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(TT.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const TT = this.message;
        return null === TT ? {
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
          phase: TT.passagePhase,
          phaseName: Yd(this.translate, TT.passagePhase),
          visitors: TT.passageVisitors.map((TT => this.describe(TT))),
          resting: this.describe(TT.passageResting),
          nextPhase: TT.passageNextPhase,
          next: Gd(this.translate, TT.passageNextPhase, TT.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const Vd = "skyblockKeepersChairView";
    class hd extends oT {
      constructor(TT, wT, NT, yT, rT) {
        let xT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(TT, NT, yT), this.translate = wT, this.requestAim = rT, this.now = xT, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = TT => TT, this.aim = TT => {
          !this.awaitingReply && this.open && this.atChair && TT !== this.favoured && (null === TT || this.islands.some((wT => wT.keepersChairIslandId === TT && wT.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), dT.e), this.emit(), this.requestAim(TT))
        }, this.snapshot = this.buildSnapshot()
      }
      Qh(TT) {
        var wT, NT;
        this.received = !0;
        const dT = this.favoured,
          yT = this.atChair;
        var rT;
        return this.islands = TT.keepersChairIslands, this.favoured = TT.keepersChairFavoured, this.passage = null !== (wT = TT.keepersChairPassage) && void 0 !== wT ? wT : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (NT = TT.keepersChairAtChair) || void 0 === NT || NT, "place" === TT.keepersChairMessageKind ? (!yT && this.atChair && "refused" === (null === (rT = this.status) || void 0 === rT ? void 0 : rT.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === TT.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== TT.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: TT.keepersChairRefusalKey,
          island: null
        } : this.favoured !== dT && (this.status = null === this.favoured ? {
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
      receivePassage(TT) {
        this.received && (this.passage = TT, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(TT, wT, NT) {
        this.translate = TT, void 0 !== NT && (this.itemName = NT), this.emit()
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
      islandName(TT) {
        const wT = this.islands.find((wT => wT.keepersChairIslandId === TT));
        return void 0 === wT ? TT : this.translate(wT.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const TT = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          wT = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((TT => {
            const wT = TT.keepersChairFeaturedFish;
            return {
              id: TT.keepersChairIslandId,
              name: this.translate(TT.keepersChairIslandNameKey),
              relit: TT.keepersChairIslandRelit,
              featuredFish: null === wT ? null : {
                itemName: wT,
                displayName: this.itemName(wT)
              },
              favoured: TT.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === TT ? null : {
            tone: TT.tone,
            text: this.translate(TT.key, null === TT.island ? void 0 : {
              island: this.islandName(TT.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === wT ? null : {
            phase: wT.keepersChairPassagePhase,
            phaseName: Yd(this.translate, wT.keepersChairPassagePhase),
            nextPhase: wT.keepersChairPassageNextPhase,
            next: Gd(this.translate, wT.keepersChairPassageNextPhase, wT.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const md = "skyblockReachLogView",
      Wd = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      Bd = "Caught Fish",
      Fd = [1, 2, 4];

    function Rd(TT, wT) {
      return TT.map((TT => ({
        ...TT,
        reachLogPageFish: TT.reachLogPageFish.map((TT => ({
          ...TT,
          reachLogFishFresh: wT(TT)
        })))
      })))
    }
    class Sd extends oT {
      constructor(TT, wT, NT, yT, rT) {
        super(TT, NT, yT), this.translate = wT, this.requestOpen = rT, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = TT => TT, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), dT.e), this.emit(), this.requestOpen()))
        }, this.selectPage = TT => {
          this.pages.some((wT => wT.reachLogIslandId === TT)) && (this.selected = TT, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      Qh(TT) {
        if (this.received = !0, "status" === TT.reachLogMessageKind) return !0 === TT.reachLogNews && this.markNews(), this.serverFresh = TT.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const wT = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== TT.reachLogMessageKind)
          if (this.pageViews = null, this.pages = Rd(TT.reachLogPages, (TT => TT.reachLogFishFresh || this.heldFresh.has(TT.reachLogFishItem))), this.letGoShown = TT.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, wT) this.showPages();
          else {
            for (const TT of this.pages)
              for (const wT of TT.reachLogPageFish) wT.reachLogFishFresh && this.heldFresh.add(wT.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(TT, wT, NT) {
        this.translate = TT, this.pageViews = null, void 0 !== NT && (this.itemName = NT), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = Rd(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var TT, wT, NT, dT;
        const yT = this.pages.find((TT => TT.reachLogPageFish.some((TT => TT.reachLogFishFresh))));
        if (void 0 !== yT) return yT.reachLogIslandId;
        if (null !== this.selected && this.pages.some((TT => TT.reachLogIslandId === this.selected))) return this.selected;
        return null !== (TT = null !== (wT = null === (NT = this.pages.filter((TT => TT.reachLogIslandAwake)).at(-1)) || void 0 === NT ? void 0 : NT.reachLogIslandId) && void 0 !== wT ? wT : null === (dT = this.pages[0]) || void 0 === dT ? void 0 : dT.reachLogIslandId) && void 0 !== TT ? TT : null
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
        return this.pages.map((TT => {
          var wT;
          return {
            id: TT.reachLogIslandId,
            name: this.translate(TT.reachLogIslandNameKey),
            awake: TT.reachLogIslandAwake,
            gold: TT.reachLogPageGold,
            caught: TT.reachLogPageFish.filter((TT => TT.reachLogFishCaught && !TT.reachLogFishVisitor)).length,
            total: TT.reachLogPageFish.filter((TT => !TT.reachLogFishVisitor)).length,
            fish: TT.reachLogPageFish.map((TT => {
              const wT = TT.reachLogFishBestKg;
              return {
                itemName: TT.reachLogFishItem,
                name: TT.reachLogFishCaught ? this.itemName(TT.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: TT.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / TT.reachLogFishChance))
                }),
                best: TT.reachLogFishCaught ? null === wT ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: wT.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: TT.reachLogFishMarks,
                ribbons: Fd.map((wT => 0 !== (TT.reachLogFishRibbons & wT))),
                glimmer: 0 !== (8 & TT.reachLogFishRibbons),
                halo: 0 !== (32 & TT.reachLogFishRibbons),
                fresh: TT.reachLogFishFresh,
                visitor: TT.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (wT = TT.reachLogPageReturner) && void 0 !== wT ? wT : null)
          }
        }))
      }
      buildReturner(TT) {
        return null === TT ? null : {
          itemName: TT.reachLogReturnerFishItem,
          line: this.translate(TT.reachLogReturnerLineKey, {
            name: this.translate(TT.reachLogReturnerNameKey),
            trinket: this.translate(TT.reachLogReturnerTrinketKey)
          }),
          back: TT.reachLogReturnerBack
        }
      }
      receivePassagePhase(TT) {
        null !== this.passagePhase && this.passagePhase !== TT && (this.pagesCurrent = !1), this.passagePhase = TT
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const Ad = "skyblockLampLightView";
    class Dd {
      constructor(TT, wT, NT) {
        this.Xh = TT, this.translate = wT, this.requestCommand = NT, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.kW = !1, this.getSnapshot = () => this.snapshot, this.setRelease = TT => {
          TT ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = TT => {
          this.send("buy", TT)
        }, this.socket = TT => {
          this.send("socket", null !== TT && void 0 !== TT ? TT : cT)
        }, this.wearTint = TT => {
          this.send("tint", null !== TT && void 0 !== TT ? TT : cT)
        }, this.setSituation = TT => {
          this.situation = TT, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Qh(TT) {
        if (this.message = TT, null !== TT.lampLightShop && (this.shop = TT.lampLightShop), "open" === TT.lampLightKind && (this.refusalKey = null), "reply" === TT.lampLightKind) {
          var wT, NT;
          const rT = TT.lampLightReplyTag,
            xT = null !== rT && rT === (null === (wT = this.pendingOff) || void 0 === wT ? void 0 : wT.tag);
          var dT, yT;
          if (xT ? this.settleOff() : null !== rT && rT === (null === (NT = this.pending) || void 0 === NT ? void 0 : NT.tag) && this.settleReply(), this.refusalKey = TT.lampLightRefusalKey, null !== TT.lampLightBought && !xT) this.sparkle = {
            id: TT.lampLightBought,
            count: (null !== (dT = null === (yT = this.sparkle) || void 0 === yT ? void 0 : yT.count) && void 0 !== dT ? dT : 0) + 1
          }
        }
        TT.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === TT.lampLightKind && (this.lastGained = TT.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(TT) {
        TT !== this.atChair && (this.atChair = TT, TT && (this.refusalKey = null), this.emit())
      }
      setTranslator(TT, wT) {
        this.translate = TT, this.locale = null !== wT && void 0 !== wT ? wT : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.kW = !0
      }
      send(TT, wT) {
        var NT;
        null === this.pending && "ready" === (null === (NT = this.message) || void 0 === NT ? void 0 : NT.lampLightStatus) && this.atChair && (this.pending = this.request(TT, wT, (() => {
          this.pending = null
        })), this.emit())
      }
      request(TT, wT, NT) {
        const yT = ++this.lastTag,
          rT = setTimeout((() => {
            NT(), this.emit()
          }), dT.e);
        return this.requestCommand({
          lampLightVerb: TT,
          lampLightChoice: wT,
          lampLightCommandTag: yT
        }), {
          tag: yT,
          timeout: rT
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.kW || (this.snapshot = this.buildSnapshot(), this.Xh(this.snapshot))
      }
      formatLight(TT) {
        return Math.floor(TT).toLocaleString(this.locale)
      }
      formatPercent(TT) {
        const wT = 100 * TT;
        return wT >= 10 ? Math.round(wT).toLocaleString(this.locale) : wT.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(TT, wT) {
        if ("bite" === TT) return this.translate("skyblockGame:lampLightBite", {
          seconds: (wT.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === TT) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(wT.lampLightRareChance)
        });
        if ("notice" === TT) return null === wT.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(wT.lampLightNoticeChance)
        });
        const NT = "meter" === TT ? wT.lampLightMeterCatches : wT.lampLightBloomCatches;
        return null === NT ? null : this.translate("meter" === TT ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(NT))
        })
      }
      oddsLines(TT, wT) {
        const NT = (TT, wT) => {
            var NT;
            return null !== (NT = {
              bite: wT.lampLightBiteMs,
              rare: wT.lampLightRareChance,
              meter: wT.lampLightMeterCatches,
              bloom: wT.lampLightBloomCatches,
              notice: wT.lampLightNoticeChance
            } [TT]) && void 0 !== NT ? NT : 0
          },
          dT = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          yT = [];
        for (const rT of ["bite", "rare", "meter", "bloom", "notice"]) {
          const xT = this.formatOdds(rT, TT),
            YT = this.formatOdds(rT, wT);
          if (null === xT || null === YT || "bite" !== rT && "rare" !== rT && xT === YT) continue;
          const GT = NT(rT, wT) - NT(rT, TT),
            oT = dT[rT] ? GT < 0 : GT > 0;
          yT.push({
            label: rT,
            before: xT,
            after: YT,
            tone: xT === YT ? "same" : oT ? "better" : "worse"
          })
        }
        return yT
      }
      charmView(TT, wT, NT) {
        const dT = TT.lampLightCharmId.charAt(0).toUpperCase() + TT.lampLightCharmId.slice(1),
          yT = "bloom" === this.situation;
        return {
          id: TT.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${dT}`),
          effect: this.translate(`skyblockGame:lampLightCharm${dT}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(TT.lampLightCharmCost)
          }),
          owned: TT.lampLightCharmOwned,
          affordable: NT >= TT.lampLightCharmCost,
          socketed: wT.lampLightSocketed === TT.lampLightCharmId,
          lines: this.oddsLines(yT ? wT.lampLightBareBloom : wT.lampLightBareOpen, yT ? TT.lampLightCharmBloom : TT.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var TT, wT, NT, dT;
        const yT = this.message,
          rT = "ready" === (null === yT || void 0 === yT ? void 0 : yT.lampLightStatus) ? this.shop : null,
          xT = null !== (TT = null === yT || void 0 === yT ? void 0 : yT.lampLightBalance) && void 0 !== TT ? TT : 0,
          YT = this.atChair,
          GT = "loading" === (null === yT || void 0 === yT ? void 0 : yT.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === yT || void 0 === yT ? void 0 : yT.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          oT = "ready" !== (null === yT || void 0 === yT ? void 0 : yT.lampLightStatus) || YT ? null !== (wT = this.refusalKey) && void 0 !== wT ? wT : GT : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== yT && "locked" !== yT.lampLightStatus,
          status: null !== (NT = null === yT || void 0 === yT ? void 0 : yT.lampLightStatus) && void 0 !== NT ? NT : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(xT)
          }),
          releasing: null !== (dT = null === yT || void 0 === yT ? void 0 : yT.lampLightReleasing) && void 0 !== dT && dT,
          gained: null === yT || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === yT || void 0 === yT ? void 0 : yT.lampLightStatus) && YT && null === this.pending,
          situation: this.situation,
          shop: null === rT ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: rT.lampLightOddsRod,
              island: this.translate(rT.lampLightIslandNameKey)
            }),
            heldRod: null !== rT.lampLightHeldRod,
            charms: rT.lampLightCharms.map((TT => this.charmView(TT, rT, xT))),
            tints: rT.lampLightTints.map((TT => {
              const wT = TT.lampLightTintId,
                [NT, dT, yT] = TT.lampLightTintColour;
              return {
                id: wT,
                name: this.translate(`skyblockGame:lampLightTint${wT.charAt(0).toUpperCase()}${wT.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(TT.lampLightTintCost)
                }),
                owned: TT.lampLightTintOwned,
                affordable: xT >= TT.lampLightTintCost,
                wearing: rT.lampLightTint === wT,
                colour: `rgb(${NT}, ${dT}, ${yT})`
              }
            })),
            wearingIslandColours: null === rT.lampLightTint
          },
          notice: null === oT ? null : this.translate(oT),
          sparkle: this.sparkle
        }
      }
    }
    const Md = "skyblockMagmawardView";
    class ud {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Xh = TT, this.now = wT, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = aT.map((() => 0)), this.wornAt = aT.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      Qh(TT) {
        var wT, NT;
        const dT = aT.map(((wT, NT) => !0 === TT.magmawardPiecesWorn[NT]));
        if (!dT.includes(!0)) return this.snapshot = null, void this.Xh(null);
        const yT = this.now(),
          rT = this.snapshot;
        null === rT && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const xT = TT.magmawardFuelCarried,
          YT = !dT.includes(!1);
        let GT = null !== (wT = null === rT || void 0 === rT ? void 0 : rT.pulse) && void 0 !== wT ? wT : null,
          oT = null !== (NT = null === rT || void 0 === rT ? void 0 : rT.flare) && void 0 !== NT ? NT : null;
        TT.magmawardFuelBurned ? (GT = "burn", oT = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = yT, this.flareAt = yT) : null !== rT && xT > rT.fuel && (GT = "gain", this.pulseToken++, this.pulseAt = yT), YT && null !== rT && !rT.fullSet && (oT = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = yT, this.setLitAt = yT);
        const VT = aT.map(((TT, wT) => (dT[wT] && null !== rT && !rT.pieces[wT].worn && (this.wornTokens[wT]++, this.wornAt[wT] = yT), {
          itemName: TT,
          worn: dT[wT],
          wornToken: this.wornTokens[wT],
          justWorn: dT[wT] && this.isPlaying(this.wornAt[wT], yT)
        })));
        this.snapshot = {
          pieces: VT,
          wornCount: dT.filter(Boolean).length,
          fullSet: YT,
          fuel: xT,
          fuelState: xT <= 0 ? "empty" : xT <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, yT) ? GT : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, yT) ? oT : null,
          flareToken: this.flareToken,
          setLit: YT && this.isPlaying(this.setLitAt, yT),
          setLitToken: this.setLitToken
        }, this.Xh(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Xh(null)
      }
      isPlaying(TT, wT) {
        return wT - TT < 1200
      }
    }
    const fd = "skyblockGlowtideView";
    class kd {
      constructor(TT) {
        this.Xh = TT, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = TT => {
          this.arrow = TT, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      Qh(TT) {
        this.bloom = TT.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.Xh(null))
      }
      afterRender(TT, wT) {
        const NT = this.bloom;
        if (null === NT || null === TT) return;
        const dT = NT.glowtideBloomX - TT[0],
          yT = NT.glowtideBloomZ - TT[2],
          rT = Math.hypot(dT, yT),
          xT = this.snapshot,
          YT = null !== xT && void 0 !== xT && xT.inRange ? 1 : 0,
          GT = rT <= 12.5 + YT && TT[1] - NT.glowtideBloomY <= 10 + YT;
        !GT || null !== xT && void 0 !== xT && xT.inRange || this.inRangeToken++;
        const oT = {
          colour: NT.glowtideBloomColour,
          inRange: GT,
          distance: Math.round(rT),
          inRangeToken: this.inRangeToken
        };
        (null === xT || oT.colour !== xT.colour || oT.inRange !== xT.inRange || !GT && oT.distance !== xT.distance) && (this.snapshot = oT, this.Xh(oT));
        const VT = mT.d.computeShortestRotation(wT, (0, mT.Ib)([dT, 0, yT]));
        null === this.arrow || Math.abs(VT - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${VT}rad)`, this.arrowTurn = VT)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.Xh(null)
      }
    }
    const Xd = "skyblockGlowMeterView";
    class Ud {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Xh = TT, this.now = wT, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      Qh(TT) {
        const wT = this.now(),
          {
            glowMeterFill: NT,
            glowMeterCapacity: dT
          } = TT,
          yT = NT >= dT,
          rT = this.snapshot;
        null !== rT && (yT && !rT.full && (this.fullToken++, this.fullAt = wT), rT.full && !yT ? (this.burstToken++, this.burstAt = wT) : NT > rT.fill && (this.gainToken++, this.gainAt = wT)), this.snapshot = {
          fill: NT,
          capacity: dT,
          ratio: Math.min(1, Math.max(0, NT / dT)),
          full: yT,
          rares: TT.glowMeterRares,
          ready: yT && this.isPlaying(this.fullAt, wT),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, wT),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, wT),
          gainToken: this.gainToken
        }, this.Xh(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Xh(null)
      }
      isPlaying(TT, wT) {
        return wT - TT < 2e3
      }
    }
    const ld = "skyblockHushWaitView";
    class bd {
      constructor(TT) {
        this.Xh = TT, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      Qh(TT) {
        let {
          hushWaitMs: wT,
          hushWaitTotalMs: NT,
          hushWaitLines: dT
        } = TT;
        if (this.clearTimers(), this.token++, 0 === dT.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (wT <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: dT[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const yT = Math.max(null !== NT && void 0 !== NT ? NT : wT, wT),
          rT = yT - wT,
          xT = TT => yT * TT / dT.length,
          YT = TT => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: yT,
              elapsedMs: rT,
              line: dT[TT],
              lineIndex: TT
            })
          };
        let GT = 0;
        for (; GT + 1 < dT.length && xT(GT + 1) <= rT;) GT++;
        YT(GT);
        for (let oT = GT + 1; oT < dT.length; oT++) this.later(xT(oT) - rT, (() => {
          YT(oT)
        }));
        this.later(wT, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(TT) {
        this.snapshot = TT, this.Xh(TT)
      }
      later(TT, wT) {
        this.timers.push(setTimeout(wT, TT))
      }
      clearTimers() {
        for (const TT of this.timers) clearTimeout(TT);
        this.timers = []
      }
    }
    const gd = "skyblockTideChartsView",
      ed = 36e5,
      Ld = 864e5;

    function Ed(TT, wT, NT) {
      const [dT, yT, rT, xT] = TT.tideChartArea, YT = Math.floor(wT), GT = Math.floor(NT);
      return YT >= dT && YT <= rT && GT >= yT && GT <= xT
    }

    function cd(TT, wT, NT) {
      const [dT, yT, rT, xT] = TT.tideChartWater;
      return function(TT, wT, NT, dT, yT, rT) {
        const xT = 4 - pT(Math.floor(yT) - (TT - NT), NT);
        return 5 * pT(Math.floor(rT) - (wT - dT), dT) + xT
      }(dT, yT, rT, xT, wT, NT)
    }

    function Kd(TT, wT, NT) {
      const dT = TT.tideCharts;
      for (let yT = 0; yT < dT.length; yT++)
        if (Ed(dT[yT], wT, NT)) return dT[yT];
      return null
    }

    function jd(TT, wT, NT) {
      const dT = Math.max(0, wT - NT);
      return dT > Ld ? TT("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(dT / Ld))
      }) : dT > ed ? TT("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(dT / ed))
      }) : TT("skyblockGame:tideChartsTurnSoon")
    }
    class Pd extends oT {
      constructor(TT, wT, NT, dT) {
        let yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(TT, NT, dT), this.translate = wT, this.now = yT, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.XW = TT => {
          this.picked = TT, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Qh(TT) {
        const wT = this.message;
        if (null !== wT)
          for (const dT of TT.tideCharts) {
            var NT;
            const TT = wT.tideCharts.find((TT => TT.tideChartIsland === dT.tideChartIsland)),
              yT = dT.tideChartLit & ~(null !== (NT = null === TT || void 0 === TT ? void 0 : TT.tideChartLit) && void 0 !== NT ? NT : 0);
            void 0 !== TT && 0 !== yT && (this.pulse = {
              island: dT.tideChartIsland,
              cells: yT,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = TT, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(TT, wT) {
        var NT;
        const dT = null === this.message || Number.isNaN(TT) ? null : Kd(this.message, TT, wT),
          yT = null !== (NT = null === dT || void 0 === dT ? void 0 : dT.tideChartIsland) && void 0 !== NT ? NT : null,
          rT = null === dT ? -1 : function(TT, wT, NT) {
            const [dT, yT, rT, xT] = TT.tideChartWater;
            return function(TT, wT, NT, dT, yT, rT, xT) {
              return ((yT - TT) / (NT + xT)) ** 2 + ((rT - wT) / (dT + xT)) ** 2 <= 1
            }(dT, yT, rT, xT, wT, NT, 2) ? cd(TT, wT, NT) : -1
          }(dT, TT, wT);
        return (yT !== this.hereIsland || rT !== this.hereCell) && (this.hereIsland = yT, this.hereCell = rT, null !== yT && (this.lastIsland = yT), !0)
      }
      afterRender(TT) {
        if (null === this.message) return;
        this.lastX = null === TT ? Number.NaN : TT[0], this.lastZ = null === TT ? Number.NaN : TT[2];
        const wT = this.locate(this.lastX, this.lastZ),
          NT = this.expirePulses();
        (wT || NT || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const TT = this.now();
        return !(!this.open || TT - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = TT, jd(this.translate, this.message.tideChartTurnsInMs, TT - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(TT, wT) {
        const NT = null === this.message ? null : Kd(this.message, TT, wT);
        if (null === NT) return;
        const dT = cd(NT, TT, wT);
        0 === (NT.tideChartPreBlank & 1 << dT) && (this.cast = {
          island: NT.tideChartIsland,
          cell: dT,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const TT = this.now();
        let wT = !1;
        return 0 !== this.pulse.cells && TT - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, wT = !0), null !== this.cast && TT - this.cast.atMs >= 1500 && (this.cast = null, wT = !0), wT
      }
      setTranslator(TT) {
        this.translate = TT, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(TT, wT) {
        var NT;
        return null !== (NT = TT.tideCharts.find((TT => TT.tideChartIsland === wT))) && void 0 !== NT ? NT : null
      }
      describe(TT) {
        var wT, NT, dT;
        const yT = TT.tideChartIsland,
          rT = [];
        for (let WT = 0; WT < 25; WT++) {
          const wT = 1 << WT;
          0 !== (TT.tideChartLit & wT) ? rT.push("lit") : 0 !== (TT.tideChartClear & wT) ? rT.push("clear") : 0 !== (TT.tideChartPreBlank & wT) ? rT.push("shore") : rT.push("water")
        }
        const xT = function(TT) {
            let wT = 0;
            for (let NT = TT >>> 0; 0 !== NT; NT &= NT - 1) wT++;
            return wT
          }(TT.tideChartLit),
          YT = TT.tideChartInkCount,
          GT = this.translate(TT.tideChartIslandNameKey),
          oT = this.translate("skyblockGame:tideChartsLit", {
            lit: String(xT),
            ink: String(YT)
          }),
          VT = null === TT.tideChartPictureNameKey ? null : this.translate(TT.tideChartPictureNameKey),
          hT = this.hereIsland === yT && -1 !== this.hereCell ? this.hereCell : null,
          mT = [`${GT}: ${oT}.`];
        if (null !== VT && mT.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: VT
          })), null !== hT) {
          const TT = Math.floor(hT / 5) + 1,
            wT = hT % 5 + 1;
          mT.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(TT),
            column: String(wT)
          }))
        }
        return {
          island: yT,
          islandName: GT,
          cells: rT,
          hereCell: hT,
          lit: xT,
          ink: YT,
          litText: oT,
          pictureName: VT,
          gridLabel: mT.join(" "),
          pulseCells: this.pulse.island === yT ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (wT = this.cast) || void 0 === wT ? void 0 : wT.island) === yT ? this.cast.cell : null,
          castToken: null !== (NT = null === (dT = this.cast) || void 0 === dT ? void 0 : dT.token) && void 0 !== NT ? NT : 0
        }
      }
      buildSnapshot() {
        var TT, wT, NT;
        const dT = this.message;
        if (null === dT || 0 === dT.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const yT = this.findChart(dT, this.hereIsland),
          rT = null !== (TT = null !== (wT = null !== (NT = this.findChart(dT, this.open ? this.picked : null)) && void 0 !== NT ? NT : yT) && void 0 !== wT ? wT : this.findChart(dT, this.lastIsland)) && void 0 !== TT ? TT : dT.tideCharts[0],
          xT = null === yT ? null : this.describe(yT);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: xT,
          card: rT === yT ? xT : this.describe(rT),
          turnsText: jd(this.translate, dT.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(dT.tideChartBookCount)
          }),
          tabs: dT.tideCharts.map((TT => ({
            island: TT.tideChartIsland,
            name: this.translate(TT.tideChartIslandNameKey),
            selected: TT.tideChartIsland === rT.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const qd = "skyblockRegularsView",
      zd = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      sd = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function pd(TT, wT) {
      return "given" === TT ? wT.given : "owed" === TT ? wT.owed : wT.goal
    }
    class nd extends oT {
      constructor(TT, wT, NT, dT) {
        super(TT, NT, dT), this.translate = wT, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = TT => TT, this.openIsland = TT => {
          this.selected = TT, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = TT => {
          this.selected = TT, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Qh(TT) {
        this.message = TT, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const TT = this.openedFromReachLog;
        return this.openedFromReachLog = !1, TT
      }
      setTranslator(TT, wT, NT) {
        this.translate = TT, void 0 !== NT && (this.itemName = NT), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(TT, wT, NT) {
        return {
          text: this.translate(pd(TT, wT), NT),
          given: "given" === TT
        }
      }
      describeRegular(TT, wT) {
        const NT = this.translate,
          dT = null !== TT.regularKg,
          yT = TT.regularMeetings,
          rT = dT ? 0 === yT ? NT("skyblockGame:regularsNotMet") : 1 === yT ? NT("skyblockGame:regularsMeetingsOne") : NT("skyblockGame:regularsMeetings", {
            count: yT
          }) : "";
        return {
          id: TT.regularId,
          name: NT(TT.regularNameKey),
          line: NT(TT.regularLineKey),
          itemName: TT.regularFishItem,
          fishName: this.itemName(TT.regularFishItem),
          tagged: dT,
          size: null === TT.regularKg ? NT("skyblockGame:regularsNotTagged") : NT("skyblockGame:regularsSize", {
            kg: TT.regularKg.toFixed(1)
          }),
          meetings: rT,
          chance: NT("skyblockGame:regularsChance", {
            count: TT.regularOneInCasts
          }),
          resting: TT.regularRestingToday,
          gifts: [{
            text: NT("skyblockGame:regularsGiftFlare"),
            given: yT >= 3
          }, this.describeGift(TT.regularTintGift, zd, {
            tint: NT(TT.regularTintNameKey)
          })],
          history: [...TT.regularHistory].reverse().map((TT => {
            const dT = TT.regularMeetingKg.toFixed(1),
              yT = wT - TT.regularMeetingDay;
            return yT <= 0 ? NT("skyblockGame:regularsToday", {
              kg: dT
            }) : NT("skyblockGame:regularsDaysAgo", {
              days: yT,
              kg: dT
            })
          }))
        }
      }
      describeIsland(TT, wT) {
        return {
          id: TT.regularsIslandId,
          name: this.translate(TT.regularsIslandNameKey),
          charm: this.describeGift(TT.regularsCharmGift, sd, {
            charm: this.translate(TT.regularsCharmNameKey)
          }),
          regulars: TT.regularsList.map((TT => this.describeRegular(TT, wT)))
        }
      }
      buildSnapshot() {
        var TT, wT, NT, dT;
        const yT = this.message;
        if (null === yT) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const rT = yT.regularsIslands.map((TT => this.describeIsland(TT, yT.regularsToday))),
          xT = null !== (TT = null !== (wT = null === (NT = rT.find((TT => TT.id === this.selected))) || void 0 === NT ? void 0 : NT.id) && void 0 !== wT ? wT : null === (dT = rT[0]) || void 0 === dT ? void 0 : dT.id) && void 0 !== TT ? TT : "";
        return {
          enabled: !0,
          open: this.open,
          selected: xT,
          islands: rT
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const vd = "skyblockHiddenWatersView";
    class Jd {
      constructor(TT) {
        this.Xh = TT, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      Qh(TT) {
        this.snapshot = function(TT) {
          const [wT, NT] = TT.hiddenWatersMapSize, dT = (TT, dT) => ({
            left: 1 - TT / wT,
            top: dT / NT
          }), yT = new Map;
          for (const [xT, YT] of TT.hiddenWatersGlimpses) {
            var rT;
            const TT = null !== (rT = yT.get(xT)) && void 0 !== rT ? rT : [];
            TT.push(YT), yT.set(xT, TT)
          }
          return {
            found: TT.hiddenWatersFound,
            total: TT.hiddenWatersTotal,
            aspect: NT / wT,
            pins: TT.hiddenWatersPins.map((TT => {
              let [wT, NT] = TT;
              return dT(wT, NT)
            })),
            islands: TT.hiddenWatersIslands.map((TT => {
              let [yT, rT, xT, YT] = TT;
              const {
                left: GT,
                top: oT
              } = dT(xT + 1, rT);
              return {
                left: GT,
                top: oT,
                width: (xT + 1 - yT) / wT,
                height: (YT + 1 - rT) / NT
              }
            })),
            glimpses: yT
          }
        }(TT), this.Xh(this.snapshot)
      }
    }
    const Od = "skyblockDialogueView";
    class Cd extends oT {
      constructor(TT, wT, NT, dT, yT) {
        super(TT, NT, dT), this.translate = wT, this.requestDialogue = yT, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = TT => {
          this.selection = {
            kind: "quest",
            questId: TT
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = TT => {
          this.selection = {
            kind: "character",
            npcId: TT
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Qh(TT) {
        this.received = !0, this.scripts = TT.questDialogueScripts, this.speakers = new Map(TT.questDialogueSpeakers.map((TT => [TT.dialogueSpeakerId, TT]))), this.emit()
      }
      setTranslator(TT) {
        this.translate = TT, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var TT;
        const wT = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...wT,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const NT = this.selection;
        if ("quest" === NT.kind) {
          const TT = this.scripts.find((TT => TT.dialogueQuestId === NT.questId));
          return {
            ...wT,
            characters: [],
            questFocus: NT.questId,
            conversations: TT ? [this.conversation(TT)] : []
          }
        }
        const dT = [];
        for (let rT = this.scripts.length - 1; rT >= 0; rT--) {
          const TT = this.scripts[rT].dialogueLines;
          for (let wT = TT.length - 1; wT >= 0; wT--) dT.includes(TT[wT].dialogueSpeakerId) || dT.push(TT[wT].dialogueSpeakerId)
        }
        const yT = null !== NT.npcId && dT.includes(NT.npcId) ? NT.npcId : null !== (TT = dT[0]) && void 0 !== TT ? TT : null;
        return {
          ...wT,
          characters: dT.map((TT => {
            var wT, NT;
            return {
              id: TT,
              styling: null !== (wT = null === (NT = this.speakers.get(TT)) || void 0 === NT ? void 0 : NT.dialogueSpeakerStyling) && void 0 !== wT ? wT : TT,
              selected: TT === yT
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((TT => TT.dialogueLines.some((TT => TT.dialogueSpeakerId === yT)))).map((TT => this.conversation(TT))).reverse()
        }
      }
      conversation(TT) {
        let wT = null;
        return {
          questId: TT.dialogueQuestId,
          questName: this.translate(TT.dialogueQuestNameKey),
          completed: TT.dialogueQuestCompleted,
          lines: TT.dialogueLines.map(((TT, NT) => {
            var dT;
            const yT = TT.dialogueSpeakerId === wT || null === (dT = this.speakers.get(TT.dialogueSpeakerId)) || void 0 === dT ? void 0 : dT.dialogueSpeakerStyling;
            return wT = TT.dialogueSpeakerId, {
              key: NT,
              display: {
                line: {
                  translationKey: TT.dialogueLineKey,
                  params: this.params(TT.dialogueLineParams)
                },
                speakerName: yT,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(TT) {
        if (void 0 !== TT) return Object.fromEntries(Object.entries(TT).map((TT => {
          let [wT, NT] = TT;
          return [wT, "string" === typeof NT ? NT : this.translate(NT.translationKey)]
        })))
      }
    }
    var Zd = NT(706),
      Id = NT(1492),
      td = NT(120);
    const Qd = "skyblockAutographsView";

    function Hd(TT) {
      const wT = Zd.n[TT];
      return {
        label: wT.chatTag.map((TT => TT.str)).join(""),
        icon: wT.icon,
        colour: wT.mainRGB
      }
    }
    class Ty extends oT {
      constructor(TT) {
        let wT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(TT, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = wT, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      Qh(TT) {
        this.signatures = TT.autographSignatures, TT.autographOpen ? this.show() : this.emit()
      }
      setTranslator(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = wT, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var TT;
        const wT = null !== (TT = this.signatures) && void 0 !== TT ? TT : [],
          NT = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          dT = [...wT].sort(((TT, wT) => Number(null !== wT.autographRank) - Number(null !== TT.autographRank) || wT.autographSignedAtMs - TT.autographSignedAtMs)).map((TT => ({
            key: `${TT.autographSignedAtMs}|${TT.autographSignerName}`,
            name: (0, Id.e)(TT.autographSignerName, !td.featureFlags.canSeeRealPlayerNames),
            rank: null === TT.autographRank ? null : Hd(TT.autographRank),
            signedOn: NT.format(TT.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: dT,
          total: dT.length,
          rankTotal: dT.filter((TT => null !== TT.rank)).length
        }
      }
    }
    const wy = "skyblockHudView",
      Ny = () => {},
      dy = {
        getItem: () => null,
        setItem: Ny,
        removeItem: Ny
      };
    class yy {
      constructor(TT) {
        let {
          translate: wT,
          translateWithIcons: NT,
          setMenuOpen: dT = Ny,
          dismissMenu: yT = () => {
            dT(!1)
          },
          publishSkills: rT = Ny,
          publishQuests: xT = Ny,
          publishQuestNotification: YT = Ny,
          publishDungeons: GT = Ny,
          publishCollections: oT = Ny,
          publishMap: VT = Ny,
          publishHud: mT = Ny,
          publishPortalTransit: WT = Ny,
          publishDailyReward: BT = Ny,
          publishMailbox: FT = Ny,
          publishQuestGraph: RT = Ny,
          publishForge: ST = Ny,
          publishSmuggler: AT = Ny,
          publishKeepersChair: DT = Ny,
          publishReachLog: MT = Ny,
          publishLampLight: uT = Ny,
          publishMagmaward: kT = Ny,
          publishGlowtide: XT = Ny,
          publishGlowMeter: UT = Ny,
          publishHushWait: lT = Ny,
          publishPassage: bT = Ny,
          publishTideCharts: gT = Ny,
          publishRegulars: eT = Ny,
          publishHiddenWaters: LT = Ny,
          publishDialogue: ET = Ny,
          publishAutographs: iT = Ny,
          isLoadingScreenUp: cT = () => !1,
          onDailyRewardCoinLanded: KT = Ny,
          onDailyRewardStarted: jT = Ny,
          onDailyRewardFinished: PT = Ny,
          onDailyRewardItemLanded: qT = Ny,
          onMailboxStarted: zT = Ny,
          journeyStorage: sT = dy,
          requestTracking: aT = Ny,
          requestTravel: pT = Ny,
          requestDungeonEnter: nT = Ny,
          requestQuestJump: vT = Ny,
          requestQuestArrive: JT = Ny,
          requestForge: OT = Ny,
          requestSmuggle: CT = Ny,
          requestKeepersChairAim: ZT = Ny,
          requestReachLogOpen: IT = Ny,
          requestLampLight: tT = Ny,
          requestDialogue: QT = Ny
        } = TT;
        this.navigation = void 0, this.map = void 0, this.compass = new fT, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = TT => TT, this.close = () => {
          for (const TT of this.panels) TT.close()
        }, this.setMenuOpen = dT, this.publishHud = mT, this.portalTransit = new kN(WT, sT), this.magmaward = new ud(kT), this.glowtide = new kd(XT), this.glowMeter = new Ud(UT), this.hushWait = new bd(lT), this.dailyReward = new lN(BT, (() => cT() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (TT => {
          this.quests.setNotificationsHeld(TT)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), KT, jT, PT, qT);
        const HT = TT => {
          this.panels.some((TT => TT.isOpen())) || (TT ? yT() : this.setMenuOpen(!1))
        };
        this.skills = new vw(rT, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), wT, void 0, void 0, HT), this.quests = new Iw(xT, aT, wT, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, HT, YT), this.dungeons = new Hw(GT, wT, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, HT, nT), this.collections = new MN(oT, wT, (() => {
          this.beforePanelOpen(this.collections)
        }), HT), this.map = new hT(VT, pT, wT, (() => {
          this.beforePanelOpen(this.map)
        }), HT), this.questGraph = new jN(RT, wT, (() => {
          this.beforePanelOpen(this.questGraph)
        }), HT, vT, JT, sT), this.forge = new wd(ST, wT, (() => {
          this.beforePanelOpen(this.forge)
        }), HT, OT), this.smuggler = new yd(AT, wT, (() => {
          this.beforePanelOpen(this.smuggler)
        }), HT, CT), this.lampLight = new Dd(uT, wT, tT), this.keepersChair = new hd(DT, wT, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (TT => {
          this.lampLight.onChairClosed(), HT(TT)
        }), ZT), this.reachLog = new Sd(MT, wT, (() => {
          this.beforePanelOpen(this.reachLog)
        }), HT, IT), this.passage = new od(bT, wT, (() => {
          this.beforePanelOpen(this.passage)
        }), HT), this.tideCharts = new Pd(gT, wT, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), HT), this.regulars = new nd(eT, wT, (() => {
          this.beforePanelOpen(this.regulars)
        }), (TT => {
          this.regulars.takeReturnToReachLog() && !TT && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), HT(TT)
        })), this.hiddenWaters = new Jd(LT), this.dialogue = new Cd(ET, wT, (() => {
          this.beforePanelOpen(this.dialogue)
        }), HT, QT), this.autographs = new Ty(iT, (() => {
          this.beforePanelOpen(this.autographs)
        }), HT), this.mailbox = new LN(FT, (() => cT() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), zT), this.quests.translateWithIcons = null !== NT && void 0 !== NT ? NT : null, this.skills.onLevelUp = TT => {
          this.quests.notify(TT)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new pw(this.map, this.quests, this.compass, wT)
      }
      getHudSnapshot() {
        const TT = this.hudSnapshot,
          wT = this.dailyReward.getHeldCoins();
        return null === TT || wT <= 0 || !("hudPurseCoins" in TT) ? TT : {
          ...TT,
          hudPurseCoins: Math.max(0, TT.hudPurseCoins - wT)
        }
      }
      receiveHud(TT) {
        this.hudSnapshot = TT, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(TT) {
        this.setMenuOpen(!0);
        const wT = TT === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = TT;
        for (const NT of this.panels) NT === TT || wT && NT === this.reachLog || NT.close();
        this.openingPanel = null
      }
      setTranslator(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : wT => this.resolveItemName(wT, TT);
        this.quests.translateWithIcons = null !== NT && void 0 !== NT ? NT : null, this.navigation.setTranslator(TT, wT), this.lampLight.setTranslator(TT, wT), this.mailbox.setItemName(dT);
        for (const yT of this.panels) yT.setTranslator(TT, wT, dT)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const TT of this.panels) TT.dispose()
      }
    }
    var ry = NT(1318),
      xy = NT.n(ry),
      Yy = NT(26),
      Gy = NT(40474),
      oy = NT(5936),
      Vy = NT(2628),
      hy = NT(2445),
      my = NT(37398),
      Wy = NT(1414),
      By = NT(1826),
      Fy = NT(1513);

    function Ry(TT) {
      let {
        controller: wT,
        minimap: NT,
        children: dT
      } = TT;
      const yT = (0, By.j)(wy, wT.getHudSnapshot()),
        [rT, xT] = (0, XT.useState)(wT.skills.getSnapshot().overallLevel);
      (0, By.i)(nw, (TT => {
        xT(TT.overallLevel)
      }));
      const YT = (0, XT.useRef)(null);
      (0, By.i)(UN, (TT => {
        ! function(TT, wT) {
          if (null === TT || "function" !== typeof TT.animate) return;
          const NT = wT ? 1.35 : 1.15;
          TT.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${NT})`
          }, {
            transform: "scale(1)"
          }], {
            duration: wT ? 320 : 160,
            easing: "ease-out"
          }), TT.classList.toggle("Receiving", !wT), wT && (TT.classList.remove("Shine"), TT.offsetWidth, TT.classList.add("Shine"))
        }(YT.current, TT)
      }));
      const {
        t: GT
      } = (0, Wy.G)(), {
        isTouchScreen: oT
      } = (0, Yy.i)(["isTouchScreen"]), [VT, hT] = (0, XT.useState)(null);
      return (0, oy.p)(VT, ".SkyblockRightHud"), null !== yT || NT ? (0, Fy.jsx)(Gy.g, {
        placement: "topRight",
        children: (0, Fy.jsxs)("div", {
          className: xy()("SkyblockRightHud", {
            TouchScreen: oT
          }),
          children: [NT, null !== yT && (0, Fy.jsxs)("div", {
            ref: hT,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in yT ? (0, Fy.jsx)("div", {
              className: "SkyblockHudHelp",
              children: yT.hudHelpText
            }) : (0, Fy.jsxs)(Fy.Fragment, {
              children: [(0, Fy.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, Fy.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, Fy.jsx)("strong", {
                    style: {
                      color: mT.y.cyanUiText
                    },
                    children: GT(yT.hudZoneNameKey)
                  }), null !== rT && (0, Fy.jsx)("span", {
                    style: {
                      color: mT.y.goldUiText
                    },
                    children: GT("skyblockGame:level", {
                      level: (0, my.f)(rT)
                    })
                  })]
                }), (0, Fy.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: YT,
                  children: [(0, Fy.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, Fy.jsx)(Vy.b, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, my.f)(yT.hudPurseCoins)]
                })]
              }), yT.hudClockText.length > 0 && (0, Fy.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, Fy.jsx)(hy.d, {
                  text: yT.hudClockText
                })
              })]
            }), dT, "hudZoneNameKey" in yT && (0, Fy.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var Sy = NT(64536);

    function Ay(TT) {
      let {
        controller: wT
      } = TT;
      const {
        t: NT
      } = (0, Wy.G)();
      return (0, Fy.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: wT.display.mountPlayer,
        title: NT("skyblockGame:mapYouAreHere"),
        children: (0, Fy.jsx)(Sy.e, {
          icon: "player"
        })
      })
    }
    const Dy = NT(64768),
      My = Object.fromEntries(Dy.keys().map((TT => [TT.replace(/^\.\/(.*)\.png$/, "$1"), Dy(TT)])));

    function uy(TT, wT) {
      var NT;
      return null !== (NT = My[TT]) && void 0 !== NT ? NT : My[wT]
    }

    function fy(TT) {
      let {
        imageKey: wT,
        fallbackImageKey: NT,
        geometryKey: dT,
        alt: yT,
        className: rT
      } = TT;
      const [xT, YT] = (0, XT.useState)((() => function(TT, wT) {
        return [{
          id: 0,
          imageKey: TT,
          geometryKey: wT,
          phase: "shown"
        }]
      }(wT, dT))), GT = function(TT, wT, NT) {
        const dT = TT[TT.length - 1];
        if (dT.imageKey === wT && dT.geometryKey === NT) return TT;
        const yT = {
          id: dT.id + 1,
          imageKey: wT,
          geometryKey: NT,
          phase: "entering"
        };
        return dT.geometryKey === NT ? [{
          ...dT,
          phase: "leaving"
        }, yT] : [yT]
      }(xT, wT, dT);
      return GT !== xT && YT(GT), (0, Fy.jsx)(Fy.Fragment, {
        children: GT.map((TT => (0, Fy.jsx)("img", {
          className: xy()("SkyblockMapTerrainImage", rT, {
            Entering: "entering" === TT.phase,
            Leaving: "leaving" === TT.phase
          }),
          src: uy(TT.imageKey, NT),
          alt: "leaving" === TT.phase ? "" : yT,
          onAnimationEnd: () => {
            YT((wT => function(TT, wT) {
              return TT.flatMap((TT => TT.id !== wT ? [TT] : "leaving" === TT.phase ? [] : [{
                ...TT,
                phase: "shown"
              }]))
            }(wT, TT.id)))
          }
        }, TT.id)))
      })
    }
    var ky = NT(6490),
      Xy = NT(1828);

    function Uy(TT) {
      if ("Tab" !== TT.key) return;
      const wT = Array.from(TT.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        NT = wT.indexOf(document.activeElement);
      var dT;
      if (TT.shiftKey && NT <= 0) TT.preventDefault(), null === (dT = wT.at(-1)) || void 0 === dT || dT.focus();
      else if (!TT.shiftKey && (-1 === NT || NT === wT.length - 1)) {
        var yT;
        TT.preventDefault(), null === (yT = wT[0]) || void 0 === yT || yT.focus()
      }
    }

    function ly() {
      const TT = (0, XT.useRef)(null);
      return (0, XT.useCallback)((wT => {
        var NT;
        wT ? (TT.current = document.activeElement, wT.focus()) : null === (NT = TT.current) || void 0 === NT || NT.focus()
      }), [])
    }

    function by(TT) {
      let {
        percent: wT,
        label: NT,
        levelUpToken: dT,
        colour: yT
      } = TT;
      return (0, Fy.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": NT,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": wT,
        "aria-valuetext": NT,
        children: [(0, Fy.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${wT/100})`
          }
        }), null !== dT && void 0 !== dT && (0, Fy.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": yT
          }
        }, dT)]
      })
    }

    function gy(TT) {
      let {
        mount: wT
      } = TT;
      return (0, Fy.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: wT,
        hidden: !0,
        children: (0, Fy.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, Fy.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, Fy.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function ey(TT, wT, NT, dT) {
      (0, XT.useLayoutEffect)((() => {
        const yT = TT.current;
        if (!NT || null === wT || void 0 === wT || !wT.local || !yT) return;
        const rT = Array.from(yT.querySelectorAll(".SkyblockMapNode")),
          xT = [...wT.points, ...wT.portals],
          YT = () => {
            const TT = yT.clientWidth,
              NT = yT.clientHeight,
              YT = rT.map(((yT, rT) => {
                const YT = xT[rT];
                return {
                  id: YT.id,
                  portal: rT >= wT.points.length,
                  x: YT.position[0] * TT / 100,
                  y: YT.position[1] * NT / 100,
                  width: yT.offsetWidth / dT,
                  height: yT.offsetHeight / dT
                }
              })),
              GT = new Map(xT.map(((TT, wT) => [TT.id, rT[wT]])));
            for (const wT of function(TT, wT, NT) {
                const dT = [],
                  yT = [...TT].sort(((TT, wT) => Number(wT.portal) - Number(TT.portal) || TT.id.localeCompare(wT.id)));
                for (const rT of yT) {
                  const TT = TT => Math.max(rT.width / 2, Math.min(wT - rT.width / 2, TT)),
                    yT = TT => Math.max(rT.height / 2, Math.min(NT - rT.height / 2, TT)),
                    xT = [TT(rT.x)],
                    YT = [yT(rT.y)];
                  for (const wT of dT) xT.push(TT(wT.x - (wT.width + rT.width) / 2 - 4), TT(wT.x + (wT.width + rT.width) / 2 + 4)), YT.push(yT(wT.y - (wT.height + rT.height) / 2 - 4), yT(wT.y + (wT.height + rT.height) / 2 + 4));
                  let GT = {
                      ...rT,
                      x: xT[0],
                      y: YT[0]
                    },
                    oT = 1 / 0,
                    VT = 1 / 0;
                  for (const wT of new Set(xT))
                    for (const TT of new Set(YT)) {
                      let NT = 0;
                      for (const xT of dT) NT += Math.max(0, (rT.width + xT.width) / 2 + 4 - Math.abs(wT - xT.x)) * Math.max(0, (rT.height + xT.height) / 2 + 4 - Math.abs(TT - xT.y));
                      const yT = (wT - rT.x) ** 2 + (TT - rT.y) ** 2;
                      (NT < oT || NT === oT && yT < VT) && (GT = {
                        ...rT,
                        x: wT,
                        y: TT
                      }, oT = NT, VT = yT)
                    }
                  dT.push(GT)
                }
                return dT
              }(YT, TT, NT)) {
              const TT = GT.get(wT.id);
              TT.style.left = `${wT.x}px`, TT.style.top = `${wT.y}px`
            }
          };
        YT();
        const GT = new ResizeObserver(YT);
        GT.observe(yT);
        for (const TT of rT) GT.observe(TT);
        return () => {
          GT.disconnect()
        }
      }), [TT, wT, NT, dT])
    }
    var Ly = NT(64524),
      Ey = NT(64513);

    function iy(TT) {
      var wT, NT, dT, yT;
      let {
        controller: rT,
        navigation: xT
      } = TT;
      const YT = (0, By.j)(VT, rT.getSnapshot()),
        {
          t: GT
        } = (0, Wy.G)(),
        oT = ly(),
        hT = YT.presentation,
        mT = (0, XT.useRef)(null),
        WT = (0, XT.useRef)(null),
        BT = Boolean(YT.open && (null === hT || void 0 === hT ? void 0 : hT.local) && hT.background),
        FT = (0, Ly.d)(mT, BT, `${YT.open}|${YT.tab}|${null===hT||void 0===hT||null===(wT=hT.background)||void 0===wT?void 0:wT.geometryKey}`, null !== (NT = null === hT || void 0 === hT || null === (dT = hT.background) || void 0 === dT ? void 0 : dT.ratio) && void 0 !== NT ? NT : 2);
      if (ey(WT, hT, YT.open, FT.view.zoom), !hT || !YT.open) return null;
      const RT = hT.local ? hT.background : null,
        ST = {
          "--map-ratio": String(null !== (yT = null === RT || void 0 === RT ? void 0 : RT.ratio) && void 0 !== yT ? yT : 2),
          backgroundColor: null === RT || void 0 === RT ? void 0 : RT.colour
        },
        AT = {
          "--map-zoom": String(FT.view.zoom),
          transform: `translate(${100*FT.view.x}%, ${100*FT.view.y}%) scale(${FT.view.zoom})`
        };
      return (0, Fy.jsx)(ky.e, {
        show: YT.open,
        close: rT.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Fy.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: oT,
          onKeyDown: Uy,
          children: [(0, Fy.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Fy.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, Fy.jsx)("h2", {
                id: "skyblockMapTitle",
                children: GT("skyblockGame:map")
              }), hT.minimap && (0, Fy.jsx)("p", {
                children: hT.minimap.caption
              })]
            }), (0, Fy.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((TT => (0, Fy.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": TT === YT.tab ? "true" : void 0,
                className: xy()({
                  Selected: TT === YT.tab
                }),
                "aria-pressed": TT === YT.tab,
                onClick: () => {
                  rT.selectTab(TT)
                },
                children: GT("local" === TT ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, TT)))
            }), (0, Fy.jsx)(Xy.k, {
              padIgnore: !0,
              onClick: rT.dismiss
            })]
          }), (0, Fy.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, Fy.jsxs)("div", {
              ref: mT,
              className: xy()("SkyblockMapCanvas", {
                Local: hT.local,
                Overview: !hT.local,
                Zoomed: FT.view.zoom > 1
              }),
              style: ST,
              children: [(0, Fy.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: BT ? AT : void 0,
                children: (0, Fy.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: WT,
                  children: [RT && (0, Fy.jsx)(fy, {
                    className: "SkyblockMapTerrain",
                    imageKey: RT.imageKey,
                    fallbackImageKey: RT.fallbackImageKey,
                    geometryKey: RT.geometryKey,
                    alt: RT.label
                  }), hT.local && (0, Fy.jsx)(gy, {
                    mount: xT.display.mountMapSearchArea
                  }), !hT.local && (0, Fy.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: hT.connections.map((TT => (0, Fy.jsx)("line", {
                      className: xy()({
                        Explored: TT.explored
                      }),
                      x1: TT.start[0],
                      y1: TT.start[1],
                      x2: TT.end[0],
                      y2: TT.end[1]
                    }, TT.id)))
                  }), hT.points.map((TT => {
                    const wT = !hT.local && TT.thumbnail ? My[TT.thumbnail] : void 0;
                    return (0, Fy.jsxs)("div", {
                      className: xy()("SkyblockMapNode", {
                        Current: TT.current
                      }),
                      style: {
                        left: `${TT.position[0]}%`,
                        top: `${TT.position[1]}%`
                      },
                      children: [(0, Fy.jsxs)(Xy.f, {
                        className: xy()("SkyblockMapPin", {
                          Unknown: !TT.visited,
                          Current: TT.current
                        }),
                        disabled: YT.pending,
                        onClick: () => {
                          rT.travel(TT.travelKind, TT.travelId)
                        },
                        children: [wT && (0, Fy.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: wT,
                          alt: ""
                        }), !wT && (0, Fy.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, Fy.jsx)(Sy.e, {
                            icon: TT.icon
                          })
                        }), (0, Fy.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: TT.name
                        })]
                      }), TT.current && (0, Fy.jsx)("span", {
                        className: xy()("SkyblockMapHereBadge", {
                          Above: TT.position[1] > 50
                        }),
                        children: GT("skyblockGame:mapYouAreHere")
                      })]
                    }, TT.id)
                  })), hT.portals.map((TT => (0, Fy.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${TT.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${TT.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, Fy.jsxs)(Xy.f, {
                      className: "SkyblockMapPin",
                      disabled: YT.pending,
                      onClick: () => {
                        rT.travel(TT.travelKind, TT.travelId)
                      },
                      children: [(0, Fy.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: TT.colour
                        },
                        "aria-hidden": "true",
                        children: (0, Fy.jsx)(Sy.e, {
                          icon: TT.icon
                        })
                      }), (0, Fy.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: TT.name
                      })]
                    })
                  }, TT.id))), hT.local && (0, Fy.jsx)(Ay, {
                    controller: xT
                  })]
                })
              }), BT && (0, Fy.jsx)(Ey.c, {
                zoom: FT,
                zoomInLabel: GT("skyblockGame:mapZoomIn"),
                zoomOutLabel: GT("skyblockGame:mapZoomOut")
              }), (0, Fy.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: YT.feedback
              })]
            })
          }), (0, Fy.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [hT.progress && (0, Fy.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, Fy.jsx)("span", {
                children: hT.progress
              }), (0, Fy.jsx)(by, {
                percent: hT.percent,
                label: hT.progress
              })]
            }), hT.noLandmarks && (0, Fy.jsx)("span", {
              children: GT("skyblockGame:mapNoLandmarks")
            }), hT.canTravel && (0, Fy.jsx)("span", {
              className: "SkyblockMapHint",
              children: GT("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function cy(TT) {
      let {
        view: wT,
        controller: NT,
        navigation: dT
      } = TT;
      const {
        t: yT
      } = (0, Wy.G)(), {
        isTouchScreen: rT
      } = (0, Yy.i)(["isTouchScreen"]);
      return (0, Fy.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": yT("skyblockGame:mapLocal"),
        children: [rT && (0, Fy.jsx)(Xy.f, {
          className: "SkyblockMinimapOpen",
          onClick: NT.showLocal,
          children: yT("skyblockGame:map")
        }), (0, Fy.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: wT.colour
          },
          children: [(0, Fy.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: dT.display.mountTerrain,
            style: {
              width: wT.width,
              height: wT.height
            },
            children: [(0, Fy.jsx)(fy, {
              imageKey: wT.imageKey,
              fallbackImageKey: wT.fallbackImageKey,
              geometryKey: wT.geometryKey,
              alt: wT.label
            }), (0, Fy.jsx)(gy, {
              mount: dT.display.mountMinimapSearchArea
            }), wT.markers.map((TT => (0, Fy.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${TT.position[0]}%`,
                top: `${TT.position[1]}%`,
                color: TT.colour
              },
              title: TT.name,
              children: (0, Fy.jsx)(Sy.e, {
                icon: TT.icon
              })
            }, TT.id)))]
          }), (0, Fy.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: yT("skyblockGame:mapYouAreHere"),
            children: (0, Fy.jsx)(Sy.e, {
              icon: "player"
            })
          })]
        }), (0, Fy.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: wT.caption
        })]
      })
    }

    function Ky(TT) {
      let {
        controller: wT
      } = TT;
      return (0, Fy.jsxs)("div", {
        className: "SkyblockCompass",
        ref: wT.display.mountCompass,
        children: [(0, Fy.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, Fy.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, Fy.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function jy(TT) {
      let {
        controller: wT,
        surface: NT
      } = TT;
      const {
        t: dT
      } = (0, Wy.G)(), yT = (0, By.j)(nw, wT.getSnapshot()), rT = ly();
      return yT.enabled ? (0, Fy.jsxs)(Fy.Fragment, {
        children: ["hud" === NT && (0, Fy.jsx)(Gy.g, {
          placement: "statBars",
          children: yT.hud && (0, Fy.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": yT.hud.colour
            },
            children: [(0, Fy.jsx)(by, {
              percent: yT.hud.skill.percent,
              label: yT.hud.skill.xp,
              levelUpToken: yT.hud.levelUpToken,
              colour: yT.hud.colour
            }), (0, Fy.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, Fy.jsxs)("span", {
                children: [yT.hud.skill.label, " \xb7 ", yT.hud.skill.level]
              }), (0, Fy.jsx)("span", {
                children: yT.hud.gain
              })]
            })]
          })
        }), "hud" === NT && (0, Fy.jsx)(Gy.g, {
          children: yT.hud && (0, Fy.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, Fy.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, Fy.jsx)("strong", {
                children: yT.hud.skill.label
              }), (0, Fy.jsx)("span", {
                children: yT.hud.gain
              })]
            }), (0, Fy.jsx)(by, {
              percent: yT.hud.skill.percent,
              label: yT.hud.skill.xp,
              levelUpToken: yT.hud.levelUpToken,
              colour: yT.hud.colour
            }), (0, Fy.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, Fy.jsx)("span", {
                children: yT.hud.skill.level
              }), (0, Fy.jsx)("span", {
                children: yT.hud.skill.xp
              })]
            })]
          })
        }), "menu" === NT && (0, Fy.jsx)(ky.e, {
          show: yT.open,
          close: wT.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, Fy.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: rT,
            onKeyDown: Uy,
            children: [(0, Fy.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, Fy.jsxs)("div", {
                children: [(0, Fy.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: dT("skyblockGame:skills")
                }), (0, Fy.jsx)("p", {
                  children: dT("skyblockGame:skillsIntro")
                })]
              }), (0, Fy.jsx)(Xy.k, {
                padIgnore: !0,
                onClick: wT.dismiss
              })]
            }), (0, Fy.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, Fy.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: yT.skills.map((TT => (0, Fy.jsxs)(Xy.f, {
                  className: xy()("SkyblockSkillCard", {
                    Selected: TT.selected
                  }),
                  ariaPressed: TT.selected,
                  onClick: () => {
                    wT.select(TT.id)
                  },
                  children: [(0, Fy.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, Fy.jsx)(Vy.b, {
                      itemName: TT.icon,
                      amount: 0
                    })
                  }), (0, Fy.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, Fy.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, Fy.jsx)("strong", {
                        children: TT.label
                      }), (0, Fy.jsx)("span", {
                        children: TT.level
                      })]
                    }), (0, Fy.jsx)(by, {
                      percent: TT.percent,
                      label: `${TT.label}: ${TT.xp}`
                    }), (0, Fy.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: TT.xp
                    })]
                  })]
                }, TT.id)))
              }), yT.detail && (0, Fy.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, Fy.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, Fy.jsx)(Vy.b, {
                    itemName: yT.detail.icon,
                    amount: 0
                  })
                }), (0, Fy.jsx)("h3", {
                  children: yT.detail.label
                }), (0, Fy.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: yT.detail.level
                }), (0, Fy.jsx)("p", {
                  children: yT.detail.description
                }), (0, Fy.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, Fy.jsx)("strong", {
                    children: dT("skyblockGame:currentBenefit")
                  }), (0, Fy.jsx)("span", {
                    children: yT.detail.benefit
                  })]
                }), (0, Fy.jsx)(by, {
                  percent: yT.detail.percent,
                  label: yT.detail.xp
                }), (0, Fy.jsx)("p", {
                  children: yT.detail.xp
                }), (0, Fy.jsx)("h4", {
                  children: dT("skyblockGame:earnXp")
                }), (0, Fy.jsx)("ul", {
                  children: yT.detail.sources.map((TT => (0, Fy.jsx)("li", {
                    children: TT
                  }, TT)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Py = NT(1734),
      qy = NT(7285),
      zy = NT(425);

    function sy(TT) {
      let {
        item: wT
      } = TT;
      return (0, Fy.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, Fy.jsx)(Vy.b, {
          itemName: wT,
          amount: 0
        })
      })
    }

    function ay(TT) {
      let {
        name: wT,
        percent: NT,
        progress: dT
      } = TT;
      return (0, Fy.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, Fy.jsx)(by, {
          percent: NT,
          label: `${(0,zy.jb)(wT)}: ${dT}`
        }), (0, Fy.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: dT
        })]
      })
    }

    function py(TT) {
      let {
        subquests: wT,
        showDescriptions: NT = !1
      } = TT;
      return (0, Fy.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: wT.map((TT => {
          const wT = NT && "completed" === TT.status,
            dT = (0, Fy.jsxs)("li", {
              className: xy()("SkyblockQuestStep", TT.status, {
                JustFinished: TT.justFinished,
                JustUnlocked: TT.justUnlocked
              }),
              tabIndex: wT ? 0 : void 0,
              children: [null !== TT.iconItem && (0, Fy.jsx)(sy, {
                item: TT.iconItem
              }), null === TT.iconItem && (0, Fy.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === TT.status ? "\u2713" : "skipped" === TT.status ? "\u2212" : "\u25cb"
              }), (0, Fy.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, Fy.jsx)("strong", {
                  children: (0, Fy.jsx)(qy.c, {
                    text: TT.name
                  })
                }), NT && !wT && (0, Fy.jsx)("span", {
                  children: (0, Fy.jsx)(qy.c, {
                    text: TT.description
                  })
                }), null !== TT.barPercent && (0, Fy.jsx)(ay, {
                  name: TT.name,
                  percent: TT.barPercent,
                  progress: TT.progress
                }), null === TT.barPercent && !wT && (0, Fy.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: TT.statusLabel
                })]
              })]
            }, TT.id);
          return wT ? (0, Fy.jsx)(Py.e, {
            delayShow: 200,
            tooltipInner: (0, Fy.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, Fy.jsx)("span", {
                children: (0, Fy.jsx)(qy.c, {
                  text: TT.description
                })
              }), (0, Fy.jsx)("strong", {
                children: TT.statusLabel
              })]
            }),
            children: dT
          }, TT.id) : dT
        }))
      })
    }

    function ny(TT) {
      let {
        quest: wT,
        select: NT
      } = TT;
      const {
        t: dT
      } = (0, Wy.G)(), yT = wT.focusStep;
      return (0, Fy.jsxs)(Xy.f, {
        className: xy()("SkyblockQuestCard", {
          Selected: wT.selected,
          Tracked: wT.tracked
        }),
        onClick: () => {
          NT(wT.id)
        },
        children: [(0, Fy.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, Fy.jsx)("strong", {
            children: (0, Fy.jsx)(qy.c, {
              text: wT.name
            })
          }), wT.tracked && (0, Fy.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: dT("skyblockGame:currentQuest")
          })]
        }), yT && (0, Fy.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== yT.iconItem && (0, Fy.jsx)(sy, {
            item: yT.iconItem
          }), (0, Fy.jsx)(ay, {
            name: yT.name,
            percent: yT.barPercent,
            progress: yT.progress
          })]
        }), (0, Fy.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: wT.progress
        })]
      })
    }

    function vy(TT) {
      let {
        controller: wT,
        surface: NT
      } = TT;
      const dT = (0, By.j)(Cw, wT.getSnapshot()),
        {
          t: yT
        } = (0, Wy.G)(),
        rT = ly();
      return dT.enabled ? (0, Fy.jsxs)(Fy.Fragment, {
        children: ["hud" === NT && (0, Fy.jsx)(Fy.Fragment, {
          children: dT.tracked && (0, Fy.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: Ow,
            children: (0, Fy.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [dT.trackedStepPulse > 0 && (0, Fy.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, dT.trackedStepPulse), (0, Fy.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: yT("skyblockGame:currentQuest")
              }), (0, Fy.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, Fy.jsx)("strong", {
                  children: (0, Fy.jsx)(qy.c, {
                    text: dT.tracked.name
                  })
                }), null !== dT.tracked.clock && (0, Fy.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: dT.tracked.clock
                })]
              }), (0, Fy.jsx)(py, {
                subquests: dT.tracked.subquests
              })]
            })
          })
        }), "menu" === NT && (0, Fy.jsx)(ky.e, {
          show: dT.open,
          close: wT.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, Fy.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: rT,
            onKeyDown: Uy,
            children: [(0, Fy.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, Fy.jsx)("div", {
                children: (0, Fy.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: yT("skyblockGame:quests")
                })
              }), (0, Fy.jsx)(Xy.k, {
                padIgnore: !0,
                onClick: wT.dismiss
              })]
            }), (0, Fy.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, Fy.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, Fy.jsx)("h3", {
                  children: yT("skyblockGame:current")
                }), 0 === dT.active.length && (0, Fy.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: yT("skyblockGame:noActiveQuests")
                }), dT.active.map((TT => (0, Fy.jsx)(ny, {
                  quest: TT,
                  select: wT.select
                }, TT.id))), (0, Fy.jsx)("h3", {
                  children: (0, Fy.jsxs)("button", {
                    type: "button",
                    className: xy()("SkyblockQuestSectionToggle", {
                      Expanded: dT.completedExpanded
                    }),
                    "aria-expanded": dT.completedExpanded,
                    onClick: wT.toggleCompleted,
                    children: [(0, Fy.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), yT("skyblockGame:completed"), (0, Fy.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: dT.completed.length
                    })]
                  })
                }), dT.completedExpanded && 0 === dT.completed.length && (0, Fy.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: yT("skyblockGame:noCompletedQuests")
                }), dT.completedExpanded && dT.completed.map((TT => (0, Fy.jsx)(ny, {
                  quest: TT,
                  select: wT.select
                }, TT.id)))]
              }), dT.detail && (0, Fy.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [dT.detail.completed && (0, Fy.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: yT("skyblockGame:completedQuest")
                }), (0, Fy.jsx)("h3", {
                  children: (0, Fy.jsx)(qy.c, {
                    text: dT.detail.name
                  })
                }), (0, Fy.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, Fy.jsx)(qy.c, {
                    text: dT.detail.description
                  })
                }), (0, Fy.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [dT.detail.progress, null !== dT.detail.clock && (0, Fy.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: dT.detail.clock
                  })]
                }), (0, Fy.jsx)(py, {
                  subquests: dT.detail.subquests,
                  showDescriptions: !0
                }), dT.detail.tracked && (0, Fy.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: dT.detail.trackLabel
                }), !dT.detail.completed && !dT.detail.tracked && (0, Fy.jsx)(Xy.m, {
                  onClick: wT.trackSelected,
                  disabled: !dT.detail.canTrack,
                  children: dT.detail.trackLabel
                }), dT.detail.canViewDialogue && (0, Fy.jsx)(Xy.f, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: wT.viewDialogue,
                  children: yT("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Jy = NT(1763),
      Oy = NT(4635);

    function Cy(TT, wT, NT, dT, yT) {
      const rT = TT => "linear" === yT ? TT : {
          zy: yT,
          point: TT
        },
        xT = {};
      for (const [YT, GT] of dT)
        for (const [wT, NT] of Object.entries(TT(YT, GT, rT))) xT[wT] ??= {
          timeline: []
        }, xT[wT].timeline.push(NT);
      return {
        iy: wT,
        loop: NT,
        jy: xT
      }
    }
    const Zy = .547,
      Iy = .022,
      ty = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      Qy = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function Hy(TT, wT, NT) {
      const {
        drop: dT = 0,
        shift: yT = 0,
        torso: rT = 0,
        nod: xT = 0,
        tilt: YT = 0,
        legs: GT = [0, 0],
        arms: oT = 0,
        spread: VT = 0
      } = wT, hT = Zy * Math.cos(rT) - Iy * Math.sin(rT), mT = Zy * Math.sin(rT) + Iy * Math.cos(rT), WT = NT([0, -dT, yT]);
      return {
        LowerBody: {
          timeFraction: TT,
          position: WT,
          rotation: NT([0, 0, 0])
        },
        UpperBody: {
          timeFraction: TT,
          position: WT,
          rotation: NT([rT, 0, YT])
        },
        HeadMesh: {
          timeFraction: TT,
          position: NT([0, hT - Zy - dT, mT - Iy + yT]),
          rotation: NT([rT + xT, 0, YT])
        },
        LegLeftMesh: {
          timeFraction: TT,
          rotation: NT([GT[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: TT,
          rotation: NT([GT[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: TT,
          rotation: NT([oT, 0, VT])
        },
        ArmRightMesh: {
          timeFraction: TT,
          rotation: NT([oT, 0, -VT])
        }
      }
    }

    function Tr(TT, wT, NT) {
      return Cy(Hy, TT, wT, NT, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function wr(TT) {
      return "number" === typeof TT ? [TT, TT] : TT
    }

    function Nr(TT, wT, NT) {
      const {
        rise: dT = 0,
        shift: yT = 0,
        torso: rT = 0,
        twist: xT = 0,
        tilt: YT = 0,
        nod: GT = 0,
        cock: oT = 0,
        arms: VT = 0,
        spread: hT = 0
      } = wT, [mT, WT] = wr(VT), [BT, FT] = wr(hT);
      return {
        TorsoNode: {
          timeFraction: TT,
          position: NT([0, dT, yT]),
          rotation: NT([rT, xT, YT])
        },
        HeadMesh: {
          timeFraction: TT,
          rotation: NT([GT, 0, oT])
        },
        ArmLeftMesh: {
          timeFraction: TT,
          rotation: NT([mT, 0, BT])
        },
        ArmRightMesh: {
          timeFraction: TT,
          rotation: NT([WT, 0, -FT])
        }
      }
    }
    const dr = [1.0625, -1, 0];

    function yr(TT) {
      return "number" === typeof TT ? [TT, TT] : TT
    }

    function rr(TT, wT, NT) {
      const {
        drop: dT = 0,
        shift: yT = 0,
        torso: rT = 0,
        tilt: xT = 0,
        nod: YT = 0,
        cock: GT = 0,
        legs: oT = [0, 0],
        arms: VT = 0,
        spread: hT = 0
      } = wT, [mT, WT] = yr(VT), [BT, FT] = yr(hT), RT = -rT, ST = -xT, [AT, DT, MT] = function(TT, wT) {
        const [NT, dT, yT] = [-dr[0], dr[1], -dr[2]], rT = NT * Math.cos(wT) - dT * Math.sin(wT), xT = NT * Math.sin(wT) + dT * Math.cos(wT);
        return [rT - NT, -(xT * Math.cos(TT) - yT * Math.sin(TT) - dT), xT * Math.sin(TT) + yT * Math.cos(TT) - yT]
      }(RT, ST), uT = NT([0, -dT, yT]);
      return {
        TorsoNode: {
          timeFraction: TT,
          position: NT([AT, DT - dT, MT + yT]),
          rotation: NT([RT, 0, ST])
        },
        HeadMesh: {
          timeFraction: TT,
          rotation: NT([-YT, 0, -GT])
        },
        ArmLeftMesh: {
          timeFraction: TT,
          rotation: NT([-mT, 0, -BT])
        },
        ArmRightMesh: {
          timeFraction: TT,
          rotation: NT([-WT, 0, FT])
        },
        LegLeftMesh: {
          timeFraction: TT,
          position: uT,
          rotation: NT([-oT[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: TT,
          position: uT,
          rotation: NT([-oT[1], 0, 0])
        }
      }
    }
    var xr = NT(40161),
      Yr = NT(43252),
      Gr = NT(40156);

    function or(TT, wT, NT) {
      var dT, yT;
      const rT = function() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return TT + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - TT) * NT
        },
        [xT, YT] = null !== (dT = TT.legs) && void 0 !== dT ? dT : [0, 0],
        [GT, oT] = null !== (yT = wT.legs) && void 0 !== yT ? yT : [0, 0];
      return {
        drop: rT(TT.drop, wT.drop),
        shift: rT(TT.shift, wT.shift),
        torso: rT(TT.torso, wT.torso),
        nod: rT(TT.nod, wT.nod),
        tilt: rT(TT.tilt, wT.tilt),
        legs: [rT(xT, GT), rT(YT, oT)],
        arms: rT(TT.arms, wT.arms),
        spread: rT(TT.spread, wT.spread)
      }
    }
    const Vr = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      hr = Tr(4400, !0, [
        [0, Vr],
        [.16, {
          ...Vr,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, Vr],
        [.44, {
          ...Vr,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, or(Vr, ty, .7)],
        [.66, or(Vr, ty, .78)],
        [.74, or(Vr, Qy, .65)],
        [.86, {
          ...Vr,
          drop: .14
        }],
        [1, Vr]
      ], "catmull-rom-spline"),
      mr = {
        ...Vr,
        drop: .14,
        torso: .3,
        spread: .4
      },
      Wr = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      Br = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      Fr = {
        caveGolem: hr,
        magmaGolem: Tr(3600, !0, [
          [0, mr],
          [.12, {
            ...mr,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...mr,
            tilt: -.08
          }],
          [.4, {
            ...mr,
            tilt: .06,
            drop: .11
          }],
          [.52, or(mr, ty, .9)],
          [.62, or(mr, Qy, .8)],
          [.7, or(mr, Qy, .45)],
          [.78, or(mr, Qy, .85)],
          [.9, {
            ...mr,
            drop: .17
          }],
          [1, mr]
        ], "catmull-rom-spline"),
        frostWraith: function(TT, wT, NT) {
          return Cy(Nr, TT, wT, NT, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, Wr],
          [.14, {
            ...Wr,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...Wr,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...Wr,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...Wr,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...Wr,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...Wr,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...Wr,
            rise: .16,
            tilt: -.04
          }],
          [1, Wr]
        ], "catmull-rom-spline"),
        tikiTerror: function(TT, wT, NT) {
          return Cy(rr, TT, wT, NT, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, Br],
          [.16, {
            ...Br,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, Br],
          [.44, {
            ...Br,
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
            ...Br,
            drop: .1
          }],
          [1, Br]
        ], "catmull-rom-spline")
      },
      Rr = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      Sr = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      Ar = Object.fromEntries(Object.entries(Fr).map((TT => {
        let [wT, NT] = TT;
        return [wT, (0, Gr.d)((0, xr.e)(NT), wT)]
      })));

    function Dr(TT) {
      const wT = function(TT) {
        var wT;
        const NT = (0, Yr.e)(TT).poseRig;
        return null !== (wT = Sr[TT]) && void 0 !== wT ? wT : void 0 === NT ? null : Rr[NT]
      }(TT);
      return null === wT ? null : Ar[wT]
    }

    function Mr(TT) {
      return {
        "--difficulty-colour": TT
      }
    }
    const ur = (0, XT.lazy)((() => (0, Oy.c)(NT.e(269).then((() => NT(66675))), (TT => TT.MobPreview))));

    function fr(TT) {
      var wT, NT, dT;
      let {
        picker: yT,
        controller: rT
      } = TT;
      const {
        t: xT
      } = (0, Wy.G)(), YT = ly(), {
        page: GT
      } = yT;
      return (0, Fy.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: YT,
        onKeyDown: TT => {
          "ArrowLeft" === TT.key ? (TT.preventDefault(), TT.stopPropagation(), rT.previous()) : "ArrowRight" === TT.key ? (TT.preventDefault(), TT.stopPropagation(), rT.next()) : Uy(TT)
        },
        style: Mr(GT.colour),
        children: [(0, Fy.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, Fy.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: yT.dungeonName
          }), (0, Fy.jsx)(Xy.k, {
            padIgnore: !0,
            onClick: rT.dismiss
          })]
        }), (0, Fy.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, Fy.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, Fy.jsx)(Xy.f, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !yT.canPrevious,
              onClick: rT.previous,
              children: (0, Fy.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, Fy.jsx)(Jy.d, {
                  name: "angle-up"
                })
              })
            }), (0, Fy.jsxs)("div", {
              className: xy()("SkyblockBossPickerBoss", {
                Locked: !GT.unlocked
              }),
              children: [null !== GT.bossMobType && (0, Fy.jsx)(XT.Suspense, {
                fallback: (0, Fy.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, Fy.jsx)(ur, {
                  className: "SkyblockBossPickerModel",
                  mobType: GT.bossMobType,
                  variation: GT.bossMobVariation,
                  animation: null !== (wT = Dr(GT.bossMobType)) && void 0 !== wT ? wT : void 0
                })
              }), null === GT.bossMobType && (0, Fy.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, Fy.jsx)(Xy.f, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !yT.canNext,
              onClick: rT.next,
              children: (0, Fy.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, Fy.jsx)(Jy.d, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, Fy.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, Fy.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [GT.beaten && (0, Fy.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), GT.label]
            }), (0, Fy.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (NT = GT.bossName) && void 0 !== NT ? NT : "???"
            }), (0, Fy.jsxs)("span", {
              className: xy()("SkyblockBossPickerRecord", {
                Locked: null !== GT.lockedHint
              }),
              children: [null !== GT.lockedHintHighlight && (0, Fy.jsxs)(Fy.Fragment, {
                children: [GT.lockedHintHighlight.before, (0, Fy.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: Mr(GT.lockedHintHighlight.colour),
                  children: [null !== GT.lockedHintHighlight.icon && (0, Fy.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, Fy.jsx)(Vy.b, {
                      itemName: GT.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), GT.lockedHintHighlight.name]
                }), GT.lockedHintHighlight.after]
              }), null === GT.lockedHintHighlight && (null !== (dT = GT.lockedHint) && void 0 !== dT ? dT : GT.summary)]
            })]
          }), (0, Fy.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: yT.pages.map((TT => (0, Fy.jsx)("span", {
              className: xy()("SkyblockBossPickerDot", {
                Current: TT.current,
                Locked: !TT.unlocked
              }),
              style: Mr(TT.colour)
            }, TT.difficulty)))
          }), (0, Fy.jsx)(Xy.r, {
            className: "SkyblockBossPickerFight",
            disabled: !GT.unlocked,
            onClick: rT.enter,
            children: xT("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function kr(TT) {
      let {
        dungeon: wT,
        select: NT
      } = TT;
      return (0, Fy.jsxs)(Xy.f, {
        className: xy()("SkyblockDungeonCard", {
          Selected: wT.selected
        }),
        onClick: () => {
          NT(wT.id)
        },
        children: [(0, Fy.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, Fy.jsx)("strong", {
            children: wT.name
          }), (0, Fy.jsx)("span", {
            children: wT.beatenSummary
          })]
        }), (0, Fy.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: wT.difficulties.map((TT => (0, Fy.jsxs)("span", {
            className: xy()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: TT.beaten
            }),
            style: Mr(TT.colour),
            title: TT.summary,
            children: [TT.beaten && (0, Fy.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), TT.label]
          }, TT.difficulty)))
        })]
      })
    }

    function Xr(TT) {
      let {
        controller: wT
      } = TT;
      const NT = (0, By.j)(Qw, wT.getSnapshot()),
        {
          t: dT
        } = (0, Wy.G)(),
        yT = ly();
      return NT.enabled ? (0, Fy.jsxs)(ky.e, {
        show: NT.open,
        close: wT.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [NT.picker && (0, Fy.jsx)(fr, {
          picker: NT.picker,
          controller: wT
        }), !NT.picker && (0, Fy.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: yT,
          onKeyDown: Uy,
          children: [(0, Fy.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Fy.jsxs)("div", {
              children: [(0, Fy.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: dT("skyblockGame:dungeons")
              }), (0, Fy.jsx)("p", {
                children: dT("skyblockGame:dungeonsIntro")
              })]
            }), (0, Fy.jsx)(Xy.k, {
              padIgnore: !0,
              onClick: wT.dismiss
            })]
          }), (0, Fy.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, Fy.jsx)("div", {
              className: "SkyblockDungeonList",
              children: NT.dungeons.map((TT => (0, Fy.jsx)(kr, {
                dungeon: TT,
                select: wT.select
              }, TT.id)))
            }), NT.detail && (0, Fy.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, Fy.jsx)("h3", {
                children: NT.detail.name
              }), (0, Fy.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: NT.detail.difficulties.map((TT => (0, Fy.jsxs)("li", {
                  className: xy()("SkyblockDungeonRecord", {
                    Beaten: TT.beaten
                  }),
                  children: [(0, Fy.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: Mr(TT.colour),
                    children: [TT.beaten && (0, Fy.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), TT.label]
                  }), (0, Fy.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: TT.summary
                  })]
                }, TT.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function Ur(TT) {
      let {
        collection: wT,
        select: NT
      } = TT;
      return (0, Fy.jsxs)(Xy.f, {
        className: xy()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: wT.selected,
          Locked: wT.locked
        }),
        ariaPressed: wT.selected,
        onClick: () => {
          NT(wT.id)
        },
        children: [(0, Fy.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, Fy.jsx)(Vy.b, {
            itemName: wT.icon,
            amount: 0
          })
        }), (0, Fy.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, Fy.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, Fy.jsx)("strong", {
              children: wT.name
            }), (0, Fy.jsx)("span", {
              children: wT.tier
            })]
          }), (0, Fy.jsx)(by, {
            percent: wT.percent,
            label: `${wT.name}: ${wT.progress}`
          }), (0, Fy.jsx)("span", {
            className: "SkyblockSkillXp",
            children: wT.progress
          })]
        })]
      })
    }

    function lr(TT) {
      let {
        collection: wT
      } = TT;
      const {
        t: NT
      } = (0, Wy.G)();
      return (0, Fy.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, Fy.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, Fy.jsx)(Vy.b, {
            itemName: wT.icon,
            amount: 0
          })
        }), (0, Fy.jsx)("h3", {
          children: wT.name
        }), (0, Fy.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: wT.tier
        }), (0, Fy.jsx)("p", {
          children: wT.locked ? NT("skyblockGame:collectionLocked") : wT.count
        }), null !== wT.nextReward && (0, Fy.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, Fy.jsx)("strong", {
            children: NT("skyblockGame:collectionNextReward")
          }), (0, Fy.jsx)("span", {
            children: wT.nextReward
          })]
        }), (0, Fy.jsx)(by, {
          percent: wT.percent,
          label: wT.progress
        }), (0, Fy.jsx)("p", {
          children: wT.progress
        })]
      })
    }

    function br(TT) {
      let {
        controller: wT
      } = TT;
      const NT = (0, By.j)(DN, wT.getSnapshot()),
        {
          t: dT
        } = (0, Wy.G)(),
        yT = ly();
      return NT.enabled ? (0, Fy.jsx)(ky.e, {
        show: NT.open,
        close: wT.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Fy.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: yT,
          onKeyDown: Uy,
          children: [(0, Fy.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Fy.jsxs)("div", {
              children: [(0, Fy.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: dT("skyblockGame:collections")
              }), (0, Fy.jsxs)("p", {
                children: [dT("skyblockGame:collectionsIntro"), " ", NT.tiersUnlocked]
              })]
            }), (0, Fy.jsx)(Xy.k, {
              padIgnore: !0,
              onClick: wT.dismiss
            })]
          }), (0, Fy.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: NT.categories.map((TT => (0, Fy.jsxs)(Xy.f, {
              className: xy()("SkyblockCollectionCategory", {
                Selected: TT.selected
              }),
              ariaPressed: TT.selected,
              padTabSelected: TT.selected,
              onClick: () => {
                wT.selectCategory(TT.id)
              },
              children: [(0, Fy.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, Fy.jsx)(Vy.b, {
                  itemName: TT.icon,
                  amount: 0
                })
              }), (0, Fy.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, Fy.jsx)("strong", {
                  children: TT.label
                }), (0, Fy.jsx)("span", {
                  children: TT.tiers
                })]
              })]
            }, TT.id)))
          }), (0, Fy.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, Fy.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: NT.collections.map((TT => (0, Fy.jsx)(Ur, {
                collection: TT,
                select: wT.select
              }, TT.id)))
            }), NT.detail && (0, Fy.jsx)(lr, {
              collection: NT.detail
            })]
          })]
        })
      }) : null
    }
    const gr = ["completed", "active", "available", "locked"],
      er = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function Lr(TT) {
      let {
        controller: wT
      } = TT;
      const NT = (0, By.j)(EN, wT.getSnapshot()),
        {
          t: dT
        } = (0, Wy.G)(),
        yT = ly();
      return NT.enabled ? (0, Fy.jsx)(ky.e, {
        show: NT.open,
        close: wT.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Fy.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: yT,
          onKeyDown: Uy,
          children: [(0, Fy.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Fy.jsxs)("div", {
              children: [(0, Fy.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: dT("skyblockDevQuests:title")
              }), (0, Fy.jsx)("p", {
                children: dT("skyblockDevQuests:intro")
              })]
            }), (0, Fy.jsx)(Xy.k, {
              onClick: wT.dismiss
            })]
          }), (0, Fy.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [gr.map((TT => (0, Fy.jsx)("span", {
              className: xy()("SkyblockQuestGraphLegendState", TT),
              children: dT(`skyblockDevQuests:state_${TT}`)
            }, TT))), er.map((TT => (0, Fy.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, Fy.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, Fy.jsx)("line", {
                  className: xy()("SkyblockQuestGraphEdge", TT),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), dT(`skyblockDevQuests:edge_${TT}`)]
            }, TT)))]
          }), (0, Fy.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, Fy.jsxs)("div", {
              className: xy()("SkyblockQuestGraphCanvas", {
                Planning: NT.planning
              }),
              style: {
                width: NT.width,
                height: NT.height
              },
              children: [(0, Fy.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: NT.width,
                height: NT.height,
                "aria-hidden": "true",
                children: [(0, Fy.jsx)("defs", {
                  children: (0, Fy.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, Fy.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), NT.edges.map((TT => (0, Fy.jsx)("path", {
                  className: xy()("SkyblockQuestGraphEdge", TT.kind, {
                    InPlan: TT.inPlan
                  }),
                  d: TT.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, TT.key)))]
              }), NT.nodes.map((TT => (0, Fy.jsxs)("button", {
                type: "button",
                className: xy()("SkyblockQuestGraphNode", TT.state, {
                  InPlan: TT.inPlan,
                  Hovered: TT.hovered
                }),
                style: {
                  left: TT.left,
                  top: TT.top,
                  width: 190,
                  height: 52
                },
                title: TT.id,
                onMouseEnter: () => {
                  wT.hover(TT.id)
                },
                onMouseLeave: () => {
                  wT.hover(null)
                },
                onFocus: () => {
                  wT.hover(TT.id)
                },
                onBlur: () => {
                  wT.hover(null)
                },
                onClick: () => {
                  wT.jump(TT.id)
                },
                children: [(0, Fy.jsx)("strong", {
                  children: TT.name
                }), (0, Fy.jsx)("span", {
                  children: TT.detail
                })]
              }, TT.id)))]
            })
          })]
        })
      }) : null
    }
    const Er = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      ir = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${JN}ms`,
        "--forge-duration": "2150ms"
      },
      cr = Array.from({
        length: 18
      }, ((TT, wT) => ({
        "--ember-left": `${(4+92*(.618034*wT%1)).toFixed(1)}%`,
        "--ember-size": 3 + wT % 3 * 2 + "px",
        "--ember-drift": 14 * (wT % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*wT%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*wT%8).toFixed(2)}s`
      })));

    function Kr(TT) {
      if (TT.style.removeProperty("--part-size"), null === TT.parentElement || "wrap" === getComputedStyle(TT.parentElement).flexWrap) return;
      const wT = [...TT.children],
        NT = getComputedStyle(TT),
        dT = parseFloat(NT.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        yT = (TT.clientHeight - parseFloat(NT.rowGap) * (wT.length - 1)) / wT.length,
        rT = wT.map((TT => {
          const wT = getComputedStyle(TT),
            NT = TT.querySelector("h3"),
            rT = TT.querySelector(".SkyblockForgeParts");
          if (null === NT || null === rT) return dT;
          const xT = yT - parseFloat(wT.paddingTop) - parseFloat(wT.paddingBottom) - NT.offsetHeight - parseFloat(getComputedStyle(NT).marginBottom),
            YT = parseFloat(getComputedStyle(rT).columnGap),
            GT = rT.children.length;
          let oT = 0;
          for (let dT = 1; dT <= GT; dT++) {
            const TT = Math.ceil(GT / dT);
            oT = Math.max(oT, Math.min((rT.clientWidth - YT * (dT - 1)) / dT, (xT - YT * (TT - 1)) / TT))
          }
          return oT
        }));
      TT.style.setProperty("--part-size", `${Math.floor(Math.max(dT,Math.min(...rT)))}px`)
    }

    function jr(TT) {
      var wT, NT, dT, yT, rT;
      let {
        controller: xT
      } = TT;
      const YT = (0, By.j)(HN, xT.getSnapshot()),
        {
          t: GT
        } = (0, Wy.G)(),
        oT = ly(),
        VT = function() {
          const TT = (0, XT.useRef)(null),
            wT = (0, XT.useRef)(null);
          return (0, XT.useLayoutEffect)((() => {
            null !== TT.current && Kr(TT.current)
          })), (0, XT.useCallback)((NT => {
            var dT;
            null === (dT = wT.current) || void 0 === dT || dT.disconnect(), wT.current = null, TT.current = NT, null !== NT && (wT.current = new ResizeObserver((() => {
              Kr(NT)
            })), wT.current.observe(NT))
          }), [])
        }(),
        hT = function(TT) {
          const wT = (0, XT.useRef)(null);
          return (0, XT.useLayoutEffect)((() => {
            const TT = wT.current;
            if (null !== TT) {
              TT.style.removeProperty("font-size");
              for (let wT = 1.7; wT > 1.1 && TT.scrollWidth > TT.clientWidth; wT -= .1) TT.style.fontSize = wT - .1 + "rem"
            }
          }), [TT]), (0, XT.useCallback)((TT => {
            wT.current = TT
          }), [])
        }(null === (wT = YT.preview) || void 0 === wT ? void 0 : wT.name),
        WT = (0, XT.useRef)(null),
        BT = (0, XT.useRef)({}),
        FT = YT.forging,
        RT = null !== (NT = null === FT || void 0 === FT ? void 0 : FT.preview.tier) && void 0 !== NT ? NT : 0,
        ST = null !== (dT = null === FT || void 0 === FT ? void 0 : FT.preview.named) && void 0 !== dT && dT,
        AT = (0, XT.useMemo)((() => {
          return null === FT ? null : {
            flames: (TT = RT, wT = ST, Array.from({
              length: 26 + 6 * TT + (wT ? 20 : 0)
            }, ((TT, wT) => {
              const NT = wT < 6,
                dT = Math.random() * Math.PI * 2,
                yT = NT ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                rT = Math.cos(dT) * yT,
                xT = Math.sin(dT) * yT - 2 - 3 * Math.random(),
                YT = Math.random(),
                [GT, oT, VT] = NT ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : YT < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : YT < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [YT < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": GT,
                "--x0": `${(.15*rT).toFixed(2)}rem`,
                "--y0": `${(.15*xT).toFixed(2)}rem`,
                "--x": `${rT.toFixed(2)}rem`,
                "--y": `${xT.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${oT.toFixed(2)}rem`,
                "--duration": `${Math.round(VT)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: ZN(RT, ST)
          };
          var TT, wT
        }), [null === FT || void 0 === FT ? void 0 : FT.id]);
      if (!YT.enabled) return null;
      const DT = YT.preview,
        MT = YT.arriving,
        uT = null !== MT && !MT.sameSword,
        fT = null !== DT && (0, Fy.jsx)(Vy.b, {
          itemName: DT.baseSword,
          amount: 0,
          enchantmentTier: DT.enchantmentTier
        });
      return (0, Fy.jsx)(ky.e, {
        show: YT.open,
        close: xT.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Fy.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: oT,
          onKeyDown: Uy,
          children: [(0, Fy.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: cr.map(((TT, wT) => (0, Fy.jsx)("span", {
              style: TT
            }, wT)))
          }), (0, Fy.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Fy.jsxs)("div", {
              children: [(0, Fy.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: GT("skyblockGame:forgeTitle")
              }), (0, Fy.jsx)("p", {
                children: GT("skyblockGame:forgeIntro")
              })]
            }), (0, Fy.jsx)(Xy.k, {
              onClick: xT.dismiss
            })]
          }), (0, Fy.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, Fy.jsx)("div", {
              ref: VT,
              className: xy()("SkyblockForgeSlots", {
                Locked: null !== FT
              }),
              children: YT.slots.map((TT => (0, Fy.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, Fy.jsx)("h3", {
                  children: TT.label
                }), (0, Fy.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: TT.parts.map((wT => (0, Fy.jsx)("button", {
                    type: "button",
                    className: xy()("SkyblockForgePart", {
                      Selected: wT.selected,
                      Missing: wT.placeholder
                    }),
                    disabled: wT.placeholder,
                    title: wT.placeholder ? GT("skyblockGame:forgePickParts") : wT.itemName,
                    "aria-pressed": wT.selected,
                    onClick: () => {
                      xT.select(TT.kind, wT.material)
                    },
                    children: (0, Fy.jsx)(Vy.b, {
                      itemName: wT.itemName,
                      amount: wT.owned
                    })
                  }, wT.material)))
                })]
              }, TT.kind)))
            }), (0, Fy.jsxs)("div", {
              className: xy()("SkyblockForgeAnvil", {
                Named: null === DT || void 0 === DT ? void 0 : DT.named
              }),
              style: {
                "--tier": null === DT ? "transparent" : mT.xb[DT.enchantmentTier]
              },
              children: [(0, Fy.jsxs)("div", {
                className: xy()("SkyblockForgeAltar", {
                  Forging: null !== FT
                }),
                style: null === FT ? void 0 : ir,
                children: [(0, Fy.jsxs)("div", {
                  className: xy()("SkyblockForgeMount", {
                    Arrive: null !== MT
                  }),
                  children: [null === DT && (0, Fy.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, Fy.jsx)(Vy.b, {
                      itemName: YT.unformedSword,
                      amount: 0
                    })
                  }), null !== DT && (0, Fy.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== DT && null === FT && (0, Fy.jsx)("div", {
                    ref: WT,
                    className: "SkyblockForgeFloat",
                    children: (0, Fy.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: fT
                    })
                  }), null !== DT && (0, Fy.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: CN.map(((TT, wT) => (0, Fy.jsx)("span", {
                      className: xy()({
                        Rune: "" !== TT.rune
                      }),
                      style: TT.style,
                      children: TT.rune
                    }, wT)))
                  }), null !== FT && null !== AT && (0, Fy.jsxs)(Fy.Fragment, {
                    children: [(0, Fy.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, Fy.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: AT.flames.map(((TT, wT) => (0, Fy.jsx)("span", {
                        style: TT
                      }, wT)))
                    }), (0, Fy.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: BT.current,
                      children: (0, Fy.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: fT
                      })
                    }), (0, Fy.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, Fy.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (RT >= 4 || ST) && (0, Fy.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, Fy.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: AT.sparks.map(((TT, wT) => (0, Fy.jsx)("span", {
                        style: TT
                      }, wT)))
                    }), (0, Fy.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, Fy.jsx)("p", {
                  className: xy()("SkyblockForgeStatus", null === (yT = YT.status) || void 0 === yT ? void 0 : yT.tone),
                  children: null === (rT = YT.status) || void 0 === rT ? void 0 : rT.text
                })]
              }), null === DT && (0, Fy.jsx)("p", {
                className: xy()("SkyblockForgeName Waiting", {
                  ArriveText: uT
                }),
                children: GT(YT.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== DT && (0, Fy.jsx)("h3", {
                ref: hT,
                className: xy()("SkyblockForgeName", {
                  ArriveText: uT
                }),
                title: DT.name,
                children: DT.name
              }), (null === DT || void 0 === DT ? void 0 : DT.named) && (0, Fy.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: GT("skyblockGame:forgeSecret")
              }), (0, Fy.jsxs)(Xy.r, {
                className: "SkyblockForgeButton",
                disabled: !YT.canForge,
                title: null === DT ? void 0 : GT("skyblockGame:forgeCoalOwned", {
                  owned: String(YT.coalOwned)
                }),
                onClick: () => {
                  BT.current = function(TT) {
                    const wT = null === TT ? "none" : getComputedStyle(TT).transform,
                      NT = new DOMMatrixReadOnly("none" === wT ? void 0 : wT);
                    return {
                      "--settle-y": `${NT.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(NT.b,NT.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(WT.current), QN(), xT.forge(!(0, iw.c)())
                },
                children: [GT("skyblockGame:forgeButton"), null !== DT && (0, Fy.jsxs)("span", {
                  className: xy()("SkyblockForgeCost", {
                    Short: DT.coalShort
                  }),
                  children: [(0, Fy.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, Fy.jsx)(Vy.b, {
                      itemName: PN.b,
                      amount: 0
                    })
                  }), DT.coalCost]
                })]
              })]
            }), (0, Fy.jsxs)("div", {
              className: xy()("SkyblockForgeDetails", {
                Named: null === DT || void 0 === DT ? void 0 : DT.named
              }),
              children: [(0, Fy.jsx)("p", {
                className: xy()("SkyblockForgeLore", {
                  ArriveText: uT
                }),
                title: null === DT || void 0 === DT ? void 0 : DT.lore,
                children: null === DT || void 0 === DT ? void 0 : DT.lore
              }), (0, Fy.jsxs)("dl", {
                className: xy()("SkyblockForgeStats", {
                  ArriveText: uT
                }),
                children: [null === DT && Er.map((TT => (0, Fy.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, Fy.jsx)("dt", {
                    children: GT(TT)
                  }), (0, Fy.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, TT))), null === DT || void 0 === DT ? void 0 : DT.stats.map((TT => (0, Fy.jsxs)("div", {
                  className: xy()("SkyblockForgeStat", {
                    Better: TT.better
                  }),
                  children: [(0, Fy.jsx)("dt", {
                    children: TT.label
                  }), (0, Fy.jsx)("dd", {
                    children: TT.value
                  })]
                }, TT.label)))]
              }), (0, Fy.jsx)("ul", {
                className: xy()("SkyblockForgeEffects", {
                  ArriveText: uT
                }),
                children: null === DT || void 0 === DT ? void 0 : DT.effects.map((TT => (0, Fy.jsx)("li", {
                  children: TT
                }, TT)))
              })]
            })]
          })]
        })
      })
    }
    var Pr = NT(64581);

    function qr(TT) {
      let {
        itemName: wT,
        amount: NT,
        owned: dT
      } = TT;
      return (0, Fy.jsxs)("span", {
        className: xy()("SmugglerPackPrice", {
          Short: NT > dT
        }),
        children: [(0, Fy.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, Fy.jsx)(Vy.b, {
            itemName: wT,
            amount: 0
          })
        }), (0, Fy.jsx)("span", {
          children: (0, my.f)(NT)
        })]
      })
    }

    function zr(TT, wT) {
      return wT.justBought ? TT.justBought : wT.soldOut ? TT.soldOut : TT.buy
    }

    function sr(TT) {
      let {
        keys: wT,
        deal: NT,
        pending: dT,
        boughtCount: yT,
        onBuy: rT
      } = TT;
      const {
        t: xT
      } = (0, Wy.G)(), YT = function(TT) {
        return TT.prices.every((TT => {
          let {
            amount: wT,
            owned: NT
          } = TT;
          return wT <= NT
        }))
      }(NT);
      return (0, Fy.jsxs)("div", {
        className: xy()("SmugglerPackPocket", {
          Bought: NT.justBought,
          Unaffordable: !YT,
          SoldOut: NT.soldOut && !NT.justBought
        }),
        children: [(0, Fy.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, Fy.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, Fy.jsx)(Vy.b, {
            itemName: NT.itemName,
            amount: 0,
            enchantmentTier: NT.enchantmentTier
          }), NT.amount > 1 && (0, Fy.jsx)("span", {
            className: "SmugglerPackAmount",
            children: xT(wT.amount, {
              amount: NT.amount
            })
          })]
        }), (0, Fy.jsx)("h3", {
          children: NT.displayName
        }), (0, Fy.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, Fy.jsx)("div", {
            className: "SmugglerPackPrices",
            children: NT.prices.map((TT => (0, Fy.jsx)(qr, {
              ...TT
            }, TT.itemName)))
          }), (0, Fy.jsx)(Xy.f, {
            className: "SmugglerPackBuy",
            disabled: NT.soldOut || !YT || dT,
            onClick: () => {
              rT(NT.slot)
            },
            children: xT(zr(wT, NT))
          })]
        })]
      }, NT.justBought ? yT : 0)
    }

    function ar(TT) {
      let {
        keys: wT,
        open: NT,
        onDismiss: dT,
        wallet: yT,
        deals: rT,
        rotatesAtMs: xT,
        status: YT,
        pending: GT,
        boughtCount: oT,
        onBuy: VT,
        panelRef: hT,
        onKeyDown: mT
      } = TT;
      const {
        t: WT
      } = (0, Wy.G)(), BT = (0, Pr.e)(wT, xT, NT);
      return (0, Fy.jsx)(ky.e, {
        show: NT,
        close: dT,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, Fy.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: hT,
          onKeyDown: mT,
          children: [(0, Fy.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, Fy.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, Fy.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, Fy.jsxs)("div", {
              children: [(0, Fy.jsx)("h2", {
                id: "smugglerPackTitle",
                children: WT(wT.title)
              }), (0, Fy.jsx)("p", {
                children: WT(wT.intro)
              })]
            }), (0, Fy.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, Fy.jsx)("div", {
                className: "SmugglerPackWallet",
                children: yT.map((TT => {
                  let {
                    itemName: wT,
                    amount: NT
                  } = TT;
                  return (0, Fy.jsx)(qr, {
                    itemName: wT,
                    amount: NT,
                    owned: NT
                  }, wT)
                }))
              }), (0, Fy.jsx)(Xy.k, {
                onClick: dT
              })]
            })]
          }), (0, Fy.jsx)("div", {
            className: "SmugglerPackPockets",
            children: rT.map((TT => (0, Fy.jsx)(sr, {
              keys: wT,
              deal: TT,
              pending: GT,
              boughtCount: oT,
              onBuy: VT
            }, TT.slot)))
          }), (0, Fy.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, Fy.jsx)("span", {
              className: "SmugglerPackRotates",
              children: BT
            }), null !== YT && (0, Fy.jsx)("span", {
              className: xy()("SmugglerPackStatus", YT.tone),
              children: YT.text
            })]
          })]
        })
      })
    }
    const pr = "Doom Rivet",
      nr = "Doom Crest",
      vr = {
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

    function Jr(TT) {
      let {
        controller: wT
      } = TT;
      const NT = (0, By.j)(Nd, wT.getSnapshot()),
        dT = ly();
      return NT.enabled ? (0, Fy.jsx)(ar, {
        keys: vr,
        open: NT.open,
        onDismiss: wT.dismiss,
        wallet: [{
          itemName: pr,
          amount: NT.rivetsOwned
        }, {
          itemName: nr,
          amount: NT.crestsOwned
        }],
        deals: NT.deals.map((TT => ({
          ...TT,
          prices: [{
            itemName: pr,
            amount: TT.rivets,
            owned: NT.rivetsOwned
          }, {
            itemName: nr,
            amount: TT.crests,
            owned: NT.crestsOwned
          }].filter((TT => {
            let {
              amount: wT
            } = TT;
            return wT > 0
          }))
        }))),
        rotatesAtMs: NT.rotatesAtMs,
        status: NT.status,
        pending: NT.pending,
        boughtCount: NT.boughtCount,
        onBuy: wT.buy,
        panelRef: dT,
        onKeyDown: Uy
      }) : null
    }

    function Or(TT) {
      let {
        phase: wT,
        className: NT
      } = TT;
      return (0, Fy.jsx)("span", {
        className: xy()("SkyblockMoon", `Moon-${wT}`, NT),
        "aria-hidden": "true"
      })
    }

    function Cr(TT) {
      let {
        controller: wT
      } = TT;
      const NT = (0, By.j)(rd, wT.getSnapshot()),
        {
          t: dT
        } = (0, Wy.G)();
      return NT.enabled ? (0, Fy.jsx)(Gy.g, {
        placement: "statBars",
        children: (0, Fy.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: xy()("SkyblockPassageChip", NT.open && "Open"),
          "aria-label": dT("skyblockGame:passageChipLabel", {
            phase: NT.phaseName
          }),
          title: dT("skyblockGame:passageChipLabel", {
            phase: NT.phaseName
          }),
          onMouseDown: TT => {
            TT.preventDefault()
          },
          onClick: wT.toggle,
          children: (0, Fy.jsx)(Or, {
            phase: NT.phase
          }, NT.phase)
        })
      }) : null
    }

    function Zr(TT) {
      let {
        fish: wT
      } = TT;
      return (0, Fy.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, Fy.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, Fy.jsx)(Vy.b, {
            itemName: wT.itemName,
            amount: 0
          })
        }), (0, Fy.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, Fy.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: wT.displayName
          }), (0, Fy.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: wT.where
          })]
        })]
      })
    }

    function Ir(TT) {
      let {
        controller: wT
      } = TT;
      const NT = (0, By.j)(rd, wT.getSnapshot()),
        {
          t: dT
        } = (0, Wy.G)(),
        yT = ly();
      return NT.enabled ? (0, Fy.jsx)(ky.e, {
        show: NT.open,
        close: wT.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Fy.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: yT,
          onKeyDown: Uy,
          children: [(0, Fy.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, Fy.jsx)(Or, {
              phase: NT.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, Fy.jsxs)("div", {
              children: [(0, Fy.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: dT("skyblockGame:passageTitle")
              }), (0, Fy.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: NT.phaseName
              })]
            }), (0, Fy.jsx)(Xy.k, {
              padIgnore: !0,
              onClick: wT.dismiss
            })]
          }), (0, Fy.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: dT("skyblockGame:passageIntro")
          }), (0, Fy.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, Fy.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, Fy.jsx)("h3", {
                children: dT("skyblockGame:passageVisiting")
              }), (0, Fy.jsx)("ul", {
                className: "SkyblockPassageList",
                children: NT.visitors.map((TT => (0, Fy.jsx)(Zr, {
                  fish: TT
                }, TT.itemName)))
              })]
            }), (0, Fy.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== NT.resting && (0, Fy.jsxs)(Fy.Fragment, {
                children: [(0, Fy.jsx)("h3", {
                  children: dT("skyblockGame:passageResting")
                }), (0, Fy.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, Fy.jsx)(Zr, {
                    fish: NT.resting
                  })
                })]
              }), (0, Fy.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, Fy.jsx)(Or, {
                  phase: NT.nextPhase
                }), (0, Fy.jsx)("span", {
                  children: NT.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function tr() {
      return (0, Fy.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((TT => (0, Fy.jsx)("i", {
          style: {
            "--sparkle-index": TT
          }
        }, TT)))
      })
    }

    function Qr(TT) {
      var wT;
      let {
        charm: NT,
        view: dT,
        controller: yT
      } = TT;
      const {
        t: rT
      } = (0, Wy.G)(), xT = dT.shop, YT = (null === (wT = dT.sparkle) || void 0 === wT ? void 0 : wT.id) === NT.id;
      return (0, Fy.jsxs)("li", {
        className: xy()("SkyblockLampLightCharm", NT.owned && "Owned", NT.socketed && "Socketed"),
        children: [YT && (0, Fy.jsx)(tr, {}, dT.sparkle.count), (0, Fy.jsx)("h4", {
          children: NT.name
        }), (0, Fy.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: NT.effect
        }), (0, Fy.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: NT.lines.map((TT => (0, Fy.jsxs)("li", {
            className: xy()("SkyblockLampLightOddsLine", "better" === TT.tone ? "Better" : "worse" === TT.tone ? "Worse" : "Same"),
            children: [(0, Fy.jsx)("span", {
              className: "Before",
              children: TT.before
            }), (0, Fy.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, Fy.jsx)("span", {
              className: "After",
              children: TT.after
            })]
          }, TT.label)))
        }), (0, Fy.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: NT.owned ? NT.socketed ? (0, Fy.jsxs)(Fy.Fragment, {
            children: [(0, Fy.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: rT("skyblockGame:lampLightSocketed")
            }), (0, Fy.jsx)(Xy.W, {
              disabled: !dT.canCommand,
              ariaLabel: rT("skyblockGame:lampLightRemoveLabel", {
                charm: NT.name
              }),
              onClick: () => {
                yT.socket(null)
              },
              children: rT("skyblockGame:lampLightRemove")
            })]
          }) : (0, Fy.jsx)(Xy.f, {
            disabled: !dT.canCommand || !xT.heldRod,
            ariaLabel: rT("skyblockGame:lampLightSocketLabel", {
              charm: NT.name
            }),
            onClick: () => {
              yT.socket(NT.id)
            },
            children: rT("skyblockGame:lampLightSocket")
          }) : (0, Fy.jsx)(Xy.f, {
            disabled: !dT.canCommand || !NT.affordable,
            ariaLabel: rT("skyblockGame:lampLightBuyLabel", {
              item: NT.name,
              cost: NT.cost
            }),
            onClick: () => {
              yT.buy(NT.id)
            },
            children: NT.cost
          })
        })]
      })
    }

    function Hr(TT) {
      var wT;
      let {
        tint: NT,
        view: dT,
        controller: yT
      } = TT;
      const {
        t: rT
      } = (0, Wy.G)();
      return (0, Fy.jsxs)("li", {
        className: xy()("SkyblockLampLightTint", NT.wearing && "Wearing"),
        style: {
          "--tint-colour": NT.colour
        },
        children: [(null === (wT = dT.sparkle) || void 0 === wT ? void 0 : wT.id) === NT.id && (0, Fy.jsx)(tr, {}, dT.sparkle.count), (0, Fy.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, Fy.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: NT.name
        }), NT.wearing ? (0, Fy.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: rT("skyblockGame:lampLightWearing")
        }) : (0, Fy.jsx)(Xy.f, {
          disabled: !dT.canCommand || !NT.owned && !NT.affordable,
          ariaLabel: NT.owned ? rT("skyblockGame:lampLightWearLabel", {
            tint: NT.name
          }) : rT("skyblockGame:lampLightBuyLabel", {
            item: NT.name,
            cost: NT.cost
          }),
          onClick: () => {
            NT.owned ? yT.wearTint(NT.id) : yT.buy(NT.id)
          },
          children: NT.owned ? rT("skyblockGame:lampLightWear") : NT.cost
        })]
      })
    }

    function Tx(TT) {
      let {
        controller: wT
      } = TT;
      const NT = (0, By.j)(Ad, wT.getSnapshot()),
        {
          t: dT
        } = (0, Wy.G)(),
        yT = NT.shop;
      return (0, Fy.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, Fy.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, Fy.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: NT.balance
          }), (0, Fy.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": NT.releasing,
            className: xy()("SkyblockLampLightSwitch", NT.releasing && "On"),
            disabled: NT.releasing ? "ready" !== NT.status : !NT.canCommand,
            onClick: () => {
              wT.setRelease(!NT.releasing)
            },
            children: [(0, Fy.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, Fy.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), dT("skyblockGame:lampLightRelease")]
          }), (0, Fy.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: dT("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== NT.notice && (0, Fy.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: NT.notice
        }), null !== yT && (0, Fy.jsxs)(Fy.Fragment, {
          children: [(0, Fy.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, Fy.jsx)("h3", {
              children: dT("skyblockGame:lampLightCharms")
            }), (0, Fy.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: yT.oddsFor
            }), (0, Fy.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((TT => (0, Fy.jsx)("button", {
                type: "button",
                "aria-pressed": NT.situation === TT,
                className: xy()("SkyblockLampLightSituation", NT.situation === TT && "Selected"),
                onClick: () => {
                  wT.setSituation(TT)
                },
                children: dT("open" === TT ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, TT)))
            })]
          }), !yT.heldRod && (0, Fy.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: dT("skyblockGame:lampLightHoldRod")
          }), (0, Fy.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: yT.charms.map((TT => (0, Fy.jsx)(Qr, {
              charm: TT,
              view: NT,
              controller: wT
            }, TT.id)))
          }), (0, Fy.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, Fy.jsx)("h3", {
              children: dT("skyblockGame:lampLightTints")
            })
          }), (0, Fy.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, Fy.jsxs)("li", {
              className: xy()("SkyblockLampLightTint", "Islands", yT.wearingIslandColours && "Wearing"),
              children: [(0, Fy.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, Fy.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: dT("skyblockGame:lampLightIslandColours")
              }), yT.wearingIslandColours ? (0, Fy.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: dT("skyblockGame:lampLightWearing")
              }) : (0, Fy.jsx)(Xy.f, {
                disabled: !NT.canCommand,
                ariaLabel: dT("skyblockGame:lampLightWearLabel", {
                  tint: dT("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  wT.wearTint(null)
                },
                children: dT("skyblockGame:lampLightWear")
              })]
            }), yT.tints.map((TT => (0, Fy.jsx)(Hr, {
              tint: TT,
              view: NT,
              controller: wT
            }, TT.id)))]
          })]
        })]
      })
    }

    function wx(TT) {
      let {
        controller: wT
      } = TT;
      const NT = (0, By.j)(Ad, wT.getSnapshot()),
        {
          t: dT
        } = (0, Wy.G)();
      return NT.releasing ? (0, Fy.jsx)(Gy.g, {
        children: (0, Fy.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            wT.setRelease(!1)
          },
          children: [(0, Fy.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, Fy.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [dT("skyblockGame:lampLightReleasing"), " \xb7 ", NT.balance]
          }), (0, Fy.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: dT("skyblockGame:lampLightKeepCatches")
          }), null !== NT.gained && (0, Fy.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: NT.gained.text
          }, NT.gained.count)]
        })
      }) : null
    }

    function Nx(TT) {
      let {
        island: wT,
        view: NT,
        aim: dT
      } = TT;
      const {
        t: yT
      } = (0, Wy.G)(), rT = wT.featuredFish;
      return (0, Fy.jsxs)("li", {
        className: xy()("SkyblockKeepersChairIsland", `Island-${wT.id}`, wT.favoured && "Aimed", !wT.relit && "Dark"),
        children: [(0, Fy.jsx)("h3", {
          children: wT.name
        }), wT.relit && null !== rT ? (0, Fy.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, Fy.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: yT("skyblockGame:keepersChairTideNotice")
          }), (0, Fy.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, Fy.jsx)(Vy.b, {
              itemName: rT.itemName,
              amount: 0
            })
          }), (0, Fy.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: rT.displayName
          })]
        }) : (0, Fy.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, Fy.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: yT("skyblockGame:keepersChairDark")
          })
        }), wT.relit && (wT.favoured ? (0, Fy.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: yT("skyblockGame:keepersChairAimed")
        }) : (0, Fy.jsx)(Xy.f, {
          className: "SkyblockKeepersChairAim",
          disabled: !NT.canAim,
          ariaLabel: yT("skyblockGame:keepersChairAimLabel", {
            island: wT.name
          }),
          onClick: () => {
            dT(wT.id)
          },
          children: yT("skyblockGame:keepersChairAim")
        }))]
      }, wT.favoured ? NT.aimedCount : 0)
    }

    function dx(TT) {
      let {
        controller: wT,
        lampLight: NT
      } = TT;
      const dT = (0, By.j)(Vd, wT.getSnapshot()),
        yT = (0, By.j)(Ad, NT.getSnapshot()),
        [rT, xT] = (0, XT.useState)("lamp"),
        {
          t: YT
        } = (0, Wy.G)(),
        GT = ly();
      if (!dT.enabled) return null;
      const oT = "light" === rT && yT.enabled;
      return (0, Fy.jsx)(ky.e, {
        show: dT.open,
        close: wT.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Fy.jsxs)("section", {
          className: xy()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", oT && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: GT,
          onKeyDown: Uy,
          children: [(0, Fy.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, Fy.jsxs)("div", {
              children: [(0, Fy.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: YT("skyblockGame:keepersChairTitle")
              }), (0, Fy.jsx)("p", {
                children: YT(oT ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, Fy.jsx)(Xy.k, {
              padIgnore: !0,
              ariaLabel: YT("skyblockGame:keepersChairClose"),
              onClick: wT.dismiss
            })]
          }), yT.enabled && (0, Fy.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((TT => (0, Fy.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === TT === oT,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === TT === oT ? "true" : void 0,
              className: xy()("SkyblockKeepersChairTab", "light" === TT === oT && "Selected"),
              onClick: () => {
                xT(TT)
              },
              children: [YT("lamp" === TT ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === TT && (0, Fy.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: yT.balance
              })]
            }, TT)))
          }), oT ? (0, Fy.jsx)(Tx, {
            controller: NT
          }) : (0, Fy.jsx)(yx, {
            view: dT,
            controller: wT
          })]
        })
      })
    }

    function yx(TT) {
      let {
        view: wT,
        controller: NT
      } = TT;
      const {
        t: dT
      } = (0, Wy.G)();
      return (0, Fy.jsxs)(Fy.Fragment, {
        children: [(0, Fy.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: wT.islands.map((TT => (0, Fy.jsx)(Nx, {
            island: TT,
            view: wT,
            aim: NT.aim
          }, TT.id)))
        }), null !== wT.almanac && (0, Fy.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, Fy.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: dT("skyblockGame:passageTitle")
          }), (0, Fy.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, Fy.jsx)(Or, {
              phase: wT.almanac.phase
            }), wT.almanac.phaseName]
          }), (0, Fy.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, Fy.jsx)(Or, {
              phase: wT.almanac.nextPhase
            }), wT.almanac.next]
          })]
        }), (0, Fy.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, Fy.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: dT("skyblockGame:keepersChairFavour")
          }), wT.aimed && (0, Fy.jsx)(Xy.W, {
            className: "SkyblockKeepersChairRest",
            disabled: !wT.canAim,
            onClick: () => {
              NT.aim(null)
            },
            children: dT("skyblockGame:keepersChairRest")
          })]
        }), null !== wT.status && (0, Fy.jsx)("p", {
          className: xy()("SkyblockKeepersChairStatus", "refused" === wT.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: wT.status.text
        })]
      })
    }

    function rx(TT) {
      let {
        controller: wT
      } = TT;
      const {
        t: NT
      } = (0, Wy.G)(), dT = (0, By.j)(md, wT.getSnapshot());
      if (!dT.enabled) return null;
      const yT = dT.freshCount > 0 ? NT("skyblockGame:reachLogOpenNews", {
        count: dT.freshCount
      }) : NT("skyblockGame:reachLogOpen");
      return (0, Fy.jsx)(Gy.g, {
        placement: "statBars",
        children: (0, Fy.jsxs)("button", {
          type: "button",
          className: xy()("SkyblockReachLogButton", dT.freshCount > 0 && "HasNews", dT.pending && "Pending"),
          "aria-label": yT,
          title: yT,
          onClick: wT.ask,
          children: [dT.news && (0, Fy.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${dT.newsToken}`), (0, Fy.jsx)("span", {
            className: xy()("SkyblockReachLogIcon", dT.news && "Jump"),
            "aria-hidden": "true",
            children: (0, Fy.jsx)(Vy.b, {
              itemName: Bd,
              amount: 0
            })
          }, `icon:${dT.newsToken}`), dT.freshCount > 0 && (0, Fy.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: dT.freshCount
          })]
        })
      })
    }

    function xx(TT) {
      let {
        gift: wT
      } = TT;
      return (0, Fy.jsx)("li", {
        className: xy()("SkyblockRegularsGift", wT.given && "Given"),
        children: wT.text
      })
    }

    function Yx(TT) {
      let {
        regular: wT
      } = TT;
      const {
        t: NT
      } = (0, Wy.G)();
      return (0, Fy.jsxs)("li", {
        className: xy()("SkyblockRegularsCard", wT.tagged ? "Tagged" : "Untagged", wT.resting && "Resting"),
        children: [(0, Fy.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, Fy.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: wT.fishName,
            children: (0, Fy.jsx)(Vy.b, {
              itemName: wT.itemName,
              amount: 0
            })
          }), (0, Fy.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, Fy.jsx)("h3", {
              children: wT.name
            }), (0, Fy.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: wT.fishName
            })]
          })]
        }), (0, Fy.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: wT.line
        }), (0, Fy.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, Fy.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: wT.size
          }), wT.tagged && (0, Fy.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: wT.resting ? NT("skyblockGame:regularsResting") : wT.meetings
          })]
        }), (0, Fy.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: wT.chance
        }), (0, Fy.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: wT.gifts.map((TT => (0, Fy.jsx)(xx, {
            gift: TT
          }, TT.text)))
        }), wT.history.length > 0 && (0, Fy.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: wT.history.map(((TT, wT) => (0, Fy.jsx)("li", {
            children: TT
          }, wT)))
        })]
      })
    }

    function Gx(TT) {
      let {
        controller: wT,
        island: NT
      } = TT;
      const {
        t: dT
      } = (0, Wy.G)(), yT = (0, By.j)(qd, wT.getSnapshot()), rT = yT.islands.find((TT => TT.id === NT));
      if (!yT.enabled || void 0 === rT) return null;
      const xT = dT("skyblockGame:regularsOpen");
      return (0, Fy.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": xT,
        title: xT,
        onClick: () => {
          wT.openIsland(NT)
        },
        children: [(0, Fy.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: dT("skyblockGame:regularsTitle")
        }), rT.regulars.map((TT => (0, Fy.jsx)("span", {
          className: xy()("SkyblockRegularsStripIcon", TT.tagged && "Tagged"),
          title: TT.name,
          children: (0, Fy.jsx)(Vy.b, {
            itemName: TT.itemName,
            amount: 0
          })
        }, TT.id)))]
      })
    }

    function ox(TT) {
      var wT;
      let {
        controller: NT
      } = TT;
      const dT = (0, By.j)(qd, NT.getSnapshot()),
        {
          t: yT
        } = (0, Wy.G)(),
        rT = ly();
      if (!dT.enabled) return null;
      const xT = null !== (wT = dT.islands.find((TT => TT.id === dT.selected))) && void 0 !== wT ? wT : null;
      return (0, Fy.jsx)(ky.e, {
        show: dT.open,
        close: NT.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Fy.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: rT,
          onKeyDown: Uy,
          children: [(0, Fy.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, Fy.jsxs)("div", {
              children: [(0, Fy.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: yT("skyblockGame:regularsTitle")
              }), (0, Fy.jsx)("p", {
                children: yT("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, Fy.jsx)(Xy.k, {
              padIgnore: !0,
              onClick: NT.dismiss
            })]
          }), (0, Fy.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: dT.islands.map((TT => {
              const wT = TT.id === dT.selected;
              return (0, Fy.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": wT,
                "data-pad-tab": !0,
                "data-pad-selected": wT ? "true" : void 0,
                className: xy()("SkyblockReachLogTab", `Island-${TT.id}`, wT && "Selected", TT.charm.given && "GoldPage"),
                onClick: () => {
                  NT.selectIsland(TT.id)
                },
                children: (0, Fy.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: TT.name
                })
              }, TT.id)
            }))
          }), (0, Fy.jsxs)("div", {
            className: xy()("SkyblockRegularsPage", null !== xT && `Island-${xT.id}`),
            role: "tabpanel",
            children: [(0, Fy.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: yT("skyblockGame:regularsHow")
            }), null !== xT && (0, Fy.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: xT.regulars.map((TT => (0, Fy.jsx)(Yx, {
                regular: TT
              }, TT.id)))
            })]
          }), null !== xT && (0, Fy.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, Fy.jsx)("span", {
              className: xy()("SkyblockRegularsCharm", xT.charm.given && "Given"),
              children: xT.charm.text
            })
          })]
        })
      })
    }
    const Vx = [{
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
      hx = Array.from({
        length: 6
      }, ((TT, wT) => ({
        "--x": `${(88*(.618034*wT%1)).toFixed(1)}%`,
        "--y": `${(10+37*wT%70).toFixed(1)}%`,
        "--size": 7 + wT % 3 * 3 + "rem",
        "--drift-x": 3 * (wT % 3 - 1) + "rem",
        "--drift-y": 2 * (wT % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + wT % 4 * 3 + "s",
        "--delay": 2.5 * -wT + "s"
      }))),
      mx = Array.from({
        length: 14
      }, ((TT, wT) => ({
        "--left": `${(3+94*((.618034*wT+.3)%1)).toFixed(1)}%`,
        "--size": 4 + wT % 4 * 2 + "px",
        "--sway": wT % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*wT%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*wT%12).toFixed(2)}s`
      }))),
      Wx = (0, XT.memo)((function(TT) {
        let {
          island: wT
        } = TT;
        return (0, Fy.jsxs)("div", {
          className: xy()("SkyblockReachLogDepths", null !== wT && `Island-${wT}`),
          "aria-hidden": "true",
          children: [Vx.map(((TT, wT) => (0, Fy.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: TT
          }, `shaft${wT}`))), hx.map(((TT, wT) => (0, Fy.jsx)("span", {
            className: xy()("SkyblockReachLogMote", wT % 2 === 1 && "Violet"),
            style: TT
          }, `mote${wT}`))), mx.map(((TT, wT) => (0, Fy.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: TT
          }, `bubble${wT}`)))]
        })
      })),
      Bx = 100;

    function Fx(TT) {
      let {
        view: wT
      } = TT;
      const {
        t: NT
      } = (0, Wy.G)();
      if (null === wT || 0 === wT.total) return null;
      const dT = Bx * wT.aspect,
        yT = NT("skyblockGame:hiddenWatersCount", {
          found: wT.found,
          total: wT.total
        });
      return (0, Fy.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${NT("skyblockGame:hiddenWatersTitle")}: ${yT}`,
        children: [(0, Fy.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${dT}`,
          "aria-hidden": "true",
          children: [wT.islands.map(((TT, wT) => (0, Fy.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (TT.left + TT.width / 2) * Bx,
            cy: (TT.top + TT.height / 2) * dT,
            rx: TT.width / 2 * Bx,
            ry: TT.height / 2 * dT
          }, wT))), wT.pins.map(((TT, wT) => (0, Fy.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: TT.left * Bx,
            cy: TT.top * dT,
            r: 13
          }, wT)))]
        }), (0, Fy.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, Fy.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: NT("skyblockGame:hiddenWatersTitle")
          }), (0, Fy.jsx)("span", {
            className: wT.found === wT.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: yT
          })]
        })]
      })
    }

    function Rx(TT) {
      let {
        view: wT,
        island: NT
      } = TT;
      const {
        t: dT
      } = (0, Wy.G)(), yT = null === wT || void 0 === wT ? void 0 : wT.glimpses.get(NT);
      return void 0 === yT || 0 === yT.length ? null : (0, Fy.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, Fy.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: dT("skyblockGame:hiddenWatersGlimpsed")
        }), (0, Fy.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: yT.map((TT => (0, Fy.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, Fy.jsx)(Vy.b, {
              itemName: TT,
              amount: 0
            })
          }, TT)))
        })]
      })
    }
    const Sx = ["Bronze", "Silver", "Gold"],
      Ax = [{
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
      Dx = Ax.slice(0, 2);

    function Mx(TT) {
      return TT ? Ax : Dx
    }

    function ux(TT) {
      let {
        fish: wT,
        letGoShown: NT
      } = TT;
      const {
        t: dT
      } = (0, Wy.G)();
      return (0, Fy.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [Sx.map(((TT, NT) => {
          const yT = NT < wT.marks;
          return (0, Fy.jsx)("span", {
            className: xy()("SkyblockReachLogPip", TT, yT && "Earned", yT && wT.fresh && NT === wT.marks - 1 && "Newest"),
            title: dT(Wd[NT])
          }, TT)
        })), (0, Fy.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), Mx(NT).map(((TT, NT) => (0, Fy.jsx)("span", {
          className: xy()("SkyblockReachLogRibbon", TT.className, !0 === wT.ribbons[NT] && "Earned"),
          title: dT(TT.titleKey)
        }, TT.className)))]
      })
    }

    function fx(TT) {
      let {
        letGoShown: wT,
        haloShown: NT
      } = TT;
      const {
        t: dT
      } = (0, Wy.G)();
      return (0, Fy.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, Fy.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: dT("skyblockGame:reachLogMarks"),
          children: [(0, Fy.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), dT("skyblockGame:reachLogLegendMarks")]
        }), Mx(wT).map((TT => (0, Fy.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: dT(TT.titleKey),
          children: [(0, Fy.jsx)("span", {
            className: xy()("SkyblockReachLogRibbon", TT.className, "Earned")
          }), dT(TT.legendKey)]
        }, TT.className))), (0, Fy.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: dT("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, Fy.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), dT("skyblockGame:reachLogLegendGlimmer")]
        }), NT && (0, Fy.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: dT("skyblockGame:reachLogHaloTitle"),
          children: [(0, Fy.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), dT("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function kx(TT) {
      let {
        returner: wT
      } = TT;
      return (0, Fy.jsxs)("div", {
        className: xy()("SkyblockReachLogReturner", wT.back && "Back"),
        children: [(0, Fy.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, Fy.jsx)(Vy.b, {
            itemName: wT.itemName,
            amount: 0
          })
        }), (0, Fy.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: wT.line
        })]
      })
    }

    function Xx(TT) {
      let {
        fish: wT,
        letGoShown: NT
      } = TT;
      const {
        t: dT
      } = (0, Wy.G)();
      return (0, Fy.jsxs)("li", {
        className: xy()("SkyblockReachLogCard", wT.caught ? "Caught" : "Unknown", wT.marks >= 3 && "GoldCard", wT.fresh && "Fresh", wT.visitor && "Visitor"),
        children: [wT.visitor && (0, Fy.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: dT("skyblockGame:reachLogVisitor")
        }), wT.fresh && Array.from({
          length: 4
        }, ((TT, wT) => (0, Fy.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, wT))), (0, Fy.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [wT.halo && (0, Fy.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: dT("skyblockGame:reachLogHaloTitle")
          }), (0, Fy.jsx)(Vy.b, {
            itemName: wT.itemName,
            amount: 0
          }), wT.glimmer && (0, Fy.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: dT("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, Fy.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: wT.name
        }), (0, Fy.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: wT.chance
        }), (0, Fy.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: wT.best
        }), (0, Fy.jsx)(ux, {
          fish: wT,
          letGoShown: NT
        })]
      })
    }

    function Ux(TT) {
      let {
        page: wT,
        letGoShown: NT,
        hiddenWaters: dT
      } = TT;
      const {
        t: yT
      } = (0, Wy.G)();
      return wT.awake ? (0, Fy.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: wT.fish.map((TT => (0, Fy.jsx)(Xx, {
          fish: TT,
          letGoShown: NT
        }, TT.itemName)))
      }) : (0, Fy.jsxs)(Fy.Fragment, {
        children: [(0, Fy.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: yT("skyblockGame:reachLogAsleep")
        }), (0, Fy.jsx)(Rx, {
          view: dT,
          island: wT.id
        })]
      })
    }

    function lx(TT) {
      var wT, NT;
      let {
        controller: dT,
        regulars: yT,
        hiddenWaters: rT
      } = TT;
      const xT = (0, By.j)(md, dT.getSnapshot()),
        YT = function(TT) {
          return (0, By.j)(vd, TT.getSnapshot())
        }(rT),
        GT = (0, By.j)(qd, yT.getSnapshot()),
        {
          t: oT
        } = (0, Wy.G)(),
        VT = ly();
      if (!xT.enabled) return null;
      const hT = null !== (wT = xT.pages.find((TT => TT.id === xT.selected))) && void 0 !== wT ? wT : null;
      return (0, Fy.jsx)(ky.e, {
        show: xT.open,
        close: dT.dismiss,
        togglePointerLock: !1,
        className: xy()("SkyblockSkillsOverlay", GT.open && "SkyblockReachLogUnderLedger"),
        children: (0, Fy.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: VT,
          onKeyDown: Uy,
          children: [(0, Fy.jsx)(Wx, {
            island: null !== (NT = null === hT || void 0 === hT ? void 0 : hT.id) && void 0 !== NT ? NT : null
          }), (0, Fy.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, Fy.jsxs)("div", {
              children: [(0, Fy.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: oT("skyblockGame:reachLogTitle")
              }), (0, Fy.jsx)("p", {
                children: oT("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, Fy.jsx)(Fx, {
              view: YT
            }), (0, Fy.jsx)(Xy.k, {
              padIgnore: !0,
              onClick: dT.dismiss
            })]
          }), (0, Fy.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: xT.pages.map((TT => {
              const wT = TT.id === xT.selected,
                NT = TT.fish.some((TT => TT.fresh));
              return (0, Fy.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": wT,
                "data-pad-tab": !0,
                "data-pad-selected": wT ? "true" : void 0,
                className: xy()("SkyblockReachLogTab", `Island-${TT.id}`, wT && "Selected", !TT.awake && "Asleep", TT.gold && "GoldPage", NT && "HasNews"),
                onClick: () => {
                  dT.selectPage(TT.id)
                },
                children: [(0, Fy.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: TT.name
                }), TT.awake && (0, Fy.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: oT("skyblockGame:reachLogCaughtCount", {
                    caught: TT.caught,
                    total: TT.total
                  })
                })]
              }, TT.id)
            }))
          }), (0, Fy.jsxs)("div", {
            className: xy()("SkyblockReachLogPage", null !== hT && `Island-${hT.id}`),
            role: "tabpanel",
            children: [null !== hT && (0, Fy.jsx)(Ux, {
              page: hT,
              letGoShown: xT.letGoShown,
              hiddenWaters: YT
            }), !0 === (null === hT || void 0 === hT ? void 0 : hT.awake) && null !== hT.returner && (0, Fy.jsx)(kx, {
              returner: hT.returner
            }), !0 === (null === hT || void 0 === hT ? void 0 : hT.awake) && (0, Fy.jsx)(Gx, {
              controller: yT,
              island: hT.id
            })]
          }), (0, Fy.jsx)("footer", {
            className: xy()("SkyblockReachLogFooter", null !== hT && `Island-${hT.id}`, !0 === (null === hT || void 0 === hT ? void 0 : hT.gold) && "GoldPage"),
            children: !0 === (null === hT || void 0 === hT ? void 0 : hT.gold) ? (0, Fy.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: oT("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, Fy.jsxs)(Fy.Fragment, {
              children: [(0, Fy.jsx)(fx, {
                letGoShown: xT.letGoShown,
                haloShown: !0 === (null === hT || void 0 === hT ? void 0 : hT.fish.some((TT => TT.halo)))
              }), (0, Fy.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: oT("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var bx = NT(7283);

    function gx(TT) {
      let {
        conversation: wT,
        completedLabel: NT
      } = TT;
      return (0, Fy.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, Fy.jsxs)("header", {
          children: [(0, Fy.jsx)("h3", {
            children: wT.questName
          }), wT.completed && (0, Fy.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: NT
          })]
        }), wT.lines.map((TT => (0, Fy.jsx)(bx.c, {
          display: TT.display
        }, TT.key)))]
      })
    }

    function ex(TT) {
      let {
        controller: wT
      } = TT;
      const {
        t: NT
      } = (0, Wy.G)(), dT = (0, By.j)(Od, wT.getSnapshot()), yT = ly();
      if (!dT.enabled) return null;
      const rT = !dT.loading && 0 === dT.conversations.length;
      return (0, Fy.jsx)(ky.e, {
        show: dT.open,
        close: wT.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Fy.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: yT,
          onKeyDown: Uy,
          children: [(0, Fy.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Fy.jsxs)("div", {
              children: [(0, Fy.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: NT("skyblockDialogue:title")
              }), (0, Fy.jsx)("p", {
                children: NT("skyblockDialogue:intro")
              })]
            }), (0, Fy.jsx)(Xy.k, {
              padIgnore: !0,
              onClick: wT.dismiss
            })]
          }), (0, Fy.jsxs)("div", {
            className: xy()("SkyblockDialogueBody", {
              SingleColumn: null !== dT.questFocus || 0 === dT.characters.length
            }),
            children: [null === dT.questFocus && dT.characters.length > 0 && (0, Fy.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: dT.characters.map((TT => (0, Fy.jsx)(Xy.f, {
                className: xy()("SkyblockDialogueCharacter", {
                  Selected: TT.selected
                }),
                onClick: () => {
                  wT.selectCharacter(TT.id)
                },
                children: (0, Fy.jsx)(hy.d, {
                  text: TT.styling
                })
              }, TT.id)))
            }), (0, Fy.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== dT.questFocus && (0, Fy.jsx)(Xy.f, {
                className: "SkyblockDialogueBack",
                onClick: wT.showCharacters,
                children: NT("skyblockDialogue:allCharacters")
              }), dT.loading && (0, Fy.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: NT("skyblockDialogue:loading")
              }), rT && (0, Fy.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: NT(null === dT.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), dT.conversations.map((TT => (0, Fy.jsx)(gx, {
                conversation: TT,
                completedLabel: dT.completedLabel
              }, TT.questId)))]
            })]
          })]
        })
      })
    }

    function Lx(TT) {
      let {
        controller: wT
      } = TT;
      const NT = (0, By.j)(Qd, wT.getSnapshot()),
        {
          t: dT
        } = (0, Wy.G)(),
        yT = ly();
      return NT.enabled ? (0, Fy.jsx)(ky.e, {
        show: NT.open,
        close: wT.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Fy.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: yT,
          onKeyDown: Uy,
          children: [(0, Fy.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Fy.jsxs)("div", {
              children: [(0, Fy.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: dT("skyblockGame:autographBook")
              }), (0, Fy.jsx)("p", {
                children: dT("skyblockGame:autographBookIntro")
              })]
            }), (0, Fy.jsx)(Xy.k, {
              padIgnore: !0,
              onClick: wT.dismiss
            })]
          }), (0, Fy.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, Fy.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, Fy.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, Fy.jsx)("strong", {
                  children: NT.total
                }), (0, Fy.jsx)("span", {
                  children: dT("skyblockGame:autographTotal")
                })]
              }), (0, Fy.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, Fy.jsx)("strong", {
                  children: NT.rankTotal
                }), (0, Fy.jsx)("span", {
                  children: dT("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === NT.entries.length ? (0, Fy.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: dT("skyblockGame:autographBookEmpty")
            }) : (0, Fy.jsx)("ul", {
              className: "SkyblockAutographList",
              children: NT.entries.map((TT => (0, Fy.jsxs)("li", {
                className: xy()("SkyblockAutograph", {
                  Ranked: null !== TT.rank
                }),
                style: null === TT.rank ? void 0 : {
                  color: TT.rank.colour
                },
                children: [null !== TT.rank && (0, Fy.jsx)(Jy.d, {
                  className: "SkyblockAutographRankIcon",
                  name: TT.rank.icon,
                  kit: (0, Jy.g)(TT.rank.icon)
                }), (0, Fy.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, Fy.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: TT.name
                  }), (0, Fy.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== TT.rank && (0, Fy.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: TT.rank.label
                    }), (0, Fy.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: TT.signedOn
                    })]
                  })]
                })]
              }, TT.key)))
            })]
          })]
        })
      }) : null
    }
    const Ex = (0, XT.memo)((function(TT) {
        let {
          controller: wT
        } = TT;
        return (0, Fy.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: wT.display.mountWaypoint,
          children: [(0, Fy.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, Fy.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, Fy.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, Fy.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, Fy.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, Fy.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      ix = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function cx(TT) {
      return "next" === TT.phase ? "\u2192" : ix[TT.kind]
    }
    const Kx = (0, XT.memo)((function(TT) {
      let {
        controller: wT,
        display: NT
      } = TT;
      const dT = (0, By.j)(Zw, wT.getNotificationSnapshot()),
        [yT, rT] = (0, XT.useState)(!1);
      return (0, By.i)("qteStateUpdated", (TT => {
        rT(TT.isActive)
      })), (0, Fy.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (yT ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [dT && (0, Fy.jsxs)("div", {
          className: `SkyblockQuestNotification ${dT.kind} ${dT.phase}`,
          style: {
            "--quest-notification-duration": `${dT.durationMs}ms`,
            ...dT.accent && {
              "--quest-notification-accent": dT.accent
            }
          },
          children: [(0, Fy.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (dT.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, Fy.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: cx(dT)
            }), dT.iconItem && (0, Fy.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, Fy.jsx)(Vy.b, {
                itemName: dT.iconItem,
                amount: 0
              })
            })]
          }), (0, Fy.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, Fy.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: dT.title
            }), (0, Fy.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, Fy.jsx)(qy.c, {
                text: dT.name
              })
            }), dT.description && (0, Fy.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, Fy.jsx)(qy.c, {
                text: dT.description
              })
            }), dT.reward && (0, Fy.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, Fy.jsx)(qy.c, {
                text: dT.reward
              })
            })]
          })]
        }, dT.token), (null === dT || void 0 === dT ? void 0 : dT.waypointNameKey) && (0, Fy.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": dT.waypointNameKey,
          "data-notification-token": dT.token,
          ref: NT.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${dT.token}`)]
      })
    }));

    function jx(TT) {
      const wT = parseInt(TT.replace("#", ""), 16);
      return `${wT>>16&255}, ${wT>>8&255}, ${255&wT}`
    }
    const Px = (0, XT.memo)((function(TT) {
      let {
        controller: wT
      } = TT;
      const {
        t: NT
      } = (0, Wy.G)(), dT = (0, By.j)(uN, wT.getSnapshot());
      if (!dT) return null;
      const yT = "arrival" === dT.phase;
      return (0, Fy.jsxs)("div", {
        className: xy()("SkyblockPortalTransit", {
          Departure: !yT,
          Arrival: yT
        }),
        style: {
          "--portal-rgb": jx(dT.colour),
          "--portal-duration": `${dT.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Fy.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, Fy.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            wT.finishArrival(dT.token)
          }
        }), (0, Fy.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, Fy.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !yT && (0, Fy.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: NT("skyblockGame:portalTransitHeading")
          }), (0, Fy.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: NT(dT.zoneNameKey)
          })]
        })]
      }, dT.token)
    }));

    function qx() {
      const TT = document.querySelector(".SkyblockHudCoins"),
        wT = null === TT || void 0 === TT ? void 0 : TT.getBoundingClientRect();
      return wT && wT.width > 0 ? {
        x: wT.left + Math.min(wT.width, 24) / 2,
        y: wT.top + wT.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function zx(TT) {
      return {
        x: TT.left + TT.width / 2,
        y: TT.top + TT.height / 2
      }
    }

    function sx() {
      var TT;
      const wT = null === (TT = document.querySelector(".HotBar")) || void 0 === TT ? void 0 : TT.getBoundingClientRect();
      return wT && wT.width > 0 ? zx(wT) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function ax(TT) {
      let {
        items: wT,
        origins: NT,
        target: dT
      } = TT;
      return (0, Fy.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: wT.map(((TT, wT) => {
          const yT = NT[wT];
          return (0, Fy.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${yT.x}px`,
              top: `${yT.y}px`,
              "--item-dx": dT.x - yT.x + "px",
              "--item-dy": dT.y - yT.y + "px",
              "--item-delay": 2e3 + 160 * wT + "ms",
              "--item-flight": "700ms"
            },
            children: (0, Fy.jsx)(Vy.b, {
              itemName: TT.dailyRewardItemName,
              amount: 0
            })
          }, TT.dailyRewardItemName)
        }))
      })
    }

    function px(TT, wT) {
      const NT = -Math.PI / 2 + 1.25 * (TT / (wT - 1) * 2 - 1),
        dT = 70 + TT % 3 * 22;
      return {
        x: Math.cos(NT) * dT,
        y: Math.sin(NT) * dT * .7
      }
    }

    function nx(TT) {
      let {
        origin: wT,
        target: NT,
        count: dT
      } = TT;
      const yT = [];
      for (let rT = 0; rT < dT; rT++) {
        const TT = px(rT, dT);
        yT.push((0, Fy.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${wT.x}px`,
            top: `${wT.y}px`,
            "--coin-bx": `${TT.x}px`,
            "--coin-by": `${TT.y}px`,
            "--coin-dx": NT.x - wT.x + "px",
            "--coin-dy": NT.y - wT.y + "px",
            "--coin-delay": `${bN(rT,dT)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, Fy.jsx)(Vy.b, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, rT))
      }
      return (0, Fy.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: yT
      })
    }

    function vx(TT) {
      let {
        day: wT
      } = TT;
      const NT = UT[wT - 1];
      return (0, Fy.jsxs)(Fy.Fragment, {
        children: [(0, Fy.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, Fy.jsx)(Vy.b, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, my.f)(NT.dailyRewardCoins)]
        }), NT.dailyRewardItems.map((TT => (0, Fy.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, Fy.jsx)(Vy.b, {
            itemName: TT.dailyRewardItemName,
            amount: 0
          }), "\xd7", TT.dailyRewardItemAmount]
        }, TT.dailyRewardItemName)))]
      })
    }

    function Jx(TT) {
      let {
        day: wT
      } = TT;
      const NT = bT(wT);
      return (0, Fy.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: UT.map(((TT, dT) => {
          const yT = dT + 1;
          return (0, Fy.jsxs)("li", {
            className: xy()("SkyblockDailyRewardTile", {
              Claimed: yT < wT && yT !== NT,
              Today: yT === wT,
              Tomorrow: yT === NT,
              Jackpot: yT === lT
            }),
            children: [(0, Fy.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: yT
            }), (0, Fy.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, Fy.jsx)(Vy.b, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, my.f)(TT.dailyRewardCoins)]
            }), TT.dailyRewardItems.map((TT => (0, Fy.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, Fy.jsx)(Vy.b, {
                itemName: TT.dailyRewardItemName,
                amount: 0
              }), "\xd7", TT.dailyRewardItemAmount]
            }, TT.dailyRewardItemName)))]
          }, yT)
        }))
      })
    }

    function Ox(TT) {
      let {
        view: wT
      } = TT;
      const {
        t: NT
      } = (0, Wy.G)(), dT = (0, XT.useRef)(null), yT = (0, XT.useRef)(null), [rT, xT] = (0, XT.useState)(null);
      (0, XT.useLayoutEffect)((() => {
        var TT;
        const wT = null === (TT = dT.current) || void 0 === TT ? void 0 : TT.getBoundingClientRect();
        if (wT) {
          var NT, rT;
          const TT = Array.from(null !== (NT = null === (rT = yT.current) || void 0 === rT ? void 0 : rT.children) && void 0 !== NT ? NT : [], (TT => zx(TT.getBoundingClientRect())));
          xT({
            origin: zx(wT),
            target: qx(),
            itemOrigins: TT,
            itemTarget: sx()
          })
        }
      }), []);
      const YT = bT(wT.day),
        GT = function(TT, wT) {
          const [NT, dT] = (0, XT.useState)((() => (0, iw.c)() ? TT : 0));
          return (0, XT.useEffect)((() => {
            if ((0, iw.c)()) return;
            const NT = performance.now();
            let yT = 0;
            const rT = xT => {
              const YT = Math.min(Math.max((xT - NT) / wT, 0), 1);
              dT(Math.round(TT * (1 - (1 - YT) ** 3))), YT < 1 && (yT = requestAnimationFrame(rT))
            };
            return yT = requestAnimationFrame(rT), () => {
              cancelAnimationFrame(yT)
            }
          }), [TT, wT]), NT
        }(wT.coins, 450);
      return (0, Fy.jsxs)("div", {
        className: xy()("SkyblockDailyReward", {
          Jackpot: wT.day === lT
        }),
        style: {
          "--daily-duration": `${wT.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Fy.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, Fy.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, Fy.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, Fy.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: NT("skyblockGame:dailyRewardTitle")
            }), (0, Fy.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: NT("skyblockGame:dailyRewardDay", {
                day: String(wT.day)
              })
            })]
          }), (0, Fy.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: dT,
            children: [(0, Fy.jsx)(Vy.b, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, Fy.jsxs)("span", {
              children: ["+", (0, my.f)(GT)]
            })]
          }), wT.items.length > 0 && (0, Fy.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: yT,
            children: wT.items.map((TT => (0, Fy.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, Fy.jsx)(Vy.b, {
                itemName: TT.dailyRewardItemName,
                amount: 0
              }), "\xd7", TT.dailyRewardItemAmount]
            }, TT.dailyRewardItemName)))
          }), (0, Fy.jsx)(Jx, {
            day: wT.day
          }), (0, Fy.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [NT("skyblockGame:dailyRewardComeBack"), (0, Fy.jsx)(vx, {
              day: YT
            })]
          })]
        }), null !== rT && (0, Fy.jsx)(nx, {
          origin: rT.origin,
          target: rT.target,
          count: wT.flyingCoins
        }), null !== rT && rT.itemOrigins.length === wT.items.length && (0, Fy.jsx)(ax, {
          items: wT.items,
          origins: rT.itemOrigins,
          target: rT.itemTarget
        })]
      })
    }
    const Cx = (0, XT.memo)((function(TT) {
        let {
          controller: wT
        } = TT;
        const NT = (0, By.j)(XN, wT.getSnapshot());
        return NT ? (0, Fy.jsx)(Ox, {
          view: NT
        }, NT.token) : null
      })),
      Zx = "Gold Coin";

    function Ix(TT) {
      return 650 + 220 * TT
    }

    function tx(TT) {
      return {
        "--letter-delay": `${Ix(TT)}ms`,
        "--letter-land": `${Ix(TT)+300}ms`
      }
    }

    function Qx(TT) {
      let {
        letterCount: wT
      } = TT;
      return (0, Fy.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, Fy.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, Fy.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, Fy.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: wT
        }, ((TT, wT) => (0, Fy.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: tx(wT),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, wT)))]
      })
    }

    function Hx(TT) {
      var wT, NT, dT;
      let {
        letter: yT,
        index: rT
      } = TT;
      const {
        t: xT
      } = (0, Wy.G)(), YT = null !== (wT = null === (NT = yT.items[0]) || void 0 === NT ? void 0 : NT.itemName) && void 0 !== wT ? wT : Zx;
      return (0, Fy.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: tx(rT),
        children: [(0, Fy.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, Fy.jsx)(Vy.b, {
            itemName: YT,
            amount: 0
          })
        }), (0, Fy.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: xT(yT.reasonKey, null !== (dT = yT.reasonParams) && void 0 !== dT ? dT : void 0)
        }), (0, Fy.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [yT.coins > 0 && (0, Fy.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, Fy.jsx)(Vy.b, {
              itemName: Zx,
              amount: 0
            }), "+", (0, my.f)(yT.coins)]
          }), yT.items.map(((TT, wT) => (0, Fy.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, Fy.jsx)(Vy.b, {
              itemName: TT.itemName,
              amount: 0
            }), TT.label, " \xd7", TT.amount]
          }, wT)))]
        })]
      })
    }

    function TY(TT) {
      let {
        view: wT
      } = TT;
      const {
        t: NT
      } = (0, Wy.G)();
      return (0, Fy.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${wT.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${Ix(wT.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, Fy.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, Fy.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, Fy.jsx)(Qx, {
              letterCount: wT.letters.length
            }), (0, Fy.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: NT("skyblockGame:mailboxTitle")
            })]
          }), (0, Fy.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: wT.letters.map(((TT, wT) => (0, Fy.jsx)(Hx, {
              letter: TT,
              index: wT
            }, wT)))
          }), wT.more > 0 && (0, Fy.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: NT("skyblockGame:mailboxMore", {
              count: String(wT.more)
            })
          })]
        })
      })
    }
    const wY = (0, XT.memo)((function(TT) {
      let {
        controller: wT
      } = TT;
      const NT = (0, By.j)(eN, wT.getSnapshot());
      return NT ? (0, Fy.jsx)(TY, {
        view: NT
      }, NT.token) : null
    }));

    function NY(TT) {
      let {
        controller: wT
      } = TT;
      const {
        t: NT
      } = (0, Wy.G)(), dT = (0, By.j)(Md, wT.getSnapshot());
      if (null === dT) return null;
      const yT = dT.fullSet ? "empty" === dT.fuelState ? {
        text: NT("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: NT("skyblockGame:magmawardHudFullSet", {
          worn: String(dT.wornCount)
        }),
        tone: "partial"
      };
      return (0, Fy.jsx)(Gy.g, {
        placement: "statBars",
        children: (0, Fy.jsxs)("div", {
          className: xy()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${dT.fuelState}`, {
            "SkyblockMagmawardHud-partial": !dT.fullSet,
            "SkyblockMagmawardHud-armed": dT.fullSet && "empty" !== dT.fuelState
          }),
          children: [null !== dT.flare && (0, Fy.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${dT.flare}`
          }, `flare:${dT.flareToken}`), (0, Fy.jsx)("div", {
            className: xy()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: dT.setLit
            }),
            children: dT.pieces.map(((TT, wT) => (0, Fy.jsx)("div", {
              className: xy()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: TT.worn,
                SkyblockMagmawardPieceJustWorn: TT.justWorn
              }),
              children: (0, Fy.jsx)(Vy.b, {
                itemName: TT.itemName,
                amount: 0
              })
            }, `${wT}:${TT.wornToken}`)))
          }, `pieces:${dT.setLitToken}`), (0, Fy.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, Fy.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, Fy.jsxs)("div", {
              className: xy()("SkyblockMagmawardFuelCounter", dT.pulse && `SkyblockMagmawardFuelCounter-${dT.pulse}`),
              children: [(0, Fy.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, Fy.jsx)(Vy.b, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, Fy.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: dT.fuel
              })]
            }, `counter:${dT.pulseToken}`), "burn" === dT.pulse && (0, Fy.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${dT.pulseToken}`)]
          }), yT && (0, Fy.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${yT.tone} SmallTextBold`,
            children: yT.text
          })]
        })
      })
    }

    function dY(TT) {
      let {
        controller: wT
      } = TT;
      const {
        t: NT,
        selectedLanguage: dT
      } = (0, Wy.G)(), yT = (0, By.j)(fd, wT.getSnapshot());
      return null === yT ? null : (0, Fy.jsx)(Gy.g, {
        placement: "statBars",
        children: (0, Fy.jsxs)("div", {
          className: xy()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: yT.inRange
          }),
          style: {
            "--glowtide-colour": yT.colour
          },
          "aria-label": NT("skyblockGame:glowtideChipLabel"),
          children: [(0, Fy.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), yT.inRange ? (0, Fy.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: NT("skyblockGame:glowtideChipInRange")
          }, `call:${yT.inRangeToken}`) : (0, Fy.jsxs)(Fy.Fragment, {
            children: [(0, Fy.jsx)("div", {
              ref: wT.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, Fy.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: NT("skyblockGame:waypointDistance", {
                distance: uT(yT.distance, dT.code)
              })
            })]
          })]
        })
      })
    }

    function yY(TT) {
      let {
        controller: wT
      } = TT;
      const {
        t: NT
      } = (0, Wy.G)(), dT = (0, By.j)(Xd, wT.getSnapshot());
      return null === dT ? null : (0, Fy.jsx)(Gy.g, {
        placement: "statBars",
        children: (0, Fy.jsxs)("div", {
          className: xy()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: dT.full
          }),
          "aria-label": NT("skyblockGame:glowMeterLabel", {
            fill: String(dT.fill),
            capacity: String(dT.capacity)
          }),
          children: [dT.burst && (0, Fy.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${dT.burstToken}`), (0, Fy.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, Fy.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${dT.ratio})`
              }
            }), dT.gained && (0, Fy.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${dT.gainToken}`), dT.full && Array.from({
              length: 5
            }, ((TT, wT) => (0, Fy.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, wT)))]
          }), dT.full && dT.rares.map((TT => (0, Fy.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, Fy.jsx)(Vy.b, {
              itemName: TT,
              amount: 0
            })
          }, TT))), dT.ready && (0, Fy.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, Fy.jsx)("span", {
              children: NT("skyblockGame:glowMeterReady")
            })
          }, `ready:${dT.fullToken}`)]
        })
      })
    }

    function rY(TT) {
      let {
        controller: wT
      } = TT;
      const {
        t: NT
      } = (0, Wy.G)(), dT = (0, By.j)(ld, wT.getSnapshot());
      if (null === dT) return null;
      const yT = "waiting" === dT.phase,
        rT = {
          animationDuration: `${dT.waitMs}ms`,
          animationDelay: -dT.elapsedMs + "ms"
        },
        xT = yT ? void 0 : {
          animationDuration: `${dT.waitMs}ms`
        };
      return (0, Fy.jsxs)("div", {
        className: yT ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [yT && (0, Fy.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((TT, wT) => (0, Fy.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, wT))), (0, Fy.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: rT
          }), (0, Fy.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, Fy.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, Fy.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: rT
            })]
          }), (0, Fy.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, Fy.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: xT,
          children: NT(dT.line)
        }, dT.lineIndex)]
      }, dT.token)
    }

    function xY(TT) {
      let {
        chart: wT,
        showHere: NT,
        className: dT
      } = TT;
      return (0, Fy.jsx)("div", {
        className: xy()("SkyblockTideChartGrid", dT, null !== wT.pictureName && "Complete"),
        "aria-hidden": "true",
        children: wT.cells.map(((TT, dT) => {
          const yT = 0 !== (wT.pulseCells & 1 << dT),
            rT = wT.castCell === dT;
          return (0, Fy.jsx)("span", {
            className: xy()("SkyblockTideChartCell", `Cell-${TT}`, yT && "Pulse", rT && "Cast", NT && wT.hereCell === dT && "Here")
          }, `${dT}:${yT?`p${wT.pulseToken}`:""}:${rT?`c${wT.castToken}`:""}`)
        }))
      })
    }

    function YY(TT) {
      let {
        controller: wT
      } = TT;
      const NT = (0, By.j)(gd, wT.getSnapshot()),
        {
          t: dT
        } = (0, Wy.G)(),
        yT = NT.chip;
      if (!NT.enabled || null === yT) return null;
      const rT = dT("skyblockGame:tideChartsChipLabel", {
        island: yT.islandName,
        lit: String(yT.lit),
        ink: String(yT.ink)
      });
      return (0, Fy.jsx)(Gy.g, {
        placement: "statBars",
        children: (0, Fy.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: xy()("SkyblockTideChartsChip", NT.open && "Open", null !== yT.pictureName && "Complete"),
          "aria-label": rT,
          title: rT,
          onMouseDown: TT => {
            TT.preventDefault()
          },
          onClick: wT.toggle,
          children: [(0, Fy.jsx)(xY, {
            chart: yT,
            showHere: !1,
            className: "Mini"
          }), (0, Fy.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [yT.lit, "/", yT.ink]
          })]
        })
      })
    }

    function GY(TT) {
      let {
        controller: wT
      } = TT;
      const NT = (0, By.j)(gd, wT.getSnapshot()),
        {
          t: dT
        } = (0, Wy.G)(),
        yT = ly(),
        rT = NT.card;
      return NT.enabled && null !== rT ? (0, Fy.jsx)(ky.e, {
        show: NT.open,
        close: wT.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Fy.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: yT,
          onKeyDown: Uy,
          children: [(0, Fy.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, Fy.jsxs)("div", {
              children: [(0, Fy.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: dT("skyblockGame:tideChartsTitle")
              }), (0, Fy.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: dT("skyblockGame:tideChartsIntro")
              })]
            }), (0, Fy.jsx)(Xy.k, {
              padIgnore: !0,
              ariaLabel: dT("skyblockGame:tideChartsClose"),
              onClick: wT.dismiss
            })]
          }), NT.tabs.length > 1 && (0, Fy.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": dT("skyblockGame:tideChartsIslands"),
            children: NT.tabs.map((TT => (0, Fy.jsx)("button", {
              type: "button",
              className: xy()("SkyblockTideChartsTab", TT.selected && "Selected"),
              "aria-pressed": TT.selected,
              onClick: () => {
                wT.XW(TT.island)
              },
              children: TT.name
            }, TT.island)))
          }), (0, Fy.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, Fy.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": rT.gridLabel,
              children: (0, Fy.jsx)(xY, {
                chart: rT,
                showHere: !0,
                className: "Large"
              })
            }), (0, Fy.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, Fy.jsx)("h3", {
                children: rT.islandName
              }), (0, Fy.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: rT.litText
              }), null === rT.pictureName ? (0, Fy.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: dT("skyblockGame:tideChartsPictureHidden")
              }) : (0, Fy.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: dT("skyblockGame:tideChartsPictureRevealed", {
                  picture: rT.pictureName
                })
              }, rT.pictureName), (0, Fy.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, Fy.jsxs)("li", {
                  children: [(0, Fy.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), dT("skyblockGame:tideChartsLegendLit")]
                }), (0, Fy.jsxs)("li", {
                  children: [(0, Fy.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), dT("skyblockGame:tideChartsLegendClear")]
                }), null !== rT.hereCell && (0, Fy.jsxs)("li", {
                  children: [(0, Fy.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), dT("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, Fy.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, Fy.jsx)("span", {
                  children: NT.turnsText
                }), (0, Fy.jsx)("span", {
                  children: NT.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function oY(TT) {
      var wT;
      let {
        controller: NT
      } = TT;
      const {
        selectedLanguage: dT
      } = (0, Wy.G)(), yT = dT.code;
      (0, XT.useEffect)((() => {
        NT.setTranslator(((TT, wT) => (0, Wy.A)(yT, TT, wT)), yT, ((TT, wT) => (0, Wy.u)(yT, TT, wT)))
      }), [NT, yT]);
      const rT = (0, By.j)(VT, NT.map.getSnapshot()),
        {
          openInGameMenuName: xT
        } = (0, Yy.i)(["openInGameMenuName"]);
      return (0, Fy.jsxs)(Fy.Fragment, {
        children: [(0, Fy.jsx)(Kx, {
          controller: NT.quests,
          display: NT.navigation.display
        }), rT.enabled && !xT && (0, Fy.jsx)(Ky, {
          controller: NT.navigation
        }), (0, Fy.jsx)(Ry, {
          controller: NT,
          minimap: rT.enabled && (null === (wT = rT.presentation) || void 0 === wT ? void 0 : wT.minimap) && (0, Fy.jsx)(cy, {
            view: rT.presentation.minimap,
            navigation: NT.navigation,
            controller: NT.map
          }),
          children: (0, Fy.jsx)(vy, {
            controller: NT.quests,
            surface: "hud"
          })
        }), (0, Fy.jsx)(Ex, {
          controller: NT.navigation
        }), (0, Fy.jsx)(Px, {
          controller: NT.portalTransit
        }), (0, Fy.jsx)(Cx, {
          controller: NT.dailyReward
        }), (0, Fy.jsx)(wY, {
          controller: NT.mailbox
        }), (0, Fy.jsx)(NY, {
          controller: NT.magmaward
        }), (0, Fy.jsx)(dY, {
          controller: NT.glowtide
        }), (0, Fy.jsx)(Cr, {
          controller: NT.passage
        }), (0, Fy.jsx)(YY, {
          controller: NT.tideCharts
        }), (0, Fy.jsx)(yY, {
          controller: NT.glowMeter
        }), (0, Fy.jsx)(rx, {
          controller: NT.reachLog
        }), (0, Fy.jsx)(rY, {
          controller: NT.hushWait
        }), (0, Fy.jsx)(wx, {
          controller: NT.lampLight
        }), (0, Fy.jsx)(jy, {
          controller: NT.skills,
          surface: "hud"
        })]
      })
    }

    function VY(TT) {
      let {
        controller: wT
      } = TT;
      return (0, Fy.jsxs)(Fy.Fragment, {
        children: [(0, Fy.jsx)(iy, {
          controller: wT.map,
          navigation: wT.navigation
        }), (0, Fy.jsx)(jy, {
          controller: wT.skills,
          surface: "menu"
        }), (0, Fy.jsx)(vy, {
          controller: wT.quests,
          surface: "menu"
        }), (0, Fy.jsx)(Xr, {
          controller: wT.dungeons
        }), (0, Fy.jsx)(br, {
          controller: wT.collections
        }), (0, Fy.jsx)(Lr, {
          controller: wT.questGraph
        }), (0, Fy.jsx)(jr, {
          controller: wT.forge
        }), (0, Fy.jsx)(Jr, {
          controller: wT.smuggler
        }), (0, Fy.jsx)(dx, {
          controller: wT.keepersChair,
          lampLight: wT.lampLight
        }), (0, Fy.jsx)(lx, {
          controller: wT.reachLog,
          regulars: wT.regulars,
          hiddenWaters: wT.hiddenWaters
        }), (0, Fy.jsx)(ox, {
          controller: wT.regulars
        }), (0, Fy.jsx)(Ir, {
          controller: wT.passage
        }), (0, Fy.jsx)(GY, {
          controller: wT.tideCharts
        }), (0, Fy.jsx)(ex, {
          controller: wT.dialogue
        }), (0, Fy.jsx)(Lx, {
          controller: wT.autographs
        })]
      })
    }
    var hY = NT(12045);
    const mY = qN + JN;

    function WY(TT, wT) {
      const NT = [{
        sound: "rpgKnifeSlice1",
        beat: qN,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: qN,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: qN,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: qN,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: qN,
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
        XW: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: mY + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        XW: !0,
        beat: mY + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: mY + 60,
        lead: 180,
        volume: .5 + .06 * TT,
        rate: .82 + .07 * TT
      }];
      return TT >= 4 && NT.push({
        sound: "exp_levelup",
        beat: mY + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), wT && NT.push({
        sound: "trumpetFlare",
        beat: mY + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), NT.push({
        sound: "harp_pling",
        beat: zN,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), NT
    }
    class BY {
      constructor(TT) {
        this.deps = TT, this.pending = new Map, this.localHook = null
      }
      hookWaiting(TT, wT) {
        this.pending.delete(TT);
        const NT = this.deps.now();
        if (null === wT) {
          var dT;
          if ((null === (dT = this.localHook) || void 0 === dT ? void 0 : dT.hookId) === TT) {
            const TT = NT >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(TT)
          }
          return
        }
        const yT = NT + wT;
        this.settle(TT, yT) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(TT, {
          untilMs: NT + 1e3,
          biteAtMs: yT
        }))
      }
      getLocalHook() {
        var TT, wT;
        return null !== (TT = null === (wT = this.localHook) || void 0 === wT ? void 0 : wT.hookId) && void 0 !== TT ? TT : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const TT = this.deps.now();
        for (const [wT, {
            untilMs: NT,
            biteAtMs: dT
          }] of this.pending)(this.settle(wT, dT) || TT > NT) && this.pending.delete(wT)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(TT, wT) {
        const NT = this.deps.getLineOwner(TT);
        if (null === NT) return !1;
        if (!this.deps.isLocalPlayer(NT)) return !0;
        if (this.localHook = {
            hookId: TT,
            biteAtMs: wT
          }, !this.deps.isHushWaiting()) {
          const [wT, NT] = this.deps.getHookPosition(TT);
          this.deps.onCastLanded(wT, NT)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var FY = NT(3777);
    const RY = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      SY = {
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
    class AY {
      constructor(TT) {
        this.deps = TT, this.tell = null
      }
      receiveTell(TT) {
        let {
          biteTellTier: wT
        } = TT;
        this.tell = {
          tier: wT,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(TT) {
        const wT = this.tell;
        if (this.tell = null, !TT) return;
        const NT = null !== wT && this.deps.now() - wT.atMs <= 3e3 ? wT.tier : 0;
        this.deps.vibrate(RY[NT])
      }
      burstAtHook() {
        const TT = this.tell,
          wT = this.deps.getLocalHookPosition();
        null === TT || TT.burst || null === wT || (TT.burst = !0, this.deps.playParticles(function(TT, wT) {
          let [NT, dT, yT] = wT;
          const {
            count: rT,
            rise: xT,
            colour: YT
          } = SY[TT], [GT, oT, VT] = YT;
          return {
            texture: "glint",
            pos1: [NT - .3, dT, yT - .3],
            pos2: [NT + .3, dT + .2, yT + .3],
            dir1: [-.6, xT, -.6],
            dir2: [.6, 1.4 * xT, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: rT,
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
              minColor: [GT, oT, VT, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [GT, oT, VT, 0],
              maxColor: [GT, oT, VT, 0]
            }],
            blendMode: FY.g.Add,
            hideDist: 48
          }
        }(TT.tier, wT)))
      }
    }
    var DY = NT(1475),
      MY = NT(2499),
      uY = NT(46),
      fY = NT(64505),
      kY = NT(884);
    const XY = kY.e.FW * kY.e.playerEyeToHeightRatio;
    class UY {
      constructor(TT) {
        this.host = TT, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      Qh(TT) {
        this.lava = TT, this.nextUpdateAt = 0
      }
      wm() {
        var TT;
        const wT = this.host.now();
        if (wT < this.nextUpdateAt) return;
        this.nextUpdateAt = wT + 250;
        const NT = this.host.playerPosition(),
          dT = NT && this.findNearest([NT[0], NT[1] + XY, NT[2]]);
        if (!dT || dT.distance >= 40) return void this.stop();
        const yT = .5 * Math.min(1, (40 - dT.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(yT) : this.loop = this.host.play("lavaFlow", yT, dT.position, 40 + XY, 9, !0), null === (TT = this.loop) || void 0 === TT || TT.setPosition(dT.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var TT;
        null === (TT = this.loop) || void 0 === TT || TT.stop(), this.loop = null
      }
      findNearest(TT) {
        let wT = -1,
          NT = 1 / 0;
        for (let dT = 0; dT < this.lava.length; dT += 3) {
          const yT = this.lava[dT] - TT[0],
            rT = this.lava[dT + 1] - TT[1],
            xT = this.lava[dT + 2] - TT[2],
            YT = yT * yT + rT * rT + xT * xT;
          YT < NT && (NT = YT, wT = dT)
        }
        return wT < 0 ? null : {
          position: [this.lava[wT], this.lava[wT + 1], this.lava[wT + 2]],
          distance: Math.sqrt(NT)
        }
      }
    }
    var lY = NT(2622),
      bY = NT(64120);
    const gY = {
      "Grey Portal": "Gray"
    };
    for (const jY of mT.Ic) gY[`${jY} Portal`] = jY;
    const eY = Object.keys(gY),
      LY = Object.fromEntries(eY.map((TT => [TT, (0, mT.O)(mT.y[`${(0,mT.Jd)(gY[TT])}Team`])])));
    Object.fromEntries(eY.map((TT => [TT, mT.y[`${(0,mT.Jd)(gY[TT])}UiText`]])));
    class EY {
      constructor(TT, wT) {
        this.presentation = TT, this.portal = wT, this.unlocked = void 0
      }
      Qh(TT) {
        const wT = !1 === this.unlocked && TT;
        this.unlocked = TT, this.wm();
        const {
          min: NT,
          max: dT,
          unlockedBlock: yT
        } = this.portal;
        if (wT && this.presentation.hasChunk(...NT)) {
          const [TT, wT, rT] = LY[yT];
          this.presentation.playParticles({
            pos1: [...NT],
            pos2: dT.map((TT => TT + 1)),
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
              minColor: [TT, wT, rT, 1],
              maxColor: [Math.min(255, TT + 55), Math.min(255, wT + 55), Math.min(255, rT + 90), 1]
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
      wm() {
        var TT;
        const wT = this.unlocked ? this.portal.unlockedBlock : null !== (TT = this.portal.lockedBlock) && void 0 !== TT ? TT : "Light Gray Portal",
          {
            min: NT,
            max: dT
          } = this.portal;
        for (let yT = NT[0]; yT <= dT[0]; yT++)
          for (let TT = NT[1]; TT <= dT[1]; TT++)
            for (let rT = NT[2]; rT <= dT[2]; rT++) this.presentation.hasChunk(yT, TT, rT) && this.presentation.mD(yT, TT, rT) !== wT && this.presentation.fm(yT, TT, rT, wT)
      }
    }
    var iY = NT(64563);
    NT(64552);
    const cY = {
        farming_1: {
          raises: TT => "NPC" === TT.type && "chef" === TT.variation,
          rise: .4
        },
        fishing_1: {
          raises: TT => "Draugr Warper" === TT.type,
          rise: .4
        }
      },
      KY = (TT, wT, NT, dT) => {
        let {
          localPlayerId: rT
        } = dT;
        const xT = new yy({
          translate: (TT, wT) => (0, Wy.A)(DY.f.get().getCurrentLanguageCode(), TT, wT),
          translateWithIcons: (TT, wT) => (0, Wy.u)(DY.f.get().getCurrentLanguageCode(), TT, wT),
          setMenuOpen: TT => {
            TT ? (0, OT.F)() : (0, OT.m)()
          },
          dismissMenu: OT.n,
          publishSkills: TT => {
            CT.h.Xh(nw, TT, !0)
          },
          publishQuests: TT => {
            CT.h.Xh(Cw, TT, !0)
          },
          publishQuestNotification: TT => {
            CT.h.Xh(Zw, TT, !0)
          },
          publishDungeons: TT => {
            CT.h.Xh(Qw, TT, !0)
          },
          publishCollections: TT => {
            CT.h.Xh(DN, TT, !0)
          },
          publishMap: TT => {
            CT.h.Xh(VT, TT, !0)
          },
          publishHud: TT => {
            CT.h.Xh(wy, TT, !0)
          },
          publishPortalTransit: TT => {
            CT.h.Xh(uN, TT, !0)
          },
          isLoadingScreenUp: () => Yy.b.get("loadingOverlayVisible"),
          publishDailyReward: TT => {
            CT.h.Xh(XN, TT, !0)
          },
          publishMailbox: TT => {
            CT.h.Xh(eN, TT, !0)
          },
          publishQuestGraph: TT => {
            CT.h.Xh(EN, TT, !0)
          },
          publishForge: TT => {
            CT.h.Xh(HN, TT, !0)
          },
          publishSmuggler: TT => {
            CT.h.Xh(Nd, TT, !0)
          },
          publishKeepersChair: TT => {
            CT.h.Xh(Vd, TT, !0)
          },
          publishReachLog: TT => {
            CT.h.Xh(md, TT, !0)
          },
          publishLampLight: TT => {
            CT.h.Xh(Ad, TT, !0)
          },
          publishMagmaward: TT => {
            CT.h.Xh(Md, TT, !0)
          },
          publishGlowtide: TT => {
            CT.h.Xh(fd, TT, !0)
          },
          publishGlowMeter: TT => {
            CT.h.Xh(Xd, TT, !0)
          },
          publishHushWait: TT => {
            CT.h.Xh(ld, TT, !0)
          },
          publishPassage: TT => {
            CT.h.Xh(rd, TT, !0)
          },
          publishTideCharts: TT => {
            CT.h.Xh(gd, TT, !0)
          },
          publishRegulars: TT => {
            CT.h.Xh(qd, TT, !0)
          },
          publishHiddenWaters: TT => {
            CT.h.Xh(vd, TT, !0)
          },
          publishDialogue: TT => {
            CT.h.Xh(Od, TT, !0)
          },
          publishAutographs: TT => {
            CT.h.Xh(Qd, TT, !0)
          },
          onDailyRewardStarted: TT => {
            LT.playSound(rT, TT.day === lT ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (TT, wT) => {
            LT.playSound(rT, "exp_collect", .35, 1 + .6 * TT / (wT - 1)), CT.h.Xh(UN, TT === wT - 1)
          },
          onDailyRewardItemLanded: TT => {
            LT.playSound(rT, "pickUp", .6, 1 + .15 * TT)
          },
          onMailboxStarted: () => {
            LT.playSound(rT, "rpgMetalClick", .6, 1), LT.playSound(rT, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            LT.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: uY.k,
          requestTracking: TT => {
            LT.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: TT
            })
          },
          requestDungeonEnter: (TT, wT) => {
            LT.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: TT,
              dungeonEnterDifficulty: wT
            })
          },
          requestQuestJump: TT => {
            LT.sendMessageToServer(iT, {
              devQuestsAction: "jump",
              devQuestsQuestId: TT
            })
          },
          requestQuestArrive: (TT, wT) => {
            LT.sendMessageToServer(iT, {
              devQuestsAction: "arrive",
              devQuestsQuestId: TT,
              devQuestsCompletes: wT
            })
          },
          requestForge: TT => {
            let {
              blade: wT,
              guard: NT,
              handle: dT
            } = TT;
            LT.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: wT,
              forgeGuard: NT,
              forgeHandle: dT
            })
          },
          requestDialogue: () => {
            LT.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (TT, wT) => {
            LT.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: TT,
              smugglerSlot: wT
            })
          },
          requestKeepersChairAim: TT => {
            LT.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: TT
            })
          },
          requestReachLogOpen: () => {
            LT.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: TT => {
            LT.sendMessageToServer("skyblockLampLightCommand", TT)
          },
          requestTravel: TT => {
            LT.sendMessageToServer("skyblockMapTravel", TT)
          }
        });
        let YT, GT, oT, hT, WT, BT, DT, MT, uT, fT, UT, bT, eT, LT, ET = null;
        const cT = cY[null !== NT && void 0 !== NT ? NT : ""],
          qT = (TT, wT) => {
            null !== cT && void 0 !== cT && cT.raises(wT) && LT.setNametagOffset(TT, cT.rise)
          },
          aT = new AY({
            getLocalHookPosition: () => {
              const TT = pT.getLocalHook();
              return null !== TT && LT.checkValid(TT) ? LT.XM(TT) : null
            },
            playParticles: TT => {
              LT.playParticleEffect(TT)
            },
            vibrate: TT => {
              ZT.g.play("fishBite", TT)
            },
            now: () => performance.now()
          }),
          pT = new BY({
            getLineOwner: TT => LT.checkValid(TT) ? LT.getLineOwner(TT) : null,
            isLocalPlayer: TT => LT.isLocalPlayer(TT),
            getHookPosition: TT => {
              const [wT, , NT] = LT.XM(TT);
              return [wT, NT]
            },
            isHushWaiting: () => {
              var TT;
              return "waiting" === (null === (TT = xT.hushWait.getSnapshot()) || void 0 === TT ? void 0 : TT.phase)
            },
            onCastLanded: (TT, wT) => {
              xT.tideCharts.castLanded(TT, wT)
            },
            onLocalHookSettled: () => {
              aT.onLocalHookSettled()
            },
            onLocalWaitEnded: TT => {
              aT.onLocalWaitEnded(TT)
            },
            now: () => performance.now()
          }),
          IT = new UY({
            now: () => performance.now(),
            playerPosition: () => LT.checkValid(rT) ? LT.XM(rT) : null,
            play: (TT, wT, NT, dT, yT, xT) => LT.playSound(rT, TT, wT, 1, {
              vT: NT,
              maxHearDist: dT,
              refDistance: yT
            }, xT)
          }),
          tT = new Map;
        let QT;
        return {
          plugins: {
            lavaParticles: (0, JT.d)(rT, (() => !IT.listsLava))
          },
          onCreate: TT => {
            LT = TT, ET = new bY.SkyblockEntityFacing(TT, cT ? qT : null), xT.portalTransit.resumeArrival(null !== NT && void 0 !== NT ? NT : null), (null !== NT && void 0 !== NT ? NT : yT) === yT && (QT = CT.h.subscribe("toggleMenu", (TT => {
              "inventory|Workbench" === TT && "cross_to_hub" === xT.quests.getTrackedQuestId() && LT.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [dT, yT] of Object.entries(null !== (wT = KT[null !== NT && void 0 !== NT ? NT : ""]) && void 0 !== wT ? wT : {})) {
              var wT;
              tT.set(dT, new EY({
                hasChunk: (wT, NT, dT) => TT.isBlockInLoadedChunk(wT, NT, dT),
                mD: (wT, NT, dT) => TT.blockIdToBlockName(TT.getBlockId(wT, NT, dT)),
                fm: (wT, NT, dT, yT) => {
                  TT.fm(wT, NT, dT, yT)
                },
                playParticles: wT => {
                  TT.playParticleEffect(wT)
                }
              }, yT))
            }
            eT = (0, lY.d)((TT => (0, lw.f)(TT) ? (0, lw.b)(TT) : null)), xT.resolveItemName = (wT, NT) => {
              const dT = TT.getItemStat(rT, wT, "displayName");
              return dT && "object" === typeof dT && "translationKey" in dT ? NT(dT.translationKey, (0, Wy.s)(dT.params, MY.c.shown)) : "string" === typeof dT ? NT(dT) : wT
            }, xT.quests.notifications.onShown = TT => {
              "quest" === TT ? LT.playSound(rT, "magicAccent1", 1, 1) : "skillLevel" === TT ? LT.playSound(rT, "magicAccent1", 1, .6) : "landmark" === TT ? LT.playSound(rT, "trumpetFlare", 1, .6) : "npcNote" === TT ? LT.playSound(rT, "magicAccent2", .8, 1.1) : "started" === TT ? LT.playSound(rT, (0, hY.g)("bigDrumSwish"), 1, 1) : LT.playSound(rT, (0, hY.g)("rpgHandleSmallLeather"), 1, 1)
            }, xT.forge.onPartSelected = () => {
              LT.playSound(rT, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, xT.forge.onOpened = () => {
              ! function(TT) {
                TT.preloadSounds(WY(4, !0).map((TT => TT.sound)))
              }(TT)
            }, xT.forge.onForgeStarted = (wT, NT, dT) => function(TT, wT, NT, dT, yT) {
              const rT = [],
                xT = [],
                YT = NT => {
                  const dT = TT.playSound(wT, NT.XW ? (0, hY.g)(NT.sound) : NT.sound, NT.volume, NT.rate);
                  dT && (xT.push(dT), void 0 !== NT.cutAfter && rT.push(setTimeout((() => {
                    dT.fade(dT.getVolume(), 0, 300)
                  }), NT.cutAfter)))
                };
              for (const GT of WY(NT, dT)) yT ? rT.push(setTimeout((() => {
                YT(GT)
              }), Math.max(0, GT.beat - GT.lead / GT.rate))) : GT.beat !== qN && "magicAccent2" !== GT.sound && "trumpetFlare" !== GT.sound || YT(GT);
              return () => {
                for (const TT of rT) clearTimeout(TT);
                for (const TT of xT) TT.fade(TT.getVolume(), 0, 120)
              }
            }(TT, rT, wT, NT, dT), xT.smuggler.onBought = () => {
              (0, fY.d)(LT, rT)
            }, xT.compass.register(new FT(xT.map, !0)), xT.compass.register(new FT(xT.map, !1)), xT.compass.register(new ST(xT.map)), xT.compass.register(new AT((() => xT.quests.getSnapshot().compassTarget)));
            for (const NT of ["enemy", "npc"]) xT.compass.register(new RT(xT.map, NT, (wT => TT.checkValid(wT) ? TT.XM(wT) : void 0), (wT => TT.isAlive(wT))))
          },
          onAfterRender: (TT, wT) => {
            const NT = LT.checkValid(rT) ? LT.XM(rT) : null;
            xT.navigation.afterRender(NT, performance.now(), wT), xT.glowtide.afterRender(NT, wT.cameraHeading), xT.tideCharts.afterRender(NT), pT.afterRender()
          },
          onClose: () => {
            var TT, wT, NT, dT, yT, rT, VT, mT, BT, FT, RT, ST, AT, kT, XT;
            QT && CT.h.unsubscribe(QT), null === (TT = eT) || void 0 === TT || TT(), IT.dispose(), null === (wT = ET) || void 0 === wT || wT.dispose(), pT.dispose(), xT.dispose(), null === (NT = YT) || void 0 === NT || NT(), null === (dT = GT) || void 0 === dT || dT(), null === (yT = oT) || void 0 === yT || yT(), null === (rT = hT) || void 0 === rT || rT(), null === (VT = WT) || void 0 === VT || VT(), null === (mT = DT) || void 0 === mT || mT(), null === (BT = undefined) || void 0 === BT || BT(), null === (FT = MT) || void 0 === FT || FT(), null === (RT = uT) || void 0 === RT || RT(), null === (ST = fT) || void 0 === ST || ST(), null === (AT = UT) || void 0 === AT || AT(), null === (kT = undefined) || void 0 === kT || kT(), null === (XT = bT) || void 0 === XT || XT()
          },
          onPlayerChangeBlock: (TT, wT, dT, yT, YT, GT) => {
            if (TT === rT && "Air" === GT) {
              const TT = LT.getClientOption(rT, "creative");
              xT.skills.predictBlock([wT, dT, yT], YT, TT);
              const GT = function(TT, wT) {
                  if ("hub" === wT || "farming_1" === wT || "mining_1" === wT) return !zT.has(TT) || "hub" !== wT && "mining_1" !== wT ? Object.hasOwn(PT, TT) ? PT[TT] : void 0 : jT
                }(YT, NT),
                oT = ("hub" === NT || "mining_1" === NT) && (mT.Zc.some((TT => TT === YT)) || Object.hasOwn(sT, YT) || "mining_1" === NT && "Block of Coal" === YT);
              TT || void 0 === GT && !oT || LT.fm(wT, dT, yT, null !== GT && void 0 !== GT ? GT : jT)
            }
          },
          onPlayerAttackEntity: (TT, wT) => {
            if (TT !== rT || "Player" !== LT.getEntityType(wT)) return;
            const [NT, dT, yT] = LT.XM(wT);
            LT.burstParticlePreset("critical", [NT, dT + 1, yT], 10)
          },
          onChangeBlockFail: TT => {
            for (const {
                bw: wT
              }
              of TT) xT.skills.rejectBlock(wT)
          },
          onReceivedMessageFromServer: (TT, wT) => {
            if ("skyblockGatedPortal" === TT) {
              var NT;
              const [TT, dT] = wT;
              return void(null === (NT = tT.get(TT)) || void 0 === NT || NT.Qh(dT))
            }
            if ("skyblockDailyReward" === TT) return void xT.dailyReward.Qh(wT);
            if ("skyblockMailbox" === TT) return void xT.mailbox.Qh(wT);
            if ("skyblockPortalTransit" === TT) return void xT.portalTransit.Qh(wT);
            if ("skyblockLava" === TT) return void IT.Qh(wT);
            if ("skyblockForge" === TT) return void xT.forge.Qh(wT);
            if ("skyblockMagmaward" === TT) return void xT.magmaward.Qh(wT);
            if ("skyblockGlowtide" === TT) return void xT.glowtide.Qh(wT);
            if ("skyblockGlowMeter" === TT) return void xT.glowMeter.Qh(wT);
            if ("skyblockHushWait" === TT) return void xT.hushWait.Qh(wT);
            if ("skyblockPassage" === TT) {
              const TT = wT;
              return xT.passage.Qh(TT), xT.reachLog.receivePassagePhase(TT.passagePhase), fT ??= (0, kT.q)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: xT.passage.show
              }), void xT.keepersChair.receivePassage({
                keepersChairPassagePhase: TT.passagePhase,
                keepersChairPassageNextPhase: TT.passageNextPhase,
                keepersChairPassageTurnsInMs: TT.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === TT) {
              const TT = wT;
              return xT.tideCharts.Qh(TT), void(TT.tideCharts.length > 0 && (UT ??= (0, kT.q)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: xT.tideCharts.show
              })))
            }
            if (TT === nT.z) {
              var dT;
              const {
                hookId: TT,
                waiting: NT
              } = wT;
              return void pT.hookWaiting(TT, null !== (dT = null === NT || void 0 === NT ? void 0 : NT.remainingMs) && void 0 !== dT ? dT : null)
            }
            if ("skyblockBiteTell" === TT) return void aT.receiveTell(wT);
            if ("skyblockSmuggler" === TT) return void xT.smuggler.Qh(wT);
            if ("skyblockKeepersChair" === TT) return xT.keepersChair.Qh(wT), void xT.lampLight.setAtChair(xT.keepersChair.isAtChair());
            if ("skyblockLampLight" === TT) {
              const TT = wT;
              var yT;
              if (xT.lampLight.Qh(TT), TT.lampLightReleasing) uT ??= (0, kT.q)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  xT.lampLight.setRelease(!1)
                }
              });
              else null === (yT = uT) || void 0 === yT || yT(), uT = void 0;
              return
            }
            if ("skyblockRegulars" === TT) return void xT.regulars.Qh(wT);
            if ("skyblockHiddenWaters" === TT) return void xT.hiddenWaters.Qh(wT);
            if ("skyblockReachLog" === TT) return xT.reachLog.Qh(wT), void(MT ??= (0, kT.q)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: Bd
              },
              onClick: xT.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === TT) {
              for (const [TT, NT, dT, yT] of wT) LT.fm(TT, NT, dT, yT);
              return
            }
            if ("skyblockHud" === TT) xT.receiveHud(wT);
            else if ("skyblockMap" === TT) xT.map.Qh(wT);
            else if (TT === vT.g) xT.skills.Qh(wT);
            else if (TT === gT && "dialogue" === wT.kind) xT.dialogue.Qh(wT);
            else if (TT === gT) xT.quests.Qh(wT);
            else if ("skyblockDungeons" === TT) xT.dungeons.Qh(wT);
            else if ("sbCollections" === TT) xT.collections.Qh(wT);
            else if ("skyblockQuestGraph" === TT) xT.questGraph.Qh(wT);
            else {
              if ("skyblockAutographs" !== TT) return;
              xT.autographs.Qh(wT)
            }
            if (!GT && xT.map.getSnapshot().enabled) {
              const TT = (0, kT.q)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: xT.map.show
                }),
                wT = (0, OT.P)(xT.map.show);
              GT = () => {
                TT(), wT()
              }
            }!oT && xT.skills.getSnapshot().enabled && (oT = (0, kT.q)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: xT.skills.show
            })), !DT && xT.collections.getSnapshot().enabled && (DT = (0, kT.q)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: xT.collections.show
            })), !hT && xT.quests.getSnapshot().enabled && (hT = (0, kT.q)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: xT.quests.show
            })), !bT && xT.autographs.getSnapshot().enabled && (bT = (0, kT.q)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: xT.autographs.show
            }));
            const rT = xT.dungeons.getSnapshot().enabled;
            var VT;
            (oT || hT || rT) && BT !== rT && (BT = rT, null === (VT = WT) || void 0 === VT || VT(), WT = (0, kT.q)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: iY
              },
              disabled: !rT,
              panel: !0,
              onClick: xT.dungeons.show
            }));
            YT || (YT = (0, OT.W)((0, XT.createElement)(oY, {
              controller: xT
            }), {
              content: (0, XT.createElement)(VY, {
                controller: xT
              }),
              onClose: xT.close
            }))
          },
          wm: () => {
            var TT;
            for (const wT of tT.values()) wT.wm();
            IT.wm(), null === (TT = ET) || void 0 === TT || TT.wm(), xT.skills.wm(), xT.quests.wm(), xT.dailyReward.wm(), xT.mailbox.wm(), xT.map.wm()
          }
        }
      }
  },
  64739: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => rT,
      f: () => yT
    });
    var dT = NT(433);
    const yT = (0, dT.Ib)([0, 0, -1]),
      rT = [{
        name: "S",
        bearing: (0, dT.Ib)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, dT.Ib)([-1, 0, 0])
      }, {
        name: "N",
        bearing: yT
      }, {
        name: "W",
        bearing: (0, dT.Ib)([1, 0, 0])
      }]
  },
  64272: (TT, wT, NT) => {
    function dT(TT, wT, NT) {
      const dT = new Set,
        yT = new ResizeObserver(NT),
        rT = () => {
          const wT = new Set(document.querySelectorAll(TT));
          let rT = !1;
          for (const TT of dT) wT.has(TT) || (yT.unobserve(TT), dT.delete(TT), rT = !0);
          for (const TT of wT) dT.has(TT) || (yT.observe(TT), xT.observe(TT, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), dT.add(TT));
          rT && NT()
        },
        xT = new MutationObserver((wT => {
          wT.some((TT => "attributes" === TT.type)) && NT(), wT.some((wT => function(TT, wT, NT) {
            if ("childList" !== TT.type) return !1;
            for (const dT of TT.addedNodes)
              if (dT instanceof Element && (dT.matches(wT) || dT.querySelector(wT))) return !0;
            for (const dT of TT.removedNodes)
              if (dT instanceof Element)
                for (const TT of NT)
                  if (dT.contains(TT)) return !0;
            return !1
          }(wT, TT, dT))) && rT()
        }));
      xT.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const YT of wT) yT.observe(YT);
      return window.addEventListener("resize", NT), rT(), NT(), () => {
        yT.disconnect(), xT.disconnect(), window.removeEventListener("resize", NT)
      }
    }
    NT.d(wT, {
      b: () => dT
    })
  },
  64747: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT,
      e: () => rT
    });
    var dT = NT(64739);

    function yT(TT, wT, NT) {
      return [100 * (NT.mapMaxX - TT) / (NT.mapMaxX - NT.mapMinX), 100 * (wT - NT.mapMinZ) / (NT.mapMaxZ - NT.mapMinZ)]
    }

    function rT(TT, wT, NT, rT) {
      const [xT, YT] = yT(TT, wT, rT), GT = dT.f - NT;
      return {
        rotation: GT,
        transform: `rotate(${GT}rad) translate(-${xT}%, -${YT}%)`
      }
    }
  },
  11603: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => YT,
      g: () => GT
    });
    var dT = NT(26),
      yT = NT(1706),
      rT = NT(120);
    const xT = {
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

    function YT() {
      return (0, rT.isMobile)() && "function" === typeof navigator.vibrate
    }
    const GT = new class {
      constructor(TT) {
        this.deps = TT, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(TT, wT) {
        var NT;
        if (!this.deps.enabled()) return;
        const dT = xT[TT],
          yT = null !== wT && void 0 !== wT ? wT : dT.pattern;
        if (null === yT) return void console.warn("No vibration pattern for", TT);
        const rT = this.deps.now();
        rT - this.lastAnyAt < 40 && dT.priority < this.playingPriority || rT - (null !== (NT = this.lastAt.get(TT)) && void 0 !== NT ? NT : -1 / 0) < dT.minGapMs || rT < this.playingUntil && dT.priority < this.playingPriority || (this.lastAt.set(TT, rT), this.lastAnyAt = rT, this.playingUntil = rT + yT.reduce(((TT, wT) => TT + wT), 0), this.playingPriority = dT.priority, this.deps.vibrate(yT))
      }
    }({
      vibrate: TT => {
        navigator.vibrate([...TT])
      },
      now: () => performance.now(),
      enabled: () => YT() && dT.b.get("isTouchScreen") && dT.b.get("clientEscMenuOptions").vibration && !(0, yT.i)()
    })
  },
  40089: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => yT,
      h: () => rT
    });
    var dT = NT(78);
    class yT {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(TT) {
        if (TT !== this.value) {
          this.value = TT;
          for (const TT of this.listeners) TT()
        }
      }
      claim(TT) {
        return this.set(TT), () => {
          this.value === TT && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(TT) {
        return this.listeners.add(TT), () => {
          this.listeners.delete(TT)
        }
      }
    }

    function rT(TT) {
      const [wT, NT] = (0, dT.useState)((() => TT.get()));
      return (0, dT.useEffect)((() => (NT(TT.get()), TT.subscribe((() => {
        NT(TT.get())
      })))), [TT]), wT
    }
  },
  43252: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => BT
    });
    var dT = NT(884),
      yT = NT(43056);
    const rT = 1.2,
      xT = {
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
        aV: .5,
        fyT: !1
      },
      YT = {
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
        aV: .5,
        fyT: !1
      },
      GT = {
        physicsBodyDimensions: {
          width: dT.e.WW,
          height: dT.e.FW
        },
        hitBoxDimensions: {
          width: dT.e.WW + .4,
          height: dT.e.FW + .6
        },
        eyeHeight: dT.e.FW * dT.e.playerEyeToHeightRatio,
        rideHeight: dT.e.FW - .3,
        aV: .5,
        fyT: !1
      },
      oT = {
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
        aV: .5,
        fyT: !1
      },
      VT = {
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
        aV: .5,
        fyT: !1
      },
      hT = {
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
        aV: .5,
        fyT: !1
      },
      mT = {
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
        aV: .5,
        fyT: !1
      },
      WT = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: dT.e.WW,
            height: dT.e.FW
          },
          hitBoxDimensions: {
            width: dT.e.WW + .4,
            height: dT.e.FW + .6
          },
          eyeHeight: dT.e.FW * dT.e.playerEyeToHeightRatio,
          rideHeight: dT.e.FW - .1,
          aV: yT.e.aV,
          fyT: !0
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
        },
        Camel: {
          modelScale: rT,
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
        },
        "Cave Golem": xT,
        "Draugr Zombie": {
          ...GT,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": GT,
        "Frost Golem": xT,
        "Frost Zombie": {
          ...GT,
          defaultPose: "zombie"
        },
        "Frost Skeleton": GT,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: dT.e.WW,
            height: dT.e.FW
          },
          hitBoxDimensions: {
            width: dT.e.WW + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          aV: .5,
          fyT: !1
        },
        Wolf: oT,
        Bear: VT,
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
          aV: .5,
          fyT: !1
        },
        Stag: hT,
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
          aV: .5,
          fyT: !1
        },
        Gorilla: mT,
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
          aV: .5,
          fyT: !1
        },
        "Draugr Huntress": GT,
        "Magma Golem": xT,
        "Spirit Golem": xT,
        "Spirit Wolf": oT,
        "Spirit Bear": VT,
        "Spirit Stag": hT,
        "Spirit Gorilla": mT,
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: dT.e.WW,
            height: dT.e.FW
          },
          hitBoxDimensions: {
            width: dT.e.WW + .4,
            height: dT.e.FW + .6
          },
          eyeHeight: dT.e.FW * dT.e.playerEyeToHeightRatio,
          rideHeight: dT.e.FW - .1,
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: dT.e.WW,
            height: dT.e.FW
          },
          hitBoxDimensions: {
            width: dT.e.WW + .4,
            height: dT.e.FW + .6
          },
          eyeHeight: dT.e.FW * dT.e.playerEyeToHeightRatio,
          rideHeight: dT.e.FW - .1,
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
        },
        Zombie: {
          ...GT,
          defaultPose: "zombie"
        },
        Skeleton: GT,
        Mummy: {
          ...GT,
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
        },
        "Iron Guardian": YT,
        "Gold Guardian": YT,
        "Diamond Guardian": YT,
        "Moonstone Guardian": YT,
        "Iron Goofy Golem": YT,
        "Gold Goofy Golem": YT,
        "Diamond Goofy Golem": YT,
        "Moonstone Goofy Golem": YT,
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
          aV: .5,
          fyT: !1
        }
      };

    function BT(TT) {
      return WT[TT]
    }
  },
  41081: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => dT
    });
    const dT = {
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
  40017: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => yT,
      g: () => dT
    });
    const dT = "skyblockSkills",
      yT = "skills_test_gym"
  },
  64772: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  64778: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  64782: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  64788: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  64797: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  64801: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  64805: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  64808: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  64810: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  64815: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  64820: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  64827: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  64834: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  64838: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);