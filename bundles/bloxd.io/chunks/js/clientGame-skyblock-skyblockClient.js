export const id = 34;
export const ids = [34, 67];
export const modules = {
  65813: (OO, yO, EO) => {
    var kO = {
      "./combat_1.png": 65815,
      "./dungeon_crumbling_crypt.png": 65820,
      "./dungeon_frozen_hollow.png": 65826,
      "./dungeon_wildwood_grove.png": 65835,
      "./dungeons.png": 65839,
      "./farming_1.png": 65842,
      "./fishing_1.png": 65846,
      "./hub.png": 65849,
      "./island.png": 65853,
      "./mining_1.png": 65858,
      "./mining_1_bridge.png": 65861,
      "./mining_1_gallery.png": 65867,
      "./mining_1_hollow.png": 65873,
      "./mining_1_village.png": 65881
    };

    function LO(OO) {
      var yO = zO(OO);
      return EO(yO)
    }

    function zO(OO) {
      if (!EO.o(kO, OO)) {
        var yO = new Error("Cannot find module '" + OO + "'");
        throw yO.code = "MODULE_NOT_FOUND", yO
      }
      return kO[OO]
    }
    LO.keys = function() {
      return Object.keys(kO)
    }, LO.resolve = zO, OO.exports = LO, LO.id = 65813
  },
  41363: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => bO,
      d: () => UO,
      g: () => tO,
      j: () => KO,
      n: () => VO,
      o: () => RO,
      r: () => DO
    });
    var kO = EO(38069),
      LO = EO(4114),
      zO = EO(4119),
      nO = EO(11585),
      dO = EO(1759),
      BO = EO(40989),
      HO = EO(58),
      QO = EO(74),
      hO = EO(1265);

    function VO() {
      var OO;
      return (0, dO.k)(LO.f, (0, LO.z)()), (0, hO.jsx)(hO.Fragment, {
        children: null === (OO = (0, LO.z)()) || void 0 === OO ? void 0 : OO.content
      })
    }

    function tO(OO) {
      var yO;
      let {
        show: EO
      } = OO;
      (0, dO.k)(LO.f, (0, LO.z)());
      const BO = null === (yO = (0, LO.z)()) || void 0 === yO ? void 0 : yO.menu;
      return (0, HO.useEffect)((() => {
        var OO;
        EO || (null === BO || void 0 === BO || null === (OO = BO.onClose) || void 0 === OO || OO.call(BO), (0, zO.m)())
      }), [EO, BO]), (0, HO.useEffect)((() => EO ? (0, nO.f)(zO.s, zO.c) : void 0), [EO]), (0, hO.jsx)(kO.c, {
        showing: EO,
        globallyUniqueKey: "clientGameMenu",
        children: null === BO || void 0 === BO ? void 0 : BO.content
      })
    }
    const gO = new Map;

    function wO(OO) {
      let yO = gO.get(OO);
      return yO || (yO = new BO.c, gO.set(OO, yO)), yO
    }

    function bO(OO) {
      let {
        placement: yO = "bottom"
      } = OO;
      const EO = (0, HO.useRef)(null);
      return (0, HO.useLayoutEffect)((() => wO(yO).claim(EO.current)), [yO]), (0, hO.jsx)("div", {
        ref: EO,
        id: `clientGameHud-${yO}`,
        style: {
          display: "contents"
        }
      })
    }

    function DO(OO) {
      return (0, BO.f)(wO(OO))
    }

    function UO(OO) {
      let {
        children: yO,
        placement: EO = "bottom"
      } = OO;
      const kO = DO(EO);
      return kO ? (0, QO.createPortal)(yO, kO) : null
    }
    const RO = new BO.c;

    function KO() {
      const OO = (0, BO.f)(RO);
      return (0, hO.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === OO ? void 0 : {
          "--top-hud-floor": `${OO}px`
        },
        children: (0, hO.jsx)(bO, {
          placement: "topCentre"
        })
      })
    }
  },
  7316: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => bO,
      h: () => DO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(58),
      nO = EO(1358),
      dO = EO(7318),
      BO = EO(2391),
      HO = EO(4082),
      QO = EO(7324),
      hO = EO(1265);
    const VO = new WeakMap;
    let tO = 0;

    function gO(OO) {
      let yO = VO.get(OO);
      return void 0 === yO && (yO = tO++, VO.set(OO, yO)), yO
    }

    function wO(OO) {
      let {
        piece: yO
      } = OO;
      return "space" === yO.kind ? (0, hO.jsx)(hO.Fragment, {
        children: yO.text
      }) : (0, hO.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${yO.delayMs}ms`
        },
        children: (0, hO.jsx)(dO.c, {
          text: "icon" === yO.kind ? `[[${yO.icon}]]` : yO.text
        })
      })
    }

    function bO(OO) {
      let {
        display: yO
      } = OO;
      const {
        selectedLanguage: EO
      } = (0, nO.B)(), kO = (0, zO.useMemo)((() => (0, QO.d)((0, QO.h)(yO).plan.pieces)), [yO, EO.code]);
      return (0, hO.jsxs)("div", {
        className: LO()("Dialogue", {
          DialogueAnimateIn: !1 !== yO.animateIn
        }),
        children: [yO.speakerName && (0, hO.jsx)(BO.b, {
          text: yO.speakerName,
          className: "DialogueSpeaker"
        }), (0, hO.jsx)("p", {
          className: "DialogueLine",
          children: kO.map(((OO, yO) => 1 === OO.length && "space" === OO[0].kind ? OO[0].text : (0, hO.jsx)("span", {
            className: "DialogueGlue",
            children: OO.map(((OO, yO) => (0, hO.jsx)(wO, {
              piece: OO
            }, yO)))
          }, yO)))
        })]
      })
    }
    const DO = (0, zO.memo)((function() {
      const OO = (0, HO.k)("dialogue");
      return (0, hO.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: OO && (0, hO.jsx)(bO, {
          display: OO
        }, gO(OO))
      })
    }))
  },
  7318: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => dO
    });
    var kO = EO(58),
      LO = EO(399),
      zO = EO(2574),
      nO = EO(1265);

    function dO(OO) {
      let {
        text: yO
      } = OO;
      const EO = [];
      let dO = "";
      return (0, LO.Rb)(yO).forEach(((OO, yO) => {
        if ("string" === typeof OO || !(0, zO.g)(OO.icon)) return void(dO += "string" === typeof OO ? OO : OO.icon);
        const LO = Math.max(0, dO.trimEnd().search(/\S{1,12}$/));
        EO.push((0, nO.jsxs)(kO.Fragment, {
          children: [dO.slice(0, LO), (0, nO.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [dO.slice(LO), (0, nO.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": OO.icon,
              children: (0, nO.jsx)(zO.c, {
                itemName: OO.icon,
                amount: 0
              })
            })]
          })]
        }, yO)), dO = ""
      })), EO.push(dO), (0, nO.jsx)(nO.Fragment, {
        children: EO
      })
    }
  },
  38069: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO
    });
    var kO = EO(6510),
      LO = EO(6496);

    function zO(OO) {
      let {
        children: yO,
        showing: EO,
        globallyUniqueKey: zO,
        alwaysMountChildren: nO = !1,
        doGameplayStartStopOnShow: dO = !0,
        keepsMovement: BO = !1
      } = OO;
      return (0, LO.b)(!0, EO, zO, BO), (0, kO.c)(dO, EO), EO || nO ? yO : null
    }
  },
  11585: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO,
      f: () => LO
    });
    let kO = null;
    const LO = function(OO) {
        const yO = {
          cycle: OO,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return kO = yO, () => {
          kO === yO && (kO = null)
        }
      },
      zO = () => {
        var OO;
        return null !== (OO = kO) && void 0 !== OO && OO.canCycle() ? kO.cycle : null
      }
  },
  41077: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => LO,
      f: () => zO
    });
    const kO = new WeakMap;

    function LO(OO, yO) {
      return kO.set(OO, yO), OO
    }

    function zO(OO) {
      var yO;
      return null !== (yO = kO.get(OO)) && void 0 !== yO ? yO : null
    }
  },
  65506: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => kO
    });
    class kO {
      constructor(OO, yO, EO) {
        this.Bh = OO, this.beforeOpen = yO, this.afterClose = EO, this.open = !1, this.zt = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.zt && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(OO) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(OO)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.zt = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.zt || (this.snapshot = this.buildSnapshot(), this.Bh(this.snapshot))
      }
    }
  },
  65174: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      SkyblockEntityFacing: () => dO,
      needsSkyblockEntityFacing: () => nO
    });
    var kO = EO(690),
      LO = EO(3784),
      zO = EO(54005);

    function nO(OO, yO) {
      if (OO.metaInfo === kO.e || "Iron Guardian" === OO.type || "Gold Guardian" === OO.type) return !0;
      if ("Pig" === OO.type) return "sitting" === OO.pose;
      if ("Person" !== OO.meshKind || void 0 === OO.meshOpts) return !1;
      let EO = null === yO || void 0 === yO ? void 0 : yO.get(OO.meshOpts);
      if (void 0 === EO) {
        var zO, nO;
        const kO = (0, LO.g)(OO);
        EO = !1, "pig_napoleon" === (null === kO || void 0 === kO || null === (zO = kO.opts.textures) || void 0 === zO ? void 0 : zO.head) ? EO = !0 : "npc_pig_head" === (null === kO || void 0 === kO || null === (nO = kO.opts.textures) || void 0 === nO ? void 0 : nO.head) && (EO = "sitting" === kO.opts.pose || "sitting"), yO && (yO.size >= 256 && yO.clear(), yO.set(OO.meshOpts, EO))
      }
      return "sitting" === EO ? "sitting" === OO.pose : EO
    }(0, zO.g)("skyblock", ((OO, yO) => {
      yO.setFacingTolerance(nO(OO) ? 0 : null)
    }));
    class dO {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = OO, this.alsoVisit = yO, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = OO => {
          var yO;
          const EO = this.api.getEntityInfo(OO);
          EO && (nO(EO, this.meshFacingCache) && (this.api.setFacingTolerance(OO, 0), this.nextFacing.add(OO)), null === (yO = this.alsoVisit) || void 0 === yO || yO.call(this, OO, EO))
        }
      }
      xh() {
        const {
          api: OO
        } = this, yO = this.nextFacing;
        OO.forEachEntity(this.visit);
        for (const EO of this.facing) yO.has(EO) || OO.setFacingTolerance(EO, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = yO
      }
      dispose() {
        for (const OO of this.facing) this.api.setFacingTolerance(OO, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  65811: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => xd
    });
    var kO = EO(45172);
    const LO = "island";
    var zO = EO(65792);

    function nO(OO, yO, EO) {
      const kO = "local" === yO,
        nO = OO.background,
        BO = yO => nO ? (0, zO.d)(yO[0] - OO.mapOrigin[0], yO[2] - OO.mapOrigin[2], nO.bounds) : [50, 50],
        HO = (OO.insideDungeon ? [] : OO.landmarks).map((OO => {
          var yO, kO;
          return {
            id: OO.id,
            name: EO(OO.visited && OO.nameKey ? null !== (yO = OO.mapLabelKey) && void 0 !== yO ? yO : OO.nameKey : "skyblockGame:mapUnknown"),
            icon: OO.visited && null !== (kO = OO.icon) && void 0 !== kO ? kO : "unknown",
            visited: OO.visited,
            current: !1,
            position: BO(OO.position),
            travelKind: "landmark",
            travelId: OO.id
          }
        })),
        QO = OO.zones.map((yO => {
          var kO;
          return {
            id: yO.id,
            name: EO(yO.visited && yO.nameKey ? yO.nameKey : "skyblockGame:mapUnknown"),
            icon: yO.visited && null !== (kO = yO.icon) && void 0 !== kO ? kO : "unknown",
            visited: yO.visited,
            current: yO.id === OO.zoneId,
            position: yO.position,
            thumbnail: yO.visited ? yO.id : void 0,
            travelKind: "zone",
            travelId: yO.id
          }
        })),
        hO = OO.insideDungeon || !nO ? [] : OO.portals.map((OO => {
          var yO;
          return {
            id: OO.id,
            name: EO(null !== (yO = OO.nameKey) && void 0 !== yO ? yO : "skyblockGame:mapUnknown"),
            icon: OO.visited ? "dungeons" === OO.destination ? "portal_orange" : "portal" : "unknown",
            visited: OO.visited,
            current: !1,
            position: BO(OO.position),
            colour: OO.colour,
            travelKind: "zone",
            travelId: OO.destination
          }
        })),
        VO = kO ? HO : QO,
        tO = VO.filter((OO => OO.visited)).length,
        gO = nO ? (nO.bounds.mapMaxX - nO.bounds.mapMinX) / (nO.bounds.mapMaxZ - nO.bounds.mapMinZ) : 2,
        wO = nO ? JSON.stringify([nO.bounds, OO.mapOrigin]) : "";
      return {
        local: kO,
        points: VO,
        portals: kO ? hO : [],
        progress: VO.length ? EO("skyblockGame:mapDiscovered", {
          current: String(tO),
          total: String(VO.length)
        }) : null,
        percent: VO.length ? 100 * tO / VO.length : 0,
        canTravel: [...VO, ...kO ? hO : []].some((OO => OO.visited && !OO.current)),
        noLandmarks: kO && !OO.insideDungeon && 0 === HO.length,
        background: nO ? {
          imageKey: nO.imageKey,
          fallbackImageKey: OO.zoneId,
          geometryKey: wO,
          label: EO(nO.labelKey),
          colour: nO.backgroundColour,
          ratio: gO
        } : null,
        connections: dO(OO.zones),
        minimap: nO ? {
          imageKey: nO.imageKey,
          fallbackImageKey: OO.zoneId,
          geometryKey: wO,
          label: EO(nO.labelKey),
          colour: nO.backgroundColour,
          caption: EO(OO.zoneId === LO ? "skyblockGame:zoneIsland" : nO.labelKey),
          width: (nO.bounds.mapMaxX - nO.bounds.mapMinX) / nO.minimapSpan * 100 + "%",
          height: (nO.bounds.mapMaxZ - nO.bounds.mapMinZ) / nO.minimapSpan * 100 + "%",
          markers: [...HO, ...hO]
        } : null
      }
    }

    function dO(OO) {
      const yO = new Set;
      return OO.flatMap((EO => EO.connections.flatMap((kO => {
        const LO = OO.find((OO => OO.id === kO)),
          zO = [EO.id, kO].sort().join("|");
        return !LO || yO.has(zO) ? [] : (yO.add(zO), [{
          id: `${EO.id}-${kO}`,
          start: EO.position,
          end: LO.position,
          explored: EO.visited && LO.visited
        }])
      }))))
    }
    var BO = EO(65506);
    class HO extends BO.e {}
    const QO = "skyblockMapView";
    class hO extends HO {
      constructor(OO, yO, EO) {
        let LO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          zO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          nO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(OO, LO, zO), this.requestTravel = yO, this.translate = EO, this.now = nO, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = OO => {
          this.tab = OO, this.feedbackKey = "", this.emit()
        }, this.travel = (OO, yO) => {
          if (!this.map || this.pending || this.zt) return;
          const EO = ("zone" === OO ? this.map.zones : this.map.landmarks).find((OO => OO.id === yO));
          if (EO) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in EO && !EO.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (EO.visited)
              if ("zone" === OO && yO === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const EO = ++this.nextRequestId;
                this.pending = {
                  requestId: EO,
                  expiresAt: this.now() + kO.e
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: OO,
                  mapTravelTargetId: yO,
                  mapTravelRequestId: EO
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
      setTranslator(OO) {
        this.translate = OO, this.emit()
      }
      Th(OO) {
        var yO;
        if (!this.zt)
          if ("entities" !== OO.kind)
            if ("open" !== OO.kind) {
              var EO, kO;
              if ("snapshot" === OO.kind)(null === (EO = OO.snapshot) || void 0 === EO ? void 0 : EO.zoneId) !== (null === (kO = this.map) || void 0 === kO ? void 0 : kO.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = OO.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === OO.kind) {
                var LO;
                OO.requestId === (null === (LO = this.pending) || void 0 === LO ? void 0 : LO.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (OO.requestId === (null === (yO = this.pending) || void 0 === yO ? void 0 : yO.requestId)) {
                var zO;
                this.pending = null, this.feedbackKey = null !== (zO = OO.errorKey) && void 0 !== zO ? zO : "", null === OO.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = OO.entities
      }
      xh() {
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
          presentation: this.map ? nO(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var VO = EO(404);
    const tO = 67.5 * Math.PI / 180;

    function gO(OO, yO) {
      const EO = Math.abs(OO);
      if (EO > tO || yO.trackHalfWidth <= 0) return null;
      const kO = yO.trackHalfWidth,
        LO = yO.screenHalfWidth / (yO.tanHalfFovX * Math.max(.5, Math.cos(yO.pitch))),
        zO = Math.min(Math.atan(.6 * kO / LO), .75 * tO),
        nO = LO * Math.tan(zO);
      let dO;
      if (EO <= zO) dO = LO * Math.tan(EO);
      else {
        const OO = tO - zO,
          yO = Math.max(0, LO * OO / (Math.cos(zO) ** 2 * (kO - nO)) - 1),
          BO = (EO - zO) / OO;
        dO = nO + (kO - nO) * (1 + yO) * BO / (1 + yO * BO)
      }
      return 50 + Math.sign(OO) * dO * 50 / kO
    }
    class wO {
      constructor(OO, yO) {
        this.map = OO, this.visited = yO, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = yO ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const OO = this.map.getSnapshot().map;
        return !OO || OO.insideDungeon ? [] : OO.landmarks.filter((OO => OO.visited === this.visited)).map((OO => {
          var yO, EO;
          return {
            id: `landmark:${OO.id}`,
            position: OO.position,
            icon: null !== (yO = OO.icon) && void 0 !== yO ? yO : "unknown",
            nameKey: null !== (EO = OO.nameKey) && void 0 !== EO ? EO : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class bO {
      constructor(OO, yO, EO, kO) {
        this.map = OO, this.kind = yO, this.position = EO, this.alive = kO, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = yO, this.range = "enemy" === yO ? 48 : 64, this.limit = 12
      }
      oR(OO) {
        if ("enemy" !== this.kind || this.alive(OO.Tz)) return this.position(OO.Tz)
      }
      getPoints() {
        const OO = [];
        for (const kO of this.map.getEntities()) {
          if (kO.kind !== this.kind || "enemy" === this.kind && !this.alive(kO.compassEntityId)) continue;
          const LO = this.position(kO.compassEntityId);
          var yO, EO;
          if (LO) OO.push({
            id: `${this.kind}:${kO.compassEntityId}`,
            Tz: kO.compassEntityId,
            kind: this.kind,
            icon: null !== (yO = kO.icon) && void 0 !== yO ? yO : kO.npcSkin ? `npc_${kO.npcSkin}` : this.kind,
            displayName: kO.displayName,
            position: LO,
            nameKey: null !== (EO = kO.nameKey) && void 0 !== EO ? EO : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return OO
      }
    }
    class DO {
      constructor(OO) {
        this.map = OO, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const OO = this.map.getSnapshot().map;
        return !OO || OO.insideDungeon ? [] : OO.portals.map((OO => {
          var yO;
          return {
            id: "portal:" + OO.id,
            kind: "portal",
            position: OO.position,
            nameKey: null !== (yO = OO.nameKey) && void 0 !== yO ? yO : "skyblockGame:compassUnvisitedZone",
            icon: OO.visited ? "dungeons" === OO.destination ? "portal_orange" : "portal" : "unknown",
            colour: OO.colour
          }
        }))
      }
    }
    class UO {
      constructor(OO) {
        this.target = OO, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const OO = this.target();
        return OO ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: OO.position,
          nameKey: OO.nameKey
        }] : []
      }
    }

    function RO(OO, yO, EO) {
      let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : OO.position;
      const LO = kO[0] - yO[0],
        zO = kO[2] - yO[2];
      return {
        ...OO,
        position: kO,
        offset: VO.c.computeShortestRotation(EO, (0, VO.nb)([LO, 0, zO])),
        distance: Math.hypot(LO, kO[1] - yO[1], zO)
      }
    }
    let KO;

    function cO(OO, yO) {
      var EO;
      return (null === (EO = KO) || void 0 === EO ? void 0 : EO.locale) !== yO && (KO = {
        locale: yO,
        near: new Intl.NumberFormat(yO, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(yO, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (OO < 10 ? KO.near : KO.far).format(OO)
    }
    class FO {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(OO) {
        return this.providers.set(OO.id, OO), this.refreshAt = 0, () => {
          this.providers.get(OO.id) === OO && (this.providers.delete(OO.id), this.refreshAt = 0)
        }
      }
      frame(OO, yO, EO) {
        if (EO >= this.refreshAt) {
          this.refreshAt = EO + 200, this.candidates = [];
          for (const yO of this.providers.values()) {
            if (!yO.enabled) continue;
            const EO = yO.getPoints().map((yO => {
              const EO = yO.position;
              return {
                point: yO,
                distance: Math.hypot(EO[0] - OO[0], EO[1] - OO[1], EO[2] - OO[2])
              }
            })).filter((OO => OO.distance <= yO.range)).sort(((OO, yO) => OO.distance - yO.distance)).slice(0, yO.limit);
            for (const {
                point: OO
              }
              of EO) this.candidates.push({
              provider: yO,
              point: OO
            })
          }
        }
        const kO = [];
        for (const {
            point: LO,
            provider: zO
          }
          of this.candidates) {
          if (!zO.enabled) continue;
          const EO = zO.oR ? zO.oR(LO) : LO.position;
          if (EO) {
            const zO = RO(LO, OO, yO, EO);
            Math.abs(zO.offset) <= tO && kO.push(zO)
          }
        }
        return kO
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var fO = EO(4119),
      GO = EO(58);
    const ZO = [{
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
      vO = ZO.length;

    function JO(OO) {
      return OO >= vO ? 1 : OO + 1
    }
    const pO = "skyblockQuests",
      mO = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      jO = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function sO(OO) {
      let yO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const EO = Math.max(0, Math.floor(OO)),
        kO = Math.floor(EO % 1e3 / 100),
        LO = Math.floor(EO / 1e3),
        zO = LO % 60,
        nO = Math.floor(LO / 60),
        dO = nO % 60,
        BO = Math.floor(nO / 60),
        HO = OO => OO < 10 ? `0${OO}` : String(OO),
        QO = yO ? `.${kO}` : "";
      return BO > 0 ? `${BO}:${HO(dO)}:${HO(zO)}${QO}` : `${dO}:${HO(zO)}${QO}`
    }
    const oO = "skyblockDevQuests",
      iO = "none",
      lO = {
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
      TO = "Compressed Messy Stone",
      uO = {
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
      qO = ["Stone", "Diorite", "Andesite", "Granite"],
      xO = new Set(qO),
      NO = (Object.keys(uO), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const IO = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function YO(OO, yO) {
      const EO = Math.floor(5 * OO / (2 * yO + 1));
      return Math.min(4, Math.max(0, EO))
    }
    var XO = EO(709);
    var aO = EO(40909);
    var CO = EO(65134),
      PO = EO(4114),
      rO = EO(24),
      WO = EO(11824);
    const AO = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      eO = 1e3;

    function SO(OO) {
      return Math.max(0, OO)
    }

    function MO(OO) {
      return 1 + .01 * SO(OO)
    }

    function Oy(OO) {
      return 1 + .005 * SO(OO)
    }

    function yy(OO) {
      return 1 + .005 * SO(OO)
    }

    function Ey(OO) {
      return .01 * SO(OO)
    }

    function ky(OO) {
      return 150 / (150 + SO(OO))
    }

    function Ly(OO) {
      return 1 + .002 * SO(OO)
    }

    function zy(OO) {
      return Math.round(10 * OO) / 10
    }

    function ny(OO, yO) {
      switch (OO) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: zy(100 * (Oy(yO) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: zy(100 * (MO(yO) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: zy(100 * (yy(yO) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: zy(100 * Ey(yO))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: zy(100 * (1 - ky(yO)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: zy(100 * (Ly(yO) - 1))
          }
      }
    }

    function dy(OO) {
      return "farming" === OO ? 200 : 100
    }

    function By(OO, yO) {
      if (!Number.isSafeInteger(OO) || OO < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const EO = dy(yO),
        kO = OO => function(OO, yO) {
          return dy(OO) * yO * (yO + 1) / 2
        }(yO, OO);
      let LO = Math.min(eO, Math.floor((Math.sqrt(8 * OO / EO + 1) - 1) / 2));
      return LO < eO && kO(LO + 1) <= OO ? LO++ : kO(LO) > OO && LO--, {
        totalXp: OO,
        level: LO,
        xpIntoLevel: OO - kO(LO),
        xpForNextLevel: LO === eO ? null : EO * (LO + 1)
      }
    }
    const Hy = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function Qy(OO) {
      return Hy.has(OO)
    }
    const hy = new Set(VO.hb);

    function Vy(OO) {
      return hy.has(OO)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const ty = {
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
      gy = {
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
      wy = {
        ...gy,
        ...Object.fromEntries(Object.entries(NO).map((OO => {
          let [yO, EO] = OO;
          return [yO, 9 * gy[EO]]
        })))
      },
      by = {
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
      Dy = {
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
    const Uy = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      Ry = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function Ky(OO) {
      return `rgb(${Ry[OO].join(", ")})`
    }

    function cy(OO, yO, EO) {
      if (!EO) return OO(yO);
      const kO = {};
      for (const [LO, zO] of Object.entries(EO)) kO[LO] = "string" === typeof zO ? zO : OO(zO.translationKey);
      return OO(yO, kO)
    }
    class Fy {
      constructor(OO, yO) {
        this.now = OO, this.getJournal = yO, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(OO) {
        const yO = fy(OO);
        if (yO) this.pending.push(OO);
        else {
          const yO = this.pending.findIndex(fy);
          this.pending.splice(-1 === yO ? this.pending.length : yO, 0, OO)
        }
        return (null === this.current || null !== this.followUp && !yO) && (this.advance(), !0)
      }
      setHeld(OO) {
        return this.held = OO, !OO && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      xh() {
        const OO = this.getJournal(),
          yO = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === yO ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === yO || void 0 === yO ? void 0 : yO.kind) && OO && OO.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === yO || void 0 === yO ? void 0 : yO.kind)) {
          const OO = this.findFollowUp(this.current);
          if ("step" !== (null === OO || void 0 === OO ? void 0 : OO.kind) || OO.questId !== yO.questId || OO.step.id !== yO.step.id) return this.showFollowUp(OO, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(OO, yO, EO) {
        var kO, LO, zO, nO;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, OO, EO);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, OO);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, OO, yO);
        const {
          questCompletionKind: dO,
          questCompletionNameKey: BO
        } = this.current, HO = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, QO = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, hO = "step" === (null === (kO = this.followUp) || void 0 === kO ? void 0 : kO.kind) ? this.followUp : null, VO = "explore" === (null === (LO = this.followUp) || void 0 === LO ? void 0 : LO.kind);
        let tO;
        return tO = VO ? OO("skyblockGame:questExploreTitle") : null !== hO ? "quest" === dO ? OO("skyblockGame:questNextQuestTitle", {
          quest: OO(hO.questNameKey)
        }) : OO("skyblockGame:questNextStepTitle") : OO("started" === dO ? "skyblockGame:questStartedTitle" : "quest" === dO ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? dO : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: tO,
          name: VO ? yO("skyblockGame:questExploreName") : null !== hO ? cy(yO, hO.step.nameKey, hO.step.nameParams) : cy(yO, BO, HO),
          description: VO ? yO("skyblockGame:questExploreDescription") : null === hO ? null : cy(yO, hO.step.descriptionKey, hO.step.descriptionParams),
          reward: null === this.followUp && QO > 0 ? yO("skyblockGame:questCoinRewardSuffix", {
            amount: QO.toLocaleString(EO)
          }) : null,
          iconItem: null !== (zO = null === hO || void 0 === hO ? void 0 : hO.step.questIconItem) && void 0 !== zO ? zO : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== hO && (null === (nO = this.getJournal()) || void 0 === nO ? void 0 : nO.trackedQuestId) === hO.questId ? hO.step.nameKey : null
        }
      }
      getSkillLevelView(OO, yO, EO) {
        let {
          skill: kO,
          beforeLevel: LO,
          level: zO
        } = OO;
        const nO = ny(kO, LO),
          dO = ny(kO, zO);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: yO(`skyblockGame:${kO}`),
          name: yO("skyblockGame:skillLevelUp", {
            to: zO.toLocaleString(EO)
          }),
          description: nO.percent === dO.percent ? null : yO(`${dO.translationKey}Change`, {
            before: nO.percent.toLocaleString(EO),
            after: dO.percent.toLocaleString(EO)
          }),
          reward: null,
          iconItem: Uy[kO],
          accent: Ky(kO),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(OO, yO) {
        let {
          landmarkNameKey: EO
        } = OO;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: yO("skyblockGame:landmarkDiscovered"),
          name: yO(EO),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(OO, yO, EO) {
        let {
          titleKey: kO,
          textKey: LO,
          params: zO = {},
          nameKeys: nO = {},
          iconItem: dO = null
        } = OO;
        const BO = {
          ...zO
        };
        for (const [HO, QO] of Object.entries(nO)) BO[HO] = yO(QO);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: yO(kO),
          name: EO(LO, BO),
          description: null,
          reward: null,
          iconItem: dO,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var OO;
        if (null !== this.followUp) return 5600;
        switch (null === (OO = this.current) || void 0 === OO ? void 0 : OO.questCompletionKind) {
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
      showFollowUp(OO, yO) {
        null === OO || this.held ? this.advance() : (this.followUp = OO, this.token++, this.shownAt = this.now(), this.expiresAt = null !== yO && void 0 !== yO ? yO : this.shownAt + this.durationMs())
      }
      findFollowUp(OO) {
        var yO;
        const EO = this.getJournal();
        if (!EO || this.hasPendingQuestPopup() || fy(OO)) return null;
        const kO = "started" === OO.questCompletionKind ? EO.active.some((yO => yO.id === OO.questCompletionQuestId)) : "quest" === OO.questCompletionKind ? EO.completed.some((yO => yO.id === OO.questCompletionQuestId)) : [...EO.active, ...EO.completed].some((yO => yO.id === OO.questCompletionQuestId && yO.subquests.some((yO => yO.id === OO.questCompletionStepId && "completed" === yO.status))));
        if (!kO) return null;
        if ("quest" === OO.questCompletionKind && 0 === EO.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const LO = EO.active.find((OO => OO.id === EO.trackedQuestId)),
          zO = null !== (yO = null === LO || void 0 === LO ? void 0 : LO.subquests.find((OO => "ready" === OO.status))) && void 0 !== yO ? yO : null === LO || void 0 === LO ? void 0 : LO.subquests.find((OO => "active" === OO.status));
        return zO ? {
          kind: "step",
          questId: LO.id,
          questNameKey: LO.nameKey,
          step: zO
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((OO => !fy(OO)))
      }
      advance() {
        var OO;
        this.current = this.held ? null : null !== (OO = this.pending.shift()) && void 0 !== OO ? OO : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function fy(OO) {
      return Gy(OO.questCompletionKind)
    }

    function Gy(OO) {
      return "skillLevel" === OO || "landmark" === OO || "npcNote" === OO
    }
    var Zy = EO(65554),
      vy = EO(65610),
      Jy = EO(65329),
      py = EO(3804);
    const my = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function jy(OO) {
      const yO = new py.f(OO);
      return {
        radius: 45,
        squareness: 3,
        wobbles: my.map((OO => {
          let {
            lobes: EO,
            amount: kO
          } = OO;
          return {
            lobes: EO[Math.floor(yO.next() * EO.length)],
            amount: kO[0] + yO.next() * (kO[1] - kO[0]),
            phase: 2 * yO.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function sy(OO) {
      let {
        radius: yO,
        squareness: EO,
        wobbles: kO,
        samples: LO
      } = OO;
      const zO = [];
      for (let nO = 0; nO < LO; nO++) {
        const OO = 2 * Math.PI * nO / LO,
          dO = Math.cos(OO),
          BO = Math.sin(OO),
          HO = yO * (Math.abs(dO) ** EO + Math.abs(BO) ** EO) ** (-1 / EO) * kO.reduce(((yO, EO) => {
            let {
              lobes: kO,
              amount: LO,
              phase: zO
            } = EO;
            return yO + LO * Math.sin(kO * OO + zO)
          }), 1);
        zO.push(`${(50+HO*dO).toFixed(2)} ${(50+HO*BO).toFixed(2)}`)
      }
      return `M${zO.join("L")}Z`
    }
    var oy = EO(4524);
    const iy = ".InGameHeaderContainer, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class ly {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.zt = !1, this.mountCompass = OO => {
          var yO;
          if (null === (yO = this.stopLayout) || void 0 === yO || yO.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !OO || this.zt) return;
          const EO = OO.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: OO,
            track: EO,
            label: OO.querySelector(".SkyblockCompassLabel")
          }, EO.replaceChildren();
          for (let LO = 0; LO < 4; LO++) {
            const OO = document.createElement("span");
            OO.className = "SkyblockCompassCardinal", EO.appendChild(OO), this.cardinals.push(OO)
          }
          const kO = (0, Jy.b)(iy, [OO], this.layout);
          this.stopLayout = () => {
            kO(), EO.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = OO => {
          this.terrain = this.zt ? null : OO, this.render(this.frame)
        }, this.mountMinimapSearchArea = OO => {
          this.mountSearchArea("minimap", OO)
        }, this.mountMapSearchArea = OO => {
          this.mountSearchArea("map", OO)
        }, this.mountPlayer = OO => {
          this.player = this.zt ? null : OO, this.render(this.frame)
        }, this.mountWaypoint = OO => {
          var yO, EO;
          if (null === (yO = this.stopWaypoint) || void 0 === yO || yO.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !OO || this.zt) return;
          const kO = OO.querySelector(".SkyblockQuestWaypointMarker");
          kO.replaceChildren((0, vy.c)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: OO,
            marker: kO,
            clip: OO.querySelector(".SkyblockQuestWaypointTextClip"),
            text: OO.querySelector(".SkyblockQuestWaypointText"),
            label: OO.querySelector(".SkyblockQuestWaypointLabel"),
            distance: OO.querySelector(".SkyblockQuestWaypointDistance"),
            hint: OO.querySelector(".SkyblockQuestWaypointHint")
          };
          const LO = () => {
              this.waypointMarkerSize = {
                width: kO.offsetWidth,
                height: kO.offsetHeight
              }, this.waypointInset = {
                x: kO.offsetWidth / 2 + 8,
                top: kO.offsetHeight + 8,
                bottom: 8
              }
            },
            zO = new ResizeObserver((() => {
              LO(), this.render(this.frame)
            }));
          zO.observe(kO, {
            box: "border-box"
          });
          const nO = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", nO), null === (EO = window.visualViewport) || void 0 === EO || EO.addEventListener("resize", nO), this.stopWaypoint = () => {
            var OO;
            zO.disconnect(), window.removeEventListener("resize", nO), null === (OO = window.visualViewport) || void 0 === OO || OO.removeEventListener("resize", nO)
          }, nO(), LO(), this.render(this.frame)
        }, this.mountWaypointOrigin = OO => {
          var yO;
          if (null === (yO = this.stopWaypointOrigin) || void 0 === yO || yO.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = OO && !this.zt ? Number(OO.dataset.notificationToken) : null, OO && !this.zt && !(0, oy.b)()) {
            const yO = {
              nameKey: OO.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = yO;
            const EO = () => {
                const EO = OO.getBoundingClientRect();
                yO.x = (EO.left + EO.width / 2) / window.innerWidth * 100, yO.y = (EO.top + EO.height / 2) / window.innerHeight * 100
              },
              kO = new ResizeObserver(EO);
            kO.observe(OO.parentElement), kO.observe(OO), window.addEventListener("resize", EO), this.stopWaypointOrigin = () => {
              kO.disconnect(), window.removeEventListener("resize", EO)
            }, EO()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const OO = this.compass.root,
            yO = getComputedStyle(OO),
            EO = getComputedStyle(document.documentElement),
            kO = parseFloat(EO.fontSize),
            LO = parseFloat(yO.getPropertyValue("--compass-icon-size")) * kO,
            zO = "1" === yO.getPropertyValue("--compass-fit-top").trim(),
            nO = zO ? 1 : 8,
            dO = Array.from(document.querySelectorAll(iy), (OO => {
              var yO;
              return (null !== (yO = OO.querySelector(".MiddleTextTop")) && void 0 !== yO ? yO : OO).getBoundingClientRect()
            })).filter((OO => OO.width > 0 && OO.height > 0));
          let BO = (parseFloat(EO.getPropertyValue("--notchTop")) || 0) + nO,
            HO = "";
          if (zO) {
            const yO = window.innerWidth / 2,
              EO = OO.getBoundingClientRect().height,
              zO = [BO, ...dO.map((OO => Math.max(BO, OO.bottom + nO)))].sort(((OO, yO) => OO - yO));
            for (const OO of zO) {
              let zO = yO - 8;
              for (const kO of dO) kO.bottom + nO <= OO || kO.top >= OO + EO + nO || (zO = Math.min(zO, kO.right <= yO ? yO - kO.right - 8 : kO.left - yO - 8));
              const QO = 2 * zO - LO;
              if (QO >= 16 * kO) {
                HO = `${QO}px`, BO = OO;
                break
              }
            }
          }
          OO.style.maxWidth !== HO && (OO.style.maxWidth = HO);
          const QO = OO.getBoundingClientRect(),
            hO = this.compassSize.trackHalfWidth;
          if (QO.width > 0) {
            const OO = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: OO.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * LO / OO.width
          }
          if (!HO)
            for (const VO of dO) VO.right > QO.left - 8 && VO.left < QO.right + 8 && (BO = Math.max(BO, VO.bottom + nO));
          OO.style.top = `${BO}px`, this.compassSize.trackHalfWidth !== hO && this.render(this.frame)
        }
      }
      mountSearchArea(OO, yO) {
        this.searchAreas[OO] = this.zt ? null : yO, this.render(this.frame)
      }
      render(OO) {
        if (this.zt) return;
        if (this.frame = OO, this.compass && (Ty(this.compass.root, !OO), OO)) {
          const yO = this.compassSize.trackHalfWidth / 50;
          OO.compass.cardinals.forEach(((OO, EO) => {
            const kO = this.cardinals[EO];
            kO.textContent !== OO.name && (kO.textContent = OO.name), Ty(kO, OO.hidden), kO.style.translate = OO.left * yO + "px"
          }));
          const EO = new Set;
          OO.compass.markers.forEach(((kO, LO) => {
            var zO;
            EO.add(kO.id);
            let nO = this.markers.get(kO.id);
            nO || (nO = document.createElement("span"), nO.className = "SkyblockCompassMarker", this.markers.set(kO.id, nO), this.compass.track.appendChild(nO)), nO.dataset.icon !== kO.icon && (nO.dataset.icon = kO.icon, nO.replaceChildren((0, vy.c)(kO.icon))), nO.style.color = null !== (zO = kO.colour) && void 0 !== zO ? zO : "", nO.style.translate = kO.left * yO + "px", nO.style.zIndex = String(OO.compass.markers.length - LO), nO.title !== kO.name && (nO.title = kO.name)
          }));
          for (const [OO, kO] of this.markers) EO.has(OO) || (kO.remove(), this.markers.delete(OO));
          this.compass.label.textContent !== OO.compass.label && (this.compass.label.textContent = OO.compass.label)
        }
        this.terrain && (Ty(this.terrain, !(null !== OO && void 0 !== OO && OO.minimap)), null !== OO && void 0 !== OO && OO.minimap && (this.terrain.style.transform = OO.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", OO.minimap.iconRotation)));
        const yO = null === OO || void 0 === OO ? void 0 : OO.searchArea;
        for (const EO of [this.searchAreas.minimap, this.searchAreas.map])
          if (EO && (Ty(EO, !yO), yO)) {
            if (this.searchAreaPath.seed !== yO.shapeSeed && (this.searchAreaPath = {
                seed: yO.shapeSeed,
                d: sy(jy(yO.shapeSeed))
              }), EO.dataset.shapeSeed !== yO.shapeSeed) {
              EO.dataset.shapeSeed = yO.shapeSeed;
              for (const OO of EO.querySelectorAll("path")) OO.setAttribute("d", this.searchAreaPath.d)
            }
            EO.style.left = `${yO.left}%`, EO.style.top = `${yO.top}%`, EO.style.width = `${yO.width}%`, EO.style.height = `${yO.height}%`
          } if (this.player && (Ty(this.player, !(null !== OO && void 0 !== OO && OO.player) || OO.player.hidden), null !== OO && void 0 !== OO && OO.player && (this.player.style.left = `${OO.player.left}%`, this.player.style.top = `${OO.player.top}%`, this.player.style.setProperty("--map-player-rotation", OO.player.rotation))), this.waypoint) {
          const {
            root: yO,
            marker: EO,
            clip: kO,
            text: LO,
            label: zO,
            distance: nO,
            hint: dO
          } = this.waypoint, BO = !(null !== OO && void 0 !== OO && OO.waypoint) || null !== OO.waypoint.popupToken && OO.waypoint.popupToken !== this.waypointOriginToken;
          Ty(yO, BO);
          let HO = 1;
          const QO = this.waypointLaunch;
          if (!BO && QO && OO.waypoint.nameKey === QO.nameKey) {
            const OO = performance.now();
            QO.startedAt ??= OO, HO = Math.min(1, Math.max(0, (OO - QO.startedAt - 450) / 1e3)), EO.style.opacity = String(Math.min(1, (OO - QO.startedAt) / 150)), 1 === HO && (this.waypointLaunch = null)
          } else EO.style.opacity = "", QO && null !== QO.startedAt && (this.waypointLaunch = null);
          if (yO.classList.toggle("Launching", HO < 1), null !== OO && void 0 !== OO && OO.waypoint) {
            const yO = this.waypointInset,
              BO = "quest_talk" === OO.waypoint.markerIcon ? function(OO, yO, EO) {
                if (!OO.text || null === OO.blockHeight || 0 === OO.nearness) return OO;
                const kO = OO.blockHeight / 100 * EO.height,
                  LO = -OO.nearness * (uy * kO + yO.width / 2),
                  zO = OO.nearness * (qy * kO + yO.height / 2);
                return {
                  ...OO,
                  text: {
                    x: OO.text.x + LO / EO.width * 100,
                    y: OO.text.y + zO / EO.height * 100
                  }
                }
              }(OO.waypoint, this.waypointMarkerSize, this.viewport) : OO.waypoint,
              hO = (0, Zy.c)(BO, yO, this.viewport),
              VO = HO * HO * (3 - 2 * HO),
              tO = HO < 1 ? QO.x + (hO.x - QO.x) * VO : hO.x,
              gO = HO < 1 ? QO.y + (hO.y - QO.y) * VO : hO.y;
            EO.style.translate = `${tO}vw ${gO}vh`, kO.style.clipPath = `inset(${yO.top}px ${yO.x}px ${yO.bottom}px)`, Ty(LO, HO < 1 || !OO.waypoint.text), LO.style.opacity = String(1 - OO.waypoint.nearness), OO.waypoint.text && (LO.style.translate = `${OO.waypoint.text.x}vw ${OO.waypoint.text.y}vh`), zO.textContent !== OO.waypoint.name && (zO.textContent = OO.waypoint.name), this.markerIcon !== OO.waypoint.markerIcon && (this.markerIcon = OO.waypoint.markerIcon, EO.replaceChildren((0, vy.c)(this.markerIcon))), nO.textContent !== OO.waypoint.distance && (nO.textContent = OO.waypoint.distance), Ty(dO, null === OO.waypoint.hint), null !== OO.waypoint.hint && dO.textContent !== OO.waypoint.hint && (dO.textContent = OO.waypoint.hint)
          }
        }
      }
      dispose() {
        var OO, yO;
        this.mountWaypointOrigin(null), this.render(null), null === (OO = this.stopLayout) || void 0 === OO || OO.call(this), this.stopLayout = null, null === (yO = this.stopWaypoint) || void 0 === yO || yO.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.zt = !0
      }
    }

    function Ty(OO, yO) {
      OO.hidden !== yO && (OO.hidden = yO)
    }
    const uy = .55,
      qy = .6;
    var xy = EO(65789);
    const Ny = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class Iy {
      constructor(OO, yO, EO, kO) {
        this.map = OO, this.quests = yO, this.compass = EO, this.display = new ly, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.zt = !1, this.snapshot = null, this.texts = new Map, this.translate = kO
      }
      setTranslator(OO, yO) {
        this.translate = OO, this.locale = yO, this.metresFormat = new Intl.NumberFormat(yO), this.texts.clear()
      }
      translateCached(OO, yO) {
        const EO = void 0 === yO ? OO : `${OO} ${yO}`;
        let kO = this.texts.get(EO);
        return void 0 === kO && (this.texts.size >= 500 && this.texts.clear(), kO = this.translate(OO, void 0 === yO ? void 0 : {
          distance: yO
        }), this.texts.set(EO, kO)), kO
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(OO, yO, EO) {
        if (this.zt) return;
        if (!OO) return this.snapshot = null, void this.display.render(null);
        const kO = this.map.getSnapshot().map,
          LO = EO.cameraHeading,
          nO = {
            ...this.display.compassSize,
            tanHalfFovX: EO.tanHalfFovX,
            pitch: EO.cameraPitch
          },
          dO = [];
        if (kO)
          for (const zO of this.compass.frame(OO, LO, yO)) {
            const OO = gO(zO.offset, nO);
            null !== OO && dO.push({
              ...zO,
              left: OO
            })
          }
        const BO = function(OO, yO) {
            const EO = [],
              kO = OO => "quest" === OO.kind ? OO.distance - 1 : OO.distance,
              LO = [...OO].sort(((OO, yO) => kO(OO) - kO(yO) || OO.id.localeCompare(yO.id)));
            for (const zO of LO) {
              let OO = !1;
              if ("quest" !== zO.kind)
                for (const kO of EO)
                  if (Math.abs(kO.left - zO.left) < yO) {
                    OO = !0;
                    break
                  } OO || EO.push(zO)
            }
            return EO
          }(dO, this.display.compassSpacing),
          HO = function(OO) {
            let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              EO = null;
            for (const kO of OO) Math.abs(kO.offset) <= yO && (!EO || kO.distance < EO.distance || kO.distance === EO.distance && Math.abs(kO.offset) < Math.abs(EO.offset)) && (EO = kO);
            return EO
          }(BO),
          QO = OO => {
            var yO;
            return null !== (yO = OO.displayName) && void 0 !== yO ? yO : this.translateCached(OO.nameKey)
          },
          hO = {
            compass: {
              markers: BO.map((OO => ({
                id: OO.id,
                icon: OO.icon,
                colour: OO.colour,
                name: QO(OO),
                left: OO.left
              }))),
              cardinals: xy.e.map((OO => {
                let {
                  name: yO,
                  bearing: EO
                } = OO;
                const kO = gO(VO.c.computeShortestRotation(LO, EO), nO);
                return {
                  name: yO,
                  left: null !== kO && void 0 !== kO ? kO : 0,
                  hidden: null === kO
                }
              })),
              label: HO ? `${QO(HO)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",cO(HO.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== kO && void 0 !== kO && kO.background) {
          const yO = OO[0] - kO.mapOrigin[0],
            EO = OO[2] - kO.mapOrigin[2],
            {
              rotation: nO,
              transform: dO
            } = (0, zO.e)(yO, EO, LO, kO.background.bounds);
          hO.minimap = {
            transform: dO,
            iconRotation: -nO + "rad"
          };
          const [BO, HO] = (0, zO.d)(yO, EO, kO.background.bounds);
          hO.player = {
            left: BO,
            top: HO,
            hidden: BO < 0 || HO < 0 || BO > 100 || HO > 100,
            rotation: -nO + "rad"
          }
        }
        const {
          waypoint: tO
        } = this.quests.getSnapshot();
        if ("search" === (null === tO || void 0 === tO ? void 0 : tO.questMarkerIcon) && null !== kO && void 0 !== kO && kO.background) {
          const {
            bounds: OO
          } = kO.background, [yO, EO] = (0, zO.d)(tO.position[0] - kO.mapOrigin[0], tO.position[2] - kO.mapOrigin[2], OO);
          hO.searchArea = {
            left: yO,
            top: EO,
            width: 6400 / (OO.mapMaxX - OO.mapMinX),
            height: 6400 / (OO.mapMaxZ - OO.mapMinZ),
            shapeSeed: tO.nameKey
          }
        }
        const wO = this.quests.getNotificationSnapshot(),
          bO = "completion" === (null === wO || void 0 === wO ? void 0 : wO.phase) && !Gy(wO.kind);
        if (tO && !bO) {
          const yO = Math.hypot(...tO.position.map(((yO, EO) => yO - OO[EO]))),
            kO = Math.round(yO),
            LO = "talk" === tO.questMarkerIcon ? Math.min(1, Math.max(0, (10 - yO) / 5)) : 0,
            zO = EO.projectWorldPosToViewport(tO.position),
            nO = zO && EO.projectWorldPosToViewport([tO.position[0], tO.position[1] - 1, tO.position[2]]);
          hO.waypoint = {
            ...EO.projectWorldPosToScreenPos(tO.position),
            text: zO,
            nearness: LO * LO * (3 - 2 * LO),
            blockHeight: zO && nO ? nO.y - zO.y : null,
            name: this.translateCached(tO.nameKey),
            nameKey: tO.nameKey,
            markerIcon: tO.questMarkerIcon ? Ny[tO.questMarkerIcon] : "quest",
            popupToken: (null === wO || void 0 === wO ? void 0 : wO.waypointNameKey) === tO.nameKey ? wO.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(kO)),
            hint: "search" === tO.questMarkerIcon && Math.hypot(tO.position[0] - OO[0], tO.position[2] - OO[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = hO, this.display.render(hO)
      }
      dispose() {
        this.zt = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const Yy = "skyblockSkillsView";
    class Xy extends HO {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          EO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : OO => OO,
          kO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          LO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : OO => OO;
        super(OO, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = yO, this.translate = EO, this.locale = kO, this.itemName = LO, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = OO => {
          this.selected = OO, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(OO, yO, EO) {
        this.translate = OO, yO !== this.locale && (this.numberFormat = new Intl.NumberFormat(yO)), this.locale = yO, this.itemName = EO, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(OO) {
        let yO = this.skillText.get(OO);
        return yO || (yO = {
          label: this.translate(`skyblockGame:${OO}`),
          description: this.translate(`skyblockGame:${OO}Description`)
        }, this.skillText.set(OO, yO)), yO
      }
      sources(OO) {
        if ("mining" === OO || "fishing" === OO) return this.buildSources(OO);
        let yO = this.sourceText.get(OO);
        return yO || (yO = this.buildSources(OO), this.sourceText.set(OO, yO)), yO
      }
      buildSources(OO) {
        const yO = this.translate;
        return "exploration" === OO ? [yO("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), yO("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === OO ? [yO("skyblockGame:logSource", {
          xp: this.number(ty["Maple Log"])
        })] : "combat" === OO ? [yO("skyblockGame:creatureKillSource"), yO("skyblockGame:noEnvironmentalXp")] : "farming" === OO ? [yO("skyblockGame:cropSource", {
          xp: this.number(by["Wheat|FreshlyGrown"])
        }), yO("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), yO("skyblockGame:noYoungCropXp")] : Object.entries("mining" === OO ? wy : Dy).map((OO => {
          let [EO, kO] = OO;
          return yO("skyblockGame:itemXpSource", {
            item: this.itemName(EO),
            xp: this.number(kO)
          })
        }))
      }
      number(OO) {
        return this.numberFormat.format(OO)
      }
      benefit(OO, yO) {
        const EO = ny(OO, yO);
        return this.translate(EO.translationKey, {
          bonus: this.number(EO.percent)
        })
      }
      Th(OO) {
        if (!this.zt) {
          if ("snapshot" === OO.kind) this.progress = OO.progress, this.pending.clear(), this.recent = null;
          else if ("award" === OO.kind && this.progress) {
            const {
              award: yO
            } = OO;
            this.progress = {
              ...this.progress,
              [yO.skill]: yO.after
            };
            for (const [OO, kO] of this.pending) kO.skill === yO.skill && this.pending.delete(OO);
            const EO = yO.after.level > yO.before.level;
            this.recordGain(yO.skill, yO.amount, EO ? ++this.nextLevelUpToken : null), EO && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: yO.skill,
              beforeLevel: yO.before.level,
              level: yO.after.level
            })
          } else {
            if ("rejectBlock" === OO.kind) return void this.rejectBlock(OO.position);
            if ("open" === OO.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(OO, yO, EO) {
        if (!this.progress || this.zt || EO) return;
        const kO = function(OO, yO) {
          const EO = OO.split("|")[0];
          return "Air" === yO || yO === `Barkless ${OO}` ? Object.hasOwn(ty, EO) ? {
            skill: "foraging",
            amount: ty[EO]
          } : "Air" !== yO ? null : Object.hasOwn(wy, OO) ? {
            skill: "mining",
            amount: wy[OO]
          } : Qy(OO) ? {
            skill: "farming",
            amount: 10
          } : Vy(OO) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(by, OO) ? {
            skill: "farming",
            amount: by[OO]
          } : Object.hasOwn(uO, OO) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(yO, "Air");
        if (!kO) return;
        const LO = OO.join(",");
        if (this.pending.has(LO)) return;
        const zO = this.predictedProgress(kO.skill).totalXp + kO.amount;
        Number.isSafeInteger(zO) && (this.pending.set(LO, {
          ...kO,
          expires: this.now() + 2e3
        }), this.recordGain(kO.skill, 0), this.emit())
      }
      rejectBlock(OO) {
        this.pending.delete(OO.join(",")) && this.emit()
      }
      xh() {
        if (this.zt) return;
        let OO = !1;
        for (const [yO, EO] of this.pending) EO.expires <= this.now() && (this.pending.delete(yO), OO = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, OO = !0), OO && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(OO, yO) {
        var EO, kO;
        let LO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const zO = (null === (EO = this.recent) || void 0 === EO ? void 0 : EO.skill) === OO && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          nO = (null === (kO = this.recent) || void 0 === kO ? void 0 : kO.skill) === OO && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: OO,
          confirmed: zO + yO,
          expires: this.now() + 3e3,
          levelUpToken: null !== LO && void 0 !== LO ? LO : nO
        }
      }
      pendingXp(OO) {
        let yO = 0;
        for (const EO of this.pending.values()) EO.skill === OO && (yO += EO.amount);
        return yO
      }
      predictedProgress(OO) {
        const yO = this.progress[OO],
          EO = this.pendingXp(OO);
        return EO ? By(yO.totalXp + EO, OO) : yO
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var OO, yO, EO;
        const kO = this.progress ? AO.map((OO => {
            const yO = this.predictedProgress(OO);
            return {
              ...this.text(OO),
              icon: Uy[OO],
              benefit: this.benefit(OO, yO.level),
              sources: this.sources(OO),
              id: OO,
              selected: OO === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(yO.level)
              }),
              xp: null === yO.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(yO.xpIntoLevel),
                target: this.number(yO.xpForNextLevel)
              }),
              percent: null === yO.xpForNextLevel ? 100 : Math.min(100, yO.xpIntoLevel / yO.xpForNextLevel * 100)
            }
          })) : [],
          LO = kO.find((OO => {
            var yO;
            return OO.id === (null === (yO = this.recent) || void 0 === yO ? void 0 : yO.skill)
          })),
          zO = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: kO,
          detail: null !== (OO = kO.find((OO => OO.selected))) && void 0 !== OO ? OO : null,
          overallLevel: this.progress ? AO.reduce(((OO, yO) => OO + this.predictedProgress(yO).level), 0) : null,
          hud: LO && zO > 0 ? {
            skill: LO,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(zO)
            }),
            levelUpToken: null !== (yO = null === (EO = this.recent) || void 0 === EO ? void 0 : EO.levelUpToken) && void 0 !== yO ? yO : null,
            colour: Ky(LO.id)
          } : null
        }
      }
    }
    const ay = Math.max(1600, 600, 950) + 400,
      Cy = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      Py = "skyblockQuestsView",
      ry = "skyblockQuestNotificationView";
    class Wy extends HO {
      constructor(OO, yO, EO) {
        let LO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          zO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          nO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          dO = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(OO, LO, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = yO, this.translate = EO, this.now = zO, this.locale = nO, this.publishNotification = dO, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var OO, yO;
          this.selected = null !== (OO = null === (yO = this.authoritative) || void 0 === yO ? void 0 : yO.trackedQuestId) && void 0 !== OO ? OO : null, this.show()
        }, this.select = OO => {
          this.selected = OO, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const OO = this.snapshot.detail;
          !this.zt && null !== OO && void 0 !== OO && OO.canTrack && (this.trackReplyDeadline = this.now() + kO.e, this.requestTracking(OO.id), this.emit())
        }, this.viewDialogue = () => {
          const OO = this.snapshot.detail;
          var yO;
          OO && (null === (yO = this.onViewDialogue) || void 0 === yO || yO.call(this, OO.id))
        }, this.notifications = new Fy(zO, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var OO, yO;
        return null !== (OO = null === (yO = this.authoritative) || void 0 === yO ? void 0 : yO.trackedQuestId) && void 0 !== OO ? OO : null
      }
      notify(OO) {
        !this.zt && this.notifications.enqueue(OO) && this.emitNotification()
      }
      setNotificationsHeld(OO) {
        (this.notifications.setHeld(OO) || OO) && this.emitNotification()
      }
      xh() {
        var OO, yO;
        if (this.zt) return;
        this.notifications.xh() && this.emitNotification();
        let EO = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, EO = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, EO = !0);
        const kO = Ay(this.authoritative);
        null !== kO && void 0 !== kO && null !== (OO = kO.questClock) && void 0 !== OO && OO.running && this.clockText(kO) !== (null === (yO = this.snapshot.tracked) || void 0 === yO ? void 0 : yO.clock) && (EO = !0), EO && this.emit()
      }
      setTranslator(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = OO, this.locale = yO, this.emitNotification(), this.emit()
      }
      Th(OO) {
        if (!this.zt)
          if ("completion" === OO.kind) this.notify(OO.questCompletion);
          else if ("landmark" === OO.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: OO.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === OO.kind) {
          var yO, EO, kO;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: OO.npcNoteTitleKey,
            textKey: OO.npcNoteTextKey,
            params: null !== (yO = OO.npcNoteParams) && void 0 !== yO ? yO : {},
            nameKeys: null !== (EO = OO.npcNoteNameKeys) && void 0 !== EO ? EO : {},
            iconItem: null !== (kO = OO.npcNoteIconItem) && void 0 !== kO ? kO : null
          })
        } else if ("open" === OO.kind) this.show();
        else if ("guidance" === OO.kind) this.waypoint = OO.waypoint, this.compassTarget = OO.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === OO.kind) {
          this.authoritative = OO.snapshot, this.notifications.xh() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const yO = this.trackedStepPulse;
          this.updateTrackedStepPulse(OO.snapshot), this.emit(), this.trackedStepPulse > yO && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.zt || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var OO;
        return null !== (OO = this.translateWithIcons) && void 0 !== OO ? OO : this.translate
      }
      clockText(OO) {
        const yO = OO.questClock;
        if (!yO) return null;
        const EO = yO.elapsedMs + (yO.running ? this.now() - this.receivedAt : 0);
        return void 0 === yO.countdownFromMs ? sO(EO, !1) : sO(1e3 * Math.ceil(Math.max(0, yO.countdownFromMs - EO) / 1e3), !1)
      }
      updateTrackedStepPulse(OO) {
        var yO, EO, kO;
        const LO = Ay(OO);
        if (!LO) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const zO = OO => LO.subquests.filter((yO => OO(yO.status))).map((OO => OO.id)),
          nO = zO((OO => "completed" === OO || "skipped" === OO)),
          dO = zO((OO => "locked" !== OO)),
          BO = (null === (yO = this.trackedSteps) || void 0 === yO ? void 0 : yO.questId) === LO.id && LO.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (BO) {
          const OO = nO.filter((OO => !BO.finished.has(OO))),
            yO = zO((OO => "active" === OO || "ready" === OO)).filter((OO => !BO.unlocked.has(OO)));
          OO.length > 0 && this.trackedStepPulse++, (OO.length > 0 || yO.length > 0) && (this.trackedChange = {
            finished: new Set(OO),
            unlocked: new Set(yO),
            expiresAt: this.now() + ay
          })
        } else {
          var HO;
          this.trackedStepPulse = (null === (HO = this.trackedSteps) || void 0 === HO ? void 0 : HO.questId) === LO.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: LO.id,
          progress: LO.progress,
          finished: new Set([...null !== (EO = null === BO || void 0 === BO ? void 0 : BO.finished) && void 0 !== EO ? EO : [], ...nO]),
          unlocked: new Set([...null !== (kO = null === BO || void 0 === BO ? void 0 : BO.unlocked) && void 0 !== kO ? kO : [], ...dO])
        }
      }
      entry(OO, yO) {
        var EO, kO;
        const LO = OO.id === (null === (EO = this.authoritative) || void 0 === EO ? void 0 : EO.trackedQuestId),
          zO = null !== this.trackReplyDeadline,
          nO = this.questTextTranslator(),
          dO = OO.subquests.map((yO => {
            var EO, kO, zO, dO, BO, HO;
            const QO = null !== (EO = yO.handInNpcName) && void 0 !== EO ? EO : OO.giverName,
              hO = this.translate("skyblockGame:progress", {
                current: yO.progress.toLocaleString(this.locale),
                target: yO.target.toLocaleString(this.locale)
              }),
              VO = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: QO ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [yO.status],
              tO = "active" === yO.status || "ready" === yO.status;
            return {
              id: yO.id,
              name: cy(nO, yO.nameKey, yO.nameParams),
              description: cy(nO, yO.descriptionKey, yO.descriptionParams),
              progress: hO,
              status: yO.status,
              statusLabel: VO ? this.translate(VO, {
                npc: QO
              }) : hO,
              iconItem: tO && null !== (kO = yO.questIconItem) && void 0 !== kO ? kO : null,
              barPercent: "active" === yO.status && yO.showsProgressBar ? Math.min(100, 100 * yO.progress / yO.target) : null,
              justFinished: LO && null !== (zO = null === (dO = this.trackedChange) || void 0 === dO ? void 0 : dO.finished.has(yO.id)) && void 0 !== zO && zO,
              justUnlocked: LO && null !== (BO = null === (HO = this.trackedChange) || void 0 === HO ? void 0 : HO.unlocked.has(yO.id)) && void 0 !== BO && BO
            }
          }));
        return {
          id: OO.id,
          name: cy(nO, OO.nameKey, OO.nameParams),
          description: cy(nO, OO.descriptionKey, OO.descriptionParams),
          progress: yO ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: OO.progress.toLocaleString(this.locale),
            target: OO.target.toLocaleString(this.locale)
          }),
          completed: yO,
          tracked: LO,
          selected: OO.id === this.selected,
          canTrack: !yO && !LO && !zO,
          trackLabel: this.translate(LO ? "skyblockGame:trackingQuest" : zO ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== OO.id,
          subquests: dO,
          focusStep: null !== (kO = dO.find((OO => null !== OO.barPercent))) && void 0 !== kO ? kO : null,
          clock: this.clockText(OO)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var OO, yO, EO, kO, LO, zO, nO, dO, BO, HO;
        const QO = [...null !== (OO = null === (yO = this.authoritative) || void 0 === yO ? void 0 : yO.active) && void 0 !== OO ? OO : [], ...null !== (EO = null === (kO = this.authoritative) || void 0 === kO ? void 0 : kO.completed) && void 0 !== EO ? EO : []];
        var hO, VO, tO, gO;
        QO.some((OO => OO.id === this.selected)) || (this.selected = null !== (hO = null !== (VO = null === (tO = this.authoritative) || void 0 === tO ? void 0 : tO.trackedQuestId) && void 0 !== VO ? VO : null === (gO = QO[0]) || void 0 === gO ? void 0 : gO.id) && void 0 !== hO ? hO : null);
        const wO = null !== (LO = null === (zO = this.authoritative) || void 0 === zO ? void 0 : zO.active.map((OO => this.entry(OO, !1)))) && void 0 !== LO ? LO : [];
        wO.sort(((OO, yO) => Number(yO.tracked) - Number(OO.tracked)));
        const bO = null !== (nO = null === (dO = this.authoritative) || void 0 === dO ? void 0 : dO.completed.map((OO => this.entry(OO, !0)))) && void 0 !== nO ? nO : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: wO,
          completed: bO,
          completedExpanded: this.completedExpanded,
          detail: null !== (BO = [...wO, ...bO].find((OO => OO.selected))) && void 0 !== BO ? BO : null,
          tracked: null !== (HO = wO.find((OO => OO.tracked))) && void 0 !== HO ? HO : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function Ay(OO) {
      var yO;
      return null !== (yO = null === OO || void 0 === OO ? void 0 : OO.active.find((yO => yO.id === OO.trackedQuestId))) && void 0 !== yO ? yO : null
    }
    const ey = "skyblockDungeonsView";
    class Sy extends HO {
      constructor(OO, yO) {
        let EO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          kO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(OO, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = yO, this.locale = EO, this.requestEnter = kO, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = OO => {
          this.selected = OO, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const OO = this.pickerEntry(),
            yO = null === OO || void 0 === OO ? void 0 : OO.difficulties[this.pageIndex];
          void 0 !== yO && null !== yO.unlockedBoss && (this.close(), this.requestEnter(OO.id, yO.difficulty))
        }
      }
      setTranslator(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = OO, this.locale = yO, this.emit()
      }
      Th(OO) {
        var yO, EO;
        if (!this.zt) return "open" === OO.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== OO.kind ? "snapshot" === OO.kind && (this.authoritative = OO.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (yO = null === (EO = this.pickerEntry()) || void 0 === EO ? void 0 : EO.difficulties.length) && void 0 !== yO ? yO : 1) - 1)), null === OO.snapshot && this.open ? this.close() : this.emit()) : this.choose(OO.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(OO) {
        var yO;
        const EO = null === (yO = this.authoritative) || void 0 === yO ? void 0 : yO.dungeons.find((yO => yO.id === OO));
        void 0 !== EO ? this.open && this.pickerDungeonId === OO || (this.pickerDungeonId = OO, this.pageIndex = Math.max(0, EO.difficulties.findLastIndex((OO => null !== OO.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${OO}`)
      }
      turnTo(OO) {
        var yO, EO;
        const kO = null !== (yO = null === (EO = this.pickerEntry()) || void 0 === EO ? void 0 : EO.difficulties.length) && void 0 !== yO ? yO : 0;
        OO < 0 || OO >= kO || OO === this.pageIndex || (this.pageIndex = OO, this.emit())
      }
      pickerEntry() {
        var OO, yO;
        return null !== (OO = null === (yO = this.authoritative) || void 0 === yO ? void 0 : yO.dungeons.find((OO => OO.id === this.pickerDungeonId))) && void 0 !== OO ? OO : null
      }
      difficulty(OO) {
        const yO = OO.completions > 0,
          EO = null === OO.bestMs ? null : sO(OO.bestMs);
        return {
          difficulty: OO.difficulty,
          label: this.translate(mO[OO.difficulty]),
          colour: jO[OO.difficulty],
          beaten: yO,
          bestTime: EO,
          completions: OO.completions,
          summary: yO ? [null === EO ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: EO
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: OO.completions.toLocaleString(this.locale)
          })].filter((OO => null !== OO)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(OO) {
        const yO = OO.difficulties.map((OO => this.difficulty(OO))),
          EO = yO.filter((OO => OO.beaten)).length;
        return {
          id: OO.id,
          name: this.translate(OO.nameKey),
          selected: OO.id === this.selected,
          beatenSummary: `${EO} / ${yO.length}`,
          difficulties: yO
        }
      }
      picker() {
        const OO = this.pickerEntry();
        if (null === OO || 0 === OO.difficulties.length) return null;
        const yO = OO.difficulties.map(((yO, EO) => {
          var kO, LO, zO, nO;
          const dO = yO.unlockedBoss,
            BO = null === dO ? this.lockedHint(OO, EO) : null;
          return {
            ...this.difficulty(yO),
            unlocked: null !== dO,
            bossName: null === dO ? null : this.translate(dO.bossNameKey),
            bossMobType: null !== (kO = null === dO || void 0 === dO ? void 0 : dO.bossMobType) && void 0 !== kO ? kO : null,
            bossMobVariation: null !== (LO = null === dO || void 0 === dO ? void 0 : dO.bossMobVariation) && void 0 !== LO ? LO : null,
            lockedHint: null !== (zO = null === BO || void 0 === BO ? void 0 : BO.text) && void 0 !== zO ? zO : null,
            lockedHintHighlight: null !== (nO = null === BO || void 0 === BO ? void 0 : BO.highlight) && void 0 !== nO ? nO : null,
            current: EO === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(OO.nameKey),
          pages: yO,
          page: yO[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < yO.length - 1
        }
      }
      lockedHint(OO, yO) {
        var EO, kO, LO;
        if (0 === yO && "number" === typeof OO.combatLevelLock) {
          const yO = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: OO.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: yO,
            colour: Ky("combat"),
            icon: Uy.combat
          })
        }
        const zO = null !== (EO = null === (kO = this.authoritative) || void 0 === kO ? void 0 : kO.dungeons) && void 0 !== EO ? EO : [],
          nO = yO > 0 ? OO : null !== (LO = zO[zO.indexOf(OO) - 1]) && void 0 !== LO ? LO : null,
          dO = yO > 0 ? OO.difficulties[yO - 1] : null === nO || void 0 === nO ? void 0 : nO.difficulties[0];
        if (null === nO || void 0 === dO) return null;
        const BO = this.translate(nO.nameKey);
        if (null === dO.unlockedBoss) return nO === OO ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, dO.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: BO
        }, dO.difficulty);
        const HO = this.translate(dO.unlockedBoss.bossNameKey);
        return nO === OO ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: HO
        }, dO.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: HO,
            dungeon: BO
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(OO, yO, EO) {
        return this.hintHighlighting(OO, yO, "difficulty", {
          name: this.translate(mO[EO]),
          colour: jO[EO],
          icon: null
        })
      }
      hintHighlighting(OO, yO, EO, kO) {
        let {
          name: LO,
          colour: zO,
          icon: nO
        } = kO;
        const dO = this.translate(OO, {
          ...yO,
          [EO]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(OO, {
            ...yO,
            [EO]: LO
          }),
          highlight: 2 === dO.length ? {
            before: dO[0],
            name: LO,
            after: dO[1],
            colour: zO,
            icon: nO
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var OO, yO, EO;
        const kO = null !== (OO = null === (yO = this.authoritative) || void 0 === yO ? void 0 : yO.dungeons) && void 0 !== OO ? OO : [];
        var LO, zO;
        kO.some((OO => OO.id === this.selected)) || (this.selected = null !== (LO = null === (zO = kO[0]) || void 0 === zO ? void 0 : zO.id) && void 0 !== LO ? LO : null);
        const nO = kO.map((OO => this.entry(OO)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: nO,
          detail: null !== (EO = nO.find((OO => OO.selected))) && void 0 !== EO ? EO : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const My = ["mining", "farming", "foraging", "fishing", "combat"],
      OE = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      yE = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function EE() {
      for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
      return yO.map(((OO, yO) => ({
        amount: OO,
        coins: OE[yO],
        xp: yE[yO]
      })))
    }
    const kE = EE(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      LE = EE(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      zE = EE(50, 100, 250, 500, 1e3, 2500, 5e3),
      nE = EE(25, 50, 100, 250, 500, 1e3),
      dE = EE(10, 25, 50, 100, 250, 500, 1e3),
      BE = EE(1, 5, 10, 25, 50);

    function HE(OO, yO) {
      return {
        id: OO,
        category: "fishing",
        item: yO,
        drops: [yO],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dE
      }
    }
    const QE = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: LE
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: zE
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: zE
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: nE
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: nE
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: LE
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: kE
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: kE
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: kE
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: zE
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: LE
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: LE
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: LE
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: zE
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: zE
      }, HE("wheatfish", "Wheatfish"), HE("darter", "Darter"), HE("sunset_minnow", "Sunset Minnow"), HE("root_flounder", "Root Flounder"), HE("greenfin_loach", "Greenfin Loach"), HE("red_strongfish", "Red Strongfish"), HE("green_strongfish", "Green Strongfish"), HE("boomerang_fish", "Boomerang Fish"), HE("seahorse", "Seahorse"), HE("spined_stickleback", "Spined Stickleback"), HE("moon_strongfish", "Moon Strongfish"), HE("boulder_bass", "Boulder Bass"), HE("grass_snapper", "Grass Snapper"), HE("crystal_wheatfish", "Crystalized Wheatfish", BE), HE("moonstone_pupfish", "Moonstone Pupfish", BE), HE("reedglass_minnow", "Reedglass Minnow"), HE("mangrove_herring", "Mangrove Herring"), HE("mudline_perch", "Mudline Perch"), HE("coastal_mullet", "Coastal Mullet"), HE("reef_sardine", "Reef Sardine"), HE("root_perch", "Root Perch"), HE("driftwood_catfish", "Driftwood Catfish"), HE("aether_minnow", "Aether Minnow"), HE("needlefish", "Tri-Pointed Needlefish"), HE("threadfin_bream", "Threadfin Bream"), HE("mudbelly_tilapia", "Mudbelly Tilapia"), HE("rotslab_eel", "Rotslab Eel"), HE("polarflash_electron", "Polarflash Electron"), HE("mireback_carp", "Mireback Carp"), HE("blackwater_bream", "Blackwater Bream"), HE("stone_grouper", "Stone Grouper"), HE("shadeback_ray", "Shadeback Ray"), HE("glacial_silverfish", "Glacial Silverfish"), HE("hatchetfish", "Hatchetfish"), HE("moonlit_boomerang", "Moonlit Boomerang Fish"), HE("murkborne_ray", "Murkborne Ray"), HE("bamboo_catfish", "Bamboo Catfish"), HE("mossback_arapaima", "Mossback Arapaima"), HE("murk_stingray", "Murk Stingray"), HE("channel_sawfish", "Channel Sawfish"), HE("boned_sturgeon", "Boned Sturgeon"), HE("oarfish", "Oarfish"), HE("snakehead", "Snakehead", BE), HE("eldertide_leviathan", "Eldertide Leviathan", BE), HE("pithead", "Pithead"), HE("electric_eel", "Electric Eel"), HE("shadow_darter", "Shadow Darter"), HE("abyss_carp", "Abyss Carp"), HE("nomai_moray", "Nomai Moray"), HE("silver_dragonfish", "Silver Dragonfish"), HE("giant_moray", "Giant Moray"), HE("coelacanth", "Coelacanth", BE), HE("frost_herring", "Frost Herring"), HE("permafrost_halibut", "Permafrost Halibut"), HE("glacial_lanternfish", "Glacial Lanternfish"), HE("frozen_grenadier", "Frozen Grenadier"), HE("blackfin_icefish", "Blackfin Icefish"), HE("moonfish", "Moonfish"), HE("alpha_strongfish", "Alpha Moon Strongfish"), HE("deep_lanternfish", "Deepwater Lanternfish", BE), HE("pearlescent_moonfish", "Pearlescent Moonfish", BE), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: LE
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: nE
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: nE
      }],
      hE = (new Map(QE.map((OO => [OO.id, OO]))), new Map),
      VE = new Map;
    for (const Nd of QE) {
      for (const [OO, yO] of Object.entries(null !== (tE = Nd.blocks) && void 0 !== tE ? tE : {})) {
        var tE;
        hE.set(OO, {
          collection: Nd,
          amount: yO
        })
      }
      for (const OO of null !== (gE = Nd.drops) && void 0 !== gE ? gE : []) {
        var gE;
        VE.set(OO, Nd)
      }
    }

    function wE(OO, yO) {
      let EO = 0;
      for (; EO < OO.tiers.length && yO >= OO.tiers[EO].amount;) EO++;
      return EO
    }
    const bE = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function DE(OO) {
      return bE[OO - 1]
    }
    const UE = "skyblockCollectionsView";
    class RE extends HO {
      constructor(OO, yO) {
        let EO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          kO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : OO => OO;
        super(OO, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = yO, this.locale = EO, this.itemName = kO, this.counts = null, this.category = "mining", this.selected = QE[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = OO => {
          this.category = OO, this.selected = this.inCategory(OO)[0].id, this.emit()
        }, this.select = OO => {
          this.selected = OO, this.emit()
        }
      }
      setTranslator(OO, yO, EO) {
        this.translate = OO, this.locale = yO, this.itemName = EO, this.emit()
      }
      Th(OO) {
        if (!this.zt)
          if ("collOpen" !== OO.kind) {
            (OO.collFull || null === this.counts) && (this.counts = new Map);
            for (const [yO, EO] of OO.collCounts) this.counts.set(yO, EO);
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
        var OO;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const yO = this.inCategory(this.category).map((OO => this.collectionView(OO))),
          EO = QE.reduce(((OO, yO) => OO + this.tierOf(yO)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: My.map((OO => this.categoryView(OO))),
          collections: yO,
          detail: null !== (OO = yO.find((OO => OO.selected))) && void 0 !== OO ? OO : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(EO)
          })
        }
      }
      categoryView(OO) {
        const yO = this.inCategory(OO),
          EO = yO.reduce(((OO, yO) => OO + this.tierOf(yO)), 0),
          kO = yO.reduce(((OO, yO) => OO + yO.tiers.length), 0);
        return {
          id: OO,
          label: this.translate(`skyblockGame:${OO}`),
          icon: Uy[OO],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(EO),
            target: this.number(kO)
          }),
          selected: OO === this.category
        }
      }
      collectionView(OO) {
        var yO, EO;
        const kO = null !== (yO = this.counts.get(OO.id)) && void 0 !== yO ? yO : 0,
          LO = wE(OO, kO),
          zO = null !== (EO = OO.tiers[LO]) && void 0 !== EO ? EO : null,
          nO = 0 === LO ? 0 : OO.tiers[LO - 1].amount;
        return {
          id: OO.id,
          name: this.itemName(OO.item),
          icon: OO.item,
          selected: OO.id === this.selected,
          locked: 0 === kO,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(kO)
          }),
          tier: 0 === LO ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(LO),
          percent: null === zO ? 100 : Math.min(100, (kO - nO) / (zO.amount - nO) * 100),
          progress: null === zO ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(kO),
            target: this.number(zO.amount)
          }),
          nextReward: null === zO ? null : this.reward(OO, zO.coins, zO.xp)
        }
      }
      reward(OO, yO, EO) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(yO),
          xp: this.number(EO),
          skill: this.translate(`skyblockGame:${OO.category}`)
        })
      }
      tierLabel(OO) {
        return this.translate("skyblockGame:collectionTier", {
          tier: DE(OO)
        })
      }
      tierOf(OO) {
        var yO;
        return wE(OO, null !== (yO = this.counts.get(OO.id)) && void 0 !== yO ? yO : 0)
      }
      inCategory(OO) {
        return QE.filter((yO => yO.category === OO))
      }
      number(OO) {
        return OO.toLocaleString(this.locale)
      }
    }
    const KE = "skyblockPortalTransitView",
      cE = "skyblockPortalArrival";
    class FE {
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.Bh = OO, this.storage = yO, this.now = EO, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      Th(OO) {
        const yO = {
          zoneNameKey: OO.transitZoneNameKey,
          variation: OO.transitZoneVariation,
          colour: OO.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(cE, yO), this.show("departure", yO.zoneNameKey, yO.colour, OO.transitDurationMs, OO.transitDurationMs + 1500, (() => {
          this.storage.removeItem(cE)
        }))
      }
      resumeArrival(OO) {
        const yO = this.storage.getItem(cE);
        this.storage.removeItem(cE), null === yO || yO.variation !== OO || this.now() - yO.departedAt > 3e4 || this.show("arrival", yO.zoneNameKey, yO.colour, 3200, 2e4)
      }
      finishArrival(OO) {
        var yO;
        "arrival" === (null === (yO = this.view) || void 0 === yO ? void 0 : yO.phase) && this.view.token === OO && (this.clearTimer(), this.view = null, this.Bh(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(OO, yO, EO, kO, LO, zO) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: OO,
          zoneNameKey: yO,
          colour: EO,
          durationMs: kO
        }, this.Bh(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.Bh(null), null === zO || void 0 === zO || zO()
        }), LO)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const fE = "skyblockDailyRewardView",
      GE = "skyblockDailyRewardCoin";
    class ZE {
      constructor(OO, yO, EO, kO) {
        let LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          zO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          nO = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          dO = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          BO = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.Bh = OO, this.isBusy = yO, this.holdQuestPopups = EO, this.onHeldCoinsChanged = kO, this.onCoinLanded = LO, this.onStarted = zO, this.onFinished = nO, this.onItemLanded = dO, this.now = BO, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var OO, yO;
        return null !== (OO = null === (yO = this.playing) || void 0 === yO ? void 0 : yO.view) && void 0 !== OO ? OO : null
      }
      getHeldCoins() {
        var OO, yO;
        let EO = 0;
        for (const kO of this.held) EO += kO.coins;
        return EO - (null !== (OO = null === (yO = this.playing) || void 0 === yO ? void 0 : yO.released) && void 0 !== OO ? OO : 0)
      }
      Th(OO) {
        "dailyRewardClaimed" !== OO.kind ? (this.queue.push(OO), this.xh()) : this.held.push({
          coins: OO.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      xh() {
        const OO = this.now();
        if (null === this.playing) return this.releaseUnshown(OO), void this.startNext(OO);
        const yO = this.playing,
          EO = OO - yO.startedAt,
          kO = yO.view.flyingCoins,
          LO = function(OO, yO) {
            let EO = 0;
            for (; EO < yO && JE(EO, yO) <= OO;) EO++;
            return EO
          }(EO, kO);
        if (LO !== yO.landed) {
          for (let OO = LO - yO.landed > 2 ? LO - 1 : yO.landed; OO < LO; OO++) this.onCoinLanded(OO, kO);
          yO.landed = LO, yO.released = Math.round(yO.view.coins * LO / kO), this.onHeldCoinsChanged()
        }
        for (; yO.itemsLanded < yO.view.items.length && 2e3 + 160 * yO.itemsLanded + 630 <= EO;) this.onItemLanded(yO.itemsLanded), yO.itemsLanded++;
        EO >= yO.view.durationMs && (this.finish(), this.startNext(OO))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.Bh(null)
      }
      startNext(OO) {
        if (0 === this.queue.length || this.isBusy()) return;
        const yO = this.queue.shift();
        this.token++;
        const EO = {
          token: this.token,
          day: yO.dailyRewardDay,
          coins: yO.dailyRewardCoins,
          items: yO.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: yO.dailyRewardDay === vO ? 24 : 14
        };
        this.playing = {
          view: EO,
          startedAt: OO,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.Bh(EO), this.onStarted(EO)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.Bh(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(OO) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const yO = this.held.length;
        this.held = this.held.filter((yO => OO - yO.receivedAt < 6e4)), this.held.length !== yO && this.onHeldCoinsChanged()
      }
    }

    function vE(OO, yO) {
      return 450 + 715 * OO / (yO - 1)
    }

    function JE(OO, yO) {
      return vE(OO, yO) + 650
    }
    const pE = "skyblockMailboxView";
    class mE {
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.Bh = OO, this.isBusy = yO, this.onStarted = EO, this.now = kO, this.waiting = [], this.playing = null, this.token = 0, this.itemName = OO => OO
      }
      getSnapshot() {
        var OO, yO;
        return null !== (OO = null === (yO = this.playing) || void 0 === yO ? void 0 : yO.view) && void 0 !== OO ? OO : null
      }
      setItemName(OO) {
        this.itemName = OO
      }
      Th(OO) {
        this.waiting.push(...OO.mailLetters), this.xh()
      }
      xh() {
        const OO = this.now();
        null !== this.playing && OO - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.Bh(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(OO)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.Bh(null)
      }
      start(OO) {
        const yO = this.waiting.slice(0, 3);
        this.token++;
        const EO = {
          token: this.token,
          letters: yO.map((OO => this.toView(OO))),
          more: this.waiting.length - yO.length,
          durationMs: 4500 + 700 * yO.length
        };
        this.waiting = [], this.playing = {
          view: EO,
          startedAt: OO
        }, this.Bh(EO), this.onStarted(EO)
      }
      toView(OO) {
        return {
          coins: OO.mailCoins,
          items: OO.mailItems.map((OO => {
            var yO;
            return {
              itemName: OO.mailItemName,
              amount: OO.mailItemAmount,
              label: null !== (yO = OO.mailItemLabel) && void 0 !== yO ? yO : this.itemName(OO.mailItemName)
            }
          })),
          reasonKey: OO.mailReasonKey,
          reasonParams: OO.mailReasonParams
        }
      }
    }
    const jE = "skyblockQuestGraphView",
      sE = "skyblockDevQuestJump";

    function oE(OO) {
      if (0 === OO.length) return "";
      const yO = [`M ${OO[0].x} ${OO[0].y}`];
      for (let kO = 1; kO < OO.length - 1; kO++) {
        const EO = OO[kO + 1];
        yO.push(`Q ${OO[kO].x} ${OO[kO].y} ${(OO[kO].x+EO.x)/2} ${(OO[kO].y+EO.y)/2}`)
      }
      const EO = OO[OO.length - 1];
      return yO.push(`L ${EO.x} ${EO.y}`), yO.join(" ")
    }

    function iE(OO, yO) {
      return OO < yO ? `${OO}|${yO}` : `${yO}|${OO}`
    }
    class lE extends HO {
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          zO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          nO = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          dO = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(OO, EO, kO), this.translate = yO, this.requestJump = LO, this.requestArrive = zO, this.storage = nO, this.now = dO, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = OO => {
          OO !== this.hoveredId && (this.hoveredId = OO, this.emit())
        }, this.jump = OO => {
          this.close(), this.requestJump(OO)
        }
      }
      Th(OO) {
        if (!this.zt)
          if ("graph" !== OO.kind) {
            if ("jumping" === OO.kind) {
              const yO = {
                questId: OO.graphQuestId,
                variation: OO.graphVariation,
                completes: OO.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(sE, yO)
            }
          } else {
            const yO = ++this.graphCount;
            EO.e(153).then((() => EO(8926))).then((EO => {
              let {
                default: kO
              } = EO;
              this.zt || yO !== this.graphCount || (this.layout = function(OO, yO, EO) {
                var kO, LO;
                const zO = new OO.graphlib.Graph;
                zO.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), zO.setDefaultEdgeLabel((() => ({})));
                const nO = new Set;
                for (const QO of yO) nO.add(QO.graphQuestId), zO.setNode(QO.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const dO = EO.filter((OO => nO.has(OO.graphFromId) && nO.has(OO.graphToId) && OO.graphFromId !== OO.graphToId)),
                  BO = new Map;
                for (const QO of [...dO].sort(((OO, yO) => Number("awaits" === OO.graphEdgeKind) - Number("awaits" === yO.graphEdgeKind)))) {
                  const OO = iE(QO.graphFromId, QO.graphToId);
                  BO.has(OO) || (BO.set(OO, QO), zO.setEdge(QO.graphFromId, QO.graphToId))
                }
                OO.layout(zO);
                const HO = zO.graph();
                return {
                  width: Math.ceil(null !== (kO = HO.width) && void 0 !== kO ? kO : 0),
                  height: Math.ceil(null !== (LO = HO.height) && void 0 !== LO ? LO : 0),
                  nodes: yO.map((OO => {
                    var yO, EO;
                    const kO = zO.node(OO.graphQuestId);
                    return {
                      node: OO,
                      left: (null !== (yO = kO.x) && void 0 !== yO ? yO : 0) - 95,
                      top: (null !== (EO = kO.y) && void 0 !== EO ? EO : 0) - 26
                    }
                  })),
                  edges: dO.map((OO => {
                    var yO;
                    const EO = BO.get(iE(OO.graphFromId, OO.graphToId)),
                      kO = null !== (yO = zO.edge(EO.graphFromId, EO.graphToId).points) && void 0 !== yO ? yO : [];
                    return {
                      edge: OO,
                      key: `${OO.graphFromId}|${OO.graphToId}|${OO.graphEdgeKind}`,
                      path: oE(EO.graphFromId === OO.graphFromId ? kO : [...kO].reverse())
                    }
                  })),
                  plans: new Map(yO.map((OO => [OO.graphQuestId, new Set([OO.graphQuestId, ...OO.graphPlanIds])])))
                }
              }(kO, OO.graphNodes, OO.graphEdges), this.show())
            })).catch((OO => {
              console.error("The quest graph could not be laid out", OO)
            }))
          }
      }
      resumeJump(OO) {
        const yO = this.storage.getItem(sE);
        this.storage.removeItem(sE), null === yO || yO.variation !== OO || this.now() - yO.departedAt > 6e4 || this.requestArrive(yO.questId, yO.completes)
      }
      setTranslator(OO) {
        this.translate = OO, this.emit()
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
        var OO, yO;
        return null !== (OO = null === this.hoveredId || null === (yO = this.layout) || void 0 === yO ? void 0 : yO.plans.get(this.hoveredId)) && void 0 !== OO ? OO : new Set
      }
      buildSnapshot() {
        const OO = this.layout;
        if (null === OO) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const yO = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: OO.width,
          height: OO.height,
          nodes: OO.nodes.map((OO => {
            let {
              node: EO,
              left: kO,
              top: LO
            } = OO;
            return {
              id: EO.graphQuestId,
              name: this.translate(EO.graphNameKey),
              detail: null === EO.graphGiverName ? EO.graphZoneId : `${EO.graphGiverName} \xb7 ${EO.graphZoneId}`,
              state: EO.graphState,
              left: kO,
              top: LO,
              inPlan: yO.has(EO.graphQuestId),
              hovered: EO.graphQuestId === this.hoveredId
            }
          })),
          edges: OO.edges.map((OO => {
            let {
              edge: EO,
              key: kO,
              path: LO
            } = OO;
            return {
              key: kO,
              kind: EO.graphEdgeKind,
              path: LO,
              inPlan: yO.has(EO.graphFromId) && yO.has(EO.graphToId)
            }
          })),
          planning: yO.size > 0
        }
      }
    }
    var TE = EO(41979);
    const uE = 250,
      qE = 2150,
      xE = -2.8,
      NE = 2.2,
      IE = -27,
      YE = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      XE = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      aE = Math.round(50 + 1e3 * (XE.delay + XE.period / 2)),
      CE = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      PE = Array.from({
        length: 26
      }, ((OO, yO) => {
        const EO = 2.39996 * yO,
          kO = .5 + .618034 * yO % 1 * .23,
          LO = yO % 3 !== 2;
        return {
          rune: LO ? CE[7 * yO % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(EO)*kO).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(EO)*kO).toFixed(3)})`,
            "--spin": 40 * (yO % 5 - 2) + "deg",
            "--size": (LO ? 1 + yO % 4 * .2 : .3 + yO % 2 * .15) + "rem",
            "--duration": `${(1.8+7*yO%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*yO%3).toFixed(2)}s`
          }
        }
      }));

    function rE(OO, yO) {
      return Array.from({
        length: 30 + 3 * OO + (yO ? 10 : 0)
      }, ((OO, yO) => {
        const EO = yO < 4,
          kO = EO ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          LO = EO ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          zO = EO ? 2.2 : .6 + Math.random(),
          nO = EO ? .3 : Math.random() < .5 ? .16 : .24,
          dO = EO ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": kO,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${LO.toFixed(2)}rem`,
          "--length": `${zO.toFixed(2)}rem`,
          "--width": `${nO}rem`,
          "--duration": `${Math.round(dO)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function WE(OO) {
      let {
        zeta: yO,
        period: EO
      } = OO;
      const kO = 2 * Math.PI / EO;
      return {
        w: kO,
        decay: yO * kO / Math.sqrt(1 - yO * yO)
      }
    }
    let AE = !1;

    function eE() {
      if (AE) return;
      AE = !0;
      const OO = document.createElement("style");
      OO.textContent = function() {
        const OO = WE(YE),
          yO = WE(XE),
          EO = yO => Math.exp(-OO.decay * yO) * Math.sin(OO.w * yO),
          kO = EO(Math.atan(OO.w / OO.decay) / OO.w),
          LO = .25,
          zO = 2.15,
          nO = Math.round(215),
          dO = [];
        for (let BO = 0; BO <= nO; BO++) {
          const OO = BO / nO * zO;
          let HO = Math.sin(Math.min(OO, LO) / LO * Math.PI / 2) ** 2,
            QO = 0,
            hO = 1,
            VO = 1 - .2 * HO,
            tO = 1;
          if (OO >= LO) {
            const nO = OO - LO,
              dO = Math.max(0, nO - .05);
            HO = Math.exp(-dO / .05), QO = EO(dO + YE.lead * (1 - Math.exp(-dO / YE.rush))) / kO;
            const BO = dO - XE.delay,
              gO = BO <= 0 ? 0 : 1 - Math.exp(-yO.decay * BO) * (Math.cos(yO.w * BO) + yO.decay / yO.w * Math.sin(yO.w * BO)),
              wO = Math.max(0, (OO - 1.77) / (zO - 1.77));
            hO = (1 + (XE.to - 1) * gO) * (1 + .08 * wO), VO = 1.1 + 1.5 * Math.exp(-nO / .07) + .3 * Math.exp(-(((1e3 * nO - aE) / 100) ** 2)) + .8 * wO, tO = 1 - wO ** 1.5
          }
          const gO = .15 * HO + xE * QO,
            wO = -.1 * HO + NE * QO,
            bO = 3 * HO + IE * QO;
          dO.push(`${(BO/nO*100).toFixed(3)}% { opacity: ${tO.toFixed(3)}; transform: translate(${gO.toFixed(3)}rem, ${wO.toFixed(3)}rem) rotate(${bO.toFixed(2)}deg) scale(${hO.toFixed(3)}); filter: brightness(${VO.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${dO.join(" ")} }`
      }(), document.head.append(OO)
    }
    const SE = "skyblockForgeView",
      ME = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class Ok extends HO {
      constructor(OO, yO, EO, LO, zO) {
        super(OO, EO, LO), this.translate = yO, this.requestForge = zO, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (OO, yO) => {
          var EO, kO;
          null !== this.forging || (null !== (EO = this.owned[(0, TE.r)(yO, OO)]) && void 0 !== EO ? EO : 0) <= 0 || (this.selected[OO] = this.selected[OO] === yO ? null : yO, this.status = null, null === (kO = this.onPartSelected) || void 0 === kO || kO.call(this), this.emit())
        }, this.forge = OO => {
          var yO, EO;
          const LO = this.selectedParts();
          if (null === LO || this.awaitingReply || null !== this.forging || !this.open) return;
          const zO = (0, TE.n)(LO);
          if (null === zO || zO.coalCost > this.coal) return;
          const nO = this.preview(zO),
            dO = null !== (yO = null === (EO = this.onForgeStarted) || void 0 === EO ? void 0 : EO.call(this, nO.tier, nO.named, OO)) && void 0 !== yO ? yO : () => {};
          if (this.dropArrival(), OO) {
            const OO = {
              id: ++this.forgeId,
              preview: nO,
              timers: [],
              stopSounds: dO,
              landed: !1,
              reply: null
            };
            OO.timers.push(setTimeout((() => {
              OO.landed = !0, null !== OO.reply && (this.apply(OO.reply), OO.reply = null, this.emit())
            }), uE), setTimeout((() => {
              this.finishForge(OO)
            }), qE)), this.forging = OO
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), kO.e), this.emit(), this.requestForge(LO)
        }, this.snapshot = this.buildSnapshot()
      }
      Th(OO) {
        var yO;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === OO.forgeMessageKind) return this.dropForge(), this.apply(OO), this.status = null, this.show(), void(null === (yO = this.onOpened) || void 0 === yO || yO.call(this));
        const EO = this.forging;
        if (null !== EO && null !== OO.forgeRefusalKey) this.dropForge();
        else if (null !== EO && !EO.landed) return void(EO.reply = OO);
        this.apply(OO), this.emit()
      }
      apply(OO) {
        if (this.owned = OO.forgeOwnedParts, this.coal = OO.forgeCoalOwned, this.keepSelectionOwned("open" === OO.forgeMessageKind), null !== OO.forgeForgedSwordId) {
          var yO;
          const EO = (0, TE.n)(OO.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (yO = null === EO || void 0 === EO ? void 0 : EO.displayName) && void 0 !== yO ? yO : ""
            }
          }
        } else null !== OO.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: OO.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(OO) {
        this.translate = OO, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(OO) {
        var yO;
        this.forging = null;
        const EO = this.selectedParts(),
          kO = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: OO.id,
          sameSword: null !== EO && (null === (yO = (0, TE.n)(EO)) || void 0 === yO ? void 0 : yO.displayName) === OO.preview.name,
          timer: kO
        }, this.emit()
      }
      dropForge() {
        const OO = this.forging;
        if (null !== OO) {
          this.forging = null;
          for (const yO of OO.timers) clearTimeout(yO);
          OO.stopSounds(), null !== OO.reply && this.apply(OO.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var OO, yO, EO;
        const kO = this.selectedParts(),
          LO = null === kO ? null : (0, TE.n)(kO),
          zO = null !== (OO = null === (yO = this.forging) || void 0 === yO ? void 0 : yO.preview) && void 0 !== OO ? OO : null === LO ? null : this.preview(LO);
        return {
          enabled: this.received,
          open: this.open,
          slots: TE.j.map((OO => ({
            kind: OO,
            label: this.translate(ME[OO]),
            parts: this.partsFor(OO)
          }))),
          coalOwned: this.coal,
          preview: zO,
          unformedSword: TE.f[null !== (EO = this.selected.Blade) && void 0 !== EO ? EO : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((OO => OO > 0)),
          canForge: null !== zO && !zO.coalShort && !this.awaitingReply && null === this.forging,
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
      preview(OO) {
        return {
          name: OO.displayName,
          lore: OO.lore,
          baseSword: OO.baseSword,
          enchantmentTier: OO.enchantmentTier,
          tier: Number(OO.enchantmentTier.slice(-1)),
          named: OO.named,
          stats: this.stats(OO),
          effects: OO.effects,
          coalCost: OO.coalCost,
          coalShort: null === this.forging && OO.coalCost > this.coal
        }
      }
      partsFor(OO) {
        const yO = [];
        for (const kO of TE.e) {
          var EO;
          const LO = (0, TE.r)(kO, OO),
            zO = null !== (EO = this.owned[LO]) && void 0 !== EO ? EO : 0;
          zO > 0 && yO.push({
            material: kO,
            itemName: LO,
            owned: zO,
            selected: this.selected[OO] === kO,
            placeholder: !1
          })
        }
        if (0 === yO.length) {
          const EO = TE.e[0];
          yO.push({
            material: EO,
            itemName: (0, TE.r)(EO, OO),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return yO
      }
      stats(OO) {
        const yO = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${OO.powerMultiplier.toFixed(2)}`,
          better: OO.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${OO.damageMultiplier.toFixed(2)}`,
          better: OO.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/OO.cooldownMultiplier).toFixed(2)}`,
          better: OO.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${OO.knockbackMultiplier.toFixed(2)}`,
          better: OO.knockbackMultiplier > 1
        }];
        return OO.reachBonus > 0 && yO.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${OO.reachBonus.toFixed(1)}`,
          better: !0
        }), OO.damageReduction > 0 && yO.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*OO.damageReduction)}%`,
          better: !0
        }), yO
      }
      selectedParts() {
        const {
          Blade: OO,
          Guard: yO,
          Handle: EO
        } = this.selected;
        return null === OO || null === yO || null === EO ? null : {
          blade: OO,
          guard: yO,
          handle: EO
        }
      }
      keepSelectionOwned(OO) {
        for (const EO of TE.j) {
          var yO;
          const kO = this.selected[EO];
          if (null !== kO && (null !== (yO = this.owned[(0, TE.r)(kO, EO)]) && void 0 !== yO ? yO : 0) > 0) continue;
          if (!OO) {
            this.selected[EO] = null;
            continue
          }
          const LO = [...TE.e].reverse().find((OO => {
            var yO;
            return (null !== (yO = this.owned[(0, TE.r)(OO, EO)]) && void 0 !== yO ? yO : 0) > 0
          }));
          this.selected[EO] = null !== LO && void 0 !== LO ? LO : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const yk = "skyblockSmugglerView",
      Ek = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class kk extends HO {
      constructor(OO, yO, EO, LO, zO) {
        super(OO, EO, LO), this.translate = yO, this.requestBuy = zO, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = OO => OO, this.onBought = null, this.buy = OO => {
          const yO = this.deals[OO];
          void 0 !== yO && !this.awaitingReply && this.open && !this.soldOut.has(OO) && this.canAfford(yO) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), kO.e), this.emit(), this.requestBuy(this.day, OO))
        }, this.snapshot = this.buildSnapshot()
      }
      Th(OO) {
        if (this.received = !0, this.day = OO.smugglerDay, this.deals = OO.smugglerDeals, this.rivets = OO.smugglerRivetsOwned, this.crests = OO.smugglerCrestsOwned, this.soldOut = new Set(OO.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + OO.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === OO.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = OO.smugglerBoughtSlot, null !== OO.smugglerBoughtSlot) {
          var yO, EO;
          const kO = this.deals[OO.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === kO ? "" : this.dealName(kO),
              amount: String(null !== (yO = null === kO || void 0 === kO ? void 0 : kO.smugglerDealAmount) && void 0 !== yO ? yO : 0)
            }
          }, this.boughtCount++, null === (EO = this.onBought) || void 0 === EO || EO.call(this)
        } else null !== OO.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: OO.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(OO, yO, EO) {
        this.translate = OO, void 0 !== EO && (this.itemName = EO), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(OO) {
        if (null !== OO.smugglerDealUniqueName) return OO.smugglerDealUniqueName;
        const yO = Ek[OO.smugglerDealItem];
        return void 0 === yO ? this.itemName(OO.smugglerDealItem) : this.translate(yO)
      }
      canAfford(OO) {
        return OO.smugglerDealRivets <= this.rivets && OO.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((OO, yO) => ({
            slot: yO,
            itemName: OO.smugglerDealItem,
            displayName: this.dealName(OO),
            enchantmentTier: OO.smugglerDealEnchantmentTier,
            amount: OO.smugglerDealAmount,
            rivets: OO.smugglerDealRivets,
            crests: OO.smugglerDealCrests,
            soldOut: this.soldOut.has(yO),
            justBought: this.boughtSlot === yO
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
    const Lk = "skyblockPassageView",
      zk = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function nk(OO, yO) {
      return OO(zk[yO])
    }

    function dk(OO, yO, EO, kO) {
      const LO = Math.ceil((EO - kO) / 864e5),
        zO = nk(OO, yO);
      return LO > 1 ? OO("skyblockGame:passageNextDays", {
        phase: zO,
        days: String(LO)
      }) : OO("skyblockGame:passageNextSoon", {
        phase: zO
      })
    }
    class Bk extends HO {
      constructor(OO, yO, EO, kO) {
        let LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(OO, EO, kO), this.translate = yO, this.now = LO, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = OO => OO, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      Th(OO) {
        this.message = OO, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(OO, yO, EO) {
        this.translate = OO, void 0 !== EO && (this.itemName = EO), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(OO) {
        return {
          itemName: OO.passageFish,
          displayName: this.itemName(OO.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(OO.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const OO = this.message;
        return null === OO ? {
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
          phase: OO.passagePhase,
          phaseName: nk(this.translate, OO.passagePhase),
          visitors: OO.passageVisitors.map((OO => this.describe(OO))),
          resting: this.describe(OO.passageResting),
          nextPhase: OO.passageNextPhase,
          next: dk(this.translate, OO.passageNextPhase, OO.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const Hk = "skyblockKeepersChairView";
    class Qk extends HO {
      constructor(OO, yO, EO, LO, zO) {
        let nO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(OO, EO, LO), this.translate = yO, this.requestAim = zO, this.now = nO, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = OO => OO, this.aim = OO => {
          !this.awaitingReply && this.open && this.atChair && OO !== this.favoured && (null === OO || this.islands.some((yO => yO.keepersChairIslandId === OO && yO.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), kO.e), this.emit(), this.requestAim(OO))
        }, this.snapshot = this.buildSnapshot()
      }
      Th(OO) {
        var yO, EO;
        this.received = !0;
        const kO = this.favoured,
          LO = this.atChair;
        var zO;
        return this.islands = OO.keepersChairIslands, this.favoured = OO.keepersChairFavoured, this.passage = null !== (yO = OO.keepersChairPassage) && void 0 !== yO ? yO : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (EO = OO.keepersChairAtChair) || void 0 === EO || EO, "place" === OO.keepersChairMessageKind ? (!LO && this.atChair && "refused" === (null === (zO = this.status) || void 0 === zO ? void 0 : zO.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === OO.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== OO.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: OO.keepersChairRefusalKey,
          island: null
        } : this.favoured !== kO && (this.status = null === this.favoured ? {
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
      receivePassage(OO) {
        this.received && (this.passage = OO, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(OO, yO, EO) {
        this.translate = OO, void 0 !== EO && (this.itemName = EO), this.emit()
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
      islandName(OO) {
        const yO = this.islands.find((yO => yO.keepersChairIslandId === OO));
        return void 0 === yO ? OO : this.translate(yO.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const OO = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          yO = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((OO => {
            const yO = OO.keepersChairFeaturedFish;
            return {
              id: OO.keepersChairIslandId,
              name: this.translate(OO.keepersChairIslandNameKey),
              relit: OO.keepersChairIslandRelit,
              featuredFish: null === yO ? null : {
                itemName: yO,
                displayName: this.itemName(yO)
              },
              favoured: OO.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === OO ? null : {
            tone: OO.tone,
            text: this.translate(OO.key, null === OO.island ? void 0 : {
              island: this.islandName(OO.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === yO ? null : {
            phase: yO.keepersChairPassagePhase,
            phaseName: nk(this.translate, yO.keepersChairPassagePhase),
            nextPhase: yO.keepersChairPassageNextPhase,
            next: dk(this.translate, yO.keepersChairPassageNextPhase, yO.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const hk = "skyblockReachLogView",
      Vk = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      tk = "Caught Fish",
      gk = [1, 2, 4];

    function wk(OO, yO) {
      return OO.map((OO => ({
        ...OO,
        reachLogPageFish: OO.reachLogPageFish.map((OO => ({
          ...OO,
          reachLogFishFresh: yO(OO)
        })))
      })))
    }
    class bk extends HO {
      constructor(OO, yO, EO, LO, zO) {
        super(OO, EO, LO), this.translate = yO, this.requestOpen = zO, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = OO => OO, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), kO.e), this.emit(), this.requestOpen()))
        }, this.selectPage = OO => {
          this.pages.some((yO => yO.reachLogIslandId === OO)) && (this.selected = OO, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      Th(OO) {
        if (this.received = !0, "status" === OO.reachLogMessageKind) return !0 === OO.reachLogNews && this.markNews(), this.serverFresh = OO.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const yO = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== OO.reachLogMessageKind)
          if (this.pageViews = null, this.pages = wk(OO.reachLogPages, (OO => OO.reachLogFishFresh || this.heldFresh.has(OO.reachLogFishItem))), this.letGoShown = OO.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, yO) this.showPages();
          else {
            for (const OO of this.pages)
              for (const yO of OO.reachLogPageFish) yO.reachLogFishFresh && this.heldFresh.add(yO.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(OO, yO, EO) {
        this.translate = OO, this.pageViews = null, void 0 !== EO && (this.itemName = EO), this.emit()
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
        var OO, yO, EO, kO;
        const LO = this.pages.find((OO => OO.reachLogPageFish.some((OO => OO.reachLogFishFresh))));
        if (void 0 !== LO) return LO.reachLogIslandId;
        if (null !== this.selected && this.pages.some((OO => OO.reachLogIslandId === this.selected))) return this.selected;
        return null !== (OO = null !== (yO = null === (EO = this.pages.filter((OO => OO.reachLogIslandAwake)).at(-1)) || void 0 === EO ? void 0 : EO.reachLogIslandId) && void 0 !== yO ? yO : null === (kO = this.pages[0]) || void 0 === kO ? void 0 : kO.reachLogIslandId) && void 0 !== OO ? OO : null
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
        return this.pages.map((OO => {
          var yO;
          return {
            id: OO.reachLogIslandId,
            name: this.translate(OO.reachLogIslandNameKey),
            awake: OO.reachLogIslandAwake,
            gold: OO.reachLogPageGold,
            caught: OO.reachLogPageFish.filter((OO => OO.reachLogFishCaught && !OO.reachLogFishVisitor)).length,
            total: OO.reachLogPageFish.filter((OO => !OO.reachLogFishVisitor)).length,
            fish: OO.reachLogPageFish.map((OO => {
              const yO = OO.reachLogFishBestKg;
              return {
                itemName: OO.reachLogFishItem,
                name: OO.reachLogFishCaught ? this.itemName(OO.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: OO.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / OO.reachLogFishChance))
                }),
                best: OO.reachLogFishCaught ? null === yO ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: yO.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: OO.reachLogFishMarks,
                ribbons: gk.map((yO => 0 !== (OO.reachLogFishRibbons & yO))),
                glimmer: 0 !== (8 & OO.reachLogFishRibbons),
                halo: 0 !== (32 & OO.reachLogFishRibbons),
                fresh: OO.reachLogFishFresh,
                visitor: OO.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (yO = OO.reachLogPageReturner) && void 0 !== yO ? yO : null)
          }
        }))
      }
      buildReturner(OO) {
        return null === OO ? null : {
          itemName: OO.reachLogReturnerFishItem,
          line: this.translate(OO.reachLogReturnerLineKey, {
            name: this.translate(OO.reachLogReturnerNameKey),
            trinket: this.translate(OO.reachLogReturnerTrinketKey)
          }),
          back: OO.reachLogReturnerBack
        }
      }
      receivePassagePhase(OO) {
        null !== this.passagePhase && this.passagePhase !== OO && (this.pagesCurrent = !1), this.passagePhase = OO
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const Dk = "skyblockLampLightView";
    class Uk {
      constructor(OO, yO, EO) {
        this.Bh = OO, this.translate = yO, this.requestCommand = EO, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.zt = !1, this.getSnapshot = () => this.snapshot, this.setRelease = OO => {
          OO ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = OO => {
          this.send("buy", OO)
        }, this.socket = OO => {
          this.send("socket", null !== OO && void 0 !== OO ? OO : iO)
        }, this.wearTint = OO => {
          this.send("tint", null !== OO && void 0 !== OO ? OO : iO)
        }, this.setSituation = OO => {
          this.situation = OO, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Th(OO) {
        if (this.message = OO, null !== OO.lampLightShop && (this.shop = OO.lampLightShop), "open" === OO.lampLightKind && (this.refusalKey = null), "reply" === OO.lampLightKind) {
          var yO, EO;
          const zO = OO.lampLightReplyTag,
            nO = null !== zO && zO === (null === (yO = this.pendingOff) || void 0 === yO ? void 0 : yO.tag);
          var kO, LO;
          if (nO ? this.settleOff() : null !== zO && zO === (null === (EO = this.pending) || void 0 === EO ? void 0 : EO.tag) && this.settleReply(), this.refusalKey = OO.lampLightRefusalKey, null !== OO.lampLightBought && !nO) this.sparkle = {
            id: OO.lampLightBought,
            count: (null !== (kO = null === (LO = this.sparkle) || void 0 === LO ? void 0 : LO.count) && void 0 !== kO ? kO : 0) + 1
          }
        }
        OO.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === OO.lampLightKind && (this.lastGained = OO.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(OO) {
        OO !== this.atChair && (this.atChair = OO, OO && (this.refusalKey = null), this.emit())
      }
      setTranslator(OO, yO) {
        this.translate = OO, this.locale = null !== yO && void 0 !== yO ? yO : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.zt = !0
      }
      send(OO, yO) {
        var EO;
        null === this.pending && "ready" === (null === (EO = this.message) || void 0 === EO ? void 0 : EO.lampLightStatus) && this.atChair && (this.pending = this.request(OO, yO, (() => {
          this.pending = null
        })), this.emit())
      }
      request(OO, yO, EO) {
        const LO = ++this.lastTag,
          zO = setTimeout((() => {
            EO(), this.emit()
          }), kO.e);
        return this.requestCommand({
          lampLightVerb: OO,
          lampLightChoice: yO,
          lampLightCommandTag: LO
        }), {
          tag: LO,
          timeout: zO
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.zt || (this.snapshot = this.buildSnapshot(), this.Bh(this.snapshot))
      }
      formatLight(OO) {
        return Math.floor(OO).toLocaleString(this.locale)
      }
      formatPercent(OO) {
        const yO = 100 * OO;
        return yO >= 10 ? Math.round(yO).toLocaleString(this.locale) : yO.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(OO, yO) {
        if ("bite" === OO) return this.translate("skyblockGame:lampLightBite", {
          seconds: (yO.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === OO) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(yO.lampLightRareChance)
        });
        if ("notice" === OO) return null === yO.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(yO.lampLightNoticeChance)
        });
        const EO = "meter" === OO ? yO.lampLightMeterCatches : yO.lampLightBloomCatches;
        return null === EO ? null : this.translate("meter" === OO ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(EO))
        })
      }
      oddsLines(OO, yO) {
        const EO = (OO, yO) => {
            var EO;
            return null !== (EO = {
              bite: yO.lampLightBiteMs,
              rare: yO.lampLightRareChance,
              meter: yO.lampLightMeterCatches,
              bloom: yO.lampLightBloomCatches,
              notice: yO.lampLightNoticeChance
            } [OO]) && void 0 !== EO ? EO : 0
          },
          kO = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          LO = [];
        for (const zO of ["bite", "rare", "meter", "bloom", "notice"]) {
          const nO = this.formatOdds(zO, OO),
            dO = this.formatOdds(zO, yO);
          if (null === nO || null === dO || "bite" !== zO && "rare" !== zO && nO === dO) continue;
          const BO = EO(zO, yO) - EO(zO, OO),
            HO = kO[zO] ? BO < 0 : BO > 0;
          LO.push({
            label: zO,
            before: nO,
            after: dO,
            tone: nO === dO ? "same" : HO ? "better" : "worse"
          })
        }
        return LO
      }
      charmView(OO, yO, EO) {
        const kO = OO.lampLightCharmId.charAt(0).toUpperCase() + OO.lampLightCharmId.slice(1),
          LO = "bloom" === this.situation;
        return {
          id: OO.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${kO}`),
          effect: this.translate(`skyblockGame:lampLightCharm${kO}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(OO.lampLightCharmCost)
          }),
          owned: OO.lampLightCharmOwned,
          affordable: EO >= OO.lampLightCharmCost,
          socketed: yO.lampLightSocketed === OO.lampLightCharmId,
          lines: this.oddsLines(LO ? yO.lampLightBareBloom : yO.lampLightBareOpen, LO ? OO.lampLightCharmBloom : OO.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var OO, yO, EO, kO;
        const LO = this.message,
          zO = "ready" === (null === LO || void 0 === LO ? void 0 : LO.lampLightStatus) ? this.shop : null,
          nO = null !== (OO = null === LO || void 0 === LO ? void 0 : LO.lampLightBalance) && void 0 !== OO ? OO : 0,
          dO = this.atChair,
          BO = "loading" === (null === LO || void 0 === LO ? void 0 : LO.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === LO || void 0 === LO ? void 0 : LO.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          HO = "ready" !== (null === LO || void 0 === LO ? void 0 : LO.lampLightStatus) || dO ? null !== (yO = this.refusalKey) && void 0 !== yO ? yO : BO : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== LO && "locked" !== LO.lampLightStatus,
          status: null !== (EO = null === LO || void 0 === LO ? void 0 : LO.lampLightStatus) && void 0 !== EO ? EO : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(nO)
          }),
          releasing: null !== (kO = null === LO || void 0 === LO ? void 0 : LO.lampLightReleasing) && void 0 !== kO && kO,
          gained: null === LO || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === LO || void 0 === LO ? void 0 : LO.lampLightStatus) && dO && null === this.pending,
          situation: this.situation,
          shop: null === zO ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: zO.lampLightOddsRod,
              island: this.translate(zO.lampLightIslandNameKey)
            }),
            heldRod: null !== zO.lampLightHeldRod,
            charms: zO.lampLightCharms.map((OO => this.charmView(OO, zO, nO))),
            tints: zO.lampLightTints.map((OO => {
              const yO = OO.lampLightTintId,
                [EO, kO, LO] = OO.lampLightTintColour;
              return {
                id: yO,
                name: this.translate(`skyblockGame:lampLightTint${yO.charAt(0).toUpperCase()}${yO.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(OO.lampLightTintCost)
                }),
                owned: OO.lampLightTintOwned,
                affordable: nO >= OO.lampLightTintCost,
                wearing: zO.lampLightTint === yO,
                colour: `rgb(${EO}, ${kO}, ${LO})`
              }
            })),
            wearingIslandColours: null === zO.lampLightTint
          },
          notice: null === HO ? null : this.translate(HO),
          sparkle: this.sparkle
        }
      }
    }
    const Rk = "skyblockMagmawardView";
    class Kk {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Bh = OO, this.now = yO, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = IO.map((() => 0)), this.wornAt = IO.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      Th(OO) {
        var yO, EO;
        const kO = IO.map(((yO, EO) => !0 === OO.magmawardPiecesWorn[EO]));
        if (!kO.includes(!0)) return this.snapshot = null, void this.Bh(null);
        const LO = this.now(),
          zO = this.snapshot;
        null === zO && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const nO = OO.magmawardFuelCarried,
          dO = !kO.includes(!1);
        let BO = null !== (yO = null === zO || void 0 === zO ? void 0 : zO.pulse) && void 0 !== yO ? yO : null,
          HO = null !== (EO = null === zO || void 0 === zO ? void 0 : zO.flare) && void 0 !== EO ? EO : null;
        OO.magmawardFuelBurned ? (BO = "burn", HO = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = LO, this.flareAt = LO) : null !== zO && nO > zO.fuel && (BO = "gain", this.pulseToken++, this.pulseAt = LO), dO && null !== zO && !zO.fullSet && (HO = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = LO, this.setLitAt = LO);
        const QO = IO.map(((OO, yO) => (kO[yO] && null !== zO && !zO.pieces[yO].worn && (this.wornTokens[yO]++, this.wornAt[yO] = LO), {
          itemName: OO,
          worn: kO[yO],
          wornToken: this.wornTokens[yO],
          justWorn: kO[yO] && this.isPlaying(this.wornAt[yO], LO)
        })));
        this.snapshot = {
          pieces: QO,
          wornCount: kO.filter(Boolean).length,
          fullSet: dO,
          fuel: nO,
          fuelState: nO <= 0 ? "empty" : nO <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, LO) ? BO : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, LO) ? HO : null,
          flareToken: this.flareToken,
          setLit: dO && this.isPlaying(this.setLitAt, LO),
          setLitToken: this.setLitToken
        }, this.Bh(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Bh(null)
      }
      isPlaying(OO, yO) {
        return yO - OO < 1200
      }
    }
    const ck = "skyblockGlowtideView";
    class Fk {
      constructor(OO) {
        this.Bh = OO, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = OO => {
          this.arrow = OO, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      Th(OO) {
        this.bloom = OO.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.Bh(null))
      }
      afterRender(OO, yO) {
        const EO = this.bloom;
        if (null === EO || null === OO) return;
        const kO = EO.glowtideBloomX - OO[0],
          LO = EO.glowtideBloomZ - OO[2],
          zO = Math.hypot(kO, LO),
          nO = this.snapshot,
          dO = null !== nO && void 0 !== nO && nO.inRange ? 1 : 0,
          BO = zO <= 12.5 + dO && OO[1] - EO.glowtideBloomY <= 10 + dO;
        !BO || null !== nO && void 0 !== nO && nO.inRange || this.inRangeToken++;
        const HO = {
          colour: EO.glowtideBloomColour,
          inRange: BO,
          distance: Math.round(zO),
          inRangeToken: this.inRangeToken
        };
        (null === nO || HO.colour !== nO.colour || HO.inRange !== nO.inRange || !BO && HO.distance !== nO.distance) && (this.snapshot = HO, this.Bh(HO));
        const QO = VO.c.computeShortestRotation(yO, (0, VO.nb)([kO, 0, LO]));
        null === this.arrow || Math.abs(QO - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${QO}rad)`, this.arrowTurn = QO)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.Bh(null)
      }
    }
    const fk = "skyblockGlowMeterView";
    class Gk {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Bh = OO, this.now = yO, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      Th(OO) {
        const yO = this.now(),
          {
            glowMeterFill: EO,
            glowMeterCapacity: kO
          } = OO,
          LO = EO >= kO,
          zO = this.snapshot;
        null !== zO && (LO && !zO.full && (this.fullToken++, this.fullAt = yO), zO.full && !LO ? (this.burstToken++, this.burstAt = yO) : EO > zO.fill && (this.gainToken++, this.gainAt = yO)), this.snapshot = {
          fill: EO,
          capacity: kO,
          ratio: Math.min(1, Math.max(0, EO / kO)),
          full: LO,
          rares: OO.glowMeterRares,
          ready: LO && this.isPlaying(this.fullAt, yO),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, yO),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, yO),
          gainToken: this.gainToken
        }, this.Bh(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Bh(null)
      }
      isPlaying(OO, yO) {
        return yO - OO < 2e3
      }
    }
    const Zk = "skyblockHushWaitView";
    class vk {
      constructor(OO) {
        this.Bh = OO, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      Th(OO) {
        let {
          hushWaitMs: yO,
          hushWaitTotalMs: EO,
          hushWaitLines: kO
        } = OO;
        if (this.clearTimers(), this.token++, 0 === kO.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (yO <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: kO[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const LO = Math.max(null !== EO && void 0 !== EO ? EO : yO, yO),
          zO = LO - yO,
          nO = OO => LO * OO / kO.length,
          dO = OO => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: LO,
              elapsedMs: zO,
              line: kO[OO],
              lineIndex: OO
            })
          };
        let BO = 0;
        for (; BO + 1 < kO.length && nO(BO + 1) <= zO;) BO++;
        dO(BO);
        for (let HO = BO + 1; HO < kO.length; HO++) this.later(nO(HO) - zO, (() => {
          dO(HO)
        }));
        this.later(yO, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(OO) {
        this.snapshot = OO, this.Bh(OO)
      }
      later(OO, yO) {
        this.timers.push(setTimeout(yO, OO))
      }
      clearTimers() {
        for (const OO of this.timers) clearTimeout(OO);
        this.timers = []
      }
    }
    const Jk = "skyblockTideChartsView",
      pk = 36e5,
      mk = 864e5;

    function jk(OO, yO, EO) {
      const [kO, LO, zO, nO] = OO.tideChartArea, dO = Math.floor(yO), BO = Math.floor(EO);
      return dO >= kO && dO <= zO && BO >= LO && BO <= nO
    }

    function sk(OO, yO, EO) {
      const [kO, LO, zO, nO] = OO.tideChartWater;
      return function(OO, yO, EO, kO, LO, zO) {
        const nO = 4 - YO(Math.floor(LO) - (OO - EO), EO);
        return 5 * YO(Math.floor(zO) - (yO - kO), kO) + nO
      }(kO, LO, zO, nO, yO, EO)
    }

    function ik(OO, yO, EO) {
      const kO = OO.tideCharts;
      for (let LO = 0; LO < kO.length; LO++)
        if (jk(kO[LO], yO, EO)) return kO[LO];
      return null
    }

    function lk(OO, yO, EO) {
      const kO = Math.max(0, yO - EO);
      return kO > mk ? OO("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(kO / mk))
      }) : kO > pk ? OO("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(kO / pk))
      }) : OO("skyblockGame:tideChartsTurnSoon")
    }
    class Tk extends HO {
      constructor(OO, yO, EO, kO) {
        let LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(OO, EO, kO), this.translate = yO, this.now = LO, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.nt = OO => {
          this.picked = OO, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Th(OO) {
        const yO = this.message;
        if (null !== yO)
          for (const kO of OO.tideCharts) {
            var EO;
            const OO = yO.tideCharts.find((OO => OO.tideChartIsland === kO.tideChartIsland)),
              LO = kO.tideChartLit & ~(null !== (EO = null === OO || void 0 === OO ? void 0 : OO.tideChartLit) && void 0 !== EO ? EO : 0);
            void 0 !== OO && 0 !== LO && (this.pulse = {
              island: kO.tideChartIsland,
              cells: LO,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = OO, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(OO, yO) {
        var EO;
        const kO = null === this.message || Number.isNaN(OO) ? null : ik(this.message, OO, yO),
          LO = null !== (EO = null === kO || void 0 === kO ? void 0 : kO.tideChartIsland) && void 0 !== EO ? EO : null,
          zO = null === kO ? -1 : function(OO, yO, EO) {
            const [kO, LO, zO, nO] = OO.tideChartWater;
            return function(OO, yO, EO, kO, LO, zO, nO) {
              return ((LO - OO) / (EO + nO)) ** 2 + ((zO - yO) / (kO + nO)) ** 2 <= 1
            }(kO, LO, zO, nO, yO, EO, 2) ? sk(OO, yO, EO) : -1
          }(kO, OO, yO);
        return (LO !== this.hereIsland || zO !== this.hereCell) && (this.hereIsland = LO, this.hereCell = zO, null !== LO && (this.lastIsland = LO), !0)
      }
      afterRender(OO) {
        if (null === this.message) return;
        this.lastX = null === OO ? Number.NaN : OO[0], this.lastZ = null === OO ? Number.NaN : OO[2];
        const yO = this.locate(this.lastX, this.lastZ),
          EO = this.expirePulses();
        (yO || EO || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const OO = this.now();
        return !(!this.open || OO - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = OO, lk(this.translate, this.message.tideChartTurnsInMs, OO - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(OO, yO) {
        const EO = null === this.message ? null : ik(this.message, OO, yO);
        if (null === EO) return;
        const kO = sk(EO, OO, yO);
        0 === (EO.tideChartPreBlank & 1 << kO) && (this.cast = {
          island: EO.tideChartIsland,
          cell: kO,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const OO = this.now();
        let yO = !1;
        return 0 !== this.pulse.cells && OO - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, yO = !0), null !== this.cast && OO - this.cast.atMs >= 1500 && (this.cast = null, yO = !0), yO
      }
      setTranslator(OO) {
        this.translate = OO, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(OO, yO) {
        var EO;
        return null !== (EO = OO.tideCharts.find((OO => OO.tideChartIsland === yO))) && void 0 !== EO ? EO : null
      }
      describe(OO) {
        var yO, EO, kO;
        const LO = OO.tideChartIsland,
          zO = [];
        for (let tO = 0; tO < 25; tO++) {
          const yO = 1 << tO;
          0 !== (OO.tideChartLit & yO) ? zO.push("lit") : 0 !== (OO.tideChartClear & yO) ? zO.push("clear") : 0 !== (OO.tideChartPreBlank & yO) ? zO.push("shore") : zO.push("water")
        }
        const nO = function(OO) {
            let yO = 0;
            for (let EO = OO >>> 0; 0 !== EO; EO &= EO - 1) yO++;
            return yO
          }(OO.tideChartLit),
          dO = OO.tideChartInkCount,
          BO = this.translate(OO.tideChartIslandNameKey),
          HO = this.translate("skyblockGame:tideChartsLit", {
            lit: String(nO),
            ink: String(dO)
          }),
          QO = null === OO.tideChartPictureNameKey ? null : this.translate(OO.tideChartPictureNameKey),
          hO = this.hereIsland === LO && -1 !== this.hereCell ? this.hereCell : null,
          VO = [`${BO}: ${HO}.`];
        if (null !== QO && VO.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: QO
          })), null !== hO) {
          const OO = Math.floor(hO / 5) + 1,
            yO = hO % 5 + 1;
          VO.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(OO),
            column: String(yO)
          }))
        }
        return {
          island: LO,
          islandName: BO,
          cells: zO,
          hereCell: hO,
          lit: nO,
          ink: dO,
          litText: HO,
          pictureName: QO,
          gridLabel: VO.join(" "),
          pulseCells: this.pulse.island === LO ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (yO = this.cast) || void 0 === yO ? void 0 : yO.island) === LO ? this.cast.cell : null,
          castToken: null !== (EO = null === (kO = this.cast) || void 0 === kO ? void 0 : kO.token) && void 0 !== EO ? EO : 0
        }
      }
      buildSnapshot() {
        var OO, yO, EO;
        const kO = this.message;
        if (null === kO || 0 === kO.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const LO = this.findChart(kO, this.hereIsland),
          zO = null !== (OO = null !== (yO = null !== (EO = this.findChart(kO, this.open ? this.picked : null)) && void 0 !== EO ? EO : LO) && void 0 !== yO ? yO : this.findChart(kO, this.lastIsland)) && void 0 !== OO ? OO : kO.tideCharts[0],
          nO = null === LO ? null : this.describe(LO);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: nO,
          card: zO === LO ? nO : this.describe(zO),
          turnsText: lk(this.translate, kO.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(kO.tideChartBookCount)
          }),
          tabs: kO.tideCharts.map((OO => ({
            island: OO.tideChartIsland,
            name: this.translate(OO.tideChartIslandNameKey),
            selected: OO.tideChartIsland === zO.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const uk = "skyblockRegularsView",
      qk = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      xk = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function Nk(OO, yO) {
      return "given" === OO ? yO.given : "owed" === OO ? yO.owed : yO.goal
    }
    class Ik extends HO {
      constructor(OO, yO, EO, kO) {
        super(OO, EO, kO), this.translate = yO, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = OO => OO, this.openIsland = OO => {
          this.selected = OO, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = OO => {
          this.selected = OO, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Th(OO) {
        this.message = OO, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const OO = this.openedFromReachLog;
        return this.openedFromReachLog = !1, OO
      }
      setTranslator(OO, yO, EO) {
        this.translate = OO, void 0 !== EO && (this.itemName = EO), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(OO, yO, EO) {
        return {
          text: this.translate(Nk(OO, yO), EO),
          given: "given" === OO
        }
      }
      describeRegular(OO, yO) {
        const EO = this.translate,
          kO = null !== OO.regularKg,
          LO = OO.regularMeetings,
          zO = kO ? 0 === LO ? EO("skyblockGame:regularsNotMet") : 1 === LO ? EO("skyblockGame:regularsMeetingsOne") : EO("skyblockGame:regularsMeetings", {
            count: LO
          }) : "";
        return {
          id: OO.regularId,
          name: EO(OO.regularNameKey),
          line: EO(OO.regularLineKey),
          itemName: OO.regularFishItem,
          fishName: this.itemName(OO.regularFishItem),
          tagged: kO,
          size: null === OO.regularKg ? EO("skyblockGame:regularsNotTagged") : EO("skyblockGame:regularsSize", {
            kg: OO.regularKg.toFixed(1)
          }),
          meetings: zO,
          chance: EO("skyblockGame:regularsChance", {
            count: OO.regularOneInCasts
          }),
          resting: OO.regularRestingToday,
          gifts: [{
            text: EO("skyblockGame:regularsGiftFlare"),
            given: LO >= 3
          }, this.describeGift(OO.regularTintGift, qk, {
            tint: EO(OO.regularTintNameKey)
          })],
          history: [...OO.regularHistory].reverse().map((OO => {
            const kO = OO.regularMeetingKg.toFixed(1),
              LO = yO - OO.regularMeetingDay;
            return LO <= 0 ? EO("skyblockGame:regularsToday", {
              kg: kO
            }) : EO("skyblockGame:regularsDaysAgo", {
              days: LO,
              kg: kO
            })
          }))
        }
      }
      describeIsland(OO, yO) {
        return {
          id: OO.regularsIslandId,
          name: this.translate(OO.regularsIslandNameKey),
          charm: this.describeGift(OO.regularsCharmGift, xk, {
            charm: this.translate(OO.regularsCharmNameKey)
          }),
          regulars: OO.regularsList.map((OO => this.describeRegular(OO, yO)))
        }
      }
      buildSnapshot() {
        var OO, yO, EO, kO;
        const LO = this.message;
        if (null === LO) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const zO = LO.regularsIslands.map((OO => this.describeIsland(OO, LO.regularsToday))),
          nO = null !== (OO = null !== (yO = null === (EO = zO.find((OO => OO.id === this.selected))) || void 0 === EO ? void 0 : EO.id) && void 0 !== yO ? yO : null === (kO = zO[0]) || void 0 === kO ? void 0 : kO.id) && void 0 !== OO ? OO : "";
        return {
          enabled: !0,
          open: this.open,
          selected: nO,
          islands: zO
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const Yk = "skyblockHiddenWatersView";
    class Xk {
      constructor(OO) {
        this.Bh = OO, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      Th(OO) {
        this.snapshot = function(OO) {
          const [yO, EO] = OO.hiddenWatersMapSize, kO = (OO, kO) => ({
            left: 1 - OO / yO,
            top: kO / EO
          }), LO = new Map;
          for (const [nO, dO] of OO.hiddenWatersGlimpses) {
            var zO;
            const OO = null !== (zO = LO.get(nO)) && void 0 !== zO ? zO : [];
            OO.push(dO), LO.set(nO, OO)
          }
          return {
            found: OO.hiddenWatersFound,
            total: OO.hiddenWatersTotal,
            aspect: EO / yO,
            pins: OO.hiddenWatersPins.map((OO => {
              let [yO, EO] = OO;
              return kO(yO, EO)
            })),
            islands: OO.hiddenWatersIslands.map((OO => {
              let [LO, zO, nO, dO] = OO;
              const {
                left: BO,
                top: HO
              } = kO(nO + 1, zO);
              return {
                left: BO,
                top: HO,
                width: (nO + 1 - LO) / yO,
                height: (dO + 1 - zO) / EO
              }
            })),
            glimpses: LO
          }
        }(OO), this.Bh(this.snapshot)
      }
    }
    const ak = "skyblockDialogueView";
    class Ck extends HO {
      constructor(OO, yO, EO, kO, LO) {
        super(OO, EO, kO), this.translate = yO, this.requestDialogue = LO, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = OO => {
          this.selection = {
            kind: "quest",
            questId: OO
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = OO => {
          this.selection = {
            kind: "character",
            npcId: OO
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Th(OO) {
        this.received = !0, this.scripts = OO.questDialogueScripts, this.speakers = new Map(OO.questDialogueSpeakers.map((OO => [OO.dialogueSpeakerId, OO]))), this.emit()
      }
      setTranslator(OO) {
        this.translate = OO, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var OO;
        const yO = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...yO,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const EO = this.selection;
        if ("quest" === EO.kind) {
          const OO = this.scripts.find((OO => OO.dialogueQuestId === EO.questId));
          return {
            ...yO,
            characters: [],
            questFocus: EO.questId,
            conversations: OO ? [this.conversation(OO)] : []
          }
        }
        const kO = [];
        for (let zO = this.scripts.length - 1; zO >= 0; zO--) {
          const OO = this.scripts[zO].dialogueLines;
          for (let yO = OO.length - 1; yO >= 0; yO--) kO.includes(OO[yO].dialogueSpeakerId) || kO.push(OO[yO].dialogueSpeakerId)
        }
        const LO = null !== EO.npcId && kO.includes(EO.npcId) ? EO.npcId : null !== (OO = kO[0]) && void 0 !== OO ? OO : null;
        return {
          ...yO,
          characters: kO.map((OO => {
            var yO, EO;
            return {
              id: OO,
              styling: null !== (yO = null === (EO = this.speakers.get(OO)) || void 0 === EO ? void 0 : EO.dialogueSpeakerStyling) && void 0 !== yO ? yO : OO,
              selected: OO === LO
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((OO => OO.dialogueLines.some((OO => OO.dialogueSpeakerId === LO)))).map((OO => this.conversation(OO))).reverse()
        }
      }
      conversation(OO) {
        let yO = null;
        return {
          questId: OO.dialogueQuestId,
          questName: this.translate(OO.dialogueQuestNameKey),
          completed: OO.dialogueQuestCompleted,
          lines: OO.dialogueLines.map(((OO, EO) => {
            var kO;
            const LO = OO.dialogueSpeakerId === yO || null === (kO = this.speakers.get(OO.dialogueSpeakerId)) || void 0 === kO ? void 0 : kO.dialogueSpeakerStyling;
            return yO = OO.dialogueSpeakerId, {
              key: EO,
              display: {
                line: {
                  translationKey: OO.dialogueLineKey,
                  params: this.params(OO.dialogueLineParams)
                },
                speakerName: LO,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(OO) {
        if (void 0 !== OO) return Object.fromEntries(Object.entries(OO).map((OO => {
          let [yO, EO] = OO;
          return [yO, "string" === typeof EO ? EO : this.translate(EO.translationKey)]
        })))
      }
    }
    var Pk = EO(681),
      rk = EO(1418),
      Wk = EO(92);
    const Ak = "skyblockAutographsView";

    function ek(OO) {
      const yO = Pk.k[OO];
      return {
        label: yO.chatTag.map((OO => OO.str)).join(""),
        icon: yO.icon,
        colour: yO.mainRGB
      }
    }
    class Sk extends HO {
      constructor(OO) {
        let yO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(OO, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = yO, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      Th(OO) {
        this.signatures = OO.autographSignatures, OO.autographOpen ? this.show() : this.emit()
      }
      setTranslator(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = yO, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var OO;
        const yO = null !== (OO = this.signatures) && void 0 !== OO ? OO : [],
          EO = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          kO = [...yO].sort(((OO, yO) => Number(null !== yO.autographRank) - Number(null !== OO.autographRank) || yO.autographSignedAtMs - OO.autographSignedAtMs)).map((OO => ({
            key: `${OO.autographSignedAtMs}|${OO.autographSignerName}`,
            name: (0, rk.c)(OO.autographSignerName, !Wk.featureFlags.canSeeRealPlayerNames),
            rank: null === OO.autographRank ? null : ek(OO.autographRank),
            signedOn: EO.format(OO.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: kO,
          total: kO.length,
          rankTotal: kO.filter((OO => null !== OO.rank)).length
        }
      }
    }
    const Mk = "skyblockHudView",
      OL = () => {},
      yL = {
        getItem: () => null,
        setItem: OL,
        removeItem: OL
      };
    class EL {
      constructor(OO) {
        let {
          translate: yO,
          translateWithIcons: EO,
          setMenuOpen: kO = OL,
          dismissMenu: LO = () => {
            kO(!1)
          },
          publishSkills: zO = OL,
          publishQuests: nO = OL,
          publishQuestNotification: dO = OL,
          publishDungeons: BO = OL,
          publishCollections: HO = OL,
          publishMap: QO = OL,
          publishHud: VO = OL,
          publishPortalTransit: tO = OL,
          publishDailyReward: gO = OL,
          publishMailbox: wO = OL,
          publishQuestGraph: bO = OL,
          publishForge: DO = OL,
          publishSmuggler: UO = OL,
          publishKeepersChair: RO = OL,
          publishReachLog: KO = OL,
          publishLampLight: cO = OL,
          publishMagmaward: fO = OL,
          publishGlowtide: GO = OL,
          publishGlowMeter: ZO = OL,
          publishHushWait: vO = OL,
          publishPassage: JO = OL,
          publishTideCharts: pO = OL,
          publishRegulars: mO = OL,
          publishHiddenWaters: jO = OL,
          publishDialogue: sO = OL,
          publishAutographs: oO = OL,
          isLoadingScreenUp: iO = () => !1,
          onDailyRewardCoinLanded: lO = OL,
          onDailyRewardStarted: TO = OL,
          onDailyRewardFinished: uO = OL,
          onDailyRewardItemLanded: qO = OL,
          onMailboxStarted: xO = OL,
          journeyStorage: NO = yL,
          requestTracking: IO = OL,
          requestTravel: YO = OL,
          requestDungeonEnter: XO = OL,
          requestQuestJump: aO = OL,
          requestQuestArrive: CO = OL,
          requestForge: PO = OL,
          requestSmuggle: rO = OL,
          requestKeepersChairAim: WO = OL,
          requestReachLogOpen: AO = OL,
          requestLampLight: eO = OL,
          requestDialogue: SO = OL
        } = OO;
        this.navigation = void 0, this.map = void 0, this.compass = new FO, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = OO => OO, this.close = () => {
          for (const OO of this.panels) OO.close()
        }, this.setMenuOpen = kO, this.publishHud = VO, this.portalTransit = new FE(tO, NO), this.magmaward = new Kk(fO), this.glowtide = new Fk(GO), this.glowMeter = new Gk(ZO), this.hushWait = new vk(vO), this.dailyReward = new ZE(gO, (() => iO() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (OO => {
          this.quests.setNotificationsHeld(OO)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), lO, TO, uO, qO);
        const MO = OO => {
          this.panels.some((OO => OO.isOpen())) || (OO ? LO() : this.setMenuOpen(!1))
        };
        this.skills = new Xy(zO, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), yO, void 0, void 0, MO), this.quests = new Wy(nO, IO, yO, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, MO, dO), this.dungeons = new Sy(BO, yO, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, MO, XO), this.collections = new RE(HO, yO, (() => {
          this.beforePanelOpen(this.collections)
        }), MO), this.map = new hO(QO, YO, yO, (() => {
          this.beforePanelOpen(this.map)
        }), MO), this.questGraph = new lE(bO, yO, (() => {
          this.beforePanelOpen(this.questGraph)
        }), MO, aO, CO, NO), this.forge = new Ok(DO, yO, (() => {
          this.beforePanelOpen(this.forge)
        }), MO, PO), this.smuggler = new kk(UO, yO, (() => {
          this.beforePanelOpen(this.smuggler)
        }), MO, rO), this.lampLight = new Uk(cO, yO, eO), this.keepersChair = new Qk(RO, yO, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (OO => {
          this.lampLight.onChairClosed(), MO(OO)
        }), WO), this.reachLog = new bk(KO, yO, (() => {
          this.beforePanelOpen(this.reachLog)
        }), MO, AO), this.passage = new Bk(JO, yO, (() => {
          this.beforePanelOpen(this.passage)
        }), MO), this.tideCharts = new Tk(pO, yO, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), MO), this.regulars = new Ik(mO, yO, (() => {
          this.beforePanelOpen(this.regulars)
        }), (OO => {
          this.regulars.takeReturnToReachLog() && !OO && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), MO(OO)
        })), this.hiddenWaters = new Xk(jO), this.dialogue = new Ck(sO, yO, (() => {
          this.beforePanelOpen(this.dialogue)
        }), MO, SO), this.autographs = new Sk(oO, (() => {
          this.beforePanelOpen(this.autographs)
        }), MO), this.mailbox = new mE(wO, (() => iO() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), xO), this.quests.translateWithIcons = null !== EO && void 0 !== EO ? EO : null, this.skills.onLevelUp = OO => {
          this.quests.notify(OO)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new Iy(this.map, this.quests, this.compass, yO)
      }
      getHudSnapshot() {
        const OO = this.hudSnapshot,
          yO = this.dailyReward.getHeldCoins();
        return null === OO || yO <= 0 || !("hudPurseCoins" in OO) ? OO : {
          ...OO,
          hudPurseCoins: Math.max(0, OO.hudPurseCoins - yO)
        }
      }
      receiveHud(OO) {
        this.hudSnapshot = OO, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(OO) {
        this.setMenuOpen(!0);
        const yO = OO === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = OO;
        for (const EO of this.panels) EO === OO || yO && EO === this.reachLog || EO.close();
        this.openingPanel = null
      }
      setTranslator(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : yO => this.resolveItemName(yO, OO);
        this.quests.translateWithIcons = null !== EO && void 0 !== EO ? EO : null, this.navigation.setTranslator(OO, yO), this.lampLight.setTranslator(OO, yO), this.mailbox.setItemName(kO);
        for (const LO of this.panels) LO.setTranslator(OO, yO, kO)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const OO of this.panels) OO.dispose()
      }
    }
    var kL = EO(1230),
      LL = EO.n(kL),
      zL = EO(21),
      nL = EO(41363),
      dL = EO(5910),
      BL = EO(2574),
      HL = EO(2391),
      QL = EO(38142),
      hL = EO(1358),
      VL = EO(1759),
      tL = EO(1265);

    function gL(OO) {
      let {
        controller: yO,
        minimap: EO,
        children: kO
      } = OO;
      const LO = (0, VL.k)(Mk, yO.getHudSnapshot()),
        [zO, nO] = (0, GO.useState)(yO.skills.getSnapshot().overallLevel);
      (0, VL.g)(Yy, (OO => {
        nO(OO.overallLevel)
      }));
      const dO = (0, GO.useRef)(null);
      (0, VL.g)(GE, (OO => {
        ! function(OO, yO) {
          if (null === OO || "function" !== typeof OO.animate) return;
          const EO = yO ? 1.35 : 1.15;
          OO.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${EO})`
          }, {
            transform: "scale(1)"
          }], {
            duration: yO ? 320 : 160,
            easing: "ease-out"
          }), OO.classList.toggle("Receiving", !yO), yO && (OO.classList.remove("Shine"), OO.offsetWidth, OO.classList.add("Shine"))
        }(dO.current, OO)
      }));
      const {
        t: BO
      } = (0, hL.B)(), {
        isTouchScreen: HO
      } = (0, zL.r)(["isTouchScreen"]), [QO, hO] = (0, GO.useState)(null);
      return (0, dL.q)(QO, ".SkyblockRightHud"), null !== LO || EO ? (0, tL.jsx)(nL.d, {
        placement: "topRight",
        children: (0, tL.jsxs)("div", {
          className: LL()("SkyblockRightHud", {
            TouchScreen: HO
          }),
          children: [EO, null !== LO && (0, tL.jsxs)("div", {
            ref: hO,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in LO ? (0, tL.jsx)("div", {
              className: "SkyblockHudHelp",
              children: LO.hudHelpText
            }) : (0, tL.jsxs)(tL.Fragment, {
              children: [(0, tL.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, tL.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, tL.jsx)("strong", {
                    style: {
                      color: VO.v.cyanUiText
                    },
                    children: BO(LO.hudZoneNameKey)
                  }), null !== zO && (0, tL.jsx)("span", {
                    style: {
                      color: VO.v.goldUiText
                    },
                    children: BO("skyblockGame:level", {
                      level: (0, QL.c)(zO)
                    })
                  })]
                }), (0, tL.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: dO,
                  children: [(0, tL.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, tL.jsx)(BL.c, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, QL.c)(LO.hudPurseCoins)]
                })]
              }), LO.hudClockText.length > 0 && (0, tL.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, tL.jsx)(HL.b, {
                  text: LO.hudClockText
                })
              })]
            }), kO, "hudZoneNameKey" in LO && (0, tL.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var wL = EO(65604);

    function bL(OO) {
      let {
        controller: yO
      } = OO;
      const {
        t: EO
      } = (0, hL.B)();
      return (0, tL.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: yO.display.mountPlayer,
        title: EO("skyblockGame:mapYouAreHere"),
        children: (0, tL.jsx)(wL.c, {
          icon: "player"
        })
      })
    }
    const DL = EO(65813),
      UL = Object.fromEntries(DL.keys().map((OO => [OO.replace(/^\.\/(.*)\.png$/, "$1"), DL(OO)])));

    function RL(OO, yO) {
      var EO;
      return null !== (EO = UL[OO]) && void 0 !== EO ? EO : UL[yO]
    }

    function KL(OO) {
      let {
        imageKey: yO,
        fallbackImageKey: EO,
        geometryKey: kO,
        alt: LO,
        className: zO
      } = OO;
      const [nO, dO] = (0, GO.useState)((() => function(OO, yO) {
        return [{
          id: 0,
          imageKey: OO,
          geometryKey: yO,
          phase: "shown"
        }]
      }(yO, kO))), BO = function(OO, yO, EO) {
        const kO = OO[OO.length - 1];
        if (kO.imageKey === yO && kO.geometryKey === EO) return OO;
        const LO = {
          id: kO.id + 1,
          imageKey: yO,
          geometryKey: EO,
          phase: "entering"
        };
        return kO.geometryKey === EO ? [{
          ...kO,
          phase: "leaving"
        }, LO] : [LO]
      }(nO, yO, kO);
      return BO !== nO && dO(BO), (0, tL.jsx)(tL.Fragment, {
        children: BO.map((OO => (0, tL.jsx)("img", {
          className: LL()("SkyblockMapTerrainImage", zO, {
            Entering: "entering" === OO.phase,
            Leaving: "leaving" === OO.phase
          }),
          src: RL(OO.imageKey, EO),
          alt: "leaving" === OO.phase ? "" : LO,
          onAnimationEnd: () => {
            dO((yO => function(OO, yO) {
              return OO.flatMap((OO => OO.id !== yO ? [OO] : "leaving" === OO.phase ? [] : [{
                ...OO,
                phase: "shown"
              }]))
            }(yO, OO.id)))
          }
        }, OO.id)))
      })
    }
    var cL = EO(6501),
      FL = EO(1768);

    function fL(OO) {
      if ("Tab" !== OO.key) return;
      const yO = Array.from(OO.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        EO = yO.indexOf(document.activeElement);
      var kO;
      if (OO.shiftKey && EO <= 0) OO.preventDefault(), null === (kO = yO.at(-1)) || void 0 === kO || kO.focus();
      else if (!OO.shiftKey && (-1 === EO || EO === yO.length - 1)) {
        var LO;
        OO.preventDefault(), null === (LO = yO[0]) || void 0 === LO || LO.focus()
      }
    }

    function GL() {
      const OO = (0, GO.useRef)(null);
      return (0, GO.useCallback)((yO => {
        var EO;
        yO ? (OO.current = document.activeElement, yO.focus()) : null === (EO = OO.current) || void 0 === EO || EO.focus()
      }), [])
    }

    function ZL(OO) {
      let {
        percent: yO,
        label: EO,
        levelUpToken: kO,
        colour: LO
      } = OO;
      return (0, tL.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": EO,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": yO,
        "aria-valuetext": EO,
        children: [(0, tL.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${yO/100})`
          }
        }), null !== kO && void 0 !== kO && (0, tL.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": LO
          }
        }, kO)]
      })
    }

    function vL(OO) {
      let {
        mount: yO
      } = OO;
      return (0, tL.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: yO,
        hidden: !0,
        children: (0, tL.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, tL.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, tL.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function JL(OO, yO, EO, kO) {
      (0, GO.useLayoutEffect)((() => {
        const LO = OO.current;
        if (!EO || null === yO || void 0 === yO || !yO.local || !LO) return;
        const zO = Array.from(LO.querySelectorAll(".SkyblockMapNode")),
          nO = [...yO.points, ...yO.portals],
          dO = () => {
            const OO = LO.clientWidth,
              EO = LO.clientHeight,
              dO = zO.map(((LO, zO) => {
                const dO = nO[zO];
                return {
                  id: dO.id,
                  portal: zO >= yO.points.length,
                  x: dO.position[0] * OO / 100,
                  y: dO.position[1] * EO / 100,
                  width: LO.offsetWidth / kO,
                  height: LO.offsetHeight / kO
                }
              })),
              BO = new Map(nO.map(((OO, yO) => [OO.id, zO[yO]])));
            for (const yO of function(OO, yO, EO) {
                const kO = [],
                  LO = [...OO].sort(((OO, yO) => Number(yO.portal) - Number(OO.portal) || OO.id.localeCompare(yO.id)));
                for (const zO of LO) {
                  const OO = OO => Math.max(zO.width / 2, Math.min(yO - zO.width / 2, OO)),
                    LO = OO => Math.max(zO.height / 2, Math.min(EO - zO.height / 2, OO)),
                    nO = [OO(zO.x)],
                    dO = [LO(zO.y)];
                  for (const yO of kO) nO.push(OO(yO.x - (yO.width + zO.width) / 2 - 4), OO(yO.x + (yO.width + zO.width) / 2 + 4)), dO.push(LO(yO.y - (yO.height + zO.height) / 2 - 4), LO(yO.y + (yO.height + zO.height) / 2 + 4));
                  let BO = {
                      ...zO,
                      x: nO[0],
                      y: dO[0]
                    },
                    HO = 1 / 0,
                    QO = 1 / 0;
                  for (const yO of new Set(nO))
                    for (const OO of new Set(dO)) {
                      let EO = 0;
                      for (const nO of kO) EO += Math.max(0, (zO.width + nO.width) / 2 + 4 - Math.abs(yO - nO.x)) * Math.max(0, (zO.height + nO.height) / 2 + 4 - Math.abs(OO - nO.y));
                      const LO = (yO - zO.x) ** 2 + (OO - zO.y) ** 2;
                      (EO < HO || EO === HO && LO < QO) && (BO = {
                        ...zO,
                        x: yO,
                        y: OO
                      }, HO = EO, QO = LO)
                    }
                  kO.push(BO)
                }
                return kO
              }(dO, OO, EO)) {
              const OO = BO.get(yO.id);
              OO.style.left = `${yO.x}px`, OO.style.top = `${yO.y}px`
            }
          };
        dO();
        const BO = new ResizeObserver(dO);
        BO.observe(LO);
        for (const OO of zO) BO.observe(OO);
        return () => {
          BO.disconnect()
        }
      }), [OO, yO, EO, kO])
    }
    var pL = EO(65594),
      mL = EO(65585);

    function jL(OO) {
      var yO, EO, kO, LO;
      let {
        controller: zO,
        navigation: nO
      } = OO;
      const dO = (0, VL.k)(QO, zO.getSnapshot()),
        {
          t: BO
        } = (0, hL.B)(),
        HO = GL(),
        hO = dO.presentation,
        VO = (0, GO.useRef)(null),
        tO = (0, GO.useRef)(null),
        gO = Boolean(dO.open && (null === hO || void 0 === hO ? void 0 : hO.local) && hO.background),
        wO = (0, pL.e)(VO, gO, `${dO.open}|${dO.tab}|${null===hO||void 0===hO||null===(yO=hO.background)||void 0===yO?void 0:yO.geometryKey}`, null !== (EO = null === hO || void 0 === hO || null === (kO = hO.background) || void 0 === kO ? void 0 : kO.ratio) && void 0 !== EO ? EO : 2);
      if (JL(tO, hO, dO.open, wO.view.zoom), !hO || !dO.open) return null;
      const bO = hO.local ? hO.background : null,
        DO = {
          "--map-ratio": String(null !== (LO = null === bO || void 0 === bO ? void 0 : bO.ratio) && void 0 !== LO ? LO : 2),
          backgroundColor: null === bO || void 0 === bO ? void 0 : bO.colour
        },
        UO = {
          "--map-zoom": String(wO.view.zoom),
          transform: `translate(${100*wO.view.x}%, ${100*wO.view.y}%) scale(${wO.view.zoom})`
        };
      return (0, tL.jsx)(cL.e, {
        show: dO.open,
        close: zO.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, tL.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: HO,
          onKeyDown: fL,
          children: [(0, tL.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, tL.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, tL.jsx)("h2", {
                id: "skyblockMapTitle",
                children: BO("skyblockGame:map")
              }), hO.minimap && (0, tL.jsx)("p", {
                children: hO.minimap.caption
              })]
            }), (0, tL.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((OO => (0, tL.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": OO === dO.tab ? "true" : void 0,
                className: LL()({
                  Selected: OO === dO.tab
                }),
                "aria-pressed": OO === dO.tab,
                onClick: () => {
                  zO.selectTab(OO)
                },
                children: BO("local" === OO ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, OO)))
            }), (0, tL.jsx)(FL.h, {
              padIgnore: !0,
              onClick: zO.dismiss
            })]
          }), (0, tL.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, tL.jsxs)("div", {
              ref: VO,
              className: LL()("SkyblockMapCanvas", {
                Local: hO.local,
                Overview: !hO.local,
                Zoomed: wO.view.zoom > 1
              }),
              style: DO,
              children: [(0, tL.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: gO ? UO : void 0,
                children: (0, tL.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: tO,
                  children: [bO && (0, tL.jsx)(KL, {
                    className: "SkyblockMapTerrain",
                    imageKey: bO.imageKey,
                    fallbackImageKey: bO.fallbackImageKey,
                    geometryKey: bO.geometryKey,
                    alt: bO.label
                  }), hO.local && (0, tL.jsx)(vL, {
                    mount: nO.display.mountMapSearchArea
                  }), !hO.local && (0, tL.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: hO.connections.map((OO => (0, tL.jsx)("line", {
                      className: LL()({
                        Explored: OO.explored
                      }),
                      x1: OO.start[0],
                      y1: OO.start[1],
                      x2: OO.end[0],
                      y2: OO.end[1]
                    }, OO.id)))
                  }), hO.points.map((OO => {
                    const yO = !hO.local && OO.thumbnail ? UL[OO.thumbnail] : void 0;
                    return (0, tL.jsxs)("div", {
                      className: LL()("SkyblockMapNode", {
                        Current: OO.current
                      }),
                      style: {
                        left: `${OO.position[0]}%`,
                        top: `${OO.position[1]}%`
                      },
                      children: [(0, tL.jsxs)(FL.d, {
                        className: LL()("SkyblockMapPin", {
                          Unknown: !OO.visited,
                          Current: OO.current
                        }),
                        disabled: dO.pending,
                        onClick: () => {
                          zO.travel(OO.travelKind, OO.travelId)
                        },
                        children: [yO && (0, tL.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: yO,
                          alt: ""
                        }), !yO && (0, tL.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, tL.jsx)(wL.c, {
                            icon: OO.icon
                          })
                        }), (0, tL.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: OO.name
                        })]
                      }), OO.current && (0, tL.jsx)("span", {
                        className: LL()("SkyblockMapHereBadge", {
                          Above: OO.position[1] > 50
                        }),
                        children: BO("skyblockGame:mapYouAreHere")
                      })]
                    }, OO.id)
                  })), hO.portals.map((OO => (0, tL.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${OO.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${OO.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, tL.jsxs)(FL.d, {
                      className: "SkyblockMapPin",
                      disabled: dO.pending,
                      onClick: () => {
                        zO.travel(OO.travelKind, OO.travelId)
                      },
                      children: [(0, tL.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: OO.colour
                        },
                        "aria-hidden": "true",
                        children: (0, tL.jsx)(wL.c, {
                          icon: OO.icon
                        })
                      }), (0, tL.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: OO.name
                      })]
                    })
                  }, OO.id))), hO.local && (0, tL.jsx)(bL, {
                    controller: nO
                  })]
                })
              }), gO && (0, tL.jsx)(mL.c, {
                zoom: wO,
                zoomInLabel: BO("skyblockGame:mapZoomIn"),
                zoomOutLabel: BO("skyblockGame:mapZoomOut")
              }), (0, tL.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: dO.feedback
              })]
            })
          }), (0, tL.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [hO.progress && (0, tL.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, tL.jsx)("span", {
                children: hO.progress
              }), (0, tL.jsx)(ZL, {
                percent: hO.percent,
                label: hO.progress
              })]
            }), hO.noLandmarks && (0, tL.jsx)("span", {
              children: BO("skyblockGame:mapNoLandmarks")
            }), hO.canTravel && (0, tL.jsx)("span", {
              className: "SkyblockMapHint",
              children: BO("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function sL(OO) {
      let {
        view: yO,
        controller: EO,
        navigation: kO
      } = OO;
      const {
        t: LO
      } = (0, hL.B)(), {
        isTouchScreen: zO
      } = (0, zL.r)(["isTouchScreen"]);
      return (0, tL.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": LO("skyblockGame:mapLocal"),
        children: [zO && (0, tL.jsx)(FL.d, {
          className: "SkyblockMinimapOpen",
          onClick: EO.showLocal,
          children: LO("skyblockGame:map")
        }), (0, tL.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: yO.colour
          },
          children: [(0, tL.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: kO.display.mountTerrain,
            style: {
              width: yO.width,
              height: yO.height
            },
            children: [(0, tL.jsx)(KL, {
              imageKey: yO.imageKey,
              fallbackImageKey: yO.fallbackImageKey,
              geometryKey: yO.geometryKey,
              alt: yO.label
            }), (0, tL.jsx)(vL, {
              mount: kO.display.mountMinimapSearchArea
            }), yO.markers.map((OO => (0, tL.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${OO.position[0]}%`,
                top: `${OO.position[1]}%`,
                color: OO.colour
              },
              title: OO.name,
              children: (0, tL.jsx)(wL.c, {
                icon: OO.icon
              })
            }, OO.id)))]
          }), (0, tL.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: LO("skyblockGame:mapYouAreHere"),
            children: (0, tL.jsx)(wL.c, {
              icon: "player"
            })
          })]
        }), (0, tL.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: yO.caption
        })]
      })
    }

    function oL(OO) {
      let {
        controller: yO
      } = OO;
      return (0, tL.jsxs)("div", {
        className: "SkyblockCompass",
        ref: yO.display.mountCompass,
        children: [(0, tL.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, tL.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, tL.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function iL(OO) {
      let {
        controller: yO,
        surface: EO
      } = OO;
      const {
        t: kO
      } = (0, hL.B)(), LO = (0, VL.k)(Yy, yO.getSnapshot()), zO = GL();
      return LO.enabled ? (0, tL.jsxs)(tL.Fragment, {
        children: ["hud" === EO && (0, tL.jsx)(nL.d, {
          placement: "statBars",
          children: LO.hud && (0, tL.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": LO.hud.colour
            },
            children: [(0, tL.jsx)(ZL, {
              percent: LO.hud.skill.percent,
              label: LO.hud.skill.xp,
              levelUpToken: LO.hud.levelUpToken,
              colour: LO.hud.colour
            }), (0, tL.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, tL.jsxs)("span", {
                children: [LO.hud.skill.label, " \xb7 ", LO.hud.skill.level]
              }), (0, tL.jsx)("span", {
                children: LO.hud.gain
              })]
            })]
          })
        }), "hud" === EO && (0, tL.jsx)(nL.d, {
          children: LO.hud && (0, tL.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, tL.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, tL.jsx)("strong", {
                children: LO.hud.skill.label
              }), (0, tL.jsx)("span", {
                children: LO.hud.gain
              })]
            }), (0, tL.jsx)(ZL, {
              percent: LO.hud.skill.percent,
              label: LO.hud.skill.xp,
              levelUpToken: LO.hud.levelUpToken,
              colour: LO.hud.colour
            }), (0, tL.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, tL.jsx)("span", {
                children: LO.hud.skill.level
              }), (0, tL.jsx)("span", {
                children: LO.hud.skill.xp
              })]
            })]
          })
        }), "menu" === EO && (0, tL.jsx)(cL.e, {
          show: LO.open,
          close: yO.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, tL.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: zO,
            onKeyDown: fL,
            children: [(0, tL.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, tL.jsxs)("div", {
                children: [(0, tL.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: kO("skyblockGame:skills")
                }), (0, tL.jsx)("p", {
                  children: kO("skyblockGame:skillsIntro")
                })]
              }), (0, tL.jsx)(FL.h, {
                padIgnore: !0,
                onClick: yO.dismiss
              })]
            }), (0, tL.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, tL.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: LO.skills.map((OO => (0, tL.jsxs)(FL.d, {
                  className: LL()("SkyblockSkillCard", {
                    Selected: OO.selected
                  }),
                  ariaPressed: OO.selected,
                  onClick: () => {
                    yO.select(OO.id)
                  },
                  children: [(0, tL.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, tL.jsx)(BL.c, {
                      itemName: OO.icon,
                      amount: 0
                    })
                  }), (0, tL.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, tL.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, tL.jsx)("strong", {
                        children: OO.label
                      }), (0, tL.jsx)("span", {
                        children: OO.level
                      })]
                    }), (0, tL.jsx)(ZL, {
                      percent: OO.percent,
                      label: `${OO.label}: ${OO.xp}`
                    }), (0, tL.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: OO.xp
                    })]
                  })]
                }, OO.id)))
              }), LO.detail && (0, tL.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, tL.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, tL.jsx)(BL.c, {
                    itemName: LO.detail.icon,
                    amount: 0
                  })
                }), (0, tL.jsx)("h3", {
                  children: LO.detail.label
                }), (0, tL.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: LO.detail.level
                }), (0, tL.jsx)("p", {
                  children: LO.detail.description
                }), (0, tL.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, tL.jsx)("strong", {
                    children: kO("skyblockGame:currentBenefit")
                  }), (0, tL.jsx)("span", {
                    children: LO.detail.benefit
                  })]
                }), (0, tL.jsx)(ZL, {
                  percent: LO.detail.percent,
                  label: LO.detail.xp
                }), (0, tL.jsx)("p", {
                  children: LO.detail.xp
                }), (0, tL.jsx)("h4", {
                  children: kO("skyblockGame:earnXp")
                }), (0, tL.jsx)("ul", {
                  children: LO.detail.sources.map((OO => (0, tL.jsx)("li", {
                    children: OO
                  }, OO)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var lL = EO(1643),
      TL = EO(7318),
      uL = EO(399);

    function qL(OO) {
      let {
        item: yO
      } = OO;
      return (0, tL.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, tL.jsx)(BL.c, {
          itemName: yO,
          amount: 0
        })
      })
    }

    function xL(OO) {
      let {
        name: yO,
        percent: EO,
        progress: kO
      } = OO;
      return (0, tL.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, tL.jsx)(ZL, {
          percent: EO,
          label: `${(0,uL.kb)(yO)}: ${kO}`
        }), (0, tL.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: kO
        })]
      })
    }

    function NL(OO) {
      let {
        subquests: yO,
        showDescriptions: EO = !1
      } = OO;
      return (0, tL.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: yO.map((OO => {
          const yO = EO && "completed" === OO.status,
            kO = (0, tL.jsxs)("li", {
              className: LL()("SkyblockQuestStep", OO.status, {
                JustFinished: OO.justFinished,
                JustUnlocked: OO.justUnlocked
              }),
              tabIndex: yO ? 0 : void 0,
              children: [null !== OO.iconItem && (0, tL.jsx)(qL, {
                item: OO.iconItem
              }), null === OO.iconItem && (0, tL.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === OO.status ? "\u2713" : "skipped" === OO.status ? "\u2212" : "\u25cb"
              }), (0, tL.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, tL.jsx)("strong", {
                  children: (0, tL.jsx)(TL.c, {
                    text: OO.name
                  })
                }), EO && !yO && (0, tL.jsx)("span", {
                  children: (0, tL.jsx)(TL.c, {
                    text: OO.description
                  })
                }), null !== OO.barPercent && (0, tL.jsx)(xL, {
                  name: OO.name,
                  percent: OO.barPercent,
                  progress: OO.progress
                }), null === OO.barPercent && !yO && (0, tL.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: OO.statusLabel
                })]
              })]
            }, OO.id);
          return yO ? (0, tL.jsx)(lL.g, {
            delayShow: 200,
            tooltipInner: (0, tL.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, tL.jsx)("span", {
                children: (0, tL.jsx)(TL.c, {
                  text: OO.description
                })
              }), (0, tL.jsx)("strong", {
                children: OO.statusLabel
              })]
            }),
            children: kO
          }, OO.id) : kO
        }))
      })
    }

    function IL(OO) {
      let {
        quest: yO,
        select: EO
      } = OO;
      const {
        t: kO
      } = (0, hL.B)(), LO = yO.focusStep;
      return (0, tL.jsxs)(FL.d, {
        className: LL()("SkyblockQuestCard", {
          Selected: yO.selected,
          Tracked: yO.tracked
        }),
        onClick: () => {
          EO(yO.id)
        },
        children: [(0, tL.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, tL.jsx)("strong", {
            children: (0, tL.jsx)(TL.c, {
              text: yO.name
            })
          }), yO.tracked && (0, tL.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: kO("skyblockGame:currentQuest")
          })]
        }), LO && (0, tL.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== LO.iconItem && (0, tL.jsx)(qL, {
            item: LO.iconItem
          }), (0, tL.jsx)(xL, {
            name: LO.name,
            percent: LO.barPercent,
            progress: LO.progress
          })]
        }), (0, tL.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: yO.progress
        })]
      })
    }

    function YL(OO) {
      let {
        controller: yO,
        surface: EO
      } = OO;
      const kO = (0, VL.k)(Py, yO.getSnapshot()),
        {
          t: LO
        } = (0, hL.B)(),
        zO = GL();
      return kO.enabled ? (0, tL.jsxs)(tL.Fragment, {
        children: ["hud" === EO && (0, tL.jsx)(tL.Fragment, {
          children: kO.tracked && (0, tL.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: Cy,
            children: (0, tL.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [kO.trackedStepPulse > 0 && (0, tL.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, kO.trackedStepPulse), (0, tL.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: LO("skyblockGame:currentQuest")
              }), (0, tL.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, tL.jsx)("strong", {
                  children: (0, tL.jsx)(TL.c, {
                    text: kO.tracked.name
                  })
                }), null !== kO.tracked.clock && (0, tL.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: kO.tracked.clock
                })]
              }), (0, tL.jsx)(NL, {
                subquests: kO.tracked.subquests
              })]
            })
          })
        }), "menu" === EO && (0, tL.jsx)(cL.e, {
          show: kO.open,
          close: yO.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, tL.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: zO,
            onKeyDown: fL,
            children: [(0, tL.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, tL.jsx)("div", {
                children: (0, tL.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: LO("skyblockGame:quests")
                })
              }), (0, tL.jsx)(FL.h, {
                padIgnore: !0,
                onClick: yO.dismiss
              })]
            }), (0, tL.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, tL.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, tL.jsx)("h3", {
                  children: LO("skyblockGame:current")
                }), 0 === kO.active.length && (0, tL.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: LO("skyblockGame:noActiveQuests")
                }), kO.active.map((OO => (0, tL.jsx)(IL, {
                  quest: OO,
                  select: yO.select
                }, OO.id))), (0, tL.jsx)("h3", {
                  children: (0, tL.jsxs)("button", {
                    type: "button",
                    className: LL()("SkyblockQuestSectionToggle", {
                      Expanded: kO.completedExpanded
                    }),
                    "aria-expanded": kO.completedExpanded,
                    onClick: yO.toggleCompleted,
                    children: [(0, tL.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), LO("skyblockGame:completed"), (0, tL.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: kO.completed.length
                    })]
                  })
                }), kO.completedExpanded && 0 === kO.completed.length && (0, tL.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: LO("skyblockGame:noCompletedQuests")
                }), kO.completedExpanded && kO.completed.map((OO => (0, tL.jsx)(IL, {
                  quest: OO,
                  select: yO.select
                }, OO.id)))]
              }), kO.detail && (0, tL.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [kO.detail.completed && (0, tL.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: LO("skyblockGame:completedQuest")
                }), (0, tL.jsx)("h3", {
                  children: (0, tL.jsx)(TL.c, {
                    text: kO.detail.name
                  })
                }), (0, tL.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, tL.jsx)(TL.c, {
                    text: kO.detail.description
                  })
                }), (0, tL.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [kO.detail.progress, null !== kO.detail.clock && (0, tL.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: kO.detail.clock
                  })]
                }), (0, tL.jsx)(NL, {
                  subquests: kO.detail.subquests,
                  showDescriptions: !0
                }), kO.detail.tracked && (0, tL.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: kO.detail.trackLabel
                }), !kO.detail.completed && !kO.detail.tracked && (0, tL.jsx)(FL.j, {
                  onClick: yO.trackSelected,
                  disabled: !kO.detail.canTrack,
                  children: kO.detail.trackLabel
                }), kO.detail.canViewDialogue && (0, tL.jsx)(FL.d, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: yO.viewDialogue,
                  children: LO("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var XL = EO(1674),
      aL = EO(4618);

    function CL(OO, yO, EO, kO, LO) {
      const zO = OO => "linear" === LO ? OO : {
          Wz: LO,
          point: OO
        },
        nO = {};
      for (const [dO, BO] of kO)
        for (const [yO, EO] of Object.entries(OO(dO, BO, zO))) nO[yO] ??= {
          timeline: []
        }, nO[yO].timeline.push(EO);
      return {
        Xz: yO,
        loop: EO,
        Cz: nO
      }
    }
    const PL = .547,
      rL = .022,
      WL = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      AL = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function eL(OO, yO, EO) {
      const {
        drop: kO = 0,
        shift: LO = 0,
        torso: zO = 0,
        nod: nO = 0,
        tilt: dO = 0,
        legs: BO = [0, 0],
        arms: HO = 0,
        spread: QO = 0
      } = yO, hO = PL * Math.cos(zO) - rL * Math.sin(zO), VO = PL * Math.sin(zO) + rL * Math.cos(zO), tO = EO([0, -kO, LO]);
      return {
        LowerBody: {
          timeFraction: OO,
          position: tO,
          rotation: EO([0, 0, 0])
        },
        UpperBody: {
          timeFraction: OO,
          position: tO,
          rotation: EO([zO, 0, dO])
        },
        HeadMesh: {
          timeFraction: OO,
          position: EO([0, hO - PL - kO, VO - rL + LO]),
          rotation: EO([zO + nO, 0, dO])
        },
        LegLeftMesh: {
          timeFraction: OO,
          rotation: EO([BO[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: OO,
          rotation: EO([BO[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: OO,
          rotation: EO([HO, 0, QO])
        },
        ArmRightMesh: {
          timeFraction: OO,
          rotation: EO([HO, 0, -QO])
        }
      }
    }

    function SL(OO, yO, EO) {
      return CL(eL, OO, yO, EO, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function ML(OO) {
      return "number" === typeof OO ? [OO, OO] : OO
    }

    function Oz(OO, yO, EO) {
      const {
        rise: kO = 0,
        shift: LO = 0,
        torso: zO = 0,
        twist: nO = 0,
        tilt: dO = 0,
        nod: BO = 0,
        cock: HO = 0,
        arms: QO = 0,
        spread: hO = 0
      } = yO, [VO, tO] = ML(QO), [gO, wO] = ML(hO);
      return {
        TorsoNode: {
          timeFraction: OO,
          position: EO([0, kO, LO]),
          rotation: EO([zO, nO, dO])
        },
        HeadMesh: {
          timeFraction: OO,
          rotation: EO([BO, 0, HO])
        },
        ArmLeftMesh: {
          timeFraction: OO,
          rotation: EO([VO, 0, gO])
        },
        ArmRightMesh: {
          timeFraction: OO,
          rotation: EO([tO, 0, -wO])
        }
      }
    }
    const yz = [1.0625, -1, 0];

    function Ez(OO) {
      return "number" === typeof OO ? [OO, OO] : OO
    }

    function kz(OO, yO, EO) {
      const {
        drop: kO = 0,
        shift: LO = 0,
        torso: zO = 0,
        tilt: nO = 0,
        nod: dO = 0,
        cock: BO = 0,
        legs: HO = [0, 0],
        arms: QO = 0,
        spread: hO = 0
      } = yO, [VO, tO] = Ez(QO), [gO, wO] = Ez(hO), bO = -zO, DO = -nO, [UO, RO, KO] = function(OO, yO) {
        const [EO, kO, LO] = [-yz[0], yz[1], -yz[2]], zO = EO * Math.cos(yO) - kO * Math.sin(yO), nO = EO * Math.sin(yO) + kO * Math.cos(yO);
        return [zO - EO, -(nO * Math.cos(OO) - LO * Math.sin(OO) - kO), nO * Math.sin(OO) + LO * Math.cos(OO) - LO]
      }(bO, DO), cO = EO([0, -kO, LO]);
      return {
        TorsoNode: {
          timeFraction: OO,
          position: EO([UO, RO - kO, KO + LO]),
          rotation: EO([bO, 0, DO])
        },
        HeadMesh: {
          timeFraction: OO,
          rotation: EO([-dO, 0, -BO])
        },
        ArmLeftMesh: {
          timeFraction: OO,
          rotation: EO([-VO, 0, -gO])
        },
        ArmRightMesh: {
          timeFraction: OO,
          rotation: EO([-tO, 0, wO])
        },
        LegLeftMesh: {
          timeFraction: OO,
          position: cO,
          rotation: EO([-HO[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: OO,
          position: cO,
          rotation: EO([-HO[1], 0, 0])
        }
      }
    }
    var Lz = EO(41084),
      zz = EO(44369),
      nz = EO(41077);

    function dz(OO, yO, EO) {
      var kO, LO;
      const zO = function() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return OO + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - OO) * EO
        },
        [nO, dO] = null !== (kO = OO.legs) && void 0 !== kO ? kO : [0, 0],
        [BO, HO] = null !== (LO = yO.legs) && void 0 !== LO ? LO : [0, 0];
      return {
        drop: zO(OO.drop, yO.drop),
        shift: zO(OO.shift, yO.shift),
        torso: zO(OO.torso, yO.torso),
        nod: zO(OO.nod, yO.nod),
        tilt: zO(OO.tilt, yO.tilt),
        legs: [zO(nO, BO), zO(dO, HO)],
        arms: zO(OO.arms, yO.arms),
        spread: zO(OO.spread, yO.spread)
      }
    }
    const Bz = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      Hz = SL(4400, !0, [
        [0, Bz],
        [.16, {
          ...Bz,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, Bz],
        [.44, {
          ...Bz,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, dz(Bz, WL, .7)],
        [.66, dz(Bz, WL, .78)],
        [.74, dz(Bz, AL, .65)],
        [.86, {
          ...Bz,
          drop: .14
        }],
        [1, Bz]
      ], "catmull-rom-spline"),
      Qz = {
        ...Bz,
        drop: .14,
        torso: .3,
        spread: .4
      },
      hz = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      Vz = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      tz = {
        caveGolem: Hz,
        magmaGolem: SL(3600, !0, [
          [0, Qz],
          [.12, {
            ...Qz,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...Qz,
            tilt: -.08
          }],
          [.4, {
            ...Qz,
            tilt: .06,
            drop: .11
          }],
          [.52, dz(Qz, WL, .9)],
          [.62, dz(Qz, AL, .8)],
          [.7, dz(Qz, AL, .45)],
          [.78, dz(Qz, AL, .85)],
          [.9, {
            ...Qz,
            drop: .17
          }],
          [1, Qz]
        ], "catmull-rom-spline"),
        frostWraith: function(OO, yO, EO) {
          return CL(Oz, OO, yO, EO, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, hz],
          [.14, {
            ...hz,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...hz,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...hz,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...hz,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...hz,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...hz,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...hz,
            rise: .16,
            tilt: -.04
          }],
          [1, hz]
        ], "catmull-rom-spline"),
        tikiTerror: function(OO, yO, EO) {
          return CL(kz, OO, yO, EO, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, Vz],
          [.16, {
            ...Vz,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, Vz],
          [.44, {
            ...Vz,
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
            ...Vz,
            drop: .1
          }],
          [1, Vz]
        ], "catmull-rom-spline")
      },
      gz = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      wz = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      bz = Object.fromEntries(Object.entries(tz).map((OO => {
        let [yO, EO] = OO;
        return [yO, (0, nz.e)((0, Lz.c)(EO), yO)]
      })));

    function Dz(OO) {
      const yO = function(OO) {
        var yO;
        const EO = (0, zz.b)(OO).poseRig;
        return null !== (yO = wz[OO]) && void 0 !== yO ? yO : void 0 === EO ? null : gz[EO]
      }(OO);
      return null === yO ? null : bz[yO]
    }

    function Uz(OO) {
      return {
        "--difficulty-colour": OO
      }
    }
    const Rz = (0, GO.lazy)((() => (0, aL.e)(EO.e(276).then((() => EO(67693))), (OO => OO.MobPreview))));

    function Kz(OO) {
      var yO, EO, kO;
      let {
        picker: LO,
        controller: zO
      } = OO;
      const {
        t: nO
      } = (0, hL.B)(), dO = GL(), {
        page: BO
      } = LO;
      return (0, tL.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: dO,
        onKeyDown: OO => {
          "ArrowLeft" === OO.key ? (OO.preventDefault(), OO.stopPropagation(), zO.previous()) : "ArrowRight" === OO.key ? (OO.preventDefault(), OO.stopPropagation(), zO.next()) : fL(OO)
        },
        style: Uz(BO.colour),
        children: [(0, tL.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, tL.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: LO.dungeonName
          }), (0, tL.jsx)(FL.h, {
            padIgnore: !0,
            onClick: zO.dismiss
          })]
        }), (0, tL.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, tL.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, tL.jsx)(FL.d, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !LO.canPrevious,
              onClick: zO.previous,
              children: (0, tL.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, tL.jsx)(XL.c, {
                  name: "angle-up"
                })
              })
            }), (0, tL.jsxs)("div", {
              className: LL()("SkyblockBossPickerBoss", {
                Locked: !BO.unlocked
              }),
              children: [null !== BO.bossMobType && (0, tL.jsx)(GO.Suspense, {
                fallback: (0, tL.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, tL.jsx)(Rz, {
                  className: "SkyblockBossPickerModel",
                  mobType: BO.bossMobType,
                  variation: BO.bossMobVariation,
                  animation: null !== (yO = Dz(BO.bossMobType)) && void 0 !== yO ? yO : void 0
                })
              }), null === BO.bossMobType && (0, tL.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, tL.jsx)(FL.d, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !LO.canNext,
              onClick: zO.next,
              children: (0, tL.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, tL.jsx)(XL.c, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, tL.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, tL.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [BO.beaten && (0, tL.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), BO.label]
            }), (0, tL.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (EO = BO.bossName) && void 0 !== EO ? EO : "???"
            }), (0, tL.jsxs)("span", {
              className: LL()("SkyblockBossPickerRecord", {
                Locked: null !== BO.lockedHint
              }),
              children: [null !== BO.lockedHintHighlight && (0, tL.jsxs)(tL.Fragment, {
                children: [BO.lockedHintHighlight.before, (0, tL.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: Uz(BO.lockedHintHighlight.colour),
                  children: [null !== BO.lockedHintHighlight.icon && (0, tL.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, tL.jsx)(BL.c, {
                      itemName: BO.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), BO.lockedHintHighlight.name]
                }), BO.lockedHintHighlight.after]
              }), null === BO.lockedHintHighlight && (null !== (kO = BO.lockedHint) && void 0 !== kO ? kO : BO.summary)]
            })]
          }), (0, tL.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: LO.pages.map((OO => (0, tL.jsx)("span", {
              className: LL()("SkyblockBossPickerDot", {
                Current: OO.current,
                Locked: !OO.unlocked
              }),
              style: Uz(OO.colour)
            }, OO.difficulty)))
          }), (0, tL.jsx)(FL.o, {
            className: "SkyblockBossPickerFight",
            disabled: !BO.unlocked,
            onClick: zO.enter,
            children: nO("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function cz(OO) {
      let {
        dungeon: yO,
        select: EO
      } = OO;
      return (0, tL.jsxs)(FL.d, {
        className: LL()("SkyblockDungeonCard", {
          Selected: yO.selected
        }),
        onClick: () => {
          EO(yO.id)
        },
        children: [(0, tL.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, tL.jsx)("strong", {
            children: yO.name
          }), (0, tL.jsx)("span", {
            children: yO.beatenSummary
          })]
        }), (0, tL.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: yO.difficulties.map((OO => (0, tL.jsxs)("span", {
            className: LL()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: OO.beaten
            }),
            style: Uz(OO.colour),
            title: OO.summary,
            children: [OO.beaten && (0, tL.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), OO.label]
          }, OO.difficulty)))
        })]
      })
    }

    function Fz(OO) {
      let {
        controller: yO
      } = OO;
      const EO = (0, VL.k)(ey, yO.getSnapshot()),
        {
          t: kO
        } = (0, hL.B)(),
        LO = GL();
      return EO.enabled ? (0, tL.jsxs)(cL.e, {
        show: EO.open,
        close: yO.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [EO.picker && (0, tL.jsx)(Kz, {
          picker: EO.picker,
          controller: yO
        }), !EO.picker && (0, tL.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: LO,
          onKeyDown: fL,
          children: [(0, tL.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, tL.jsxs)("div", {
              children: [(0, tL.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: kO("skyblockGame:dungeons")
              }), (0, tL.jsx)("p", {
                children: kO("skyblockGame:dungeonsIntro")
              })]
            }), (0, tL.jsx)(FL.h, {
              padIgnore: !0,
              onClick: yO.dismiss
            })]
          }), (0, tL.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, tL.jsx)("div", {
              className: "SkyblockDungeonList",
              children: EO.dungeons.map((OO => (0, tL.jsx)(cz, {
                dungeon: OO,
                select: yO.select
              }, OO.id)))
            }), EO.detail && (0, tL.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, tL.jsx)("h3", {
                children: EO.detail.name
              }), (0, tL.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: EO.detail.difficulties.map((OO => (0, tL.jsxs)("li", {
                  className: LL()("SkyblockDungeonRecord", {
                    Beaten: OO.beaten
                  }),
                  children: [(0, tL.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: Uz(OO.colour),
                    children: [OO.beaten && (0, tL.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), OO.label]
                  }), (0, tL.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: OO.summary
                  })]
                }, OO.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function fz(OO) {
      let {
        collection: yO,
        select: EO
      } = OO;
      return (0, tL.jsxs)(FL.d, {
        className: LL()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: yO.selected,
          Locked: yO.locked
        }),
        ariaPressed: yO.selected,
        onClick: () => {
          EO(yO.id)
        },
        children: [(0, tL.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, tL.jsx)(BL.c, {
            itemName: yO.icon,
            amount: 0
          })
        }), (0, tL.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, tL.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, tL.jsx)("strong", {
              children: yO.name
            }), (0, tL.jsx)("span", {
              children: yO.tier
            })]
          }), (0, tL.jsx)(ZL, {
            percent: yO.percent,
            label: `${yO.name}: ${yO.progress}`
          }), (0, tL.jsx)("span", {
            className: "SkyblockSkillXp",
            children: yO.progress
          })]
        })]
      })
    }

    function Gz(OO) {
      let {
        collection: yO
      } = OO;
      const {
        t: EO
      } = (0, hL.B)();
      return (0, tL.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, tL.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, tL.jsx)(BL.c, {
            itemName: yO.icon,
            amount: 0
          })
        }), (0, tL.jsx)("h3", {
          children: yO.name
        }), (0, tL.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: yO.tier
        }), (0, tL.jsx)("p", {
          children: yO.locked ? EO("skyblockGame:collectionLocked") : yO.count
        }), null !== yO.nextReward && (0, tL.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, tL.jsx)("strong", {
            children: EO("skyblockGame:collectionNextReward")
          }), (0, tL.jsx)("span", {
            children: yO.nextReward
          })]
        }), (0, tL.jsx)(ZL, {
          percent: yO.percent,
          label: yO.progress
        }), (0, tL.jsx)("p", {
          children: yO.progress
        })]
      })
    }

    function Zz(OO) {
      let {
        controller: yO
      } = OO;
      const EO = (0, VL.k)(UE, yO.getSnapshot()),
        {
          t: kO
        } = (0, hL.B)(),
        LO = GL();
      return EO.enabled ? (0, tL.jsx)(cL.e, {
        show: EO.open,
        close: yO.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, tL.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: LO,
          onKeyDown: fL,
          children: [(0, tL.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, tL.jsxs)("div", {
              children: [(0, tL.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: kO("skyblockGame:collections")
              }), (0, tL.jsxs)("p", {
                children: [kO("skyblockGame:collectionsIntro"), " ", EO.tiersUnlocked]
              })]
            }), (0, tL.jsx)(FL.h, {
              padIgnore: !0,
              onClick: yO.dismiss
            })]
          }), (0, tL.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: EO.categories.map((OO => (0, tL.jsxs)(FL.d, {
              className: LL()("SkyblockCollectionCategory", {
                Selected: OO.selected
              }),
              ariaPressed: OO.selected,
              padTabSelected: OO.selected,
              onClick: () => {
                yO.selectCategory(OO.id)
              },
              children: [(0, tL.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, tL.jsx)(BL.c, {
                  itemName: OO.icon,
                  amount: 0
                })
              }), (0, tL.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, tL.jsx)("strong", {
                  children: OO.label
                }), (0, tL.jsx)("span", {
                  children: OO.tiers
                })]
              })]
            }, OO.id)))
          }), (0, tL.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, tL.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: EO.collections.map((OO => (0, tL.jsx)(fz, {
                collection: OO,
                select: yO.select
              }, OO.id)))
            }), EO.detail && (0, tL.jsx)(Gz, {
              collection: EO.detail
            })]
          })]
        })
      }) : null
    }
    const vz = ["completed", "active", "available", "locked"],
      Jz = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function pz(OO) {
      let {
        controller: yO
      } = OO;
      const EO = (0, VL.k)(jE, yO.getSnapshot()),
        {
          t: kO
        } = (0, hL.B)(),
        LO = GL();
      return EO.enabled ? (0, tL.jsx)(cL.e, {
        show: EO.open,
        close: yO.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, tL.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: LO,
          onKeyDown: fL,
          children: [(0, tL.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, tL.jsxs)("div", {
              children: [(0, tL.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: kO("skyblockDevQuests:title")
              }), (0, tL.jsx)("p", {
                children: kO("skyblockDevQuests:intro")
              })]
            }), (0, tL.jsx)(FL.h, {
              onClick: yO.dismiss
            })]
          }), (0, tL.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [vz.map((OO => (0, tL.jsx)("span", {
              className: LL()("SkyblockQuestGraphLegendState", OO),
              children: kO(`skyblockDevQuests:state_${OO}`)
            }, OO))), Jz.map((OO => (0, tL.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, tL.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, tL.jsx)("line", {
                  className: LL()("SkyblockQuestGraphEdge", OO),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), kO(`skyblockDevQuests:edge_${OO}`)]
            }, OO)))]
          }), (0, tL.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, tL.jsxs)("div", {
              className: LL()("SkyblockQuestGraphCanvas", {
                Planning: EO.planning
              }),
              style: {
                width: EO.width,
                height: EO.height
              },
              children: [(0, tL.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: EO.width,
                height: EO.height,
                "aria-hidden": "true",
                children: [(0, tL.jsx)("defs", {
                  children: (0, tL.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, tL.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), EO.edges.map((OO => (0, tL.jsx)("path", {
                  className: LL()("SkyblockQuestGraphEdge", OO.kind, {
                    InPlan: OO.inPlan
                  }),
                  d: OO.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, OO.key)))]
              }), EO.nodes.map((OO => (0, tL.jsxs)("button", {
                type: "button",
                className: LL()("SkyblockQuestGraphNode", OO.state, {
                  InPlan: OO.inPlan,
                  Hovered: OO.hovered
                }),
                style: {
                  left: OO.left,
                  top: OO.top,
                  width: 190,
                  height: 52
                },
                title: OO.id,
                onMouseEnter: () => {
                  yO.hover(OO.id)
                },
                onMouseLeave: () => {
                  yO.hover(null)
                },
                onFocus: () => {
                  yO.hover(OO.id)
                },
                onBlur: () => {
                  yO.hover(null)
                },
                onClick: () => {
                  yO.jump(OO.id)
                },
                children: [(0, tL.jsx)("strong", {
                  children: OO.name
                }), (0, tL.jsx)("span", {
                  children: OO.detail
                })]
              }, OO.id)))]
            })
          })]
        })
      }) : null
    }
    const mz = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      jz = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${aE}ms`,
        "--forge-duration": "2150ms"
      },
      sz = Array.from({
        length: 18
      }, ((OO, yO) => ({
        "--ember-left": `${(4+92*(.618034*yO%1)).toFixed(1)}%`,
        "--ember-size": 3 + yO % 3 * 2 + "px",
        "--ember-drift": 14 * (yO % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*yO%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*yO%8).toFixed(2)}s`
      })));

    function oz(OO) {
      if (OO.style.removeProperty("--part-size"), null === OO.parentElement || "wrap" === getComputedStyle(OO.parentElement).flexWrap) return;
      const yO = [...OO.children],
        EO = getComputedStyle(OO),
        kO = parseFloat(EO.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        LO = (OO.clientHeight - parseFloat(EO.rowGap) * (yO.length - 1)) / yO.length,
        zO = yO.map((OO => {
          const yO = getComputedStyle(OO),
            EO = OO.querySelector("h3"),
            zO = OO.querySelector(".SkyblockForgeParts");
          if (null === EO || null === zO) return kO;
          const nO = LO - parseFloat(yO.paddingTop) - parseFloat(yO.paddingBottom) - EO.offsetHeight - parseFloat(getComputedStyle(EO).marginBottom),
            dO = parseFloat(getComputedStyle(zO).columnGap),
            BO = zO.children.length;
          let HO = 0;
          for (let kO = 1; kO <= BO; kO++) {
            const OO = Math.ceil(BO / kO);
            HO = Math.max(HO, Math.min((zO.clientWidth - dO * (kO - 1)) / kO, (nO - dO * (OO - 1)) / OO))
          }
          return HO
        }));
      OO.style.setProperty("--part-size", `${Math.floor(Math.max(kO,Math.min(...zO)))}px`)
    }

    function iz(OO) {
      var yO, EO, kO, LO, zO;
      let {
        controller: nO
      } = OO;
      const dO = (0, VL.k)(SE, nO.getSnapshot()),
        {
          t: BO
        } = (0, hL.B)(),
        HO = GL(),
        QO = function() {
          const OO = (0, GO.useRef)(null),
            yO = (0, GO.useRef)(null);
          return (0, GO.useLayoutEffect)((() => {
            null !== OO.current && oz(OO.current)
          })), (0, GO.useCallback)((EO => {
            var kO;
            null === (kO = yO.current) || void 0 === kO || kO.disconnect(), yO.current = null, OO.current = EO, null !== EO && (yO.current = new ResizeObserver((() => {
              oz(EO)
            })), yO.current.observe(EO))
          }), [])
        }(),
        hO = function(OO) {
          const yO = (0, GO.useRef)(null);
          return (0, GO.useLayoutEffect)((() => {
            const OO = yO.current;
            if (null !== OO) {
              OO.style.removeProperty("font-size");
              for (let yO = 1.7; yO > 1.1 && OO.scrollWidth > OO.clientWidth; yO -= .1) OO.style.fontSize = yO - .1 + "rem"
            }
          }), [OO]), (0, GO.useCallback)((OO => {
            yO.current = OO
          }), [])
        }(null === (yO = dO.preview) || void 0 === yO ? void 0 : yO.name),
        tO = (0, GO.useRef)(null),
        gO = (0, GO.useRef)({}),
        wO = dO.forging,
        bO = null !== (EO = null === wO || void 0 === wO ? void 0 : wO.preview.tier) && void 0 !== EO ? EO : 0,
        DO = null !== (kO = null === wO || void 0 === wO ? void 0 : wO.preview.named) && void 0 !== kO && kO,
        UO = (0, GO.useMemo)((() => {
          return null === wO ? null : {
            flames: (OO = bO, yO = DO, Array.from({
              length: 26 + 6 * OO + (yO ? 20 : 0)
            }, ((OO, yO) => {
              const EO = yO < 6,
                kO = Math.random() * Math.PI * 2,
                LO = EO ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                zO = Math.cos(kO) * LO,
                nO = Math.sin(kO) * LO - 2 - 3 * Math.random(),
                dO = Math.random(),
                [BO, HO, QO] = EO ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : dO < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : dO < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [dO < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": BO,
                "--x0": `${(.15*zO).toFixed(2)}rem`,
                "--y0": `${(.15*nO).toFixed(2)}rem`,
                "--x": `${zO.toFixed(2)}rem`,
                "--y": `${nO.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${HO.toFixed(2)}rem`,
                "--duration": `${Math.round(QO)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: rE(bO, DO)
          };
          var OO, yO
        }), [null === wO || void 0 === wO ? void 0 : wO.id]);
      if (!dO.enabled) return null;
      const RO = dO.preview,
        KO = dO.arriving,
        cO = null !== KO && !KO.sameSword,
        FO = null !== RO && (0, tL.jsx)(BL.c, {
          itemName: RO.baseSword,
          amount: 0,
          enchantmentTier: RO.enchantmentTier
        });
      return (0, tL.jsx)(cL.e, {
        show: dO.open,
        close: nO.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, tL.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: HO,
          onKeyDown: fL,
          children: [(0, tL.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: sz.map(((OO, yO) => (0, tL.jsx)("span", {
              style: OO
            }, yO)))
          }), (0, tL.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, tL.jsxs)("div", {
              children: [(0, tL.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: BO("skyblockGame:forgeTitle")
              }), (0, tL.jsx)("p", {
                children: BO("skyblockGame:forgeIntro")
              })]
            }), (0, tL.jsx)(FL.h, {
              onClick: nO.dismiss
            })]
          }), (0, tL.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, tL.jsx)("div", {
              ref: QO,
              className: LL()("SkyblockForgeSlots", {
                Locked: null !== wO
              }),
              children: dO.slots.map((OO => (0, tL.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, tL.jsx)("h3", {
                  children: OO.label
                }), (0, tL.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: OO.parts.map((yO => (0, tL.jsx)("button", {
                    type: "button",
                    className: LL()("SkyblockForgePart", {
                      Selected: yO.selected,
                      Missing: yO.placeholder
                    }),
                    disabled: yO.placeholder,
                    title: yO.placeholder ? BO("skyblockGame:forgePickParts") : yO.itemName,
                    "aria-pressed": yO.selected,
                    onClick: () => {
                      nO.select(OO.kind, yO.material)
                    },
                    children: (0, tL.jsx)(BL.c, {
                      itemName: yO.itemName,
                      amount: yO.owned
                    })
                  }, yO.material)))
                })]
              }, OO.kind)))
            }), (0, tL.jsxs)("div", {
              className: LL()("SkyblockForgeAnvil", {
                Named: null === RO || void 0 === RO ? void 0 : RO.named
              }),
              style: {
                "--tier": null === RO ? "transparent" : VO.cb[RO.enchantmentTier]
              },
              children: [(0, tL.jsxs)("div", {
                className: LL()("SkyblockForgeAltar", {
                  Forging: null !== wO
                }),
                style: null === wO ? void 0 : jz,
                children: [(0, tL.jsxs)("div", {
                  className: LL()("SkyblockForgeMount", {
                    Arrive: null !== KO
                  }),
                  children: [null === RO && (0, tL.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, tL.jsx)(BL.c, {
                      itemName: dO.unformedSword,
                      amount: 0
                    })
                  }), null !== RO && (0, tL.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== RO && null === wO && (0, tL.jsx)("div", {
                    ref: tO,
                    className: "SkyblockForgeFloat",
                    children: (0, tL.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: FO
                    })
                  }), null !== RO && (0, tL.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: PE.map(((OO, yO) => (0, tL.jsx)("span", {
                      className: LL()({
                        Rune: "" !== OO.rune
                      }),
                      style: OO.style,
                      children: OO.rune
                    }, yO)))
                  }), null !== wO && null !== UO && (0, tL.jsxs)(tL.Fragment, {
                    children: [(0, tL.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, tL.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: UO.flames.map(((OO, yO) => (0, tL.jsx)("span", {
                        style: OO
                      }, yO)))
                    }), (0, tL.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: gO.current,
                      children: (0, tL.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: FO
                      })
                    }), (0, tL.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, tL.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (bO >= 4 || DO) && (0, tL.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, tL.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: UO.sparks.map(((OO, yO) => (0, tL.jsx)("span", {
                        style: OO
                      }, yO)))
                    }), (0, tL.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, tL.jsx)("p", {
                  className: LL()("SkyblockForgeStatus", null === (LO = dO.status) || void 0 === LO ? void 0 : LO.tone),
                  children: null === (zO = dO.status) || void 0 === zO ? void 0 : zO.text
                })]
              }), null === RO && (0, tL.jsx)("p", {
                className: LL()("SkyblockForgeName Waiting", {
                  ArriveText: cO
                }),
                children: BO(dO.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== RO && (0, tL.jsx)("h3", {
                ref: hO,
                className: LL()("SkyblockForgeName", {
                  ArriveText: cO
                }),
                title: RO.name,
                children: RO.name
              }), (null === RO || void 0 === RO ? void 0 : RO.named) && (0, tL.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: BO("skyblockGame:forgeSecret")
              }), (0, tL.jsxs)(FL.o, {
                className: "SkyblockForgeButton",
                disabled: !dO.canForge,
                title: null === RO ? void 0 : BO("skyblockGame:forgeCoalOwned", {
                  owned: String(dO.coalOwned)
                }),
                onClick: () => {
                  gO.current = function(OO) {
                    const yO = null === OO ? "none" : getComputedStyle(OO).transform,
                      EO = new DOMMatrixReadOnly("none" === yO ? void 0 : yO);
                    return {
                      "--settle-y": `${EO.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(EO.b,EO.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(tO.current), eE(), nO.forge(!(0, oy.b)())
                },
                children: [BO("skyblockGame:forgeButton"), null !== RO && (0, tL.jsxs)("span", {
                  className: LL()("SkyblockForgeCost", {
                    Short: RO.coalShort
                  }),
                  children: [(0, tL.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, tL.jsx)(BL.c, {
                      itemName: TE.d,
                      amount: 0
                    })
                  }), RO.coalCost]
                })]
              })]
            }), (0, tL.jsxs)("div", {
              className: LL()("SkyblockForgeDetails", {
                Named: null === RO || void 0 === RO ? void 0 : RO.named
              }),
              children: [(0, tL.jsx)("p", {
                className: LL()("SkyblockForgeLore", {
                  ArriveText: cO
                }),
                title: null === RO || void 0 === RO ? void 0 : RO.lore,
                children: null === RO || void 0 === RO ? void 0 : RO.lore
              }), (0, tL.jsxs)("dl", {
                className: LL()("SkyblockForgeStats", {
                  ArriveText: cO
                }),
                children: [null === RO && mz.map((OO => (0, tL.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, tL.jsx)("dt", {
                    children: BO(OO)
                  }), (0, tL.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, OO))), null === RO || void 0 === RO ? void 0 : RO.stats.map((OO => (0, tL.jsxs)("div", {
                  className: LL()("SkyblockForgeStat", {
                    Better: OO.better
                  }),
                  children: [(0, tL.jsx)("dt", {
                    children: OO.label
                  }), (0, tL.jsx)("dd", {
                    children: OO.value
                  })]
                }, OO.label)))]
              }), (0, tL.jsx)("ul", {
                className: LL()("SkyblockForgeEffects", {
                  ArriveText: cO
                }),
                children: null === RO || void 0 === RO ? void 0 : RO.effects.map((OO => (0, tL.jsx)("li", {
                  children: OO
                }, OO)))
              })]
            })]
          })]
        })
      })
    }
    var lz = EO(65641);

    function Tz(OO) {
      let {
        itemName: yO,
        amount: EO,
        owned: kO
      } = OO;
      return (0, tL.jsxs)("span", {
        className: LL()("SmugglerPackPrice", {
          Short: EO > kO
        }),
        children: [(0, tL.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, tL.jsx)(BL.c, {
            itemName: yO,
            amount: 0
          })
        }), (0, tL.jsx)("span", {
          children: (0, QL.c)(EO)
        })]
      })
    }

    function uz(OO, yO) {
      return yO.justBought ? OO.justBought : yO.soldOut ? OO.soldOut : OO.buy
    }

    function qz(OO) {
      let {
        keys: yO,
        deal: EO,
        pending: kO,
        boughtCount: LO,
        onBuy: zO
      } = OO;
      const {
        t: nO
      } = (0, hL.B)(), dO = function(OO) {
        return OO.prices.every((OO => {
          let {
            amount: yO,
            owned: EO
          } = OO;
          return yO <= EO
        }))
      }(EO);
      return (0, tL.jsxs)("div", {
        className: LL()("SmugglerPackPocket", {
          Bought: EO.justBought,
          Unaffordable: !dO,
          SoldOut: EO.soldOut && !EO.justBought
        }),
        children: [(0, tL.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, tL.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, tL.jsx)(BL.c, {
            itemName: EO.itemName,
            amount: 0,
            enchantmentTier: EO.enchantmentTier
          }), EO.amount > 1 && (0, tL.jsx)("span", {
            className: "SmugglerPackAmount",
            children: nO(yO.amount, {
              amount: EO.amount
            })
          })]
        }), (0, tL.jsx)("h3", {
          children: EO.displayName
        }), (0, tL.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, tL.jsx)("div", {
            className: "SmugglerPackPrices",
            children: EO.prices.map((OO => (0, tL.jsx)(Tz, {
              ...OO
            }, OO.itemName)))
          }), (0, tL.jsx)(FL.d, {
            className: "SmugglerPackBuy",
            disabled: EO.soldOut || !dO || kO,
            onClick: () => {
              zO(EO.slot)
            },
            children: nO(uz(yO, EO))
          })]
        })]
      }, EO.justBought ? LO : 0)
    }

    function xz(OO) {
      let {
        keys: yO,
        open: EO,
        onDismiss: kO,
        wallet: LO,
        deals: zO,
        rotatesAtMs: nO,
        status: dO,
        pending: BO,
        boughtCount: HO,
        onBuy: QO,
        panelRef: hO,
        onKeyDown: VO
      } = OO;
      const {
        t: tO
      } = (0, hL.B)(), gO = (0, lz.c)(yO, nO, EO);
      return (0, tL.jsx)(cL.e, {
        show: EO,
        close: kO,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, tL.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: hO,
          onKeyDown: VO,
          children: [(0, tL.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, tL.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, tL.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, tL.jsxs)("div", {
              children: [(0, tL.jsx)("h2", {
                id: "smugglerPackTitle",
                children: tO(yO.title)
              }), (0, tL.jsx)("p", {
                children: tO(yO.intro)
              })]
            }), (0, tL.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, tL.jsx)("div", {
                className: "SmugglerPackWallet",
                children: LO.map((OO => {
                  let {
                    itemName: yO,
                    amount: EO
                  } = OO;
                  return (0, tL.jsx)(Tz, {
                    itemName: yO,
                    amount: EO,
                    owned: EO
                  }, yO)
                }))
              }), (0, tL.jsx)(FL.h, {
                onClick: kO
              })]
            })]
          }), (0, tL.jsx)("div", {
            className: "SmugglerPackPockets",
            children: zO.map((OO => (0, tL.jsx)(qz, {
              keys: yO,
              deal: OO,
              pending: BO,
              boughtCount: HO,
              onBuy: QO
            }, OO.slot)))
          }), (0, tL.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, tL.jsx)("span", {
              className: "SmugglerPackRotates",
              children: gO
            }), null !== dO && (0, tL.jsx)("span", {
              className: LL()("SmugglerPackStatus", dO.tone),
              children: dO.text
            })]
          })]
        })
      })
    }
    const Nz = "Doom Rivet",
      Iz = "Doom Crest",
      Yz = {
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

    function Xz(OO) {
      let {
        controller: yO
      } = OO;
      const EO = (0, VL.k)(yk, yO.getSnapshot()),
        kO = GL();
      return EO.enabled ? (0, tL.jsx)(xz, {
        keys: Yz,
        open: EO.open,
        onDismiss: yO.dismiss,
        wallet: [{
          itemName: Nz,
          amount: EO.rivetsOwned
        }, {
          itemName: Iz,
          amount: EO.crestsOwned
        }],
        deals: EO.deals.map((OO => ({
          ...OO,
          prices: [{
            itemName: Nz,
            amount: OO.rivets,
            owned: EO.rivetsOwned
          }, {
            itemName: Iz,
            amount: OO.crests,
            owned: EO.crestsOwned
          }].filter((OO => {
            let {
              amount: yO
            } = OO;
            return yO > 0
          }))
        }))),
        rotatesAtMs: EO.rotatesAtMs,
        status: EO.status,
        pending: EO.pending,
        boughtCount: EO.boughtCount,
        onBuy: yO.buy,
        panelRef: kO,
        onKeyDown: fL
      }) : null
    }

    function az(OO) {
      let {
        phase: yO,
        className: EO
      } = OO;
      return (0, tL.jsx)("span", {
        className: LL()("SkyblockMoon", `Moon-${yO}`, EO),
        "aria-hidden": "true"
      })
    }

    function Cz(OO) {
      let {
        controller: yO
      } = OO;
      const EO = (0, VL.k)(Lk, yO.getSnapshot()),
        {
          t: kO
        } = (0, hL.B)();
      return EO.enabled ? (0, tL.jsx)(nL.d, {
        placement: "statBars",
        children: (0, tL.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: LL()("SkyblockPassageChip", EO.open && "Open"),
          "aria-label": kO("skyblockGame:passageChipLabel", {
            phase: EO.phaseName
          }),
          title: kO("skyblockGame:passageChipLabel", {
            phase: EO.phaseName
          }),
          onMouseDown: OO => {
            OO.preventDefault()
          },
          onClick: yO.toggle,
          children: (0, tL.jsx)(az, {
            phase: EO.phase
          }, EO.phase)
        })
      }) : null
    }

    function Pz(OO) {
      let {
        fish: yO
      } = OO;
      return (0, tL.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, tL.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, tL.jsx)(BL.c, {
            itemName: yO.itemName,
            amount: 0
          })
        }), (0, tL.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, tL.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: yO.displayName
          }), (0, tL.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: yO.where
          })]
        })]
      })
    }

    function rz(OO) {
      let {
        controller: yO
      } = OO;
      const EO = (0, VL.k)(Lk, yO.getSnapshot()),
        {
          t: kO
        } = (0, hL.B)(),
        LO = GL();
      return EO.enabled ? (0, tL.jsx)(cL.e, {
        show: EO.open,
        close: yO.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, tL.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: LO,
          onKeyDown: fL,
          children: [(0, tL.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, tL.jsx)(az, {
              phase: EO.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, tL.jsxs)("div", {
              children: [(0, tL.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: kO("skyblockGame:passageTitle")
              }), (0, tL.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: EO.phaseName
              })]
            }), (0, tL.jsx)(FL.h, {
              padIgnore: !0,
              onClick: yO.dismiss
            })]
          }), (0, tL.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: kO("skyblockGame:passageIntro")
          }), (0, tL.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, tL.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, tL.jsx)("h3", {
                children: kO("skyblockGame:passageVisiting")
              }), (0, tL.jsx)("ul", {
                className: "SkyblockPassageList",
                children: EO.visitors.map((OO => (0, tL.jsx)(Pz, {
                  fish: OO
                }, OO.itemName)))
              })]
            }), (0, tL.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== EO.resting && (0, tL.jsxs)(tL.Fragment, {
                children: [(0, tL.jsx)("h3", {
                  children: kO("skyblockGame:passageResting")
                }), (0, tL.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, tL.jsx)(Pz, {
                    fish: EO.resting
                  })
                })]
              }), (0, tL.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, tL.jsx)(az, {
                  phase: EO.nextPhase
                }), (0, tL.jsx)("span", {
                  children: EO.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function Wz() {
      return (0, tL.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((OO => (0, tL.jsx)("i", {
          style: {
            "--sparkle-index": OO
          }
        }, OO)))
      })
    }

    function Az(OO) {
      var yO;
      let {
        charm: EO,
        view: kO,
        controller: LO
      } = OO;
      const {
        t: zO
      } = (0, hL.B)(), nO = kO.shop, dO = (null === (yO = kO.sparkle) || void 0 === yO ? void 0 : yO.id) === EO.id;
      return (0, tL.jsxs)("li", {
        className: LL()("SkyblockLampLightCharm", EO.owned && "Owned", EO.socketed && "Socketed"),
        children: [dO && (0, tL.jsx)(Wz, {}, kO.sparkle.count), (0, tL.jsx)("h4", {
          children: EO.name
        }), (0, tL.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: EO.effect
        }), (0, tL.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: EO.lines.map((OO => (0, tL.jsxs)("li", {
            className: LL()("SkyblockLampLightOddsLine", "better" === OO.tone ? "Better" : "worse" === OO.tone ? "Worse" : "Same"),
            children: [(0, tL.jsx)("span", {
              className: "Before",
              children: OO.before
            }), (0, tL.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, tL.jsx)("span", {
              className: "After",
              children: OO.after
            })]
          }, OO.label)))
        }), (0, tL.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: EO.owned ? EO.socketed ? (0, tL.jsxs)(tL.Fragment, {
            children: [(0, tL.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: zO("skyblockGame:lampLightSocketed")
            }), (0, tL.jsx)(FL.X, {
              disabled: !kO.canCommand,
              ariaLabel: zO("skyblockGame:lampLightRemoveLabel", {
                charm: EO.name
              }),
              onClick: () => {
                LO.socket(null)
              },
              children: zO("skyblockGame:lampLightRemove")
            })]
          }) : (0, tL.jsx)(FL.d, {
            disabled: !kO.canCommand || !nO.heldRod,
            ariaLabel: zO("skyblockGame:lampLightSocketLabel", {
              charm: EO.name
            }),
            onClick: () => {
              LO.socket(EO.id)
            },
            children: zO("skyblockGame:lampLightSocket")
          }) : (0, tL.jsx)(FL.d, {
            disabled: !kO.canCommand || !EO.affordable,
            ariaLabel: zO("skyblockGame:lampLightBuyLabel", {
              item: EO.name,
              cost: EO.cost
            }),
            onClick: () => {
              LO.buy(EO.id)
            },
            children: EO.cost
          })
        })]
      })
    }

    function ez(OO) {
      var yO;
      let {
        tint: EO,
        view: kO,
        controller: LO
      } = OO;
      const {
        t: zO
      } = (0, hL.B)();
      return (0, tL.jsxs)("li", {
        className: LL()("SkyblockLampLightTint", EO.wearing && "Wearing"),
        style: {
          "--tint-colour": EO.colour
        },
        children: [(null === (yO = kO.sparkle) || void 0 === yO ? void 0 : yO.id) === EO.id && (0, tL.jsx)(Wz, {}, kO.sparkle.count), (0, tL.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, tL.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: EO.name
        }), EO.wearing ? (0, tL.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: zO("skyblockGame:lampLightWearing")
        }) : (0, tL.jsx)(FL.d, {
          disabled: !kO.canCommand || !EO.owned && !EO.affordable,
          ariaLabel: EO.owned ? zO("skyblockGame:lampLightWearLabel", {
            tint: EO.name
          }) : zO("skyblockGame:lampLightBuyLabel", {
            item: EO.name,
            cost: EO.cost
          }),
          onClick: () => {
            EO.owned ? LO.wearTint(EO.id) : LO.buy(EO.id)
          },
          children: EO.owned ? zO("skyblockGame:lampLightWear") : EO.cost
        })]
      })
    }

    function Sz(OO) {
      let {
        controller: yO
      } = OO;
      const EO = (0, VL.k)(Dk, yO.getSnapshot()),
        {
          t: kO
        } = (0, hL.B)(),
        LO = EO.shop;
      return (0, tL.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, tL.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, tL.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: EO.balance
          }), (0, tL.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": EO.releasing,
            className: LL()("SkyblockLampLightSwitch", EO.releasing && "On"),
            disabled: EO.releasing ? "ready" !== EO.status : !EO.canCommand,
            onClick: () => {
              yO.setRelease(!EO.releasing)
            },
            children: [(0, tL.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, tL.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), kO("skyblockGame:lampLightRelease")]
          }), (0, tL.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: kO("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== EO.notice && (0, tL.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: EO.notice
        }), null !== LO && (0, tL.jsxs)(tL.Fragment, {
          children: [(0, tL.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, tL.jsx)("h3", {
              children: kO("skyblockGame:lampLightCharms")
            }), (0, tL.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: LO.oddsFor
            }), (0, tL.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((OO => (0, tL.jsx)("button", {
                type: "button",
                "aria-pressed": EO.situation === OO,
                className: LL()("SkyblockLampLightSituation", EO.situation === OO && "Selected"),
                onClick: () => {
                  yO.setSituation(OO)
                },
                children: kO("open" === OO ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, OO)))
            })]
          }), !LO.heldRod && (0, tL.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: kO("skyblockGame:lampLightHoldRod")
          }), (0, tL.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: LO.charms.map((OO => (0, tL.jsx)(Az, {
              charm: OO,
              view: EO,
              controller: yO
            }, OO.id)))
          }), (0, tL.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, tL.jsx)("h3", {
              children: kO("skyblockGame:lampLightTints")
            })
          }), (0, tL.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, tL.jsxs)("li", {
              className: LL()("SkyblockLampLightTint", "Islands", LO.wearingIslandColours && "Wearing"),
              children: [(0, tL.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, tL.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: kO("skyblockGame:lampLightIslandColours")
              }), LO.wearingIslandColours ? (0, tL.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: kO("skyblockGame:lampLightWearing")
              }) : (0, tL.jsx)(FL.d, {
                disabled: !EO.canCommand,
                ariaLabel: kO("skyblockGame:lampLightWearLabel", {
                  tint: kO("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  yO.wearTint(null)
                },
                children: kO("skyblockGame:lampLightWear")
              })]
            }), LO.tints.map((OO => (0, tL.jsx)(ez, {
              tint: OO,
              view: EO,
              controller: yO
            }, OO.id)))]
          })]
        })]
      })
    }

    function Mz(OO) {
      let {
        controller: yO
      } = OO;
      const EO = (0, VL.k)(Dk, yO.getSnapshot()),
        {
          t: kO
        } = (0, hL.B)();
      return EO.releasing ? (0, tL.jsx)(nL.d, {
        children: (0, tL.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            yO.setRelease(!1)
          },
          children: [(0, tL.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, tL.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [kO("skyblockGame:lampLightReleasing"), " \xb7 ", EO.balance]
          }), (0, tL.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: kO("skyblockGame:lampLightKeepCatches")
          }), null !== EO.gained && (0, tL.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: EO.gained.text
          }, EO.gained.count)]
        })
      }) : null
    }

    function On(OO) {
      let {
        island: yO,
        view: EO,
        aim: kO
      } = OO;
      const {
        t: LO
      } = (0, hL.B)(), zO = yO.featuredFish;
      return (0, tL.jsxs)("li", {
        className: LL()("SkyblockKeepersChairIsland", `Island-${yO.id}`, yO.favoured && "Aimed", !yO.relit && "Dark"),
        children: [(0, tL.jsx)("h3", {
          children: yO.name
        }), yO.relit && null !== zO ? (0, tL.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, tL.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: LO("skyblockGame:keepersChairTideNotice")
          }), (0, tL.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, tL.jsx)(BL.c, {
              itemName: zO.itemName,
              amount: 0
            })
          }), (0, tL.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: zO.displayName
          })]
        }) : (0, tL.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, tL.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: LO("skyblockGame:keepersChairDark")
          })
        }), yO.relit && (yO.favoured ? (0, tL.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: LO("skyblockGame:keepersChairAimed")
        }) : (0, tL.jsx)(FL.d, {
          className: "SkyblockKeepersChairAim",
          disabled: !EO.canAim,
          ariaLabel: LO("skyblockGame:keepersChairAimLabel", {
            island: yO.name
          }),
          onClick: () => {
            kO(yO.id)
          },
          children: LO("skyblockGame:keepersChairAim")
        }))]
      }, yO.favoured ? EO.aimedCount : 0)
    }

    function yn(OO) {
      let {
        controller: yO,
        lampLight: EO
      } = OO;
      const kO = (0, VL.k)(Hk, yO.getSnapshot()),
        LO = (0, VL.k)(Dk, EO.getSnapshot()),
        [zO, nO] = (0, GO.useState)("lamp"),
        {
          t: dO
        } = (0, hL.B)(),
        BO = GL();
      if (!kO.enabled) return null;
      const HO = "light" === zO && LO.enabled;
      return (0, tL.jsx)(cL.e, {
        show: kO.open,
        close: yO.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, tL.jsxs)("section", {
          className: LL()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", HO && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: BO,
          onKeyDown: fL,
          children: [(0, tL.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, tL.jsxs)("div", {
              children: [(0, tL.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: dO("skyblockGame:keepersChairTitle")
              }), (0, tL.jsx)("p", {
                children: dO(HO ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, tL.jsx)(FL.h, {
              padIgnore: !0,
              ariaLabel: dO("skyblockGame:keepersChairClose"),
              onClick: yO.dismiss
            })]
          }), LO.enabled && (0, tL.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((OO => (0, tL.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === OO === HO,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === OO === HO ? "true" : void 0,
              className: LL()("SkyblockKeepersChairTab", "light" === OO === HO && "Selected"),
              onClick: () => {
                nO(OO)
              },
              children: [dO("lamp" === OO ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === OO && (0, tL.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: LO.balance
              })]
            }, OO)))
          }), HO ? (0, tL.jsx)(Sz, {
            controller: EO
          }) : (0, tL.jsx)(En, {
            view: kO,
            controller: yO
          })]
        })
      })
    }

    function En(OO) {
      let {
        view: yO,
        controller: EO
      } = OO;
      const {
        t: kO
      } = (0, hL.B)();
      return (0, tL.jsxs)(tL.Fragment, {
        children: [(0, tL.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: yO.islands.map((OO => (0, tL.jsx)(On, {
            island: OO,
            view: yO,
            aim: EO.aim
          }, OO.id)))
        }), null !== yO.almanac && (0, tL.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, tL.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: kO("skyblockGame:passageTitle")
          }), (0, tL.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, tL.jsx)(az, {
              phase: yO.almanac.phase
            }), yO.almanac.phaseName]
          }), (0, tL.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, tL.jsx)(az, {
              phase: yO.almanac.nextPhase
            }), yO.almanac.next]
          })]
        }), (0, tL.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, tL.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: kO("skyblockGame:keepersChairFavour")
          }), yO.aimed && (0, tL.jsx)(FL.X, {
            className: "SkyblockKeepersChairRest",
            disabled: !yO.canAim,
            onClick: () => {
              EO.aim(null)
            },
            children: kO("skyblockGame:keepersChairRest")
          })]
        }), null !== yO.status && (0, tL.jsx)("p", {
          className: LL()("SkyblockKeepersChairStatus", "refused" === yO.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: yO.status.text
        })]
      })
    }

    function kn(OO) {
      let {
        controller: yO
      } = OO;
      const {
        t: EO
      } = (0, hL.B)(), kO = (0, VL.k)(hk, yO.getSnapshot());
      if (!kO.enabled) return null;
      const LO = kO.freshCount > 0 ? EO("skyblockGame:reachLogOpenNews", {
        count: kO.freshCount
      }) : EO("skyblockGame:reachLogOpen");
      return (0, tL.jsx)(nL.d, {
        placement: "statBars",
        children: (0, tL.jsxs)("button", {
          type: "button",
          className: LL()("SkyblockReachLogButton", kO.freshCount > 0 && "HasNews", kO.pending && "Pending"),
          "aria-label": LO,
          title: LO,
          onClick: yO.ask,
          children: [kO.news && (0, tL.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${kO.newsToken}`), (0, tL.jsx)("span", {
            className: LL()("SkyblockReachLogIcon", kO.news && "Jump"),
            "aria-hidden": "true",
            children: (0, tL.jsx)(BL.c, {
              itemName: tk,
              amount: 0
            })
          }, `icon:${kO.newsToken}`), kO.freshCount > 0 && (0, tL.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: kO.freshCount
          })]
        })
      })
    }

    function Ln(OO) {
      let {
        gift: yO
      } = OO;
      return (0, tL.jsx)("li", {
        className: LL()("SkyblockRegularsGift", yO.given && "Given"),
        children: yO.text
      })
    }

    function zn(OO) {
      let {
        regular: yO
      } = OO;
      const {
        t: EO
      } = (0, hL.B)();
      return (0, tL.jsxs)("li", {
        className: LL()("SkyblockRegularsCard", yO.tagged ? "Tagged" : "Untagged", yO.resting && "Resting"),
        children: [(0, tL.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, tL.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: yO.fishName,
            children: (0, tL.jsx)(BL.c, {
              itemName: yO.itemName,
              amount: 0
            })
          }), (0, tL.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, tL.jsx)("h3", {
              children: yO.name
            }), (0, tL.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: yO.fishName
            })]
          })]
        }), (0, tL.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: yO.line
        }), (0, tL.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, tL.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: yO.size
          }), yO.tagged && (0, tL.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: yO.resting ? EO("skyblockGame:regularsResting") : yO.meetings
          })]
        }), (0, tL.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: yO.chance
        }), (0, tL.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: yO.gifts.map((OO => (0, tL.jsx)(Ln, {
            gift: OO
          }, OO.text)))
        }), yO.history.length > 0 && (0, tL.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: yO.history.map(((OO, yO) => (0, tL.jsx)("li", {
            children: OO
          }, yO)))
        })]
      })
    }

    function nn(OO) {
      let {
        controller: yO,
        island: EO
      } = OO;
      const {
        t: kO
      } = (0, hL.B)(), LO = (0, VL.k)(uk, yO.getSnapshot()), zO = LO.islands.find((OO => OO.id === EO));
      if (!LO.enabled || void 0 === zO) return null;
      const nO = kO("skyblockGame:regularsOpen");
      return (0, tL.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": nO,
        title: nO,
        onClick: () => {
          yO.openIsland(EO)
        },
        children: [(0, tL.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: kO("skyblockGame:regularsTitle")
        }), zO.regulars.map((OO => (0, tL.jsx)("span", {
          className: LL()("SkyblockRegularsStripIcon", OO.tagged && "Tagged"),
          title: OO.name,
          children: (0, tL.jsx)(BL.c, {
            itemName: OO.itemName,
            amount: 0
          })
        }, OO.id)))]
      })
    }

    function dn(OO) {
      var yO;
      let {
        controller: EO
      } = OO;
      const kO = (0, VL.k)(uk, EO.getSnapshot()),
        {
          t: LO
        } = (0, hL.B)(),
        zO = GL();
      if (!kO.enabled) return null;
      const nO = null !== (yO = kO.islands.find((OO => OO.id === kO.selected))) && void 0 !== yO ? yO : null;
      return (0, tL.jsx)(cL.e, {
        show: kO.open,
        close: EO.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, tL.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: zO,
          onKeyDown: fL,
          children: [(0, tL.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, tL.jsxs)("div", {
              children: [(0, tL.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: LO("skyblockGame:regularsTitle")
              }), (0, tL.jsx)("p", {
                children: LO("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, tL.jsx)(FL.h, {
              padIgnore: !0,
              onClick: EO.dismiss
            })]
          }), (0, tL.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: kO.islands.map((OO => {
              const yO = OO.id === kO.selected;
              return (0, tL.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": yO,
                "data-pad-tab": !0,
                "data-pad-selected": yO ? "true" : void 0,
                className: LL()("SkyblockReachLogTab", `Island-${OO.id}`, yO && "Selected", OO.charm.given && "GoldPage"),
                onClick: () => {
                  EO.selectIsland(OO.id)
                },
                children: (0, tL.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: OO.name
                })
              }, OO.id)
            }))
          }), (0, tL.jsxs)("div", {
            className: LL()("SkyblockRegularsPage", null !== nO && `Island-${nO.id}`),
            role: "tabpanel",
            children: [(0, tL.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: LO("skyblockGame:regularsHow")
            }), null !== nO && (0, tL.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: nO.regulars.map((OO => (0, tL.jsx)(zn, {
                regular: OO
              }, OO.id)))
            })]
          }), null !== nO && (0, tL.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, tL.jsx)("span", {
              className: LL()("SkyblockRegularsCharm", nO.charm.given && "Given"),
              children: nO.charm.text
            })
          })]
        })
      })
    }
    const Bn = [{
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
      Hn = Array.from({
        length: 6
      }, ((OO, yO) => ({
        "--x": `${(88*(.618034*yO%1)).toFixed(1)}%`,
        "--y": `${(10+37*yO%70).toFixed(1)}%`,
        "--size": 7 + yO % 3 * 3 + "rem",
        "--drift-x": 3 * (yO % 3 - 1) + "rem",
        "--drift-y": 2 * (yO % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + yO % 4 * 3 + "s",
        "--delay": 2.5 * -yO + "s"
      }))),
      Qn = Array.from({
        length: 14
      }, ((OO, yO) => ({
        "--left": `${(3+94*((.618034*yO+.3)%1)).toFixed(1)}%`,
        "--size": 4 + yO % 4 * 2 + "px",
        "--sway": yO % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*yO%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*yO%12).toFixed(2)}s`
      }))),
      hn = (0, GO.memo)((function(OO) {
        let {
          island: yO
        } = OO;
        return (0, tL.jsxs)("div", {
          className: LL()("SkyblockReachLogDepths", null !== yO && `Island-${yO}`),
          "aria-hidden": "true",
          children: [Bn.map(((OO, yO) => (0, tL.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: OO
          }, `shaft${yO}`))), Hn.map(((OO, yO) => (0, tL.jsx)("span", {
            className: LL()("SkyblockReachLogMote", yO % 2 === 1 && "Violet"),
            style: OO
          }, `mote${yO}`))), Qn.map(((OO, yO) => (0, tL.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: OO
          }, `bubble${yO}`)))]
        })
      })),
      Vn = 100;

    function tn(OO) {
      let {
        view: yO
      } = OO;
      const {
        t: EO
      } = (0, hL.B)();
      if (null === yO || 0 === yO.total) return null;
      const kO = Vn * yO.aspect,
        LO = EO("skyblockGame:hiddenWatersCount", {
          found: yO.found,
          total: yO.total
        });
      return (0, tL.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${EO("skyblockGame:hiddenWatersTitle")}: ${LO}`,
        children: [(0, tL.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${kO}`,
          "aria-hidden": "true",
          children: [yO.islands.map(((OO, yO) => (0, tL.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (OO.left + OO.width / 2) * Vn,
            cy: (OO.top + OO.height / 2) * kO,
            rx: OO.width / 2 * Vn,
            ry: OO.height / 2 * kO
          }, yO))), yO.pins.map(((OO, yO) => (0, tL.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: OO.left * Vn,
            cy: OO.top * kO,
            r: 13
          }, yO)))]
        }), (0, tL.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, tL.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: EO("skyblockGame:hiddenWatersTitle")
          }), (0, tL.jsx)("span", {
            className: yO.found === yO.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: LO
          })]
        })]
      })
    }

    function gn(OO) {
      let {
        view: yO,
        island: EO
      } = OO;
      const {
        t: kO
      } = (0, hL.B)(), LO = null === yO || void 0 === yO ? void 0 : yO.glimpses.get(EO);
      return void 0 === LO || 0 === LO.length ? null : (0, tL.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, tL.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: kO("skyblockGame:hiddenWatersGlimpsed")
        }), (0, tL.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: LO.map((OO => (0, tL.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, tL.jsx)(BL.c, {
              itemName: OO,
              amount: 0
            })
          }, OO)))
        })]
      })
    }
    const wn = ["Bronze", "Silver", "Gold"],
      bn = [{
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
      Dn = bn.slice(0, 2);

    function Un(OO) {
      return OO ? bn : Dn
    }

    function Rn(OO) {
      let {
        fish: yO,
        letGoShown: EO
      } = OO;
      const {
        t: kO
      } = (0, hL.B)();
      return (0, tL.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [wn.map(((OO, EO) => {
          const LO = EO < yO.marks;
          return (0, tL.jsx)("span", {
            className: LL()("SkyblockReachLogPip", OO, LO && "Earned", LO && yO.fresh && EO === yO.marks - 1 && "Newest"),
            title: kO(Vk[EO])
          }, OO)
        })), (0, tL.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), Un(EO).map(((OO, EO) => (0, tL.jsx)("span", {
          className: LL()("SkyblockReachLogRibbon", OO.className, !0 === yO.ribbons[EO] && "Earned"),
          title: kO(OO.titleKey)
        }, OO.className)))]
      })
    }

    function Kn(OO) {
      let {
        letGoShown: yO,
        haloShown: EO
      } = OO;
      const {
        t: kO
      } = (0, hL.B)();
      return (0, tL.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, tL.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: kO("skyblockGame:reachLogMarks"),
          children: [(0, tL.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), kO("skyblockGame:reachLogLegendMarks")]
        }), Un(yO).map((OO => (0, tL.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: kO(OO.titleKey),
          children: [(0, tL.jsx)("span", {
            className: LL()("SkyblockReachLogRibbon", OO.className, "Earned")
          }), kO(OO.legendKey)]
        }, OO.className))), (0, tL.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: kO("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, tL.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), kO("skyblockGame:reachLogLegendGlimmer")]
        }), EO && (0, tL.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: kO("skyblockGame:reachLogHaloTitle"),
          children: [(0, tL.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), kO("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function cn(OO) {
      let {
        returner: yO
      } = OO;
      return (0, tL.jsxs)("div", {
        className: LL()("SkyblockReachLogReturner", yO.back && "Back"),
        children: [(0, tL.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, tL.jsx)(BL.c, {
            itemName: yO.itemName,
            amount: 0
          })
        }), (0, tL.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: yO.line
        })]
      })
    }

    function Fn(OO) {
      let {
        fish: yO,
        letGoShown: EO
      } = OO;
      const {
        t: kO
      } = (0, hL.B)();
      return (0, tL.jsxs)("li", {
        className: LL()("SkyblockReachLogCard", yO.caught ? "Caught" : "Unknown", yO.marks >= 3 && "GoldCard", yO.fresh && "Fresh", yO.visitor && "Visitor"),
        children: [yO.visitor && (0, tL.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: kO("skyblockGame:reachLogVisitor")
        }), yO.fresh && Array.from({
          length: 4
        }, ((OO, yO) => (0, tL.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, yO))), (0, tL.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [yO.halo && (0, tL.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: kO("skyblockGame:reachLogHaloTitle")
          }), (0, tL.jsx)(BL.c, {
            itemName: yO.itemName,
            amount: 0
          }), yO.glimmer && (0, tL.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: kO("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, tL.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: yO.name
        }), (0, tL.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: yO.chance
        }), (0, tL.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: yO.best
        }), (0, tL.jsx)(Rn, {
          fish: yO,
          letGoShown: EO
        })]
      })
    }

    function fn(OO) {
      let {
        page: yO,
        letGoShown: EO,
        hiddenWaters: kO
      } = OO;
      const {
        t: LO
      } = (0, hL.B)();
      return yO.awake ? (0, tL.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: yO.fish.map((OO => (0, tL.jsx)(Fn, {
          fish: OO,
          letGoShown: EO
        }, OO.itemName)))
      }) : (0, tL.jsxs)(tL.Fragment, {
        children: [(0, tL.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: LO("skyblockGame:reachLogAsleep")
        }), (0, tL.jsx)(gn, {
          view: kO,
          island: yO.id
        })]
      })
    }

    function Gn(OO) {
      var yO, EO;
      let {
        controller: kO,
        regulars: LO,
        hiddenWaters: zO
      } = OO;
      const nO = (0, VL.k)(hk, kO.getSnapshot()),
        dO = function(OO) {
          return (0, VL.k)(Yk, OO.getSnapshot())
        }(zO),
        BO = (0, VL.k)(uk, LO.getSnapshot()),
        {
          t: HO
        } = (0, hL.B)(),
        QO = GL();
      if (!nO.enabled) return null;
      const hO = null !== (yO = nO.pages.find((OO => OO.id === nO.selected))) && void 0 !== yO ? yO : null;
      return (0, tL.jsx)(cL.e, {
        show: nO.open,
        close: kO.dismiss,
        togglePointerLock: !1,
        className: LL()("SkyblockSkillsOverlay", BO.open && "SkyblockReachLogUnderLedger"),
        children: (0, tL.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: QO,
          onKeyDown: fL,
          children: [(0, tL.jsx)(hn, {
            island: null !== (EO = null === hO || void 0 === hO ? void 0 : hO.id) && void 0 !== EO ? EO : null
          }), (0, tL.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, tL.jsxs)("div", {
              children: [(0, tL.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: HO("skyblockGame:reachLogTitle")
              }), (0, tL.jsx)("p", {
                children: HO("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, tL.jsx)(tn, {
              view: dO
            }), (0, tL.jsx)(FL.h, {
              padIgnore: !0,
              onClick: kO.dismiss
            })]
          }), (0, tL.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: nO.pages.map((OO => {
              const yO = OO.id === nO.selected,
                EO = OO.fish.some((OO => OO.fresh));
              return (0, tL.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": yO,
                "data-pad-tab": !0,
                "data-pad-selected": yO ? "true" : void 0,
                className: LL()("SkyblockReachLogTab", `Island-${OO.id}`, yO && "Selected", !OO.awake && "Asleep", OO.gold && "GoldPage", EO && "HasNews"),
                onClick: () => {
                  kO.selectPage(OO.id)
                },
                children: [(0, tL.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: OO.name
                }), OO.awake && (0, tL.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: HO("skyblockGame:reachLogCaughtCount", {
                    caught: OO.caught,
                    total: OO.total
                  })
                })]
              }, OO.id)
            }))
          }), (0, tL.jsxs)("div", {
            className: LL()("SkyblockReachLogPage", null !== hO && `Island-${hO.id}`),
            role: "tabpanel",
            children: [null !== hO && (0, tL.jsx)(fn, {
              page: hO,
              letGoShown: nO.letGoShown,
              hiddenWaters: dO
            }), !0 === (null === hO || void 0 === hO ? void 0 : hO.awake) && null !== hO.returner && (0, tL.jsx)(cn, {
              returner: hO.returner
            }), !0 === (null === hO || void 0 === hO ? void 0 : hO.awake) && (0, tL.jsx)(nn, {
              controller: LO,
              island: hO.id
            })]
          }), (0, tL.jsx)("footer", {
            className: LL()("SkyblockReachLogFooter", null !== hO && `Island-${hO.id}`, !0 === (null === hO || void 0 === hO ? void 0 : hO.gold) && "GoldPage"),
            children: !0 === (null === hO || void 0 === hO ? void 0 : hO.gold) ? (0, tL.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: HO("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, tL.jsxs)(tL.Fragment, {
              children: [(0, tL.jsx)(Kn, {
                letGoShown: nO.letGoShown,
                haloShown: !0 === (null === hO || void 0 === hO ? void 0 : hO.fish.some((OO => OO.halo)))
              }), (0, tL.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: HO("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var Zn = EO(7316);

    function vn(OO) {
      let {
        conversation: yO,
        completedLabel: EO
      } = OO;
      return (0, tL.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, tL.jsxs)("header", {
          children: [(0, tL.jsx)("h3", {
            children: yO.questName
          }), yO.completed && (0, tL.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: EO
          })]
        }), yO.lines.map((OO => (0, tL.jsx)(Zn.d, {
          display: OO.display
        }, OO.key)))]
      })
    }

    function Jn(OO) {
      let {
        controller: yO
      } = OO;
      const {
        t: EO
      } = (0, hL.B)(), kO = (0, VL.k)(ak, yO.getSnapshot()), LO = GL();
      if (!kO.enabled) return null;
      const zO = !kO.loading && 0 === kO.conversations.length;
      return (0, tL.jsx)(cL.e, {
        show: kO.open,
        close: yO.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, tL.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: LO,
          onKeyDown: fL,
          children: [(0, tL.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, tL.jsxs)("div", {
              children: [(0, tL.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: EO("skyblockDialogue:title")
              }), (0, tL.jsx)("p", {
                children: EO("skyblockDialogue:intro")
              })]
            }), (0, tL.jsx)(FL.h, {
              padIgnore: !0,
              onClick: yO.dismiss
            })]
          }), (0, tL.jsxs)("div", {
            className: LL()("SkyblockDialogueBody", {
              SingleColumn: null !== kO.questFocus || 0 === kO.characters.length
            }),
            children: [null === kO.questFocus && kO.characters.length > 0 && (0, tL.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: kO.characters.map((OO => (0, tL.jsx)(FL.d, {
                className: LL()("SkyblockDialogueCharacter", {
                  Selected: OO.selected
                }),
                onClick: () => {
                  yO.selectCharacter(OO.id)
                },
                children: (0, tL.jsx)(HL.b, {
                  text: OO.styling
                })
              }, OO.id)))
            }), (0, tL.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== kO.questFocus && (0, tL.jsx)(FL.d, {
                className: "SkyblockDialogueBack",
                onClick: yO.showCharacters,
                children: EO("skyblockDialogue:allCharacters")
              }), kO.loading && (0, tL.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: EO("skyblockDialogue:loading")
              }), zO && (0, tL.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: EO(null === kO.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), kO.conversations.map((OO => (0, tL.jsx)(vn, {
                conversation: OO,
                completedLabel: kO.completedLabel
              }, OO.questId)))]
            })]
          })]
        })
      })
    }

    function pn(OO) {
      let {
        controller: yO
      } = OO;
      const EO = (0, VL.k)(Ak, yO.getSnapshot()),
        {
          t: kO
        } = (0, hL.B)(),
        LO = GL();
      return EO.enabled ? (0, tL.jsx)(cL.e, {
        show: EO.open,
        close: yO.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, tL.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: LO,
          onKeyDown: fL,
          children: [(0, tL.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, tL.jsxs)("div", {
              children: [(0, tL.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: kO("skyblockGame:autographBook")
              }), (0, tL.jsx)("p", {
                children: kO("skyblockGame:autographBookIntro")
              })]
            }), (0, tL.jsx)(FL.h, {
              padIgnore: !0,
              onClick: yO.dismiss
            })]
          }), (0, tL.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, tL.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, tL.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, tL.jsx)("strong", {
                  children: EO.total
                }), (0, tL.jsx)("span", {
                  children: kO("skyblockGame:autographTotal")
                })]
              }), (0, tL.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, tL.jsx)("strong", {
                  children: EO.rankTotal
                }), (0, tL.jsx)("span", {
                  children: kO("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === EO.entries.length ? (0, tL.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: kO("skyblockGame:autographBookEmpty")
            }) : (0, tL.jsx)("ul", {
              className: "SkyblockAutographList",
              children: EO.entries.map((OO => (0, tL.jsxs)("li", {
                className: LL()("SkyblockAutograph", {
                  Ranked: null !== OO.rank
                }),
                style: null === OO.rank ? void 0 : {
                  color: OO.rank.colour
                },
                children: [null !== OO.rank && (0, tL.jsx)(XL.c, {
                  className: "SkyblockAutographRankIcon",
                  name: OO.rank.icon,
                  kit: (0, XL.e)(OO.rank.icon)
                }), (0, tL.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, tL.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: OO.name
                  }), (0, tL.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== OO.rank && (0, tL.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: OO.rank.label
                    }), (0, tL.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: OO.signedOn
                    })]
                  })]
                })]
              }, OO.key)))
            })]
          })]
        })
      }) : null
    }
    const mn = (0, GO.memo)((function(OO) {
        let {
          controller: yO
        } = OO;
        return (0, tL.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: yO.display.mountWaypoint,
          children: [(0, tL.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, tL.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, tL.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, tL.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, tL.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, tL.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      jn = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function sn(OO) {
      return "next" === OO.phase ? "\u2192" : jn[OO.kind]
    }
    const Tn = (0, GO.memo)((function(OO) {
      let {
        controller: yO,
        display: EO
      } = OO;
      const kO = (0, VL.k)(ry, yO.getNotificationSnapshot()),
        [LO, zO] = (0, GO.useState)(!1);
      return (0, VL.g)("qteStateUpdated", (OO => {
        zO(OO.isActive)
      })), (0, tL.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (LO ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [kO && (0, tL.jsxs)("div", {
          className: `SkyblockQuestNotification ${kO.kind} ${kO.phase}`,
          style: {
            "--quest-notification-duration": `${kO.durationMs}ms`,
            ...kO.accent && {
              "--quest-notification-accent": kO.accent
            }
          },
          children: [(0, tL.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (kO.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, tL.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: sn(kO)
            }), kO.iconItem && (0, tL.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, tL.jsx)(BL.c, {
                itemName: kO.iconItem,
                amount: 0
              })
            })]
          }), (0, tL.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, tL.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: kO.title
            }), (0, tL.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, tL.jsx)(TL.c, {
                text: kO.name
              })
            }), kO.description && (0, tL.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, tL.jsx)(TL.c, {
                text: kO.description
              })
            }), kO.reward && (0, tL.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, tL.jsx)(TL.c, {
                text: kO.reward
              })
            })]
          })]
        }, kO.token), (null === kO || void 0 === kO ? void 0 : kO.waypointNameKey) && (0, tL.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": kO.waypointNameKey,
          "data-notification-token": kO.token,
          ref: EO.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${kO.token}`)]
      })
    }));

    function un(OO) {
      const yO = parseInt(OO.replace("#", ""), 16);
      return `${yO>>16&255}, ${yO>>8&255}, ${255&yO}`
    }
    const qn = (0, GO.memo)((function(OO) {
      let {
        controller: yO
      } = OO;
      const {
        t: EO
      } = (0, hL.B)(), kO = (0, VL.k)(KE, yO.getSnapshot());
      if (!kO) return null;
      const LO = "arrival" === kO.phase;
      return (0, tL.jsxs)("div", {
        className: LL()("SkyblockPortalTransit", {
          Departure: !LO,
          Arrival: LO
        }),
        style: {
          "--portal-rgb": un(kO.colour),
          "--portal-duration": `${kO.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, tL.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, tL.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            yO.finishArrival(kO.token)
          }
        }), (0, tL.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, tL.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !LO && (0, tL.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: EO("skyblockGame:portalTransitHeading")
          }), (0, tL.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: EO(kO.zoneNameKey)
          })]
        })]
      }, kO.token)
    }));

    function xn() {
      const OO = document.querySelector(".SkyblockHudCoins"),
        yO = null === OO || void 0 === OO ? void 0 : OO.getBoundingClientRect();
      return yO && yO.width > 0 ? {
        x: yO.left + Math.min(yO.width, 24) / 2,
        y: yO.top + yO.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function Nn(OO) {
      return {
        x: OO.left + OO.width / 2,
        y: OO.top + OO.height / 2
      }
    }

    function In() {
      var OO;
      const yO = null === (OO = document.querySelector(".HotBar")) || void 0 === OO ? void 0 : OO.getBoundingClientRect();
      return yO && yO.width > 0 ? Nn(yO) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function Yn(OO) {
      let {
        items: yO,
        origins: EO,
        target: kO
      } = OO;
      return (0, tL.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: yO.map(((OO, yO) => {
          const LO = EO[yO];
          return (0, tL.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${LO.x}px`,
              top: `${LO.y}px`,
              "--item-dx": kO.x - LO.x + "px",
              "--item-dy": kO.y - LO.y + "px",
              "--item-delay": 2e3 + 160 * yO + "ms",
              "--item-flight": "700ms"
            },
            children: (0, tL.jsx)(BL.c, {
              itemName: OO.dailyRewardItemName,
              amount: 0
            })
          }, OO.dailyRewardItemName)
        }))
      })
    }

    function Xn(OO, yO) {
      const EO = -Math.PI / 2 + 1.25 * (OO / (yO - 1) * 2 - 1),
        kO = 70 + OO % 3 * 22;
      return {
        x: Math.cos(EO) * kO,
        y: Math.sin(EO) * kO * .7
      }
    }

    function an(OO) {
      let {
        origin: yO,
        target: EO,
        count: kO
      } = OO;
      const LO = [];
      for (let zO = 0; zO < kO; zO++) {
        const OO = Xn(zO, kO);
        LO.push((0, tL.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${yO.x}px`,
            top: `${yO.y}px`,
            "--coin-bx": `${OO.x}px`,
            "--coin-by": `${OO.y}px`,
            "--coin-dx": EO.x - yO.x + "px",
            "--coin-dy": EO.y - yO.y + "px",
            "--coin-delay": `${vE(zO,kO)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, tL.jsx)(BL.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, zO))
      }
      return (0, tL.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: LO
      })
    }

    function Cn(OO) {
      let {
        day: yO
      } = OO;
      const EO = ZO[yO - 1];
      return (0, tL.jsxs)(tL.Fragment, {
        children: [(0, tL.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, tL.jsx)(BL.c, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, QL.c)(EO.dailyRewardCoins)]
        }), EO.dailyRewardItems.map((OO => (0, tL.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, tL.jsx)(BL.c, {
            itemName: OO.dailyRewardItemName,
            amount: 0
          }), "\xd7", OO.dailyRewardItemAmount]
        }, OO.dailyRewardItemName)))]
      })
    }

    function Pn(OO) {
      let {
        day: yO
      } = OO;
      const EO = JO(yO);
      return (0, tL.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: ZO.map(((OO, kO) => {
          const LO = kO + 1;
          return (0, tL.jsxs)("li", {
            className: LL()("SkyblockDailyRewardTile", {
              Claimed: LO < yO && LO !== EO,
              Today: LO === yO,
              Tomorrow: LO === EO,
              Jackpot: LO === vO
            }),
            children: [(0, tL.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: LO
            }), (0, tL.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, tL.jsx)(BL.c, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, QL.c)(OO.dailyRewardCoins)]
            }), OO.dailyRewardItems.map((OO => (0, tL.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, tL.jsx)(BL.c, {
                itemName: OO.dailyRewardItemName,
                amount: 0
              }), "\xd7", OO.dailyRewardItemAmount]
            }, OO.dailyRewardItemName)))]
          }, LO)
        }))
      })
    }

    function rn(OO) {
      let {
        view: yO
      } = OO;
      const {
        t: EO
      } = (0, hL.B)(), kO = (0, GO.useRef)(null), LO = (0, GO.useRef)(null), [zO, nO] = (0, GO.useState)(null);
      (0, GO.useLayoutEffect)((() => {
        var OO;
        const yO = null === (OO = kO.current) || void 0 === OO ? void 0 : OO.getBoundingClientRect();
        if (yO) {
          var EO, zO;
          const OO = Array.from(null !== (EO = null === (zO = LO.current) || void 0 === zO ? void 0 : zO.children) && void 0 !== EO ? EO : [], (OO => Nn(OO.getBoundingClientRect())));
          nO({
            origin: Nn(yO),
            target: xn(),
            itemOrigins: OO,
            itemTarget: In()
          })
        }
      }), []);
      const dO = JO(yO.day),
        BO = function(OO, yO) {
          const [EO, kO] = (0, GO.useState)((() => (0, oy.b)() ? OO : 0));
          return (0, GO.useEffect)((() => {
            if ((0, oy.b)()) return;
            const EO = performance.now();
            let LO = 0;
            const zO = nO => {
              const dO = Math.min(Math.max((nO - EO) / yO, 0), 1);
              kO(Math.round(OO * (1 - (1 - dO) ** 3))), dO < 1 && (LO = requestAnimationFrame(zO))
            };
            return LO = requestAnimationFrame(zO), () => {
              cancelAnimationFrame(LO)
            }
          }), [OO, yO]), EO
        }(yO.coins, 450);
      return (0, tL.jsxs)("div", {
        className: LL()("SkyblockDailyReward", {
          Jackpot: yO.day === vO
        }),
        style: {
          "--daily-duration": `${yO.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, tL.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, tL.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, tL.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, tL.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: EO("skyblockGame:dailyRewardTitle")
            }), (0, tL.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: EO("skyblockGame:dailyRewardDay", {
                day: String(yO.day)
              })
            })]
          }), (0, tL.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: kO,
            children: [(0, tL.jsx)(BL.c, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, tL.jsxs)("span", {
              children: ["+", (0, QL.c)(BO)]
            })]
          }), yO.items.length > 0 && (0, tL.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: LO,
            children: yO.items.map((OO => (0, tL.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, tL.jsx)(BL.c, {
                itemName: OO.dailyRewardItemName,
                amount: 0
              }), "\xd7", OO.dailyRewardItemAmount]
            }, OO.dailyRewardItemName)))
          }), (0, tL.jsx)(Pn, {
            day: yO.day
          }), (0, tL.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [EO("skyblockGame:dailyRewardComeBack"), (0, tL.jsx)(Cn, {
              day: dO
            })]
          })]
        }), null !== zO && (0, tL.jsx)(an, {
          origin: zO.origin,
          target: zO.target,
          count: yO.flyingCoins
        }), null !== zO && zO.itemOrigins.length === yO.items.length && (0, tL.jsx)(Yn, {
          items: yO.items,
          origins: zO.itemOrigins,
          target: zO.itemTarget
        })]
      })
    }
    const Wn = (0, GO.memo)((function(OO) {
        let {
          controller: yO
        } = OO;
        const EO = (0, VL.k)(fE, yO.getSnapshot());
        return EO ? (0, tL.jsx)(rn, {
          view: EO
        }, EO.token) : null
      })),
      An = "Gold Coin";

    function en(OO) {
      return 650 + 220 * OO
    }

    function Sn(OO) {
      return {
        "--letter-delay": `${en(OO)}ms`,
        "--letter-land": `${en(OO)+300}ms`
      }
    }

    function Mn(OO) {
      let {
        letterCount: yO
      } = OO;
      return (0, tL.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, tL.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, tL.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, tL.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: yO
        }, ((OO, yO) => (0, tL.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: Sn(yO),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, yO)))]
      })
    }

    function Od(OO) {
      var yO, EO, kO;
      let {
        letter: LO,
        index: zO
      } = OO;
      const {
        t: nO
      } = (0, hL.B)(), dO = null !== (yO = null === (EO = LO.items[0]) || void 0 === EO ? void 0 : EO.itemName) && void 0 !== yO ? yO : An;
      return (0, tL.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: Sn(zO),
        children: [(0, tL.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, tL.jsx)(BL.c, {
            itemName: dO,
            amount: 0
          })
        }), (0, tL.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: nO(LO.reasonKey, null !== (kO = LO.reasonParams) && void 0 !== kO ? kO : void 0)
        }), (0, tL.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [LO.coins > 0 && (0, tL.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, tL.jsx)(BL.c, {
              itemName: An,
              amount: 0
            }), "+", (0, QL.c)(LO.coins)]
          }), LO.items.map(((OO, yO) => (0, tL.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, tL.jsx)(BL.c, {
              itemName: OO.itemName,
              amount: 0
            }), OO.label, " \xd7", OO.amount]
          }, yO)))]
        })]
      })
    }

    function yd(OO) {
      let {
        view: yO
      } = OO;
      const {
        t: EO
      } = (0, hL.B)();
      return (0, tL.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${yO.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${en(yO.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, tL.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, tL.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, tL.jsx)(Mn, {
              letterCount: yO.letters.length
            }), (0, tL.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: EO("skyblockGame:mailboxTitle")
            })]
          }), (0, tL.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: yO.letters.map(((OO, yO) => (0, tL.jsx)(Od, {
              letter: OO,
              index: yO
            }, yO)))
          }), yO.more > 0 && (0, tL.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: EO("skyblockGame:mailboxMore", {
              count: String(yO.more)
            })
          })]
        })
      })
    }
    const Ed = (0, GO.memo)((function(OO) {
      let {
        controller: yO
      } = OO;
      const EO = (0, VL.k)(pE, yO.getSnapshot());
      return EO ? (0, tL.jsx)(yd, {
        view: EO
      }, EO.token) : null
    }));

    function kd(OO) {
      let {
        controller: yO
      } = OO;
      const {
        t: EO
      } = (0, hL.B)(), kO = (0, VL.k)(Rk, yO.getSnapshot());
      if (null === kO) return null;
      const LO = kO.fullSet ? "empty" === kO.fuelState ? {
        text: EO("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: EO("skyblockGame:magmawardHudFullSet", {
          worn: String(kO.wornCount)
        }),
        tone: "partial"
      };
      return (0, tL.jsx)(nL.d, {
        placement: "statBars",
        children: (0, tL.jsxs)("div", {
          className: LL()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${kO.fuelState}`, {
            "SkyblockMagmawardHud-partial": !kO.fullSet,
            "SkyblockMagmawardHud-armed": kO.fullSet && "empty" !== kO.fuelState
          }),
          children: [null !== kO.flare && (0, tL.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${kO.flare}`
          }, `flare:${kO.flareToken}`), (0, tL.jsx)("div", {
            className: LL()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: kO.setLit
            }),
            children: kO.pieces.map(((OO, yO) => (0, tL.jsx)("div", {
              className: LL()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: OO.worn,
                SkyblockMagmawardPieceJustWorn: OO.justWorn
              }),
              children: (0, tL.jsx)(BL.c, {
                itemName: OO.itemName,
                amount: 0
              })
            }, `${yO}:${OO.wornToken}`)))
          }, `pieces:${kO.setLitToken}`), (0, tL.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, tL.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, tL.jsxs)("div", {
              className: LL()("SkyblockMagmawardFuelCounter", kO.pulse && `SkyblockMagmawardFuelCounter-${kO.pulse}`),
              children: [(0, tL.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, tL.jsx)(BL.c, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, tL.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: kO.fuel
              })]
            }, `counter:${kO.pulseToken}`), "burn" === kO.pulse && (0, tL.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${kO.pulseToken}`)]
          }), LO && (0, tL.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${LO.tone} SmallTextBold`,
            children: LO.text
          })]
        })
      })
    }

    function Ld(OO) {
      let {
        controller: yO
      } = OO;
      const {
        t: EO,
        selectedLanguage: kO
      } = (0, hL.B)(), LO = (0, VL.k)(ck, yO.getSnapshot());
      return null === LO ? null : (0, tL.jsx)(nL.d, {
        placement: "statBars",
        children: (0, tL.jsxs)("div", {
          className: LL()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: LO.inRange
          }),
          style: {
            "--glowtide-colour": LO.colour
          },
          "aria-label": EO("skyblockGame:glowtideChipLabel"),
          children: [(0, tL.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), LO.inRange ? (0, tL.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: EO("skyblockGame:glowtideChipInRange")
          }, `call:${LO.inRangeToken}`) : (0, tL.jsxs)(tL.Fragment, {
            children: [(0, tL.jsx)("div", {
              ref: yO.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, tL.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: EO("skyblockGame:waypointDistance", {
                distance: cO(LO.distance, kO.code)
              })
            })]
          })]
        })
      })
    }

    function zd(OO) {
      let {
        controller: yO
      } = OO;
      const {
        t: EO
      } = (0, hL.B)(), kO = (0, VL.k)(fk, yO.getSnapshot());
      return null === kO ? null : (0, tL.jsx)(nL.d, {
        placement: "statBars",
        children: (0, tL.jsxs)("div", {
          className: LL()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: kO.full
          }),
          "aria-label": EO("skyblockGame:glowMeterLabel", {
            fill: String(kO.fill),
            capacity: String(kO.capacity)
          }),
          children: [kO.burst && (0, tL.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${kO.burstToken}`), (0, tL.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, tL.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${kO.ratio})`
              }
            }), kO.gained && (0, tL.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${kO.gainToken}`), kO.full && Array.from({
              length: 5
            }, ((OO, yO) => (0, tL.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, yO)))]
          }), kO.full && kO.rares.map((OO => (0, tL.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, tL.jsx)(BL.c, {
              itemName: OO,
              amount: 0
            })
          }, OO))), kO.ready && (0, tL.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, tL.jsx)("span", {
              children: EO("skyblockGame:glowMeterReady")
            })
          }, `ready:${kO.fullToken}`)]
        })
      })
    }

    function nd(OO) {
      let {
        controller: yO
      } = OO;
      const {
        t: EO
      } = (0, hL.B)(), kO = (0, VL.k)(Zk, yO.getSnapshot());
      if (null === kO) return null;
      const LO = "waiting" === kO.phase,
        zO = {
          animationDuration: `${kO.waitMs}ms`,
          animationDelay: -kO.elapsedMs + "ms"
        },
        nO = LO ? void 0 : {
          animationDuration: `${kO.waitMs}ms`
        };
      return (0, tL.jsxs)("div", {
        className: LO ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [LO && (0, tL.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((OO, yO) => (0, tL.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, yO))), (0, tL.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: zO
          }), (0, tL.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, tL.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, tL.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: zO
            })]
          }), (0, tL.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, tL.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: nO,
          children: EO(kO.line)
        }, kO.lineIndex)]
      }, kO.token)
    }

    function dd(OO) {
      let {
        chart: yO,
        showHere: EO,
        className: kO
      } = OO;
      return (0, tL.jsx)("div", {
        className: LL()("SkyblockTideChartGrid", kO, null !== yO.pictureName && "Complete"),
        "aria-hidden": "true",
        children: yO.cells.map(((OO, kO) => {
          const LO = 0 !== (yO.pulseCells & 1 << kO),
            zO = yO.castCell === kO;
          return (0, tL.jsx)("span", {
            className: LL()("SkyblockTideChartCell", `Cell-${OO}`, LO && "Pulse", zO && "Cast", EO && yO.hereCell === kO && "Here")
          }, `${kO}:${LO?`p${yO.pulseToken}`:""}:${zO?`c${yO.castToken}`:""}`)
        }))
      })
    }

    function Bd(OO) {
      let {
        controller: yO
      } = OO;
      const EO = (0, VL.k)(Jk, yO.getSnapshot()),
        {
          t: kO
        } = (0, hL.B)(),
        LO = EO.chip;
      if (!EO.enabled || null === LO) return null;
      const zO = kO("skyblockGame:tideChartsChipLabel", {
        island: LO.islandName,
        lit: String(LO.lit),
        ink: String(LO.ink)
      });
      return (0, tL.jsx)(nL.d, {
        placement: "statBars",
        children: (0, tL.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: LL()("SkyblockTideChartsChip", EO.open && "Open", null !== LO.pictureName && "Complete"),
          "aria-label": zO,
          title: zO,
          onMouseDown: OO => {
            OO.preventDefault()
          },
          onClick: yO.toggle,
          children: [(0, tL.jsx)(dd, {
            chart: LO,
            showHere: !1,
            className: "Mini"
          }), (0, tL.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [LO.lit, "/", LO.ink]
          })]
        })
      })
    }

    function Hd(OO) {
      let {
        controller: yO
      } = OO;
      const EO = (0, VL.k)(Jk, yO.getSnapshot()),
        {
          t: kO
        } = (0, hL.B)(),
        LO = GL(),
        zO = EO.card;
      return EO.enabled && null !== zO ? (0, tL.jsx)(cL.e, {
        show: EO.open,
        close: yO.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, tL.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: LO,
          onKeyDown: fL,
          children: [(0, tL.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, tL.jsxs)("div", {
              children: [(0, tL.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: kO("skyblockGame:tideChartsTitle")
              }), (0, tL.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: kO("skyblockGame:tideChartsIntro")
              })]
            }), (0, tL.jsx)(FL.h, {
              padIgnore: !0,
              ariaLabel: kO("skyblockGame:tideChartsClose"),
              onClick: yO.dismiss
            })]
          }), EO.tabs.length > 1 && (0, tL.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": kO("skyblockGame:tideChartsIslands"),
            children: EO.tabs.map((OO => (0, tL.jsx)("button", {
              type: "button",
              className: LL()("SkyblockTideChartsTab", OO.selected && "Selected"),
              "aria-pressed": OO.selected,
              onClick: () => {
                yO.nt(OO.island)
              },
              children: OO.name
            }, OO.island)))
          }), (0, tL.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, tL.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": zO.gridLabel,
              children: (0, tL.jsx)(dd, {
                chart: zO,
                showHere: !0,
                className: "Large"
              })
            }), (0, tL.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, tL.jsx)("h3", {
                children: zO.islandName
              }), (0, tL.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: zO.litText
              }), null === zO.pictureName ? (0, tL.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: kO("skyblockGame:tideChartsPictureHidden")
              }) : (0, tL.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: kO("skyblockGame:tideChartsPictureRevealed", {
                  picture: zO.pictureName
                })
              }, zO.pictureName), (0, tL.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, tL.jsxs)("li", {
                  children: [(0, tL.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), kO("skyblockGame:tideChartsLegendLit")]
                }), (0, tL.jsxs)("li", {
                  children: [(0, tL.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), kO("skyblockGame:tideChartsLegendClear")]
                }), null !== zO.hereCell && (0, tL.jsxs)("li", {
                  children: [(0, tL.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), kO("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, tL.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, tL.jsx)("span", {
                  children: EO.turnsText
                }), (0, tL.jsx)("span", {
                  children: EO.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }
    var Qd = EO(1235);

    function hd(OO) {
      var yO;
      let {
        controller: EO
      } = OO;
      const {
        selectedLanguage: kO
      } = (0, hL.B)(), LO = kO.code;
      (0, GO.useEffect)((() => {
        EO.setTranslator(((OO, yO) => (0, hL.x)(LO, OO, yO)), LO, ((OO, yO) => (0, hL.s)(LO, OO, yO)))
      }), [EO, LO]);
      const zO = (0, VL.k)(QO, EO.map.getSnapshot()),
        nO = null !== (0, Qd.m)();
      return (0, tL.jsxs)(tL.Fragment, {
        children: [(0, tL.jsx)(Tn, {
          controller: EO.quests,
          display: EO.navigation.display
        }), zO.enabled && !nO && (0, tL.jsx)(oL, {
          controller: EO.navigation
        }), (0, tL.jsx)(gL, {
          controller: EO,
          minimap: zO.enabled && (null === (yO = zO.presentation) || void 0 === yO ? void 0 : yO.minimap) && (0, tL.jsx)(sL, {
            view: zO.presentation.minimap,
            navigation: EO.navigation,
            controller: EO.map
          }),
          children: (0, tL.jsx)(YL, {
            controller: EO.quests,
            surface: "hud"
          })
        }), (0, tL.jsx)(mn, {
          controller: EO.navigation
        }), (0, tL.jsx)(qn, {
          controller: EO.portalTransit
        }), (0, tL.jsx)(Wn, {
          controller: EO.dailyReward
        }), (0, tL.jsx)(Ed, {
          controller: EO.mailbox
        }), (0, tL.jsx)(kd, {
          controller: EO.magmaward
        }), (0, tL.jsx)(Ld, {
          controller: EO.glowtide
        }), (0, tL.jsx)(Cz, {
          controller: EO.passage
        }), (0, tL.jsx)(Bd, {
          controller: EO.tideCharts
        }), (0, tL.jsx)(zd, {
          controller: EO.glowMeter
        }), (0, tL.jsx)(kn, {
          controller: EO.reachLog
        }), (0, tL.jsx)(nd, {
          controller: EO.hushWait
        }), (0, tL.jsx)(Mz, {
          controller: EO.lampLight
        }), (0, tL.jsx)(iL, {
          controller: EO.skills,
          surface: "hud"
        })]
      })
    }

    function Vd(OO) {
      let {
        controller: yO
      } = OO;
      return (0, tL.jsxs)(tL.Fragment, {
        children: [(0, tL.jsx)(jL, {
          controller: yO.map,
          navigation: yO.navigation
        }), (0, tL.jsx)(iL, {
          controller: yO.skills,
          surface: "menu"
        }), (0, tL.jsx)(YL, {
          controller: yO.quests,
          surface: "menu"
        }), (0, tL.jsx)(Fz, {
          controller: yO.dungeons
        }), (0, tL.jsx)(Zz, {
          controller: yO.collections
        }), (0, tL.jsx)(pz, {
          controller: yO.questGraph
        }), (0, tL.jsx)(iz, {
          controller: yO.forge
        }), (0, tL.jsx)(Xz, {
          controller: yO.smuggler
        }), (0, tL.jsx)(yn, {
          controller: yO.keepersChair,
          lampLight: yO.lampLight
        }), (0, tL.jsx)(Gn, {
          controller: yO.reachLog,
          regulars: yO.regulars,
          hiddenWaters: yO.hiddenWaters
        }), (0, tL.jsx)(dn, {
          controller: yO.regulars
        }), (0, tL.jsx)(rz, {
          controller: yO.passage
        }), (0, tL.jsx)(Hd, {
          controller: yO.tideCharts
        }), (0, tL.jsx)(Jn, {
          controller: yO.dialogue
        }), (0, tL.jsx)(pn, {
          controller: yO.autographs
        })]
      })
    }
    var td = EO(12277);
    const gd = uE + aE;

    function wd(OO, yO) {
      const EO = [{
        sound: "rpgKnifeSlice1",
        beat: uE,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: uE,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: uE,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: uE,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: uE,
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
        nt: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: gd + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        nt: !0,
        beat: gd + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: gd + 60,
        lead: 180,
        volume: .5 + .06 * OO,
        rate: .82 + .07 * OO
      }];
      return OO >= 4 && EO.push({
        sound: "exp_levelup",
        beat: gd + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), yO && EO.push({
        sound: "trumpetFlare",
        beat: gd + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), EO.push({
        sound: "harp_pling",
        beat: qE,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), EO
    }
    class bd {
      constructor(OO) {
        this.deps = OO, this.pending = new Map, this.localHook = null
      }
      hookWaiting(OO, yO) {
        this.pending.delete(OO);
        const EO = this.deps.now();
        if (null === yO) {
          var kO;
          if ((null === (kO = this.localHook) || void 0 === kO ? void 0 : kO.hookId) === OO) {
            const OO = EO >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(OO)
          }
          return
        }
        const LO = EO + yO;
        this.settle(OO, LO) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(OO, {
          untilMs: EO + 1e3,
          biteAtMs: LO
        }))
      }
      getLocalHook() {
        var OO, yO;
        return null !== (OO = null === (yO = this.localHook) || void 0 === yO ? void 0 : yO.hookId) && void 0 !== OO ? OO : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const OO = this.deps.now();
        for (const [yO, {
            untilMs: EO,
            biteAtMs: kO
          }] of this.pending)(this.settle(yO, kO) || OO > EO) && this.pending.delete(yO)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(OO, yO) {
        const EO = this.deps.getLineOwner(OO);
        if (null === EO) return !1;
        if (!this.deps.isLocalPlayer(EO)) return !0;
        if (this.localHook = {
            hookId: OO,
            biteAtMs: yO
          }, !this.deps.isHushWaiting()) {
          const [yO, EO] = this.deps.getHookPosition(OO);
          this.deps.onCastLanded(yO, EO)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var Dd = EO(3784);
    const Ud = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      Rd = {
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
    class Kd {
      constructor(OO) {
        this.deps = OO, this.tell = null
      }
      receiveTell(OO) {
        let {
          biteTellTier: yO
        } = OO;
        this.tell = {
          tier: yO,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(OO) {
        const yO = this.tell;
        if (this.tell = null, !OO) return;
        const EO = null !== yO && this.deps.now() - yO.atMs <= 3e3 ? yO.tier : 0;
        this.deps.vibrate(Ud[EO])
      }
      burstAtHook() {
        const OO = this.tell,
          yO = this.deps.getLocalHookPosition();
        null === OO || OO.burst || null === yO || (OO.burst = !0, this.deps.playParticles(function(OO, yO) {
          let [EO, kO, LO] = yO;
          const {
            count: zO,
            rise: nO,
            colour: dO
          } = Rd[OO], [BO, HO, QO] = dO;
          return {
            texture: "glint",
            pos1: [EO - .3, kO, LO - .3],
            pos2: [EO + .3, kO + .2, LO + .3],
            dir1: [-.6, nO, -.6],
            dir2: [.6, 1.4 * nO, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: zO,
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
              minColor: [BO, HO, QO, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [BO, HO, QO, 0],
              maxColor: [BO, HO, QO, 0]
            }],
            blendMode: Dd.f.Add,
            hideDist: 48
          }
        }(OO.tier, yO)))
      }
    }
    var cd = EO(1400),
      Fd = EO(2441),
      fd = EO(32),
      Gd = EO(65568),
      Zd = EO(809);
    const vd = Zd.i.Ot * Zd.i.playerEyeToHeightRatio;
    class Jd {
      constructor(OO) {
        this.host = OO, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      Th(OO) {
        this.lava = OO, this.nextUpdateAt = 0
      }
      xh() {
        var OO;
        const yO = this.host.now();
        if (yO < this.nextUpdateAt) return;
        this.nextUpdateAt = yO + 250;
        const EO = this.host.playerPosition(),
          kO = EO && this.findNearest([EO[0], EO[1] + vd, EO[2]]);
        if (!kO || kO.distance >= 40) return void this.stop();
        const LO = .5 * Math.min(1, (40 - kO.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(LO) : this.loop = this.host.play("lavaFlow", LO, kO.position, 40 + vd, 9, !0), null === (OO = this.loop) || void 0 === OO || OO.setPosition(kO.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var OO;
        null === (OO = this.loop) || void 0 === OO || OO.stop(), this.loop = null
      }
      findNearest(OO) {
        let yO = -1,
          EO = 1 / 0;
        for (let kO = 0; kO < this.lava.length; kO += 3) {
          const LO = this.lava[kO] - OO[0],
            zO = this.lava[kO + 1] - OO[1],
            nO = this.lava[kO + 2] - OO[2],
            dO = LO * LO + zO * zO + nO * nO;
          dO < EO && (EO = dO, yO = kO)
        }
        return yO < 0 ? null : {
          position: [this.lava[yO], this.lava[yO + 1], this.lava[yO + 2]],
          distance: Math.sqrt(EO)
        }
      }
    }
    var pd = EO(2568),
      md = EO(65174);
    const jd = {
      "Grey Portal": "Gray"
    };
    for (const Nd of VO.vc) jd[`${Nd} Portal`] = Nd;
    const sd = Object.keys(jd),
      od = Object.fromEntries(sd.map((OO => [OO, (0, VO.I)(VO.v[`${(0,VO.ud)(jd[OO])}Team`])])));
    Object.fromEntries(sd.map((OO => [OO, VO.v[`${(0,VO.ud)(jd[OO])}UiText`]])));
    class ld {
      constructor(OO, yO) {
        this.presentation = OO, this.portal = yO, this.unlocked = void 0
      }
      Th(OO) {
        const yO = !1 === this.unlocked && OO;
        this.unlocked = OO, this.xh();
        const {
          min: EO,
          max: kO,
          unlockedBlock: LO
        } = this.portal;
        if (yO && this.presentation.hasChunk(...EO)) {
          const [OO, yO, zO] = od[LO];
          this.presentation.playParticles({
            pos1: [...EO],
            pos2: kO.map((OO => OO + 1)),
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
              minColor: [OO, yO, zO, 1],
              maxColor: [Math.min(255, OO + 55), Math.min(255, yO + 55), Math.min(255, zO + 90), 1]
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
      xh() {
        var OO;
        const yO = this.unlocked ? this.portal.unlockedBlock : null !== (OO = this.portal.lockedBlock) && void 0 !== OO ? OO : "Light Gray Portal",
          {
            min: EO,
            max: kO
          } = this.portal;
        for (let LO = EO[0]; LO <= kO[0]; LO++)
          for (let OO = EO[1]; OO <= kO[1]; OO++)
            for (let zO = EO[2]; zO <= kO[2]; zO++) this.presentation.hasChunk(LO, OO, zO) && this.presentation.WU(LO, OO, zO) !== yO && this.presentation.HV(LO, OO, zO, yO)
      }
    }
    var Td = EO(1245),
      ud = EO(65626);
    EO(65612);
    const qd = {
        farming_1: {
          raises: OO => "NPC" === OO.type && "chef" === OO.variation,
          rise: .4
        },
        fishing_1: {
          raises: OO => "Draugr Warper" === OO.type,
          rise: .4
        }
      },
      xd = (OO, yO, EO, kO) => {
        let {
          localPlayerId: zO
        } = kO;
        const nO = new EL({
          translate: (OO, yO) => (0, hL.x)(cd.d.get().getCurrentLanguageCode(), OO, yO),
          translateWithIcons: (OO, yO) => (0, hL.s)(cd.d.get().getCurrentLanguageCode(), OO, yO),
          setMenuOpen: OO => {
            OO ? (0, PO.D)() : (0, PO.k)()
          },
          dismissMenu: PO.l,
          publishSkills: OO => {
            rO.l.Bh(Yy, OO, !0)
          },
          publishQuests: OO => {
            rO.l.Bh(Py, OO, !0)
          },
          publishQuestNotification: OO => {
            rO.l.Bh(ry, OO, !0)
          },
          publishDungeons: OO => {
            rO.l.Bh(ey, OO, !0)
          },
          publishCollections: OO => {
            rO.l.Bh(UE, OO, !0)
          },
          publishMap: OO => {
            rO.l.Bh(QO, OO, !0)
          },
          publishHud: OO => {
            rO.l.Bh(Mk, OO, !0)
          },
          publishPortalTransit: OO => {
            rO.l.Bh(KE, OO, !0)
          },
          isLoadingScreenUp: () => zL.e.get("loadingOverlayVisible"),
          publishDailyReward: OO => {
            rO.l.Bh(fE, OO, !0)
          },
          publishMailbox: OO => {
            rO.l.Bh(pE, OO, !0)
          },
          publishQuestGraph: OO => {
            rO.l.Bh(jE, OO, !0)
          },
          publishForge: OO => {
            rO.l.Bh(SE, OO, !0)
          },
          publishSmuggler: OO => {
            rO.l.Bh(yk, OO, !0)
          },
          publishKeepersChair: OO => {
            rO.l.Bh(Hk, OO, !0)
          },
          publishReachLog: OO => {
            rO.l.Bh(hk, OO, !0)
          },
          publishLampLight: OO => {
            rO.l.Bh(Dk, OO, !0)
          },
          publishMagmaward: OO => {
            rO.l.Bh(Rk, OO, !0)
          },
          publishGlowtide: OO => {
            rO.l.Bh(ck, OO, !0)
          },
          publishGlowMeter: OO => {
            rO.l.Bh(fk, OO, !0)
          },
          publishHushWait: OO => {
            rO.l.Bh(Zk, OO, !0)
          },
          publishPassage: OO => {
            rO.l.Bh(Lk, OO, !0)
          },
          publishTideCharts: OO => {
            rO.l.Bh(Jk, OO, !0)
          },
          publishRegulars: OO => {
            rO.l.Bh(uk, OO, !0)
          },
          publishHiddenWaters: OO => {
            rO.l.Bh(Yk, OO, !0)
          },
          publishDialogue: OO => {
            rO.l.Bh(ak, OO, !0)
          },
          publishAutographs: OO => {
            rO.l.Bh(Ak, OO, !0)
          },
          onDailyRewardStarted: OO => {
            jO.playSound(zO, OO.day === vO ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (OO, yO) => {
            jO.playSound(zO, "exp_collect", .35, 1 + .6 * OO / (yO - 1)), rO.l.Bh(GE, OO === yO - 1)
          },
          onDailyRewardItemLanded: OO => {
            jO.playSound(zO, "pickUp", .6, 1 + .15 * OO)
          },
          onMailboxStarted: () => {
            jO.playSound(zO, "rpgMetalClick", .6, 1), jO.playSound(zO, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            jO.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: fd.k,
          requestTracking: OO => {
            jO.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: OO
            })
          },
          requestDungeonEnter: (OO, yO) => {
            jO.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: OO,
              dungeonEnterDifficulty: yO
            })
          },
          requestQuestJump: OO => {
            jO.sendMessageToServer(oO, {
              devQuestsAction: "jump",
              devQuestsQuestId: OO
            })
          },
          requestQuestArrive: (OO, yO) => {
            jO.sendMessageToServer(oO, {
              devQuestsAction: "arrive",
              devQuestsQuestId: OO,
              devQuestsCompletes: yO
            })
          },
          requestForge: OO => {
            let {
              blade: yO,
              guard: EO,
              handle: kO
            } = OO;
            jO.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: yO,
              forgeGuard: EO,
              forgeHandle: kO
            })
          },
          requestDialogue: () => {
            jO.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (OO, yO) => {
            jO.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: OO,
              smugglerSlot: yO
            })
          },
          requestKeepersChairAim: OO => {
            jO.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: OO
            })
          },
          requestReachLogOpen: () => {
            jO.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: OO => {
            jO.sendMessageToServer("skyblockLampLightCommand", OO)
          },
          requestTravel: OO => {
            jO.sendMessageToServer("skyblockMapTravel", OO)
          }
        });
        let dO, BO, HO, hO, tO, gO, RO, KO, cO, FO, ZO, JO, mO, jO, sO = null;
        const iO = qd[null !== EO && void 0 !== EO ? EO : ""],
          qO = (OO, yO) => {
            null !== iO && void 0 !== iO && iO.raises(yO) && jO.setNametagOffset(OO, iO.rise)
          },
          IO = new Kd({
            getLocalHookPosition: () => {
              const OO = YO.getLocalHook();
              return null !== OO && jO.checkValid(OO) ? jO.oR(OO) : null
            },
            playParticles: OO => {
              jO.playParticleEffect(OO)
            },
            vibrate: OO => {
              WO.g.play("fishBite", OO)
            },
            now: () => performance.now()
          }),
          YO = new bd({
            getLineOwner: OO => jO.checkValid(OO) ? jO.getLineOwner(OO) : null,
            isLocalPlayer: OO => jO.isLocalPlayer(OO),
            getHookPosition: OO => {
              const [yO, , EO] = jO.oR(OO);
              return [yO, EO]
            },
            isHushWaiting: () => {
              var OO;
              return "waiting" === (null === (OO = nO.hushWait.getSnapshot()) || void 0 === OO ? void 0 : OO.phase)
            },
            onCastLanded: (OO, yO) => {
              nO.tideCharts.castLanded(OO, yO)
            },
            onLocalHookSettled: () => {
              IO.onLocalHookSettled()
            },
            onLocalWaitEnded: OO => {
              IO.onLocalWaitEnded(OO)
            },
            now: () => performance.now()
          }),
          AO = new Jd({
            now: () => performance.now(),
            playerPosition: () => jO.checkValid(zO) ? jO.oR(zO) : null,
            play: (OO, yO, EO, kO, LO, nO) => jO.playSound(zO, OO, yO, 1, {
              qO: EO,
              maxHearDist: kO,
              refDistance: LO
            }, nO)
          }),
          eO = new Map;
        let SO;
        return {
          plugins: {
            lavaParticles: (0, CO.c)(zO, (() => !AO.listsLava))
          },
          onCreate: OO => {
            jO = OO, sO = new md.SkyblockEntityFacing(OO, iO ? qO : null), nO.portalTransit.resumeArrival(null !== EO && void 0 !== EO ? EO : null), (null !== EO && void 0 !== EO ? EO : LO) === LO && (SO = rO.l.subscribe("appManagerUpdated|menuStack", (OO => {
              const yO = (0, Td.D)(OO);
              "inventory" === (null === yO || void 0 === yO ? void 0 : yO.menu) && "Workbench" === yO.opt && "cross_to_hub" === nO.quests.getTrackedQuestId() && jO.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [kO, LO] of Object.entries(null !== (yO = lO[null !== EO && void 0 !== EO ? EO : ""]) && void 0 !== yO ? yO : {})) {
              var yO;
              eO.set(kO, new ld({
                hasChunk: (yO, EO, kO) => OO.isBlockInLoadedChunk(yO, EO, kO),
                WU: (yO, EO, kO) => OO.blockIdToBlockName(OO.getBlockId(yO, EO, kO)),
                HV: (yO, EO, kO, LO) => {
                  OO.HV(yO, EO, kO, LO)
                },
                playParticles: yO => {
                  OO.playParticleEffect(yO)
                }
              }, LO))
            }
            mO = (0, pd.d)((OO => (0, vy.e)(OO) ? (0, vy.c)(OO) : null)), nO.resolveItemName = (yO, EO) => {
              const kO = OO.getItemStat(zO, yO, "displayName");
              return kO && "object" === typeof kO && "translationKey" in kO ? EO(kO.translationKey, (0, hL.r)(kO.params, Fd.c.shown)) : "string" === typeof kO ? EO(kO) : yO
            }, nO.quests.notifications.onShown = OO => {
              "quest" === OO ? jO.playSound(zO, "magicAccent1", 1, 1) : "skillLevel" === OO ? jO.playSound(zO, "magicAccent1", 1, .6) : "landmark" === OO ? jO.playSound(zO, "trumpetFlare", 1, .6) : "npcNote" === OO ? jO.playSound(zO, "magicAccent2", .8, 1.1) : "started" === OO ? jO.playSound(zO, (0, td.g)("bigDrumSwish"), 1, 1) : jO.playSound(zO, (0, td.g)("rpgHandleSmallLeather"), 1, 1)
            }, nO.forge.onPartSelected = () => {
              jO.playSound(zO, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, nO.forge.onOpened = () => {
              ! function(OO) {
                OO.preloadSounds(wd(4, !0).map((OO => OO.sound)))
              }(OO)
            }, nO.forge.onForgeStarted = (yO, EO, kO) => function(OO, yO, EO, kO, LO) {
              const zO = [],
                nO = [],
                dO = EO => {
                  const kO = OO.playSound(yO, EO.nt ? (0, td.g)(EO.sound) : EO.sound, EO.volume, EO.rate);
                  kO && (nO.push(kO), void 0 !== EO.cutAfter && zO.push(setTimeout((() => {
                    kO.fade(kO.getVolume(), 0, 300)
                  }), EO.cutAfter)))
                };
              for (const BO of wd(EO, kO)) LO ? zO.push(setTimeout((() => {
                dO(BO)
              }), Math.max(0, BO.beat - BO.lead / BO.rate))) : BO.beat !== uE && "magicAccent2" !== BO.sound && "trumpetFlare" !== BO.sound || dO(BO);
              return () => {
                for (const OO of zO) clearTimeout(OO);
                for (const OO of nO) OO.fade(OO.getVolume(), 0, 120)
              }
            }(OO, zO, yO, EO, kO), nO.smuggler.onBought = () => {
              (0, Gd.b)(jO, zO)
            }, nO.compass.register(new wO(nO.map, !0)), nO.compass.register(new wO(nO.map, !1)), nO.compass.register(new DO(nO.map)), nO.compass.register(new UO((() => nO.quests.getSnapshot().compassTarget)));
            for (const EO of ["enemy", "npc"]) nO.compass.register(new bO(nO.map, EO, (yO => OO.checkValid(yO) ? OO.oR(yO) : void 0), (yO => OO.isAlive(yO))))
          },
          onAfterRender: (OO, yO) => {
            const EO = jO.checkValid(zO) ? jO.oR(zO) : null;
            nO.navigation.afterRender(EO, performance.now(), yO), nO.glowtide.afterRender(EO, yO.cameraHeading), nO.tideCharts.afterRender(EO), YO.afterRender()
          },
          onClose: () => {
            var OO, yO, EO, kO, LO, zO, QO, VO, gO, wO, bO, DO, UO, fO, GO;
            SO && rO.l.unsubscribe(SO), null === (OO = mO) || void 0 === OO || OO(), AO.dispose(), null === (yO = sO) || void 0 === yO || yO.dispose(), YO.dispose(), nO.dispose(), null === (EO = dO) || void 0 === EO || EO(), null === (kO = BO) || void 0 === kO || kO(), null === (LO = HO) || void 0 === LO || LO(), null === (zO = hO) || void 0 === zO || zO(), null === (QO = tO) || void 0 === QO || QO(), null === (VO = RO) || void 0 === VO || VO(), null === (gO = undefined) || void 0 === gO || gO(), null === (wO = KO) || void 0 === wO || wO(), null === (bO = cO) || void 0 === bO || bO(), null === (DO = FO) || void 0 === DO || DO(), null === (UO = ZO) || void 0 === UO || UO(), null === (fO = undefined) || void 0 === fO || fO(), null === (GO = JO) || void 0 === GO || GO()
          },
          onPlayerChangeBlock: (OO, yO, kO, LO, dO, BO) => {
            if (OO === zO && "Air" === BO) {
              const OO = jO.getClientOption(zO, "creative");
              nO.skills.predictBlock([yO, kO, LO], dO, OO);
              const BO = function(OO, yO) {
                  if ("hub" === yO || "farming_1" === yO || "mining_1" === yO) return !xO.has(OO) || "hub" !== yO && "mining_1" !== yO ? Object.hasOwn(uO, OO) ? uO[OO] : void 0 : TO
                }(dO, EO),
                HO = ("hub" === EO || "mining_1" === EO) && (VO.Lc.some((OO => OO === dO)) || Object.hasOwn(NO, dO) || "mining_1" === EO && "Block of Coal" === dO);
              OO || void 0 === BO && !HO || jO.HV(yO, kO, LO, null !== BO && void 0 !== BO ? BO : TO)
            }
          },
          onPlayerAttackEntity: (OO, yO) => {
            if (OO !== zO || "Player" !== jO.getEntityType(yO)) return;
            const [EO, kO, LO] = jO.oR(yO);
            jO.burstParticlePreset("critical", [EO, kO + 1, LO], 10)
          },
          onChangeBlockFail: OO => {
            for (const {
                EO: yO
              }
              of OO) nO.skills.rejectBlock(yO)
          },
          onReceivedMessageFromServer: (OO, yO) => {
            if ("skyblockGatedPortal" === OO) {
              var EO;
              const [OO, kO] = yO;
              return void(null === (EO = eO.get(OO)) || void 0 === EO || EO.Th(kO))
            }
            if ("skyblockDailyReward" === OO) return void nO.dailyReward.Th(yO);
            if ("skyblockMailbox" === OO) return void nO.mailbox.Th(yO);
            if ("skyblockPortalTransit" === OO) return void nO.portalTransit.Th(yO);
            if ("skyblockLava" === OO) return void AO.Th(yO);
            if ("skyblockForge" === OO) return void nO.forge.Th(yO);
            if ("skyblockMagmaward" === OO) return void nO.magmaward.Th(yO);
            if ("skyblockGlowtide" === OO) return void nO.glowtide.Th(yO);
            if ("skyblockGlowMeter" === OO) return void nO.glowMeter.Th(yO);
            if ("skyblockHushWait" === OO) return void nO.hushWait.Th(yO);
            if ("skyblockPassage" === OO) {
              const OO = yO;
              return nO.passage.Th(OO), nO.reachLog.receivePassagePhase(OO.passagePhase), FO ??= (0, fO.o)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: nO.passage.show
              }), void nO.keepersChair.receivePassage({
                keepersChairPassagePhase: OO.passagePhase,
                keepersChairPassageNextPhase: OO.passageNextPhase,
                keepersChairPassageTurnsInMs: OO.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === OO) {
              const OO = yO;
              return nO.tideCharts.Th(OO), void(OO.tideCharts.length > 0 && (ZO ??= (0, fO.o)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: nO.tideCharts.show
              })))
            }
            if (OO === XO.x) {
              var kO;
              const {
                hookId: OO,
                waiting: EO
              } = yO;
              return void YO.hookWaiting(OO, null !== (kO = null === EO || void 0 === EO ? void 0 : EO.remainingMs) && void 0 !== kO ? kO : null)
            }
            if ("skyblockBiteTell" === OO) return void IO.receiveTell(yO);
            if ("skyblockSmuggler" === OO) return void nO.smuggler.Th(yO);
            if ("skyblockKeepersChair" === OO) return nO.keepersChair.Th(yO), void nO.lampLight.setAtChair(nO.keepersChair.isAtChair());
            if ("skyblockLampLight" === OO) {
              const OO = yO;
              var LO;
              if (nO.lampLight.Th(OO), OO.lampLightReleasing) cO ??= (0, fO.o)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  nO.lampLight.setRelease(!1)
                }
              });
              else null === (LO = cO) || void 0 === LO || LO(), cO = void 0;
              return
            }
            if ("skyblockRegulars" === OO) return void nO.regulars.Th(yO);
            if ("skyblockHiddenWaters" === OO) return void nO.hiddenWaters.Th(yO);
            if ("skyblockReachLog" === OO) return nO.reachLog.Th(yO), void(KO ??= (0, fO.o)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: tk
              },
              onClick: nO.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === OO) {
              for (const [OO, EO, kO, LO] of yO) jO.HV(OO, EO, kO, LO);
              return
            }
            if ("skyblockHud" === OO) nO.receiveHud(yO);
            else if ("skyblockMap" === OO) nO.map.Th(yO);
            else if (OO === aO.g) nO.skills.Th(yO);
            else if (OO === pO && "dialogue" === yO.kind) nO.dialogue.Th(yO);
            else if (OO === pO) nO.quests.Th(yO);
            else if ("skyblockDungeons" === OO) nO.dungeons.Th(yO);
            else if ("sbCollections" === OO) nO.collections.Th(yO);
            else if ("skyblockQuestGraph" === OO) nO.questGraph.Th(yO);
            else {
              if ("skyblockAutographs" !== OO) return;
              nO.autographs.Th(yO)
            }
            if (!BO && nO.map.getSnapshot().enabled) {
              const OO = (0, fO.o)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: nO.map.show
                }),
                yO = (0, PO.K)(nO.map.show);
              BO = () => {
                OO(), yO()
              }
            }!HO && nO.skills.getSnapshot().enabled && (HO = (0, fO.o)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: nO.skills.show
            })), !RO && nO.collections.getSnapshot().enabled && (RO = (0, fO.o)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: nO.collections.show
            })), !hO && nO.quests.getSnapshot().enabled && (hO = (0, fO.o)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: nO.quests.show
            })), !JO && nO.autographs.getSnapshot().enabled && (JO = (0, fO.o)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: nO.autographs.show
            }));
            const zO = nO.dungeons.getSnapshot().enabled;
            var QO;
            (HO || hO || zO) && gO !== zO && (gO = zO, null === (QO = tO) || void 0 === QO || QO(), tO = (0, fO.o)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: ud
              },
              disabled: !zO,
              panel: !0,
              onClick: nO.dungeons.show
            }));
            dO || (dO = (0, PO.S)((0, GO.createElement)(hd, {
              controller: nO
            }), {
              content: (0, GO.createElement)(Vd, {
                controller: nO
              }),
              onClose: nO.close
            }))
          },
          xh: () => {
            var OO;
            for (const yO of eO.values()) yO.xh();
            AO.xh(), null === (OO = sO) || void 0 === OO || OO.xh(), nO.skills.xh(), nO.quests.xh(), nO.dailyReward.xh(), nO.mailbox.xh(), nO.map.xh()
          }
        }
      }
  },
  65789: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => zO,
      f: () => LO
    });
    var kO = EO(404);
    const LO = (0, kO.nb)([0, 0, -1]),
      zO = [{
        name: "S",
        bearing: (0, kO.nb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, kO.nb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: LO
      }, {
        name: "W",
        bearing: (0, kO.nb)([1, 0, 0])
      }]
  },
  65329: (OO, yO, EO) => {
    function kO(OO, yO, EO) {
      const kO = new Set,
        LO = new ResizeObserver(EO),
        zO = () => {
          const yO = new Set(document.querySelectorAll(OO));
          let zO = !1;
          for (const OO of kO) yO.has(OO) || (LO.unobserve(OO), kO.delete(OO), zO = !0);
          for (const OO of yO) kO.has(OO) || (LO.observe(OO), nO.observe(OO, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), kO.add(OO));
          zO && EO()
        },
        nO = new MutationObserver((yO => {
          yO.some((OO => "attributes" === OO.type)) && EO(), yO.some((yO => function(OO, yO, EO) {
            if ("childList" !== OO.type) return !1;
            for (const kO of OO.addedNodes)
              if (kO instanceof Element && (kO.matches(yO) || kO.querySelector(yO))) return !0;
            for (const kO of OO.removedNodes)
              if (kO instanceof Element)
                for (const OO of EO)
                  if (kO.contains(OO)) return !0;
            return !1
          }(yO, OO, kO))) && zO()
        }));
      nO.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const dO of yO) LO.observe(dO);
      return window.addEventListener("resize", EO), zO(), EO(), () => {
        LO.disconnect(), nO.disconnect(), window.removeEventListener("resize", EO)
      }
    }
    EO.d(yO, {
      b: () => kO
    })
  },
  65792: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO,
      e: () => zO
    });
    var kO = EO(65789);

    function LO(OO, yO, EO) {
      return [100 * (EO.mapMaxX - OO) / (EO.mapMaxX - EO.mapMinX), 100 * (yO - EO.mapMinZ) / (EO.mapMaxZ - EO.mapMinZ)]
    }

    function zO(OO, yO, EO, zO) {
      const [nO, dO] = LO(OO, yO, zO), BO = kO.f - EO;
      return {
        rotation: BO,
        transform: `rotate(${BO}rad) translate(-${nO}%, -${dO}%)`
      }
    }
  },
  11824: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => dO,
      g: () => BO
    });
    var kO = EO(21),
      LO = EO(1611),
      zO = EO(92);
    const nO = {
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

    function dO() {
      return (0, zO.isMobile)() && "function" === typeof navigator.vibrate
    }
    const BO = new class {
      constructor(OO) {
        this.deps = OO, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(OO, yO) {
        var EO;
        if (!this.deps.enabled()) return;
        const kO = nO[OO],
          LO = null !== yO && void 0 !== yO ? yO : kO.pattern;
        if (null === LO) return void console.warn("No vibration pattern for", OO);
        const zO = this.deps.now();
        zO - this.lastAnyAt < 40 && kO.priority < this.playingPriority || zO - (null !== (EO = this.lastAt.get(OO)) && void 0 !== EO ? EO : -1 / 0) < kO.minGapMs || zO < this.playingUntil && kO.priority < this.playingPriority || (this.lastAt.set(OO, zO), this.lastAnyAt = zO, this.playingUntil = zO + LO.reduce(((OO, yO) => OO + yO), 0), this.playingPriority = kO.priority, this.deps.vibrate(LO))
      }
    }({
      vibrate: OO => {
        navigator.vibrate([...OO])
      },
      now: () => performance.now(),
      enabled: () => dO() && kO.e.get("isTouchScreen") && kO.e.get("clientEscMenuOptions").vibration && !(0, LO.f)()
    })
  },
  40989: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => LO,
      f: () => zO
    });
    var kO = EO(58);
    class LO {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(OO) {
        if (OO !== this.value) {
          this.value = OO;
          for (const OO of this.listeners) OO()
        }
      }
      claim(OO) {
        return this.set(OO), () => {
          this.value === OO && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
    }

    function zO(OO) {
      const [yO, EO] = (0, kO.useState)((() => OO.get()));
      return (0, kO.useEffect)((() => (EO(OO.get()), OO.subscribe((() => {
        EO(OO.get())
      })))), [OO]), yO
    }
  },
  44369: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => gO
    });
    var kO = EO(809),
      LO = EO(44161);
    const zO = 1.2,
      nO = {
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
        wB: .5,
        kLO: !1
      },
      dO = {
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
        wB: .5,
        kLO: !1
      },
      BO = {
        physicsBodyDimensions: {
          width: kO.i.eV,
          height: kO.i.Ot
        },
        hitBoxDimensions: {
          width: kO.i.eV + .4,
          height: kO.i.Ot + .6
        },
        eyeHeight: kO.i.Ot * kO.i.playerEyeToHeightRatio,
        rideHeight: kO.i.Ot - .3,
        wB: .5,
        kLO: !1
      },
      HO = {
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
        wB: .5,
        kLO: !1
      },
      QO = {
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
        wB: .5,
        kLO: !1
      },
      hO = {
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
        wB: .5,
        kLO: !1
      },
      VO = {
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
        wB: .5,
        kLO: !1
      },
      tO = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: kO.i.eV,
            height: kO.i.Ot
          },
          hitBoxDimensions: {
            width: kO.i.eV + .4,
            height: kO.i.Ot + .6
          },
          eyeHeight: kO.i.Ot * kO.i.playerEyeToHeightRatio,
          rideHeight: kO.i.Ot - .1,
          wB: LO.d.wB,
          kLO: !0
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
          wB: .5,
          kLO: !1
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
          wB: .5,
          kLO: !1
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
          wB: .5,
          kLO: !1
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
          wB: .5,
          kLO: !1
        },
        Camel: {
          modelScale: zO,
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
          wB: .5,
          kLO: !1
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
          wB: .5,
          kLO: !1
        },
        "Cave Golem": nO,
        "Draugr Zombie": {
          ...BO,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": BO,
        "Frost Golem": nO,
        "Frost Zombie": {
          ...BO,
          defaultPose: "zombie"
        },
        "Frost Skeleton": BO,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: kO.i.eV,
            height: kO.i.Ot
          },
          hitBoxDimensions: {
            width: kO.i.eV + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          wB: .5,
          kLO: !1
        },
        Wolf: HO,
        Bear: QO,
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
          wB: .5,
          kLO: !1
        },
        Stag: hO,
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
          wB: .5,
          kLO: !1
        },
        Gorilla: VO,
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
          wB: .5,
          kLO: !1
        },
        "Draugr Huntress": BO,
        "Magma Golem": nO,
        "Spirit Golem": nO,
        "Spirit Wolf": HO,
        "Spirit Bear": QO,
        "Spirit Stag": hO,
        "Spirit Gorilla": VO,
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
          wB: .5,
          kLO: !1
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
          wB: .5,
          kLO: !1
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
          wB: .5,
          kLO: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: kO.i.eV,
            height: kO.i.Ot
          },
          hitBoxDimensions: {
            width: kO.i.eV + .4,
            height: kO.i.Ot + .6
          },
          eyeHeight: kO.i.Ot * kO.i.playerEyeToHeightRatio,
          rideHeight: kO.i.Ot - .1,
          wB: .5,
          kLO: !1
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
          wB: .5,
          kLO: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: kO.i.eV,
            height: kO.i.Ot
          },
          hitBoxDimensions: {
            width: kO.i.eV + .4,
            height: kO.i.Ot + .6
          },
          eyeHeight: kO.i.Ot * kO.i.playerEyeToHeightRatio,
          rideHeight: kO.i.Ot - .1,
          wB: .5,
          kLO: !1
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
          wB: .5,
          kLO: !1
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
          wB: .5,
          kLO: !1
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
          wB: .5,
          kLO: !1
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
          wB: .5,
          kLO: !1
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
          wB: .5,
          kLO: !1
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
          wB: .5,
          kLO: !1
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
          wB: .5,
          kLO: !1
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
          wB: .5,
          kLO: !1
        },
        Zombie: {
          ...BO,
          defaultPose: "zombie"
        },
        Skeleton: BO,
        Mummy: {
          ...BO,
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
          wB: .5,
          kLO: !1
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
          wB: .5,
          kLO: !1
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
          wB: .5,
          kLO: !1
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
          wB: .5,
          kLO: !1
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
          wB: .5,
          kLO: !1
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
          wB: .5,
          kLO: !1
        },
        "Iron Guardian": dO,
        "Gold Guardian": dO,
        "Diamond Guardian": dO,
        "Moonstone Guardian": dO,
        "Iron Goofy Golem": dO,
        "Gold Goofy Golem": dO,
        "Diamond Goofy Golem": dO,
        "Moonstone Goofy Golem": dO,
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
          wB: .5,
          kLO: !1
        }
      };

    function gO(OO) {
      return tO[OO]
    }
  },
  41987: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => kO
    });
    const kO = {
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
  40909: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO,
      g: () => kO
    });
    const kO = "skyblockSkills",
      LO = "skills_test_gym"
  },
  65815: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  65820: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  65826: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  65835: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  65839: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  65842: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  65846: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  65849: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  65853: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  65858: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  65861: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  65867: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  65873: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  65881: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);