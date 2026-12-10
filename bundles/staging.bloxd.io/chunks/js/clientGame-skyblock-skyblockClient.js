export const id = 34;
export const ids = [34, 67];
export const modules = {
  64555: (rr, Wr, or) => {
    var mr = {
      "./combat_1.png": 64563,
      "./dungeon_crumbling_crypt.png": 64565,
      "./dungeon_frozen_hollow.png": 64574,
      "./dungeon_wildwood_grove.png": 64582,
      "./dungeons.png": 64591,
      "./farming_1.png": 64594,
      "./fishing_1.png": 64598,
      "./hub.png": 64604,
      "./island.png": 64610,
      "./mining_1.png": 64614,
      "./mining_1_bridge.png": 64621,
      "./mining_1_gallery.png": 64628,
      "./mining_1_hollow.png": 64636,
      "./mining_1_village.png": 64644
    };

    function xr(rr) {
      var Wr = Vr(rr);
      return or(Wr)
    }

    function Vr(rr) {
      if (!or.o(mr, rr)) {
        var Wr = new Error("Cannot find module '" + rr + "'");
        throw Wr.code = "MODULE_NOT_FOUND", Wr
      }
      return mr[rr]
    }
    xr.keys = function() {
      return Object.keys(mr)
    }, xr.resolve = Vr, rr.exports = xr, xr.id = 64555
  },
  40486: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Ur,
      d: () => Dr,
      h: () => Er,
      j: () => Kr,
      k: () => Sr,
      n: () => pr,
      r: () => zr
    });
    var mr = or(37380),
      xr = or(3976),
      Vr = or(3978),
      Zr = or(11231),
      dr = or(1725),
      Rr = or(40055),
      gr = or(68),
      Xr = or(79),
      nr = or(1425);

    function Sr() {
      var rr;
      return (0, dr.i)(xr.h, (0, xr.y)()), (0, nr.jsx)(nr.Fragment, {
        children: null === (rr = (0, xr.y)()) || void 0 === rr ? void 0 : rr.content
      })
    }

    function Er(rr) {
      var Wr;
      let {
        show: or
      } = rr;
      (0, dr.i)(xr.h, (0, xr.y)());
      const Rr = null === (Wr = (0, xr.y)()) || void 0 === Wr ? void 0 : Wr.menu;
      return (0, gr.useEffect)((() => {
        var rr;
        or || (null === Rr || void 0 === Rr || null === (rr = Rr.onClose) || void 0 === rr || rr.call(Rr), (0, Vr.n)())
      }), [or, Rr]), (0, gr.useEffect)((() => or ? (0, Zr.f)(Vr.w, Vr.e) : void 0), [or]), (0, nr.jsx)(mr.b, {
        showing: or,
        globallyUniqueKey: "clientGameMenu",
        children: null === Rr || void 0 === Rr ? void 0 : Rr.content
      })
    }
    const Br = new Map;

    function Nr(rr) {
      let Wr = Br.get(rr);
      return Wr || (Wr = new Rr.d, Br.set(rr, Wr)), Wr
    }

    function Ur(rr) {
      let {
        placement: Wr = "bottom"
      } = rr;
      const or = (0, gr.useRef)(null);
      return (0, gr.useLayoutEffect)((() => Nr(Wr).claim(or.current)), [Wr]), (0, nr.jsx)("div", {
        ref: or,
        id: `clientGameHud-${Wr}`,
        style: {
          display: "contents"
        }
      })
    }

    function zr(rr) {
      return (0, Rr.h)(Nr(rr))
    }

    function Dr(rr) {
      let {
        children: Wr,
        placement: or = "bottom"
      } = rr;
      const mr = zr(or);
      return mr ? (0, Xr.createPortal)(Wr, mr) : null
    }
    const pr = new Rr.d;

    function Kr() {
      const rr = (0, Rr.h)(pr);
      return (0, nr.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === rr ? void 0 : {
          "--top-hud-floor": `${rr}px`
        },
        children: (0, nr.jsx)(Ur, {
          placement: "topCentre"
        })
      })
    }
  },
  7050: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Ur,
      f: () => zr
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(68),
      Zr = or(1329),
      dr = or(7052),
      Rr = or(2286),
      gr = or(3951),
      Xr = or(7058),
      nr = or(1425);
    const Sr = new WeakMap;
    let Er = 0;

    function Br(rr) {
      let Wr = Sr.get(rr);
      return void 0 === Wr && (Wr = Er++, Sr.set(rr, Wr)), Wr
    }

    function Nr(rr) {
      let {
        piece: Wr
      } = rr;
      return "space" === Wr.kind ? (0, nr.jsx)(nr.Fragment, {
        children: Wr.text
      }) : (0, nr.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${Wr.delayMs}ms`
        },
        children: (0, nr.jsx)(dr.b, {
          text: "icon" === Wr.kind ? `[[${Wr.icon}]]` : Wr.text
        })
      })
    }

    function Ur(rr) {
      let {
        display: Wr
      } = rr;
      const {
        selectedLanguage: or
      } = (0, Zr.v)(), mr = (0, Vr.useMemo)((() => (0, Xr.b)((0, Xr.d)(Wr).plan.pieces)), [Wr, or.code]);
      return (0, nr.jsxs)("div", {
        className: xr()("Dialogue", {
          DialogueAnimateIn: !1 !== Wr.animateIn
        }),
        children: [Wr.speakerName && (0, nr.jsx)(Rr.d, {
          text: Wr.speakerName,
          className: "DialogueSpeaker"
        }), (0, nr.jsx)("p", {
          className: "DialogueLine",
          children: mr.map(((rr, Wr) => 1 === rr.length && "space" === rr[0].kind ? rr[0].text : (0, nr.jsx)("span", {
            className: "DialogueGlue",
            children: rr.map(((rr, Wr) => (0, nr.jsx)(Nr, {
              piece: rr
            }, Wr)))
          }, Wr)))
        })]
      })
    }
    const zr = (0, Vr.memo)((function() {
      const rr = (0, gr.n)("dialogue");
      return (0, nr.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: rr && (0, nr.jsx)(Ur, {
          display: rr
        }, Br(rr))
      })
    }))
  },
  7052: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => dr
    });
    var mr = or(68),
      xr = or(412),
      Vr = or(2439),
      Zr = or(1425);

    function dr(rr) {
      let {
        text: Wr
      } = rr;
      const or = [];
      let dr = "";
      return (0, xr._b)(Wr).forEach(((rr, Wr) => {
        if ("string" === typeof rr || !(0, Vr.d)(rr.icon)) return void(dr += "string" === typeof rr ? rr : rr.icon);
        const xr = Math.max(0, dr.trimEnd().search(/\S{1,12}$/));
        or.push((0, Zr.jsxs)(mr.Fragment, {
          children: [dr.slice(0, xr), (0, Zr.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [dr.slice(xr), (0, Zr.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": rr.icon,
              children: (0, Zr.jsx)(Vr.b, {
                itemName: rr.icon,
                amount: 0
              })
            })]
          })]
        }, Wr)), dr = ""
      })), or.push(dr), (0, Zr.jsx)(Zr.Fragment, {
        children: or
      })
    }
  },
  37380: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Vr
    });
    var mr = or(6273),
      xr = or(6278);

    function Vr(rr) {
      let {
        children: Wr,
        showing: or,
        globallyUniqueKey: Vr,
        alwaysMountChildren: Zr = !1,
        doGameplayStartStopOnShow: dr = !0,
        keepsMovement: Rr = !1
      } = rr;
      return (0, xr.b)(!0, or, Vr, Rr), (0, mr.d)(dr, or), or || Zr ? Wr : null
    }
  },
  11231: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr,
      f: () => xr
    });
    let mr = null;
    const xr = function(rr) {
        const Wr = {
          cycle: rr,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return mr = Wr, () => {
          mr === Wr && (mr = null)
        }
      },
      Vr = () => {
        var rr;
        return null !== (rr = mr) && void 0 !== rr && rr.canCycle() ? mr.cycle : null
      }
  },
  40192: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => xr,
      f: () => Vr
    });
    const mr = new WeakMap;

    function xr(rr, Wr) {
      return mr.set(rr, Wr), rr
    }

    function Vr(rr) {
      var Wr;
      return null !== (Wr = mr.get(rr)) && void 0 !== Wr ? Wr : null
    }
  },
  64264: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => mr
    });
    class mr {
      constructor(rr, Wr, or) {
        this.Un = rr, this.beforeOpen = Wr, this.afterClose = or, this.open = !1, this.wE = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.wE && (this.open = !0, this.beforeOpen(this), this.emit())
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
        this.open = !1, this.emit(), this.wE = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.wE || (this.snapshot = this.buildSnapshot(), this.Un(this.snapshot))
      }
    }
  },
  63924: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      SkyblockEntityFacing: () => dr,
      needsSkyblockEntityFacing: () => Zr
    });
    var mr = or(697),
      xr = or(3673),
      Vr = or(52836);

    function Zr(rr, Wr) {
      if (rr.metaInfo === mr.b || "Iron Guardian" === rr.type || "Gold Guardian" === rr.type) return !0;
      if ("Pig" === rr.type) return "sitting" === rr.pose;
      if ("Person" !== rr.meshKind || void 0 === rr.meshOpts) return !1;
      let or = null === Wr || void 0 === Wr ? void 0 : Wr.get(rr.meshOpts);
      if (void 0 === or) {
        var Vr, Zr;
        const mr = (0, xr.g)(rr);
        or = !1, "pig_napoleon" === (null === mr || void 0 === mr || null === (Vr = mr.opts.textures) || void 0 === Vr ? void 0 : Vr.head) ? or = !0 : "npc_pig_head" === (null === mr || void 0 === mr || null === (Zr = mr.opts.textures) || void 0 === Zr ? void 0 : Zr.head) && (or = "sitting" === mr.opts.pose || "sitting"), Wr && (Wr.size >= 256 && Wr.clear(), Wr.set(rr.meshOpts, or))
      }
      return "sitting" === or ? "sitting" === rr.pose : or
    }(0, Vr.c)("skyblock", ((rr, Wr) => {
      Wr.setFacingTolerance(Zr(rr) ? 0 : null)
    }));
    class dr {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = rr, this.alsoVisit = Wr, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = rr => {
          var Wr;
          const or = this.api.getEntityInfo(rr);
          or && (Zr(or, this.meshFacingCache) && (this.api.setFacingTolerance(rr, 0), this.nextFacing.add(rr)), null === (Wr = this.alsoVisit) || void 0 === Wr || Wr.call(this, rr, or))
        }
      }
      yn() {
        const {
          api: rr
        } = this, Wr = this.nextFacing;
        rr.forEachEntity(this.visit);
        for (const or of this.facing) Wr.has(or) || rr.setFacingTolerance(or, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = Wr
      }
      dispose() {
        for (const rr of this.facing) this.api.setFacingTolerance(rr, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  64553: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => Gd
    });
    var mr = or(44183);
    const xr = "island";
    var Vr = or(64542);

    function Zr(rr, Wr, or) {
      const mr = "local" === Wr,
        Zr = rr.background,
        Rr = Wr => Zr ? (0, Vr.b)(Wr[0] - rr.mapOrigin[0], Wr[2] - rr.mapOrigin[2], Zr.bounds) : [50, 50],
        gr = (rr.insideDungeon ? [] : rr.landmarks).map((rr => {
          var Wr, mr;
          return {
            id: rr.id,
            name: or(rr.visited && rr.nameKey ? null !== (Wr = rr.mapLabelKey) && void 0 !== Wr ? Wr : rr.nameKey : "skyblockGame:mapUnknown"),
            icon: rr.visited && null !== (mr = rr.icon) && void 0 !== mr ? mr : "unknown",
            visited: rr.visited,
            current: !1,
            position: Rr(rr.position),
            travelKind: "landmark",
            travelId: rr.id
          }
        })),
        Xr = rr.zones.map((Wr => {
          var mr;
          return {
            id: Wr.id,
            name: or(Wr.visited && Wr.nameKey ? Wr.nameKey : "skyblockGame:mapUnknown"),
            icon: Wr.visited && null !== (mr = Wr.icon) && void 0 !== mr ? mr : "unknown",
            visited: Wr.visited,
            current: Wr.id === rr.zoneId,
            position: Wr.position,
            thumbnail: Wr.visited ? Wr.id : void 0,
            travelKind: "zone",
            travelId: Wr.id
          }
        })),
        nr = rr.insideDungeon || !Zr ? [] : rr.portals.map((rr => {
          var Wr;
          return {
            id: rr.id,
            name: or(null !== (Wr = rr.nameKey) && void 0 !== Wr ? Wr : "skyblockGame:mapUnknown"),
            icon: rr.visited ? "dungeons" === rr.destination ? "portal_orange" : "portal" : "unknown",
            visited: rr.visited,
            current: !1,
            position: Rr(rr.position),
            colour: rr.colour,
            travelKind: "zone",
            travelId: rr.destination
          }
        })),
        Sr = mr ? gr : Xr,
        Er = Sr.filter((rr => rr.visited)).length,
        Br = Zr ? (Zr.bounds.mapMaxX - Zr.bounds.mapMinX) / (Zr.bounds.mapMaxZ - Zr.bounds.mapMinZ) : 2,
        Nr = Zr ? JSON.stringify([Zr.bounds, rr.mapOrigin]) : "";
      return {
        local: mr,
        points: Sr,
        portals: mr ? nr : [],
        progress: Sr.length ? or("skyblockGame:mapDiscovered", {
          current: String(Er),
          total: String(Sr.length)
        }) : null,
        percent: Sr.length ? 100 * Er / Sr.length : 0,
        canTravel: [...Sr, ...mr ? nr : []].some((rr => rr.visited && !rr.current)),
        noLandmarks: mr && !rr.insideDungeon && 0 === gr.length,
        background: Zr ? {
          imageKey: Zr.imageKey,
          fallbackImageKey: rr.zoneId,
          geometryKey: Nr,
          label: or(Zr.labelKey),
          colour: Zr.backgroundColour,
          ratio: Br
        } : null,
        connections: dr(rr.zones),
        minimap: Zr ? {
          imageKey: Zr.imageKey,
          fallbackImageKey: rr.zoneId,
          geometryKey: Nr,
          label: or(Zr.labelKey),
          colour: Zr.backgroundColour,
          caption: or(rr.zoneId === xr ? "skyblockGame:zoneIsland" : Zr.labelKey),
          width: (Zr.bounds.mapMaxX - Zr.bounds.mapMinX) / Zr.minimapSpan * 100 + "%",
          height: (Zr.bounds.mapMaxZ - Zr.bounds.mapMinZ) / Zr.minimapSpan * 100 + "%",
          markers: [...gr, ...nr]
        } : null
      }
    }

    function dr(rr) {
      const Wr = new Set;
      return rr.flatMap((or => or.connections.flatMap((mr => {
        const xr = rr.find((rr => rr.id === mr)),
          Vr = [or.id, mr].sort().join("|");
        return !xr || Wr.has(Vr) ? [] : (Wr.add(Vr), [{
          id: `${or.id}-${mr}`,
          start: or.position,
          end: xr.position,
          explored: or.visited && xr.visited
        }])
      }))))
    }
    var Rr = or(64264);
    class gr extends Rr.e {}
    const Xr = "skyblockMapView";
    class nr extends gr {
      constructor(rr, Wr, or) {
        let xr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Vr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Zr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(rr, xr, Vr), this.requestTravel = Wr, this.translate = or, this.now = Zr, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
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
        }, this.travel = (rr, Wr) => {
          if (!this.map || this.pending || this.wE) return;
          const or = ("zone" === rr ? this.map.zones : this.map.landmarks).find((rr => rr.id === Wr));
          if (or) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in or && !or.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (or.visited)
              if ("zone" === rr && Wr === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const or = ++this.nextRequestId;
                this.pending = {
                  requestId: or,
                  expiresAt: this.now() + mr.b
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: rr,
                  mapTravelTargetId: Wr,
                  mapTravelRequestId: or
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
      Tn(rr) {
        var Wr;
        if (!this.wE)
          if ("entities" !== rr.kind)
            if ("open" !== rr.kind) {
              var or, mr;
              if ("snapshot" === rr.kind)(null === (or = rr.snapshot) || void 0 === or ? void 0 : or.zoneId) !== (null === (mr = this.map) || void 0 === mr ? void 0 : mr.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = rr.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === rr.kind) {
                var xr;
                rr.requestId === (null === (xr = this.pending) || void 0 === xr ? void 0 : xr.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (rr.requestId === (null === (Wr = this.pending) || void 0 === Wr ? void 0 : Wr.requestId)) {
                var Vr;
                this.pending = null, this.feedbackKey = null !== (Vr = rr.errorKey) && void 0 !== Vr ? Vr : "", null === rr.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = rr.entities
      }
      yn() {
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
          presentation: this.map ? Zr(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var Sr = or(423);
    const Er = 67.5 * Math.PI / 180;

    function Br(rr, Wr) {
      const or = Math.abs(rr);
      if (or > Er || Wr.trackHalfWidth <= 0) return null;
      const mr = Wr.trackHalfWidth,
        xr = Wr.screenHalfWidth / (Wr.tanHalfFovX * Math.max(.5, Math.cos(Wr.pitch))),
        Vr = Math.min(Math.atan(.6 * mr / xr), .75 * Er),
        Zr = xr * Math.tan(Vr);
      let dr;
      if (or <= Vr) dr = xr * Math.tan(or);
      else {
        const rr = Er - Vr,
          Wr = Math.max(0, xr * rr / (Math.cos(Vr) ** 2 * (mr - Zr)) - 1),
          Rr = (or - Vr) / rr;
        dr = Zr + (mr - Zr) * (1 + Wr) * Rr / (1 + Wr * Rr)
      }
      return 50 + Math.sign(rr) * dr * 50 / mr
    }
    class Nr {
      constructor(rr, Wr) {
        this.map = rr, this.visited = Wr, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = Wr ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const rr = this.map.getSnapshot().map;
        return !rr || rr.insideDungeon ? [] : rr.landmarks.filter((rr => rr.visited === this.visited)).map((rr => {
          var Wr, or;
          return {
            id: `landmark:${rr.id}`,
            position: rr.position,
            icon: null !== (Wr = rr.icon) && void 0 !== Wr ? Wr : "unknown",
            nameKey: null !== (or = rr.nameKey) && void 0 !== or ? or : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class Ur {
      constructor(rr, Wr, or, mr) {
        this.map = rr, this.kind = Wr, this.position = or, this.alive = mr, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = Wr, this.range = "enemy" === Wr ? 48 : 64, this.limit = 12
      }
      GK(rr) {
        if ("enemy" !== this.kind || this.alive(rr.WZ)) return this.position(rr.WZ)
      }
      getPoints() {
        const rr = [];
        for (const mr of this.map.getEntities()) {
          if (mr.kind !== this.kind || "enemy" === this.kind && !this.alive(mr.compassEntityId)) continue;
          const xr = this.position(mr.compassEntityId);
          var Wr, or;
          if (xr) rr.push({
            id: `${this.kind}:${mr.compassEntityId}`,
            WZ: mr.compassEntityId,
            kind: this.kind,
            icon: null !== (Wr = mr.icon) && void 0 !== Wr ? Wr : mr.npcSkin ? `npc_${mr.npcSkin}` : this.kind,
            displayName: mr.displayName,
            position: xr,
            nameKey: null !== (or = mr.nameKey) && void 0 !== or ? or : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return rr
      }
    }
    class zr {
      constructor(rr) {
        this.map = rr, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const rr = this.map.getSnapshot().map;
        return !rr || rr.insideDungeon ? [] : rr.portals.map((rr => {
          var Wr;
          return {
            id: "portal:" + rr.id,
            kind: "portal",
            position: rr.position,
            nameKey: null !== (Wr = rr.nameKey) && void 0 !== Wr ? Wr : "skyblockGame:compassUnvisitedZone",
            icon: rr.visited ? "dungeons" === rr.destination ? "portal_orange" : "portal" : "unknown",
            colour: rr.colour
          }
        }))
      }
    }
    class Dr {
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

    function pr(rr, Wr, or) {
      let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rr.position;
      const xr = mr[0] - Wr[0],
        Vr = mr[2] - Wr[2];
      return {
        ...rr,
        position: mr,
        offset: Sr.c.computeShortestRotation(or, (0, Sr.Ib)([xr, 0, Vr])),
        QS: Math.hypot(xr, mr[1] - Wr[1], Vr)
      }
    }
    let Kr;

    function Lr(rr, Wr) {
      var or;
      return (null === (or = Kr) || void 0 === or ? void 0 : or.locale) !== Wr && (Kr = {
        locale: Wr,
        near: new Intl.NumberFormat(Wr, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(Wr, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (rr < 10 ? Kr.near : Kr.far).format(rr)
    }
    class lr {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(rr) {
        return this.providers.set(rr.id, rr), this.refreshAt = 0, () => {
          this.providers.get(rr.id) === rr && (this.providers.delete(rr.id), this.refreshAt = 0)
        }
      }
      frame(rr, Wr, or) {
        if (or >= this.refreshAt) {
          this.refreshAt = or + 200, this.candidates = [];
          for (const Wr of this.providers.values()) {
            if (!Wr.enabled) continue;
            const or = Wr.getPoints().map((Wr => {
              const or = Wr.position;
              return {
                point: Wr,
                QS: Math.hypot(or[0] - rr[0], or[1] - rr[1], or[2] - rr[2])
              }
            })).filter((rr => rr.QS <= Wr.range)).sort(((rr, Wr) => rr.QS - Wr.QS)).slice(0, Wr.limit);
            for (const {
                point: rr
              }
              of or) this.candidates.push({
              provider: Wr,
              point: rr
            })
          }
        }
        const mr = [];
        for (const {
            point: xr,
            provider: Vr
          }
          of this.candidates) {
          if (!Vr.enabled) continue;
          const or = Vr.GK ? Vr.GK(xr) : xr.position;
          if (or) {
            const Vr = pr(xr, rr, Wr, or);
            Math.abs(Vr.offset) <= Er && mr.push(Vr)
          }
        }
        return mr
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var Qr = or(3978),
      Fr = or(68);
    const ar = [{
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
      Cr = ar.length;

    function Ar(rr) {
      return rr >= Cr ? 1 : rr + 1
    }
    const fr = "skyblockQuests",
      wr = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      Or = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function kr(rr) {
      let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const or = Math.max(0, Math.floor(rr)),
        mr = Math.floor(or % 1e3 / 100),
        xr = Math.floor(or / 1e3),
        Vr = xr % 60,
        Zr = Math.floor(xr / 60),
        dr = Zr % 60,
        Rr = Math.floor(Zr / 60),
        gr = rr => rr < 10 ? `0${rr}` : String(rr),
        Xr = Wr ? `.${mr}` : "";
      return Rr > 0 ? `${Rr}:${gr(dr)}:${gr(Vr)}${Xr}` : `${dr}:${gr(Vr)}${Xr}`
    }
    const hr = "skyblockDevQuests",
      cr = "none",
      br = {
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
      Gr = "Compressed Messy Stone",
      tr = {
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
      er = ["Stone", "Diorite", "Andesite", "Granite"],
      Ir = new Set(er),
      vr = (Object.keys(tr), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const Mr = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function Jr(rr, Wr) {
      const or = Math.floor(5 * rr / (2 * Wr + 1));
      return Math.min(4, Math.max(0, or))
    }
    var qr = or(727);
    var Hr = or(39980);
    var ur = or(63893),
      Tr = or(3976),
      Yr = or(25),
      sr = or(11425);
    const yr = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      ir = 1e3;

    function Pr(rr) {
      return Math.max(0, rr)
    }

    function jr(rr) {
      return 1 + .01 * Pr(rr)
    }

    function rW(rr) {
      return 1 + .005 * Pr(rr)
    }

    function WW(rr) {
      return 1 + .005 * Pr(rr)
    }

    function oW(rr) {
      return .01 * Pr(rr)
    }

    function mW(rr) {
      return 150 / (150 + Pr(rr))
    }

    function xW(rr) {
      return 1 + .002 * Pr(rr)
    }

    function VW(rr) {
      return Math.round(10 * rr) / 10
    }

    function ZW(rr, Wr) {
      switch (rr) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: VW(100 * (rW(Wr) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: VW(100 * (jr(Wr) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: VW(100 * (WW(Wr) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: VW(100 * oW(Wr))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: VW(100 * (1 - mW(Wr)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: VW(100 * (xW(Wr) - 1))
          }
      }
    }

    function dW(rr) {
      return "farming" === rr ? 200 : 100
    }

    function RW(rr, Wr) {
      if (!Number.isSafeInteger(rr) || rr < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const or = dW(Wr),
        mr = rr => function(rr, Wr) {
          return dW(rr) * Wr * (Wr + 1) / 2
        }(Wr, rr);
      let xr = Math.min(ir, Math.floor((Math.sqrt(8 * rr / or + 1) - 1) / 2));
      return xr < ir && mr(xr + 1) <= rr ? xr++ : mr(xr) > rr && xr--, {
        totalXp: rr,
        level: xr,
        xpIntoLevel: rr - mr(xr),
        xpForNextLevel: xr === ir ? null : or * (xr + 1)
      }
    }
    const gW = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function XW(rr) {
      return gW.has(rr)
    }
    const nW = new Set(Sr.yb);

    function SW(rr) {
      return nW.has(rr)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const EW = {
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
      BW = {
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
      NW = {
        ...BW,
        ...Object.fromEntries(Object.entries(vr).map((rr => {
          let [Wr, or] = rr;
          return [Wr, 9 * BW[or]]
        })))
      },
      UW = {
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
      zW = {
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
    const DW = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      pW = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function KW(rr) {
      return `rgb(${pW[rr].join(", ")})`
    }

    function LW(rr, Wr, or) {
      if (!or) return rr(Wr);
      const mr = {};
      for (const [xr, Vr] of Object.entries(or)) mr[xr] = "string" === typeof Vr ? Vr : rr(Vr.translationKey);
      return rr(Wr, mr)
    }
    class lW {
      constructor(rr, Wr) {
        this.now = rr, this.getJournal = Wr, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(rr) {
        const Wr = QW(rr);
        if (Wr) this.pending.push(rr);
        else {
          const Wr = this.pending.findIndex(QW);
          this.pending.splice(-1 === Wr ? this.pending.length : Wr, 0, rr)
        }
        return (null === this.current || null !== this.followUp && !Wr) && (this.advance(), !0)
      }
      setHeld(rr) {
        return this.held = rr, !rr && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      yn() {
        const rr = this.getJournal(),
          Wr = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === Wr ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === Wr || void 0 === Wr ? void 0 : Wr.kind) && rr && rr.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === Wr || void 0 === Wr ? void 0 : Wr.kind)) {
          const rr = this.findFollowUp(this.current);
          if ("step" !== (null === rr || void 0 === rr ? void 0 : rr.kind) || rr.questId !== Wr.questId || rr.step.id !== Wr.step.id) return this.showFollowUp(rr, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(rr, Wr, or) {
        var mr, xr, Vr, Zr;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, rr, or);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, rr);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, rr, Wr);
        const {
          questCompletionKind: dr,
          questCompletionNameKey: Rr
        } = this.current, gr = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, Xr = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, nr = "step" === (null === (mr = this.followUp) || void 0 === mr ? void 0 : mr.kind) ? this.followUp : null, Sr = "explore" === (null === (xr = this.followUp) || void 0 === xr ? void 0 : xr.kind);
        let Er;
        return Er = Sr ? rr("skyblockGame:questExploreTitle") : null !== nr ? "quest" === dr ? rr("skyblockGame:questNextQuestTitle", {
          quest: rr(nr.questNameKey)
        }) : rr("skyblockGame:questNextStepTitle") : rr("started" === dr ? "skyblockGame:questStartedTitle" : "quest" === dr ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? dr : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: Er,
          name: Sr ? Wr("skyblockGame:questExploreName") : null !== nr ? LW(Wr, nr.step.nameKey, nr.step.nameParams) : LW(Wr, Rr, gr),
          description: Sr ? Wr("skyblockGame:questExploreDescription") : null === nr ? null : LW(Wr, nr.step.descriptionKey, nr.step.descriptionParams),
          reward: null === this.followUp && Xr > 0 ? Wr("skyblockGame:questCoinRewardSuffix", {
            amount: Xr.toLocaleString(or)
          }) : null,
          iconItem: null !== (Vr = null === nr || void 0 === nr ? void 0 : nr.step.questIconItem) && void 0 !== Vr ? Vr : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== nr && (null === (Zr = this.getJournal()) || void 0 === Zr ? void 0 : Zr.trackedQuestId) === nr.questId ? nr.step.nameKey : null
        }
      }
      getSkillLevelView(rr, Wr, or) {
        let {
          skill: mr,
          beforeLevel: xr,
          level: Vr
        } = rr;
        const Zr = ZW(mr, xr),
          dr = ZW(mr, Vr);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: Wr(`skyblockGame:${mr}`),
          name: Wr("skyblockGame:skillLevelUp", {
            to: Vr.toLocaleString(or)
          }),
          description: Zr.percent === dr.percent ? null : Wr(`${dr.translationKey}Change`, {
            before: Zr.percent.toLocaleString(or),
            after: dr.percent.toLocaleString(or)
          }),
          reward: null,
          iconItem: DW[mr],
          accent: KW(mr),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(rr, Wr) {
        let {
          landmarkNameKey: or
        } = rr;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: Wr("skyblockGame:landmarkDiscovered"),
          name: Wr(or),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(rr, Wr, or) {
        let {
          titleKey: mr,
          textKey: xr,
          params: Vr = {},
          nameKeys: Zr = {},
          iconItem: dr = null
        } = rr;
        const Rr = {
          ...Vr
        };
        for (const [gr, Xr] of Object.entries(Zr)) Rr[gr] = Wr(Xr);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: Wr(mr),
          name: or(xr, Rr),
          description: null,
          reward: null,
          iconItem: dr,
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
      showFollowUp(rr, Wr) {
        null === rr || this.held ? this.advance() : (this.followUp = rr, this.token++, this.shownAt = this.now(), this.expiresAt = null !== Wr && void 0 !== Wr ? Wr : this.shownAt + this.durationMs())
      }
      findFollowUp(rr) {
        var Wr;
        const or = this.getJournal();
        if (!or || this.hasPendingQuestPopup() || QW(rr)) return null;
        const mr = "started" === rr.questCompletionKind ? or.active.some((Wr => Wr.id === rr.questCompletionQuestId)) : "quest" === rr.questCompletionKind ? or.completed.some((Wr => Wr.id === rr.questCompletionQuestId)) : [...or.active, ...or.completed].some((Wr => Wr.id === rr.questCompletionQuestId && Wr.subquests.some((Wr => Wr.id === rr.questCompletionStepId && "completed" === Wr.status))));
        if (!mr) return null;
        if ("quest" === rr.questCompletionKind && 0 === or.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const xr = or.active.find((rr => rr.id === or.trackedQuestId)),
          Vr = null !== (Wr = null === xr || void 0 === xr ? void 0 : xr.subquests.find((rr => "ready" === rr.status))) && void 0 !== Wr ? Wr : null === xr || void 0 === xr ? void 0 : xr.subquests.find((rr => "active" === rr.status));
        return Vr ? {
          kind: "step",
          questId: xr.id,
          questNameKey: xr.nameKey,
          step: Vr
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((rr => !QW(rr)))
      }
      advance() {
        var rr;
        this.current = this.held ? null : null !== (rr = this.pending.shift()) && void 0 !== rr ? rr : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function QW(rr) {
      return FW(rr.questCompletionKind)
    }

    function FW(rr) {
      return "skillLevel" === rr || "landmark" === rr || "npcNote" === rr
    }
    var aW = or(64303),
      CW = or(64353),
      AW = or(64077),
      fW = or(3689);
    const wW = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function OW(rr) {
      const Wr = new fW.k(rr);
      return {
        radius: 45,
        squareness: 3,
        wobbles: wW.map((rr => {
          let {
            lobes: or,
            amount: mr
          } = rr;
          return {
            lobes: or[Math.floor(Wr.next() * or.length)],
            amount: mr[0] + Wr.next() * (mr[1] - mr[0]),
            phase: 2 * Wr.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function kW(rr) {
      let {
        radius: Wr,
        squareness: or,
        wobbles: mr,
        samples: xr
      } = rr;
      const Vr = [];
      for (let Zr = 0; Zr < xr; Zr++) {
        const rr = 2 * Math.PI * Zr / xr,
          dr = Math.cos(rr),
          Rr = Math.sin(rr),
          gr = Wr * (Math.abs(dr) ** or + Math.abs(Rr) ** or) ** (-1 / or) * mr.reduce(((Wr, or) => {
            let {
              lobes: mr,
              amount: xr,
              phase: Vr
            } = or;
            return Wr + xr * Math.sin(mr * rr + Vr)
          }), 1);
        Vr.push(`${(50+gr*dr).toFixed(2)} ${(50+gr*Rr).toFixed(2)}`)
      }
      return `M${Vr.join("L")}Z`
    }
    var hW = or(4575);
    const cW = ".InGameHeaderContainer, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class bW {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.wE = !1, this.mountCompass = rr => {
          var Wr;
          if (null === (Wr = this.stopLayout) || void 0 === Wr || Wr.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !rr || this.wE) return;
          const or = rr.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: rr,
            track: or,
            label: rr.querySelector(".SkyblockCompassLabel")
          }, or.replaceChildren();
          for (let xr = 0; xr < 4; xr++) {
            const rr = document.createElement("span");
            rr.className = "SkyblockCompassCardinal", or.appendChild(rr), this.cardinals.push(rr)
          }
          const mr = (0, AW.b)(cW, [rr], this.layout);
          this.stopLayout = () => {
            mr(), or.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = rr => {
          this.terrain = this.wE ? null : rr, this.render(this.frame)
        }, this.mountMinimapSearchArea = rr => {
          this.mountSearchArea("minimap", rr)
        }, this.mountMapSearchArea = rr => {
          this.mountSearchArea("map", rr)
        }, this.mountPlayer = rr => {
          this.player = this.wE ? null : rr, this.render(this.frame)
        }, this.mountWaypoint = rr => {
          var Wr, or;
          if (null === (Wr = this.stopWaypoint) || void 0 === Wr || Wr.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !rr || this.wE) return;
          const mr = rr.querySelector(".SkyblockQuestWaypointMarker");
          mr.replaceChildren((0, CW.e)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: rr,
            marker: mr,
            clip: rr.querySelector(".SkyblockQuestWaypointTextClip"),
            text: rr.querySelector(".SkyblockQuestWaypointText"),
            label: rr.querySelector(".SkyblockQuestWaypointLabel"),
            QS: rr.querySelector(".SkyblockQuestWaypointDistance"),
            hint: rr.querySelector(".SkyblockQuestWaypointHint")
          };
          const xr = () => {
              this.waypointMarkerSize = {
                width: mr.offsetWidth,
                height: mr.offsetHeight
              }, this.waypointInset = {
                x: mr.offsetWidth / 2 + 8,
                top: mr.offsetHeight + 8,
                bottom: 8
              }
            },
            Vr = new ResizeObserver((() => {
              xr(), this.render(this.frame)
            }));
          Vr.observe(mr, {
            box: "border-box"
          });
          const Zr = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", Zr), null === (or = window.visualViewport) || void 0 === or || or.addEventListener("resize", Zr), this.stopWaypoint = () => {
            var rr;
            Vr.disconnect(), window.removeEventListener("resize", Zr), null === (rr = window.visualViewport) || void 0 === rr || rr.removeEventListener("resize", Zr)
          }, Zr(), xr(), this.render(this.frame)
        }, this.mountWaypointOrigin = rr => {
          var Wr;
          if (null === (Wr = this.stopWaypointOrigin) || void 0 === Wr || Wr.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = rr && !this.wE ? Number(rr.dataset.notificationToken) : null, rr && !this.wE && !(0, hW.e)()) {
            const Wr = {
              nameKey: rr.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = Wr;
            const or = () => {
                const or = rr.getBoundingClientRect();
                Wr.x = (or.left + or.width / 2) / window.innerWidth * 100, Wr.y = (or.top + or.height / 2) / window.innerHeight * 100
              },
              mr = new ResizeObserver(or);
            mr.observe(rr.parentElement), mr.observe(rr), window.addEventListener("resize", or), this.stopWaypointOrigin = () => {
              mr.disconnect(), window.removeEventListener("resize", or)
            }, or()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const rr = this.compass.root,
            Wr = getComputedStyle(rr),
            or = getComputedStyle(document.documentElement),
            mr = parseFloat(or.fontSize),
            xr = parseFloat(Wr.getPropertyValue("--compass-icon-size")) * mr,
            Vr = "1" === Wr.getPropertyValue("--compass-fit-top").trim(),
            Zr = Vr ? 1 : 8,
            dr = Array.from(document.querySelectorAll(cW), (rr => {
              var Wr;
              return (null !== (Wr = rr.querySelector(".MiddleTextTop")) && void 0 !== Wr ? Wr : rr).getBoundingClientRect()
            })).filter((rr => rr.width > 0 && rr.height > 0));
          let Rr = (parseFloat(or.getPropertyValue("--notchTop")) || 0) + Zr,
            gr = "";
          if (Vr) {
            const Wr = window.innerWidth / 2,
              or = rr.getBoundingClientRect().height,
              Vr = [Rr, ...dr.map((rr => Math.max(Rr, rr.bottom + Zr)))].sort(((rr, Wr) => rr - Wr));
            for (const rr of Vr) {
              let Vr = Wr - 8;
              for (const mr of dr) mr.bottom + Zr <= rr || mr.top >= rr + or + Zr || (Vr = Math.min(Vr, mr.right <= Wr ? Wr - mr.right - 8 : mr.left - Wr - 8));
              const Xr = 2 * Vr - xr;
              if (Xr >= 16 * mr) {
                gr = `${Xr}px`, Rr = rr;
                break
              }
            }
          }
          rr.style.maxWidth !== gr && (rr.style.maxWidth = gr);
          const Xr = rr.getBoundingClientRect(),
            nr = this.compassSize.trackHalfWidth;
          if (Xr.width > 0) {
            const rr = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: rr.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * xr / rr.width
          }
          if (!gr)
            for (const Sr of dr) Sr.right > Xr.left - 8 && Sr.left < Xr.right + 8 && (Rr = Math.max(Rr, Sr.bottom + Zr));
          rr.style.top = `${Rr}px`, this.compassSize.trackHalfWidth !== nr && this.render(this.frame)
        }
      }
      mountSearchArea(rr, Wr) {
        this.searchAreas[rr] = this.wE ? null : Wr, this.render(this.frame)
      }
      render(rr) {
        if (this.wE) return;
        if (this.frame = rr, this.compass && (GW(this.compass.root, !rr), rr)) {
          const Wr = this.compassSize.trackHalfWidth / 50;
          rr.compass.cardinals.forEach(((rr, or) => {
            const mr = this.cardinals[or];
            mr.textContent !== rr.name && (mr.textContent = rr.name), GW(mr, rr.hidden), mr.style.translate = rr.left * Wr + "px"
          }));
          const or = new Set;
          rr.compass.markers.forEach(((mr, xr) => {
            var Vr;
            or.add(mr.id);
            let Zr = this.markers.get(mr.id);
            Zr || (Zr = document.createElement("span"), Zr.className = "SkyblockCompassMarker", this.markers.set(mr.id, Zr), this.compass.track.appendChild(Zr)), Zr.dataset.icon !== mr.icon && (Zr.dataset.icon = mr.icon, Zr.replaceChildren((0, CW.e)(mr.icon))), Zr.style.color = null !== (Vr = mr.colour) && void 0 !== Vr ? Vr : "", Zr.style.translate = mr.left * Wr + "px", Zr.style.zIndex = String(rr.compass.markers.length - xr), Zr.title !== mr.name && (Zr.title = mr.name)
          }));
          for (const [rr, mr] of this.markers) or.has(rr) || (mr.remove(), this.markers.delete(rr));
          this.compass.label.textContent !== rr.compass.label && (this.compass.label.textContent = rr.compass.label)
        }
        this.terrain && (GW(this.terrain, !(null !== rr && void 0 !== rr && rr.minimap)), null !== rr && void 0 !== rr && rr.minimap && (this.terrain.style.transform = rr.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", rr.minimap.iconRotation)));
        const Wr = null === rr || void 0 === rr ? void 0 : rr.searchArea;
        for (const or of [this.searchAreas.minimap, this.searchAreas.map])
          if (or && (GW(or, !Wr), Wr)) {
            if (this.searchAreaPath.seed !== Wr.shapeSeed && (this.searchAreaPath = {
                seed: Wr.shapeSeed,
                d: kW(OW(Wr.shapeSeed))
              }), or.dataset.shapeSeed !== Wr.shapeSeed) {
              or.dataset.shapeSeed = Wr.shapeSeed;
              for (const rr of or.querySelectorAll("path")) rr.setAttribute("d", this.searchAreaPath.d)
            }
            or.style.left = `${Wr.left}%`, or.style.top = `${Wr.top}%`, or.style.width = `${Wr.width}%`, or.style.height = `${Wr.height}%`
          } if (this.player && (GW(this.player, !(null !== rr && void 0 !== rr && rr.player) || rr.player.hidden), null !== rr && void 0 !== rr && rr.player && (this.player.style.left = `${rr.player.left}%`, this.player.style.top = `${rr.player.top}%`, this.player.style.setProperty("--map-player-rotation", rr.player.rotation))), this.waypoint) {
          const {
            root: Wr,
            marker: or,
            clip: mr,
            text: xr,
            label: Vr,
            QS: Zr,
            hint: dr
          } = this.waypoint, Rr = !(null !== rr && void 0 !== rr && rr.waypoint) || null !== rr.waypoint.popupToken && rr.waypoint.popupToken !== this.waypointOriginToken;
          GW(Wr, Rr);
          let gr = 1;
          const Xr = this.waypointLaunch;
          if (!Rr && Xr && rr.waypoint.nameKey === Xr.nameKey) {
            const rr = performance.now();
            Xr.startedAt ??= rr, gr = Math.min(1, Math.max(0, (rr - Xr.startedAt - 450) / 1e3)), or.style.opacity = String(Math.min(1, (rr - Xr.startedAt) / 150)), 1 === gr && (this.waypointLaunch = null)
          } else or.style.opacity = "", Xr && null !== Xr.startedAt && (this.waypointLaunch = null);
          if (Wr.classList.toggle("Launching", gr < 1), null !== rr && void 0 !== rr && rr.waypoint) {
            const Wr = this.waypointInset,
              Rr = "quest_talk" === rr.waypoint.markerIcon ? function(rr, Wr, or) {
                if (!rr.text || null === rr.blockHeight || 0 === rr.nearness) return rr;
                const mr = rr.blockHeight / 100 * or.height,
                  xr = -rr.nearness * (tW * mr + Wr.width / 2),
                  Vr = rr.nearness * (eW * mr + Wr.height / 2);
                return {
                  ...rr,
                  text: {
                    x: rr.text.x + xr / or.width * 100,
                    y: rr.text.y + Vr / or.height * 100
                  }
                }
              }(rr.waypoint, this.waypointMarkerSize, this.viewport) : rr.waypoint,
              nr = (0, aW.b)(Rr, Wr, this.viewport),
              Sr = gr * gr * (3 - 2 * gr),
              Er = gr < 1 ? Xr.x + (nr.x - Xr.x) * Sr : nr.x,
              Br = gr < 1 ? Xr.y + (nr.y - Xr.y) * Sr : nr.y;
            or.style.translate = `${Er}vw ${Br}vh`, mr.style.clipPath = `inset(${Wr.top}px ${Wr.x}px ${Wr.bottom}px)`, GW(xr, gr < 1 || !rr.waypoint.text), xr.style.opacity = String(1 - rr.waypoint.nearness), rr.waypoint.text && (xr.style.translate = `${rr.waypoint.text.x}vw ${rr.waypoint.text.y}vh`), Vr.textContent !== rr.waypoint.name && (Vr.textContent = rr.waypoint.name), this.markerIcon !== rr.waypoint.markerIcon && (this.markerIcon = rr.waypoint.markerIcon, or.replaceChildren((0, CW.e)(this.markerIcon))), Zr.textContent !== rr.waypoint.QS && (Zr.textContent = rr.waypoint.QS), GW(dr, null === rr.waypoint.hint), null !== rr.waypoint.hint && dr.textContent !== rr.waypoint.hint && (dr.textContent = rr.waypoint.hint)
          }
        }
      }
      dispose() {
        var rr, Wr;
        this.mountWaypointOrigin(null), this.render(null), null === (rr = this.stopLayout) || void 0 === rr || rr.call(this), this.stopLayout = null, null === (Wr = this.stopWaypoint) || void 0 === Wr || Wr.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.wE = !0
      }
    }

    function GW(rr, Wr) {
      rr.hidden !== Wr && (rr.hidden = Wr)
    }
    const tW = .55,
      eW = .6;
    var IW = or(64534);
    const vW = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class MW {
      constructor(rr, Wr, or, mr) {
        this.map = rr, this.quests = Wr, this.compass = or, this.display = new bW, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.wE = !1, this.snapshot = null, this.texts = new Map, this.translate = mr
      }
      setTranslator(rr, Wr) {
        this.translate = rr, this.locale = Wr, this.metresFormat = new Intl.NumberFormat(Wr), this.texts.clear()
      }
      translateCached(rr, Wr) {
        const or = void 0 === Wr ? rr : `${rr} ${Wr}`;
        let mr = this.texts.get(or);
        return void 0 === mr && (this.texts.size >= 500 && this.texts.clear(), mr = this.translate(rr, void 0 === Wr ? void 0 : {
          QS: Wr
        }), this.texts.set(or, mr)), mr
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(rr, Wr, or) {
        if (this.wE) return;
        if (!rr) return this.snapshot = null, void this.display.render(null);
        const mr = this.map.getSnapshot().map,
          xr = or.cameraHeading,
          Zr = {
            ...this.display.compassSize,
            tanHalfFovX: or.tanHalfFovX,
            pitch: or.cameraPitch
          },
          dr = [];
        if (mr)
          for (const Vr of this.compass.frame(rr, xr, Wr)) {
            const rr = Br(Vr.offset, Zr);
            null !== rr && dr.push({
              ...Vr,
              left: rr
            })
          }
        const Rr = function(rr, Wr) {
            const or = [],
              mr = rr => "quest" === rr.kind ? rr.QS - 1 : rr.QS,
              xr = [...rr].sort(((rr, Wr) => mr(rr) - mr(Wr) || rr.id.localeCompare(Wr.id)));
            for (const Vr of xr) {
              let rr = !1;
              if ("quest" !== Vr.kind)
                for (const mr of or)
                  if (Math.abs(mr.left - Vr.left) < Wr) {
                    rr = !0;
                    break
                  } rr || or.push(Vr)
            }
            return or
          }(dr, this.display.compassSpacing),
          gr = function(rr) {
            let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              or = null;
            for (const mr of rr) Math.abs(mr.offset) <= Wr && (!or || mr.QS < or.QS || mr.QS === or.QS && Math.abs(mr.offset) < Math.abs(or.offset)) && (or = mr);
            return or
          }(Rr),
          Xr = rr => {
            var Wr;
            return null !== (Wr = rr.displayName) && void 0 !== Wr ? Wr : this.translateCached(rr.nameKey)
          },
          nr = {
            compass: {
              markers: Rr.map((rr => ({
                id: rr.id,
                icon: rr.icon,
                colour: rr.colour,
                name: Xr(rr),
                left: rr.left
              }))),
              cardinals: IW.c.map((rr => {
                let {
                  name: Wr,
                  bearing: or
                } = rr;
                const mr = Br(Sr.c.computeShortestRotation(xr, or), Zr);
                return {
                  name: Wr,
                  left: null !== mr && void 0 !== mr ? mr : 0,
                  hidden: null === mr
                }
              })),
              label: gr ? `${Xr(gr)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",Lr(gr.QS,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== mr && void 0 !== mr && mr.background) {
          const Wr = rr[0] - mr.mapOrigin[0],
            or = rr[2] - mr.mapOrigin[2],
            {
              rotation: Zr,
              transform: dr
            } = (0, Vr.e)(Wr, or, xr, mr.background.bounds);
          nr.minimap = {
            transform: dr,
            iconRotation: -Zr + "rad"
          };
          const [Rr, gr] = (0, Vr.b)(Wr, or, mr.background.bounds);
          nr.player = {
            left: Rr,
            top: gr,
            hidden: Rr < 0 || gr < 0 || Rr > 100 || gr > 100,
            rotation: -Zr + "rad"
          }
        }
        const {
          waypoint: Er
        } = this.quests.getSnapshot();
        if ("search" === (null === Er || void 0 === Er ? void 0 : Er.questMarkerIcon) && null !== mr && void 0 !== mr && mr.background) {
          const {
            bounds: rr
          } = mr.background, [Wr, or] = (0, Vr.b)(Er.position[0] - mr.mapOrigin[0], Er.position[2] - mr.mapOrigin[2], rr);
          nr.searchArea = {
            left: Wr,
            top: or,
            width: 6400 / (rr.mapMaxX - rr.mapMinX),
            height: 6400 / (rr.mapMaxZ - rr.mapMinZ),
            shapeSeed: Er.nameKey
          }
        }
        const Nr = this.quests.getNotificationSnapshot(),
          Ur = "completion" === (null === Nr || void 0 === Nr ? void 0 : Nr.phase) && !FW(Nr.kind);
        if (Er && !Ur) {
          const Wr = Math.hypot(...Er.position.map(((Wr, or) => Wr - rr[or]))),
            mr = Math.round(Wr),
            xr = "talk" === Er.questMarkerIcon ? Math.min(1, Math.max(0, (10 - Wr) / 5)) : 0,
            Vr = or.projectWorldPosToViewport(Er.position),
            Zr = Vr && or.projectWorldPosToViewport([Er.position[0], Er.position[1] - 1, Er.position[2]]);
          nr.waypoint = {
            ...or.projectWorldPosToScreenPos(Er.position),
            text: Vr,
            nearness: xr * xr * (3 - 2 * xr),
            blockHeight: Vr && Zr ? Zr.y - Vr.y : null,
            name: this.translateCached(Er.nameKey),
            nameKey: Er.nameKey,
            markerIcon: Er.questMarkerIcon ? vW[Er.questMarkerIcon] : "quest",
            popupToken: (null === Nr || void 0 === Nr ? void 0 : Nr.waypointNameKey) === Er.nameKey ? Nr.token : null,
            QS: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(mr)),
            hint: "search" === Er.questMarkerIcon && Math.hypot(Er.position[0] - rr[0], Er.position[2] - rr[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = nr, this.display.render(nr)
      }
      dispose() {
        this.wE = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const JW = "skyblockSkillsView";
    class qW extends gr {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          or = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rr => rr,
          mr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          xr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : rr => rr;
        super(rr, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = Wr, this.translate = or, this.locale = mr, this.itemName = xr, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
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
      setTranslator(rr, Wr, or) {
        this.translate = rr, Wr !== this.locale && (this.numberFormat = new Intl.NumberFormat(Wr)), this.locale = Wr, this.itemName = or, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(rr) {
        let Wr = this.skillText.get(rr);
        return Wr || (Wr = {
          label: this.translate(`skyblockGame:${rr}`),
          description: this.translate(`skyblockGame:${rr}Description`)
        }, this.skillText.set(rr, Wr)), Wr
      }
      sources(rr) {
        if ("mining" === rr || "fishing" === rr) return this.buildSources(rr);
        let Wr = this.sourceText.get(rr);
        return Wr || (Wr = this.buildSources(rr), this.sourceText.set(rr, Wr)), Wr
      }
      buildSources(rr) {
        const Wr = this.translate;
        return "exploration" === rr ? [Wr("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), Wr("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === rr ? [Wr("skyblockGame:logSource", {
          xp: this.number(EW["Maple Log"])
        })] : "combat" === rr ? [Wr("skyblockGame:creatureKillSource"), Wr("skyblockGame:noEnvironmentalXp")] : "farming" === rr ? [Wr("skyblockGame:cropSource", {
          xp: this.number(UW["Wheat|FreshlyGrown"])
        }), Wr("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), Wr("skyblockGame:noYoungCropXp")] : Object.entries("mining" === rr ? NW : zW).map((rr => {
          let [or, mr] = rr;
          return Wr("skyblockGame:itemXpSource", {
            item: this.itemName(or),
            xp: this.number(mr)
          })
        }))
      }
      number(rr) {
        return this.numberFormat.format(rr)
      }
      benefit(rr, Wr) {
        const or = ZW(rr, Wr);
        return this.translate(or.translationKey, {
          bonus: this.number(or.percent)
        })
      }
      Tn(rr) {
        if (!this.wE) {
          if ("snapshot" === rr.kind) this.progress = rr.progress, this.pending.clear(), this.recent = null;
          else if ("award" === rr.kind && this.progress) {
            const {
              award: Wr
            } = rr;
            this.progress = {
              ...this.progress,
              [Wr.skill]: Wr.after
            };
            for (const [rr, mr] of this.pending) mr.skill === Wr.skill && this.pending.delete(rr);
            const or = Wr.after.level > Wr.before.level;
            this.recordGain(Wr.skill, Wr.amount, or ? ++this.nextLevelUpToken : null), or && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: Wr.skill,
              beforeLevel: Wr.before.level,
              level: Wr.after.level
            })
          } else {
            if ("rejectBlock" === rr.kind) return void this.rejectBlock(rr.position);
            if ("open" === rr.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(rr, Wr, or) {
        if (!this.progress || this.wE || or) return;
        const mr = function(rr, Wr) {
          const or = rr.split("|")[0];
          return "Air" === Wr || Wr === `Barkless ${rr}` ? Object.hasOwn(EW, or) ? {
            skill: "foraging",
            amount: EW[or]
          } : "Air" !== Wr ? null : Object.hasOwn(NW, rr) ? {
            skill: "mining",
            amount: NW[rr]
          } : XW(rr) ? {
            skill: "farming",
            amount: 10
          } : SW(rr) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(UW, rr) ? {
            skill: "farming",
            amount: UW[rr]
          } : Object.hasOwn(tr, rr) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(Wr, "Air");
        if (!mr) return;
        const xr = rr.join(",");
        if (this.pending.has(xr)) return;
        const Vr = this.predictedProgress(mr.skill).totalXp + mr.amount;
        Number.isSafeInteger(Vr) && (this.pending.set(xr, {
          ...mr,
          expires: this.now() + 2e3
        }), this.recordGain(mr.skill, 0), this.emit())
      }
      rejectBlock(rr) {
        this.pending.delete(rr.join(",")) && this.emit()
      }
      yn() {
        if (this.wE) return;
        let rr = !1;
        for (const [Wr, or] of this.pending) or.expires <= this.now() && (this.pending.delete(Wr), rr = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, rr = !0), rr && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(rr, Wr) {
        var or, mr;
        let xr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Vr = (null === (or = this.recent) || void 0 === or ? void 0 : or.skill) === rr && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          Zr = (null === (mr = this.recent) || void 0 === mr ? void 0 : mr.skill) === rr && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: rr,
          confirmed: Vr + Wr,
          expires: this.now() + 3e3,
          levelUpToken: null !== xr && void 0 !== xr ? xr : Zr
        }
      }
      pendingXp(rr) {
        let Wr = 0;
        for (const or of this.pending.values()) or.skill === rr && (Wr += or.amount);
        return Wr
      }
      predictedProgress(rr) {
        const Wr = this.progress[rr],
          or = this.pendingXp(rr);
        return or ? RW(Wr.totalXp + or, rr) : Wr
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var rr, Wr, or;
        const mr = this.progress ? yr.map((rr => {
            const Wr = this.predictedProgress(rr);
            return {
              ...this.text(rr),
              icon: DW[rr],
              benefit: this.benefit(rr, Wr.level),
              sources: this.sources(rr),
              id: rr,
              selected: rr === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(Wr.level)
              }),
              xp: null === Wr.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(Wr.xpIntoLevel),
                target: this.number(Wr.xpForNextLevel)
              }),
              percent: null === Wr.xpForNextLevel ? 100 : Math.min(100, Wr.xpIntoLevel / Wr.xpForNextLevel * 100)
            }
          })) : [],
          xr = mr.find((rr => {
            var Wr;
            return rr.id === (null === (Wr = this.recent) || void 0 === Wr ? void 0 : Wr.skill)
          })),
          Vr = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: mr,
          detail: null !== (rr = mr.find((rr => rr.selected))) && void 0 !== rr ? rr : null,
          overallLevel: this.progress ? yr.reduce(((rr, Wr) => rr + this.predictedProgress(Wr).level), 0) : null,
          hud: xr && Vr > 0 ? {
            skill: xr,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(Vr)
            }),
            levelUpToken: null !== (Wr = null === (or = this.recent) || void 0 === or ? void 0 : or.levelUpToken) && void 0 !== Wr ? Wr : null,
            colour: KW(xr.id)
          } : null
        }
      }
    }
    const HW = Math.max(1600, 600, 950) + 400,
      uW = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      TW = "skyblockQuestsView",
      YW = "skyblockQuestNotificationView";
    class sW extends gr {
      constructor(rr, Wr, or) {
        let xr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Vr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          Zr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          dr = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(rr, xr, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = Wr, this.translate = or, this.now = Vr, this.locale = Zr, this.publishNotification = dr, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var rr, Wr;
          this.selected = null !== (rr = null === (Wr = this.authoritative) || void 0 === Wr ? void 0 : Wr.trackedQuestId) && void 0 !== rr ? rr : null, this.show()
        }, this.select = rr => {
          this.selected = rr, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const rr = this.snapshot.detail;
          !this.wE && null !== rr && void 0 !== rr && rr.canTrack && (this.trackReplyDeadline = this.now() + mr.b, this.requestTracking(rr.id), this.emit())
        }, this.viewDialogue = () => {
          const rr = this.snapshot.detail;
          var Wr;
          rr && (null === (Wr = this.onViewDialogue) || void 0 === Wr || Wr.call(this, rr.id))
        }, this.notifications = new lW(Vr, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var rr, Wr;
        return null !== (rr = null === (Wr = this.authoritative) || void 0 === Wr ? void 0 : Wr.trackedQuestId) && void 0 !== rr ? rr : null
      }
      notify(rr) {
        !this.wE && this.notifications.enqueue(rr) && this.emitNotification()
      }
      setNotificationsHeld(rr) {
        (this.notifications.setHeld(rr) || rr) && this.emitNotification()
      }
      yn() {
        var rr, Wr;
        if (this.wE) return;
        this.notifications.yn() && this.emitNotification();
        let or = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, or = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, or = !0);
        const mr = yW(this.authoritative);
        null !== mr && void 0 !== mr && null !== (rr = mr.questClock) && void 0 !== rr && rr.running && this.clockText(mr) !== (null === (Wr = this.snapshot.tracked) || void 0 === Wr ? void 0 : Wr.clock) && (or = !0), or && this.emit()
      }
      setTranslator(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = rr, this.locale = Wr, this.emitNotification(), this.emit()
      }
      Tn(rr) {
        if (!this.wE)
          if ("completion" === rr.kind) this.notify(rr.questCompletion);
          else if ("landmark" === rr.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: rr.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === rr.kind) {
          var Wr, or, mr;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: rr.npcNoteTitleKey,
            textKey: rr.npcNoteTextKey,
            params: null !== (Wr = rr.npcNoteParams) && void 0 !== Wr ? Wr : {},
            nameKeys: null !== (or = rr.npcNoteNameKeys) && void 0 !== or ? or : {},
            iconItem: null !== (mr = rr.npcNoteIconItem) && void 0 !== mr ? mr : null
          })
        } else if ("open" === rr.kind) this.show();
        else if ("guidance" === rr.kind) this.waypoint = rr.waypoint, this.compassTarget = rr.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === rr.kind) {
          this.authoritative = rr.snapshot, this.notifications.yn() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const Wr = this.trackedStepPulse;
          this.updateTrackedStepPulse(rr.snapshot), this.emit(), this.trackedStepPulse > Wr && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.wE || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var rr;
        return null !== (rr = this.translateWithIcons) && void 0 !== rr ? rr : this.translate
      }
      clockText(rr) {
        const Wr = rr.questClock;
        if (!Wr) return null;
        const or = Wr.elapsedMs + (Wr.running ? this.now() - this.receivedAt : 0);
        return void 0 === Wr.countdownFromMs ? kr(or, !1) : kr(1e3 * Math.ceil(Math.max(0, Wr.countdownFromMs - or) / 1e3), !1)
      }
      updateTrackedStepPulse(rr) {
        var Wr, or, mr;
        const xr = yW(rr);
        if (!xr) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const Vr = rr => xr.subquests.filter((Wr => rr(Wr.status))).map((rr => rr.id)),
          Zr = Vr((rr => "completed" === rr || "skipped" === rr)),
          dr = Vr((rr => "locked" !== rr)),
          Rr = (null === (Wr = this.trackedSteps) || void 0 === Wr ? void 0 : Wr.questId) === xr.id && xr.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (Rr) {
          const rr = Zr.filter((rr => !Rr.finished.has(rr))),
            Wr = Vr((rr => "active" === rr || "ready" === rr)).filter((rr => !Rr.unlocked.has(rr)));
          rr.length > 0 && this.trackedStepPulse++, (rr.length > 0 || Wr.length > 0) && (this.trackedChange = {
            finished: new Set(rr),
            unlocked: new Set(Wr),
            expiresAt: this.now() + HW
          })
        } else {
          var gr;
          this.trackedStepPulse = (null === (gr = this.trackedSteps) || void 0 === gr ? void 0 : gr.questId) === xr.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: xr.id,
          progress: xr.progress,
          finished: new Set([...null !== (or = null === Rr || void 0 === Rr ? void 0 : Rr.finished) && void 0 !== or ? or : [], ...Zr]),
          unlocked: new Set([...null !== (mr = null === Rr || void 0 === Rr ? void 0 : Rr.unlocked) && void 0 !== mr ? mr : [], ...dr])
        }
      }
      entry(rr, Wr) {
        var or, mr;
        const xr = rr.id === (null === (or = this.authoritative) || void 0 === or ? void 0 : or.trackedQuestId),
          Vr = null !== this.trackReplyDeadline,
          Zr = this.questTextTranslator(),
          dr = rr.subquests.map((Wr => {
            var or, mr, Vr, dr, Rr, gr;
            const Xr = null !== (or = Wr.handInNpcName) && void 0 !== or ? or : rr.giverName,
              nr = this.translate("skyblockGame:progress", {
                current: Wr.progress.toLocaleString(this.locale),
                target: Wr.target.toLocaleString(this.locale)
              }),
              Sr = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: Xr ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [Wr.status],
              Er = "active" === Wr.status || "ready" === Wr.status;
            return {
              id: Wr.id,
              name: LW(Zr, Wr.nameKey, Wr.nameParams),
              description: LW(Zr, Wr.descriptionKey, Wr.descriptionParams),
              progress: nr,
              status: Wr.status,
              statusLabel: Sr ? this.translate(Sr, {
                npc: Xr
              }) : nr,
              iconItem: Er && null !== (mr = Wr.questIconItem) && void 0 !== mr ? mr : null,
              barPercent: "active" === Wr.status && Wr.showsProgressBar ? Math.min(100, 100 * Wr.progress / Wr.target) : null,
              justFinished: xr && null !== (Vr = null === (dr = this.trackedChange) || void 0 === dr ? void 0 : dr.finished.has(Wr.id)) && void 0 !== Vr && Vr,
              justUnlocked: xr && null !== (Rr = null === (gr = this.trackedChange) || void 0 === gr ? void 0 : gr.unlocked.has(Wr.id)) && void 0 !== Rr && Rr
            }
          }));
        return {
          id: rr.id,
          name: LW(Zr, rr.nameKey, rr.nameParams),
          description: LW(Zr, rr.descriptionKey, rr.descriptionParams),
          progress: Wr ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: rr.progress.toLocaleString(this.locale),
            target: rr.target.toLocaleString(this.locale)
          }),
          completed: Wr,
          tracked: xr,
          selected: rr.id === this.selected,
          canTrack: !Wr && !xr && !Vr,
          trackLabel: this.translate(xr ? "skyblockGame:trackingQuest" : Vr ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== rr.id,
          subquests: dr,
          focusStep: null !== (mr = dr.find((rr => null !== rr.barPercent))) && void 0 !== mr ? mr : null,
          clock: this.clockText(rr)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr;
        const Xr = [...null !== (rr = null === (Wr = this.authoritative) || void 0 === Wr ? void 0 : Wr.active) && void 0 !== rr ? rr : [], ...null !== (or = null === (mr = this.authoritative) || void 0 === mr ? void 0 : mr.completed) && void 0 !== or ? or : []];
        var nr, Sr, Er, Br;
        Xr.some((rr => rr.id === this.selected)) || (this.selected = null !== (nr = null !== (Sr = null === (Er = this.authoritative) || void 0 === Er ? void 0 : Er.trackedQuestId) && void 0 !== Sr ? Sr : null === (Br = Xr[0]) || void 0 === Br ? void 0 : Br.id) && void 0 !== nr ? nr : null);
        const Nr = null !== (xr = null === (Vr = this.authoritative) || void 0 === Vr ? void 0 : Vr.active.map((rr => this.entry(rr, !1)))) && void 0 !== xr ? xr : [];
        Nr.sort(((rr, Wr) => Number(Wr.tracked) - Number(rr.tracked)));
        const Ur = null !== (Zr = null === (dr = this.authoritative) || void 0 === dr ? void 0 : dr.completed.map((rr => this.entry(rr, !0)))) && void 0 !== Zr ? Zr : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: Nr,
          completed: Ur,
          completedExpanded: this.completedExpanded,
          detail: null !== (Rr = [...Nr, ...Ur].find((rr => rr.selected))) && void 0 !== Rr ? Rr : null,
          tracked: null !== (gr = Nr.find((rr => rr.tracked))) && void 0 !== gr ? gr : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function yW(rr) {
      var Wr;
      return null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.active.find((Wr => Wr.id === rr.trackedQuestId))) && void 0 !== Wr ? Wr : null
    }
    const iW = "skyblockDungeonsView";
    class PW extends gr {
      constructor(rr, Wr) {
        let or = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          mr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(rr, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = Wr, this.locale = or, this.requestEnter = mr, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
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
            Wr = null === rr || void 0 === rr ? void 0 : rr.difficulties[this.pageIndex];
          void 0 !== Wr && null !== Wr.unlockedBoss && (this.close(), this.requestEnter(rr.id, Wr.difficulty))
        }
      }
      setTranslator(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = rr, this.locale = Wr, this.emit()
      }
      Tn(rr) {
        var Wr, or;
        if (!this.wE) return "open" === rr.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== rr.kind ? "snapshot" === rr.kind && (this.authoritative = rr.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (Wr = null === (or = this.pickerEntry()) || void 0 === or ? void 0 : or.difficulties.length) && void 0 !== Wr ? Wr : 1) - 1)), null === rr.snapshot && this.open ? this.close() : this.emit()) : this.choose(rr.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(rr) {
        var Wr;
        const or = null === (Wr = this.authoritative) || void 0 === Wr ? void 0 : Wr.dungeons.find((Wr => Wr.id === rr));
        void 0 !== or ? this.open && this.pickerDungeonId === rr || (this.pickerDungeonId = rr, this.pageIndex = Math.max(0, or.difficulties.findLastIndex((rr => null !== rr.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${rr}`)
      }
      turnTo(rr) {
        var Wr, or;
        const mr = null !== (Wr = null === (or = this.pickerEntry()) || void 0 === or ? void 0 : or.difficulties.length) && void 0 !== Wr ? Wr : 0;
        rr < 0 || rr >= mr || rr === this.pageIndex || (this.pageIndex = rr, this.emit())
      }
      pickerEntry() {
        var rr, Wr;
        return null !== (rr = null === (Wr = this.authoritative) || void 0 === Wr ? void 0 : Wr.dungeons.find((rr => rr.id === this.pickerDungeonId))) && void 0 !== rr ? rr : null
      }
      difficulty(rr) {
        const Wr = rr.completions > 0,
          or = null === rr.bestMs ? null : kr(rr.bestMs);
        return {
          difficulty: rr.difficulty,
          label: this.translate(wr[rr.difficulty]),
          colour: Or[rr.difficulty],
          beaten: Wr,
          bestTime: or,
          completions: rr.completions,
          summary: Wr ? [null === or ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: or
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: rr.completions.toLocaleString(this.locale)
          })].filter((rr => null !== rr)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(rr) {
        const Wr = rr.difficulties.map((rr => this.difficulty(rr))),
          or = Wr.filter((rr => rr.beaten)).length;
        return {
          id: rr.id,
          name: this.translate(rr.nameKey),
          selected: rr.id === this.selected,
          beatenSummary: `${or} / ${Wr.length}`,
          difficulties: Wr
        }
      }
      picker() {
        const rr = this.pickerEntry();
        if (null === rr || 0 === rr.difficulties.length) return null;
        const Wr = rr.difficulties.map(((Wr, or) => {
          var mr, xr, Vr, Zr;
          const dr = Wr.unlockedBoss,
            Rr = null === dr ? this.lockedHint(rr, or) : null;
          return {
            ...this.difficulty(Wr),
            unlocked: null !== dr,
            bossName: null === dr ? null : this.translate(dr.bossNameKey),
            bossMobType: null !== (mr = null === dr || void 0 === dr ? void 0 : dr.bossMobType) && void 0 !== mr ? mr : null,
            bossMobVariation: null !== (xr = null === dr || void 0 === dr ? void 0 : dr.bossMobVariation) && void 0 !== xr ? xr : null,
            lockedHint: null !== (Vr = null === Rr || void 0 === Rr ? void 0 : Rr.text) && void 0 !== Vr ? Vr : null,
            lockedHintHighlight: null !== (Zr = null === Rr || void 0 === Rr ? void 0 : Rr.highlight) && void 0 !== Zr ? Zr : null,
            current: or === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(rr.nameKey),
          pages: Wr,
          page: Wr[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < Wr.length - 1
        }
      }
      lockedHint(rr, Wr) {
        var or, mr, xr;
        if (0 === Wr && "number" === typeof rr.combatLevelLock) {
          const Wr = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: rr.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: Wr,
            colour: KW("combat"),
            icon: DW.combat
          })
        }
        const Vr = null !== (or = null === (mr = this.authoritative) || void 0 === mr ? void 0 : mr.dungeons) && void 0 !== or ? or : [],
          Zr = Wr > 0 ? rr : null !== (xr = Vr[Vr.indexOf(rr) - 1]) && void 0 !== xr ? xr : null,
          dr = Wr > 0 ? rr.difficulties[Wr - 1] : null === Zr || void 0 === Zr ? void 0 : Zr.difficulties[0];
        if (null === Zr || void 0 === dr) return null;
        const Rr = this.translate(Zr.nameKey);
        if (null === dr.unlockedBoss) return Zr === rr ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, dr.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: Rr
        }, dr.difficulty);
        const gr = this.translate(dr.unlockedBoss.bossNameKey);
        return Zr === rr ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: gr
        }, dr.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: gr,
            dungeon: Rr
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(rr, Wr, or) {
        return this.hintHighlighting(rr, Wr, "difficulty", {
          name: this.translate(wr[or]),
          colour: Or[or],
          icon: null
        })
      }
      hintHighlighting(rr, Wr, or, mr) {
        let {
          name: xr,
          colour: Vr,
          icon: Zr
        } = mr;
        const dr = this.translate(rr, {
          ...Wr,
          [or]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(rr, {
            ...Wr,
            [or]: xr
          }),
          highlight: 2 === dr.length ? {
            before: dr[0],
            name: xr,
            after: dr[1],
            colour: Vr,
            icon: Zr
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var rr, Wr, or;
        const mr = null !== (rr = null === (Wr = this.authoritative) || void 0 === Wr ? void 0 : Wr.dungeons) && void 0 !== rr ? rr : [];
        var xr, Vr;
        mr.some((rr => rr.id === this.selected)) || (this.selected = null !== (xr = null === (Vr = mr[0]) || void 0 === Vr ? void 0 : Vr.id) && void 0 !== xr ? xr : null);
        const Zr = mr.map((rr => this.entry(rr)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: Zr,
          detail: null !== (or = Zr.find((rr => rr.selected))) && void 0 !== or ? or : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const jW = ["mining", "farming", "foraging", "fishing", "combat"],
      ro = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      Wo = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function oo() {
      for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
      return Wr.map(((rr, Wr) => ({
        amount: rr,
        coins: ro[Wr],
        xp: Wo[Wr]
      })))
    }
    const mo = oo(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      xo = oo(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      Vo = oo(50, 100, 250, 500, 1e3, 2500, 5e3),
      Zo = oo(25, 50, 100, 250, 500, 1e3),
      Ro = oo(10, 25, 50, 100, 250, 500, 1e3),
      go = oo(1, 5, 10, 25, 50);

    function Xo(rr, Wr) {
      return {
        id: rr,
        category: "fishing",
        item: Wr,
        drops: [Wr],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ro
      }
    }
    const no = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: xo
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: Vo
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: Vo
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: Zo
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: Zo
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: xo
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: mo
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: mo
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: mo
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: Vo
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: xo
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: xo
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: xo
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: Vo
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: Vo
      }, Xo("wheatfish", "Wheatfish"), Xo("darter", "Darter"), Xo("sunset_minnow", "Sunset Minnow"), Xo("root_flounder", "Root Flounder"), Xo("greenfin_loach", "Greenfin Loach"), Xo("red_strongfish", "Red Strongfish"), Xo("green_strongfish", "Green Strongfish"), Xo("boomerang_fish", "Boomerang Fish"), Xo("seahorse", "Seahorse"), Xo("spined_stickleback", "Spined Stickleback"), Xo("moon_strongfish", "Moon Strongfish"), Xo("boulder_bass", "Boulder Bass"), Xo("grass_snapper", "Grass Snapper"), Xo("crystal_wheatfish", "Crystalized Wheatfish", go), Xo("moonstone_pupfish", "Moonstone Pupfish", go), Xo("reedglass_minnow", "Reedglass Minnow"), Xo("mangrove_herring", "Mangrove Herring"), Xo("mudline_perch", "Mudline Perch"), Xo("coastal_mullet", "Coastal Mullet"), Xo("reef_sardine", "Reef Sardine"), Xo("root_perch", "Root Perch"), Xo("driftwood_catfish", "Driftwood Catfish"), Xo("aether_minnow", "Aether Minnow"), Xo("needlefish", "Tri-Pointed Needlefish"), Xo("threadfin_bream", "Threadfin Bream"), Xo("mudbelly_tilapia", "Mudbelly Tilapia"), Xo("rotslab_eel", "Rotslab Eel"), Xo("polarflash_electron", "Polarflash Electron"), Xo("mireback_carp", "Mireback Carp"), Xo("blackwater_bream", "Blackwater Bream"), Xo("stone_grouper", "Stone Grouper"), Xo("shadeback_ray", "Shadeback Ray"), Xo("glacial_silverfish", "Glacial Silverfish"), Xo("hatchetfish", "Hatchetfish"), Xo("moonlit_boomerang", "Moonlit Boomerang Fish"), Xo("murkborne_ray", "Murkborne Ray"), Xo("bamboo_catfish", "Bamboo Catfish"), Xo("mossback_arapaima", "Mossback Arapaima"), Xo("murk_stingray", "Murk Stingray"), Xo("channel_sawfish", "Channel Sawfish"), Xo("boned_sturgeon", "Boned Sturgeon"), Xo("oarfish", "Oarfish"), Xo("snakehead", "Snakehead", go), Xo("eldertide_leviathan", "Eldertide Leviathan", go), Xo("pithead", "Pithead"), Xo("electric_eel", "Electric Eel"), Xo("shadow_darter", "Shadow Darter"), Xo("abyss_carp", "Abyss Carp"), Xo("nomai_moray", "Nomai Moray"), Xo("silver_dragonfish", "Silver Dragonfish"), Xo("giant_moray", "Giant Moray"), Xo("coelacanth", "Coelacanth", go), Xo("frost_herring", "Frost Herring"), Xo("permafrost_halibut", "Permafrost Halibut"), Xo("glacial_lanternfish", "Glacial Lanternfish"), Xo("frozen_grenadier", "Frozen Grenadier"), Xo("blackfin_icefish", "Blackfin Icefish"), Xo("moonfish", "Moonfish"), Xo("alpha_strongfish", "Alpha Moon Strongfish"), Xo("deep_lanternfish", "Deepwater Lanternfish", go), Xo("pearlescent_moonfish", "Pearlescent Moonfish", go), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: xo
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: Zo
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: Zo
      }],
      So = (new Map(no.map((rr => [rr.id, rr]))), new Map),
      Eo = new Map;
    for (const td of no) {
      for (const [rr, Wr] of Object.entries(null !== (Bo = td.blocks) && void 0 !== Bo ? Bo : {})) {
        var Bo;
        So.set(rr, {
          collection: td,
          amount: Wr
        })
      }
      for (const rr of null !== (No = td.drops) && void 0 !== No ? No : []) {
        var No;
        Eo.set(rr, td)
      }
    }

    function Uo(rr, Wr) {
      let or = 0;
      for (; or < rr.tiers.length && Wr >= rr.tiers[or].amount;) or++;
      return or
    }
    const zo = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function Do(rr) {
      return zo[rr - 1]
    }
    const po = "skyblockCollectionsView";
    class Ko extends gr {
      constructor(rr, Wr) {
        let or = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          mr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : rr => rr;
        super(rr, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = Wr, this.locale = or, this.itemName = mr, this.counts = null, this.category = "mining", this.selected = no[0].id, this.snapshot = {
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
      setTranslator(rr, Wr, or) {
        this.translate = rr, this.locale = Wr, this.itemName = or, this.emit()
      }
      Tn(rr) {
        if (!this.wE)
          if ("collOpen" !== rr.kind) {
            (rr.collFull || null === this.counts) && (this.counts = new Map);
            for (const [Wr, or] of rr.collCounts) this.counts.set(Wr, or);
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
        const Wr = this.inCategory(this.category).map((rr => this.collectionView(rr))),
          or = no.reduce(((rr, Wr) => rr + this.tierOf(Wr)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: jW.map((rr => this.categoryView(rr))),
          collections: Wr,
          detail: null !== (rr = Wr.find((rr => rr.selected))) && void 0 !== rr ? rr : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(or)
          })
        }
      }
      categoryView(rr) {
        const Wr = this.inCategory(rr),
          or = Wr.reduce(((rr, Wr) => rr + this.tierOf(Wr)), 0),
          mr = Wr.reduce(((rr, Wr) => rr + Wr.tiers.length), 0);
        return {
          id: rr,
          label: this.translate(`skyblockGame:${rr}`),
          icon: DW[rr],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(or),
            target: this.number(mr)
          }),
          selected: rr === this.category
        }
      }
      collectionView(rr) {
        var Wr, or;
        const mr = null !== (Wr = this.counts.get(rr.id)) && void 0 !== Wr ? Wr : 0,
          xr = Uo(rr, mr),
          Vr = null !== (or = rr.tiers[xr]) && void 0 !== or ? or : null,
          Zr = 0 === xr ? 0 : rr.tiers[xr - 1].amount;
        return {
          id: rr.id,
          name: this.itemName(rr.item),
          icon: rr.item,
          selected: rr.id === this.selected,
          locked: 0 === mr,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(mr)
          }),
          tier: 0 === xr ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(xr),
          percent: null === Vr ? 100 : Math.min(100, (mr - Zr) / (Vr.amount - Zr) * 100),
          progress: null === Vr ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(mr),
            target: this.number(Vr.amount)
          }),
          nextReward: null === Vr ? null : this.reward(rr, Vr.coins, Vr.xp)
        }
      }
      reward(rr, Wr, or) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(Wr),
          xp: this.number(or),
          skill: this.translate(`skyblockGame:${rr.category}`)
        })
      }
      tierLabel(rr) {
        return this.translate("skyblockGame:collectionTier", {
          tier: Do(rr)
        })
      }
      tierOf(rr) {
        var Wr;
        return Uo(rr, null !== (Wr = this.counts.get(rr.id)) && void 0 !== Wr ? Wr : 0)
      }
      inCategory(rr) {
        return no.filter((Wr => Wr.category === rr))
      }
      number(rr) {
        return rr.toLocaleString(this.locale)
      }
    }
    const Lo = "skyblockPortalTransitView",
      Qo = "skyblockPortalArrival";
    class Fo {
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.Un = rr, this.storage = Wr, this.now = or, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      Tn(rr) {
        const Wr = {
          zoneNameKey: rr.transitZoneNameKey,
          variation: rr.transitZoneVariation,
          colour: rr.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(Qo, Wr), this.show("departure", Wr.zoneNameKey, Wr.colour, rr.transitDurationMs, rr.transitDurationMs + 1500, (() => {
          this.storage.removeItem(Qo)
        }))
      }
      resumeArrival(rr) {
        const Wr = this.storage.getItem(Qo);
        this.storage.removeItem(Qo), null === Wr || Wr.variation !== rr || this.now() - Wr.departedAt > 3e4 || this.show("arrival", Wr.zoneNameKey, Wr.colour, 3200, 2e4)
      }
      finishArrival(rr) {
        var Wr;
        "arrival" === (null === (Wr = this.view) || void 0 === Wr ? void 0 : Wr.phase) && this.view.token === rr && (this.clearTimer(), this.view = null, this.Un(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(rr, Wr, or, mr, xr, Vr) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: rr,
          zoneNameKey: Wr,
          colour: or,
          durationMs: mr
        }, this.Un(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.Un(null), null === Vr || void 0 === Vr || Vr()
        }), xr)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const ao = "skyblockDailyRewardView",
      Co = "skyblockDailyRewardCoin";
    class Ao {
      constructor(rr, Wr, or, mr) {
        let xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Vr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          Zr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          dr = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          Rr = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.Un = rr, this.isBusy = Wr, this.holdQuestPopups = or, this.onHeldCoinsChanged = mr, this.onCoinLanded = xr, this.onStarted = Vr, this.onFinished = Zr, this.onItemLanded = dr, this.now = Rr, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var rr, Wr;
        return null !== (rr = null === (Wr = this.playing) || void 0 === Wr ? void 0 : Wr.view) && void 0 !== rr ? rr : null
      }
      getHeldCoins() {
        var rr, Wr;
        let or = 0;
        for (const mr of this.held) or += mr.coins;
        return or - (null !== (rr = null === (Wr = this.playing) || void 0 === Wr ? void 0 : Wr.released) && void 0 !== rr ? rr : 0)
      }
      Tn(rr) {
        "dailyRewardClaimed" !== rr.kind ? (this.queue.push(rr), this.yn()) : this.held.push({
          coins: rr.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      yn() {
        const rr = this.now();
        if (null === this.playing) return this.releaseUnshown(rr), void this.startNext(rr);
        const Wr = this.playing,
          or = rr - Wr.startedAt,
          mr = Wr.view.flyingCoins,
          xr = function(rr, Wr) {
            let or = 0;
            for (; or < Wr && wo(or, Wr) <= rr;) or++;
            return or
          }(or, mr);
        if (xr !== Wr.landed) {
          for (let rr = xr - Wr.landed > 2 ? xr - 1 : Wr.landed; rr < xr; rr++) this.onCoinLanded(rr, mr);
          Wr.landed = xr, Wr.released = Math.round(Wr.view.coins * xr / mr), this.onHeldCoinsChanged()
        }
        for (; Wr.itemsLanded < Wr.view.items.length && 2e3 + 160 * Wr.itemsLanded + 630 <= or;) this.onItemLanded(Wr.itemsLanded), Wr.itemsLanded++;
        or >= Wr.view.durationMs && (this.finish(), this.startNext(rr))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.Un(null)
      }
      startNext(rr) {
        if (0 === this.queue.length || this.isBusy()) return;
        const Wr = this.queue.shift();
        this.token++;
        const or = {
          token: this.token,
          day: Wr.dailyRewardDay,
          coins: Wr.dailyRewardCoins,
          items: Wr.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: Wr.dailyRewardDay === Cr ? 24 : 14
        };
        this.playing = {
          view: or,
          startedAt: rr,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.Un(or), this.onStarted(or)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.Un(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(rr) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const Wr = this.held.length;
        this.held = this.held.filter((Wr => rr - Wr.receivedAt < 6e4)), this.held.length !== Wr && this.onHeldCoinsChanged()
      }
    }

    function fo(rr, Wr) {
      return 450 + 715 * rr / (Wr - 1)
    }

    function wo(rr, Wr) {
      return fo(rr, Wr) + 650
    }
    const Oo = "skyblockMailboxView";
    class ko {
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.Un = rr, this.isBusy = Wr, this.onStarted = or, this.now = mr, this.waiting = [], this.playing = null, this.token = 0, this.itemName = rr => rr
      }
      getSnapshot() {
        var rr, Wr;
        return null !== (rr = null === (Wr = this.playing) || void 0 === Wr ? void 0 : Wr.view) && void 0 !== rr ? rr : null
      }
      setItemName(rr) {
        this.itemName = rr
      }
      Tn(rr) {
        this.waiting.push(...rr.mailLetters), this.yn()
      }
      yn() {
        const rr = this.now();
        null !== this.playing && rr - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.Un(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(rr)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.Un(null)
      }
      start(rr) {
        const Wr = this.waiting.slice(0, 3);
        this.token++;
        const or = {
          token: this.token,
          letters: Wr.map((rr => this.toView(rr))),
          more: this.waiting.length - Wr.length,
          durationMs: 4500 + 700 * Wr.length
        };
        this.waiting = [], this.playing = {
          view: or,
          startedAt: rr
        }, this.Un(or), this.onStarted(or)
      }
      toView(rr) {
        return {
          coins: rr.mailCoins,
          items: rr.mailItems.map((rr => {
            var Wr;
            return {
              itemName: rr.mailItemName,
              amount: rr.mailItemAmount,
              label: null !== (Wr = rr.mailItemLabel) && void 0 !== Wr ? Wr : this.itemName(rr.mailItemName)
            }
          })),
          reasonKey: rr.mailReasonKey,
          reasonParams: rr.mailReasonParams
        }
      }
    }
    const ho = "skyblockQuestGraphView",
      co = "skyblockDevQuestJump";

    function bo(rr) {
      if (0 === rr.length) return "";
      const Wr = [`M ${rr[0].x} ${rr[0].y}`];
      for (let mr = 1; mr < rr.length - 1; mr++) {
        const or = rr[mr + 1];
        Wr.push(`Q ${rr[mr].x} ${rr[mr].y} ${(rr[mr].x+or.x)/2} ${(rr[mr].y+or.y)/2}`)
      }
      const or = rr[rr.length - 1];
      return Wr.push(`L ${or.x} ${or.y}`), Wr.join(" ")
    }

    function Go(rr, Wr) {
      return rr < Wr ? `${rr}|${Wr}` : `${Wr}|${rr}`
    }
    class to extends gr {
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Vr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          Zr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          dr = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(rr, or, mr), this.translate = Wr, this.requestJump = xr, this.requestArrive = Vr, this.storage = Zr, this.now = dr, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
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
      Tn(rr) {
        if (!this.wE)
          if ("graph" !== rr.kind) {
            if ("jumping" === rr.kind) {
              const Wr = {
                questId: rr.graphQuestId,
                variation: rr.graphVariation,
                completes: rr.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(co, Wr)
            }
          } else {
            const Wr = ++this.graphCount;
            or.e(151).then((() => or(8640))).then((or => {
              let {
                default: mr
              } = or;
              this.wE || Wr !== this.graphCount || (this.layout = function(rr, Wr, or) {
                var mr, xr;
                const Vr = new rr.graphlib.Graph;
                Vr.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), Vr.setDefaultEdgeLabel((() => ({})));
                const Zr = new Set;
                for (const Xr of Wr) Zr.add(Xr.graphQuestId), Vr.setNode(Xr.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const dr = or.filter((rr => Zr.has(rr.graphFromId) && Zr.has(rr.graphToId) && rr.graphFromId !== rr.graphToId)),
                  Rr = new Map;
                for (const Xr of [...dr].sort(((rr, Wr) => Number("awaits" === rr.graphEdgeKind) - Number("awaits" === Wr.graphEdgeKind)))) {
                  const rr = Go(Xr.graphFromId, Xr.graphToId);
                  Rr.has(rr) || (Rr.set(rr, Xr), Vr.setEdge(Xr.graphFromId, Xr.graphToId))
                }
                rr.layout(Vr);
                const gr = Vr.graph();
                return {
                  width: Math.ceil(null !== (mr = gr.width) && void 0 !== mr ? mr : 0),
                  height: Math.ceil(null !== (xr = gr.height) && void 0 !== xr ? xr : 0),
                  nodes: Wr.map((rr => {
                    var Wr, or;
                    const mr = Vr.node(rr.graphQuestId);
                    return {
                      node: rr,
                      left: (null !== (Wr = mr.x) && void 0 !== Wr ? Wr : 0) - 95,
                      top: (null !== (or = mr.y) && void 0 !== or ? or : 0) - 26
                    }
                  })),
                  edges: dr.map((rr => {
                    var Wr;
                    const or = Rr.get(Go(rr.graphFromId, rr.graphToId)),
                      mr = null !== (Wr = Vr.edge(or.graphFromId, or.graphToId).points) && void 0 !== Wr ? Wr : [];
                    return {
                      edge: rr,
                      key: `${rr.graphFromId}|${rr.graphToId}|${rr.graphEdgeKind}`,
                      path: bo(or.graphFromId === rr.graphFromId ? mr : [...mr].reverse())
                    }
                  })),
                  plans: new Map(Wr.map((rr => [rr.graphQuestId, new Set([rr.graphQuestId, ...rr.graphPlanIds])])))
                }
              }(mr, rr.graphNodes, rr.graphEdges), this.show())
            })).catch((rr => {
              console.error("The quest graph could not be laid out", rr)
            }))
          }
      }
      resumeJump(rr) {
        const Wr = this.storage.getItem(co);
        this.storage.removeItem(co), null === Wr || Wr.variation !== rr || this.now() - Wr.departedAt > 6e4 || this.requestArrive(Wr.questId, Wr.completes)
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
        var rr, Wr;
        return null !== (rr = null === this.hoveredId || null === (Wr = this.layout) || void 0 === Wr ? void 0 : Wr.plans.get(this.hoveredId)) && void 0 !== rr ? rr : new Set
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
        const Wr = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: rr.width,
          height: rr.height,
          nodes: rr.nodes.map((rr => {
            let {
              node: or,
              left: mr,
              top: xr
            } = rr;
            return {
              id: or.graphQuestId,
              name: this.translate(or.graphNameKey),
              detail: null === or.graphGiverName ? or.graphZoneId : `${or.graphGiverName} \xb7 ${or.graphZoneId}`,
              state: or.graphState,
              left: mr,
              top: xr,
              inPlan: Wr.has(or.graphQuestId),
              hovered: or.graphQuestId === this.hoveredId
            }
          })),
          edges: rr.edges.map((rr => {
            let {
              edge: or,
              key: mr,
              path: xr
            } = rr;
            return {
              key: mr,
              kind: or.graphEdgeKind,
              path: xr,
              inPlan: Wr.has(or.graphFromId) && Wr.has(or.graphToId)
            }
          })),
          planning: Wr.size > 0
        }
      }
    }
    var eo = or(41116);
    const Io = 250,
      vo = 2150,
      Mo = -2.8,
      Jo = 2.2,
      qo = -27,
      Ho = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      uo = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      To = Math.round(50 + 1e3 * (uo.delay + uo.period / 2)),
      Yo = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      so = Array.from({
        length: 26
      }, ((rr, Wr) => {
        const or = 2.39996 * Wr,
          mr = .5 + .618034 * Wr % 1 * .23,
          xr = Wr % 3 !== 2;
        return {
          rune: xr ? Yo[7 * Wr % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(or)*mr).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(or)*mr).toFixed(3)})`,
            "--spin": 40 * (Wr % 5 - 2) + "deg",
            "--size": (xr ? 1 + Wr % 4 * .2 : .3 + Wr % 2 * .15) + "rem",
            "--duration": `${(1.8+7*Wr%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*Wr%3).toFixed(2)}s`
          }
        }
      }));

    function yo(rr, Wr) {
      return Array.from({
        length: 30 + 3 * rr + (Wr ? 10 : 0)
      }, ((rr, Wr) => {
        const or = Wr < 4,
          mr = or ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          xr = or ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          Vr = or ? 2.2 : .6 + Math.random(),
          Zr = or ? .3 : Math.random() < .5 ? .16 : .24,
          dr = or ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": mr,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${xr.toFixed(2)}rem`,
          "--length": `${Vr.toFixed(2)}rem`,
          "--width": `${Zr}rem`,
          "--duration": `${Math.round(dr)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function io(rr) {
      let {
        zeta: Wr,
        period: or
      } = rr;
      const mr = 2 * Math.PI / or;
      return {
        w: mr,
        decay: Wr * mr / Math.sqrt(1 - Wr * Wr)
      }
    }
    let Po = !1;

    function jo() {
      if (Po) return;
      Po = !0;
      const rr = document.createElement("style");
      rr.textContent = function() {
        const rr = io(Ho),
          Wr = io(uo),
          or = Wr => Math.exp(-rr.decay * Wr) * Math.sin(rr.w * Wr),
          mr = or(Math.atan(rr.w / rr.decay) / rr.w),
          xr = .25,
          Vr = 2.15,
          Zr = Math.round(215),
          dr = [];
        for (let Rr = 0; Rr <= Zr; Rr++) {
          const rr = Rr / Zr * Vr;
          let gr = Math.sin(Math.min(rr, xr) / xr * Math.PI / 2) ** 2,
            Xr = 0,
            nr = 1,
            Sr = 1 - .2 * gr,
            Er = 1;
          if (rr >= xr) {
            const Zr = rr - xr,
              dr = Math.max(0, Zr - .05);
            gr = Math.exp(-dr / .05), Xr = or(dr + Ho.lead * (1 - Math.exp(-dr / Ho.rush))) / mr;
            const Rr = dr - uo.delay,
              Br = Rr <= 0 ? 0 : 1 - Math.exp(-Wr.decay * Rr) * (Math.cos(Wr.w * Rr) + Wr.decay / Wr.w * Math.sin(Wr.w * Rr)),
              Nr = Math.max(0, (rr - 1.77) / (Vr - 1.77));
            nr = (1 + (uo.to - 1) * Br) * (1 + .08 * Nr), Sr = 1.1 + 1.5 * Math.exp(-Zr / .07) + .3 * Math.exp(-(((1e3 * Zr - To) / 100) ** 2)) + .8 * Nr, Er = 1 - Nr ** 1.5
          }
          const Br = .15 * gr + Mo * Xr,
            Nr = -.1 * gr + Jo * Xr,
            Ur = 3 * gr + qo * Xr;
          dr.push(`${(Rr/Zr*100).toFixed(3)}% { opacity: ${Er.toFixed(3)}; transform: translate(${Br.toFixed(3)}rem, ${Nr.toFixed(3)}rem) rotate(${Ur.toFixed(2)}deg) scale(${nr.toFixed(3)}); filter: brightness(${Sr.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${dr.join(" ")} }`
      }(), document.head.append(rr)
    }
    const rm = "skyblockForgeView",
      Wm = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class om extends gr {
      constructor(rr, Wr, or, xr, Vr) {
        super(rr, or, xr), this.translate = Wr, this.requestForge = Vr, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (rr, Wr) => {
          var or, mr;
          null !== this.forging || (null !== (or = this.owned[(0, eo.q)(Wr, rr)]) && void 0 !== or ? or : 0) <= 0 || (this.selected[rr] = this.selected[rr] === Wr ? null : Wr, this.status = null, null === (mr = this.onPartSelected) || void 0 === mr || mr.call(this), this.emit())
        }, this.forge = rr => {
          var Wr, or;
          const xr = this.selectedParts();
          if (null === xr || this.awaitingReply || null !== this.forging || !this.open) return;
          const Vr = (0, eo.n)(xr);
          if (null === Vr || Vr.coalCost > this.coal) return;
          const Zr = this.preview(Vr),
            dr = null !== (Wr = null === (or = this.onForgeStarted) || void 0 === or ? void 0 : or.call(this, Zr.tier, Zr.named, rr)) && void 0 !== Wr ? Wr : () => {};
          if (this.dropArrival(), rr) {
            const rr = {
              id: ++this.forgeId,
              preview: Zr,
              timers: [],
              stopSounds: dr,
              landed: !1,
              reply: null
            };
            rr.timers.push(setTimeout((() => {
              rr.landed = !0, null !== rr.reply && (this.apply(rr.reply), rr.reply = null, this.emit())
            }), Io), setTimeout((() => {
              this.finishForge(rr)
            }), vo)), this.forging = rr
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), mr.b), this.emit(), this.requestForge(xr)
        }, this.snapshot = this.buildSnapshot()
      }
      Tn(rr) {
        var Wr;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === rr.forgeMessageKind) return this.dropForge(), this.apply(rr), this.status = null, this.show(), void(null === (Wr = this.onOpened) || void 0 === Wr || Wr.call(this));
        const or = this.forging;
        if (null !== or && null !== rr.forgeRefusalKey) this.dropForge();
        else if (null !== or && !or.landed) return void(or.reply = rr);
        this.apply(rr), this.emit()
      }
      apply(rr) {
        if (this.owned = rr.forgeOwnedParts, this.coal = rr.forgeCoalOwned, this.keepSelectionOwned("open" === rr.forgeMessageKind), null !== rr.forgeForgedSwordId) {
          var Wr;
          const or = (0, eo.n)(rr.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (Wr = null === or || void 0 === or ? void 0 : or.displayName) && void 0 !== Wr ? Wr : ""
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
        var Wr;
        this.forging = null;
        const or = this.selectedParts(),
          mr = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: rr.id,
          sameSword: null !== or && (null === (Wr = (0, eo.n)(or)) || void 0 === Wr ? void 0 : Wr.displayName) === rr.preview.name,
          timer: mr
        }, this.emit()
      }
      dropForge() {
        const rr = this.forging;
        if (null !== rr) {
          this.forging = null;
          for (const Wr of rr.timers) clearTimeout(Wr);
          rr.stopSounds(), null !== rr.reply && this.apply(rr.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var rr, Wr, or;
        const mr = this.selectedParts(),
          xr = null === mr ? null : (0, eo.n)(mr),
          Vr = null !== (rr = null === (Wr = this.forging) || void 0 === Wr ? void 0 : Wr.preview) && void 0 !== rr ? rr : null === xr ? null : this.preview(xr);
        return {
          enabled: this.received,
          open: this.open,
          slots: eo.j.map((rr => ({
            kind: rr,
            label: this.translate(Wm[rr]),
            parts: this.partsFor(rr)
          }))),
          coalOwned: this.coal,
          preview: Vr,
          unformedSword: eo.h[null !== (or = this.selected.Blade) && void 0 !== or ? or : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((rr => rr > 0)),
          canForge: null !== Vr && !Vr.coalShort && !this.awaitingReply && null === this.forging,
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
        const Wr = [];
        for (const mr of eo.g) {
          var or;
          const xr = (0, eo.q)(mr, rr),
            Vr = null !== (or = this.owned[xr]) && void 0 !== or ? or : 0;
          Vr > 0 && Wr.push({
            material: mr,
            itemName: xr,
            owned: Vr,
            selected: this.selected[rr] === mr,
            placeholder: !1
          })
        }
        if (0 === Wr.length) {
          const or = eo.g[0];
          Wr.push({
            material: or,
            itemName: (0, eo.q)(or, rr),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return Wr
      }
      stats(rr) {
        const Wr = [{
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
        return rr.reachBonus > 0 && Wr.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${rr.reachBonus.toFixed(1)}`,
          better: !0
        }), rr.damageReduction > 0 && Wr.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*rr.damageReduction)}%`,
          better: !0
        }), Wr
      }
      selectedParts() {
        const {
          Blade: rr,
          Guard: Wr,
          Handle: or
        } = this.selected;
        return null === rr || null === Wr || null === or ? null : {
          blade: rr,
          guard: Wr,
          handle: or
        }
      }
      keepSelectionOwned(rr) {
        for (const or of eo.j) {
          var Wr;
          const mr = this.selected[or];
          if (null !== mr && (null !== (Wr = this.owned[(0, eo.q)(mr, or)]) && void 0 !== Wr ? Wr : 0) > 0) continue;
          if (!rr) {
            this.selected[or] = null;
            continue
          }
          const xr = [...eo.g].reverse().find((rr => {
            var Wr;
            return (null !== (Wr = this.owned[(0, eo.q)(rr, or)]) && void 0 !== Wr ? Wr : 0) > 0
          }));
          this.selected[or] = null !== xr && void 0 !== xr ? xr : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const mm = "skyblockSmugglerView",
      xm = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class Vm extends gr {
      constructor(rr, Wr, or, xr, Vr) {
        super(rr, or, xr), this.translate = Wr, this.requestBuy = Vr, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = rr => rr, this.onBought = null, this.buy = rr => {
          const Wr = this.deals[rr];
          void 0 !== Wr && !this.awaitingReply && this.open && !this.soldOut.has(rr) && this.canAfford(Wr) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), mr.b), this.emit(), this.requestBuy(this.day, rr))
        }, this.snapshot = this.buildSnapshot()
      }
      Tn(rr) {
        if (this.received = !0, this.day = rr.smugglerDay, this.deals = rr.smugglerDeals, this.rivets = rr.smugglerRivetsOwned, this.crests = rr.smugglerCrestsOwned, this.soldOut = new Set(rr.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + rr.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === rr.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = rr.smugglerBoughtSlot, null !== rr.smugglerBoughtSlot) {
          var Wr, or;
          const mr = this.deals[rr.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === mr ? "" : this.dealName(mr),
              amount: String(null !== (Wr = null === mr || void 0 === mr ? void 0 : mr.smugglerDealAmount) && void 0 !== Wr ? Wr : 0)
            }
          }, this.boughtCount++, null === (or = this.onBought) || void 0 === or || or.call(this)
        } else null !== rr.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: rr.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(rr, Wr, or) {
        this.translate = rr, void 0 !== or && (this.itemName = or), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(rr) {
        if (null !== rr.smugglerDealUniqueName) return rr.smugglerDealUniqueName;
        const Wr = xm[rr.smugglerDealItem];
        return void 0 === Wr ? this.itemName(rr.smugglerDealItem) : this.translate(Wr)
      }
      canAfford(rr) {
        return rr.smugglerDealRivets <= this.rivets && rr.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((rr, Wr) => ({
            slot: Wr,
            itemName: rr.smugglerDealItem,
            displayName: this.dealName(rr),
            enchantmentTier: rr.smugglerDealEnchantmentTier,
            amount: rr.smugglerDealAmount,
            rivets: rr.smugglerDealRivets,
            crests: rr.smugglerDealCrests,
            soldOut: this.soldOut.has(Wr),
            justBought: this.boughtSlot === Wr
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
    const Zm = "skyblockPassageView",
      dm = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function Rm(rr, Wr) {
      return rr(dm[Wr])
    }

    function gm(rr, Wr, or, mr) {
      const xr = Math.ceil((or - mr) / 864e5),
        Vr = Rm(rr, Wr);
      return xr > 1 ? rr("skyblockGame:passageNextDays", {
        phase: Vr,
        days: String(xr)
      }) : rr("skyblockGame:passageNextSoon", {
        phase: Vr
      })
    }
    class Xm extends gr {
      constructor(rr, Wr, or, mr) {
        let xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(rr, or, mr), this.translate = Wr, this.now = xr, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = rr => rr, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      Tn(rr) {
        this.message = rr, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(rr, Wr, or) {
        this.translate = rr, void 0 !== or && (this.itemName = or), this.emit()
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
          phaseName: Rm(this.translate, rr.passagePhase),
          visitors: rr.passageVisitors.map((rr => this.describe(rr))),
          resting: this.describe(rr.passageResting),
          nextPhase: rr.passageNextPhase,
          next: gm(this.translate, rr.passageNextPhase, rr.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const nm = "skyblockKeepersChairView";
    class Sm extends gr {
      constructor(rr, Wr, or, xr, Vr) {
        let Zr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(rr, or, xr), this.translate = Wr, this.requestAim = Vr, this.now = Zr, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = rr => rr, this.aim = rr => {
          !this.awaitingReply && this.open && this.atChair && rr !== this.favoured && (null === rr || this.islands.some((Wr => Wr.keepersChairIslandId === rr && Wr.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), mr.b), this.emit(), this.requestAim(rr))
        }, this.snapshot = this.buildSnapshot()
      }
      Tn(rr) {
        var Wr, or;
        this.received = !0;
        const mr = this.favoured,
          xr = this.atChair;
        var Vr;
        return this.islands = rr.keepersChairIslands, this.favoured = rr.keepersChairFavoured, this.passage = null !== (Wr = rr.keepersChairPassage) && void 0 !== Wr ? Wr : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (or = rr.keepersChairAtChair) || void 0 === or || or, "place" === rr.keepersChairMessageKind ? (!xr && this.atChair && "refused" === (null === (Vr = this.status) || void 0 === Vr ? void 0 : Vr.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === rr.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== rr.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: rr.keepersChairRefusalKey,
          island: null
        } : this.favoured !== mr && (this.status = null === this.favoured ? {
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
      setTranslator(rr, Wr, or) {
        this.translate = rr, void 0 !== or && (this.itemName = or), this.emit()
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
      islandName(rr) {
        const Wr = this.islands.find((Wr => Wr.keepersChairIslandId === rr));
        return void 0 === Wr ? rr : this.translate(Wr.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const rr = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          Wr = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((rr => {
            const Wr = rr.keepersChairFeaturedFish;
            return {
              id: rr.keepersChairIslandId,
              name: this.translate(rr.keepersChairIslandNameKey),
              relit: rr.keepersChairIslandRelit,
              featuredFish: null === Wr ? null : {
                itemName: Wr,
                displayName: this.itemName(Wr)
              },
              favoured: rr.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === rr ? null : {
            tone: rr.tone,
            text: this.translate(rr.key, null === rr.island ? void 0 : {
              island: this.islandName(rr.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === Wr ? null : {
            phase: Wr.keepersChairPassagePhase,
            phaseName: Rm(this.translate, Wr.keepersChairPassagePhase),
            nextPhase: Wr.keepersChairPassageNextPhase,
            next: gm(this.translate, Wr.keepersChairPassageNextPhase, Wr.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const Em = "skyblockReachLogView",
      Bm = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      Nm = "Caught Fish",
      Um = [1, 2, 4];

    function zm(rr, Wr) {
      return rr.map((rr => ({
        ...rr,
        reachLogPageFish: rr.reachLogPageFish.map((rr => ({
          ...rr,
          reachLogFishFresh: Wr(rr)
        })))
      })))
    }
    class Dm extends gr {
      constructor(rr, Wr, or, xr, Vr) {
        super(rr, or, xr), this.translate = Wr, this.requestOpen = Vr, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = rr => rr, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), mr.b), this.emit(), this.requestOpen()))
        }, this.selectPage = rr => {
          this.pages.some((Wr => Wr.reachLogIslandId === rr)) && (this.selected = rr, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      Tn(rr) {
        if (this.received = !0, "status" === rr.reachLogMessageKind) return !0 === rr.reachLogNews && this.markNews(), this.serverFresh = rr.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const Wr = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== rr.reachLogMessageKind)
          if (this.pageViews = null, this.pages = zm(rr.reachLogPages, (rr => rr.reachLogFishFresh || this.heldFresh.has(rr.reachLogFishItem))), this.letGoShown = rr.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, Wr) this.showPages();
          else {
            for (const rr of this.pages)
              for (const Wr of rr.reachLogPageFish) Wr.reachLogFishFresh && this.heldFresh.add(Wr.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(rr, Wr, or) {
        this.translate = rr, this.pageViews = null, void 0 !== or && (this.itemName = or), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = zm(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var rr, Wr, or, mr;
        const xr = this.pages.find((rr => rr.reachLogPageFish.some((rr => rr.reachLogFishFresh))));
        if (void 0 !== xr) return xr.reachLogIslandId;
        if (null !== this.selected && this.pages.some((rr => rr.reachLogIslandId === this.selected))) return this.selected;
        return null !== (rr = null !== (Wr = null === (or = this.pages.filter((rr => rr.reachLogIslandAwake)).at(-1)) || void 0 === or ? void 0 : or.reachLogIslandId) && void 0 !== Wr ? Wr : null === (mr = this.pages[0]) || void 0 === mr ? void 0 : mr.reachLogIslandId) && void 0 !== rr ? rr : null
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
        return this.pages.map((rr => {
          var Wr;
          return {
            id: rr.reachLogIslandId,
            name: this.translate(rr.reachLogIslandNameKey),
            awake: rr.reachLogIslandAwake,
            gold: rr.reachLogPageGold,
            caught: rr.reachLogPageFish.filter((rr => rr.reachLogFishCaught && !rr.reachLogFishVisitor)).length,
            total: rr.reachLogPageFish.filter((rr => !rr.reachLogFishVisitor)).length,
            fish: rr.reachLogPageFish.map((rr => {
              const Wr = rr.reachLogFishBestKg;
              return {
                itemName: rr.reachLogFishItem,
                name: rr.reachLogFishCaught ? this.itemName(rr.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: rr.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / rr.reachLogFishChance))
                }),
                best: rr.reachLogFishCaught ? null === Wr ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: Wr.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: rr.reachLogFishMarks,
                ribbons: Um.map((Wr => 0 !== (rr.reachLogFishRibbons & Wr))),
                glimmer: 0 !== (8 & rr.reachLogFishRibbons),
                halo: 0 !== (32 & rr.reachLogFishRibbons),
                fresh: rr.reachLogFishFresh,
                visitor: rr.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (Wr = rr.reachLogPageReturner) && void 0 !== Wr ? Wr : null)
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
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const pm = "skyblockLampLightView";
    class Km {
      constructor(rr, Wr, or) {
        this.Un = rr, this.translate = Wr, this.requestCommand = or, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.wE = !1, this.getSnapshot = () => this.snapshot, this.setRelease = rr => {
          rr ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = rr => {
          this.send("buy", rr)
        }, this.socket = rr => {
          this.send("socket", null !== rr && void 0 !== rr ? rr : cr)
        }, this.wearTint = rr => {
          this.send("tint", null !== rr && void 0 !== rr ? rr : cr)
        }, this.setSituation = rr => {
          this.situation = rr, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Tn(rr) {
        if (this.message = rr, null !== rr.lampLightShop && (this.shop = rr.lampLightShop), "open" === rr.lampLightKind && (this.refusalKey = null), "reply" === rr.lampLightKind) {
          var Wr, or;
          const Vr = rr.lampLightReplyTag,
            Zr = null !== Vr && Vr === (null === (Wr = this.pendingOff) || void 0 === Wr ? void 0 : Wr.tag);
          var mr, xr;
          if (Zr ? this.settleOff() : null !== Vr && Vr === (null === (or = this.pending) || void 0 === or ? void 0 : or.tag) && this.settleReply(), this.refusalKey = rr.lampLightRefusalKey, null !== rr.lampLightBought && !Zr) this.sparkle = {
            id: rr.lampLightBought,
            count: (null !== (mr = null === (xr = this.sparkle) || void 0 === xr ? void 0 : xr.count) && void 0 !== mr ? mr : 0) + 1
          }
        }
        rr.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === rr.lampLightKind && (this.lastGained = rr.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(rr) {
        rr !== this.atChair && (this.atChair = rr, rr && (this.refusalKey = null), this.emit())
      }
      setTranslator(rr, Wr) {
        this.translate = rr, this.locale = null !== Wr && void 0 !== Wr ? Wr : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.wE = !0
      }
      send(rr, Wr) {
        var or;
        null === this.pending && "ready" === (null === (or = this.message) || void 0 === or ? void 0 : or.lampLightStatus) && this.atChair && (this.pending = this.request(rr, Wr, (() => {
          this.pending = null
        })), this.emit())
      }
      request(rr, Wr, or) {
        const xr = ++this.lastTag,
          Vr = setTimeout((() => {
            or(), this.emit()
          }), mr.b);
        return this.requestCommand({
          lampLightVerb: rr,
          lampLightChoice: Wr,
          lampLightCommandTag: xr
        }), {
          tag: xr,
          timeout: Vr
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.wE || (this.snapshot = this.buildSnapshot(), this.Un(this.snapshot))
      }
      formatLight(rr) {
        return Math.floor(rr).toLocaleString(this.locale)
      }
      formatPercent(rr) {
        const Wr = 100 * rr;
        return Wr >= 10 ? Math.round(Wr).toLocaleString(this.locale) : Wr.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(rr, Wr) {
        if ("bite" === rr) return this.translate("skyblockGame:lampLightBite", {
          seconds: (Wr.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === rr) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(Wr.lampLightRareChance)
        });
        if ("notice" === rr) return null === Wr.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(Wr.lampLightNoticeChance)
        });
        const or = "meter" === rr ? Wr.lampLightMeterCatches : Wr.lampLightBloomCatches;
        return null === or ? null : this.translate("meter" === rr ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(or))
        })
      }
      oddsLines(rr, Wr) {
        const or = (rr, Wr) => {
            var or;
            return null !== (or = {
              bite: Wr.lampLightBiteMs,
              rare: Wr.lampLightRareChance,
              meter: Wr.lampLightMeterCatches,
              bloom: Wr.lampLightBloomCatches,
              notice: Wr.lampLightNoticeChance
            } [rr]) && void 0 !== or ? or : 0
          },
          mr = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          xr = [];
        for (const Vr of ["bite", "rare", "meter", "bloom", "notice"]) {
          const Zr = this.formatOdds(Vr, rr),
            dr = this.formatOdds(Vr, Wr);
          if (null === Zr || null === dr || "bite" !== Vr && "rare" !== Vr && Zr === dr) continue;
          const Rr = or(Vr, Wr) - or(Vr, rr),
            gr = mr[Vr] ? Rr < 0 : Rr > 0;
          xr.push({
            label: Vr,
            before: Zr,
            after: dr,
            tone: Zr === dr ? "same" : gr ? "better" : "worse"
          })
        }
        return xr
      }
      charmView(rr, Wr, or) {
        const mr = rr.lampLightCharmId.charAt(0).toUpperCase() + rr.lampLightCharmId.slice(1),
          xr = "bloom" === this.situation;
        return {
          id: rr.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${mr}`),
          effect: this.translate(`skyblockGame:lampLightCharm${mr}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(rr.lampLightCharmCost)
          }),
          owned: rr.lampLightCharmOwned,
          affordable: or >= rr.lampLightCharmCost,
          socketed: Wr.lampLightSocketed === rr.lampLightCharmId,
          lines: this.oddsLines(xr ? Wr.lampLightBareBloom : Wr.lampLightBareOpen, xr ? rr.lampLightCharmBloom : rr.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var rr, Wr, or, mr;
        const xr = this.message,
          Vr = "ready" === (null === xr || void 0 === xr ? void 0 : xr.lampLightStatus) ? this.shop : null,
          Zr = null !== (rr = null === xr || void 0 === xr ? void 0 : xr.lampLightBalance) && void 0 !== rr ? rr : 0,
          dr = this.atChair,
          Rr = "loading" === (null === xr || void 0 === xr ? void 0 : xr.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === xr || void 0 === xr ? void 0 : xr.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          gr = "ready" !== (null === xr || void 0 === xr ? void 0 : xr.lampLightStatus) || dr ? null !== (Wr = this.refusalKey) && void 0 !== Wr ? Wr : Rr : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== xr && "locked" !== xr.lampLightStatus,
          status: null !== (or = null === xr || void 0 === xr ? void 0 : xr.lampLightStatus) && void 0 !== or ? or : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(Zr)
          }),
          releasing: null !== (mr = null === xr || void 0 === xr ? void 0 : xr.lampLightReleasing) && void 0 !== mr && mr,
          gained: null === xr || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === xr || void 0 === xr ? void 0 : xr.lampLightStatus) && dr && null === this.pending,
          situation: this.situation,
          shop: null === Vr ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: Vr.lampLightOddsRod,
              island: this.translate(Vr.lampLightIslandNameKey)
            }),
            heldRod: null !== Vr.lampLightHeldRod,
            charms: Vr.lampLightCharms.map((rr => this.charmView(rr, Vr, Zr))),
            tints: Vr.lampLightTints.map((rr => {
              const Wr = rr.lampLightTintId,
                [or, mr, xr] = rr.lampLightTintColour;
              return {
                id: Wr,
                name: this.translate(`skyblockGame:lampLightTint${Wr.charAt(0).toUpperCase()}${Wr.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(rr.lampLightTintCost)
                }),
                owned: rr.lampLightTintOwned,
                affordable: Zr >= rr.lampLightTintCost,
                wearing: Vr.lampLightTint === Wr,
                colour: `rgb(${or}, ${mr}, ${xr})`
              }
            })),
            wearingIslandColours: null === Vr.lampLightTint
          },
          notice: null === gr ? null : this.translate(gr),
          sparkle: this.sparkle
        }
      }
    }
    const Lm = "skyblockMagmawardView";
    class lm {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Un = rr, this.now = Wr, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = Mr.map((() => 0)), this.wornAt = Mr.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      Tn(rr) {
        var Wr, or;
        const mr = Mr.map(((Wr, or) => !0 === rr.magmawardPiecesWorn[or]));
        if (!mr.includes(!0)) return this.snapshot = null, void this.Un(null);
        const xr = this.now(),
          Vr = this.snapshot;
        null === Vr && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const Zr = rr.magmawardFuelCarried,
          dr = !mr.includes(!1);
        let Rr = null !== (Wr = null === Vr || void 0 === Vr ? void 0 : Vr.pulse) && void 0 !== Wr ? Wr : null,
          gr = null !== (or = null === Vr || void 0 === Vr ? void 0 : Vr.flare) && void 0 !== or ? or : null;
        rr.magmawardFuelBurned ? (Rr = "burn", gr = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = xr, this.flareAt = xr) : null !== Vr && Zr > Vr.fuel && (Rr = "gain", this.pulseToken++, this.pulseAt = xr), dr && null !== Vr && !Vr.fullSet && (gr = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = xr, this.setLitAt = xr);
        const Xr = Mr.map(((rr, Wr) => (mr[Wr] && null !== Vr && !Vr.pieces[Wr].worn && (this.wornTokens[Wr]++, this.wornAt[Wr] = xr), {
          itemName: rr,
          worn: mr[Wr],
          wornToken: this.wornTokens[Wr],
          justWorn: mr[Wr] && this.isPlaying(this.wornAt[Wr], xr)
        })));
        this.snapshot = {
          pieces: Xr,
          wornCount: mr.filter(Boolean).length,
          fullSet: dr,
          fuel: Zr,
          fuelState: Zr <= 0 ? "empty" : Zr <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, xr) ? Rr : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, xr) ? gr : null,
          flareToken: this.flareToken,
          setLit: dr && this.isPlaying(this.setLitAt, xr),
          setLitToken: this.setLitToken
        }, this.Un(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Un(null)
      }
      isPlaying(rr, Wr) {
        return Wr - rr < 1200
      }
    }
    const Qm = "skyblockGlowtideView";
    class Fm {
      constructor(rr) {
        this.Un = rr, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = rr => {
          this.arrow = rr, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      Tn(rr) {
        this.bloom = rr.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.Un(null))
      }
      afterRender(rr, Wr) {
        const or = this.bloom;
        if (null === or || null === rr) return;
        const mr = or.glowtideBloomX - rr[0],
          xr = or.glowtideBloomZ - rr[2],
          Vr = Math.hypot(mr, xr),
          Zr = this.snapshot,
          dr = null !== Zr && void 0 !== Zr && Zr.inRange ? 1 : 0,
          Rr = Vr <= 12.5 + dr && rr[1] - or.glowtideBloomY <= 10 + dr;
        !Rr || null !== Zr && void 0 !== Zr && Zr.inRange || this.inRangeToken++;
        const gr = {
          colour: or.glowtideBloomColour,
          inRange: Rr,
          QS: Math.round(Vr),
          inRangeToken: this.inRangeToken
        };
        (null === Zr || gr.colour !== Zr.colour || gr.inRange !== Zr.inRange || !Rr && gr.QS !== Zr.QS) && (this.snapshot = gr, this.Un(gr));
        const Xr = Sr.c.computeShortestRotation(Wr, (0, Sr.Ib)([mr, 0, xr]));
        null === this.arrow || Math.abs(Xr - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${Xr}rad)`, this.arrowTurn = Xr)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.Un(null)
      }
    }
    const am = "skyblockGlowMeterView";
    class Cm {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Un = rr, this.now = Wr, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      Tn(rr) {
        const Wr = this.now(),
          {
            glowMeterFill: or,
            glowMeterCapacity: mr
          } = rr,
          xr = or >= mr,
          Vr = this.snapshot;
        null !== Vr && (xr && !Vr.full && (this.fullToken++, this.fullAt = Wr), Vr.full && !xr ? (this.burstToken++, this.burstAt = Wr) : or > Vr.fill && (this.gainToken++, this.gainAt = Wr)), this.snapshot = {
          fill: or,
          capacity: mr,
          ratio: Math.min(1, Math.max(0, or / mr)),
          full: xr,
          rares: rr.glowMeterRares,
          ready: xr && this.isPlaying(this.fullAt, Wr),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, Wr),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, Wr),
          gainToken: this.gainToken
        }, this.Un(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Un(null)
      }
      isPlaying(rr, Wr) {
        return Wr - rr < 2e3
      }
    }
    const Am = "skyblockHushWaitView";
    class fm {
      constructor(rr) {
        this.Un = rr, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      Tn(rr) {
        let {
          hushWaitMs: Wr,
          hushWaitTotalMs: or,
          hushWaitLines: mr
        } = rr;
        if (this.clearTimers(), this.token++, 0 === mr.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (Wr <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: mr[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const xr = Math.max(null !== or && void 0 !== or ? or : Wr, Wr),
          Vr = xr - Wr,
          Zr = rr => xr * rr / mr.length,
          dr = rr => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: xr,
              elapsedMs: Vr,
              line: mr[rr],
              lineIndex: rr
            })
          };
        let Rr = 0;
        for (; Rr + 1 < mr.length && Zr(Rr + 1) <= Vr;) Rr++;
        dr(Rr);
        for (let gr = Rr + 1; gr < mr.length; gr++) this.later(Zr(gr) - Vr, (() => {
          dr(gr)
        }));
        this.later(Wr, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(rr) {
        this.snapshot = rr, this.Un(rr)
      }
      later(rr, Wr) {
        this.timers.push(setTimeout(Wr, rr))
      }
      clearTimers() {
        for (const rr of this.timers) clearTimeout(rr);
        this.timers = []
      }
    }
    const wm = "skyblockTideChartsView",
      Om = 36e5,
      km = 864e5;

    function hm(rr, Wr, or) {
      const [mr, xr, Vr, Zr] = rr.tideChartArea, dr = Math.floor(Wr), Rr = Math.floor(or);
      return dr >= mr && dr <= Vr && Rr >= xr && Rr <= Zr
    }

    function cm(rr, Wr, or) {
      const [mr, xr, Vr, Zr] = rr.tideChartWater;
      return function(rr, Wr, or, mr, xr, Vr) {
        const Zr = 4 - Jr(Math.floor(xr) - (rr - or), or);
        return 5 * Jr(Math.floor(Vr) - (Wr - mr), mr) + Zr
      }(mr, xr, Vr, Zr, Wr, or)
    }

    function bm(rr, Wr, or) {
      const mr = rr.tideCharts;
      for (let xr = 0; xr < mr.length; xr++)
        if (hm(mr[xr], Wr, or)) return mr[xr];
      return null
    }

    function Gm(rr, Wr, or) {
      const mr = Math.max(0, Wr - or);
      return mr > km ? rr("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(mr / km))
      }) : mr > Om ? rr("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(mr / Om))
      }) : rr("skyblockGame:tideChartsTurnSoon")
    }
    class tm extends gr {
      constructor(rr, Wr, or, mr) {
        let xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(rr, or, mr), this.translate = Wr, this.now = xr, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.OE = rr => {
          this.picked = rr, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Tn(rr) {
        const Wr = this.message;
        if (null !== Wr)
          for (const mr of rr.tideCharts) {
            var or;
            const rr = Wr.tideCharts.find((rr => rr.tideChartIsland === mr.tideChartIsland)),
              xr = mr.tideChartLit & ~(null !== (or = null === rr || void 0 === rr ? void 0 : rr.tideChartLit) && void 0 !== or ? or : 0);
            void 0 !== rr && 0 !== xr && (this.pulse = {
              island: mr.tideChartIsland,
              cells: xr,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = rr, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(rr, Wr) {
        var or;
        const mr = null === this.message || Number.isNaN(rr) ? null : bm(this.message, rr, Wr),
          xr = null !== (or = null === mr || void 0 === mr ? void 0 : mr.tideChartIsland) && void 0 !== or ? or : null,
          Vr = null === mr ? -1 : function(rr, Wr, or) {
            const [mr, xr, Vr, Zr] = rr.tideChartWater;
            return function(rr, Wr, or, mr, xr, Vr, Zr) {
              return ((xr - rr) / (or + Zr)) ** 2 + ((Vr - Wr) / (mr + Zr)) ** 2 <= 1
            }(mr, xr, Vr, Zr, Wr, or, 2) ? cm(rr, Wr, or) : -1
          }(mr, rr, Wr);
        return (xr !== this.hereIsland || Vr !== this.hereCell) && (this.hereIsland = xr, this.hereCell = Vr, null !== xr && (this.lastIsland = xr), !0)
      }
      afterRender(rr) {
        if (null === this.message) return;
        this.lastX = null === rr ? Number.NaN : rr[0], this.lastZ = null === rr ? Number.NaN : rr[2];
        const Wr = this.locate(this.lastX, this.lastZ),
          or = this.expirePulses();
        (Wr || or || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const rr = this.now();
        return !(!this.open || rr - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = rr, Gm(this.translate, this.message.tideChartTurnsInMs, rr - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(rr, Wr) {
        const or = null === this.message ? null : bm(this.message, rr, Wr);
        if (null === or) return;
        const mr = cm(or, rr, Wr);
        0 === (or.tideChartPreBlank & 1 << mr) && (this.cast = {
          island: or.tideChartIsland,
          cell: mr,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const rr = this.now();
        let Wr = !1;
        return 0 !== this.pulse.cells && rr - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, Wr = !0), null !== this.cast && rr - this.cast.atMs >= 1500 && (this.cast = null, Wr = !0), Wr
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
      findChart(rr, Wr) {
        var or;
        return null !== (or = rr.tideCharts.find((rr => rr.tideChartIsland === Wr))) && void 0 !== or ? or : null
      }
      describe(rr) {
        var Wr, or, mr;
        const xr = rr.tideChartIsland,
          Vr = [];
        for (let Er = 0; Er < 25; Er++) {
          const Wr = 1 << Er;
          0 !== (rr.tideChartLit & Wr) ? Vr.push("lit") : 0 !== (rr.tideChartClear & Wr) ? Vr.push("clear") : 0 !== (rr.tideChartPreBlank & Wr) ? Vr.push("shore") : Vr.push("water")
        }
        const Zr = function(rr) {
            let Wr = 0;
            for (let or = rr >>> 0; 0 !== or; or &= or - 1) Wr++;
            return Wr
          }(rr.tideChartLit),
          dr = rr.tideChartInkCount,
          Rr = this.translate(rr.tideChartIslandNameKey),
          gr = this.translate("skyblockGame:tideChartsLit", {
            lit: String(Zr),
            ink: String(dr)
          }),
          Xr = null === rr.tideChartPictureNameKey ? null : this.translate(rr.tideChartPictureNameKey),
          nr = this.hereIsland === xr && -1 !== this.hereCell ? this.hereCell : null,
          Sr = [`${Rr}: ${gr}.`];
        if (null !== Xr && Sr.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: Xr
          })), null !== nr) {
          const rr = Math.floor(nr / 5) + 1,
            Wr = nr % 5 + 1;
          Sr.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(rr),
            column: String(Wr)
          }))
        }
        return {
          island: xr,
          islandName: Rr,
          cells: Vr,
          hereCell: nr,
          lit: Zr,
          ink: dr,
          litText: gr,
          pictureName: Xr,
          gridLabel: Sr.join(" "),
          pulseCells: this.pulse.island === xr ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (Wr = this.cast) || void 0 === Wr ? void 0 : Wr.island) === xr ? this.cast.cell : null,
          castToken: null !== (or = null === (mr = this.cast) || void 0 === mr ? void 0 : mr.token) && void 0 !== or ? or : 0
        }
      }
      buildSnapshot() {
        var rr, Wr, or;
        const mr = this.message;
        if (null === mr || 0 === mr.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const xr = this.findChart(mr, this.hereIsland),
          Vr = null !== (rr = null !== (Wr = null !== (or = this.findChart(mr, this.open ? this.picked : null)) && void 0 !== or ? or : xr) && void 0 !== Wr ? Wr : this.findChart(mr, this.lastIsland)) && void 0 !== rr ? rr : mr.tideCharts[0],
          Zr = null === xr ? null : this.describe(xr);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: Zr,
          card: Vr === xr ? Zr : this.describe(Vr),
          turnsText: Gm(this.translate, mr.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(mr.tideChartBookCount)
          }),
          tabs: mr.tideCharts.map((rr => ({
            island: rr.tideChartIsland,
            name: this.translate(rr.tideChartIslandNameKey),
            selected: rr.tideChartIsland === Vr.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const em = "skyblockRegularsView",
      Im = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      Mm = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function Jm(rr, Wr) {
      return "given" === rr ? Wr.given : "owed" === rr ? Wr.owed : Wr.goal
    }
    class qm extends gr {
      constructor(rr, Wr, or, mr) {
        super(rr, or, mr), this.translate = Wr, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = rr => rr, this.openIsland = rr => {
          this.selected = rr, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = rr => {
          this.selected = rr, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Tn(rr) {
        this.message = rr, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const rr = this.openedFromReachLog;
        return this.openedFromReachLog = !1, rr
      }
      setTranslator(rr, Wr, or) {
        this.translate = rr, void 0 !== or && (this.itemName = or), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(rr, Wr, or) {
        return {
          text: this.translate(Jm(rr, Wr), or),
          given: "given" === rr
        }
      }
      describeRegular(rr, Wr) {
        const or = this.translate,
          mr = null !== rr.regularKg,
          xr = rr.regularMeetings,
          Vr = mr ? 0 === xr ? or("skyblockGame:regularsNotMet") : 1 === xr ? or("skyblockGame:regularsMeetingsOne") : or("skyblockGame:regularsMeetings", {
            count: xr
          }) : "";
        return {
          id: rr.regularId,
          name: or(rr.regularNameKey),
          line: or(rr.regularLineKey),
          itemName: rr.regularFishItem,
          fishName: this.itemName(rr.regularFishItem),
          tagged: mr,
          size: null === rr.regularKg ? or("skyblockGame:regularsNotTagged") : or("skyblockGame:regularsSize", {
            kg: rr.regularKg.toFixed(1)
          }),
          meetings: Vr,
          chance: or("skyblockGame:regularsChance", {
            count: rr.regularOneInCasts
          }),
          resting: rr.regularRestingToday,
          gifts: [{
            text: or("skyblockGame:regularsGiftFlare"),
            given: xr >= 3
          }, this.describeGift(rr.regularTintGift, Im, {
            tint: or(rr.regularTintNameKey)
          })],
          history: [...rr.regularHistory].reverse().map((rr => {
            const mr = rr.regularMeetingKg.toFixed(1),
              xr = Wr - rr.regularMeetingDay;
            return xr <= 0 ? or("skyblockGame:regularsToday", {
              kg: mr
            }) : or("skyblockGame:regularsDaysAgo", {
              days: xr,
              kg: mr
            })
          }))
        }
      }
      describeIsland(rr, Wr) {
        return {
          id: rr.regularsIslandId,
          name: this.translate(rr.regularsIslandNameKey),
          charm: this.describeGift(rr.regularsCharmGift, Mm, {
            charm: this.translate(rr.regularsCharmNameKey)
          }),
          regulars: rr.regularsList.map((rr => this.describeRegular(rr, Wr)))
        }
      }
      buildSnapshot() {
        var rr, Wr, or, mr;
        const xr = this.message;
        if (null === xr) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const Vr = xr.regularsIslands.map((rr => this.describeIsland(rr, xr.regularsToday))),
          Zr = null !== (rr = null !== (Wr = null === (or = Vr.find((rr => rr.id === this.selected))) || void 0 === or ? void 0 : or.id) && void 0 !== Wr ? Wr : null === (mr = Vr[0]) || void 0 === mr ? void 0 : mr.id) && void 0 !== rr ? rr : "";
        return {
          enabled: !0,
          open: this.open,
          selected: Zr,
          islands: Vr
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const Hm = "skyblockHiddenWatersView";
    class um {
      constructor(rr) {
        this.Un = rr, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      Tn(rr) {
        this.snapshot = function(rr) {
          const [Wr, or] = rr.hiddenWatersMapSize, mr = (rr, mr) => ({
            left: 1 - rr / Wr,
            top: mr / or
          }), xr = new Map;
          for (const [Zr, dr] of rr.hiddenWatersGlimpses) {
            var Vr;
            const rr = null !== (Vr = xr.get(Zr)) && void 0 !== Vr ? Vr : [];
            rr.push(dr), xr.set(Zr, rr)
          }
          return {
            found: rr.hiddenWatersFound,
            total: rr.hiddenWatersTotal,
            aspect: or / Wr,
            pins: rr.hiddenWatersPins.map((rr => {
              let [Wr, or] = rr;
              return mr(Wr, or)
            })),
            islands: rr.hiddenWatersIslands.map((rr => {
              let [xr, Vr, Zr, dr] = rr;
              const {
                left: Rr,
                top: gr
              } = mr(Zr + 1, Vr);
              return {
                left: Rr,
                top: gr,
                width: (Zr + 1 - xr) / Wr,
                height: (dr + 1 - Vr) / or
              }
            })),
            glimpses: xr
          }
        }(rr), this.Un(this.snapshot)
      }
    }
    const Tm = "skyblockDialogueView";
    class Ym extends gr {
      constructor(rr, Wr, or, mr, xr) {
        super(rr, or, mr), this.translate = Wr, this.requestDialogue = xr, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = rr => {
          this.selection = {
            kind: "quest",
            questId: rr
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = rr => {
          this.selection = {
            kind: "character",
            npcId: rr
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Tn(rr) {
        this.received = !0, this.scripts = rr.questDialogueScripts, this.speakers = new Map(rr.questDialogueSpeakers.map((rr => [rr.dialogueSpeakerId, rr]))), this.emit()
      }
      setTranslator(rr) {
        this.translate = rr, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var rr;
        const Wr = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...Wr,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const or = this.selection;
        if ("quest" === or.kind) {
          const rr = this.scripts.find((rr => rr.dialogueQuestId === or.questId));
          return {
            ...Wr,
            characters: [],
            questFocus: or.questId,
            conversations: rr ? [this.conversation(rr)] : []
          }
        }
        const mr = [];
        for (let Vr = this.scripts.length - 1; Vr >= 0; Vr--) {
          const rr = this.scripts[Vr].dialogueLines;
          for (let Wr = rr.length - 1; Wr >= 0; Wr--) mr.includes(rr[Wr].dialogueSpeakerId) || mr.push(rr[Wr].dialogueSpeakerId)
        }
        const xr = null !== or.npcId && mr.includes(or.npcId) ? or.npcId : null !== (rr = mr[0]) && void 0 !== rr ? rr : null;
        return {
          ...Wr,
          characters: mr.map((rr => {
            var Wr, or;
            return {
              id: rr,
              styling: null !== (Wr = null === (or = this.speakers.get(rr)) || void 0 === or ? void 0 : or.dialogueSpeakerStyling) && void 0 !== Wr ? Wr : rr,
              selected: rr === xr
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((rr => rr.dialogueLines.some((rr => rr.dialogueSpeakerId === xr)))).map((rr => this.conversation(rr))).reverse()
        }
      }
      conversation(rr) {
        let Wr = null;
        return {
          questId: rr.dialogueQuestId,
          questName: this.translate(rr.dialogueQuestNameKey),
          completed: rr.dialogueQuestCompleted,
          lines: rr.dialogueLines.map(((rr, or) => {
            var mr;
            const xr = rr.dialogueSpeakerId === Wr || null === (mr = this.speakers.get(rr.dialogueSpeakerId)) || void 0 === mr ? void 0 : mr.dialogueSpeakerStyling;
            return Wr = rr.dialogueSpeakerId, {
              key: or,
              display: {
                line: {
                  translationKey: rr.dialogueLineKey,
                  params: this.params(rr.dialogueLineParams)
                },
                speakerName: xr,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(rr) {
        if (void 0 !== rr) return Object.fromEntries(Object.entries(rr).map((rr => {
          let [Wr, or] = rr;
          return [Wr, "string" === typeof or ? or : this.translate(or.translationKey)]
        })))
      }
    }
    var sm = or(682),
      ym = or(1398),
      im = or(103);
    const Pm = "skyblockAutographsView";

    function jm(rr) {
      const Wr = sm.k[rr];
      return {
        label: Wr.chatTag.map((rr => rr.str)).join(""),
        icon: Wr.icon,
        colour: Wr.mainRGB
      }
    }
    class rx extends gr {
      constructor(rr) {
        let Wr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(rr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = Wr, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      Tn(rr) {
        this.signatures = rr.autographSignatures, rr.autographOpen ? this.show() : this.emit()
      }
      setTranslator(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = Wr, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var rr;
        const Wr = null !== (rr = this.signatures) && void 0 !== rr ? rr : [],
          or = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          mr = [...Wr].sort(((rr, Wr) => Number(null !== Wr.autographRank) - Number(null !== rr.autographRank) || Wr.autographSignedAtMs - rr.autographSignedAtMs)).map((rr => ({
            key: `${rr.autographSignedAtMs}|${rr.autographSignerName}`,
            name: (0, ym.d)(rr.autographSignerName, !im.featureFlags.canSeeRealPlayerNames),
            rank: null === rr.autographRank ? null : jm(rr.autographRank),
            signedOn: or.format(rr.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: mr,
          total: mr.length,
          rankTotal: mr.filter((rr => null !== rr.rank)).length
        }
      }
    }
    const Wx = "skyblockHudView",
      ox = () => {},
      mx = {
        getItem: () => null,
        setItem: ox,
        removeItem: ox
      };
    class xx {
      constructor(rr) {
        let {
          translate: Wr,
          translateWithIcons: or,
          setMenuOpen: mr = ox,
          dismissMenu: xr = () => {
            mr(!1)
          },
          publishSkills: Vr = ox,
          publishQuests: Zr = ox,
          publishQuestNotification: dr = ox,
          publishDungeons: Rr = ox,
          publishCollections: gr = ox,
          publishMap: Xr = ox,
          publishHud: Sr = ox,
          publishPortalTransit: Er = ox,
          publishDailyReward: Br = ox,
          publishMailbox: Nr = ox,
          publishQuestGraph: Ur = ox,
          publishForge: zr = ox,
          publishSmuggler: Dr = ox,
          publishKeepersChair: pr = ox,
          publishReachLog: Kr = ox,
          publishLampLight: Lr = ox,
          publishMagmaward: Qr = ox,
          publishGlowtide: Fr = ox,
          publishGlowMeter: ar = ox,
          publishHushWait: Cr = ox,
          publishPassage: Ar = ox,
          publishTideCharts: fr = ox,
          publishRegulars: wr = ox,
          publishHiddenWaters: Or = ox,
          publishDialogue: kr = ox,
          publishAutographs: hr = ox,
          isLoadingScreenUp: cr = () => !1,
          onDailyRewardCoinLanded: br = ox,
          onDailyRewardStarted: Gr = ox,
          onDailyRewardFinished: tr = ox,
          onDailyRewardItemLanded: er = ox,
          onMailboxStarted: Ir = ox,
          journeyStorage: vr = mx,
          requestTracking: Mr = ox,
          requestTravel: Jr = ox,
          requestDungeonEnter: qr = ox,
          requestQuestJump: Hr = ox,
          requestQuestArrive: ur = ox,
          requestForge: Tr = ox,
          requestSmuggle: Yr = ox,
          requestKeepersChairAim: sr = ox,
          requestReachLogOpen: yr = ox,
          requestLampLight: ir = ox,
          requestDialogue: Pr = ox
        } = rr;
        this.navigation = void 0, this.map = void 0, this.compass = new lr, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = rr => rr, this.close = () => {
          for (const rr of this.panels) rr.close()
        }, this.setMenuOpen = mr, this.publishHud = Sr, this.portalTransit = new Fo(Er, vr), this.magmaward = new lm(Qr), this.glowtide = new Fm(Fr), this.glowMeter = new Cm(ar), this.hushWait = new fm(Cr), this.dailyReward = new Ao(Br, (() => cr() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (rr => {
          this.quests.setNotificationsHeld(rr)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), br, Gr, tr, er);
        const jr = rr => {
          this.panels.some((rr => rr.isOpen())) || (rr ? xr() : this.setMenuOpen(!1))
        };
        this.skills = new qW(Vr, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), Wr, void 0, void 0, jr), this.quests = new sW(Zr, Mr, Wr, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, jr, dr), this.dungeons = new PW(Rr, Wr, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, jr, qr), this.collections = new Ko(gr, Wr, (() => {
          this.beforePanelOpen(this.collections)
        }), jr), this.map = new nr(Xr, Jr, Wr, (() => {
          this.beforePanelOpen(this.map)
        }), jr), this.questGraph = new to(Ur, Wr, (() => {
          this.beforePanelOpen(this.questGraph)
        }), jr, Hr, ur, vr), this.forge = new om(zr, Wr, (() => {
          this.beforePanelOpen(this.forge)
        }), jr, Tr), this.smuggler = new Vm(Dr, Wr, (() => {
          this.beforePanelOpen(this.smuggler)
        }), jr, Yr), this.lampLight = new Km(Lr, Wr, ir), this.keepersChair = new Sm(pr, Wr, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (rr => {
          this.lampLight.onChairClosed(), jr(rr)
        }), sr), this.reachLog = new Dm(Kr, Wr, (() => {
          this.beforePanelOpen(this.reachLog)
        }), jr, yr), this.passage = new Xm(Ar, Wr, (() => {
          this.beforePanelOpen(this.passage)
        }), jr), this.tideCharts = new tm(fr, Wr, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), jr), this.regulars = new qm(wr, Wr, (() => {
          this.beforePanelOpen(this.regulars)
        }), (rr => {
          this.regulars.takeReturnToReachLog() && !rr && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), jr(rr)
        })), this.hiddenWaters = new um(Or), this.dialogue = new Ym(kr, Wr, (() => {
          this.beforePanelOpen(this.dialogue)
        }), jr, Pr), this.autographs = new rx(hr, (() => {
          this.beforePanelOpen(this.autographs)
        }), jr), this.mailbox = new ko(Nr, (() => cr() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), Ir), this.quests.translateWithIcons = null !== or && void 0 !== or ? or : null, this.skills.onLevelUp = rr => {
          this.quests.notify(rr)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new MW(this.map, this.quests, this.compass, Wr)
      }
      getHudSnapshot() {
        const rr = this.hudSnapshot,
          Wr = this.dailyReward.getHeldCoins();
        return null === rr || Wr <= 0 || !("hudPurseCoins" in rr) ? rr : {
          ...rr,
          hudPurseCoins: Math.max(0, rr.hudPurseCoins - Wr)
        }
      }
      receiveHud(rr) {
        this.hudSnapshot = rr, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(rr) {
        this.setMenuOpen(!0);
        const Wr = rr === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = rr;
        for (const or of this.panels) or === rr || Wr && or === this.reachLog || or.close();
        this.openingPanel = null
      }
      setTranslator(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Wr => this.resolveItemName(Wr, rr);
        this.quests.translateWithIcons = null !== or && void 0 !== or ? or : null, this.navigation.setTranslator(rr, Wr), this.lampLight.setTranslator(rr, Wr), this.mailbox.setItemName(mr);
        for (const xr of this.panels) xr.setTranslator(rr, Wr, mr)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const rr of this.panels) rr.dispose()
      }
    }
    var Vx = or(1247),
      Zx = or.n(Vx),
      dx = or(20),
      Rx = or(40486),
      gx = or(5728),
      Xx = or(2439),
      nx = or(2286),
      Sx = or(37464),
      Ex = or(1329),
      Bx = or(1725),
      Nx = or(1425);

    function Ux(rr) {
      let {
        controller: Wr,
        minimap: or,
        children: mr
      } = rr;
      const xr = (0, Bx.i)(Wx, Wr.getHudSnapshot()),
        [Vr, Zr] = (0, Fr.useState)(Wr.skills.getSnapshot().overallLevel);
      (0, Bx.e)(JW, (rr => {
        Zr(rr.overallLevel)
      }));
      const dr = (0, Fr.useRef)(null);
      (0, Bx.e)(Co, (rr => {
        ! function(rr, Wr) {
          if (null === rr || "function" !== typeof rr.animate) return;
          const or = Wr ? 1.35 : 1.15;
          rr.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${or})`
          }, {
            transform: "scale(1)"
          }], {
            duration: Wr ? 320 : 160,
            easing: "ease-out"
          }), rr.classList.toggle("Receiving", !Wr), Wr && (rr.classList.remove("Shine"), rr.offsetWidth, rr.classList.add("Shine"))
        }(dr.current, rr)
      }));
      const {
        t: Rr
      } = (0, Ex.v)(), {
        isTouchScreen: gr
      } = (0, dx.s)(["isTouchScreen"]), [Xr, nr] = (0, Fr.useState)(null);
      return (0, gx.q)(Xr, ".SkyblockRightHud"), null !== xr || or ? (0, Nx.jsx)(Rx.d, {
        placement: "topRight",
        children: (0, Nx.jsxs)("div", {
          className: Zx()("SkyblockRightHud", {
            TouchScreen: gr
          }),
          children: [or, null !== xr && (0, Nx.jsxs)("div", {
            ref: nr,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in xr ? (0, Nx.jsx)("div", {
              className: "SkyblockHudHelp",
              children: xr.hudHelpText
            }) : (0, Nx.jsxs)(Nx.Fragment, {
              children: [(0, Nx.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, Nx.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, Nx.jsx)("strong", {
                    style: {
                      color: Sr.E.cyanUiText
                    },
                    children: Rr(xr.hudZoneNameKey)
                  }), null !== Vr && (0, Nx.jsx)("span", {
                    style: {
                      color: Sr.E.goldUiText
                    },
                    children: Rr("skyblockGame:level", {
                      level: (0, Sx.f)(Vr)
                    })
                  })]
                }), (0, Nx.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: dr,
                  children: [(0, Nx.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, Nx.jsx)(Xx.b, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, Sx.f)(xr.hudPurseCoins)]
                })]
              }), xr.hudClockText.length > 0 && (0, Nx.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, Nx.jsx)(nx.d, {
                  text: xr.hudClockText
                })
              })]
            }), mr, "hudZoneNameKey" in xr && (0, Nx.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var zx = or(64347);

    function Dx(rr) {
      let {
        controller: Wr
      } = rr;
      const {
        t: or
      } = (0, Ex.v)();
      return (0, Nx.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: Wr.display.mountPlayer,
        title: or("skyblockGame:mapYouAreHere"),
        children: (0, Nx.jsx)(zx.d, {
          icon: "player"
        })
      })
    }
    const px = or(64555),
      Kx = Object.fromEntries(px.keys().map((rr => [rr.replace(/^\.\/(.*)\.png$/, "$1"), px(rr)])));

    function Lx(rr, Wr) {
      var or;
      return null !== (or = Kx[rr]) && void 0 !== or ? or : Kx[Wr]
    }

    function lx(rr) {
      let {
        imageKey: Wr,
        fallbackImageKey: or,
        geometryKey: mr,
        alt: xr,
        className: Vr
      } = rr;
      const [Zr, dr] = (0, Fr.useState)((() => function(rr, Wr) {
        return [{
          id: 0,
          imageKey: rr,
          geometryKey: Wr,
          phase: "shown"
        }]
      }(Wr, mr))), Rr = function(rr, Wr, or) {
        const mr = rr[rr.length - 1];
        if (mr.imageKey === Wr && mr.geometryKey === or) return rr;
        const xr = {
          id: mr.id + 1,
          imageKey: Wr,
          geometryKey: or,
          phase: "entering"
        };
        return mr.geometryKey === or ? [{
          ...mr,
          phase: "leaving"
        }, xr] : [xr]
      }(Zr, Wr, mr);
      return Rr !== Zr && dr(Rr), (0, Nx.jsx)(Nx.Fragment, {
        children: Rr.map((rr => (0, Nx.jsx)("img", {
          className: Zx()("SkyblockMapTerrainImage", Vr, {
            Entering: "entering" === rr.phase,
            Leaving: "leaving" === rr.phase
          }),
          src: Lx(rr.imageKey, or),
          alt: "leaving" === rr.phase ? "" : xr,
          onAnimationEnd: () => {
            dr((Wr => function(rr, Wr) {
              return rr.flatMap((rr => rr.id !== Wr ? [rr] : "leaving" === rr.phase ? [] : [{
                ...rr,
                phase: "shown"
              }]))
            }(Wr, rr.id)))
          }
        }, rr.id)))
      })
    }
    var Qx = or(6268),
      Fx = or(1733);

    function ax(rr) {
      if ("Tab" !== rr.key) return;
      const Wr = Array.from(rr.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        or = Wr.indexOf(document.activeElement);
      var mr;
      if (rr.shiftKey && or <= 0) rr.preventDefault(), null === (mr = Wr.at(-1)) || void 0 === mr || mr.focus();
      else if (!rr.shiftKey && (-1 === or || or === Wr.length - 1)) {
        var xr;
        rr.preventDefault(), null === (xr = Wr[0]) || void 0 === xr || xr.focus()
      }
    }

    function Cx() {
      const rr = (0, Fr.useRef)(null);
      return (0, Fr.useCallback)((Wr => {
        var or;
        Wr ? (rr.current = document.activeElement, Wr.focus()) : null === (or = rr.current) || void 0 === or || or.focus()
      }), [])
    }

    function Ax(rr) {
      let {
        percent: Wr,
        label: or,
        levelUpToken: mr,
        colour: xr
      } = rr;
      return (0, Nx.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": or,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Wr,
        "aria-valuetext": or,
        children: [(0, Nx.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${Wr/100})`
          }
        }), null !== mr && void 0 !== mr && (0, Nx.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": xr
          }
        }, mr)]
      })
    }

    function fx(rr) {
      let {
        mount: Wr
      } = rr;
      return (0, Nx.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: Wr,
        hidden: !0,
        children: (0, Nx.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, Nx.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, Nx.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function wx(rr, Wr, or, mr) {
      (0, Fr.useLayoutEffect)((() => {
        const xr = rr.current;
        if (!or || null === Wr || void 0 === Wr || !Wr.local || !xr) return;
        const Vr = Array.from(xr.querySelectorAll(".SkyblockMapNode")),
          Zr = [...Wr.points, ...Wr.portals],
          dr = () => {
            const rr = xr.clientWidth,
              or = xr.clientHeight,
              dr = Vr.map(((xr, Vr) => {
                const dr = Zr[Vr];
                return {
                  id: dr.id,
                  portal: Vr >= Wr.points.length,
                  x: dr.position[0] * rr / 100,
                  y: dr.position[1] * or / 100,
                  width: xr.offsetWidth / mr,
                  height: xr.offsetHeight / mr
                }
              })),
              Rr = new Map(Zr.map(((rr, Wr) => [rr.id, Vr[Wr]])));
            for (const Wr of function(rr, Wr, or) {
                const mr = [],
                  xr = [...rr].sort(((rr, Wr) => Number(Wr.portal) - Number(rr.portal) || rr.id.localeCompare(Wr.id)));
                for (const Vr of xr) {
                  const rr = rr => Math.max(Vr.width / 2, Math.min(Wr - Vr.width / 2, rr)),
                    xr = rr => Math.max(Vr.height / 2, Math.min(or - Vr.height / 2, rr)),
                    Zr = [rr(Vr.x)],
                    dr = [xr(Vr.y)];
                  for (const Wr of mr) Zr.push(rr(Wr.x - (Wr.width + Vr.width) / 2 - 4), rr(Wr.x + (Wr.width + Vr.width) / 2 + 4)), dr.push(xr(Wr.y - (Wr.height + Vr.height) / 2 - 4), xr(Wr.y + (Wr.height + Vr.height) / 2 + 4));
                  let Rr = {
                      ...Vr,
                      x: Zr[0],
                      y: dr[0]
                    },
                    gr = 1 / 0,
                    Xr = 1 / 0;
                  for (const Wr of new Set(Zr))
                    for (const rr of new Set(dr)) {
                      let or = 0;
                      for (const Zr of mr) or += Math.max(0, (Vr.width + Zr.width) / 2 + 4 - Math.abs(Wr - Zr.x)) * Math.max(0, (Vr.height + Zr.height) / 2 + 4 - Math.abs(rr - Zr.y));
                      const xr = (Wr - Vr.x) ** 2 + (rr - Vr.y) ** 2;
                      (or < gr || or === gr && xr < Xr) && (Rr = {
                        ...Vr,
                        x: Wr,
                        y: rr
                      }, gr = or, Xr = xr)
                    }
                  mr.push(Rr)
                }
                return mr
              }(dr, rr, or)) {
              const rr = Rr.get(Wr.id);
              rr.style.left = `${Wr.x}px`, rr.style.top = `${Wr.y}px`
            }
          };
        dr();
        const Rr = new ResizeObserver(dr);
        Rr.observe(xr);
        for (const rr of Vr) Rr.observe(rr);
        return () => {
          Rr.disconnect()
        }
      }), [rr, Wr, or, mr])
    }
    var Ox = or(64338),
      kx = or(64331);

    function hx(rr) {
      var Wr, or, mr, xr;
      let {
        controller: Vr,
        navigation: Zr
      } = rr;
      const dr = (0, Bx.i)(Xr, Vr.getSnapshot()),
        {
          t: Rr
        } = (0, Ex.v)(),
        gr = Cx(),
        nr = dr.presentation,
        Sr = (0, Fr.useRef)(null),
        Er = (0, Fr.useRef)(null),
        Br = Boolean(dr.open && (null === nr || void 0 === nr ? void 0 : nr.local) && nr.background),
        Nr = (0, Ox.d)(Sr, Br, `${dr.open}|${dr.tab}|${null===nr||void 0===nr||null===(Wr=nr.background)||void 0===Wr?void 0:Wr.geometryKey}`, null !== (or = null === nr || void 0 === nr || null === (mr = nr.background) || void 0 === mr ? void 0 : mr.ratio) && void 0 !== or ? or : 2);
      if (wx(Er, nr, dr.open, Nr.view.zoom), !nr || !dr.open) return null;
      const Ur = nr.local ? nr.background : null,
        zr = {
          "--map-ratio": String(null !== (xr = null === Ur || void 0 === Ur ? void 0 : Ur.ratio) && void 0 !== xr ? xr : 2),
          backgroundColor: null === Ur || void 0 === Ur ? void 0 : Ur.colour
        },
        Dr = {
          "--map-zoom": String(Nr.view.zoom),
          transform: `translate(${100*Nr.view.x}%, ${100*Nr.view.y}%) scale(${Nr.view.zoom})`
        };
      return (0, Nx.jsx)(Qx.c, {
        show: dr.open,
        close: Vr.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Nx.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: gr,
          onKeyDown: ax,
          children: [(0, Nx.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Nx.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, Nx.jsx)("h2", {
                id: "skyblockMapTitle",
                children: Rr("skyblockGame:map")
              }), nr.minimap && (0, Nx.jsx)("p", {
                children: nr.minimap.caption
              })]
            }), (0, Nx.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((rr => (0, Nx.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": rr === dr.tab ? "true" : void 0,
                className: Zx()({
                  Selected: rr === dr.tab
                }),
                "aria-pressed": rr === dr.tab,
                onClick: () => {
                  Vr.selectTab(rr)
                },
                children: Rr("local" === rr ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, rr)))
            }), (0, Nx.jsx)(Fx.k, {
              padIgnore: !0,
              onClick: Vr.dismiss
            })]
          }), (0, Nx.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, Nx.jsxs)("div", {
              ref: Sr,
              className: Zx()("SkyblockMapCanvas", {
                Local: nr.local,
                Overview: !nr.local,
                Zoomed: Nr.view.zoom > 1
              }),
              style: zr,
              children: [(0, Nx.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: Br ? Dr : void 0,
                children: (0, Nx.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: Er,
                  children: [Ur && (0, Nx.jsx)(lx, {
                    className: "SkyblockMapTerrain",
                    imageKey: Ur.imageKey,
                    fallbackImageKey: Ur.fallbackImageKey,
                    geometryKey: Ur.geometryKey,
                    alt: Ur.label
                  }), nr.local && (0, Nx.jsx)(fx, {
                    mount: Zr.display.mountMapSearchArea
                  }), !nr.local && (0, Nx.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: nr.connections.map((rr => (0, Nx.jsx)("line", {
                      className: Zx()({
                        Explored: rr.explored
                      }),
                      x1: rr.start[0],
                      y1: rr.start[1],
                      x2: rr.end[0],
                      y2: rr.end[1]
                    }, rr.id)))
                  }), nr.points.map((rr => {
                    const Wr = !nr.local && rr.thumbnail ? Kx[rr.thumbnail] : void 0;
                    return (0, Nx.jsxs)("div", {
                      className: Zx()("SkyblockMapNode", {
                        Current: rr.current
                      }),
                      style: {
                        left: `${rr.position[0]}%`,
                        top: `${rr.position[1]}%`
                      },
                      children: [(0, Nx.jsxs)(Fx.e, {
                        className: Zx()("SkyblockMapPin", {
                          Unknown: !rr.visited,
                          Current: rr.current
                        }),
                        disabled: dr.pending,
                        onClick: () => {
                          Vr.travel(rr.travelKind, rr.travelId)
                        },
                        children: [Wr && (0, Nx.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: Wr,
                          alt: ""
                        }), !Wr && (0, Nx.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, Nx.jsx)(zx.d, {
                            icon: rr.icon
                          })
                        }), (0, Nx.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: rr.name
                        })]
                      }), rr.current && (0, Nx.jsx)("span", {
                        className: Zx()("SkyblockMapHereBadge", {
                          Above: rr.position[1] > 50
                        }),
                        children: Rr("skyblockGame:mapYouAreHere")
                      })]
                    }, rr.id)
                  })), nr.portals.map((rr => (0, Nx.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${rr.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${rr.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, Nx.jsxs)(Fx.e, {
                      className: "SkyblockMapPin",
                      disabled: dr.pending,
                      onClick: () => {
                        Vr.travel(rr.travelKind, rr.travelId)
                      },
                      children: [(0, Nx.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: rr.colour
                        },
                        "aria-hidden": "true",
                        children: (0, Nx.jsx)(zx.d, {
                          icon: rr.icon
                        })
                      }), (0, Nx.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: rr.name
                      })]
                    })
                  }, rr.id))), nr.local && (0, Nx.jsx)(Dx, {
                    controller: Zr
                  })]
                })
              }), Br && (0, Nx.jsx)(kx.d, {
                zoom: Nr,
                zoomInLabel: Rr("skyblockGame:mapZoomIn"),
                zoomOutLabel: Rr("skyblockGame:mapZoomOut")
              }), (0, Nx.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: dr.feedback
              })]
            })
          }), (0, Nx.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [nr.progress && (0, Nx.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, Nx.jsx)("span", {
                children: nr.progress
              }), (0, Nx.jsx)(Ax, {
                percent: nr.percent,
                label: nr.progress
              })]
            }), nr.noLandmarks && (0, Nx.jsx)("span", {
              children: Rr("skyblockGame:mapNoLandmarks")
            }), nr.canTravel && (0, Nx.jsx)("span", {
              className: "SkyblockMapHint",
              children: Rr("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function cx(rr) {
      let {
        view: Wr,
        controller: or,
        navigation: mr
      } = rr;
      const {
        t: xr
      } = (0, Ex.v)(), {
        isTouchScreen: Vr
      } = (0, dx.s)(["isTouchScreen"]);
      return (0, Nx.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": xr("skyblockGame:mapLocal"),
        children: [Vr && (0, Nx.jsx)(Fx.e, {
          className: "SkyblockMinimapOpen",
          onClick: or.showLocal,
          children: xr("skyblockGame:map")
        }), (0, Nx.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: Wr.colour
          },
          children: [(0, Nx.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: mr.display.mountTerrain,
            style: {
              width: Wr.width,
              height: Wr.height
            },
            children: [(0, Nx.jsx)(lx, {
              imageKey: Wr.imageKey,
              fallbackImageKey: Wr.fallbackImageKey,
              geometryKey: Wr.geometryKey,
              alt: Wr.label
            }), (0, Nx.jsx)(fx, {
              mount: mr.display.mountMinimapSearchArea
            }), Wr.markers.map((rr => (0, Nx.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${rr.position[0]}%`,
                top: `${rr.position[1]}%`,
                color: rr.colour
              },
              title: rr.name,
              children: (0, Nx.jsx)(zx.d, {
                icon: rr.icon
              })
            }, rr.id)))]
          }), (0, Nx.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: xr("skyblockGame:mapYouAreHere"),
            children: (0, Nx.jsx)(zx.d, {
              icon: "player"
            })
          })]
        }), (0, Nx.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: Wr.caption
        })]
      })
    }

    function bx(rr) {
      let {
        controller: Wr
      } = rr;
      return (0, Nx.jsxs)("div", {
        className: "SkyblockCompass",
        ref: Wr.display.mountCompass,
        children: [(0, Nx.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, Nx.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, Nx.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function Gx(rr) {
      let {
        controller: Wr,
        surface: or
      } = rr;
      const {
        t: mr
      } = (0, Ex.v)(), xr = (0, Bx.i)(JW, Wr.getSnapshot()), Vr = Cx();
      return xr.enabled ? (0, Nx.jsxs)(Nx.Fragment, {
        children: ["hud" === or && (0, Nx.jsx)(Rx.d, {
          placement: "statBars",
          children: xr.hud && (0, Nx.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": xr.hud.colour
            },
            children: [(0, Nx.jsx)(Ax, {
              percent: xr.hud.skill.percent,
              label: xr.hud.skill.xp,
              levelUpToken: xr.hud.levelUpToken,
              colour: xr.hud.colour
            }), (0, Nx.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, Nx.jsxs)("span", {
                children: [xr.hud.skill.label, " \xb7 ", xr.hud.skill.level]
              }), (0, Nx.jsx)("span", {
                children: xr.hud.gain
              })]
            })]
          })
        }), "hud" === or && (0, Nx.jsx)(Rx.d, {
          children: xr.hud && (0, Nx.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, Nx.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, Nx.jsx)("strong", {
                children: xr.hud.skill.label
              }), (0, Nx.jsx)("span", {
                children: xr.hud.gain
              })]
            }), (0, Nx.jsx)(Ax, {
              percent: xr.hud.skill.percent,
              label: xr.hud.skill.xp,
              levelUpToken: xr.hud.levelUpToken,
              colour: xr.hud.colour
            }), (0, Nx.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, Nx.jsx)("span", {
                children: xr.hud.skill.level
              }), (0, Nx.jsx)("span", {
                children: xr.hud.skill.xp
              })]
            })]
          })
        }), "menu" === or && (0, Nx.jsx)(Qx.c, {
          show: xr.open,
          close: Wr.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, Nx.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: Vr,
            onKeyDown: ax,
            children: [(0, Nx.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, Nx.jsxs)("div", {
                children: [(0, Nx.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: mr("skyblockGame:skills")
                }), (0, Nx.jsx)("p", {
                  children: mr("skyblockGame:skillsIntro")
                })]
              }), (0, Nx.jsx)(Fx.k, {
                padIgnore: !0,
                onClick: Wr.dismiss
              })]
            }), (0, Nx.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, Nx.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: xr.skills.map((rr => (0, Nx.jsxs)(Fx.e, {
                  className: Zx()("SkyblockSkillCard", {
                    Selected: rr.selected
                  }),
                  ariaPressed: rr.selected,
                  onClick: () => {
                    Wr.select(rr.id)
                  },
                  children: [(0, Nx.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, Nx.jsx)(Xx.b, {
                      itemName: rr.icon,
                      amount: 0
                    })
                  }), (0, Nx.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, Nx.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, Nx.jsx)("strong", {
                        children: rr.label
                      }), (0, Nx.jsx)("span", {
                        children: rr.level
                      })]
                    }), (0, Nx.jsx)(Ax, {
                      percent: rr.percent,
                      label: `${rr.label}: ${rr.xp}`
                    }), (0, Nx.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: rr.xp
                    })]
                  })]
                }, rr.id)))
              }), xr.detail && (0, Nx.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, Nx.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, Nx.jsx)(Xx.b, {
                    itemName: xr.detail.icon,
                    amount: 0
                  })
                }), (0, Nx.jsx)("h3", {
                  children: xr.detail.label
                }), (0, Nx.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: xr.detail.level
                }), (0, Nx.jsx)("p", {
                  children: xr.detail.description
                }), (0, Nx.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, Nx.jsx)("strong", {
                    children: mr("skyblockGame:currentBenefit")
                  }), (0, Nx.jsx)("span", {
                    children: xr.detail.benefit
                  })]
                }), (0, Nx.jsx)(Ax, {
                  percent: xr.detail.percent,
                  label: xr.detail.xp
                }), (0, Nx.jsx)("p", {
                  children: xr.detail.xp
                }), (0, Nx.jsx)("h4", {
                  children: mr("skyblockGame:earnXp")
                }), (0, Nx.jsx)("ul", {
                  children: xr.detail.sources.map((rr => (0, Nx.jsx)("li", {
                    children: rr
                  }, rr)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var tx = or(1618),
      ex = or(7052),
      Ix = or(412);

    function vx(rr) {
      let {
        item: Wr
      } = rr;
      return (0, Nx.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, Nx.jsx)(Xx.b, {
          itemName: Wr,
          amount: 0
        })
      })
    }

    function Mx(rr) {
      let {
        name: Wr,
        percent: or,
        progress: mr
      } = rr;
      return (0, Nx.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, Nx.jsx)(Ax, {
          percent: or,
          label: `${(0,Ix.gb)(Wr)}: ${mr}`
        }), (0, Nx.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: mr
        })]
      })
    }

    function Jx(rr) {
      let {
        subquests: Wr,
        showDescriptions: or = !1
      } = rr;
      return (0, Nx.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: Wr.map((rr => {
          const Wr = or && "completed" === rr.status,
            mr = (0, Nx.jsxs)("li", {
              className: Zx()("SkyblockQuestStep", rr.status, {
                JustFinished: rr.justFinished,
                JustUnlocked: rr.justUnlocked
              }),
              tabIndex: Wr ? 0 : void 0,
              children: [null !== rr.iconItem && (0, Nx.jsx)(vx, {
                item: rr.iconItem
              }), null === rr.iconItem && (0, Nx.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === rr.status ? "\u2713" : "skipped" === rr.status ? "\u2212" : "\u25cb"
              }), (0, Nx.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, Nx.jsx)("strong", {
                  children: (0, Nx.jsx)(ex.b, {
                    text: rr.name
                  })
                }), or && !Wr && (0, Nx.jsx)("span", {
                  children: (0, Nx.jsx)(ex.b, {
                    text: rr.description
                  })
                }), null !== rr.barPercent && (0, Nx.jsx)(Mx, {
                  name: rr.name,
                  percent: rr.barPercent,
                  progress: rr.progress
                }), null === rr.barPercent && !Wr && (0, Nx.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: rr.statusLabel
                })]
              })]
            }, rr.id);
          return Wr ? (0, Nx.jsx)(tx.e, {
            delayShow: 200,
            tooltipInner: (0, Nx.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, Nx.jsx)("span", {
                children: (0, Nx.jsx)(ex.b, {
                  text: rr.description
                })
              }), (0, Nx.jsx)("strong", {
                children: rr.statusLabel
              })]
            }),
            children: mr
          }, rr.id) : mr
        }))
      })
    }

    function qx(rr) {
      let {
        quest: Wr,
        select: or
      } = rr;
      const {
        t: mr
      } = (0, Ex.v)(), xr = Wr.focusStep;
      return (0, Nx.jsxs)(Fx.e, {
        className: Zx()("SkyblockQuestCard", {
          Selected: Wr.selected,
          Tracked: Wr.tracked
        }),
        onClick: () => {
          or(Wr.id)
        },
        children: [(0, Nx.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, Nx.jsx)("strong", {
            children: (0, Nx.jsx)(ex.b, {
              text: Wr.name
            })
          }), Wr.tracked && (0, Nx.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: mr("skyblockGame:currentQuest")
          })]
        }), xr && (0, Nx.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== xr.iconItem && (0, Nx.jsx)(vx, {
            item: xr.iconItem
          }), (0, Nx.jsx)(Mx, {
            name: xr.name,
            percent: xr.barPercent,
            progress: xr.progress
          })]
        }), (0, Nx.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: Wr.progress
        })]
      })
    }

    function Hx(rr) {
      let {
        controller: Wr,
        surface: or
      } = rr;
      const mr = (0, Bx.i)(TW, Wr.getSnapshot()),
        {
          t: xr
        } = (0, Ex.v)(),
        Vr = Cx();
      return mr.enabled ? (0, Nx.jsxs)(Nx.Fragment, {
        children: ["hud" === or && (0, Nx.jsx)(Nx.Fragment, {
          children: mr.tracked && (0, Nx.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: uW,
            children: (0, Nx.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [mr.trackedStepPulse > 0 && (0, Nx.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, mr.trackedStepPulse), (0, Nx.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: xr("skyblockGame:currentQuest")
              }), (0, Nx.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, Nx.jsx)("strong", {
                  children: (0, Nx.jsx)(ex.b, {
                    text: mr.tracked.name
                  })
                }), null !== mr.tracked.clock && (0, Nx.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: mr.tracked.clock
                })]
              }), (0, Nx.jsx)(Jx, {
                subquests: mr.tracked.subquests
              })]
            })
          })
        }), "menu" === or && (0, Nx.jsx)(Qx.c, {
          show: mr.open,
          close: Wr.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, Nx.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: Vr,
            onKeyDown: ax,
            children: [(0, Nx.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, Nx.jsx)("div", {
                children: (0, Nx.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: xr("skyblockGame:quests")
                })
              }), (0, Nx.jsx)(Fx.k, {
                padIgnore: !0,
                onClick: Wr.dismiss
              })]
            }), (0, Nx.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, Nx.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, Nx.jsx)("h3", {
                  children: xr("skyblockGame:current")
                }), 0 === mr.active.length && (0, Nx.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: xr("skyblockGame:noActiveQuests")
                }), mr.active.map((rr => (0, Nx.jsx)(qx, {
                  quest: rr,
                  select: Wr.select
                }, rr.id))), (0, Nx.jsx)("h3", {
                  children: (0, Nx.jsxs)("button", {
                    type: "button",
                    className: Zx()("SkyblockQuestSectionToggle", {
                      Expanded: mr.completedExpanded
                    }),
                    "aria-expanded": mr.completedExpanded,
                    onClick: Wr.toggleCompleted,
                    children: [(0, Nx.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), xr("skyblockGame:completed"), (0, Nx.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: mr.completed.length
                    })]
                  })
                }), mr.completedExpanded && 0 === mr.completed.length && (0, Nx.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: xr("skyblockGame:noCompletedQuests")
                }), mr.completedExpanded && mr.completed.map((rr => (0, Nx.jsx)(qx, {
                  quest: rr,
                  select: Wr.select
                }, rr.id)))]
              }), mr.detail && (0, Nx.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [mr.detail.completed && (0, Nx.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: xr("skyblockGame:completedQuest")
                }), (0, Nx.jsx)("h3", {
                  children: (0, Nx.jsx)(ex.b, {
                    text: mr.detail.name
                  })
                }), (0, Nx.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, Nx.jsx)(ex.b, {
                    text: mr.detail.description
                  })
                }), (0, Nx.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [mr.detail.progress, null !== mr.detail.clock && (0, Nx.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: mr.detail.clock
                  })]
                }), (0, Nx.jsx)(Jx, {
                  subquests: mr.detail.subquests,
                  showDescriptions: !0
                }), mr.detail.tracked && (0, Nx.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: mr.detail.trackLabel
                }), !mr.detail.completed && !mr.detail.tracked && (0, Nx.jsx)(Fx.n, {
                  onClick: Wr.trackSelected,
                  disabled: !mr.detail.canTrack,
                  children: mr.detail.trackLabel
                }), mr.detail.canViewDialogue && (0, Nx.jsx)(Fx.e, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: Wr.viewDialogue,
                  children: xr("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var ux = or(1644),
      Tx = or(4485);

    function Yx(rr, Wr, or, mr, xr) {
      const Vr = rr => "linear" === xr ? rr : {
          EZ: xr,
          point: rr
        },
        Zr = {};
      for (const [dr, Rr] of mr)
        for (const [Wr, or] of Object.entries(rr(dr, Rr, Vr))) Zr[Wr] ??= {
          timeline: []
        }, Zr[Wr].timeline.push(or);
      return {
        RZ: Wr,
        loop: or,
        XZ: Zr
      }
    }
    const sx = .547,
      yx = .022,
      ix = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      Px = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function jx(rr, Wr, or) {
      const {
        drop: mr = 0,
        shift: xr = 0,
        torso: Vr = 0,
        nod: Zr = 0,
        tilt: dr = 0,
        legs: Rr = [0, 0],
        arms: gr = 0,
        spread: Xr = 0
      } = Wr, nr = sx * Math.cos(Vr) - yx * Math.sin(Vr), Sr = sx * Math.sin(Vr) + yx * Math.cos(Vr), Er = or([0, -mr, xr]);
      return {
        LowerBody: {
          timeFraction: rr,
          position: Er,
          rotation: or([0, 0, 0])
        },
        UpperBody: {
          timeFraction: rr,
          position: Er,
          rotation: or([Vr, 0, dr])
        },
        HeadMesh: {
          timeFraction: rr,
          position: or([0, nr - sx - mr, Sr - yx + xr]),
          rotation: or([Vr + Zr, 0, dr])
        },
        LegLeftMesh: {
          timeFraction: rr,
          rotation: or([Rr[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: rr,
          rotation: or([Rr[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: rr,
          rotation: or([gr, 0, Xr])
        },
        ArmRightMesh: {
          timeFraction: rr,
          rotation: or([gr, 0, -Xr])
        }
      }
    }

    function rV(rr, Wr, or) {
      return Yx(jx, rr, Wr, or, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function WV(rr) {
      return "number" === typeof rr ? [rr, rr] : rr
    }

    function oV(rr, Wr, or) {
      const {
        rise: mr = 0,
        shift: xr = 0,
        torso: Vr = 0,
        twist: Zr = 0,
        tilt: dr = 0,
        nod: Rr = 0,
        cock: gr = 0,
        arms: Xr = 0,
        spread: nr = 0
      } = Wr, [Sr, Er] = WV(Xr), [Br, Nr] = WV(nr);
      return {
        TorsoNode: {
          timeFraction: rr,
          position: or([0, mr, xr]),
          rotation: or([Vr, Zr, dr])
        },
        HeadMesh: {
          timeFraction: rr,
          rotation: or([Rr, 0, gr])
        },
        ArmLeftMesh: {
          timeFraction: rr,
          rotation: or([Sr, 0, Br])
        },
        ArmRightMesh: {
          timeFraction: rr,
          rotation: or([Er, 0, -Nr])
        }
      }
    }
    const mV = [1.0625, -1, 0];

    function xV(rr) {
      return "number" === typeof rr ? [rr, rr] : rr
    }

    function VV(rr, Wr, or) {
      const {
        drop: mr = 0,
        shift: xr = 0,
        torso: Vr = 0,
        tilt: Zr = 0,
        nod: dr = 0,
        cock: Rr = 0,
        legs: gr = [0, 0],
        arms: Xr = 0,
        spread: nr = 0
      } = Wr, [Sr, Er] = xV(Xr), [Br, Nr] = xV(nr), Ur = -Vr, zr = -Zr, [Dr, pr, Kr] = function(rr, Wr) {
        const [or, mr, xr] = [-mV[0], mV[1], -mV[2]], Vr = or * Math.cos(Wr) - mr * Math.sin(Wr), Zr = or * Math.sin(Wr) + mr * Math.cos(Wr);
        return [Vr - or, -(Zr * Math.cos(rr) - xr * Math.sin(rr) - mr), Zr * Math.sin(rr) + xr * Math.cos(rr) - xr]
      }(Ur, zr), Lr = or([0, -mr, xr]);
      return {
        TorsoNode: {
          timeFraction: rr,
          position: or([Dr, pr - mr, Kr + xr]),
          rotation: or([Ur, 0, zr])
        },
        HeadMesh: {
          timeFraction: rr,
          rotation: or([-dr, 0, -Rr])
        },
        ArmLeftMesh: {
          timeFraction: rr,
          rotation: or([-Sr, 0, -Br])
        },
        ArmRightMesh: {
          timeFraction: rr,
          rotation: or([-Er, 0, Nr])
        },
        LegLeftMesh: {
          timeFraction: rr,
          position: Lr,
          rotation: or([-gr[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: rr,
          position: Lr,
          rotation: or([-gr[1], 0, 0])
        }
      }
    }
    var ZV = or(40200),
      dV = or(43342),
      RV = or(40192);

    function gV(rr, Wr, or) {
      var mr, xr;
      const Vr = function() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return rr + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - rr) * or
        },
        [Zr, dr] = null !== (mr = rr.legs) && void 0 !== mr ? mr : [0, 0],
        [Rr, gr] = null !== (xr = Wr.legs) && void 0 !== xr ? xr : [0, 0];
      return {
        drop: Vr(rr.drop, Wr.drop),
        shift: Vr(rr.shift, Wr.shift),
        torso: Vr(rr.torso, Wr.torso),
        nod: Vr(rr.nod, Wr.nod),
        tilt: Vr(rr.tilt, Wr.tilt),
        legs: [Vr(Zr, Rr), Vr(dr, gr)],
        arms: Vr(rr.arms, Wr.arms),
        spread: Vr(rr.spread, Wr.spread)
      }
    }
    const XV = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      nV = rV(4400, !0, [
        [0, XV],
        [.16, {
          ...XV,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, XV],
        [.44, {
          ...XV,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, gV(XV, ix, .7)],
        [.66, gV(XV, ix, .78)],
        [.74, gV(XV, Px, .65)],
        [.86, {
          ...XV,
          drop: .14
        }],
        [1, XV]
      ], "catmull-rom-spline"),
      SV = {
        ...XV,
        drop: .14,
        torso: .3,
        spread: .4
      },
      EV = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      BV = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      NV = {
        caveGolem: nV,
        magmaGolem: rV(3600, !0, [
          [0, SV],
          [.12, {
            ...SV,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...SV,
            tilt: -.08
          }],
          [.4, {
            ...SV,
            tilt: .06,
            drop: .11
          }],
          [.52, gV(SV, ix, .9)],
          [.62, gV(SV, Px, .8)],
          [.7, gV(SV, Px, .45)],
          [.78, gV(SV, Px, .85)],
          [.9, {
            ...SV,
            drop: .17
          }],
          [1, SV]
        ], "catmull-rom-spline"),
        frostWraith: function(rr, Wr, or) {
          return Yx(oV, rr, Wr, or, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, EV],
          [.14, {
            ...EV,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...EV,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...EV,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...EV,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...EV,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...EV,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...EV,
            rise: .16,
            tilt: -.04
          }],
          [1, EV]
        ], "catmull-rom-spline"),
        tikiTerror: function(rr, Wr, or) {
          return Yx(VV, rr, Wr, or, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, BV],
          [.16, {
            ...BV,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, BV],
          [.44, {
            ...BV,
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
            ...BV,
            drop: .1
          }],
          [1, BV]
        ], "catmull-rom-spline")
      },
      UV = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      zV = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      DV = Object.fromEntries(Object.entries(NV).map((rr => {
        let [Wr, or] = rr;
        return [Wr, (0, RV.e)((0, ZV.e)(or), Wr)]
      })));

    function pV(rr) {
      const Wr = function(rr) {
        var Wr;
        const or = (0, dV.d)(rr).poseRig;
        return null !== (Wr = zV[rr]) && void 0 !== Wr ? Wr : void 0 === or ? null : UV[or]
      }(rr);
      return null === Wr ? null : DV[Wr]
    }

    function KV(rr) {
      return {
        "--difficulty-colour": rr
      }
    }
    const LV = (0, Fr.lazy)((() => (0, Tx.b)(or.e(256).then((() => or(66482))), (rr => rr.MobPreview))));

    function lV(rr) {
      var Wr, or, mr;
      let {
        picker: xr,
        controller: Vr
      } = rr;
      const {
        t: Zr
      } = (0, Ex.v)(), dr = Cx(), {
        page: Rr
      } = xr;
      return (0, Nx.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: dr,
        onKeyDown: rr => {
          "ArrowLeft" === rr.key ? (rr.preventDefault(), rr.stopPropagation(), Vr.previous()) : "ArrowRight" === rr.key ? (rr.preventDefault(), rr.stopPropagation(), Vr.next()) : ax(rr)
        },
        style: KV(Rr.colour),
        children: [(0, Nx.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, Nx.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: xr.dungeonName
          }), (0, Nx.jsx)(Fx.k, {
            padIgnore: !0,
            onClick: Vr.dismiss
          })]
        }), (0, Nx.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, Nx.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, Nx.jsx)(Fx.e, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !xr.canPrevious,
              onClick: Vr.previous,
              children: (0, Nx.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, Nx.jsx)(ux.e, {
                  name: "angle-up"
                })
              })
            }), (0, Nx.jsxs)("div", {
              className: Zx()("SkyblockBossPickerBoss", {
                Locked: !Rr.unlocked
              }),
              children: [null !== Rr.bossMobType && (0, Nx.jsx)(Fr.Suspense, {
                fallback: (0, Nx.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, Nx.jsx)(LV, {
                  className: "SkyblockBossPickerModel",
                  mobType: Rr.bossMobType,
                  variation: Rr.bossMobVariation,
                  animation: null !== (Wr = pV(Rr.bossMobType)) && void 0 !== Wr ? Wr : void 0
                })
              }), null === Rr.bossMobType && (0, Nx.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, Nx.jsx)(Fx.e, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !xr.canNext,
              onClick: Vr.next,
              children: (0, Nx.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, Nx.jsx)(ux.e, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, Nx.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, Nx.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [Rr.beaten && (0, Nx.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), Rr.label]
            }), (0, Nx.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (or = Rr.bossName) && void 0 !== or ? or : "???"
            }), (0, Nx.jsxs)("span", {
              className: Zx()("SkyblockBossPickerRecord", {
                Locked: null !== Rr.lockedHint
              }),
              children: [null !== Rr.lockedHintHighlight && (0, Nx.jsxs)(Nx.Fragment, {
                children: [Rr.lockedHintHighlight.before, (0, Nx.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: KV(Rr.lockedHintHighlight.colour),
                  children: [null !== Rr.lockedHintHighlight.icon && (0, Nx.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, Nx.jsx)(Xx.b, {
                      itemName: Rr.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), Rr.lockedHintHighlight.name]
                }), Rr.lockedHintHighlight.after]
              }), null === Rr.lockedHintHighlight && (null !== (mr = Rr.lockedHint) && void 0 !== mr ? mr : Rr.summary)]
            })]
          }), (0, Nx.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: xr.pages.map((rr => (0, Nx.jsx)("span", {
              className: Zx()("SkyblockBossPickerDot", {
                Current: rr.current,
                Locked: !rr.unlocked
              }),
              style: KV(rr.colour)
            }, rr.difficulty)))
          }), (0, Nx.jsx)(Fx.v, {
            className: "SkyblockBossPickerFight",
            disabled: !Rr.unlocked,
            onClick: Vr.enter,
            children: Zr("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function QV(rr) {
      let {
        dungeon: Wr,
        select: or
      } = rr;
      return (0, Nx.jsxs)(Fx.e, {
        className: Zx()("SkyblockDungeonCard", {
          Selected: Wr.selected
        }),
        onClick: () => {
          or(Wr.id)
        },
        children: [(0, Nx.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, Nx.jsx)("strong", {
            children: Wr.name
          }), (0, Nx.jsx)("span", {
            children: Wr.beatenSummary
          })]
        }), (0, Nx.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: Wr.difficulties.map((rr => (0, Nx.jsxs)("span", {
            className: Zx()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: rr.beaten
            }),
            style: KV(rr.colour),
            title: rr.summary,
            children: [rr.beaten && (0, Nx.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), rr.label]
          }, rr.difficulty)))
        })]
      })
    }

    function FV(rr) {
      let {
        controller: Wr
      } = rr;
      const or = (0, Bx.i)(iW, Wr.getSnapshot()),
        {
          t: mr
        } = (0, Ex.v)(),
        xr = Cx();
      return or.enabled ? (0, Nx.jsxs)(Qx.c, {
        show: or.open,
        close: Wr.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [or.picker && (0, Nx.jsx)(lV, {
          picker: or.picker,
          controller: Wr
        }), !or.picker && (0, Nx.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: xr,
          onKeyDown: ax,
          children: [(0, Nx.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Nx.jsxs)("div", {
              children: [(0, Nx.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: mr("skyblockGame:dungeons")
              }), (0, Nx.jsx)("p", {
                children: mr("skyblockGame:dungeonsIntro")
              })]
            }), (0, Nx.jsx)(Fx.k, {
              padIgnore: !0,
              onClick: Wr.dismiss
            })]
          }), (0, Nx.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, Nx.jsx)("div", {
              className: "SkyblockDungeonList",
              children: or.dungeons.map((rr => (0, Nx.jsx)(QV, {
                dungeon: rr,
                select: Wr.select
              }, rr.id)))
            }), or.detail && (0, Nx.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, Nx.jsx)("h3", {
                children: or.detail.name
              }), (0, Nx.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: or.detail.difficulties.map((rr => (0, Nx.jsxs)("li", {
                  className: Zx()("SkyblockDungeonRecord", {
                    Beaten: rr.beaten
                  }),
                  children: [(0, Nx.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: KV(rr.colour),
                    children: [rr.beaten && (0, Nx.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), rr.label]
                  }), (0, Nx.jsx)("span", {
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

    function aV(rr) {
      let {
        collection: Wr,
        select: or
      } = rr;
      return (0, Nx.jsxs)(Fx.e, {
        className: Zx()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: Wr.selected,
          Locked: Wr.locked
        }),
        ariaPressed: Wr.selected,
        onClick: () => {
          or(Wr.id)
        },
        children: [(0, Nx.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, Nx.jsx)(Xx.b, {
            itemName: Wr.icon,
            amount: 0
          })
        }), (0, Nx.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, Nx.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, Nx.jsx)("strong", {
              children: Wr.name
            }), (0, Nx.jsx)("span", {
              children: Wr.tier
            })]
          }), (0, Nx.jsx)(Ax, {
            percent: Wr.percent,
            label: `${Wr.name}: ${Wr.progress}`
          }), (0, Nx.jsx)("span", {
            className: "SkyblockSkillXp",
            children: Wr.progress
          })]
        })]
      })
    }

    function CV(rr) {
      let {
        collection: Wr
      } = rr;
      const {
        t: or
      } = (0, Ex.v)();
      return (0, Nx.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, Nx.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, Nx.jsx)(Xx.b, {
            itemName: Wr.icon,
            amount: 0
          })
        }), (0, Nx.jsx)("h3", {
          children: Wr.name
        }), (0, Nx.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: Wr.tier
        }), (0, Nx.jsx)("p", {
          children: Wr.locked ? or("skyblockGame:collectionLocked") : Wr.count
        }), null !== Wr.nextReward && (0, Nx.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, Nx.jsx)("strong", {
            children: or("skyblockGame:collectionNextReward")
          }), (0, Nx.jsx)("span", {
            children: Wr.nextReward
          })]
        }), (0, Nx.jsx)(Ax, {
          percent: Wr.percent,
          label: Wr.progress
        }), (0, Nx.jsx)("p", {
          children: Wr.progress
        })]
      })
    }

    function AV(rr) {
      let {
        controller: Wr
      } = rr;
      const or = (0, Bx.i)(po, Wr.getSnapshot()),
        {
          t: mr
        } = (0, Ex.v)(),
        xr = Cx();
      return or.enabled ? (0, Nx.jsx)(Qx.c, {
        show: or.open,
        close: Wr.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Nx.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: xr,
          onKeyDown: ax,
          children: [(0, Nx.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Nx.jsxs)("div", {
              children: [(0, Nx.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: mr("skyblockGame:collections")
              }), (0, Nx.jsxs)("p", {
                children: [mr("skyblockGame:collectionsIntro"), " ", or.tiersUnlocked]
              })]
            }), (0, Nx.jsx)(Fx.k, {
              padIgnore: !0,
              onClick: Wr.dismiss
            })]
          }), (0, Nx.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: or.categories.map((rr => (0, Nx.jsxs)(Fx.e, {
              className: Zx()("SkyblockCollectionCategory", {
                Selected: rr.selected
              }),
              ariaPressed: rr.selected,
              padTabSelected: rr.selected,
              onClick: () => {
                Wr.selectCategory(rr.id)
              },
              children: [(0, Nx.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, Nx.jsx)(Xx.b, {
                  itemName: rr.icon,
                  amount: 0
                })
              }), (0, Nx.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, Nx.jsx)("strong", {
                  children: rr.label
                }), (0, Nx.jsx)("span", {
                  children: rr.tiers
                })]
              })]
            }, rr.id)))
          }), (0, Nx.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, Nx.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: or.collections.map((rr => (0, Nx.jsx)(aV, {
                collection: rr,
                select: Wr.select
              }, rr.id)))
            }), or.detail && (0, Nx.jsx)(CV, {
              collection: or.detail
            })]
          })]
        })
      }) : null
    }
    const fV = ["completed", "active", "available", "locked"],
      wV = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function OV(rr) {
      let {
        controller: Wr
      } = rr;
      const or = (0, Bx.i)(ho, Wr.getSnapshot()),
        {
          t: mr
        } = (0, Ex.v)(),
        xr = Cx();
      return or.enabled ? (0, Nx.jsx)(Qx.c, {
        show: or.open,
        close: Wr.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Nx.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: xr,
          onKeyDown: ax,
          children: [(0, Nx.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Nx.jsxs)("div", {
              children: [(0, Nx.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: mr("skyblockDevQuests:title")
              }), (0, Nx.jsx)("p", {
                children: mr("skyblockDevQuests:intro")
              })]
            }), (0, Nx.jsx)(Fx.k, {
              onClick: Wr.dismiss
            })]
          }), (0, Nx.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [fV.map((rr => (0, Nx.jsx)("span", {
              className: Zx()("SkyblockQuestGraphLegendState", rr),
              children: mr(`skyblockDevQuests:state_${rr}`)
            }, rr))), wV.map((rr => (0, Nx.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, Nx.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, Nx.jsx)("line", {
                  className: Zx()("SkyblockQuestGraphEdge", rr),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), mr(`skyblockDevQuests:edge_${rr}`)]
            }, rr)))]
          }), (0, Nx.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, Nx.jsxs)("div", {
              className: Zx()("SkyblockQuestGraphCanvas", {
                Planning: or.planning
              }),
              style: {
                width: or.width,
                height: or.height
              },
              children: [(0, Nx.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: or.width,
                height: or.height,
                "aria-hidden": "true",
                children: [(0, Nx.jsx)("defs", {
                  children: (0, Nx.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, Nx.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), or.edges.map((rr => (0, Nx.jsx)("path", {
                  className: Zx()("SkyblockQuestGraphEdge", rr.kind, {
                    InPlan: rr.inPlan
                  }),
                  d: rr.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, rr.key)))]
              }), or.nodes.map((rr => (0, Nx.jsxs)("button", {
                type: "button",
                className: Zx()("SkyblockQuestGraphNode", rr.state, {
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
                  Wr.hover(rr.id)
                },
                onMouseLeave: () => {
                  Wr.hover(null)
                },
                onFocus: () => {
                  Wr.hover(rr.id)
                },
                onBlur: () => {
                  Wr.hover(null)
                },
                onClick: () => {
                  Wr.jump(rr.id)
                },
                children: [(0, Nx.jsx)("strong", {
                  children: rr.name
                }), (0, Nx.jsx)("span", {
                  children: rr.detail
                })]
              }, rr.id)))]
            })
          })]
        })
      }) : null
    }
    const kV = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      hV = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${To}ms`,
        "--forge-duration": "2150ms"
      },
      cV = Array.from({
        length: 18
      }, ((rr, Wr) => ({
        "--ember-left": `${(4+92*(.618034*Wr%1)).toFixed(1)}%`,
        "--ember-size": 3 + Wr % 3 * 2 + "px",
        "--ember-drift": 14 * (Wr % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*Wr%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*Wr%8).toFixed(2)}s`
      })));

    function bV(rr) {
      if (rr.style.removeProperty("--part-size"), null === rr.parentElement || "wrap" === getComputedStyle(rr.parentElement).flexWrap) return;
      const Wr = [...rr.children],
        or = getComputedStyle(rr),
        mr = parseFloat(or.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        xr = (rr.clientHeight - parseFloat(or.rowGap) * (Wr.length - 1)) / Wr.length,
        Vr = Wr.map((rr => {
          const Wr = getComputedStyle(rr),
            or = rr.querySelector("h3"),
            Vr = rr.querySelector(".SkyblockForgeParts");
          if (null === or || null === Vr) return mr;
          const Zr = xr - parseFloat(Wr.paddingTop) - parseFloat(Wr.paddingBottom) - or.offsetHeight - parseFloat(getComputedStyle(or).marginBottom),
            dr = parseFloat(getComputedStyle(Vr).columnGap),
            Rr = Vr.children.length;
          let gr = 0;
          for (let mr = 1; mr <= Rr; mr++) {
            const rr = Math.ceil(Rr / mr);
            gr = Math.max(gr, Math.min((Vr.clientWidth - dr * (mr - 1)) / mr, (Zr - dr * (rr - 1)) / rr))
          }
          return gr
        }));
      rr.style.setProperty("--part-size", `${Math.floor(Math.max(mr,Math.min(...Vr)))}px`)
    }

    function GV(rr) {
      var Wr, or, mr, xr, Vr;
      let {
        controller: Zr
      } = rr;
      const dr = (0, Bx.i)(rm, Zr.getSnapshot()),
        {
          t: Rr
        } = (0, Ex.v)(),
        gr = Cx(),
        Xr = function() {
          const rr = (0, Fr.useRef)(null),
            Wr = (0, Fr.useRef)(null);
          return (0, Fr.useLayoutEffect)((() => {
            null !== rr.current && bV(rr.current)
          })), (0, Fr.useCallback)((or => {
            var mr;
            null === (mr = Wr.current) || void 0 === mr || mr.disconnect(), Wr.current = null, rr.current = or, null !== or && (Wr.current = new ResizeObserver((() => {
              bV(or)
            })), Wr.current.observe(or))
          }), [])
        }(),
        nr = function(rr) {
          const Wr = (0, Fr.useRef)(null);
          return (0, Fr.useLayoutEffect)((() => {
            const rr = Wr.current;
            if (null !== rr) {
              rr.style.removeProperty("font-size");
              for (let Wr = 1.7; Wr > 1.1 && rr.scrollWidth > rr.clientWidth; Wr -= .1) rr.style.fontSize = Wr - .1 + "rem"
            }
          }), [rr]), (0, Fr.useCallback)((rr => {
            Wr.current = rr
          }), [])
        }(null === (Wr = dr.preview) || void 0 === Wr ? void 0 : Wr.name),
        Er = (0, Fr.useRef)(null),
        Br = (0, Fr.useRef)({}),
        Nr = dr.forging,
        Ur = null !== (or = null === Nr || void 0 === Nr ? void 0 : Nr.preview.tier) && void 0 !== or ? or : 0,
        zr = null !== (mr = null === Nr || void 0 === Nr ? void 0 : Nr.preview.named) && void 0 !== mr && mr,
        Dr = (0, Fr.useMemo)((() => {
          return null === Nr ? null : {
            flames: (rr = Ur, Wr = zr, Array.from({
              length: 26 + 6 * rr + (Wr ? 20 : 0)
            }, ((rr, Wr) => {
              const or = Wr < 6,
                mr = Math.random() * Math.PI * 2,
                xr = or ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                Vr = Math.cos(mr) * xr,
                Zr = Math.sin(mr) * xr - 2 - 3 * Math.random(),
                dr = Math.random(),
                [Rr, gr, Xr] = or ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : dr < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : dr < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [dr < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": Rr,
                "--x0": `${(.15*Vr).toFixed(2)}rem`,
                "--y0": `${(.15*Zr).toFixed(2)}rem`,
                "--x": `${Vr.toFixed(2)}rem`,
                "--y": `${Zr.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${gr.toFixed(2)}rem`,
                "--duration": `${Math.round(Xr)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: yo(Ur, zr)
          };
          var rr, Wr
        }), [null === Nr || void 0 === Nr ? void 0 : Nr.id]);
      if (!dr.enabled) return null;
      const pr = dr.preview,
        Kr = dr.arriving,
        Lr = null !== Kr && !Kr.sameSword,
        lr = null !== pr && (0, Nx.jsx)(Xx.b, {
          itemName: pr.baseSword,
          amount: 0,
          enchantmentTier: pr.enchantmentTier
        });
      return (0, Nx.jsx)(Qx.c, {
        show: dr.open,
        close: Zr.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Nx.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: gr,
          onKeyDown: ax,
          children: [(0, Nx.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: cV.map(((rr, Wr) => (0, Nx.jsx)("span", {
              style: rr
            }, Wr)))
          }), (0, Nx.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Nx.jsxs)("div", {
              children: [(0, Nx.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: Rr("skyblockGame:forgeTitle")
              }), (0, Nx.jsx)("p", {
                children: Rr("skyblockGame:forgeIntro")
              })]
            }), (0, Nx.jsx)(Fx.k, {
              onClick: Zr.dismiss
            })]
          }), (0, Nx.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, Nx.jsx)("div", {
              ref: Xr,
              className: Zx()("SkyblockForgeSlots", {
                Locked: null !== Nr
              }),
              children: dr.slots.map((rr => (0, Nx.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, Nx.jsx)("h3", {
                  children: rr.label
                }), (0, Nx.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: rr.parts.map((Wr => (0, Nx.jsx)("button", {
                    type: "button",
                    className: Zx()("SkyblockForgePart", {
                      Selected: Wr.selected,
                      Missing: Wr.placeholder
                    }),
                    disabled: Wr.placeholder,
                    title: Wr.placeholder ? Rr("skyblockGame:forgePickParts") : Wr.itemName,
                    "aria-pressed": Wr.selected,
                    onClick: () => {
                      Zr.select(rr.kind, Wr.material)
                    },
                    children: (0, Nx.jsx)(Xx.b, {
                      itemName: Wr.itemName,
                      amount: Wr.owned
                    })
                  }, Wr.material)))
                })]
              }, rr.kind)))
            }), (0, Nx.jsxs)("div", {
              className: Zx()("SkyblockForgeAnvil", {
                Named: null === pr || void 0 === pr ? void 0 : pr.named
              }),
              style: {
                "--tier": null === pr ? "transparent" : Sr.tb[pr.enchantmentTier]
              },
              children: [(0, Nx.jsxs)("div", {
                className: Zx()("SkyblockForgeAltar", {
                  Forging: null !== Nr
                }),
                style: null === Nr ? void 0 : hV,
                children: [(0, Nx.jsxs)("div", {
                  className: Zx()("SkyblockForgeMount", {
                    Arrive: null !== Kr
                  }),
                  children: [null === pr && (0, Nx.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, Nx.jsx)(Xx.b, {
                      itemName: dr.unformedSword,
                      amount: 0
                    })
                  }), null !== pr && (0, Nx.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== pr && null === Nr && (0, Nx.jsx)("div", {
                    ref: Er,
                    className: "SkyblockForgeFloat",
                    children: (0, Nx.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: lr
                    })
                  }), null !== pr && (0, Nx.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: so.map(((rr, Wr) => (0, Nx.jsx)("span", {
                      className: Zx()({
                        Rune: "" !== rr.rune
                      }),
                      style: rr.style,
                      children: rr.rune
                    }, Wr)))
                  }), null !== Nr && null !== Dr && (0, Nx.jsxs)(Nx.Fragment, {
                    children: [(0, Nx.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, Nx.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: Dr.flames.map(((rr, Wr) => (0, Nx.jsx)("span", {
                        style: rr
                      }, Wr)))
                    }), (0, Nx.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: Br.current,
                      children: (0, Nx.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: lr
                      })
                    }), (0, Nx.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, Nx.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (Ur >= 4 || zr) && (0, Nx.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, Nx.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: Dr.sparks.map(((rr, Wr) => (0, Nx.jsx)("span", {
                        style: rr
                      }, Wr)))
                    }), (0, Nx.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, Nx.jsx)("p", {
                  className: Zx()("SkyblockForgeStatus", null === (xr = dr.status) || void 0 === xr ? void 0 : xr.tone),
                  children: null === (Vr = dr.status) || void 0 === Vr ? void 0 : Vr.text
                })]
              }), null === pr && (0, Nx.jsx)("p", {
                className: Zx()("SkyblockForgeName Waiting", {
                  ArriveText: Lr
                }),
                children: Rr(dr.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== pr && (0, Nx.jsx)("h3", {
                ref: nr,
                className: Zx()("SkyblockForgeName", {
                  ArriveText: Lr
                }),
                title: pr.name,
                children: pr.name
              }), (null === pr || void 0 === pr ? void 0 : pr.named) && (0, Nx.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: Rr("skyblockGame:forgeSecret")
              }), (0, Nx.jsxs)(Fx.v, {
                className: "SkyblockForgeButton",
                disabled: !dr.canForge,
                title: null === pr ? void 0 : Rr("skyblockGame:forgeCoalOwned", {
                  owned: String(dr.coalOwned)
                }),
                onClick: () => {
                  Br.current = function(rr) {
                    const Wr = null === rr ? "none" : getComputedStyle(rr).transform,
                      or = new DOMMatrixReadOnly("none" === Wr ? void 0 : Wr);
                    return {
                      "--settle-y": `${or.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(or.b,or.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(Er.current), jo(), Zr.forge(!(0, hW.e)())
                },
                children: [Rr("skyblockGame:forgeButton"), null !== pr && (0, Nx.jsxs)("span", {
                  className: Zx()("SkyblockForgeCost", {
                    Short: pr.coalShort
                  }),
                  children: [(0, Nx.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, Nx.jsx)(Xx.b, {
                      itemName: eo.e,
                      amount: 0
                    })
                  }), pr.coalCost]
                })]
              })]
            }), (0, Nx.jsxs)("div", {
              className: Zx()("SkyblockForgeDetails", {
                Named: null === pr || void 0 === pr ? void 0 : pr.named
              }),
              children: [(0, Nx.jsx)("p", {
                className: Zx()("SkyblockForgeLore", {
                  ArriveText: Lr
                }),
                title: null === pr || void 0 === pr ? void 0 : pr.lore,
                children: null === pr || void 0 === pr ? void 0 : pr.lore
              }), (0, Nx.jsxs)("dl", {
                className: Zx()("SkyblockForgeStats", {
                  ArriveText: Lr
                }),
                children: [null === pr && kV.map((rr => (0, Nx.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, Nx.jsx)("dt", {
                    children: Rr(rr)
                  }), (0, Nx.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, rr))), null === pr || void 0 === pr ? void 0 : pr.stats.map((rr => (0, Nx.jsxs)("div", {
                  className: Zx()("SkyblockForgeStat", {
                    Better: rr.better
                  }),
                  children: [(0, Nx.jsx)("dt", {
                    children: rr.label
                  }), (0, Nx.jsx)("dd", {
                    children: rr.value
                  })]
                }, rr.label)))]
              }), (0, Nx.jsx)("ul", {
                className: Zx()("SkyblockForgeEffects", {
                  ArriveText: Lr
                }),
                children: null === pr || void 0 === pr ? void 0 : pr.effects.map((rr => (0, Nx.jsx)("li", {
                  children: rr
                }, rr)))
              })]
            })]
          })]
        })
      })
    }
    var tV = or(64393);

    function eV(rr) {
      let {
        itemName: Wr,
        amount: or,
        owned: mr
      } = rr;
      return (0, Nx.jsxs)("span", {
        className: Zx()("SmugglerPackPrice", {
          Short: or > mr
        }),
        children: [(0, Nx.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, Nx.jsx)(Xx.b, {
            itemName: Wr,
            amount: 0
          })
        }), (0, Nx.jsx)("span", {
          children: (0, Sx.f)(or)
        })]
      })
    }

    function IV(rr, Wr) {
      return Wr.justBought ? rr.justBought : Wr.soldOut ? rr.soldOut : rr.buy
    }

    function vV(rr) {
      let {
        keys: Wr,
        deal: or,
        pending: mr,
        boughtCount: xr,
        onBuy: Vr
      } = rr;
      const {
        t: Zr
      } = (0, Ex.v)(), dr = function(rr) {
        return rr.prices.every((rr => {
          let {
            amount: Wr,
            owned: or
          } = rr;
          return Wr <= or
        }))
      }(or);
      return (0, Nx.jsxs)("div", {
        className: Zx()("SmugglerPackPocket", {
          Bought: or.justBought,
          Unaffordable: !dr,
          SoldOut: or.soldOut && !or.justBought
        }),
        children: [(0, Nx.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, Nx.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, Nx.jsx)(Xx.b, {
            itemName: or.itemName,
            amount: 0,
            enchantmentTier: or.enchantmentTier
          }), or.amount > 1 && (0, Nx.jsx)("span", {
            className: "SmugglerPackAmount",
            children: Zr(Wr.amount, {
              amount: or.amount
            })
          })]
        }), (0, Nx.jsx)("h3", {
          children: or.displayName
        }), (0, Nx.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, Nx.jsx)("div", {
            className: "SmugglerPackPrices",
            children: or.prices.map((rr => (0, Nx.jsx)(eV, {
              ...rr
            }, rr.itemName)))
          }), (0, Nx.jsx)(Fx.e, {
            className: "SmugglerPackBuy",
            disabled: or.soldOut || !dr || mr,
            onClick: () => {
              Vr(or.slot)
            },
            children: Zr(IV(Wr, or))
          })]
        })]
      }, or.justBought ? xr : 0)
    }

    function MV(rr) {
      let {
        keys: Wr,
        open: or,
        onDismiss: mr,
        wallet: xr,
        deals: Vr,
        rotatesAtMs: Zr,
        status: dr,
        pending: Rr,
        boughtCount: gr,
        onBuy: Xr,
        panelRef: nr,
        onKeyDown: Sr
      } = rr;
      const {
        t: Er
      } = (0, Ex.v)(), Br = (0, tV.b)(Wr, Zr, or);
      return (0, Nx.jsx)(Qx.c, {
        show: or,
        close: mr,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, Nx.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: nr,
          onKeyDown: Sr,
          children: [(0, Nx.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, Nx.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, Nx.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, Nx.jsxs)("div", {
              children: [(0, Nx.jsx)("h2", {
                id: "smugglerPackTitle",
                children: Er(Wr.title)
              }), (0, Nx.jsx)("p", {
                children: Er(Wr.intro)
              })]
            }), (0, Nx.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, Nx.jsx)("div", {
                className: "SmugglerPackWallet",
                children: xr.map((rr => {
                  let {
                    itemName: Wr,
                    amount: or
                  } = rr;
                  return (0, Nx.jsx)(eV, {
                    itemName: Wr,
                    amount: or,
                    owned: or
                  }, Wr)
                }))
              }), (0, Nx.jsx)(Fx.k, {
                onClick: mr
              })]
            })]
          }), (0, Nx.jsx)("div", {
            className: "SmugglerPackPockets",
            children: Vr.map((rr => (0, Nx.jsx)(vV, {
              keys: Wr,
              deal: rr,
              pending: Rr,
              boughtCount: gr,
              onBuy: Xr
            }, rr.slot)))
          }), (0, Nx.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, Nx.jsx)("span", {
              className: "SmugglerPackRotates",
              children: Br
            }), null !== dr && (0, Nx.jsx)("span", {
              className: Zx()("SmugglerPackStatus", dr.tone),
              children: dr.text
            })]
          })]
        })
      })
    }
    const JV = "Doom Rivet",
      qV = "Doom Crest",
      HV = {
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

    function uV(rr) {
      let {
        controller: Wr
      } = rr;
      const or = (0, Bx.i)(mm, Wr.getSnapshot()),
        mr = Cx();
      return or.enabled ? (0, Nx.jsx)(MV, {
        keys: HV,
        open: or.open,
        onDismiss: Wr.dismiss,
        wallet: [{
          itemName: JV,
          amount: or.rivetsOwned
        }, {
          itemName: qV,
          amount: or.crestsOwned
        }],
        deals: or.deals.map((rr => ({
          ...rr,
          prices: [{
            itemName: JV,
            amount: rr.rivets,
            owned: or.rivetsOwned
          }, {
            itemName: qV,
            amount: rr.crests,
            owned: or.crestsOwned
          }].filter((rr => {
            let {
              amount: Wr
            } = rr;
            return Wr > 0
          }))
        }))),
        rotatesAtMs: or.rotatesAtMs,
        status: or.status,
        pending: or.pending,
        boughtCount: or.boughtCount,
        onBuy: Wr.buy,
        panelRef: mr,
        onKeyDown: ax
      }) : null
    }

    function TV(rr) {
      let {
        phase: Wr,
        className: or
      } = rr;
      return (0, Nx.jsx)("span", {
        className: Zx()("SkyblockMoon", `Moon-${Wr}`, or),
        "aria-hidden": "true"
      })
    }

    function YV(rr) {
      let {
        controller: Wr
      } = rr;
      const or = (0, Bx.i)(Zm, Wr.getSnapshot()),
        {
          t: mr
        } = (0, Ex.v)();
      return or.enabled ? (0, Nx.jsx)(Rx.d, {
        placement: "statBars",
        children: (0, Nx.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: Zx()("SkyblockPassageChip", or.open && "Open"),
          "aria-label": mr("skyblockGame:passageChipLabel", {
            phase: or.phaseName
          }),
          title: mr("skyblockGame:passageChipLabel", {
            phase: or.phaseName
          }),
          onMouseDown: rr => {
            rr.preventDefault()
          },
          onClick: Wr.toggle,
          children: (0, Nx.jsx)(TV, {
            phase: or.phase
          }, or.phase)
        })
      }) : null
    }

    function sV(rr) {
      let {
        fish: Wr
      } = rr;
      return (0, Nx.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, Nx.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, Nx.jsx)(Xx.b, {
            itemName: Wr.itemName,
            amount: 0
          })
        }), (0, Nx.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, Nx.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: Wr.displayName
          }), (0, Nx.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: Wr.where
          })]
        })]
      })
    }

    function yV(rr) {
      let {
        controller: Wr
      } = rr;
      const or = (0, Bx.i)(Zm, Wr.getSnapshot()),
        {
          t: mr
        } = (0, Ex.v)(),
        xr = Cx();
      return or.enabled ? (0, Nx.jsx)(Qx.c, {
        show: or.open,
        close: Wr.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Nx.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: xr,
          onKeyDown: ax,
          children: [(0, Nx.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, Nx.jsx)(TV, {
              phase: or.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, Nx.jsxs)("div", {
              children: [(0, Nx.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: mr("skyblockGame:passageTitle")
              }), (0, Nx.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: or.phaseName
              })]
            }), (0, Nx.jsx)(Fx.k, {
              padIgnore: !0,
              onClick: Wr.dismiss
            })]
          }), (0, Nx.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: mr("skyblockGame:passageIntro")
          }), (0, Nx.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, Nx.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, Nx.jsx)("h3", {
                children: mr("skyblockGame:passageVisiting")
              }), (0, Nx.jsx)("ul", {
                className: "SkyblockPassageList",
                children: or.visitors.map((rr => (0, Nx.jsx)(sV, {
                  fish: rr
                }, rr.itemName)))
              })]
            }), (0, Nx.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== or.resting && (0, Nx.jsxs)(Nx.Fragment, {
                children: [(0, Nx.jsx)("h3", {
                  children: mr("skyblockGame:passageResting")
                }), (0, Nx.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, Nx.jsx)(sV, {
                    fish: or.resting
                  })
                })]
              }), (0, Nx.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, Nx.jsx)(TV, {
                  phase: or.nextPhase
                }), (0, Nx.jsx)("span", {
                  children: or.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function iV() {
      return (0, Nx.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((rr => (0, Nx.jsx)("i", {
          style: {
            "--sparkle-index": rr
          }
        }, rr)))
      })
    }

    function PV(rr) {
      var Wr;
      let {
        charm: or,
        view: mr,
        controller: xr
      } = rr;
      const {
        t: Vr
      } = (0, Ex.v)(), Zr = mr.shop, dr = (null === (Wr = mr.sparkle) || void 0 === Wr ? void 0 : Wr.id) === or.id;
      return (0, Nx.jsxs)("li", {
        className: Zx()("SkyblockLampLightCharm", or.owned && "Owned", or.socketed && "Socketed"),
        children: [dr && (0, Nx.jsx)(iV, {}, mr.sparkle.count), (0, Nx.jsx)("h4", {
          children: or.name
        }), (0, Nx.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: or.effect
        }), (0, Nx.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: or.lines.map((rr => (0, Nx.jsxs)("li", {
            className: Zx()("SkyblockLampLightOddsLine", "better" === rr.tone ? "Better" : "worse" === rr.tone ? "Worse" : "Same"),
            children: [(0, Nx.jsx)("span", {
              className: "Before",
              children: rr.before
            }), (0, Nx.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, Nx.jsx)("span", {
              className: "After",
              children: rr.after
            })]
          }, rr.label)))
        }), (0, Nx.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: or.owned ? or.socketed ? (0, Nx.jsxs)(Nx.Fragment, {
            children: [(0, Nx.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: Vr("skyblockGame:lampLightSocketed")
            }), (0, Nx.jsx)(Fx.cb, {
              disabled: !mr.canCommand,
              ariaLabel: Vr("skyblockGame:lampLightRemoveLabel", {
                charm: or.name
              }),
              onClick: () => {
                xr.socket(null)
              },
              children: Vr("skyblockGame:lampLightRemove")
            })]
          }) : (0, Nx.jsx)(Fx.e, {
            disabled: !mr.canCommand || !Zr.heldRod,
            ariaLabel: Vr("skyblockGame:lampLightSocketLabel", {
              charm: or.name
            }),
            onClick: () => {
              xr.socket(or.id)
            },
            children: Vr("skyblockGame:lampLightSocket")
          }) : (0, Nx.jsx)(Fx.e, {
            disabled: !mr.canCommand || !or.affordable,
            ariaLabel: Vr("skyblockGame:lampLightBuyLabel", {
              item: or.name,
              cost: or.cost
            }),
            onClick: () => {
              xr.buy(or.id)
            },
            children: or.cost
          })
        })]
      })
    }

    function jV(rr) {
      var Wr;
      let {
        tint: or,
        view: mr,
        controller: xr
      } = rr;
      const {
        t: Vr
      } = (0, Ex.v)();
      return (0, Nx.jsxs)("li", {
        className: Zx()("SkyblockLampLightTint", or.wearing && "Wearing"),
        style: {
          "--tint-colour": or.colour
        },
        children: [(null === (Wr = mr.sparkle) || void 0 === Wr ? void 0 : Wr.id) === or.id && (0, Nx.jsx)(iV, {}, mr.sparkle.count), (0, Nx.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, Nx.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: or.name
        }), or.wearing ? (0, Nx.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: Vr("skyblockGame:lampLightWearing")
        }) : (0, Nx.jsx)(Fx.e, {
          disabled: !mr.canCommand || !or.owned && !or.affordable,
          ariaLabel: or.owned ? Vr("skyblockGame:lampLightWearLabel", {
            tint: or.name
          }) : Vr("skyblockGame:lampLightBuyLabel", {
            item: or.name,
            cost: or.cost
          }),
          onClick: () => {
            or.owned ? xr.wearTint(or.id) : xr.buy(or.id)
          },
          children: or.owned ? Vr("skyblockGame:lampLightWear") : or.cost
        })]
      })
    }

    function rZ(rr) {
      let {
        controller: Wr
      } = rr;
      const or = (0, Bx.i)(pm, Wr.getSnapshot()),
        {
          t: mr
        } = (0, Ex.v)(),
        xr = or.shop;
      return (0, Nx.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, Nx.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, Nx.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: or.balance
          }), (0, Nx.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": or.releasing,
            className: Zx()("SkyblockLampLightSwitch", or.releasing && "On"),
            disabled: or.releasing ? "ready" !== or.status : !or.canCommand,
            onClick: () => {
              Wr.setRelease(!or.releasing)
            },
            children: [(0, Nx.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, Nx.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), mr("skyblockGame:lampLightRelease")]
          }), (0, Nx.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: mr("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== or.notice && (0, Nx.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: or.notice
        }), null !== xr && (0, Nx.jsxs)(Nx.Fragment, {
          children: [(0, Nx.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, Nx.jsx)("h3", {
              children: mr("skyblockGame:lampLightCharms")
            }), (0, Nx.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: xr.oddsFor
            }), (0, Nx.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((rr => (0, Nx.jsx)("button", {
                type: "button",
                "aria-pressed": or.situation === rr,
                className: Zx()("SkyblockLampLightSituation", or.situation === rr && "Selected"),
                onClick: () => {
                  Wr.setSituation(rr)
                },
                children: mr("open" === rr ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, rr)))
            })]
          }), !xr.heldRod && (0, Nx.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: mr("skyblockGame:lampLightHoldRod")
          }), (0, Nx.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: xr.charms.map((rr => (0, Nx.jsx)(PV, {
              charm: rr,
              view: or,
              controller: Wr
            }, rr.id)))
          }), (0, Nx.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, Nx.jsx)("h3", {
              children: mr("skyblockGame:lampLightTints")
            })
          }), (0, Nx.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, Nx.jsxs)("li", {
              className: Zx()("SkyblockLampLightTint", "Islands", xr.wearingIslandColours && "Wearing"),
              children: [(0, Nx.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, Nx.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: mr("skyblockGame:lampLightIslandColours")
              }), xr.wearingIslandColours ? (0, Nx.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: mr("skyblockGame:lampLightWearing")
              }) : (0, Nx.jsx)(Fx.e, {
                disabled: !or.canCommand,
                ariaLabel: mr("skyblockGame:lampLightWearLabel", {
                  tint: mr("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  Wr.wearTint(null)
                },
                children: mr("skyblockGame:lampLightWear")
              })]
            }), xr.tints.map((rr => (0, Nx.jsx)(jV, {
              tint: rr,
              view: or,
              controller: Wr
            }, rr.id)))]
          })]
        })]
      })
    }

    function WZ(rr) {
      let {
        controller: Wr
      } = rr;
      const or = (0, Bx.i)(pm, Wr.getSnapshot()),
        {
          t: mr
        } = (0, Ex.v)();
      return or.releasing ? (0, Nx.jsx)(Rx.d, {
        children: (0, Nx.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            Wr.setRelease(!1)
          },
          children: [(0, Nx.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, Nx.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [mr("skyblockGame:lampLightReleasing"), " \xb7 ", or.balance]
          }), (0, Nx.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: mr("skyblockGame:lampLightKeepCatches")
          }), null !== or.gained && (0, Nx.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: or.gained.text
          }, or.gained.count)]
        })
      }) : null
    }

    function oZ(rr) {
      let {
        island: Wr,
        view: or,
        aim: mr
      } = rr;
      const {
        t: xr
      } = (0, Ex.v)(), Vr = Wr.featuredFish;
      return (0, Nx.jsxs)("li", {
        className: Zx()("SkyblockKeepersChairIsland", `Island-${Wr.id}`, Wr.favoured && "Aimed", !Wr.relit && "Dark"),
        children: [(0, Nx.jsx)("h3", {
          children: Wr.name
        }), Wr.relit && null !== Vr ? (0, Nx.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, Nx.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: xr("skyblockGame:keepersChairTideNotice")
          }), (0, Nx.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, Nx.jsx)(Xx.b, {
              itemName: Vr.itemName,
              amount: 0
            })
          }), (0, Nx.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: Vr.displayName
          })]
        }) : (0, Nx.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, Nx.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: xr("skyblockGame:keepersChairDark")
          })
        }), Wr.relit && (Wr.favoured ? (0, Nx.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: xr("skyblockGame:keepersChairAimed")
        }) : (0, Nx.jsx)(Fx.e, {
          className: "SkyblockKeepersChairAim",
          disabled: !or.canAim,
          ariaLabel: xr("skyblockGame:keepersChairAimLabel", {
            island: Wr.name
          }),
          onClick: () => {
            mr(Wr.id)
          },
          children: xr("skyblockGame:keepersChairAim")
        }))]
      }, Wr.favoured ? or.aimedCount : 0)
    }

    function mZ(rr) {
      let {
        controller: Wr,
        lampLight: or
      } = rr;
      const mr = (0, Bx.i)(nm, Wr.getSnapshot()),
        xr = (0, Bx.i)(pm, or.getSnapshot()),
        [Vr, Zr] = (0, Fr.useState)("lamp"),
        {
          t: dr
        } = (0, Ex.v)(),
        Rr = Cx();
      if (!mr.enabled) return null;
      const gr = "light" === Vr && xr.enabled;
      return (0, Nx.jsx)(Qx.c, {
        show: mr.open,
        close: Wr.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Nx.jsxs)("section", {
          className: Zx()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", gr && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: Rr,
          onKeyDown: ax,
          children: [(0, Nx.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, Nx.jsxs)("div", {
              children: [(0, Nx.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: dr("skyblockGame:keepersChairTitle")
              }), (0, Nx.jsx)("p", {
                children: dr(gr ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, Nx.jsx)(Fx.k, {
              padIgnore: !0,
              ariaLabel: dr("skyblockGame:keepersChairClose"),
              onClick: Wr.dismiss
            })]
          }), xr.enabled && (0, Nx.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((rr => (0, Nx.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === rr === gr,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === rr === gr ? "true" : void 0,
              className: Zx()("SkyblockKeepersChairTab", "light" === rr === gr && "Selected"),
              onClick: () => {
                Zr(rr)
              },
              children: [dr("lamp" === rr ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === rr && (0, Nx.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: xr.balance
              })]
            }, rr)))
          }), gr ? (0, Nx.jsx)(rZ, {
            controller: or
          }) : (0, Nx.jsx)(xZ, {
            view: mr,
            controller: Wr
          })]
        })
      })
    }

    function xZ(rr) {
      let {
        view: Wr,
        controller: or
      } = rr;
      const {
        t: mr
      } = (0, Ex.v)();
      return (0, Nx.jsxs)(Nx.Fragment, {
        children: [(0, Nx.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: Wr.islands.map((rr => (0, Nx.jsx)(oZ, {
            island: rr,
            view: Wr,
            aim: or.aim
          }, rr.id)))
        }), null !== Wr.almanac && (0, Nx.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, Nx.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: mr("skyblockGame:passageTitle")
          }), (0, Nx.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, Nx.jsx)(TV, {
              phase: Wr.almanac.phase
            }), Wr.almanac.phaseName]
          }), (0, Nx.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, Nx.jsx)(TV, {
              phase: Wr.almanac.nextPhase
            }), Wr.almanac.next]
          })]
        }), (0, Nx.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, Nx.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: mr("skyblockGame:keepersChairFavour")
          }), Wr.aimed && (0, Nx.jsx)(Fx.cb, {
            className: "SkyblockKeepersChairRest",
            disabled: !Wr.canAim,
            onClick: () => {
              or.aim(null)
            },
            children: mr("skyblockGame:keepersChairRest")
          })]
        }), null !== Wr.status && (0, Nx.jsx)("p", {
          className: Zx()("SkyblockKeepersChairStatus", "refused" === Wr.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: Wr.status.text
        })]
      })
    }

    function VZ(rr) {
      let {
        controller: Wr
      } = rr;
      const {
        t: or
      } = (0, Ex.v)(), mr = (0, Bx.i)(Em, Wr.getSnapshot());
      if (!mr.enabled) return null;
      const xr = mr.freshCount > 0 ? or("skyblockGame:reachLogOpenNews", {
        count: mr.freshCount
      }) : or("skyblockGame:reachLogOpen");
      return (0, Nx.jsx)(Rx.d, {
        placement: "statBars",
        children: (0, Nx.jsxs)("button", {
          type: "button",
          className: Zx()("SkyblockReachLogButton", mr.freshCount > 0 && "HasNews", mr.pending && "Pending"),
          "aria-label": xr,
          title: xr,
          onClick: Wr.ask,
          children: [mr.news && (0, Nx.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${mr.newsToken}`), (0, Nx.jsx)("span", {
            className: Zx()("SkyblockReachLogIcon", mr.news && "Jump"),
            "aria-hidden": "true",
            children: (0, Nx.jsx)(Xx.b, {
              itemName: Nm,
              amount: 0
            })
          }, `icon:${mr.newsToken}`), mr.freshCount > 0 && (0, Nx.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: mr.freshCount
          })]
        })
      })
    }

    function ZZ(rr) {
      let {
        gift: Wr
      } = rr;
      return (0, Nx.jsx)("li", {
        className: Zx()("SkyblockRegularsGift", Wr.given && "Given"),
        children: Wr.text
      })
    }

    function dZ(rr) {
      let {
        regular: Wr
      } = rr;
      const {
        t: or
      } = (0, Ex.v)();
      return (0, Nx.jsxs)("li", {
        className: Zx()("SkyblockRegularsCard", Wr.tagged ? "Tagged" : "Untagged", Wr.resting && "Resting"),
        children: [(0, Nx.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, Nx.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: Wr.fishName,
            children: (0, Nx.jsx)(Xx.b, {
              itemName: Wr.itemName,
              amount: 0
            })
          }), (0, Nx.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, Nx.jsx)("h3", {
              children: Wr.name
            }), (0, Nx.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: Wr.fishName
            })]
          })]
        }), (0, Nx.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: Wr.line
        }), (0, Nx.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, Nx.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: Wr.size
          }), Wr.tagged && (0, Nx.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: Wr.resting ? or("skyblockGame:regularsResting") : Wr.meetings
          })]
        }), (0, Nx.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: Wr.chance
        }), (0, Nx.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: Wr.gifts.map((rr => (0, Nx.jsx)(ZZ, {
            gift: rr
          }, rr.text)))
        }), Wr.history.length > 0 && (0, Nx.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: Wr.history.map(((rr, Wr) => (0, Nx.jsx)("li", {
            children: rr
          }, Wr)))
        })]
      })
    }

    function RZ(rr) {
      let {
        controller: Wr,
        island: or
      } = rr;
      const {
        t: mr
      } = (0, Ex.v)(), xr = (0, Bx.i)(em, Wr.getSnapshot()), Vr = xr.islands.find((rr => rr.id === or));
      if (!xr.enabled || void 0 === Vr) return null;
      const Zr = mr("skyblockGame:regularsOpen");
      return (0, Nx.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": Zr,
        title: Zr,
        onClick: () => {
          Wr.openIsland(or)
        },
        children: [(0, Nx.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: mr("skyblockGame:regularsTitle")
        }), Vr.regulars.map((rr => (0, Nx.jsx)("span", {
          className: Zx()("SkyblockRegularsStripIcon", rr.tagged && "Tagged"),
          title: rr.name,
          children: (0, Nx.jsx)(Xx.b, {
            itemName: rr.itemName,
            amount: 0
          })
        }, rr.id)))]
      })
    }

    function gZ(rr) {
      var Wr;
      let {
        controller: or
      } = rr;
      const mr = (0, Bx.i)(em, or.getSnapshot()),
        {
          t: xr
        } = (0, Ex.v)(),
        Vr = Cx();
      if (!mr.enabled) return null;
      const Zr = null !== (Wr = mr.islands.find((rr => rr.id === mr.selected))) && void 0 !== Wr ? Wr : null;
      return (0, Nx.jsx)(Qx.c, {
        show: mr.open,
        close: or.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Nx.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: Vr,
          onKeyDown: ax,
          children: [(0, Nx.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, Nx.jsxs)("div", {
              children: [(0, Nx.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: xr("skyblockGame:regularsTitle")
              }), (0, Nx.jsx)("p", {
                children: xr("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, Nx.jsx)(Fx.k, {
              padIgnore: !0,
              onClick: or.dismiss
            })]
          }), (0, Nx.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: mr.islands.map((rr => {
              const Wr = rr.id === mr.selected;
              return (0, Nx.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": Wr,
                "data-pad-tab": !0,
                "data-pad-selected": Wr ? "true" : void 0,
                className: Zx()("SkyblockReachLogTab", `Island-${rr.id}`, Wr && "Selected", rr.charm.given && "GoldPage"),
                onClick: () => {
                  or.selectIsland(rr.id)
                },
                children: (0, Nx.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: rr.name
                })
              }, rr.id)
            }))
          }), (0, Nx.jsxs)("div", {
            className: Zx()("SkyblockRegularsPage", null !== Zr && `Island-${Zr.id}`),
            role: "tabpanel",
            children: [(0, Nx.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: xr("skyblockGame:regularsHow")
            }), null !== Zr && (0, Nx.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: Zr.regulars.map((rr => (0, Nx.jsx)(dZ, {
                regular: rr
              }, rr.id)))
            })]
          }), null !== Zr && (0, Nx.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, Nx.jsx)("span", {
              className: Zx()("SkyblockRegularsCharm", Zr.charm.given && "Given"),
              children: Zr.charm.text
            })
          })]
        })
      })
    }
    const XZ = [{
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
      nZ = Array.from({
        length: 6
      }, ((rr, Wr) => ({
        "--x": `${(88*(.618034*Wr%1)).toFixed(1)}%`,
        "--y": `${(10+37*Wr%70).toFixed(1)}%`,
        "--size": 7 + Wr % 3 * 3 + "rem",
        "--drift-x": 3 * (Wr % 3 - 1) + "rem",
        "--drift-y": 2 * (Wr % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + Wr % 4 * 3 + "s",
        "--delay": 2.5 * -Wr + "s"
      }))),
      SZ = Array.from({
        length: 14
      }, ((rr, Wr) => ({
        "--left": `${(3+94*((.618034*Wr+.3)%1)).toFixed(1)}%`,
        "--size": 4 + Wr % 4 * 2 + "px",
        "--sway": Wr % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*Wr%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*Wr%12).toFixed(2)}s`
      }))),
      EZ = (0, Fr.memo)((function(rr) {
        let {
          island: Wr
        } = rr;
        return (0, Nx.jsxs)("div", {
          className: Zx()("SkyblockReachLogDepths", null !== Wr && `Island-${Wr}`),
          "aria-hidden": "true",
          children: [XZ.map(((rr, Wr) => (0, Nx.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: rr
          }, `shaft${Wr}`))), nZ.map(((rr, Wr) => (0, Nx.jsx)("span", {
            className: Zx()("SkyblockReachLogMote", Wr % 2 === 1 && "Violet"),
            style: rr
          }, `mote${Wr}`))), SZ.map(((rr, Wr) => (0, Nx.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: rr
          }, `bubble${Wr}`)))]
        })
      })),
      BZ = 100;

    function NZ(rr) {
      let {
        view: Wr
      } = rr;
      const {
        t: or
      } = (0, Ex.v)();
      if (null === Wr || 0 === Wr.total) return null;
      const mr = BZ * Wr.aspect,
        xr = or("skyblockGame:hiddenWatersCount", {
          found: Wr.found,
          total: Wr.total
        });
      return (0, Nx.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${or("skyblockGame:hiddenWatersTitle")}: ${xr}`,
        children: [(0, Nx.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${mr}`,
          "aria-hidden": "true",
          children: [Wr.islands.map(((rr, Wr) => (0, Nx.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (rr.left + rr.width / 2) * BZ,
            cy: (rr.top + rr.height / 2) * mr,
            rx: rr.width / 2 * BZ,
            ry: rr.height / 2 * mr
          }, Wr))), Wr.pins.map(((rr, Wr) => (0, Nx.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: rr.left * BZ,
            cy: rr.top * mr,
            r: 13
          }, Wr)))]
        }), (0, Nx.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, Nx.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: or("skyblockGame:hiddenWatersTitle")
          }), (0, Nx.jsx)("span", {
            className: Wr.found === Wr.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: xr
          })]
        })]
      })
    }

    function UZ(rr) {
      let {
        view: Wr,
        island: or
      } = rr;
      const {
        t: mr
      } = (0, Ex.v)(), xr = null === Wr || void 0 === Wr ? void 0 : Wr.glimpses.get(or);
      return void 0 === xr || 0 === xr.length ? null : (0, Nx.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, Nx.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: mr("skyblockGame:hiddenWatersGlimpsed")
        }), (0, Nx.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: xr.map((rr => (0, Nx.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, Nx.jsx)(Xx.b, {
              itemName: rr,
              amount: 0
            })
          }, rr)))
        })]
      })
    }
    const zZ = ["Bronze", "Silver", "Gold"],
      DZ = [{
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
      pZ = DZ.slice(0, 2);

    function KZ(rr) {
      return rr ? DZ : pZ
    }

    function LZ(rr) {
      let {
        fish: Wr,
        letGoShown: or
      } = rr;
      const {
        t: mr
      } = (0, Ex.v)();
      return (0, Nx.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [zZ.map(((rr, or) => {
          const xr = or < Wr.marks;
          return (0, Nx.jsx)("span", {
            className: Zx()("SkyblockReachLogPip", rr, xr && "Earned", xr && Wr.fresh && or === Wr.marks - 1 && "Newest"),
            title: mr(Bm[or])
          }, rr)
        })), (0, Nx.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), KZ(or).map(((rr, or) => (0, Nx.jsx)("span", {
          className: Zx()("SkyblockReachLogRibbon", rr.className, !0 === Wr.ribbons[or] && "Earned"),
          title: mr(rr.titleKey)
        }, rr.className)))]
      })
    }

    function lZ(rr) {
      let {
        letGoShown: Wr,
        haloShown: or
      } = rr;
      const {
        t: mr
      } = (0, Ex.v)();
      return (0, Nx.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, Nx.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: mr("skyblockGame:reachLogMarks"),
          children: [(0, Nx.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), mr("skyblockGame:reachLogLegendMarks")]
        }), KZ(Wr).map((rr => (0, Nx.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: mr(rr.titleKey),
          children: [(0, Nx.jsx)("span", {
            className: Zx()("SkyblockReachLogRibbon", rr.className, "Earned")
          }), mr(rr.legendKey)]
        }, rr.className))), (0, Nx.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: mr("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, Nx.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), mr("skyblockGame:reachLogLegendGlimmer")]
        }), or && (0, Nx.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: mr("skyblockGame:reachLogHaloTitle"),
          children: [(0, Nx.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), mr("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function QZ(rr) {
      let {
        returner: Wr
      } = rr;
      return (0, Nx.jsxs)("div", {
        className: Zx()("SkyblockReachLogReturner", Wr.back && "Back"),
        children: [(0, Nx.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, Nx.jsx)(Xx.b, {
            itemName: Wr.itemName,
            amount: 0
          })
        }), (0, Nx.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: Wr.line
        })]
      })
    }

    function FZ(rr) {
      let {
        fish: Wr,
        letGoShown: or
      } = rr;
      const {
        t: mr
      } = (0, Ex.v)();
      return (0, Nx.jsxs)("li", {
        className: Zx()("SkyblockReachLogCard", Wr.caught ? "Caught" : "Unknown", Wr.marks >= 3 && "GoldCard", Wr.fresh && "Fresh", Wr.visitor && "Visitor"),
        children: [Wr.visitor && (0, Nx.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: mr("skyblockGame:reachLogVisitor")
        }), Wr.fresh && Array.from({
          length: 4
        }, ((rr, Wr) => (0, Nx.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, Wr))), (0, Nx.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [Wr.halo && (0, Nx.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: mr("skyblockGame:reachLogHaloTitle")
          }), (0, Nx.jsx)(Xx.b, {
            itemName: Wr.itemName,
            amount: 0
          }), Wr.glimmer && (0, Nx.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: mr("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, Nx.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: Wr.name
        }), (0, Nx.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: Wr.chance
        }), (0, Nx.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: Wr.best
        }), (0, Nx.jsx)(LZ, {
          fish: Wr,
          letGoShown: or
        })]
      })
    }

    function aZ(rr) {
      let {
        page: Wr,
        letGoShown: or,
        hiddenWaters: mr
      } = rr;
      const {
        t: xr
      } = (0, Ex.v)();
      return Wr.awake ? (0, Nx.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: Wr.fish.map((rr => (0, Nx.jsx)(FZ, {
          fish: rr,
          letGoShown: or
        }, rr.itemName)))
      }) : (0, Nx.jsxs)(Nx.Fragment, {
        children: [(0, Nx.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: xr("skyblockGame:reachLogAsleep")
        }), (0, Nx.jsx)(UZ, {
          view: mr,
          island: Wr.id
        })]
      })
    }

    function CZ(rr) {
      var Wr, or;
      let {
        controller: mr,
        regulars: xr,
        hiddenWaters: Vr
      } = rr;
      const Zr = (0, Bx.i)(Em, mr.getSnapshot()),
        dr = function(rr) {
          return (0, Bx.i)(Hm, rr.getSnapshot())
        }(Vr),
        Rr = (0, Bx.i)(em, xr.getSnapshot()),
        {
          t: gr
        } = (0, Ex.v)(),
        Xr = Cx();
      if (!Zr.enabled) return null;
      const nr = null !== (Wr = Zr.pages.find((rr => rr.id === Zr.selected))) && void 0 !== Wr ? Wr : null;
      return (0, Nx.jsx)(Qx.c, {
        show: Zr.open,
        close: mr.dismiss,
        togglePointerLock: !1,
        className: Zx()("SkyblockSkillsOverlay", Rr.open && "SkyblockReachLogUnderLedger"),
        children: (0, Nx.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: Xr,
          onKeyDown: ax,
          children: [(0, Nx.jsx)(EZ, {
            island: null !== (or = null === nr || void 0 === nr ? void 0 : nr.id) && void 0 !== or ? or : null
          }), (0, Nx.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, Nx.jsxs)("div", {
              children: [(0, Nx.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: gr("skyblockGame:reachLogTitle")
              }), (0, Nx.jsx)("p", {
                children: gr("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, Nx.jsx)(NZ, {
              view: dr
            }), (0, Nx.jsx)(Fx.k, {
              padIgnore: !0,
              onClick: mr.dismiss
            })]
          }), (0, Nx.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: Zr.pages.map((rr => {
              const Wr = rr.id === Zr.selected,
                or = rr.fish.some((rr => rr.fresh));
              return (0, Nx.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": Wr,
                "data-pad-tab": !0,
                "data-pad-selected": Wr ? "true" : void 0,
                className: Zx()("SkyblockReachLogTab", `Island-${rr.id}`, Wr && "Selected", !rr.awake && "Asleep", rr.gold && "GoldPage", or && "HasNews"),
                onClick: () => {
                  mr.selectPage(rr.id)
                },
                children: [(0, Nx.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: rr.name
                }), rr.awake && (0, Nx.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: gr("skyblockGame:reachLogCaughtCount", {
                    caught: rr.caught,
                    total: rr.total
                  })
                })]
              }, rr.id)
            }))
          }), (0, Nx.jsxs)("div", {
            className: Zx()("SkyblockReachLogPage", null !== nr && `Island-${nr.id}`),
            role: "tabpanel",
            children: [null !== nr && (0, Nx.jsx)(aZ, {
              page: nr,
              letGoShown: Zr.letGoShown,
              hiddenWaters: dr
            }), !0 === (null === nr || void 0 === nr ? void 0 : nr.awake) && null !== nr.returner && (0, Nx.jsx)(QZ, {
              returner: nr.returner
            }), !0 === (null === nr || void 0 === nr ? void 0 : nr.awake) && (0, Nx.jsx)(RZ, {
              controller: xr,
              island: nr.id
            })]
          }), (0, Nx.jsx)("footer", {
            className: Zx()("SkyblockReachLogFooter", null !== nr && `Island-${nr.id}`, !0 === (null === nr || void 0 === nr ? void 0 : nr.gold) && "GoldPage"),
            children: !0 === (null === nr || void 0 === nr ? void 0 : nr.gold) ? (0, Nx.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: gr("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, Nx.jsxs)(Nx.Fragment, {
              children: [(0, Nx.jsx)(lZ, {
                letGoShown: Zr.letGoShown,
                haloShown: !0 === (null === nr || void 0 === nr ? void 0 : nr.fish.some((rr => rr.halo)))
              }), (0, Nx.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: gr("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var AZ = or(7050);

    function fZ(rr) {
      let {
        conversation: Wr,
        completedLabel: or
      } = rr;
      return (0, Nx.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, Nx.jsxs)("header", {
          children: [(0, Nx.jsx)("h3", {
            children: Wr.questName
          }), Wr.completed && (0, Nx.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: or
          })]
        }), Wr.lines.map((rr => (0, Nx.jsx)(AZ.c, {
          display: rr.display
        }, rr.key)))]
      })
    }

    function wZ(rr) {
      let {
        controller: Wr
      } = rr;
      const {
        t: or
      } = (0, Ex.v)(), mr = (0, Bx.i)(Tm, Wr.getSnapshot()), xr = Cx();
      if (!mr.enabled) return null;
      const Vr = !mr.loading && 0 === mr.conversations.length;
      return (0, Nx.jsx)(Qx.c, {
        show: mr.open,
        close: Wr.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Nx.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: xr,
          onKeyDown: ax,
          children: [(0, Nx.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Nx.jsxs)("div", {
              children: [(0, Nx.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: or("skyblockDialogue:title")
              }), (0, Nx.jsx)("p", {
                children: or("skyblockDialogue:intro")
              })]
            }), (0, Nx.jsx)(Fx.k, {
              padIgnore: !0,
              onClick: Wr.dismiss
            })]
          }), (0, Nx.jsxs)("div", {
            className: Zx()("SkyblockDialogueBody", {
              SingleColumn: null !== mr.questFocus || 0 === mr.characters.length
            }),
            children: [null === mr.questFocus && mr.characters.length > 0 && (0, Nx.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: mr.characters.map((rr => (0, Nx.jsx)(Fx.e, {
                className: Zx()("SkyblockDialogueCharacter", {
                  Selected: rr.selected
                }),
                onClick: () => {
                  Wr.selectCharacter(rr.id)
                },
                children: (0, Nx.jsx)(nx.d, {
                  text: rr.styling
                })
              }, rr.id)))
            }), (0, Nx.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== mr.questFocus && (0, Nx.jsx)(Fx.e, {
                className: "SkyblockDialogueBack",
                onClick: Wr.showCharacters,
                children: or("skyblockDialogue:allCharacters")
              }), mr.loading && (0, Nx.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: or("skyblockDialogue:loading")
              }), Vr && (0, Nx.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: or(null === mr.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), mr.conversations.map((rr => (0, Nx.jsx)(fZ, {
                conversation: rr,
                completedLabel: mr.completedLabel
              }, rr.questId)))]
            })]
          })]
        })
      })
    }

    function OZ(rr) {
      let {
        controller: Wr
      } = rr;
      const or = (0, Bx.i)(Pm, Wr.getSnapshot()),
        {
          t: mr
        } = (0, Ex.v)(),
        xr = Cx();
      return or.enabled ? (0, Nx.jsx)(Qx.c, {
        show: or.open,
        close: Wr.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Nx.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: xr,
          onKeyDown: ax,
          children: [(0, Nx.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Nx.jsxs)("div", {
              children: [(0, Nx.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: mr("skyblockGame:autographBook")
              }), (0, Nx.jsx)("p", {
                children: mr("skyblockGame:autographBookIntro")
              })]
            }), (0, Nx.jsx)(Fx.k, {
              padIgnore: !0,
              onClick: Wr.dismiss
            })]
          }), (0, Nx.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, Nx.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, Nx.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, Nx.jsx)("strong", {
                  children: or.total
                }), (0, Nx.jsx)("span", {
                  children: mr("skyblockGame:autographTotal")
                })]
              }), (0, Nx.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, Nx.jsx)("strong", {
                  children: or.rankTotal
                }), (0, Nx.jsx)("span", {
                  children: mr("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === or.entries.length ? (0, Nx.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: mr("skyblockGame:autographBookEmpty")
            }) : (0, Nx.jsx)("ul", {
              className: "SkyblockAutographList",
              children: or.entries.map((rr => (0, Nx.jsxs)("li", {
                className: Zx()("SkyblockAutograph", {
                  Ranked: null !== rr.rank
                }),
                style: null === rr.rank ? void 0 : {
                  color: rr.rank.colour
                },
                children: [null !== rr.rank && (0, Nx.jsx)(ux.e, {
                  className: "SkyblockAutographRankIcon",
                  name: rr.rank.icon,
                  kit: (0, ux.g)(rr.rank.icon)
                }), (0, Nx.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, Nx.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: rr.name
                  }), (0, Nx.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== rr.rank && (0, Nx.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: rr.rank.label
                    }), (0, Nx.jsx)("span", {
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
    const kZ = (0, Fr.memo)((function(rr) {
        let {
          controller: Wr
        } = rr;
        return (0, Nx.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: Wr.display.mountWaypoint,
          children: [(0, Nx.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, Nx.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, Nx.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, Nx.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, Nx.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, Nx.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      hZ = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function cZ(rr) {
      return "next" === rr.phase ? "\u2192" : hZ[rr.kind]
    }
    const bZ = (0, Fr.memo)((function(rr) {
      let {
        controller: Wr,
        display: or
      } = rr;
      const mr = (0, Bx.i)(YW, Wr.getNotificationSnapshot()),
        [xr, Vr] = (0, Fr.useState)(!1);
      return (0, Bx.e)("qteStateUpdated", (rr => {
        Vr(rr.isActive)
      })), (0, Nx.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (xr ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [mr && (0, Nx.jsxs)("div", {
          className: `SkyblockQuestNotification ${mr.kind} ${mr.phase}`,
          style: {
            "--quest-notification-duration": `${mr.durationMs}ms`,
            ...mr.accent && {
              "--quest-notification-accent": mr.accent
            }
          },
          children: [(0, Nx.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (mr.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, Nx.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: cZ(mr)
            }), mr.iconItem && (0, Nx.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, Nx.jsx)(Xx.b, {
                itemName: mr.iconItem,
                amount: 0
              })
            })]
          }), (0, Nx.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, Nx.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: mr.title
            }), (0, Nx.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, Nx.jsx)(ex.b, {
                text: mr.name
              })
            }), mr.description && (0, Nx.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, Nx.jsx)(ex.b, {
                text: mr.description
              })
            }), mr.reward && (0, Nx.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, Nx.jsx)(ex.b, {
                text: mr.reward
              })
            })]
          })]
        }, mr.token), (null === mr || void 0 === mr ? void 0 : mr.waypointNameKey) && (0, Nx.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": mr.waypointNameKey,
          "data-notification-token": mr.token,
          ref: or.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${mr.token}`)]
      })
    }));

    function GZ(rr) {
      const Wr = parseInt(rr.replace("#", ""), 16);
      return `${Wr>>16&255}, ${Wr>>8&255}, ${255&Wr}`
    }
    const tZ = (0, Fr.memo)((function(rr) {
      let {
        controller: Wr
      } = rr;
      const {
        t: or
      } = (0, Ex.v)(), mr = (0, Bx.i)(Lo, Wr.getSnapshot());
      if (!mr) return null;
      const xr = "arrival" === mr.phase;
      return (0, Nx.jsxs)("div", {
        className: Zx()("SkyblockPortalTransit", {
          Departure: !xr,
          Arrival: xr
        }),
        style: {
          "--portal-rgb": GZ(mr.colour),
          "--portal-duration": `${mr.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Nx.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, Nx.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            Wr.finishArrival(mr.token)
          }
        }), (0, Nx.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, Nx.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !xr && (0, Nx.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: or("skyblockGame:portalTransitHeading")
          }), (0, Nx.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: or(mr.zoneNameKey)
          })]
        })]
      }, mr.token)
    }));

    function eZ() {
      const rr = document.querySelector(".SkyblockHudCoins"),
        Wr = null === rr || void 0 === rr ? void 0 : rr.getBoundingClientRect();
      return Wr && Wr.width > 0 ? {
        x: Wr.left + Math.min(Wr.width, 24) / 2,
        y: Wr.top + Wr.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function IZ(rr) {
      return {
        x: rr.left + rr.width / 2,
        y: rr.top + rr.height / 2
      }
    }

    function vZ() {
      var rr;
      const Wr = null === (rr = document.querySelector(".HotBar")) || void 0 === rr ? void 0 : rr.getBoundingClientRect();
      return Wr && Wr.width > 0 ? IZ(Wr) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function MZ(rr) {
      let {
        items: Wr,
        origins: or,
        target: mr
      } = rr;
      return (0, Nx.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: Wr.map(((rr, Wr) => {
          const xr = or[Wr];
          return (0, Nx.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${xr.x}px`,
              top: `${xr.y}px`,
              "--item-dx": mr.x - xr.x + "px",
              "--item-dy": mr.y - xr.y + "px",
              "--item-delay": 2e3 + 160 * Wr + "ms",
              "--item-flight": "700ms"
            },
            children: (0, Nx.jsx)(Xx.b, {
              itemName: rr.dailyRewardItemName,
              amount: 0
            })
          }, rr.dailyRewardItemName)
        }))
      })
    }

    function JZ(rr, Wr) {
      const or = -Math.PI / 2 + 1.25 * (rr / (Wr - 1) * 2 - 1),
        mr = 70 + rr % 3 * 22;
      return {
        x: Math.cos(or) * mr,
        y: Math.sin(or) * mr * .7
      }
    }

    function qZ(rr) {
      let {
        origin: Wr,
        target: or,
        count: mr
      } = rr;
      const xr = [];
      for (let Vr = 0; Vr < mr; Vr++) {
        const rr = JZ(Vr, mr);
        xr.push((0, Nx.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${Wr.x}px`,
            top: `${Wr.y}px`,
            "--coin-bx": `${rr.x}px`,
            "--coin-by": `${rr.y}px`,
            "--coin-dx": or.x - Wr.x + "px",
            "--coin-dy": or.y - Wr.y + "px",
            "--coin-delay": `${fo(Vr,mr)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, Nx.jsx)(Xx.b, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, Vr))
      }
      return (0, Nx.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: xr
      })
    }

    function HZ(rr) {
      let {
        day: Wr
      } = rr;
      const or = ar[Wr - 1];
      return (0, Nx.jsxs)(Nx.Fragment, {
        children: [(0, Nx.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, Nx.jsx)(Xx.b, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, Sx.f)(or.dailyRewardCoins)]
        }), or.dailyRewardItems.map((rr => (0, Nx.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, Nx.jsx)(Xx.b, {
            itemName: rr.dailyRewardItemName,
            amount: 0
          }), "\xd7", rr.dailyRewardItemAmount]
        }, rr.dailyRewardItemName)))]
      })
    }

    function uZ(rr) {
      let {
        day: Wr
      } = rr;
      const or = Ar(Wr);
      return (0, Nx.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: ar.map(((rr, mr) => {
          const xr = mr + 1;
          return (0, Nx.jsxs)("li", {
            className: Zx()("SkyblockDailyRewardTile", {
              Claimed: xr < Wr && xr !== or,
              Today: xr === Wr,
              Tomorrow: xr === or,
              Jackpot: xr === Cr
            }),
            children: [(0, Nx.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: xr
            }), (0, Nx.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, Nx.jsx)(Xx.b, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, Sx.f)(rr.dailyRewardCoins)]
            }), rr.dailyRewardItems.map((rr => (0, Nx.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, Nx.jsx)(Xx.b, {
                itemName: rr.dailyRewardItemName,
                amount: 0
              }), "\xd7", rr.dailyRewardItemAmount]
            }, rr.dailyRewardItemName)))]
          }, xr)
        }))
      })
    }

    function TZ(rr) {
      let {
        view: Wr
      } = rr;
      const {
        t: or
      } = (0, Ex.v)(), mr = (0, Fr.useRef)(null), xr = (0, Fr.useRef)(null), [Vr, Zr] = (0, Fr.useState)(null);
      (0, Fr.useLayoutEffect)((() => {
        var rr;
        const Wr = null === (rr = mr.current) || void 0 === rr ? void 0 : rr.getBoundingClientRect();
        if (Wr) {
          var or, Vr;
          const rr = Array.from(null !== (or = null === (Vr = xr.current) || void 0 === Vr ? void 0 : Vr.children) && void 0 !== or ? or : [], (rr => IZ(rr.getBoundingClientRect())));
          Zr({
            origin: IZ(Wr),
            target: eZ(),
            itemOrigins: rr,
            itemTarget: vZ()
          })
        }
      }), []);
      const dr = Ar(Wr.day),
        Rr = function(rr, Wr) {
          const [or, mr] = (0, Fr.useState)((() => (0, hW.e)() ? rr : 0));
          return (0, Fr.useEffect)((() => {
            if ((0, hW.e)()) return;
            const or = performance.now();
            let xr = 0;
            const Vr = Zr => {
              const dr = Math.min(Math.max((Zr - or) / Wr, 0), 1);
              mr(Math.round(rr * (1 - (1 - dr) ** 3))), dr < 1 && (xr = requestAnimationFrame(Vr))
            };
            return xr = requestAnimationFrame(Vr), () => {
              cancelAnimationFrame(xr)
            }
          }), [rr, Wr]), or
        }(Wr.coins, 450);
      return (0, Nx.jsxs)("div", {
        className: Zx()("SkyblockDailyReward", {
          Jackpot: Wr.day === Cr
        }),
        style: {
          "--daily-duration": `${Wr.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Nx.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, Nx.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, Nx.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, Nx.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: or("skyblockGame:dailyRewardTitle")
            }), (0, Nx.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: or("skyblockGame:dailyRewardDay", {
                day: String(Wr.day)
              })
            })]
          }), (0, Nx.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: mr,
            children: [(0, Nx.jsx)(Xx.b, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, Nx.jsxs)("span", {
              children: ["+", (0, Sx.f)(Rr)]
            })]
          }), Wr.items.length > 0 && (0, Nx.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: xr,
            children: Wr.items.map((rr => (0, Nx.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, Nx.jsx)(Xx.b, {
                itemName: rr.dailyRewardItemName,
                amount: 0
              }), "\xd7", rr.dailyRewardItemAmount]
            }, rr.dailyRewardItemName)))
          }), (0, Nx.jsx)(uZ, {
            day: Wr.day
          }), (0, Nx.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [or("skyblockGame:dailyRewardComeBack"), (0, Nx.jsx)(HZ, {
              day: dr
            })]
          })]
        }), null !== Vr && (0, Nx.jsx)(qZ, {
          origin: Vr.origin,
          target: Vr.target,
          count: Wr.flyingCoins
        }), null !== Vr && Vr.itemOrigins.length === Wr.items.length && (0, Nx.jsx)(MZ, {
          items: Wr.items,
          origins: Vr.itemOrigins,
          target: Vr.itemTarget
        })]
      })
    }
    const YZ = (0, Fr.memo)((function(rr) {
        let {
          controller: Wr
        } = rr;
        const or = (0, Bx.i)(ao, Wr.getSnapshot());
        return or ? (0, Nx.jsx)(TZ, {
          view: or
        }, or.token) : null
      })),
      sZ = "Gold Coin";

    function yZ(rr) {
      return 650 + 220 * rr
    }

    function iZ(rr) {
      return {
        "--letter-delay": `${yZ(rr)}ms`,
        "--letter-land": `${yZ(rr)+300}ms`
      }
    }

    function PZ(rr) {
      let {
        letterCount: Wr
      } = rr;
      return (0, Nx.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, Nx.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, Nx.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, Nx.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: Wr
        }, ((rr, Wr) => (0, Nx.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: iZ(Wr),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, Wr)))]
      })
    }

    function jZ(rr) {
      var Wr, or, mr;
      let {
        letter: xr,
        index: Vr
      } = rr;
      const {
        t: Zr
      } = (0, Ex.v)(), dr = null !== (Wr = null === (or = xr.items[0]) || void 0 === or ? void 0 : or.itemName) && void 0 !== Wr ? Wr : sZ;
      return (0, Nx.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: iZ(Vr),
        children: [(0, Nx.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, Nx.jsx)(Xx.b, {
            itemName: dr,
            amount: 0
          })
        }), (0, Nx.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: Zr(xr.reasonKey, null !== (mr = xr.reasonParams) && void 0 !== mr ? mr : void 0)
        }), (0, Nx.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [xr.coins > 0 && (0, Nx.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, Nx.jsx)(Xx.b, {
              itemName: sZ,
              amount: 0
            }), "+", (0, Sx.f)(xr.coins)]
          }), xr.items.map(((rr, Wr) => (0, Nx.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, Nx.jsx)(Xx.b, {
              itemName: rr.itemName,
              amount: 0
            }), rr.label, " \xd7", rr.amount]
          }, Wr)))]
        })]
      })
    }

    function rd(rr) {
      let {
        view: Wr
      } = rr;
      const {
        t: or
      } = (0, Ex.v)();
      return (0, Nx.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${Wr.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${yZ(Wr.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, Nx.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, Nx.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, Nx.jsx)(PZ, {
              letterCount: Wr.letters.length
            }), (0, Nx.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: or("skyblockGame:mailboxTitle")
            })]
          }), (0, Nx.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: Wr.letters.map(((rr, Wr) => (0, Nx.jsx)(jZ, {
              letter: rr,
              index: Wr
            }, Wr)))
          }), Wr.more > 0 && (0, Nx.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: or("skyblockGame:mailboxMore", {
              count: String(Wr.more)
            })
          })]
        })
      })
    }
    const Wd = (0, Fr.memo)((function(rr) {
      let {
        controller: Wr
      } = rr;
      const or = (0, Bx.i)(Oo, Wr.getSnapshot());
      return or ? (0, Nx.jsx)(rd, {
        view: or
      }, or.token) : null
    }));

    function od(rr) {
      let {
        controller: Wr
      } = rr;
      const {
        t: or
      } = (0, Ex.v)(), mr = (0, Bx.i)(Lm, Wr.getSnapshot());
      if (null === mr) return null;
      const xr = mr.fullSet ? "empty" === mr.fuelState ? {
        text: or("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: or("skyblockGame:magmawardHudFullSet", {
          worn: String(mr.wornCount)
        }),
        tone: "partial"
      };
      return (0, Nx.jsx)(Rx.d, {
        placement: "statBars",
        children: (0, Nx.jsxs)("div", {
          className: Zx()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${mr.fuelState}`, {
            "SkyblockMagmawardHud-partial": !mr.fullSet,
            "SkyblockMagmawardHud-armed": mr.fullSet && "empty" !== mr.fuelState
          }),
          children: [null !== mr.flare && (0, Nx.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${mr.flare}`
          }, `flare:${mr.flareToken}`), (0, Nx.jsx)("div", {
            className: Zx()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: mr.setLit
            }),
            children: mr.pieces.map(((rr, Wr) => (0, Nx.jsx)("div", {
              className: Zx()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: rr.worn,
                SkyblockMagmawardPieceJustWorn: rr.justWorn
              }),
              children: (0, Nx.jsx)(Xx.b, {
                itemName: rr.itemName,
                amount: 0
              })
            }, `${Wr}:${rr.wornToken}`)))
          }, `pieces:${mr.setLitToken}`), (0, Nx.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, Nx.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, Nx.jsxs)("div", {
              className: Zx()("SkyblockMagmawardFuelCounter", mr.pulse && `SkyblockMagmawardFuelCounter-${mr.pulse}`),
              children: [(0, Nx.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, Nx.jsx)(Xx.b, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, Nx.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: mr.fuel
              })]
            }, `counter:${mr.pulseToken}`), "burn" === mr.pulse && (0, Nx.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${mr.pulseToken}`)]
          }), xr && (0, Nx.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${xr.tone} SmallTextBold`,
            children: xr.text
          })]
        })
      })
    }

    function md(rr) {
      let {
        controller: Wr
      } = rr;
      const {
        t: or,
        selectedLanguage: mr
      } = (0, Ex.v)(), xr = (0, Bx.i)(Qm, Wr.getSnapshot());
      return null === xr ? null : (0, Nx.jsx)(Rx.d, {
        placement: "statBars",
        children: (0, Nx.jsxs)("div", {
          className: Zx()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: xr.inRange
          }),
          style: {
            "--glowtide-colour": xr.colour
          },
          "aria-label": or("skyblockGame:glowtideChipLabel"),
          children: [(0, Nx.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), xr.inRange ? (0, Nx.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: or("skyblockGame:glowtideChipInRange")
          }, `call:${xr.inRangeToken}`) : (0, Nx.jsxs)(Nx.Fragment, {
            children: [(0, Nx.jsx)("div", {
              ref: Wr.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, Nx.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: or("skyblockGame:waypointDistance", {
                QS: Lr(xr.QS, mr.code)
              })
            })]
          })]
        })
      })
    }

    function xd(rr) {
      let {
        controller: Wr
      } = rr;
      const {
        t: or
      } = (0, Ex.v)(), mr = (0, Bx.i)(am, Wr.getSnapshot());
      return null === mr ? null : (0, Nx.jsx)(Rx.d, {
        placement: "statBars",
        children: (0, Nx.jsxs)("div", {
          className: Zx()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: mr.full
          }),
          "aria-label": or("skyblockGame:glowMeterLabel", {
            fill: String(mr.fill),
            capacity: String(mr.capacity)
          }),
          children: [mr.burst && (0, Nx.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${mr.burstToken}`), (0, Nx.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, Nx.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${mr.ratio})`
              }
            }), mr.gained && (0, Nx.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${mr.gainToken}`), mr.full && Array.from({
              length: 5
            }, ((rr, Wr) => (0, Nx.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, Wr)))]
          }), mr.full && mr.rares.map((rr => (0, Nx.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, Nx.jsx)(Xx.b, {
              itemName: rr,
              amount: 0
            })
          }, rr))), mr.ready && (0, Nx.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, Nx.jsx)("span", {
              children: or("skyblockGame:glowMeterReady")
            })
          }, `ready:${mr.fullToken}`)]
        })
      })
    }

    function Vd(rr) {
      let {
        controller: Wr
      } = rr;
      const {
        t: or
      } = (0, Ex.v)(), mr = (0, Bx.i)(Am, Wr.getSnapshot());
      if (null === mr) return null;
      const xr = "waiting" === mr.phase,
        Vr = {
          animationDuration: `${mr.waitMs}ms`,
          animationDelay: -mr.elapsedMs + "ms"
        },
        Zr = xr ? void 0 : {
          animationDuration: `${mr.waitMs}ms`
        };
      return (0, Nx.jsxs)("div", {
        className: xr ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [xr && (0, Nx.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((rr, Wr) => (0, Nx.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, Wr))), (0, Nx.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: Vr
          }), (0, Nx.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, Nx.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, Nx.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: Vr
            })]
          }), (0, Nx.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, Nx.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: Zr,
          children: or(mr.line)
        }, mr.lineIndex)]
      }, mr.token)
    }

    function Zd(rr) {
      let {
        chart: Wr,
        showHere: or,
        className: mr
      } = rr;
      return (0, Nx.jsx)("div", {
        className: Zx()("SkyblockTideChartGrid", mr, null !== Wr.pictureName && "Complete"),
        "aria-hidden": "true",
        children: Wr.cells.map(((rr, mr) => {
          const xr = 0 !== (Wr.pulseCells & 1 << mr),
            Vr = Wr.castCell === mr;
          return (0, Nx.jsx)("span", {
            className: Zx()("SkyblockTideChartCell", `Cell-${rr}`, xr && "Pulse", Vr && "Cast", or && Wr.hereCell === mr && "Here")
          }, `${mr}:${xr?`p${Wr.pulseToken}`:""}:${Vr?`c${Wr.castToken}`:""}`)
        }))
      })
    }

    function dd(rr) {
      let {
        controller: Wr
      } = rr;
      const or = (0, Bx.i)(wm, Wr.getSnapshot()),
        {
          t: mr
        } = (0, Ex.v)(),
        xr = or.chip;
      if (!or.enabled || null === xr) return null;
      const Vr = mr("skyblockGame:tideChartsChipLabel", {
        island: xr.islandName,
        lit: String(xr.lit),
        ink: String(xr.ink)
      });
      return (0, Nx.jsx)(Rx.d, {
        placement: "statBars",
        children: (0, Nx.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: Zx()("SkyblockTideChartsChip", or.open && "Open", null !== xr.pictureName && "Complete"),
          "aria-label": Vr,
          title: Vr,
          onMouseDown: rr => {
            rr.preventDefault()
          },
          onClick: Wr.toggle,
          children: [(0, Nx.jsx)(Zd, {
            chart: xr,
            showHere: !1,
            className: "Mini"
          }), (0, Nx.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [xr.lit, "/", xr.ink]
          })]
        })
      })
    }

    function Rd(rr) {
      let {
        controller: Wr
      } = rr;
      const or = (0, Bx.i)(wm, Wr.getSnapshot()),
        {
          t: mr
        } = (0, Ex.v)(),
        xr = Cx(),
        Vr = or.card;
      return or.enabled && null !== Vr ? (0, Nx.jsx)(Qx.c, {
        show: or.open,
        close: Wr.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Nx.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: xr,
          onKeyDown: ax,
          children: [(0, Nx.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, Nx.jsxs)("div", {
              children: [(0, Nx.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: mr("skyblockGame:tideChartsTitle")
              }), (0, Nx.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: mr("skyblockGame:tideChartsIntro")
              })]
            }), (0, Nx.jsx)(Fx.k, {
              padIgnore: !0,
              ariaLabel: mr("skyblockGame:tideChartsClose"),
              onClick: Wr.dismiss
            })]
          }), or.tabs.length > 1 && (0, Nx.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": mr("skyblockGame:tideChartsIslands"),
            children: or.tabs.map((rr => (0, Nx.jsx)("button", {
              type: "button",
              className: Zx()("SkyblockTideChartsTab", rr.selected && "Selected"),
              "aria-pressed": rr.selected,
              onClick: () => {
                Wr.OE(rr.island)
              },
              children: rr.name
            }, rr.island)))
          }), (0, Nx.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, Nx.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": Vr.gridLabel,
              children: (0, Nx.jsx)(Zd, {
                chart: Vr,
                showHere: !0,
                className: "Large"
              })
            }), (0, Nx.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, Nx.jsx)("h3", {
                children: Vr.islandName
              }), (0, Nx.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: Vr.litText
              }), null === Vr.pictureName ? (0, Nx.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: mr("skyblockGame:tideChartsPictureHidden")
              }) : (0, Nx.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: mr("skyblockGame:tideChartsPictureRevealed", {
                  picture: Vr.pictureName
                })
              }, Vr.pictureName), (0, Nx.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, Nx.jsxs)("li", {
                  children: [(0, Nx.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), mr("skyblockGame:tideChartsLegendLit")]
                }), (0, Nx.jsxs)("li", {
                  children: [(0, Nx.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), mr("skyblockGame:tideChartsLegendClear")]
                }), null !== Vr.hereCell && (0, Nx.jsxs)("li", {
                  children: [(0, Nx.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), mr("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, Nx.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, Nx.jsx)("span", {
                  children: or.turnsText
                }), (0, Nx.jsx)("span", {
                  children: or.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function gd(rr) {
      var Wr;
      let {
        controller: or
      } = rr;
      const {
        selectedLanguage: mr
      } = (0, Ex.v)(), xr = mr.code;
      (0, Fr.useEffect)((() => {
        or.setTranslator(((rr, Wr) => (0, Ex.s)(xr, rr, Wr)), xr, ((rr, Wr) => (0, Ex.p)(xr, rr, Wr)))
      }), [or, xr]);
      const Vr = (0, Bx.i)(Xr, or.map.getSnapshot()),
        {
          openInGameMenuName: Zr
        } = (0, dx.s)(["openInGameMenuName"]);
      return (0, Nx.jsxs)(Nx.Fragment, {
        children: [(0, Nx.jsx)(bZ, {
          controller: or.quests,
          display: or.navigation.display
        }), Vr.enabled && !Zr && (0, Nx.jsx)(bx, {
          controller: or.navigation
        }), (0, Nx.jsx)(Ux, {
          controller: or,
          minimap: Vr.enabled && (null === (Wr = Vr.presentation) || void 0 === Wr ? void 0 : Wr.minimap) && (0, Nx.jsx)(cx, {
            view: Vr.presentation.minimap,
            navigation: or.navigation,
            controller: or.map
          }),
          children: (0, Nx.jsx)(Hx, {
            controller: or.quests,
            surface: "hud"
          })
        }), (0, Nx.jsx)(kZ, {
          controller: or.navigation
        }), (0, Nx.jsx)(tZ, {
          controller: or.portalTransit
        }), (0, Nx.jsx)(YZ, {
          controller: or.dailyReward
        }), (0, Nx.jsx)(Wd, {
          controller: or.mailbox
        }), (0, Nx.jsx)(od, {
          controller: or.magmaward
        }), (0, Nx.jsx)(md, {
          controller: or.glowtide
        }), (0, Nx.jsx)(YV, {
          controller: or.passage
        }), (0, Nx.jsx)(dd, {
          controller: or.tideCharts
        }), (0, Nx.jsx)(xd, {
          controller: or.glowMeter
        }), (0, Nx.jsx)(VZ, {
          controller: or.reachLog
        }), (0, Nx.jsx)(Vd, {
          controller: or.hushWait
        }), (0, Nx.jsx)(WZ, {
          controller: or.lampLight
        }), (0, Nx.jsx)(Gx, {
          controller: or.skills,
          surface: "hud"
        })]
      })
    }

    function Xd(rr) {
      let {
        controller: Wr
      } = rr;
      return (0, Nx.jsxs)(Nx.Fragment, {
        children: [(0, Nx.jsx)(hx, {
          controller: Wr.map,
          navigation: Wr.navigation
        }), (0, Nx.jsx)(Gx, {
          controller: Wr.skills,
          surface: "menu"
        }), (0, Nx.jsx)(Hx, {
          controller: Wr.quests,
          surface: "menu"
        }), (0, Nx.jsx)(FV, {
          controller: Wr.dungeons
        }), (0, Nx.jsx)(AV, {
          controller: Wr.collections
        }), (0, Nx.jsx)(OV, {
          controller: Wr.questGraph
        }), (0, Nx.jsx)(GV, {
          controller: Wr.forge
        }), (0, Nx.jsx)(uV, {
          controller: Wr.smuggler
        }), (0, Nx.jsx)(mZ, {
          controller: Wr.keepersChair,
          lampLight: Wr.lampLight
        }), (0, Nx.jsx)(CZ, {
          controller: Wr.reachLog,
          regulars: Wr.regulars,
          hiddenWaters: Wr.hiddenWaters
        }), (0, Nx.jsx)(gZ, {
          controller: Wr.regulars
        }), (0, Nx.jsx)(yV, {
          controller: Wr.passage
        }), (0, Nx.jsx)(Rd, {
          controller: Wr.tideCharts
        }), (0, Nx.jsx)(wZ, {
          controller: Wr.dialogue
        }), (0, Nx.jsx)(OZ, {
          controller: Wr.autographs
        })]
      })
    }
    var nd = or(40094);
    const Sd = Io + To;

    function Ed(rr, Wr) {
      const or = [{
        sound: "rpgKnifeSlice1",
        beat: Io,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: Io,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: Io,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: Io,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: Io,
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
        OE: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: Sd + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        OE: !0,
        beat: Sd + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: Sd + 60,
        lead: 180,
        volume: .5 + .06 * rr,
        rate: .82 + .07 * rr
      }];
      return rr >= 4 && or.push({
        sound: "exp_levelup",
        beat: Sd + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), Wr && or.push({
        sound: "trumpetFlare",
        beat: Sd + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), or.push({
        sound: "harp_pling",
        beat: vo,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), or
    }
    class Bd {
      constructor(rr) {
        this.deps = rr, this.pending = new Map, this.localHook = null
      }
      hookWaiting(rr, Wr) {
        this.pending.delete(rr);
        const or = this.deps.now();
        if (null === Wr) {
          var mr;
          if ((null === (mr = this.localHook) || void 0 === mr ? void 0 : mr.hookId) === rr) {
            const rr = or >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(rr)
          }
          return
        }
        const xr = or + Wr;
        this.settle(rr, xr) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(rr, {
          untilMs: or + 1e3,
          biteAtMs: xr
        }))
      }
      getLocalHook() {
        var rr, Wr;
        return null !== (rr = null === (Wr = this.localHook) || void 0 === Wr ? void 0 : Wr.hookId) && void 0 !== rr ? rr : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const rr = this.deps.now();
        for (const [Wr, {
            untilMs: or,
            biteAtMs: mr
          }] of this.pending)(this.settle(Wr, mr) || rr > or) && this.pending.delete(Wr)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(rr, Wr) {
        const or = this.deps.getLineOwner(rr);
        if (null === or) return !1;
        if (!this.deps.isLocalPlayer(or)) return !0;
        if (this.localHook = {
            hookId: rr,
            biteAtMs: Wr
          }, !this.deps.isHushWaiting()) {
          const [Wr, or] = this.deps.getHookPosition(rr);
          this.deps.onCastLanded(Wr, or)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var Nd = or(3673);
    const Ud = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      zd = {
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
    class Dd {
      constructor(rr) {
        this.deps = rr, this.tell = null
      }
      receiveTell(rr) {
        let {
          biteTellTier: Wr
        } = rr;
        this.tell = {
          tier: Wr,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(rr) {
        const Wr = this.tell;
        if (this.tell = null, !rr) return;
        const or = null !== Wr && this.deps.now() - Wr.atMs <= 3e3 ? Wr.tier : 0;
        this.deps.vibrate(Ud[or])
      }
      burstAtHook() {
        const rr = this.tell,
          Wr = this.deps.getLocalHookPosition();
        null === rr || rr.burst || null === Wr || (rr.burst = !0, this.deps.playParticles(function(rr, Wr) {
          let [or, mr, xr] = Wr;
          const {
            count: Vr,
            rise: Zr,
            colour: dr
          } = zd[rr], [Rr, gr, Xr] = dr;
          return {
            texture: "glint",
            pos1: [or - .3, mr, xr - .3],
            pos2: [or + .3, mr + .2, xr + .3],
            dir1: [-.6, Zr, -.6],
            dir2: [.6, 1.4 * Zr, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: Vr,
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
              minColor: [Rr, gr, Xr, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [Rr, gr, Xr, 0],
              maxColor: [Rr, gr, Xr, 0]
            }],
            blendMode: Nd.e.Add,
            hideDist: 48
          }
        }(rr.tier, Wr)))
      }
    }
    var pd = or(1383),
      Kd = or(2330),
      Ld = or(37),
      ld = or(64315),
      Qd = or(860);
    const Fd = Qd.c.QE * Qd.c.playerEyeToHeightRatio;
    class Cd {
      constructor(rr) {
        this.host = rr, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      Tn(rr) {
        this.lava = rr, this.nextUpdateAt = 0
      }
      yn() {
        var rr;
        const Wr = this.host.now();
        if (Wr < this.nextUpdateAt) return;
        this.nextUpdateAt = Wr + 250;
        const or = this.host.playerPosition(),
          mr = or && this.findNearest([or[0], or[1] + Fd, or[2]]);
        if (!mr || mr.QS >= 40) return void this.stop();
        const xr = .5 * Math.min(1, (40 - mr.QS) / 8);
        this.loop ? this.loop.setRelativeVolume(xr) : this.loop = this.host.play("lavaFlow", xr, mr.position, 40 + Fd, 9, !0), null === (rr = this.loop) || void 0 === rr || rr.setPosition(mr.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var rr;
        null === (rr = this.loop) || void 0 === rr || rr.stop(), this.loop = null
      }
      findNearest(rr) {
        let Wr = -1,
          or = 1 / 0;
        for (let mr = 0; mr < this.lava.length; mr += 3) {
          const xr = this.lava[mr] - rr[0],
            Vr = this.lava[mr + 1] - rr[1],
            Zr = this.lava[mr + 2] - rr[2],
            dr = xr * xr + Vr * Vr + Zr * Zr;
          dr < or && (or = dr, Wr = mr)
        }
        return Wr < 0 ? null : {
          position: [this.lava[Wr], this.lava[Wr + 1], this.lava[Wr + 2]],
          QS: Math.sqrt(or)
        }
      }
    }
    var Ad = or(2436),
      fd = or(63924);
    const wd = {
      "Grey Portal": "Gray"
    };
    for (const td of Sr.Oc) wd[`${td} Portal`] = td;
    const Od = Object.keys(wd),
      kd = Object.fromEntries(Od.map((rr => [rr, (0, Sr.Z)(Sr.E[`${(0,Sr.Td)(wd[rr])}Team`])])));
    Object.fromEntries(Od.map((rr => [rr, Sr.E[`${(0,Sr.Td)(wd[rr])}UiText`]])));
    class hd {
      constructor(rr, Wr) {
        this.presentation = rr, this.portal = Wr, this.unlocked = void 0
      }
      Tn(rr) {
        const Wr = !1 === this.unlocked && rr;
        this.unlocked = rr, this.yn();
        const {
          min: or,
          max: mr,
          unlockedBlock: xr
        } = this.portal;
        if (Wr && this.presentation.hasChunk(...or)) {
          const [rr, Wr, Vr] = kd[xr];
          this.presentation.playParticles({
            pos1: [...or],
            pos2: mr.map((rr => rr + 1)),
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
              minColor: [rr, Wr, Vr, 1],
              maxColor: [Math.min(255, rr + 55), Math.min(255, Wr + 55), Math.min(255, Vr + 90), 1]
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
      yn() {
        var rr;
        const Wr = this.unlocked ? this.portal.unlockedBlock : null !== (rr = this.portal.lockedBlock) && void 0 !== rr ? rr : "Light Gray Portal",
          {
            min: or,
            max: mr
          } = this.portal;
        for (let xr = or[0]; xr <= mr[0]; xr++)
          for (let rr = or[1]; rr <= mr[1]; rr++)
            for (let Vr = or[2]; Vr <= mr[2]; Vr++) this.presentation.hasChunk(xr, rr, Vr) && this.presentation.bD(xr, rr, Vr) !== Wr && this.presentation.LS(xr, rr, Vr, Wr)
      }
    }
    var cd = or(64374);
    or(64360);
    const bd = {
        farming_1: {
          raises: rr => "NPC" === rr.type && "chef" === rr.variation,
          rise: .4
        },
        fishing_1: {
          raises: rr => "Draugr Warper" === rr.type,
          rise: .4
        }
      },
      Gd = (rr, Wr, or, mr) => {
        let {
          localPlayerId: Vr
        } = mr;
        const Zr = new xx({
          translate: (rr, Wr) => (0, Ex.s)(pd.h.get().getCurrentLanguageCode(), rr, Wr),
          translateWithIcons: (rr, Wr) => (0, Ex.p)(pd.h.get().getCurrentLanguageCode(), rr, Wr),
          setMenuOpen: rr => {
            rr ? (0, Tr.C)() : (0, Tr.l)()
          },
          dismissMenu: Tr.o,
          publishSkills: rr => {
            Yr.l.Un(JW, rr, !0)
          },
          publishQuests: rr => {
            Yr.l.Un(TW, rr, !0)
          },
          publishQuestNotification: rr => {
            Yr.l.Un(YW, rr, !0)
          },
          publishDungeons: rr => {
            Yr.l.Un(iW, rr, !0)
          },
          publishCollections: rr => {
            Yr.l.Un(po, rr, !0)
          },
          publishMap: rr => {
            Yr.l.Un(Xr, rr, !0)
          },
          publishHud: rr => {
            Yr.l.Un(Wx, rr, !0)
          },
          publishPortalTransit: rr => {
            Yr.l.Un(Lo, rr, !0)
          },
          isLoadingScreenUp: () => dx.d.get("loadingOverlayVisible"),
          publishDailyReward: rr => {
            Yr.l.Un(ao, rr, !0)
          },
          publishMailbox: rr => {
            Yr.l.Un(Oo, rr, !0)
          },
          publishQuestGraph: rr => {
            Yr.l.Un(ho, rr, !0)
          },
          publishForge: rr => {
            Yr.l.Un(rm, rr, !0)
          },
          publishSmuggler: rr => {
            Yr.l.Un(mm, rr, !0)
          },
          publishKeepersChair: rr => {
            Yr.l.Un(nm, rr, !0)
          },
          publishReachLog: rr => {
            Yr.l.Un(Em, rr, !0)
          },
          publishLampLight: rr => {
            Yr.l.Un(pm, rr, !0)
          },
          publishMagmaward: rr => {
            Yr.l.Un(Lm, rr, !0)
          },
          publishGlowtide: rr => {
            Yr.l.Un(Qm, rr, !0)
          },
          publishGlowMeter: rr => {
            Yr.l.Un(am, rr, !0)
          },
          publishHushWait: rr => {
            Yr.l.Un(Am, rr, !0)
          },
          publishPassage: rr => {
            Yr.l.Un(Zm, rr, !0)
          },
          publishTideCharts: rr => {
            Yr.l.Un(wm, rr, !0)
          },
          publishRegulars: rr => {
            Yr.l.Un(em, rr, !0)
          },
          publishHiddenWaters: rr => {
            Yr.l.Un(Hm, rr, !0)
          },
          publishDialogue: rr => {
            Yr.l.Un(Tm, rr, !0)
          },
          publishAutographs: rr => {
            Yr.l.Un(Pm, rr, !0)
          },
          onDailyRewardStarted: rr => {
            Or.playSound(Vr, rr.day === Cr ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (rr, Wr) => {
            Or.playSound(Vr, "exp_collect", .35, 1 + .6 * rr / (Wr - 1)), Yr.l.Un(Co, rr === Wr - 1)
          },
          onDailyRewardItemLanded: rr => {
            Or.playSound(Vr, "pickUp", .6, 1 + .15 * rr)
          },
          onMailboxStarted: () => {
            Or.playSound(Vr, "rpgMetalClick", .6, 1), Or.playSound(Vr, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            Or.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: Ld.j,
          requestTracking: rr => {
            Or.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: rr
            })
          },
          requestDungeonEnter: (rr, Wr) => {
            Or.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: rr,
              dungeonEnterDifficulty: Wr
            })
          },
          requestQuestJump: rr => {
            Or.sendMessageToServer(hr, {
              devQuestsAction: "jump",
              devQuestsQuestId: rr
            })
          },
          requestQuestArrive: (rr, Wr) => {
            Or.sendMessageToServer(hr, {
              devQuestsAction: "arrive",
              devQuestsQuestId: rr,
              devQuestsCompletes: Wr
            })
          },
          requestForge: rr => {
            let {
              blade: Wr,
              guard: or,
              handle: mr
            } = rr;
            Or.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: Wr,
              forgeGuard: or,
              forgeHandle: mr
            })
          },
          requestDialogue: () => {
            Or.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (rr, Wr) => {
            Or.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: rr,
              smugglerSlot: Wr
            })
          },
          requestKeepersChairAim: rr => {
            Or.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: rr
            })
          },
          requestReachLogOpen: () => {
            Or.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: rr => {
            Or.sendMessageToServer("skyblockLampLightCommand", rr)
          },
          requestTravel: rr => {
            Or.sendMessageToServer("skyblockMapTravel", rr)
          }
        });
        let dr, Rr, gr, nr, Er, Br, pr, Kr, Lr, lr, ar, Ar, wr, Or, kr = null;
        const cr = bd[null !== or && void 0 !== or ? or : ""],
          er = (rr, Wr) => {
            null !== cr && void 0 !== cr && cr.raises(Wr) && Or.setNametagOffset(rr, cr.rise)
          },
          Mr = new Dd({
            getLocalHookPosition: () => {
              const rr = Jr.getLocalHook();
              return null !== rr && Or.checkValid(rr) ? Or.GK(rr) : null
            },
            playParticles: rr => {
              Or.playParticleEffect(rr)
            },
            vibrate: rr => {
              sr.f.play("fishBite", rr)
            },
            now: () => performance.now()
          }),
          Jr = new Bd({
            getLineOwner: rr => Or.checkValid(rr) ? Or.getLineOwner(rr) : null,
            isLocalPlayer: rr => Or.isLocalPlayer(rr),
            getHookPosition: rr => {
              const [Wr, , or] = Or.GK(rr);
              return [Wr, or]
            },
            isHushWaiting: () => {
              var rr;
              return "waiting" === (null === (rr = Zr.hushWait.getSnapshot()) || void 0 === rr ? void 0 : rr.phase)
            },
            onCastLanded: (rr, Wr) => {
              Zr.tideCharts.castLanded(rr, Wr)
            },
            onLocalHookSettled: () => {
              Mr.onLocalHookSettled()
            },
            onLocalWaitEnded: rr => {
              Mr.onLocalWaitEnded(rr)
            },
            now: () => performance.now()
          }),
          yr = new Cd({
            now: () => performance.now(),
            playerPosition: () => Or.checkValid(Vr) ? Or.GK(Vr) : null,
            play: (rr, Wr, or, mr, xr, Zr) => Or.playSound(Vr, rr, Wr, 1, {
              KV: or,
              maxHearDist: mr,
              refDistance: xr
            }, Zr)
          }),
          ir = new Map;
        let Pr;
        return {
          plugins: {
            lavaParticles: (0, ur.c)(Vr, (() => !yr.listsLava))
          },
          onCreate: rr => {
            Or = rr, kr = new fd.SkyblockEntityFacing(rr, cr ? er : null), Zr.portalTransit.resumeArrival(null !== or && void 0 !== or ? or : null), (null !== or && void 0 !== or ? or : xr) === xr && (Pr = Yr.l.subscribe("toggleMenu", (rr => {
              "inventory|Workbench" === rr && "cross_to_hub" === Zr.quests.getTrackedQuestId() && Or.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [mr, xr] of Object.entries(null !== (Wr = br[null !== or && void 0 !== or ? or : ""]) && void 0 !== Wr ? Wr : {})) {
              var Wr;
              ir.set(mr, new hd({
                hasChunk: (Wr, or, mr) => rr.isBlockInLoadedChunk(Wr, or, mr),
                bD: (Wr, or, mr) => rr.blockIdToBlockName(rr.getBlockId(Wr, or, mr)),
                LS: (Wr, or, mr, xr) => {
                  rr.LS(Wr, or, mr, xr)
                },
                playParticles: Wr => {
                  rr.playParticleEffect(Wr)
                }
              }, xr))
            }
            wr = (0, Ad.d)((rr => (0, CW.i)(rr) ? (0, CW.e)(rr) : null)), Zr.resolveItemName = (Wr, or) => {
              const mr = rr.getItemStat(Vr, Wr, "displayName");
              return mr && "object" === typeof mr && "translationKey" in mr ? or(mr.translationKey, (0, Ex.n)(mr.params, Kd.c.shown)) : "string" === typeof mr ? or(mr) : Wr
            }, Zr.quests.notifications.onShown = rr => {
              "quest" === rr ? Or.playSound(Vr, "magicAccent1", 1, 1) : "skillLevel" === rr ? Or.playSound(Vr, "magicAccent1", 1, .6) : "landmark" === rr ? Or.playSound(Vr, "trumpetFlare", 1, .6) : "npcNote" === rr ? Or.playSound(Vr, "magicAccent2", .8, 1.1) : "started" === rr ? Or.playSound(Vr, (0, nd.f)("bigDrumSwish"), 1, 1) : Or.playSound(Vr, (0, nd.f)("rpgHandleSmallLeather"), 1, 1)
            }, Zr.forge.onPartSelected = () => {
              Or.playSound(Vr, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, Zr.forge.onOpened = () => {
              ! function(rr) {
                rr.preloadSounds(Ed(4, !0).map((rr => rr.sound)))
              }(rr)
            }, Zr.forge.onForgeStarted = (Wr, or, mr) => function(rr, Wr, or, mr, xr) {
              const Vr = [],
                Zr = [],
                dr = or => {
                  const mr = rr.playSound(Wr, or.OE ? (0, nd.f)(or.sound) : or.sound, or.volume, or.rate);
                  mr && (Zr.push(mr), void 0 !== or.cutAfter && Vr.push(setTimeout((() => {
                    mr.fade(mr.getVolume(), 0, 300)
                  }), or.cutAfter)))
                };
              for (const Rr of Ed(or, mr)) xr ? Vr.push(setTimeout((() => {
                dr(Rr)
              }), Math.max(0, Rr.beat - Rr.lead / Rr.rate))) : Rr.beat !== Io && "magicAccent2" !== Rr.sound && "trumpetFlare" !== Rr.sound || dr(Rr);
              return () => {
                for (const rr of Vr) clearTimeout(rr);
                for (const rr of Zr) rr.fade(rr.getVolume(), 0, 120)
              }
            }(rr, Vr, Wr, or, mr), Zr.smuggler.onBought = () => {
              (0, ld.c)(Or, Vr)
            }, Zr.compass.register(new Nr(Zr.map, !0)), Zr.compass.register(new Nr(Zr.map, !1)), Zr.compass.register(new zr(Zr.map)), Zr.compass.register(new Dr((() => Zr.quests.getSnapshot().compassTarget)));
            for (const or of ["enemy", "npc"]) Zr.compass.register(new Ur(Zr.map, or, (Wr => rr.checkValid(Wr) ? rr.GK(Wr) : void 0), (Wr => rr.isAlive(Wr))))
          },
          onAfterRender: (rr, Wr) => {
            const or = Or.checkValid(Vr) ? Or.GK(Vr) : null;
            Zr.navigation.afterRender(or, performance.now(), Wr), Zr.glowtide.afterRender(or, Wr.cameraHeading), Zr.tideCharts.afterRender(or), Jr.afterRender()
          },
          onClose: () => {
            var rr, Wr, or, mr, xr, Vr, Xr, Sr, Br, Nr, Ur, zr, Dr, Qr, Fr;
            Pr && Yr.l.unsubscribe(Pr), null === (rr = wr) || void 0 === rr || rr(), yr.dispose(), null === (Wr = kr) || void 0 === Wr || Wr.dispose(), Jr.dispose(), Zr.dispose(), null === (or = dr) || void 0 === or || or(), null === (mr = Rr) || void 0 === mr || mr(), null === (xr = gr) || void 0 === xr || xr(), null === (Vr = nr) || void 0 === Vr || Vr(), null === (Xr = Er) || void 0 === Xr || Xr(), null === (Sr = pr) || void 0 === Sr || Sr(), null === (Br = undefined) || void 0 === Br || Br(), null === (Nr = Kr) || void 0 === Nr || Nr(), null === (Ur = Lr) || void 0 === Ur || Ur(), null === (zr = lr) || void 0 === zr || zr(), null === (Dr = ar) || void 0 === Dr || Dr(), null === (Qr = undefined) || void 0 === Qr || Qr(), null === (Fr = Ar) || void 0 === Fr || Fr()
          },
          onPlayerChangeBlock: (rr, Wr, mr, xr, dr, Rr) => {
            if (rr === Vr && "Air" === Rr) {
              const rr = Or.getClientOption(Vr, "creative");
              Zr.skills.predictBlock([Wr, mr, xr], dr, rr);
              const Rr = function(rr, Wr) {
                  if ("hub" === Wr || "farming_1" === Wr || "mining_1" === Wr) return !Ir.has(rr) || "hub" !== Wr && "mining_1" !== Wr ? Object.hasOwn(tr, rr) ? tr[rr] : void 0 : Gr
                }(dr, or),
                gr = ("hub" === or || "mining_1" === or) && (Sr.ed.some((rr => rr === dr)) || Object.hasOwn(vr, dr) || "mining_1" === or && "Block of Coal" === dr);
              rr || void 0 === Rr && !gr || Or.LS(Wr, mr, xr, null !== Rr && void 0 !== Rr ? Rr : Gr)
            }
          },
          onPlayerAttackEntity: (rr, Wr) => {
            if (rr !== Vr || "Player" !== Or.getEntityType(Wr)) return;
            const [or, mr, xr] = Or.GK(Wr);
            Or.burstParticlePreset("critical", [or, mr + 1, xr], 10)
          },
          onChangeBlockFail: rr => {
            for (const {
                oW: Wr
              }
              of rr) Zr.skills.rejectBlock(Wr)
          },
          onReceivedMessageFromServer: (rr, Wr) => {
            if ("skyblockGatedPortal" === rr) {
              var or;
              const [rr, mr] = Wr;
              return void(null === (or = ir.get(rr)) || void 0 === or || or.Tn(mr))
            }
            if ("skyblockDailyReward" === rr) return void Zr.dailyReward.Tn(Wr);
            if ("skyblockMailbox" === rr) return void Zr.mailbox.Tn(Wr);
            if ("skyblockPortalTransit" === rr) return void Zr.portalTransit.Tn(Wr);
            if ("skyblockLava" === rr) return void yr.Tn(Wr);
            if ("skyblockForge" === rr) return void Zr.forge.Tn(Wr);
            if ("skyblockMagmaward" === rr) return void Zr.magmaward.Tn(Wr);
            if ("skyblockGlowtide" === rr) return void Zr.glowtide.Tn(Wr);
            if ("skyblockGlowMeter" === rr) return void Zr.glowMeter.Tn(Wr);
            if ("skyblockHushWait" === rr) return void Zr.hushWait.Tn(Wr);
            if ("skyblockPassage" === rr) {
              const rr = Wr;
              return Zr.passage.Tn(rr), Zr.reachLog.receivePassagePhase(rr.passagePhase), lr ??= (0, Qr.u)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: Zr.passage.show
              }), void Zr.keepersChair.receivePassage({
                keepersChairPassagePhase: rr.passagePhase,
                keepersChairPassageNextPhase: rr.passageNextPhase,
                keepersChairPassageTurnsInMs: rr.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === rr) {
              const rr = Wr;
              return Zr.tideCharts.Tn(rr), void(rr.tideCharts.length > 0 && (ar ??= (0, Qr.u)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: Zr.tideCharts.show
              })))
            }
            if (rr === qr.t) {
              var mr;
              const {
                hookId: rr,
                waiting: or
              } = Wr;
              return void Jr.hookWaiting(rr, null !== (mr = null === or || void 0 === or ? void 0 : or.remainingMs) && void 0 !== mr ? mr : null)
            }
            if ("skyblockBiteTell" === rr) return void Mr.receiveTell(Wr);
            if ("skyblockSmuggler" === rr) return void Zr.smuggler.Tn(Wr);
            if ("skyblockKeepersChair" === rr) return Zr.keepersChair.Tn(Wr), void Zr.lampLight.setAtChair(Zr.keepersChair.isAtChair());
            if ("skyblockLampLight" === rr) {
              const rr = Wr;
              var xr;
              if (Zr.lampLight.Tn(rr), rr.lampLightReleasing) Lr ??= (0, Qr.u)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  Zr.lampLight.setRelease(!1)
                }
              });
              else null === (xr = Lr) || void 0 === xr || xr(), Lr = void 0;
              return
            }
            if ("skyblockRegulars" === rr) return void Zr.regulars.Tn(Wr);
            if ("skyblockHiddenWaters" === rr) return void Zr.hiddenWaters.Tn(Wr);
            if ("skyblockReachLog" === rr) return Zr.reachLog.Tn(Wr), void(Kr ??= (0, Qr.u)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: Nm
              },
              onClick: Zr.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === rr) {
              for (const [rr, or, mr, xr] of Wr) Or.LS(rr, or, mr, xr);
              return
            }
            if ("skyblockHud" === rr) Zr.receiveHud(Wr);
            else if ("skyblockMap" === rr) Zr.map.Tn(Wr);
            else if (rr === Hr.g) Zr.skills.Tn(Wr);
            else if (rr === fr && "dialogue" === Wr.kind) Zr.dialogue.Tn(Wr);
            else if (rr === fr) Zr.quests.Tn(Wr);
            else if ("skyblockDungeons" === rr) Zr.dungeons.Tn(Wr);
            else if ("sbCollections" === rr) Zr.collections.Tn(Wr);
            else if ("skyblockQuestGraph" === rr) Zr.questGraph.Tn(Wr);
            else {
              if ("skyblockAutographs" !== rr) return;
              Zr.autographs.Tn(Wr)
            }
            if (!Rr && Zr.map.getSnapshot().enabled) {
              const rr = (0, Qr.u)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: Zr.map.show
                }),
                Wr = (0, Tr.L)(Zr.map.show);
              Rr = () => {
                rr(), Wr()
              }
            }!gr && Zr.skills.getSnapshot().enabled && (gr = (0, Qr.u)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: Zr.skills.show
            })), !pr && Zr.collections.getSnapshot().enabled && (pr = (0, Qr.u)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: Zr.collections.show
            })), !nr && Zr.quests.getSnapshot().enabled && (nr = (0, Qr.u)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: Zr.quests.show
            })), !Ar && Zr.autographs.getSnapshot().enabled && (Ar = (0, Qr.u)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: Zr.autographs.show
            }));
            const Vr = Zr.dungeons.getSnapshot().enabled;
            var Xr;
            (gr || nr || Vr) && Br !== Vr && (Br = Vr, null === (Xr = Er) || void 0 === Xr || Xr(), Er = (0, Qr.u)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: cd
              },
              disabled: !Vr,
              panel: !0,
              onClick: Zr.dungeons.show
            }));
            dr || (dr = (0, Tr.P)((0, Fr.createElement)(gd, {
              controller: Zr
            }), {
              content: (0, Fr.createElement)(Xd, {
                controller: Zr
              }),
              onClose: Zr.close
            }))
          },
          yn: () => {
            var rr;
            for (const Wr of ir.values()) Wr.yn();
            yr.yn(), null === (rr = kr) || void 0 === rr || rr.yn(), Zr.skills.yn(), Zr.quests.yn(), Zr.dailyReward.yn(), Zr.mailbox.yn(), Zr.map.yn()
          }
        }
      }
  },
  64534: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr,
      d: () => xr
    });
    var mr = or(423);
    const xr = (0, mr.Ib)([0, 0, -1]),
      Vr = [{
        name: "S",
        bearing: (0, mr.Ib)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, mr.Ib)([-1, 0, 0])
      }, {
        name: "N",
        bearing: xr
      }, {
        name: "W",
        bearing: (0, mr.Ib)([1, 0, 0])
      }]
  },
  64077: (rr, Wr, or) => {
    function mr(rr, Wr, or) {
      const mr = new Set,
        xr = new ResizeObserver(or),
        Vr = () => {
          const Wr = new Set(document.querySelectorAll(rr));
          let Vr = !1;
          for (const rr of mr) Wr.has(rr) || (xr.unobserve(rr), mr.delete(rr), Vr = !0);
          for (const rr of Wr) mr.has(rr) || (xr.observe(rr), Zr.observe(rr, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), mr.add(rr));
          Vr && or()
        },
        Zr = new MutationObserver((Wr => {
          Wr.some((rr => "attributes" === rr.type)) && or(), Wr.some((Wr => function(rr, Wr, or) {
            if ("childList" !== rr.type) return !1;
            for (const mr of rr.addedNodes)
              if (mr instanceof Element && (mr.matches(Wr) || mr.querySelector(Wr))) return !0;
            for (const mr of rr.removedNodes)
              if (mr instanceof Element)
                for (const rr of or)
                  if (mr.contains(rr)) return !0;
            return !1
          }(Wr, rr, mr))) && Vr()
        }));
      Zr.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const dr of Wr) xr.observe(dr);
      return window.addEventListener("resize", or), Vr(), or(), () => {
        xr.disconnect(), Zr.disconnect(), window.removeEventListener("resize", or)
      }
    }
    or.d(Wr, {
      b: () => mr
    })
  },
  64542: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => xr,
      e: () => Vr
    });
    var mr = or(64534);

    function xr(rr, Wr, or) {
      return [100 * (or.mapMaxX - rr) / (or.mapMaxX - or.mapMinX), 100 * (Wr - or.mapMinZ) / (or.mapMaxZ - or.mapMinZ)]
    }

    function Vr(rr, Wr, or, Vr) {
      const [Zr, dr] = xr(rr, Wr, Vr), Rr = mr.d - or;
      return {
        rotation: Rr,
        transform: `rotate(${Rr}rad) translate(-${Zr}%, -${dr}%)`
      }
    }
  },
  11425: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => dr,
      f: () => Rr
    });
    var mr = or(20),
      xr = or(1587),
      Vr = or(103);
    const Zr = {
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

    function dr() {
      return (0, Vr.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Rr = new class {
      constructor(rr) {
        this.deps = rr, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(rr, Wr) {
        var or;
        if (!this.deps.enabled()) return;
        const mr = Zr[rr],
          xr = null !== Wr && void 0 !== Wr ? Wr : mr.pattern;
        if (null === xr) return void console.warn("No vibration pattern for", rr);
        const Vr = this.deps.now();
        Vr - this.lastAnyAt < 40 && mr.priority < this.playingPriority || Vr - (null !== (or = this.lastAt.get(rr)) && void 0 !== or ? or : -1 / 0) < mr.minGapMs || Vr < this.playingUntil && mr.priority < this.playingPriority || (this.lastAt.set(rr, Vr), this.lastAnyAt = Vr, this.playingUntil = Vr + xr.reduce(((rr, Wr) => rr + Wr), 0), this.playingPriority = mr.priority, this.deps.vibrate(xr))
      }
    }({
      vibrate: rr => {
        navigator.vibrate([...rr])
      },
      now: () => performance.now(),
      enabled: () => dr() && mr.d.get("isTouchScreen") && mr.d.get("clientEscMenuOptions").vibration && !(0, xr.f)()
    })
  },
  40055: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => xr,
      h: () => Vr
    });
    var mr = or(68);
    class xr {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(rr) {
        if (rr !== this.value) {
          this.value = rr;
          for (const rr of this.listeners) rr()
        }
      }
      claim(rr) {
        return this.set(rr), () => {
          this.value === rr && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
    }

    function Vr(rr) {
      const [Wr, or] = (0, mr.useState)((() => rr.get()));
      return (0, mr.useEffect)((() => (or(rr.get()), rr.subscribe((() => {
        or(rr.get())
      })))), [rr]), Wr
    }
  },
  43342: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Br
    });
    var mr = or(860),
      xr = or(43127);
    const Vr = 1.2,
      Zr = {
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
        nn: .5,
        Exr: !1
      },
      dr = {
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
        nn: .5,
        Exr: !1
      },
      Rr = {
        physicsBodyDimensions: {
          width: mr.c.lE,
          height: mr.c.QE
        },
        hitBoxDimensions: {
          width: mr.c.lE + .4,
          height: mr.c.QE + .6
        },
        eyeHeight: mr.c.QE * mr.c.playerEyeToHeightRatio,
        rideHeight: mr.c.QE - .3,
        nn: .5,
        Exr: !1
      },
      gr = {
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
        nn: .5,
        Exr: !1
      },
      Xr = {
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
        nn: .5,
        Exr: !1
      },
      nr = {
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
        nn: .5,
        Exr: !1
      },
      Sr = {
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
        nn: .5,
        Exr: !1
      },
      Er = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: mr.c.lE,
            height: mr.c.QE
          },
          hitBoxDimensions: {
            width: mr.c.lE + .4,
            height: mr.c.QE + .6
          },
          eyeHeight: mr.c.QE * mr.c.playerEyeToHeightRatio,
          rideHeight: mr.c.QE - .1,
          nn: xr.e.nn,
          Exr: !0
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
        },
        Camel: {
          modelScale: Vr,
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
        },
        "Cave Golem": Zr,
        "Draugr Zombie": {
          ...Rr,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": Rr,
        "Frost Golem": Zr,
        "Frost Zombie": {
          ...Rr,
          defaultPose: "zombie"
        },
        "Frost Skeleton": Rr,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: mr.c.lE,
            height: mr.c.QE
          },
          hitBoxDimensions: {
            width: mr.c.lE + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          nn: .5,
          Exr: !1
        },
        Wolf: gr,
        Bear: Xr,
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
          nn: .5,
          Exr: !1
        },
        Stag: nr,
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
          nn: .5,
          Exr: !1
        },
        Gorilla: Sr,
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
          nn: .5,
          Exr: !1
        },
        "Draugr Huntress": Rr,
        "Magma Golem": Zr,
        "Spirit Golem": Zr,
        "Spirit Wolf": gr,
        "Spirit Bear": Xr,
        "Spirit Stag": nr,
        "Spirit Gorilla": Sr,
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: mr.c.lE,
            height: mr.c.QE
          },
          hitBoxDimensions: {
            width: mr.c.lE + .4,
            height: mr.c.QE + .6
          },
          eyeHeight: mr.c.QE * mr.c.playerEyeToHeightRatio,
          rideHeight: mr.c.QE - .1,
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: mr.c.lE,
            height: mr.c.QE
          },
          hitBoxDimensions: {
            width: mr.c.lE + .4,
            height: mr.c.QE + .6
          },
          eyeHeight: mr.c.QE * mr.c.playerEyeToHeightRatio,
          rideHeight: mr.c.QE - .1,
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
        },
        Zombie: {
          ...Rr,
          defaultPose: "zombie"
        },
        Skeleton: Rr,
        Mummy: {
          ...Rr,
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
        },
        "Iron Guardian": dr,
        "Gold Guardian": dr,
        "Diamond Guardian": dr,
        "Moonstone Guardian": dr,
        "Iron Goofy Golem": dr,
        "Gold Goofy Golem": dr,
        "Diamond Goofy Golem": dr,
        "Moonstone Goofy Golem": dr,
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
          nn: .5,
          Exr: !1
        }
      };

    function Br(rr) {
      return Er[rr]
    }
  },
  41124: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => mr
    });
    const mr = {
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
  39980: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => xr,
      g: () => mr
    });
    const mr = "skyblockSkills",
      xr = "skills_test_gym"
  },
  64563: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  64565: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  64574: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  64582: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  64591: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  64594: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  64598: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  64604: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  64610: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  64614: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  64621: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  64628: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  64636: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  64644: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);