export const id = 34;
export const ids = [34, 72];
export const modules = {
  67415: (II, JI, iI) => {
    var pI = {
      "./combat_1.png": 67418,
      "./dungeon_crumbling_crypt.png": 67427,
      "./dungeon_frozen_hollow.png": 67430,
      "./dungeon_wildwood_grove.png": 67439,
      "./dungeons.png": 67447,
      "./farming_1.png": 67453,
      "./fishing_1.png": 67461,
      "./hub.png": 67465,
      "./island.png": 67473,
      "./mining_1.png": 67480,
      "./mining_1_bridge.png": 67482,
      "./mining_1_gallery.png": 67484,
      "./mining_1_hollow.png": 67489,
      "./mining_1_village.png": 67496
    };

    function rI(II) {
      var JI = mI(II);
      return iI(JI)
    }

    function mI(II) {
      if (!iI.o(pI, II)) {
        var JI = new Error("Cannot find module '" + II + "'");
        throw JI.code = "MODULE_NOT_FOUND", JI
      }
      return pI[II]
    }
    rI.keys = function() {
      return Object.keys(pI)
    }, rI.resolve = mI, II.exports = rI, rI.id = 67415
  },
  7900: (II, JI, iI) => {
    iI.d(JI, {
      d: () => LI,
      e: () => XI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(66),
      EI = iI(1566),
      gI = iI(7909),
      wI = iI(2640),
      MI = iI(4376),
      uI = iI(7915),
      xI = iI(1453);
    const kI = new WeakMap;
    let eI = 0;

    function PI(II) {
      let JI = kI.get(II);
      return void 0 === JI && (JI = eI++, kI.set(II, JI)), JI
    }

    function DI(II) {
      let {
        piece: JI
      } = II;
      return "space" === JI.kind ? (0, xI.jsx)(xI.Fragment, {
        children: JI.text
      }) : (0, xI.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${JI.delayMs}ms`
        },
        children: (0, xI.jsx)(gI.e, {
          text: "icon" === JI.kind ? `[[${JI.icon}]]` : JI.text
        })
      })
    }

    function LI(II) {
      let {
        display: JI
      } = II;
      const {
        selectedLanguage: iI
      } = (0, EI.D)(), pI = (0, mI.useMemo)((() => (0, uI.c)((0, uI.e)(JI).plan.pieces)), [JI, iI.code]);
      return (0, xI.jsxs)("div", {
        className: rI()("Dialogue", {
          DialogueAnimateIn: !1 !== JI.animateIn
        }),
        children: [JI.speakerName && (0, xI.jsx)(wI.c, {
          text: JI.speakerName,
          className: "DialogueSpeaker"
        }), (0, xI.jsx)("p", {
          className: "DialogueLine",
          children: pI.map(((II, JI) => 1 === II.length && "space" === II[0].kind ? II[0].text : (0, xI.jsx)("span", {
            className: "DialogueGlue",
            children: II.map(((II, JI) => (0, xI.jsx)(DI, {
              piece: II
            }, JI)))
          }, JI)))
        })]
      })
    }
    const XI = (0, mI.memo)((function() {
      const II = (0, MI.m)("dialogue");
      return (0, xI.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: II && (0, xI.jsx)(LI, {
          display: II
        }, PI(II))
      })
    }))
  },
  7909: (II, JI, iI) => {
    iI.d(JI, {
      e: () => gI
    });
    var pI = iI(66),
      rI = iI(453),
      mI = iI(2821),
      EI = iI(1453);

    function gI(II) {
      let {
        text: JI
      } = II;
      const iI = [];
      let gI = "";
      return (0, rI.Jc)(JI).forEach(((II, JI) => {
        if ("string" === typeof II || !(0, mI.f)(II.icon)) return void(gI += "string" === typeof II ? II : II.icon);
        const rI = Math.max(0, gI.trimEnd().search(/\S{1,12}$/));
        iI.push((0, EI.jsxs)(pI.Fragment, {
          children: [gI.slice(0, rI), (0, EI.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [gI.slice(rI), (0, EI.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": II.icon,
              children: (0, EI.jsx)(mI.e, {
                itemName: II.icon,
                amount: 0
              })
            })]
          })]
        }, JI)), gI = ""
      })), iI.push(gI), (0, EI.jsx)(EI.Fragment, {
        children: iI
      })
    }
  },
  42145: (II, JI, iI) => {
    iI.d(JI, {
      b: () => rI,
      e: () => mI
    });
    const pI = new WeakMap;

    function rI(II, JI) {
      return pI.set(II, JI), II
    }

    function mI(II) {
      var JI;
      return null !== (JI = pI.get(II)) && void 0 !== JI ? JI : null
    }
  },
  67108: (II, JI, iI) => {
    iI.d(JI, {
      b: () => pI
    });
    class pI {
      constructor(II, JI, iI) {
        this.Mx = II, this.beforeOpen = JI, this.afterClose = iI, this.open = !1, this.De = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.De && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(II) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(II)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.De = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.De || (this.snapshot = this.buildSnapshot(), this.Mx(this.snapshot))
      }
    }
  },
  66787: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      SkyblockEntityFacing: () => gI,
      needsSkyblockEntityFacing: () => EI
    });
    var pI = iI(780),
      rI = iI(4034),
      mI = iI(56031);

    function EI(II, JI) {
      if (II.metaInfo === pI.d || "Iron Guardian" === II.type || "Gold Guardian" === II.type) return !0;
      if ("Pig" === II.type) return "sitting" === II.pose;
      if ("Person" !== II.meshKind || void 0 === II.meshOpts) return !1;
      let iI = null === JI || void 0 === JI ? void 0 : JI.get(II.meshOpts);
      if (void 0 === iI) {
        var mI, EI;
        const pI = (0, rI.j)(II);
        iI = !1, "pig_napoleon" === (null === pI || void 0 === pI || null === (mI = pI.opts.textures) || void 0 === mI ? void 0 : mI.head) ? iI = !0 : "npc_pig_head" === (null === pI || void 0 === pI || null === (EI = pI.opts.textures) || void 0 === EI ? void 0 : EI.head) && (iI = "sitting" === pI.opts.pose || "sitting"), JI && (JI.size >= 256 && JI.clear(), JI.set(II.meshOpts, iI))
      }
      return "sitting" === iI ? "sitting" === II.pose : iI
    }(0, mI.f)("skyblock", ((II, JI) => {
      JI.setFacingTolerance(EI(II) ? 0 : null)
    }));
    class gI {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = II, this.alsoVisit = JI, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = II => {
          var JI;
          const iI = this.api.getEntityInfo(II);
          iI && (EI(iI, this.meshFacingCache) && (this.api.setFacingTolerance(II, 0), this.nextFacing.add(II)), null === (JI = this.alsoVisit) || void 0 === JI || JI.call(this, II, iI))
        }
      }
      Tx() {
        const {
          api: II
        } = this, JI = this.nextFacing;
        II.forEachEntity(this.visit);
        for (const iI of this.facing) JI.has(iI) || II.setFacingTolerance(iI, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = JI
      }
      dispose() {
        for (const II of this.facing) this.api.setFacingTolerance(II, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  67413: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => sg
    });
    var pI = iI(47009);
    const rI = "island";
    var mI = iI(67393);

    function EI(II, JI, iI) {
      const pI = "local" === JI,
        EI = II.background,
        wI = JI => EI ? (0, mI.c)(JI[0] - II.mapOrigin[0], JI[2] - II.mapOrigin[2], EI.bounds) : [50, 50],
        MI = (II.insideDungeon ? [] : II.landmarks).map((II => {
          var JI, pI;
          return {
            id: II.id,
            name: iI(II.visited && II.nameKey ? null !== (JI = II.mapLabelKey) && void 0 !== JI ? JI : II.nameKey : "skyblockGame:mapUnknown"),
            icon: II.visited && null !== (pI = II.icon) && void 0 !== pI ? pI : "unknown",
            visited: II.visited,
            current: !1,
            position: wI(II.position),
            travelKind: "landmark",
            travelId: II.id
          }
        })),
        uI = II.zones.map((JI => {
          var pI;
          return {
            id: JI.id,
            name: iI(JI.visited && JI.nameKey ? JI.nameKey : "skyblockGame:mapUnknown"),
            icon: JI.visited && null !== (pI = JI.icon) && void 0 !== pI ? pI : "unknown",
            visited: JI.visited,
            current: JI.id === II.zoneId,
            position: JI.position,
            thumbnail: JI.visited ? JI.id : void 0,
            travelKind: "zone",
            travelId: JI.id
          }
        })),
        xI = II.insideDungeon || !EI ? [] : II.portals.map((II => {
          var JI;
          return {
            id: II.id,
            name: iI(null !== (JI = II.nameKey) && void 0 !== JI ? JI : "skyblockGame:mapUnknown"),
            icon: II.visited ? "dungeons" === II.destination ? "portal_orange" : "portal" : "unknown",
            visited: II.visited,
            current: !1,
            position: wI(II.position),
            colour: II.colour,
            travelKind: "zone",
            travelId: II.destination
          }
        })),
        kI = pI ? MI : uI,
        eI = kI.filter((II => II.visited)).length,
        PI = EI ? (EI.bounds.mapMaxX - EI.bounds.mapMinX) / (EI.bounds.mapMaxZ - EI.bounds.mapMinZ) : 2,
        DI = EI ? JSON.stringify([EI.bounds, II.mapOrigin]) : "";
      return {
        local: pI,
        points: kI,
        portals: pI ? xI : [],
        progress: kI.length ? iI("skyblockGame:mapDiscovered", {
          current: String(eI),
          total: String(kI.length)
        }) : null,
        percent: kI.length ? 100 * eI / kI.length : 0,
        canTravel: [...kI, ...pI ? xI : []].some((II => II.visited && !II.current)),
        noLandmarks: pI && !II.insideDungeon && 0 === MI.length,
        background: EI ? {
          imageKey: EI.imageKey,
          fallbackImageKey: II.zoneId,
          geometryKey: DI,
          label: iI(EI.labelKey),
          colour: EI.backgroundColour,
          ratio: PI
        } : null,
        connections: gI(II.zones),
        minimap: EI ? {
          imageKey: EI.imageKey,
          fallbackImageKey: II.zoneId,
          geometryKey: DI,
          label: iI(EI.labelKey),
          colour: EI.backgroundColour,
          caption: iI(II.zoneId === rI ? "skyblockGame:zoneIsland" : EI.labelKey),
          width: (EI.bounds.mapMaxX - EI.bounds.mapMinX) / EI.minimapSpan * 100 + "%",
          height: (EI.bounds.mapMaxZ - EI.bounds.mapMinZ) / EI.minimapSpan * 100 + "%",
          markers: [...MI, ...xI]
        } : null
      }
    }

    function gI(II) {
      const JI = new Set;
      return II.flatMap((iI => iI.connections.flatMap((pI => {
        const rI = II.find((II => II.id === pI)),
          mI = [iI.id, pI].sort().join("|");
        return !rI || JI.has(mI) ? [] : (JI.add(mI), [{
          id: `${iI.id}-${pI}`,
          start: iI.position,
          end: rI.position,
          explored: iI.visited && rI.visited
        }])
      }))))
    }
    var wI = iI(67108);
    class MI extends wI.b {}
    const uI = "skyblockMapView";
    class xI extends MI {
      constructor(II, JI, iI) {
        let rI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          mI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          EI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(II, rI, mI), this.requestTravel = JI, this.translate = iI, this.now = EI, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = II => {
          this.tab = II, this.feedbackKey = "", this.emit()
        }, this.travel = (II, JI) => {
          if (!this.map || this.pending || this.De) return;
          const iI = ("zone" === II ? this.map.zones : this.map.landmarks).find((II => II.id === JI));
          if (iI) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in iI && !iI.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (iI.visited)
              if ("zone" === II && JI === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const iI = ++this.nextRequestId;
                this.pending = {
                  requestId: iI,
                  expiresAt: this.now() + pI.b
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: II,
                  mapTravelTargetId: JI,
                  mapTravelRequestId: iI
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
      setTranslator(II) {
        this.translate = II, this.emit()
      }
      jx(II) {
        var JI;
        if (!this.De)
          if ("entities" !== II.kind)
            if ("open" !== II.kind) {
              var iI, pI;
              if ("snapshot" === II.kind)(null === (iI = II.snapshot) || void 0 === iI ? void 0 : iI.zoneId) !== (null === (pI = this.map) || void 0 === pI ? void 0 : pI.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = II.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === II.kind) {
                var rI;
                II.requestId === (null === (rI = this.pending) || void 0 === rI ? void 0 : rI.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (II.requestId === (null === (JI = this.pending) || void 0 === JI ? void 0 : JI.requestId)) {
                var mI;
                this.pending = null, this.feedbackKey = null !== (mI = II.errorKey) && void 0 !== mI ? mI : "", null === II.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = II.entities
      }
      Tx() {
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
          presentation: this.map ? EI(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var kI = iI(468);
    const eI = 67.5 * Math.PI / 180;

    function PI(II, JI) {
      const iI = Math.abs(II);
      if (iI > eI || JI.trackHalfWidth <= 0) return null;
      const pI = JI.trackHalfWidth,
        rI = JI.screenHalfWidth / (JI.tanHalfFovX * Math.max(.5, Math.cos(JI.pitch))),
        mI = Math.min(Math.atan(.6 * pI / rI), .75 * eI),
        EI = rI * Math.tan(mI);
      let gI;
      if (iI <= mI) gI = rI * Math.tan(iI);
      else {
        const II = eI - mI,
          JI = Math.max(0, rI * II / (Math.cos(mI) ** 2 * (pI - EI)) - 1),
          wI = (iI - mI) / II;
        gI = EI + (pI - EI) * (1 + JI) * wI / (1 + JI * wI)
      }
      return 50 + Math.sign(II) * gI * 50 / pI
    }
    class DI {
      constructor(II, JI) {
        this.map = II, this.visited = JI, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = JI ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const II = this.map.getSnapshot().map;
        return !II || II.insideDungeon ? [] : II.landmarks.filter((II => II.visited === this.visited)).map((II => {
          var JI, iI;
          return {
            id: `landmark:${II.id}`,
            position: II.position,
            icon: null !== (JI = II.icon) && void 0 !== JI ? JI : "unknown",
            nameKey: null !== (iI = II.nameKey) && void 0 !== iI ? iI : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class LI {
      constructor(II, JI, iI, pI) {
        this.map = II, this.kind = JI, this.position = iI, this.alive = pI, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = JI, this.range = "enemy" === JI ? 48 : 64, this.limit = 12
      }
      wZ(II) {
        if ("enemy" !== this.kind || this.alive(II.xi)) return this.position(II.xi)
      }
      getPoints() {
        const II = [];
        for (const pI of this.map.getEntities()) {
          if (pI.kind !== this.kind || "enemy" === this.kind && !this.alive(pI.compassEntityId)) continue;
          const rI = this.position(pI.compassEntityId);
          var JI, iI;
          if (rI) II.push({
            id: `${this.kind}:${pI.compassEntityId}`,
            xi: pI.compassEntityId,
            kind: this.kind,
            icon: null !== (JI = pI.icon) && void 0 !== JI ? JI : pI.npcSkin ? `npc_${pI.npcSkin}` : this.kind,
            displayName: pI.displayName,
            position: rI,
            nameKey: null !== (iI = pI.nameKey) && void 0 !== iI ? iI : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return II
      }
    }
    class XI {
      constructor(II) {
        this.map = II, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const II = this.map.getSnapshot().map;
        return !II || II.insideDungeon ? [] : II.portals.map((II => {
          var JI;
          return {
            id: "portal:" + II.id,
            kind: "portal",
            position: II.position,
            nameKey: null !== (JI = II.nameKey) && void 0 !== JI ? JI : "skyblockGame:compassUnvisitedZone",
            icon: II.visited ? "dungeons" === II.destination ? "portal_orange" : "portal" : "unknown",
            colour: II.colour
          }
        }))
      }
    }
    class HI {
      constructor(II) {
        this.target = II, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const II = this.target();
        return II ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: II.position,
          nameKey: II.nameKey
        }] : []
      }
    }

    function qI(II, JI, iI) {
      let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : II.position;
      const rI = pI[0] - JI[0],
        mI = pI[2] - JI[2];
      return {
        ...II,
        position: pI,
        offset: kI.d.computeShortestRotation(iI, (0, kI.Kb)([rI, 0, mI])),
        distance: Math.hypot(rI, pI[1] - JI[1], mI)
      }
    }
    let hI;

    function ZI(II, JI) {
      var iI;
      return (null === (iI = hI) || void 0 === iI ? void 0 : iI.locale) !== JI && (hI = {
        locale: JI,
        near: new Intl.NumberFormat(JI, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(JI, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (II < 10 ? hI.near : hI.far).format(II)
    }
    class KI {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(II) {
        return this.providers.set(II.id, II), this.refreshAt = 0, () => {
          this.providers.get(II.id) === II && (this.providers.delete(II.id), this.refreshAt = 0)
        }
      }
      frame(II, JI, iI) {
        if (iI >= this.refreshAt) {
          this.refreshAt = iI + 200, this.candidates = [];
          for (const JI of this.providers.values()) {
            if (!JI.enabled) continue;
            const iI = JI.getPoints().map((JI => {
              const iI = JI.position;
              return {
                point: JI,
                distance: Math.hypot(iI[0] - II[0], iI[1] - II[1], iI[2] - II[2])
              }
            })).filter((II => II.distance <= JI.range)).sort(((II, JI) => II.distance - JI.distance)).slice(0, JI.limit);
            for (const {
                point: II
              }
              of iI) this.candidates.push({
              provider: JI,
              point: II
            })
          }
        }
        const pI = [];
        for (const {
            point: rI,
            provider: mI
          }
          of this.candidates) {
          if (!mI.enabled) continue;
          const iI = mI.wZ ? mI.wZ(rI) : rI.position;
          if (iI) {
            const mI = qI(rI, II, JI, iI);
            Math.abs(mI.offset) <= eI && pI.push(mI)
          }
        }
        return pI
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var yI = iI(4420),
      cI = iI(66);
    const nI = [{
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
      CI = nI.length;

    function FI(II) {
      return II >= CI ? 1 : II + 1
    }
    const NI = "skyblockQuests",
      AI = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      VI = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function bI(II) {
      let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const iI = Math.max(0, Math.floor(II)),
        pI = Math.floor(iI % 1e3 / 100),
        rI = Math.floor(iI / 1e3),
        mI = rI % 60,
        EI = Math.floor(rI / 60),
        gI = EI % 60,
        wI = Math.floor(EI / 60),
        MI = II => II < 10 ? `0${II}` : String(II),
        uI = JI ? `.${pI}` : "";
      return wI > 0 ? `${wI}:${MI(gI)}:${MI(mI)}${uI}` : `${gI}:${MI(mI)}${uI}`
    }
    const WI = "skyblockDevQuests",
      GI = "none",
      jI = {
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
      oI = "Compressed Messy Stone",
      fI = {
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
      sI = ["Stone", "Diorite", "Andesite", "Granite"],
      tI = new Set(sI),
      SI = (Object.keys(fI), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const TI = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function dI(II, JI) {
      const iI = Math.floor(5 * II / (2 * JI + 1));
      return Math.min(4, Math.max(0, iI))
    }
    var aI = iI(813);
    var OI = iI(38382);
    var YI = iI(66761),
      RI = iI(4411),
      QI = iI(19),
      UI = iI(12527);
    const lI = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      vI = 1e3;

    function zI(II) {
      return Math.max(0, II)
    }

    function BI(II) {
      return 1 + .01 * zI(II)
    }

    function IJ(II) {
      return 1 + .005 * zI(II)
    }

    function JJ(II) {
      return 1 + .005 * zI(II)
    }

    function iJ(II) {
      return .01 * zI(II)
    }

    function pJ(II) {
      return 150 / (150 + zI(II))
    }

    function rJ(II) {
      return 1 + .002 * zI(II)
    }

    function mJ(II) {
      return Math.round(10 * II) / 10
    }

    function EJ(II, JI) {
      switch (II) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: mJ(100 * (IJ(JI) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: mJ(100 * (BI(JI) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: mJ(100 * (JJ(JI) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: mJ(100 * iJ(JI))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: mJ(100 * (1 - pJ(JI)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: mJ(100 * (rJ(JI) - 1))
          }
      }
    }

    function gJ(II) {
      return "farming" === II ? 200 : 100
    }

    function wJ(II, JI) {
      if (!Number.isSafeInteger(II) || II < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const iI = gJ(JI),
        pI = II => function(II, JI) {
          return gJ(II) * JI * (JI + 1) / 2
        }(JI, II);
      let rI = Math.min(vI, Math.floor((Math.sqrt(8 * II / iI + 1) - 1) / 2));
      return rI < vI && pI(rI + 1) <= II ? rI++ : pI(rI) > II && rI--, {
        totalXp: II,
        level: rI,
        xpIntoLevel: II - pI(rI),
        xpForNextLevel: rI === vI ? null : iI * (rI + 1)
      }
    }
    const MJ = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function uJ(II) {
      return MJ.has(II)
    }
    const xJ = new Set(kI.Bb);

    function kJ(II) {
      return xJ.has(II)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const eJ = {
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
      PJ = {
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
      DJ = {
        ...PJ,
        ...Object.fromEntries(Object.entries(SI).map((II => {
          let [JI, iI] = II;
          return [JI, 9 * PJ[iI]]
        })))
      },
      LJ = {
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
      XJ = {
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
    const HJ = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      qJ = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function hJ(II) {
      return `rgb(${qJ[II].join(", ")})`
    }

    function ZJ(II, JI, iI) {
      if (!iI) return II(JI);
      const pI = {};
      for (const [rI, mI] of Object.entries(iI)) pI[rI] = "string" === typeof mI ? mI : II(mI.translationKey);
      return II(JI, pI)
    }
    class KJ {
      constructor(II, JI) {
        this.now = II, this.getJournal = JI, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(II) {
        const JI = yJ(II);
        if (JI) this.pending.push(II);
        else {
          const JI = this.pending.findIndex(yJ);
          this.pending.splice(-1 === JI ? this.pending.length : JI, 0, II)
        }
        return (null === this.current || null !== this.followUp && !JI) && (this.advance(), !0)
      }
      setHeld(II) {
        return this.held = II, !II && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      Tx() {
        const II = this.getJournal(),
          JI = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === JI ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === JI || void 0 === JI ? void 0 : JI.kind) && II && II.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === JI || void 0 === JI ? void 0 : JI.kind)) {
          const II = this.findFollowUp(this.current);
          if ("step" !== (null === II || void 0 === II ? void 0 : II.kind) || II.questId !== JI.questId || II.step.id !== JI.step.id) return this.showFollowUp(II, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(II, JI, iI) {
        var pI, rI, mI, EI;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, II, iI);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, II);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, II, JI);
        const {
          questCompletionKind: gI,
          questCompletionNameKey: wI
        } = this.current, MI = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, uI = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, xI = "step" === (null === (pI = this.followUp) || void 0 === pI ? void 0 : pI.kind) ? this.followUp : null, kI = "explore" === (null === (rI = this.followUp) || void 0 === rI ? void 0 : rI.kind);
        let eI;
        return eI = kI ? II("skyblockGame:questExploreTitle") : null !== xI ? "quest" === gI ? II("skyblockGame:questNextQuestTitle", {
          quest: II(xI.questNameKey)
        }) : II("skyblockGame:questNextStepTitle") : II("started" === gI ? "skyblockGame:questStartedTitle" : "quest" === gI ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? gI : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: eI,
          name: kI ? JI("skyblockGame:questExploreName") : null !== xI ? ZJ(JI, xI.step.nameKey, xI.step.nameParams) : ZJ(JI, wI, MI),
          description: kI ? JI("skyblockGame:questExploreDescription") : null === xI ? null : ZJ(JI, xI.step.descriptionKey, xI.step.descriptionParams),
          reward: null === this.followUp && uI > 0 ? JI("skyblockGame:questCoinRewardSuffix", {
            amount: uI.toLocaleString(iI)
          }) : null,
          iconItem: null !== (mI = null === xI || void 0 === xI ? void 0 : xI.step.questIconItem) && void 0 !== mI ? mI : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== xI && (null === (EI = this.getJournal()) || void 0 === EI ? void 0 : EI.trackedQuestId) === xI.questId ? xI.step.nameKey : null
        }
      }
      getSkillLevelView(II, JI, iI) {
        let {
          skill: pI,
          beforeLevel: rI,
          level: mI
        } = II;
        const EI = EJ(pI, rI),
          gI = EJ(pI, mI);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: JI(`skyblockGame:${pI}`),
          name: JI("skyblockGame:skillLevelUp", {
            to: mI.toLocaleString(iI)
          }),
          description: EI.percent === gI.percent ? null : JI(`${gI.translationKey}Change`, {
            before: EI.percent.toLocaleString(iI),
            after: gI.percent.toLocaleString(iI)
          }),
          reward: null,
          iconItem: HJ[pI],
          accent: hJ(pI),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(II, JI) {
        let {
          landmarkNameKey: iI
        } = II;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: JI("skyblockGame:landmarkDiscovered"),
          name: JI(iI),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(II, JI, iI) {
        let {
          titleKey: pI,
          textKey: rI,
          params: mI = {},
          nameKeys: EI = {},
          iconItem: gI = null
        } = II;
        const wI = {
          ...mI
        };
        for (const [MI, uI] of Object.entries(EI)) wI[MI] = JI(uI);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: JI(pI),
          name: iI(rI, wI),
          description: null,
          reward: null,
          iconItem: gI,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var II;
        if (null !== this.followUp) return 5600;
        switch (null === (II = this.current) || void 0 === II ? void 0 : II.questCompletionKind) {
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
      showFollowUp(II, JI) {
        null === II || this.held ? this.advance() : (this.followUp = II, this.token++, this.shownAt = this.now(), this.expiresAt = null !== JI && void 0 !== JI ? JI : this.shownAt + this.durationMs())
      }
      findFollowUp(II) {
        var JI;
        const iI = this.getJournal();
        if (!iI || this.hasPendingQuestPopup() || yJ(II)) return null;
        const pI = "started" === II.questCompletionKind ? iI.active.some((JI => JI.id === II.questCompletionQuestId)) : "quest" === II.questCompletionKind ? iI.completed.some((JI => JI.id === II.questCompletionQuestId)) : [...iI.active, ...iI.completed].some((JI => JI.id === II.questCompletionQuestId && JI.subquests.some((JI => JI.id === II.questCompletionStepId && "completed" === JI.status))));
        if (!pI) return null;
        if ("quest" === II.questCompletionKind && 0 === iI.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const rI = iI.active.find((II => II.id === iI.trackedQuestId)),
          mI = null !== (JI = null === rI || void 0 === rI ? void 0 : rI.subquests.find((II => "ready" === II.status))) && void 0 !== JI ? JI : null === rI || void 0 === rI ? void 0 : rI.subquests.find((II => "active" === II.status));
        return mI ? {
          kind: "step",
          questId: rI.id,
          questNameKey: rI.nameKey,
          step: mI
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((II => !yJ(II)))
      }
      advance() {
        var II;
        this.current = this.held ? null : null !== (II = this.pending.shift()) && void 0 !== II ? II : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function yJ(II) {
      return cJ(II.questCompletionKind)
    }

    function cJ(II) {
      return "skillLevel" === II || "landmark" === II || "npcNote" === II
    }
    var nJ = iI(67152),
      CJ = iI(67222),
      FJ = iI(66927),
      NJ = iI(4054);
    const AJ = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function VJ(II) {
      const JI = new NJ.j(II);
      return {
        radius: 45,
        squareness: 3,
        wobbles: AJ.map((II => {
          let {
            lobes: iI,
            amount: pI
          } = II;
          return {
            lobes: iI[Math.floor(JI.next() * iI.length)],
            amount: pI[0] + JI.next() * (pI[1] - pI[0]),
            phase: 2 * JI.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function bJ(II) {
      let {
        radius: JI,
        squareness: iI,
        wobbles: pI,
        samples: rI
      } = II;
      const mI = [];
      for (let EI = 0; EI < rI; EI++) {
        const II = 2 * Math.PI * EI / rI,
          gI = Math.cos(II),
          wI = Math.sin(II),
          MI = JI * (Math.abs(gI) ** iI + Math.abs(wI) ** iI) ** (-1 / iI) * pI.reduce(((JI, iI) => {
            let {
              lobes: pI,
              amount: rI,
              phase: mI
            } = iI;
            return JI + rI * Math.sin(pI * II + mI)
          }), 1);
        mI.push(`${(50+MI*gI).toFixed(2)} ${(50+MI*wI).toFixed(2)}`)
      }
      return `M${mI.join("L")}Z`
    }
    var WJ = iI(4891);
    const GJ = ".InGameHeaderContainer, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class jJ {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.De = !1, this.mountCompass = II => {
          var JI;
          if (null === (JI = this.stopLayout) || void 0 === JI || JI.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !II || this.De) return;
          const iI = II.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: II,
            track: iI,
            label: II.querySelector(".SkyblockCompassLabel")
          }, iI.replaceChildren();
          for (let rI = 0; rI < 4; rI++) {
            const II = document.createElement("span");
            II.className = "SkyblockCompassCardinal", iI.appendChild(II), this.cardinals.push(II)
          }
          const pI = (0, FJ.b)(GJ, [II], this.layout);
          this.stopLayout = () => {
            pI(), iI.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = II => {
          this.terrain = this.De ? null : II, this.render(this.frame)
        }, this.mountMinimapSearchArea = II => {
          this.mountSearchArea("minimap", II)
        }, this.mountMapSearchArea = II => {
          this.mountSearchArea("map", II)
        }, this.mountPlayer = II => {
          this.player = this.De ? null : II, this.render(this.frame)
        }, this.mountWaypoint = II => {
          var JI, iI;
          if (null === (JI = this.stopWaypoint) || void 0 === JI || JI.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !II || this.De) return;
          const pI = II.querySelector(".SkyblockQuestWaypointMarker");
          pI.replaceChildren((0, CJ.e)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: II,
            marker: pI,
            clip: II.querySelector(".SkyblockQuestWaypointTextClip"),
            text: II.querySelector(".SkyblockQuestWaypointText"),
            label: II.querySelector(".SkyblockQuestWaypointLabel"),
            distance: II.querySelector(".SkyblockQuestWaypointDistance"),
            hint: II.querySelector(".SkyblockQuestWaypointHint")
          };
          const rI = () => {
              this.waypointMarkerSize = {
                width: pI.offsetWidth,
                height: pI.offsetHeight
              }, this.waypointInset = {
                x: pI.offsetWidth / 2 + 8,
                top: pI.offsetHeight + 8,
                bottom: 8
              }
            },
            mI = new ResizeObserver((() => {
              rI(), this.render(this.frame)
            }));
          mI.observe(pI, {
            box: "border-box"
          });
          const EI = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", EI), null === (iI = window.visualViewport) || void 0 === iI || iI.addEventListener("resize", EI), this.stopWaypoint = () => {
            var II;
            mI.disconnect(), window.removeEventListener("resize", EI), null === (II = window.visualViewport) || void 0 === II || II.removeEventListener("resize", EI)
          }, EI(), rI(), this.render(this.frame)
        }, this.mountWaypointOrigin = II => {
          var JI;
          if (null === (JI = this.stopWaypointOrigin) || void 0 === JI || JI.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = II && !this.De ? Number(II.dataset.notificationToken) : null, II && !this.De && !(0, WJ.b)()) {
            const JI = {
              nameKey: II.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = JI;
            const iI = () => {
                const iI = II.getBoundingClientRect();
                JI.x = (iI.left + iI.width / 2) / window.innerWidth * 100, JI.y = (iI.top + iI.height / 2) / window.innerHeight * 100
              },
              pI = new ResizeObserver(iI);
            pI.observe(II.parentElement), pI.observe(II), window.addEventListener("resize", iI), this.stopWaypointOrigin = () => {
              pI.disconnect(), window.removeEventListener("resize", iI)
            }, iI()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const II = this.compass.root,
            JI = getComputedStyle(II),
            iI = getComputedStyle(document.documentElement),
            pI = parseFloat(iI.fontSize),
            rI = parseFloat(JI.getPropertyValue("--compass-icon-size")) * pI,
            mI = "1" === JI.getPropertyValue("--compass-fit-top").trim(),
            EI = mI ? 1 : 8,
            gI = Array.from(document.querySelectorAll(GJ), (II => {
              var JI;
              return (null !== (JI = II.querySelector(".MiddleTextTop")) && void 0 !== JI ? JI : II).getBoundingClientRect()
            })).filter((II => II.width > 0 && II.height > 0));
          let wI = (parseFloat(iI.getPropertyValue("--notchTop")) || 0) + EI,
            MI = "";
          if (mI) {
            const JI = window.innerWidth / 2,
              iI = II.getBoundingClientRect().height,
              mI = [wI, ...gI.map((II => Math.max(wI, II.bottom + EI)))].sort(((II, JI) => II - JI));
            for (const II of mI) {
              let mI = JI - 8;
              for (const pI of gI) pI.bottom + EI <= II || pI.top >= II + iI + EI || (mI = Math.min(mI, pI.right <= JI ? JI - pI.right - 8 : pI.left - JI - 8));
              const uI = 2 * mI - rI;
              if (uI >= 16 * pI) {
                MI = `${uI}px`, wI = II;
                break
              }
            }
          }
          II.style.maxWidth !== MI && (II.style.maxWidth = MI);
          const uI = II.getBoundingClientRect(),
            xI = this.compassSize.trackHalfWidth;
          if (uI.width > 0) {
            const II = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: II.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * rI / II.width
          }
          if (!MI)
            for (const kI of gI) kI.right > uI.left - 8 && kI.left < uI.right + 8 && (wI = Math.max(wI, kI.bottom + EI));
          II.style.top = `${wI}px`, this.compassSize.trackHalfWidth !== xI && this.render(this.frame)
        }
      }
      mountSearchArea(II, JI) {
        this.searchAreas[II] = this.De ? null : JI, this.render(this.frame)
      }
      render(II) {
        if (this.De) return;
        if (this.frame = II, this.compass && (oJ(this.compass.root, !II), II)) {
          const JI = this.compassSize.trackHalfWidth / 50;
          II.compass.cardinals.forEach(((II, iI) => {
            const pI = this.cardinals[iI];
            pI.textContent !== II.name && (pI.textContent = II.name), oJ(pI, II.hidden), pI.style.translate = II.left * JI + "px"
          }));
          const iI = new Set;
          II.compass.markers.forEach(((pI, rI) => {
            var mI;
            iI.add(pI.id);
            let EI = this.markers.get(pI.id);
            EI || (EI = document.createElement("span"), EI.className = "SkyblockCompassMarker", this.markers.set(pI.id, EI), this.compass.track.appendChild(EI)), EI.dataset.icon !== pI.icon && (EI.dataset.icon = pI.icon, EI.replaceChildren((0, CJ.e)(pI.icon))), EI.style.color = null !== (mI = pI.colour) && void 0 !== mI ? mI : "", EI.style.translate = pI.left * JI + "px", EI.style.zIndex = String(II.compass.markers.length - rI), EI.title !== pI.name && (EI.title = pI.name)
          }));
          for (const [II, pI] of this.markers) iI.has(II) || (pI.remove(), this.markers.delete(II));
          this.compass.label.textContent !== II.compass.label && (this.compass.label.textContent = II.compass.label)
        }
        this.terrain && (oJ(this.terrain, !(null !== II && void 0 !== II && II.minimap)), null !== II && void 0 !== II && II.minimap && (this.terrain.style.transform = II.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", II.minimap.iconRotation)));
        const JI = null === II || void 0 === II ? void 0 : II.searchArea;
        for (const iI of [this.searchAreas.minimap, this.searchAreas.map])
          if (iI && (oJ(iI, !JI), JI)) {
            if (this.searchAreaPath.seed !== JI.shapeSeed && (this.searchAreaPath = {
                seed: JI.shapeSeed,
                d: bJ(VJ(JI.shapeSeed))
              }), iI.dataset.shapeSeed !== JI.shapeSeed) {
              iI.dataset.shapeSeed = JI.shapeSeed;
              for (const II of iI.querySelectorAll("path")) II.setAttribute("d", this.searchAreaPath.d)
            }
            iI.style.left = `${JI.left}%`, iI.style.top = `${JI.top}%`, iI.style.width = `${JI.width}%`, iI.style.height = `${JI.height}%`
          } if (this.player && (oJ(this.player, !(null !== II && void 0 !== II && II.player) || II.player.hidden), null !== II && void 0 !== II && II.player && (this.player.style.left = `${II.player.left}%`, this.player.style.top = `${II.player.top}%`, this.player.style.setProperty("--map-player-rotation", II.player.rotation))), this.waypoint) {
          const {
            root: JI,
            marker: iI,
            clip: pI,
            text: rI,
            label: mI,
            distance: EI,
            hint: gI
          } = this.waypoint, wI = !(null !== II && void 0 !== II && II.waypoint) || null !== II.waypoint.popupToken && II.waypoint.popupToken !== this.waypointOriginToken;
          oJ(JI, wI);
          let MI = 1;
          const uI = this.waypointLaunch;
          if (!wI && uI && II.waypoint.nameKey === uI.nameKey) {
            const II = performance.now();
            uI.startedAt ??= II, MI = Math.min(1, Math.max(0, (II - uI.startedAt - 450) / 1e3)), iI.style.opacity = String(Math.min(1, (II - uI.startedAt) / 150)), 1 === MI && (this.waypointLaunch = null)
          } else iI.style.opacity = "", uI && null !== uI.startedAt && (this.waypointLaunch = null);
          if (JI.classList.toggle("Launching", MI < 1), null !== II && void 0 !== II && II.waypoint) {
            const JI = this.waypointInset,
              wI = "quest_talk" === II.waypoint.markerIcon ? function(II, JI, iI) {
                if (!II.text || null === II.blockHeight || 0 === II.nearness) return II;
                const pI = II.blockHeight / 100 * iI.height,
                  rI = -II.nearness * (fJ * pI + JI.width / 2),
                  mI = II.nearness * (sJ * pI + JI.height / 2);
                return {
                  ...II,
                  text: {
                    x: II.text.x + rI / iI.width * 100,
                    y: II.text.y + mI / iI.height * 100
                  }
                }
              }(II.waypoint, this.waypointMarkerSize, this.viewport) : II.waypoint,
              xI = (0, nJ.b)(wI, JI, this.viewport),
              kI = MI * MI * (3 - 2 * MI),
              eI = MI < 1 ? uI.x + (xI.x - uI.x) * kI : xI.x,
              PI = MI < 1 ? uI.y + (xI.y - uI.y) * kI : xI.y;
            iI.style.translate = `${eI}vw ${PI}vh`, pI.style.clipPath = `inset(${JI.top}px ${JI.x}px ${JI.bottom}px)`, oJ(rI, MI < 1 || !II.waypoint.text), rI.style.opacity = String(1 - II.waypoint.nearness), II.waypoint.text && (rI.style.translate = `${II.waypoint.text.x}vw ${II.waypoint.text.y}vh`), mI.textContent !== II.waypoint.name && (mI.textContent = II.waypoint.name), this.markerIcon !== II.waypoint.markerIcon && (this.markerIcon = II.waypoint.markerIcon, iI.replaceChildren((0, CJ.e)(this.markerIcon))), EI.textContent !== II.waypoint.distance && (EI.textContent = II.waypoint.distance), oJ(gI, null === II.waypoint.hint), null !== II.waypoint.hint && gI.textContent !== II.waypoint.hint && (gI.textContent = II.waypoint.hint)
          }
        }
      }
      dispose() {
        var II, JI;
        this.mountWaypointOrigin(null), this.render(null), null === (II = this.stopLayout) || void 0 === II || II.call(this), this.stopLayout = null, null === (JI = this.stopWaypoint) || void 0 === JI || JI.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.De = !0
      }
    }

    function oJ(II, JI) {
      II.hidden !== JI && (II.hidden = JI)
    }
    const fJ = .55,
      sJ = .6;
    var tJ = iI(67386);
    const SJ = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class TJ {
      constructor(II, JI, iI, pI) {
        this.map = II, this.quests = JI, this.compass = iI, this.display = new jJ, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.De = !1, this.snapshot = null, this.texts = new Map, this.translate = pI
      }
      setTranslator(II, JI) {
        this.translate = II, this.locale = JI, this.metresFormat = new Intl.NumberFormat(JI), this.texts.clear()
      }
      translateCached(II, JI) {
        const iI = void 0 === JI ? II : `${II} ${JI}`;
        let pI = this.texts.get(iI);
        return void 0 === pI && (this.texts.size >= 500 && this.texts.clear(), pI = this.translate(II, void 0 === JI ? void 0 : {
          distance: JI
        }), this.texts.set(iI, pI)), pI
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(II, JI, iI) {
        if (this.De) return;
        if (!II) return this.snapshot = null, void this.display.render(null);
        const pI = this.map.getSnapshot().map,
          rI = iI.cameraHeading,
          EI = {
            ...this.display.compassSize,
            tanHalfFovX: iI.tanHalfFovX,
            pitch: iI.cameraPitch
          },
          gI = [];
        if (pI)
          for (const mI of this.compass.frame(II, rI, JI)) {
            const II = PI(mI.offset, EI);
            null !== II && gI.push({
              ...mI,
              left: II
            })
          }
        const wI = function(II, JI) {
            const iI = [],
              pI = II => "quest" === II.kind ? II.distance - 1 : II.distance,
              rI = [...II].sort(((II, JI) => pI(II) - pI(JI) || II.id.localeCompare(JI.id)));
            for (const mI of rI) {
              let II = !1;
              if ("quest" !== mI.kind)
                for (const pI of iI)
                  if (Math.abs(pI.left - mI.left) < JI) {
                    II = !0;
                    break
                  } II || iI.push(mI)
            }
            return iI
          }(gI, this.display.compassSpacing),
          MI = function(II) {
            let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              iI = null;
            for (const pI of II) Math.abs(pI.offset) <= JI && (!iI || pI.distance < iI.distance || pI.distance === iI.distance && Math.abs(pI.offset) < Math.abs(iI.offset)) && (iI = pI);
            return iI
          }(wI),
          uI = II => {
            var JI;
            return null !== (JI = II.displayName) && void 0 !== JI ? JI : this.translateCached(II.nameKey)
          },
          xI = {
            compass: {
              markers: wI.map((II => ({
                id: II.id,
                icon: II.icon,
                colour: II.colour,
                name: uI(II),
                left: II.left
              }))),
              cardinals: tJ.b.map((II => {
                let {
                  name: JI,
                  bearing: iI
                } = II;
                const pI = PI(kI.d.computeShortestRotation(rI, iI), EI);
                return {
                  name: JI,
                  left: null !== pI && void 0 !== pI ? pI : 0,
                  hidden: null === pI
                }
              })),
              label: MI ? `${uI(MI)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",ZI(MI.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== pI && void 0 !== pI && pI.background) {
          const JI = II[0] - pI.mapOrigin[0],
            iI = II[2] - pI.mapOrigin[2],
            {
              rotation: EI,
              transform: gI
            } = (0, mI.f)(JI, iI, rI, pI.background.bounds);
          xI.minimap = {
            transform: gI,
            iconRotation: -EI + "rad"
          };
          const [wI, MI] = (0, mI.c)(JI, iI, pI.background.bounds);
          xI.player = {
            left: wI,
            top: MI,
            hidden: wI < 0 || MI < 0 || wI > 100 || MI > 100,
            rotation: -EI + "rad"
          }
        }
        const {
          waypoint: eI
        } = this.quests.getSnapshot();
        if ("search" === (null === eI || void 0 === eI ? void 0 : eI.questMarkerIcon) && null !== pI && void 0 !== pI && pI.background) {
          const {
            bounds: II
          } = pI.background, [JI, iI] = (0, mI.c)(eI.position[0] - pI.mapOrigin[0], eI.position[2] - pI.mapOrigin[2], II);
          xI.searchArea = {
            left: JI,
            top: iI,
            width: 6400 / (II.mapMaxX - II.mapMinX),
            height: 6400 / (II.mapMaxZ - II.mapMinZ),
            shapeSeed: eI.nameKey
          }
        }
        const DI = this.quests.getNotificationSnapshot(),
          LI = "completion" === (null === DI || void 0 === DI ? void 0 : DI.phase) && !cJ(DI.kind);
        if (eI && !LI) {
          const JI = Math.hypot(...eI.position.map(((JI, iI) => JI - II[iI]))),
            pI = Math.round(JI),
            rI = "talk" === eI.questMarkerIcon ? Math.min(1, Math.max(0, (10 - JI) / 5)) : 0,
            mI = iI.projectWorldPosToViewport(eI.position),
            EI = mI && iI.projectWorldPosToViewport([eI.position[0], eI.position[1] - 1, eI.position[2]]);
          xI.waypoint = {
            ...iI.projectWorldPosToScreenPos(eI.position),
            text: mI,
            nearness: rI * rI * (3 - 2 * rI),
            blockHeight: mI && EI ? EI.y - mI.y : null,
            name: this.translateCached(eI.nameKey),
            nameKey: eI.nameKey,
            markerIcon: eI.questMarkerIcon ? SJ[eI.questMarkerIcon] : "quest",
            popupToken: (null === DI || void 0 === DI ? void 0 : DI.waypointNameKey) === eI.nameKey ? DI.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(pI)),
            hint: "search" === eI.questMarkerIcon && Math.hypot(eI.position[0] - II[0], eI.position[2] - II[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = xI, this.display.render(xI)
      }
      dispose() {
        this.De = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const dJ = "skyblockSkillsView";
    class aJ extends MI {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          iI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : II => II,
          pI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          rI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : II => II;
        super(II, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = JI, this.translate = iI, this.locale = pI, this.itemName = rI, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = II => {
          this.selected = II, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(II, JI, iI) {
        this.translate = II, JI !== this.locale && (this.numberFormat = new Intl.NumberFormat(JI)), this.locale = JI, this.itemName = iI, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(II) {
        let JI = this.skillText.get(II);
        return JI || (JI = {
          label: this.translate(`skyblockGame:${II}`),
          description: this.translate(`skyblockGame:${II}Description`)
        }, this.skillText.set(II, JI)), JI
      }
      sources(II) {
        if ("mining" === II || "fishing" === II) return this.buildSources(II);
        let JI = this.sourceText.get(II);
        return JI || (JI = this.buildSources(II), this.sourceText.set(II, JI)), JI
      }
      buildSources(II) {
        const JI = this.translate;
        return "exploration" === II ? [JI("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), JI("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === II ? [JI("skyblockGame:logSource", {
          xp: this.number(eJ["Maple Log"])
        })] : "combat" === II ? [JI("skyblockGame:creatureKillSource"), JI("skyblockGame:noEnvironmentalXp")] : "farming" === II ? [JI("skyblockGame:cropSource", {
          xp: this.number(LJ["Wheat|FreshlyGrown"])
        }), JI("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), JI("skyblockGame:noYoungCropXp")] : Object.entries("mining" === II ? DJ : XJ).map((II => {
          let [iI, pI] = II;
          return JI("skyblockGame:itemXpSource", {
            item: this.itemName(iI),
            xp: this.number(pI)
          })
        }))
      }
      number(II) {
        return this.numberFormat.format(II)
      }
      benefit(II, JI) {
        const iI = EJ(II, JI);
        return this.translate(iI.translationKey, {
          bonus: this.number(iI.percent)
        })
      }
      jx(II) {
        if (!this.De) {
          if ("snapshot" === II.kind) this.progress = II.progress, this.pending.clear(), this.recent = null;
          else if ("award" === II.kind && this.progress) {
            const {
              award: JI
            } = II;
            this.progress = {
              ...this.progress,
              [JI.skill]: JI.after
            };
            for (const [II, pI] of this.pending) pI.skill === JI.skill && this.pending.delete(II);
            const iI = JI.after.level > JI.before.level;
            this.recordGain(JI.skill, JI.amount, iI ? ++this.nextLevelUpToken : null), iI && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: JI.skill,
              beforeLevel: JI.before.level,
              level: JI.after.level
            })
          } else {
            if ("rejectBlock" === II.kind) return void this.rejectBlock(II.position);
            if ("open" === II.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(II, JI, iI) {
        if (!this.progress || this.De || iI) return;
        const pI = function(II, JI) {
          const iI = II.split("|")[0];
          return "Air" === JI || JI === `Barkless ${II}` ? Object.hasOwn(eJ, iI) ? {
            skill: "foraging",
            amount: eJ[iI]
          } : "Air" !== JI ? null : Object.hasOwn(DJ, II) ? {
            skill: "mining",
            amount: DJ[II]
          } : uJ(II) ? {
            skill: "farming",
            amount: 10
          } : kJ(II) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(LJ, II) ? {
            skill: "farming",
            amount: LJ[II]
          } : Object.hasOwn(fI, II) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(JI, "Air");
        if (!pI) return;
        const rI = II.join(",");
        if (this.pending.has(rI)) return;
        const mI = this.predictedProgress(pI.skill).totalXp + pI.amount;
        Number.isSafeInteger(mI) && (this.pending.set(rI, {
          ...pI,
          expires: this.now() + 2e3
        }), this.recordGain(pI.skill, 0), this.emit())
      }
      rejectBlock(II) {
        this.pending.delete(II.join(",")) && this.emit()
      }
      Tx() {
        if (this.De) return;
        let II = !1;
        for (const [JI, iI] of this.pending) iI.expires <= this.now() && (this.pending.delete(JI), II = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, II = !0), II && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(II, JI) {
        var iI, pI;
        let rI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const mI = (null === (iI = this.recent) || void 0 === iI ? void 0 : iI.skill) === II && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          EI = (null === (pI = this.recent) || void 0 === pI ? void 0 : pI.skill) === II && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: II,
          confirmed: mI + JI,
          expires: this.now() + 3e3,
          levelUpToken: null !== rI && void 0 !== rI ? rI : EI
        }
      }
      pendingXp(II) {
        let JI = 0;
        for (const iI of this.pending.values()) iI.skill === II && (JI += iI.amount);
        return JI
      }
      predictedProgress(II) {
        const JI = this.progress[II],
          iI = this.pendingXp(II);
        return iI ? wJ(JI.totalXp + iI, II) : JI
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var II, JI, iI;
        const pI = this.progress ? lI.map((II => {
            const JI = this.predictedProgress(II);
            return {
              ...this.text(II),
              icon: HJ[II],
              benefit: this.benefit(II, JI.level),
              sources: this.sources(II),
              id: II,
              selected: II === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(JI.level)
              }),
              xp: null === JI.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(JI.xpIntoLevel),
                target: this.number(JI.xpForNextLevel)
              }),
              percent: null === JI.xpForNextLevel ? 100 : Math.min(100, JI.xpIntoLevel / JI.xpForNextLevel * 100)
            }
          })) : [],
          rI = pI.find((II => {
            var JI;
            return II.id === (null === (JI = this.recent) || void 0 === JI ? void 0 : JI.skill)
          })),
          mI = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: pI,
          detail: null !== (II = pI.find((II => II.selected))) && void 0 !== II ? II : null,
          overallLevel: this.progress ? lI.reduce(((II, JI) => II + this.predictedProgress(JI).level), 0) : null,
          hud: rI && mI > 0 ? {
            skill: rI,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(mI)
            }),
            levelUpToken: null !== (JI = null === (iI = this.recent) || void 0 === iI ? void 0 : iI.levelUpToken) && void 0 !== JI ? JI : null,
            colour: hJ(rI.id)
          } : null
        }
      }
    }
    const OJ = Math.max(1600, 600, 950) + 400,
      YJ = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      RJ = "skyblockQuestsView",
      QJ = "skyblockQuestNotificationView";
    class UJ extends MI {
      constructor(II, JI, iI) {
        let rI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          mI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          EI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          gI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(II, rI, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = JI, this.translate = iI, this.now = mI, this.locale = EI, this.publishNotification = gI, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var II, JI;
          this.selected = null !== (II = null === (JI = this.authoritative) || void 0 === JI ? void 0 : JI.trackedQuestId) && void 0 !== II ? II : null, this.show()
        }, this.select = II => {
          this.selected = II, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const II = this.snapshot.detail;
          !this.De && null !== II && void 0 !== II && II.canTrack && (this.trackReplyDeadline = this.now() + pI.b, this.requestTracking(II.id), this.emit())
        }, this.viewDialogue = () => {
          const II = this.snapshot.detail;
          var JI;
          II && (null === (JI = this.onViewDialogue) || void 0 === JI || JI.call(this, II.id))
        }, this.notifications = new KJ(mI, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var II, JI;
        return null !== (II = null === (JI = this.authoritative) || void 0 === JI ? void 0 : JI.trackedQuestId) && void 0 !== II ? II : null
      }
      notify(II) {
        !this.De && this.notifications.enqueue(II) && this.emitNotification()
      }
      setNotificationsHeld(II) {
        (this.notifications.setHeld(II) || II) && this.emitNotification()
      }
      Tx() {
        var II, JI;
        if (this.De) return;
        this.notifications.Tx() && this.emitNotification();
        let iI = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, iI = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, iI = !0);
        const pI = lJ(this.authoritative);
        null !== pI && void 0 !== pI && null !== (II = pI.questClock) && void 0 !== II && II.running && this.clockText(pI) !== (null === (JI = this.snapshot.tracked) || void 0 === JI ? void 0 : JI.clock) && (iI = !0), iI && this.emit()
      }
      setTranslator(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = II, this.locale = JI, this.emitNotification(), this.emit()
      }
      jx(II) {
        if (!this.De)
          if ("completion" === II.kind) this.notify(II.questCompletion);
          else if ("landmark" === II.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: II.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === II.kind) {
          var JI, iI, pI;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: II.npcNoteTitleKey,
            textKey: II.npcNoteTextKey,
            params: null !== (JI = II.npcNoteParams) && void 0 !== JI ? JI : {},
            nameKeys: null !== (iI = II.npcNoteNameKeys) && void 0 !== iI ? iI : {},
            iconItem: null !== (pI = II.npcNoteIconItem) && void 0 !== pI ? pI : null
          })
        } else if ("open" === II.kind) this.show();
        else if ("guidance" === II.kind) this.waypoint = II.waypoint, this.compassTarget = II.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === II.kind) {
          this.authoritative = II.snapshot, this.notifications.Tx() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const JI = this.trackedStepPulse;
          this.updateTrackedStepPulse(II.snapshot), this.emit(), this.trackedStepPulse > JI && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.De || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var II;
        return null !== (II = this.translateWithIcons) && void 0 !== II ? II : this.translate
      }
      clockText(II) {
        const JI = II.questClock;
        if (!JI) return null;
        const iI = JI.elapsedMs + (JI.running ? this.now() - this.receivedAt : 0);
        return void 0 === JI.countdownFromMs ? bI(iI, !1) : bI(1e3 * Math.ceil(Math.max(0, JI.countdownFromMs - iI) / 1e3), !1)
      }
      updateTrackedStepPulse(II) {
        var JI, iI, pI;
        const rI = lJ(II);
        if (!rI) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const mI = II => rI.subquests.filter((JI => II(JI.status))).map((II => II.id)),
          EI = mI((II => "completed" === II || "skipped" === II)),
          gI = mI((II => "locked" !== II)),
          wI = (null === (JI = this.trackedSteps) || void 0 === JI ? void 0 : JI.questId) === rI.id && rI.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (wI) {
          const II = EI.filter((II => !wI.finished.has(II))),
            JI = mI((II => "active" === II || "ready" === II)).filter((II => !wI.unlocked.has(II)));
          II.length > 0 && this.trackedStepPulse++, (II.length > 0 || JI.length > 0) && (this.trackedChange = {
            finished: new Set(II),
            unlocked: new Set(JI),
            expiresAt: this.now() + OJ
          })
        } else {
          var MI;
          this.trackedStepPulse = (null === (MI = this.trackedSteps) || void 0 === MI ? void 0 : MI.questId) === rI.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: rI.id,
          progress: rI.progress,
          finished: new Set([...null !== (iI = null === wI || void 0 === wI ? void 0 : wI.finished) && void 0 !== iI ? iI : [], ...EI]),
          unlocked: new Set([...null !== (pI = null === wI || void 0 === wI ? void 0 : wI.unlocked) && void 0 !== pI ? pI : [], ...gI])
        }
      }
      entry(II, JI) {
        var iI, pI;
        const rI = II.id === (null === (iI = this.authoritative) || void 0 === iI ? void 0 : iI.trackedQuestId),
          mI = null !== this.trackReplyDeadline,
          EI = this.questTextTranslator(),
          gI = II.subquests.map((JI => {
            var iI, pI, mI, gI, wI, MI;
            const uI = null !== (iI = JI.handInNpcName) && void 0 !== iI ? iI : II.giverName,
              xI = this.translate("skyblockGame:progress", {
                current: JI.progress.toLocaleString(this.locale),
                target: JI.target.toLocaleString(this.locale)
              }),
              kI = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: uI ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [JI.status],
              eI = "active" === JI.status || "ready" === JI.status;
            return {
              id: JI.id,
              name: ZJ(EI, JI.nameKey, JI.nameParams),
              description: ZJ(EI, JI.descriptionKey, JI.descriptionParams),
              progress: xI,
              status: JI.status,
              statusLabel: kI ? this.translate(kI, {
                npc: uI
              }) : xI,
              iconItem: eI && null !== (pI = JI.questIconItem) && void 0 !== pI ? pI : null,
              barPercent: "active" === JI.status && JI.showsProgressBar ? Math.min(100, 100 * JI.progress / JI.target) : null,
              justFinished: rI && null !== (mI = null === (gI = this.trackedChange) || void 0 === gI ? void 0 : gI.finished.has(JI.id)) && void 0 !== mI && mI,
              justUnlocked: rI && null !== (wI = null === (MI = this.trackedChange) || void 0 === MI ? void 0 : MI.unlocked.has(JI.id)) && void 0 !== wI && wI
            }
          }));
        return {
          id: II.id,
          name: ZJ(EI, II.nameKey, II.nameParams),
          description: ZJ(EI, II.descriptionKey, II.descriptionParams),
          progress: JI ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: II.progress.toLocaleString(this.locale),
            target: II.target.toLocaleString(this.locale)
          }),
          completed: JI,
          tracked: rI,
          selected: II.id === this.selected,
          canTrack: !JI && !rI && !mI,
          trackLabel: this.translate(rI ? "skyblockGame:trackingQuest" : mI ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== II.id,
          subquests: gI,
          focusStep: null !== (pI = gI.find((II => null !== II.barPercent))) && void 0 !== pI ? pI : null,
          clock: this.clockText(II)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var II, JI, iI, pI, rI, mI, EI, gI, wI, MI;
        const uI = [...null !== (II = null === (JI = this.authoritative) || void 0 === JI ? void 0 : JI.active) && void 0 !== II ? II : [], ...null !== (iI = null === (pI = this.authoritative) || void 0 === pI ? void 0 : pI.completed) && void 0 !== iI ? iI : []];
        var xI, kI, eI, PI;
        uI.some((II => II.id === this.selected)) || (this.selected = null !== (xI = null !== (kI = null === (eI = this.authoritative) || void 0 === eI ? void 0 : eI.trackedQuestId) && void 0 !== kI ? kI : null === (PI = uI[0]) || void 0 === PI ? void 0 : PI.id) && void 0 !== xI ? xI : null);
        const DI = null !== (rI = null === (mI = this.authoritative) || void 0 === mI ? void 0 : mI.active.map((II => this.entry(II, !1)))) && void 0 !== rI ? rI : [];
        DI.sort(((II, JI) => Number(JI.tracked) - Number(II.tracked)));
        const LI = null !== (EI = null === (gI = this.authoritative) || void 0 === gI ? void 0 : gI.completed.map((II => this.entry(II, !0)))) && void 0 !== EI ? EI : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: DI,
          completed: LI,
          completedExpanded: this.completedExpanded,
          detail: null !== (wI = [...DI, ...LI].find((II => II.selected))) && void 0 !== wI ? wI : null,
          tracked: null !== (MI = DI.find((II => II.tracked))) && void 0 !== MI ? MI : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function lJ(II) {
      var JI;
      return null !== (JI = null === II || void 0 === II ? void 0 : II.active.find((JI => JI.id === II.trackedQuestId))) && void 0 !== JI ? JI : null
    }
    const vJ = "skyblockDungeonsView";
    class zJ extends MI {
      constructor(II, JI) {
        let iI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          pI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(II, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = JI, this.locale = iI, this.requestEnter = pI, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = II => {
          this.selected = II, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const II = this.pickerEntry(),
            JI = null === II || void 0 === II ? void 0 : II.difficulties[this.pageIndex];
          void 0 !== JI && null !== JI.unlockedBoss && (this.close(), this.requestEnter(II.id, JI.difficulty))
        }
      }
      setTranslator(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = II, this.locale = JI, this.emit()
      }
      jx(II) {
        var JI, iI;
        if (!this.De) return "open" === II.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== II.kind ? "snapshot" === II.kind && (this.authoritative = II.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (JI = null === (iI = this.pickerEntry()) || void 0 === iI ? void 0 : iI.difficulties.length) && void 0 !== JI ? JI : 1) - 1)), null === II.snapshot && this.open ? this.close() : this.emit()) : this.choose(II.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(II) {
        var JI;
        const iI = null === (JI = this.authoritative) || void 0 === JI ? void 0 : JI.dungeons.find((JI => JI.id === II));
        void 0 !== iI ? this.open && this.pickerDungeonId === II || (this.pickerDungeonId = II, this.pageIndex = Math.max(0, iI.difficulties.findLastIndex((II => null !== II.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${II}`)
      }
      turnTo(II) {
        var JI, iI;
        const pI = null !== (JI = null === (iI = this.pickerEntry()) || void 0 === iI ? void 0 : iI.difficulties.length) && void 0 !== JI ? JI : 0;
        II < 0 || II >= pI || II === this.pageIndex || (this.pageIndex = II, this.emit())
      }
      pickerEntry() {
        var II, JI;
        return null !== (II = null === (JI = this.authoritative) || void 0 === JI ? void 0 : JI.dungeons.find((II => II.id === this.pickerDungeonId))) && void 0 !== II ? II : null
      }
      difficulty(II) {
        const JI = II.completions > 0,
          iI = null === II.bestMs ? null : bI(II.bestMs);
        return {
          difficulty: II.difficulty,
          label: this.translate(AI[II.difficulty]),
          colour: VI[II.difficulty],
          beaten: JI,
          bestTime: iI,
          completions: II.completions,
          summary: JI ? [null === iI ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: iI
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: II.completions.toLocaleString(this.locale)
          })].filter((II => null !== II)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(II) {
        const JI = II.difficulties.map((II => this.difficulty(II))),
          iI = JI.filter((II => II.beaten)).length;
        return {
          id: II.id,
          name: this.translate(II.nameKey),
          selected: II.id === this.selected,
          beatenSummary: `${iI} / ${JI.length}`,
          difficulties: JI
        }
      }
      picker() {
        const II = this.pickerEntry();
        if (null === II || 0 === II.difficulties.length) return null;
        const JI = II.difficulties.map(((JI, iI) => {
          var pI, rI, mI, EI;
          const gI = JI.unlockedBoss,
            wI = null === gI ? this.lockedHint(II, iI) : null;
          return {
            ...this.difficulty(JI),
            unlocked: null !== gI,
            bossName: null === gI ? null : this.translate(gI.bossNameKey),
            bossMobType: null !== (pI = null === gI || void 0 === gI ? void 0 : gI.bossMobType) && void 0 !== pI ? pI : null,
            bossMobVariation: null !== (rI = null === gI || void 0 === gI ? void 0 : gI.bossMobVariation) && void 0 !== rI ? rI : null,
            lockedHint: null !== (mI = null === wI || void 0 === wI ? void 0 : wI.text) && void 0 !== mI ? mI : null,
            lockedHintHighlight: null !== (EI = null === wI || void 0 === wI ? void 0 : wI.highlight) && void 0 !== EI ? EI : null,
            current: iI === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(II.nameKey),
          pages: JI,
          page: JI[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < JI.length - 1
        }
      }
      lockedHint(II, JI) {
        var iI, pI, rI;
        if (0 === JI && "number" === typeof II.combatLevelLock) {
          const JI = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: II.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: JI,
            colour: hJ("combat"),
            icon: HJ.combat
          })
        }
        const mI = null !== (iI = null === (pI = this.authoritative) || void 0 === pI ? void 0 : pI.dungeons) && void 0 !== iI ? iI : [],
          EI = JI > 0 ? II : null !== (rI = mI[mI.indexOf(II) - 1]) && void 0 !== rI ? rI : null,
          gI = JI > 0 ? II.difficulties[JI - 1] : null === EI || void 0 === EI ? void 0 : EI.difficulties[0];
        if (null === EI || void 0 === gI) return null;
        const wI = this.translate(EI.nameKey);
        if (null === gI.unlockedBoss) return EI === II ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, gI.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: wI
        }, gI.difficulty);
        const MI = this.translate(gI.unlockedBoss.bossNameKey);
        return EI === II ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: MI
        }, gI.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: MI,
            dungeon: wI
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(II, JI, iI) {
        return this.hintHighlighting(II, JI, "difficulty", {
          name: this.translate(AI[iI]),
          colour: VI[iI],
          icon: null
        })
      }
      hintHighlighting(II, JI, iI, pI) {
        let {
          name: rI,
          colour: mI,
          icon: EI
        } = pI;
        const gI = this.translate(II, {
          ...JI,
          [iI]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(II, {
            ...JI,
            [iI]: rI
          }),
          highlight: 2 === gI.length ? {
            before: gI[0],
            name: rI,
            after: gI[1],
            colour: mI,
            icon: EI
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var II, JI, iI;
        const pI = null !== (II = null === (JI = this.authoritative) || void 0 === JI ? void 0 : JI.dungeons) && void 0 !== II ? II : [];
        var rI, mI;
        pI.some((II => II.id === this.selected)) || (this.selected = null !== (rI = null === (mI = pI[0]) || void 0 === mI ? void 0 : mI.id) && void 0 !== rI ? rI : null);
        const EI = pI.map((II => this.entry(II)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: EI,
          detail: null !== (iI = EI.find((II => II.selected))) && void 0 !== iI ? iI : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const BJ = ["mining", "farming", "foraging", "fishing", "combat"],
      Ii = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      Ji = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function ii() {
      for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
      return JI.map(((II, JI) => ({
        amount: II,
        coins: Ii[JI],
        xp: Ji[JI]
      })))
    }
    const ri = ii(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      mi = ii(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      Ei = ii(50, 100, 250, 500, 1e3, 2500, 5e3),
      gi = ii(25, 50, 100, 250, 500, 1e3),
      wi = ii(10, 25, 50, 100, 250, 500, 1e3),
      Mi = ii(1, 5, 10, 25, 50);

    function ui(II, JI) {
      return {
        id: II,
        category: "fishing",
        item: JI,
        drops: [JI],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wi
      }
    }
    const xi = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: mi
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: Ei
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: Ei
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: gi
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: gi
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: mi
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: ri
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: ri
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: ri
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: Ei
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: mi
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: mi
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: mi
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: Ei
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: Ei
      }, ui("wheatfish", "Wheatfish"), ui("darter", "Darter"), ui("sunset_minnow", "Sunset Minnow"), ui("root_flounder", "Root Flounder"), ui("greenfin_loach", "Greenfin Loach"), ui("red_strongfish", "Red Strongfish"), ui("green_strongfish", "Green Strongfish"), ui("boomerang_fish", "Boomerang Fish"), ui("seahorse", "Seahorse"), ui("spined_stickleback", "Spined Stickleback"), ui("moon_strongfish", "Moon Strongfish"), ui("boulder_bass", "Boulder Bass"), ui("grass_snapper", "Grass Snapper"), ui("crystal_wheatfish", "Crystalized Wheatfish", Mi), ui("moonstone_pupfish", "Moonstone Pupfish", Mi), ui("reedglass_minnow", "Reedglass Minnow"), ui("mangrove_herring", "Mangrove Herring"), ui("mudline_perch", "Mudline Perch"), ui("coastal_mullet", "Coastal Mullet"), ui("reef_sardine", "Reef Sardine"), ui("root_perch", "Root Perch"), ui("driftwood_catfish", "Driftwood Catfish"), ui("aether_minnow", "Aether Minnow"), ui("needlefish", "Tri-Pointed Needlefish"), ui("threadfin_bream", "Threadfin Bream"), ui("mudbelly_tilapia", "Mudbelly Tilapia"), ui("rotslab_eel", "Rotslab Eel"), ui("polarflash_electron", "Polarflash Electron"), ui("mireback_carp", "Mireback Carp"), ui("blackwater_bream", "Blackwater Bream"), ui("stone_grouper", "Stone Grouper"), ui("shadeback_ray", "Shadeback Ray"), ui("glacial_silverfish", "Glacial Silverfish"), ui("hatchetfish", "Hatchetfish"), ui("moonlit_boomerang", "Moonlit Boomerang Fish"), ui("murkborne_ray", "Murkborne Ray"), ui("bamboo_catfish", "Bamboo Catfish"), ui("mossback_arapaima", "Mossback Arapaima"), ui("murk_stingray", "Murk Stingray"), ui("channel_sawfish", "Channel Sawfish"), ui("boned_sturgeon", "Boned Sturgeon"), ui("oarfish", "Oarfish"), ui("snakehead", "Snakehead", Mi), ui("eldertide_leviathan", "Eldertide Leviathan", Mi), ui("pithead", "Pithead"), ui("electric_eel", "Electric Eel"), ui("shadow_darter", "Shadow Darter"), ui("abyss_carp", "Abyss Carp"), ui("nomai_moray", "Nomai Moray"), ui("silver_dragonfish", "Silver Dragonfish"), ui("giant_moray", "Giant Moray"), ui("coelacanth", "Coelacanth", Mi), ui("frost_herring", "Frost Herring"), ui("permafrost_halibut", "Permafrost Halibut"), ui("glacial_lanternfish", "Glacial Lanternfish"), ui("frozen_grenadier", "Frozen Grenadier"), ui("blackfin_icefish", "Blackfin Icefish"), ui("moonfish", "Moonfish"), ui("alpha_strongfish", "Alpha Moon Strongfish"), ui("deep_lanternfish", "Deepwater Lanternfish", Mi), ui("pearlescent_moonfish", "Pearlescent Moonfish", Mi), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: mi
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: gi
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: gi
      }],
      ki = (new Map(xi.map((II => [II.id, II]))), new Map),
      ei = new Map;
    for (const tg of xi) {
      for (const [II, JI] of Object.entries(null !== (Pi = tg.blocks) && void 0 !== Pi ? Pi : {})) {
        var Pi;
        ki.set(II, {
          collection: tg,
          amount: JI
        })
      }
      for (const II of null !== (Di = tg.drops) && void 0 !== Di ? Di : []) {
        var Di;
        ei.set(II, tg)
      }
    }

    function Li(II, JI) {
      let iI = 0;
      for (; iI < II.tiers.length && JI >= II.tiers[iI].amount;) iI++;
      return iI
    }
    const Xi = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function Hi(II) {
      return Xi[II - 1]
    }
    const qi = "skyblockCollectionsView";
    class Zi extends MI {
      constructor(II, JI) {
        let iI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          pI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : II => II;
        super(II, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = JI, this.locale = iI, this.itemName = pI, this.counts = null, this.category = "mining", this.selected = xi[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = II => {
          this.category = II, this.selected = this.inCategory(II)[0].id, this.emit()
        }, this.select = II => {
          this.selected = II, this.emit()
        }
      }
      setTranslator(II, JI, iI) {
        this.translate = II, this.locale = JI, this.itemName = iI, this.emit()
      }
      jx(II) {
        if (!this.De)
          if ("collOpen" !== II.kind) {
            (II.collFull || null === this.counts) && (this.counts = new Map);
            for (const [JI, iI] of II.collCounts) this.counts.set(JI, iI);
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
        var II;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const JI = this.inCategory(this.category).map((II => this.collectionView(II))),
          iI = xi.reduce(((II, JI) => II + this.tierOf(JI)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: BJ.map((II => this.categoryView(II))),
          collections: JI,
          detail: null !== (II = JI.find((II => II.selected))) && void 0 !== II ? II : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(iI)
          })
        }
      }
      categoryView(II) {
        const JI = this.inCategory(II),
          iI = JI.reduce(((II, JI) => II + this.tierOf(JI)), 0),
          pI = JI.reduce(((II, JI) => II + JI.tiers.length), 0);
        return {
          id: II,
          label: this.translate(`skyblockGame:${II}`),
          icon: HJ[II],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(iI),
            target: this.number(pI)
          }),
          selected: II === this.category
        }
      }
      collectionView(II) {
        var JI, iI;
        const pI = null !== (JI = this.counts.get(II.id)) && void 0 !== JI ? JI : 0,
          rI = Li(II, pI),
          mI = null !== (iI = II.tiers[rI]) && void 0 !== iI ? iI : null,
          EI = 0 === rI ? 0 : II.tiers[rI - 1].amount;
        return {
          id: II.id,
          name: this.itemName(II.item),
          icon: II.item,
          selected: II.id === this.selected,
          locked: 0 === pI,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(pI)
          }),
          tier: 0 === rI ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(rI),
          percent: null === mI ? 100 : Math.min(100, (pI - EI) / (mI.amount - EI) * 100),
          progress: null === mI ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(pI),
            target: this.number(mI.amount)
          }),
          nextReward: null === mI ? null : this.reward(II, mI.coins, mI.xp)
        }
      }
      reward(II, JI, iI) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(JI),
          xp: this.number(iI),
          skill: this.translate(`skyblockGame:${II.category}`)
        })
      }
      tierLabel(II) {
        return this.translate("skyblockGame:collectionTier", {
          tier: Hi(II)
        })
      }
      tierOf(II) {
        var JI;
        return Li(II, null !== (JI = this.counts.get(II.id)) && void 0 !== JI ? JI : 0)
      }
      inCategory(II) {
        return xi.filter((JI => JI.category === II))
      }
      number(II) {
        return II.toLocaleString(this.locale)
      }
    }
    const Ki = "skyblockPortalTransitView",
      yi = "skyblockPortalArrival";
    class ci {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.Mx = II, this.storage = JI, this.now = iI, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      jx(II) {
        const JI = {
          zoneNameKey: II.transitZoneNameKey,
          variation: II.transitZoneVariation,
          colour: II.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(yi, JI), this.show("departure", JI.zoneNameKey, JI.colour, II.transitDurationMs, II.transitDurationMs + 1500, (() => {
          this.storage.removeItem(yi)
        }))
      }
      resumeArrival(II) {
        const JI = this.storage.getItem(yi);
        this.storage.removeItem(yi), null === JI || JI.variation !== II || this.now() - JI.departedAt > 3e4 || this.show("arrival", JI.zoneNameKey, JI.colour, 3200, 2e4)
      }
      finishArrival(II) {
        var JI;
        "arrival" === (null === (JI = this.view) || void 0 === JI ? void 0 : JI.phase) && this.view.token === II && (this.clearTimer(), this.view = null, this.Mx(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(II, JI, iI, pI, rI, mI) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: II,
          zoneNameKey: JI,
          colour: iI,
          durationMs: pI
        }, this.Mx(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.Mx(null), null === mI || void 0 === mI || mI()
        }), rI)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const ni = "skyblockDailyRewardView",
      Ci = "skyblockDailyRewardCoin";
    class Fi {
      constructor(II, JI, iI, pI) {
        let rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          mI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          EI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          gI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          wI = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.Mx = II, this.isBusy = JI, this.holdQuestPopups = iI, this.onHeldCoinsChanged = pI, this.onCoinLanded = rI, this.onStarted = mI, this.onFinished = EI, this.onItemLanded = gI, this.now = wI, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var II, JI;
        return null !== (II = null === (JI = this.playing) || void 0 === JI ? void 0 : JI.view) && void 0 !== II ? II : null
      }
      getHeldCoins() {
        var II, JI;
        let iI = 0;
        for (const pI of this.held) iI += pI.coins;
        return iI - (null !== (II = null === (JI = this.playing) || void 0 === JI ? void 0 : JI.released) && void 0 !== II ? II : 0)
      }
      jx(II) {
        "dailyRewardClaimed" !== II.kind ? (this.queue.push(II), this.Tx()) : this.held.push({
          coins: II.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      Tx() {
        const II = this.now();
        if (null === this.playing) return this.releaseUnshown(II), void this.startNext(II);
        const JI = this.playing,
          iI = II - JI.startedAt,
          pI = JI.view.flyingCoins,
          rI = function(II, JI) {
            let iI = 0;
            for (; iI < JI && Ai(iI, JI) <= II;) iI++;
            return iI
          }(iI, pI);
        if (rI !== JI.landed) {
          for (let II = rI - JI.landed > 2 ? rI - 1 : JI.landed; II < rI; II++) this.onCoinLanded(II, pI);
          JI.landed = rI, JI.released = Math.round(JI.view.coins * rI / pI), this.onHeldCoinsChanged()
        }
        for (; JI.itemsLanded < JI.view.items.length && 2e3 + 160 * JI.itemsLanded + 630 <= iI;) this.onItemLanded(JI.itemsLanded), JI.itemsLanded++;
        iI >= JI.view.durationMs && (this.finish(), this.startNext(II))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.Mx(null)
      }
      startNext(II) {
        if (0 === this.queue.length || this.isBusy()) return;
        const JI = this.queue.shift();
        this.token++;
        const iI = {
          token: this.token,
          day: JI.dailyRewardDay,
          coins: JI.dailyRewardCoins,
          items: JI.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: JI.dailyRewardDay === CI ? 24 : 14
        };
        this.playing = {
          view: iI,
          startedAt: II,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.Mx(iI), this.onStarted(iI)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.Mx(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(II) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const JI = this.held.length;
        this.held = this.held.filter((JI => II - JI.receivedAt < 6e4)), this.held.length !== JI && this.onHeldCoinsChanged()
      }
    }

    function Ni(II, JI) {
      return 450 + 715 * II / (JI - 1)
    }

    function Ai(II, JI) {
      return Ni(II, JI) + 650
    }
    const Vi = "skyblockMailboxView";
    class bi {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.Mx = II, this.isBusy = JI, this.onStarted = iI, this.now = pI, this.waiting = [], this.playing = null, this.token = 0, this.itemName = II => II
      }
      getSnapshot() {
        var II, JI;
        return null !== (II = null === (JI = this.playing) || void 0 === JI ? void 0 : JI.view) && void 0 !== II ? II : null
      }
      setItemName(II) {
        this.itemName = II
      }
      jx(II) {
        this.waiting.push(...II.mailLetters), this.Tx()
      }
      Tx() {
        const II = this.now();
        null !== this.playing && II - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.Mx(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(II)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.Mx(null)
      }
      start(II) {
        const JI = this.waiting.slice(0, 3);
        this.token++;
        const iI = {
          token: this.token,
          letters: JI.map((II => this.toView(II))),
          more: this.waiting.length - JI.length,
          durationMs: 4500 + 700 * JI.length
        };
        this.waiting = [], this.playing = {
          view: iI,
          startedAt: II
        }, this.Mx(iI), this.onStarted(iI)
      }
      toView(II) {
        return {
          coins: II.mailCoins,
          items: II.mailItems.map((II => {
            var JI;
            return {
              itemName: II.mailItemName,
              amount: II.mailItemAmount,
              label: null !== (JI = II.mailItemLabel) && void 0 !== JI ? JI : this.itemName(II.mailItemName)
            }
          })),
          reasonKey: II.mailReasonKey,
          reasonParams: II.mailReasonParams
        }
      }
    }
    const Wi = "skyblockQuestGraphView",
      Gi = "skyblockDevQuestJump";

    function ji(II) {
      if (0 === II.length) return "";
      const JI = [`M ${II[0].x} ${II[0].y}`];
      for (let pI = 1; pI < II.length - 1; pI++) {
        const iI = II[pI + 1];
        JI.push(`Q ${II[pI].x} ${II[pI].y} ${(II[pI].x+iI.x)/2} ${(II[pI].y+iI.y)/2}`)
      }
      const iI = II[II.length - 1];
      return JI.push(`L ${iI.x} ${iI.y}`), JI.join(" ")
    }

    function oi(II, JI) {
      return II < JI ? `${II}|${JI}` : `${JI}|${II}`
    }
    class fi extends MI {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          mI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          EI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          gI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(II, iI, pI), this.translate = JI, this.requestJump = rI, this.requestArrive = mI, this.storage = EI, this.now = gI, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = II => {
          II !== this.hoveredId && (this.hoveredId = II, this.emit())
        }, this.jump = II => {
          this.close(), this.requestJump(II)
        }
      }
      jx(II) {
        if (!this.De)
          if ("graph" !== II.kind) {
            if ("jumping" === II.kind) {
              const JI = {
                questId: II.graphQuestId,
                variation: II.graphVariation,
                completes: II.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(Gi, JI)
            }
          } else {
            const JI = ++this.graphCount;
            iI.e(164).then((() => iI(9569))).then((iI => {
              let {
                default: pI
              } = iI;
              this.De || JI !== this.graphCount || (this.layout = function(II, JI, iI) {
                var pI, rI;
                const mI = new II.graphlib.Graph;
                mI.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), mI.setDefaultEdgeLabel((() => ({})));
                const EI = new Set;
                for (const uI of JI) EI.add(uI.graphQuestId), mI.setNode(uI.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const gI = iI.filter((II => EI.has(II.graphFromId) && EI.has(II.graphToId) && II.graphFromId !== II.graphToId)),
                  wI = new Map;
                for (const uI of [...gI].sort(((II, JI) => Number("awaits" === II.graphEdgeKind) - Number("awaits" === JI.graphEdgeKind)))) {
                  const II = oi(uI.graphFromId, uI.graphToId);
                  wI.has(II) || (wI.set(II, uI), mI.setEdge(uI.graphFromId, uI.graphToId))
                }
                II.layout(mI);
                const MI = mI.graph();
                return {
                  width: Math.ceil(null !== (pI = MI.width) && void 0 !== pI ? pI : 0),
                  height: Math.ceil(null !== (rI = MI.height) && void 0 !== rI ? rI : 0),
                  nodes: JI.map((II => {
                    var JI, iI;
                    const pI = mI.node(II.graphQuestId);
                    return {
                      node: II,
                      left: (null !== (JI = pI.x) && void 0 !== JI ? JI : 0) - 95,
                      top: (null !== (iI = pI.y) && void 0 !== iI ? iI : 0) - 26
                    }
                  })),
                  edges: gI.map((II => {
                    var JI;
                    const iI = wI.get(oi(II.graphFromId, II.graphToId)),
                      pI = null !== (JI = mI.edge(iI.graphFromId, iI.graphToId).points) && void 0 !== JI ? JI : [];
                    return {
                      edge: II,
                      key: `${II.graphFromId}|${II.graphToId}|${II.graphEdgeKind}`,
                      path: ji(iI.graphFromId === II.graphFromId ? pI : [...pI].reverse())
                    }
                  })),
                  plans: new Map(JI.map((II => [II.graphQuestId, new Set([II.graphQuestId, ...II.graphPlanIds])])))
                }
              }(pI, II.graphNodes, II.graphEdges), this.show())
            })).catch((II => {
              console.error("The quest graph could not be laid out", II)
            }))
          }
      }
      resumeJump(II) {
        const JI = this.storage.getItem(Gi);
        this.storage.removeItem(Gi), null === JI || JI.variation !== II || this.now() - JI.departedAt > 6e4 || this.requestArrive(JI.questId, JI.completes)
      }
      setTranslator(II) {
        this.translate = II, this.emit()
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
        var II, JI;
        return null !== (II = null === this.hoveredId || null === (JI = this.layout) || void 0 === JI ? void 0 : JI.plans.get(this.hoveredId)) && void 0 !== II ? II : new Set
      }
      buildSnapshot() {
        const II = this.layout;
        if (null === II) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const JI = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: II.width,
          height: II.height,
          nodes: II.nodes.map((II => {
            let {
              node: iI,
              left: pI,
              top: rI
            } = II;
            return {
              id: iI.graphQuestId,
              name: this.translate(iI.graphNameKey),
              detail: null === iI.graphGiverName ? iI.graphZoneId : `${iI.graphGiverName} \xb7 ${iI.graphZoneId}`,
              state: iI.graphState,
              left: pI,
              top: rI,
              inPlan: JI.has(iI.graphQuestId),
              hovered: iI.graphQuestId === this.hoveredId
            }
          })),
          edges: II.edges.map((II => {
            let {
              edge: iI,
              key: pI,
              path: rI
            } = II;
            return {
              key: pI,
              kind: iI.graphEdgeKind,
              path: rI,
              inPlan: JI.has(iI.graphFromId) && JI.has(iI.graphToId)
            }
          })),
          planning: JI.size > 0
        }
      }
    }
    var si = iI(43119);
    const ti = 250,
      Si = 2150,
      Ti = -2.8,
      di = 2.2,
      ai = -27,
      Oi = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      Yi = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      Ri = Math.round(50 + 1e3 * (Yi.delay + Yi.period / 2)),
      Qi = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      Ui = Array.from({
        length: 26
      }, ((II, JI) => {
        const iI = 2.39996 * JI,
          pI = .5 + .618034 * JI % 1 * .23,
          rI = JI % 3 !== 2;
        return {
          rune: rI ? Qi[7 * JI % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(iI)*pI).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(iI)*pI).toFixed(3)})`,
            "--spin": 40 * (JI % 5 - 2) + "deg",
            "--size": (rI ? 1 + JI % 4 * .2 : .3 + JI % 2 * .15) + "rem",
            "--duration": `${(1.8+7*JI%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*JI%3).toFixed(2)}s`
          }
        }
      }));

    function li(II, JI) {
      return Array.from({
        length: 30 + 3 * II + (JI ? 10 : 0)
      }, ((II, JI) => {
        const iI = JI < 4,
          pI = iI ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          rI = iI ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          mI = iI ? 2.2 : .6 + Math.random(),
          EI = iI ? .3 : Math.random() < .5 ? .16 : .24,
          gI = iI ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": pI,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${rI.toFixed(2)}rem`,
          "--length": `${mI.toFixed(2)}rem`,
          "--width": `${EI}rem`,
          "--duration": `${Math.round(gI)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function vi(II) {
      let {
        zeta: JI,
        period: iI
      } = II;
      const pI = 2 * Math.PI / iI;
      return {
        w: pI,
        decay: JI * pI / Math.sqrt(1 - JI * JI)
      }
    }
    let zi = !1;

    function Bi() {
      if (zi) return;
      zi = !0;
      const II = document.createElement("style");
      II.textContent = function() {
        const II = vi(Oi),
          JI = vi(Yi),
          iI = JI => Math.exp(-II.decay * JI) * Math.sin(II.w * JI),
          pI = iI(Math.atan(II.w / II.decay) / II.w),
          rI = .25,
          mI = 2.15,
          EI = Math.round(215),
          gI = [];
        for (let wI = 0; wI <= EI; wI++) {
          const II = wI / EI * mI;
          let MI = Math.sin(Math.min(II, rI) / rI * Math.PI / 2) ** 2,
            uI = 0,
            xI = 1,
            kI = 1 - .2 * MI,
            eI = 1;
          if (II >= rI) {
            const EI = II - rI,
              gI = Math.max(0, EI - .05);
            MI = Math.exp(-gI / .05), uI = iI(gI + Oi.lead * (1 - Math.exp(-gI / Oi.rush))) / pI;
            const wI = gI - Yi.delay,
              PI = wI <= 0 ? 0 : 1 - Math.exp(-JI.decay * wI) * (Math.cos(JI.w * wI) + JI.decay / JI.w * Math.sin(JI.w * wI)),
              DI = Math.max(0, (II - 1.77) / (mI - 1.77));
            xI = (1 + (Yi.to - 1) * PI) * (1 + .08 * DI), kI = 1.1 + 1.5 * Math.exp(-EI / .07) + .3 * Math.exp(-(((1e3 * EI - Ri) / 100) ** 2)) + .8 * DI, eI = 1 - DI ** 1.5
          }
          const PI = .15 * MI + Ti * uI,
            DI = -.1 * MI + di * uI,
            LI = 3 * MI + ai * uI;
          gI.push(`${(wI/EI*100).toFixed(3)}% { opacity: ${eI.toFixed(3)}; transform: translate(${PI.toFixed(3)}rem, ${DI.toFixed(3)}rem) rotate(${LI.toFixed(2)}deg) scale(${xI.toFixed(3)}); filter: brightness(${kI.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${gI.join(" ")} }`
      }(), document.head.append(II)
    }
    const Ip = "skyblockForgeView",
      Jp = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class ip extends MI {
      constructor(II, JI, iI, rI, mI) {
        super(II, iI, rI), this.translate = JI, this.requestForge = mI, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (II, JI) => {
          var iI, pI;
          null !== this.forging || (null !== (iI = this.owned[(0, si.o)(JI, II)]) && void 0 !== iI ? iI : 0) <= 0 || (this.selected[II] = this.selected[II] === JI ? null : JI, this.status = null, null === (pI = this.onPartSelected) || void 0 === pI || pI.call(this), this.emit())
        }, this.forge = II => {
          var JI, iI;
          const rI = this.selectedParts();
          if (null === rI || this.awaitingReply || null !== this.forging || !this.open) return;
          const mI = (0, si.n)(rI);
          if (null === mI || mI.coalCost > this.coal) return;
          const EI = this.preview(mI),
            gI = null !== (JI = null === (iI = this.onForgeStarted) || void 0 === iI ? void 0 : iI.call(this, EI.tier, EI.named, II)) && void 0 !== JI ? JI : () => {};
          if (this.dropArrival(), II) {
            const II = {
              id: ++this.forgeId,
              preview: EI,
              timers: [],
              stopSounds: gI,
              landed: !1,
              reply: null
            };
            II.timers.push(setTimeout((() => {
              II.landed = !0, null !== II.reply && (this.apply(II.reply), II.reply = null, this.emit())
            }), ti), setTimeout((() => {
              this.finishForge(II)
            }), Si)), this.forging = II
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), pI.b), this.emit(), this.requestForge(rI)
        }, this.snapshot = this.buildSnapshot()
      }
      jx(II) {
        var JI;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === II.forgeMessageKind) return this.dropForge(), this.apply(II), this.status = null, this.show(), void(null === (JI = this.onOpened) || void 0 === JI || JI.call(this));
        const iI = this.forging;
        if (null !== iI && null !== II.forgeRefusalKey) this.dropForge();
        else if (null !== iI && !iI.landed) return void(iI.reply = II);
        this.apply(II), this.emit()
      }
      apply(II) {
        if (this.owned = II.forgeOwnedParts, this.coal = II.forgeCoalOwned, this.keepSelectionOwned("open" === II.forgeMessageKind), null !== II.forgeForgedSwordId) {
          var JI;
          const iI = (0, si.n)(II.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (JI = null === iI || void 0 === iI ? void 0 : iI.displayName) && void 0 !== JI ? JI : ""
            }
          }
        } else null !== II.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: II.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(II) {
        this.translate = II, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(II) {
        var JI;
        this.forging = null;
        const iI = this.selectedParts(),
          pI = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: II.id,
          sameSword: null !== iI && (null === (JI = (0, si.n)(iI)) || void 0 === JI ? void 0 : JI.displayName) === II.preview.name,
          timer: pI
        }, this.emit()
      }
      dropForge() {
        const II = this.forging;
        if (null !== II) {
          this.forging = null;
          for (const JI of II.timers) clearTimeout(JI);
          II.stopSounds(), null !== II.reply && this.apply(II.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var II, JI, iI;
        const pI = this.selectedParts(),
          rI = null === pI ? null : (0, si.n)(pI),
          mI = null !== (II = null === (JI = this.forging) || void 0 === JI ? void 0 : JI.preview) && void 0 !== II ? II : null === rI ? null : this.preview(rI);
        return {
          enabled: this.received,
          open: this.open,
          slots: si.j.map((II => ({
            kind: II,
            label: this.translate(Jp[II]),
            parts: this.partsFor(II)
          }))),
          coalOwned: this.coal,
          preview: mI,
          unformedSword: si.g[null !== (iI = this.selected.Blade) && void 0 !== iI ? iI : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((II => II > 0)),
          canForge: null !== mI && !mI.coalShort && !this.awaitingReply && null === this.forging,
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
      preview(II) {
        return {
          name: II.displayName,
          lore: II.lore,
          baseSword: II.baseSword,
          enchantmentTier: II.enchantmentTier,
          tier: Number(II.enchantmentTier.slice(-1)),
          named: II.named,
          stats: this.stats(II),
          effects: II.effects,
          coalCost: II.coalCost,
          coalShort: null === this.forging && II.coalCost > this.coal
        }
      }
      partsFor(II) {
        const JI = [];
        for (const pI of si.e) {
          var iI;
          const rI = (0, si.o)(pI, II),
            mI = null !== (iI = this.owned[rI]) && void 0 !== iI ? iI : 0;
          mI > 0 && JI.push({
            material: pI,
            itemName: rI,
            owned: mI,
            selected: this.selected[II] === pI,
            placeholder: !1
          })
        }
        if (0 === JI.length) {
          const iI = si.e[0];
          JI.push({
            material: iI,
            itemName: (0, si.o)(iI, II),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return JI
      }
      stats(II) {
        const JI = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${II.powerMultiplier.toFixed(2)}`,
          better: II.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${II.damageMultiplier.toFixed(2)}`,
          better: II.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/II.cooldownMultiplier).toFixed(2)}`,
          better: II.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${II.knockbackMultiplier.toFixed(2)}`,
          better: II.knockbackMultiplier > 1
        }];
        return II.reachBonus > 0 && JI.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${II.reachBonus.toFixed(1)}`,
          better: !0
        }), II.damageReduction > 0 && JI.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*II.damageReduction)}%`,
          better: !0
        }), JI
      }
      selectedParts() {
        const {
          Blade: II,
          Guard: JI,
          Handle: iI
        } = this.selected;
        return null === II || null === JI || null === iI ? null : {
          blade: II,
          guard: JI,
          handle: iI
        }
      }
      keepSelectionOwned(II) {
        for (const iI of si.j) {
          var JI;
          const pI = this.selected[iI];
          if (null !== pI && (null !== (JI = this.owned[(0, si.o)(pI, iI)]) && void 0 !== JI ? JI : 0) > 0) continue;
          if (!II) {
            this.selected[iI] = null;
            continue
          }
          const rI = [...si.e].reverse().find((II => {
            var JI;
            return (null !== (JI = this.owned[(0, si.o)(II, iI)]) && void 0 !== JI ? JI : 0) > 0
          }));
          this.selected[iI] = null !== rI && void 0 !== rI ? rI : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const pp = "skyblockSmugglerView",
      rp = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class mp extends MI {
      constructor(II, JI, iI, rI, mI) {
        super(II, iI, rI), this.translate = JI, this.requestBuy = mI, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = II => II, this.onBought = null, this.buy = II => {
          const JI = this.deals[II];
          void 0 !== JI && !this.awaitingReply && this.open && !this.soldOut.has(II) && this.canAfford(JI) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), pI.b), this.emit(), this.requestBuy(this.day, II))
        }, this.snapshot = this.buildSnapshot()
      }
      jx(II) {
        if (this.received = !0, this.day = II.smugglerDay, this.deals = II.smugglerDeals, this.rivets = II.smugglerRivetsOwned, this.crests = II.smugglerCrestsOwned, this.soldOut = new Set(II.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + II.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === II.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = II.smugglerBoughtSlot, null !== II.smugglerBoughtSlot) {
          var JI, iI;
          const pI = this.deals[II.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === pI ? "" : this.dealName(pI),
              amount: String(null !== (JI = null === pI || void 0 === pI ? void 0 : pI.smugglerDealAmount) && void 0 !== JI ? JI : 0)
            }
          }, this.boughtCount++, null === (iI = this.onBought) || void 0 === iI || iI.call(this)
        } else null !== II.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: II.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(II, JI, iI) {
        this.translate = II, void 0 !== iI && (this.itemName = iI), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(II) {
        if (null !== II.smugglerDealUniqueName) return II.smugglerDealUniqueName;
        const JI = rp[II.smugglerDealItem];
        return void 0 === JI ? this.itemName(II.smugglerDealItem) : this.translate(JI)
      }
      canAfford(II) {
        return II.smugglerDealRivets <= this.rivets && II.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((II, JI) => ({
            slot: JI,
            itemName: II.smugglerDealItem,
            displayName: this.dealName(II),
            enchantmentTier: II.smugglerDealEnchantmentTier,
            amount: II.smugglerDealAmount,
            rivets: II.smugglerDealRivets,
            crests: II.smugglerDealCrests,
            soldOut: this.soldOut.has(JI),
            justBought: this.boughtSlot === JI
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
    const Ep = "skyblockPassageView",
      gp = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function wp(II, JI) {
      return II(gp[JI])
    }

    function Mp(II, JI, iI, pI) {
      const rI = Math.ceil((iI - pI) / 864e5),
        mI = wp(II, JI);
      return rI > 1 ? II("skyblockGame:passageNextDays", {
        phase: mI,
        days: String(rI)
      }) : II("skyblockGame:passageNextSoon", {
        phase: mI
      })
    }
    class xp extends MI {
      constructor(II, JI, iI, pI) {
        let rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(II, iI, pI), this.translate = JI, this.now = rI, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = II => II, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      jx(II) {
        this.message = II, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(II, JI, iI) {
        this.translate = II, void 0 !== iI && (this.itemName = iI), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(II) {
        return {
          itemName: II.passageFish,
          displayName: this.itemName(II.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(II.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const II = this.message;
        return null === II ? {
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
          phase: II.passagePhase,
          phaseName: wp(this.translate, II.passagePhase),
          visitors: II.passageVisitors.map((II => this.describe(II))),
          resting: this.describe(II.passageResting),
          nextPhase: II.passageNextPhase,
          next: Mp(this.translate, II.passageNextPhase, II.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const kp = "skyblockKeepersChairView";
    class ep extends MI {
      constructor(II, JI, iI, rI, mI) {
        let EI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(II, iI, rI), this.translate = JI, this.requestAim = mI, this.now = EI, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = II => II, this.aim = II => {
          !this.awaitingReply && this.open && this.atChair && II !== this.favoured && (null === II || this.islands.some((JI => JI.keepersChairIslandId === II && JI.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), pI.b), this.emit(), this.requestAim(II))
        }, this.snapshot = this.buildSnapshot()
      }
      jx(II) {
        var JI, iI;
        this.received = !0;
        const pI = this.favoured,
          rI = this.atChair;
        var mI;
        return this.islands = II.keepersChairIslands, this.favoured = II.keepersChairFavoured, this.passage = null !== (JI = II.keepersChairPassage) && void 0 !== JI ? JI : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (iI = II.keepersChairAtChair) || void 0 === iI || iI, "place" === II.keepersChairMessageKind ? (!rI && this.atChair && "refused" === (null === (mI = this.status) || void 0 === mI ? void 0 : mI.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === II.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== II.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: II.keepersChairRefusalKey,
          island: null
        } : this.favoured !== pI && (this.status = null === this.favoured ? {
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
      receivePassage(II) {
        this.received && (this.passage = II, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(II, JI, iI) {
        this.translate = II, void 0 !== iI && (this.itemName = iI), this.emit()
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
      islandName(II) {
        const JI = this.islands.find((JI => JI.keepersChairIslandId === II));
        return void 0 === JI ? II : this.translate(JI.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const II = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          JI = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((II => {
            const JI = II.keepersChairFeaturedFish;
            return {
              id: II.keepersChairIslandId,
              name: this.translate(II.keepersChairIslandNameKey),
              relit: II.keepersChairIslandRelit,
              featuredFish: null === JI ? null : {
                itemName: JI,
                displayName: this.itemName(JI)
              },
              favoured: II.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === II ? null : {
            tone: II.tone,
            text: this.translate(II.key, null === II.island ? void 0 : {
              island: this.islandName(II.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === JI ? null : {
            phase: JI.keepersChairPassagePhase,
            phaseName: wp(this.translate, JI.keepersChairPassagePhase),
            nextPhase: JI.keepersChairPassageNextPhase,
            next: Mp(this.translate, JI.keepersChairPassageNextPhase, JI.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const Pp = "skyblockReachLogView",
      Dp = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      Lp = "Caught Fish",
      Xp = [1, 2, 4];

    function Hp(II, JI) {
      return II.map((II => ({
        ...II,
        reachLogPageFish: II.reachLogPageFish.map((II => ({
          ...II,
          reachLogFishFresh: JI(II)
        })))
      })))
    }
    class qp extends MI {
      constructor(II, JI, iI, rI, mI) {
        super(II, iI, rI), this.translate = JI, this.requestOpen = mI, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = II => II, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), pI.b), this.emit(), this.requestOpen()))
        }, this.selectPage = II => {
          this.pages.some((JI => JI.reachLogIslandId === II)) && (this.selected = II, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      jx(II) {
        if (this.received = !0, "status" === II.reachLogMessageKind) return !0 === II.reachLogNews && this.markNews(), this.serverFresh = II.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const JI = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== II.reachLogMessageKind)
          if (this.pageViews = null, this.pages = Hp(II.reachLogPages, (II => II.reachLogFishFresh || this.heldFresh.has(II.reachLogFishItem))), this.letGoShown = II.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, JI) this.showPages();
          else {
            for (const II of this.pages)
              for (const JI of II.reachLogPageFish) JI.reachLogFishFresh && this.heldFresh.add(JI.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(II, JI, iI) {
        this.translate = II, this.pageViews = null, void 0 !== iI && (this.itemName = iI), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = Hp(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var II, JI, iI, pI;
        const rI = this.pages.find((II => II.reachLogPageFish.some((II => II.reachLogFishFresh))));
        if (void 0 !== rI) return rI.reachLogIslandId;
        if (null !== this.selected && this.pages.some((II => II.reachLogIslandId === this.selected))) return this.selected;
        return null !== (II = null !== (JI = null === (iI = this.pages.filter((II => II.reachLogIslandAwake)).at(-1)) || void 0 === iI ? void 0 : iI.reachLogIslandId) && void 0 !== JI ? JI : null === (pI = this.pages[0]) || void 0 === pI ? void 0 : pI.reachLogIslandId) && void 0 !== II ? II : null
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
        return this.pages.map((II => {
          var JI;
          return {
            id: II.reachLogIslandId,
            name: this.translate(II.reachLogIslandNameKey),
            awake: II.reachLogIslandAwake,
            gold: II.reachLogPageGold,
            caught: II.reachLogPageFish.filter((II => II.reachLogFishCaught && !II.reachLogFishVisitor)).length,
            total: II.reachLogPageFish.filter((II => !II.reachLogFishVisitor)).length,
            fish: II.reachLogPageFish.map((II => {
              const JI = II.reachLogFishBestKg;
              return {
                itemName: II.reachLogFishItem,
                name: II.reachLogFishCaught ? this.itemName(II.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: II.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / II.reachLogFishChance))
                }),
                best: II.reachLogFishCaught ? null === JI ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: JI.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: II.reachLogFishMarks,
                ribbons: Xp.map((JI => 0 !== (II.reachLogFishRibbons & JI))),
                glimmer: 0 !== (8 & II.reachLogFishRibbons),
                halo: 0 !== (32 & II.reachLogFishRibbons),
                fresh: II.reachLogFishFresh,
                visitor: II.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (JI = II.reachLogPageReturner) && void 0 !== JI ? JI : null)
          }
        }))
      }
      buildReturner(II) {
        return null === II ? null : {
          itemName: II.reachLogReturnerFishItem,
          line: this.translate(II.reachLogReturnerLineKey, {
            name: this.translate(II.reachLogReturnerNameKey),
            trinket: this.translate(II.reachLogReturnerTrinketKey)
          }),
          back: II.reachLogReturnerBack
        }
      }
      receivePassagePhase(II) {
        null !== this.passagePhase && this.passagePhase !== II && (this.pagesCurrent = !1), this.passagePhase = II
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const hp = "skyblockLampLightView";
    class Zp {
      constructor(II, JI, iI) {
        this.Mx = II, this.translate = JI, this.requestCommand = iI, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.De = !1, this.getSnapshot = () => this.snapshot, this.setRelease = II => {
          II ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = II => {
          this.send("buy", II)
        }, this.socket = II => {
          this.send("socket", null !== II && void 0 !== II ? II : GI)
        }, this.wearTint = II => {
          this.send("tint", null !== II && void 0 !== II ? II : GI)
        }, this.setSituation = II => {
          this.situation = II, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      jx(II) {
        if (this.message = II, null !== II.lampLightShop && (this.shop = II.lampLightShop), "open" === II.lampLightKind && (this.refusalKey = null), "reply" === II.lampLightKind) {
          var JI, iI;
          const mI = II.lampLightReplyTag,
            EI = null !== mI && mI === (null === (JI = this.pendingOff) || void 0 === JI ? void 0 : JI.tag);
          var pI, rI;
          if (EI ? this.settleOff() : null !== mI && mI === (null === (iI = this.pending) || void 0 === iI ? void 0 : iI.tag) && this.settleReply(), this.refusalKey = II.lampLightRefusalKey, null !== II.lampLightBought && !EI) this.sparkle = {
            id: II.lampLightBought,
            count: (null !== (pI = null === (rI = this.sparkle) || void 0 === rI ? void 0 : rI.count) && void 0 !== pI ? pI : 0) + 1
          }
        }
        II.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === II.lampLightKind && (this.lastGained = II.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(II) {
        II !== this.atChair && (this.atChair = II, II && (this.refusalKey = null), this.emit())
      }
      setTranslator(II, JI) {
        this.translate = II, this.locale = null !== JI && void 0 !== JI ? JI : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.De = !0
      }
      send(II, JI) {
        var iI;
        null === this.pending && "ready" === (null === (iI = this.message) || void 0 === iI ? void 0 : iI.lampLightStatus) && this.atChair && (this.pending = this.request(II, JI, (() => {
          this.pending = null
        })), this.emit())
      }
      request(II, JI, iI) {
        const rI = ++this.lastTag,
          mI = setTimeout((() => {
            iI(), this.emit()
          }), pI.b);
        return this.requestCommand({
          lampLightVerb: II,
          lampLightChoice: JI,
          lampLightCommandTag: rI
        }), {
          tag: rI,
          timeout: mI
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.De || (this.snapshot = this.buildSnapshot(), this.Mx(this.snapshot))
      }
      formatLight(II) {
        return Math.floor(II).toLocaleString(this.locale)
      }
      formatPercent(II) {
        const JI = 100 * II;
        return JI >= 10 ? Math.round(JI).toLocaleString(this.locale) : JI.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(II, JI) {
        if ("bite" === II) return this.translate("skyblockGame:lampLightBite", {
          seconds: (JI.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === II) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(JI.lampLightRareChance)
        });
        if ("notice" === II) return null === JI.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(JI.lampLightNoticeChance)
        });
        const iI = "meter" === II ? JI.lampLightMeterCatches : JI.lampLightBloomCatches;
        return null === iI ? null : this.translate("meter" === II ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(iI))
        })
      }
      oddsLines(II, JI) {
        const iI = (II, JI) => {
            var iI;
            return null !== (iI = {
              bite: JI.lampLightBiteMs,
              rare: JI.lampLightRareChance,
              meter: JI.lampLightMeterCatches,
              bloom: JI.lampLightBloomCatches,
              notice: JI.lampLightNoticeChance
            } [II]) && void 0 !== iI ? iI : 0
          },
          pI = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          rI = [];
        for (const mI of ["bite", "rare", "meter", "bloom", "notice"]) {
          const EI = this.formatOdds(mI, II),
            gI = this.formatOdds(mI, JI);
          if (null === EI || null === gI || "bite" !== mI && "rare" !== mI && EI === gI) continue;
          const wI = iI(mI, JI) - iI(mI, II),
            MI = pI[mI] ? wI < 0 : wI > 0;
          rI.push({
            label: mI,
            before: EI,
            after: gI,
            tone: EI === gI ? "same" : MI ? "better" : "worse"
          })
        }
        return rI
      }
      charmView(II, JI, iI) {
        const pI = II.lampLightCharmId.charAt(0).toUpperCase() + II.lampLightCharmId.slice(1),
          rI = "bloom" === this.situation;
        return {
          id: II.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${pI}`),
          effect: this.translate(`skyblockGame:lampLightCharm${pI}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(II.lampLightCharmCost)
          }),
          owned: II.lampLightCharmOwned,
          affordable: iI >= II.lampLightCharmCost,
          socketed: JI.lampLightSocketed === II.lampLightCharmId,
          lines: this.oddsLines(rI ? JI.lampLightBareBloom : JI.lampLightBareOpen, rI ? II.lampLightCharmBloom : II.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var II, JI, iI, pI;
        const rI = this.message,
          mI = "ready" === (null === rI || void 0 === rI ? void 0 : rI.lampLightStatus) ? this.shop : null,
          EI = null !== (II = null === rI || void 0 === rI ? void 0 : rI.lampLightBalance) && void 0 !== II ? II : 0,
          gI = this.atChair,
          wI = "loading" === (null === rI || void 0 === rI ? void 0 : rI.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === rI || void 0 === rI ? void 0 : rI.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          MI = "ready" !== (null === rI || void 0 === rI ? void 0 : rI.lampLightStatus) || gI ? null !== (JI = this.refusalKey) && void 0 !== JI ? JI : wI : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== rI && "locked" !== rI.lampLightStatus,
          status: null !== (iI = null === rI || void 0 === rI ? void 0 : rI.lampLightStatus) && void 0 !== iI ? iI : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(EI)
          }),
          releasing: null !== (pI = null === rI || void 0 === rI ? void 0 : rI.lampLightReleasing) && void 0 !== pI && pI,
          gained: null === rI || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === rI || void 0 === rI ? void 0 : rI.lampLightStatus) && gI && null === this.pending,
          situation: this.situation,
          shop: null === mI ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: mI.lampLightOddsRod,
              island: this.translate(mI.lampLightIslandNameKey)
            }),
            heldRod: null !== mI.lampLightHeldRod,
            charms: mI.lampLightCharms.map((II => this.charmView(II, mI, EI))),
            tints: mI.lampLightTints.map((II => {
              const JI = II.lampLightTintId,
                [iI, pI, rI] = II.lampLightTintColour;
              return {
                id: JI,
                name: this.translate(`skyblockGame:lampLightTint${JI.charAt(0).toUpperCase()}${JI.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(II.lampLightTintCost)
                }),
                owned: II.lampLightTintOwned,
                affordable: EI >= II.lampLightTintCost,
                wearing: mI.lampLightTint === JI,
                colour: `rgb(${iI}, ${pI}, ${rI})`
              }
            })),
            wearingIslandColours: null === mI.lampLightTint
          },
          notice: null === MI ? null : this.translate(MI),
          sparkle: this.sparkle
        }
      }
    }
    const Kp = "skyblockMagmawardView";
    class yp {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Mx = II, this.now = JI, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = TI.map((() => 0)), this.wornAt = TI.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      jx(II) {
        var JI, iI;
        const pI = TI.map(((JI, iI) => !0 === II.magmawardPiecesWorn[iI]));
        if (!pI.includes(!0)) return this.snapshot = null, void this.Mx(null);
        const rI = this.now(),
          mI = this.snapshot;
        null === mI && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const EI = II.magmawardFuelCarried,
          gI = !pI.includes(!1);
        let wI = null !== (JI = null === mI || void 0 === mI ? void 0 : mI.pulse) && void 0 !== JI ? JI : null,
          MI = null !== (iI = null === mI || void 0 === mI ? void 0 : mI.flare) && void 0 !== iI ? iI : null;
        II.magmawardFuelBurned ? (wI = "burn", MI = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = rI, this.flareAt = rI) : null !== mI && EI > mI.fuel && (wI = "gain", this.pulseToken++, this.pulseAt = rI), gI && null !== mI && !mI.fullSet && (MI = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = rI, this.setLitAt = rI);
        const uI = TI.map(((II, JI) => (pI[JI] && null !== mI && !mI.pieces[JI].worn && (this.wornTokens[JI]++, this.wornAt[JI] = rI), {
          itemName: II,
          worn: pI[JI],
          wornToken: this.wornTokens[JI],
          justWorn: pI[JI] && this.isPlaying(this.wornAt[JI], rI)
        })));
        this.snapshot = {
          pieces: uI,
          wornCount: pI.filter(Boolean).length,
          fullSet: gI,
          fuel: EI,
          fuelState: EI <= 0 ? "empty" : EI <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, rI) ? wI : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, rI) ? MI : null,
          flareToken: this.flareToken,
          setLit: gI && this.isPlaying(this.setLitAt, rI),
          setLitToken: this.setLitToken
        }, this.Mx(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Mx(null)
      }
      isPlaying(II, JI) {
        return JI - II < 1200
      }
    }
    const cp = "skyblockGlowtideView";
    class np {
      constructor(II) {
        this.Mx = II, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = II => {
          this.arrow = II, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      jx(II) {
        this.bloom = II.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.Mx(null))
      }
      afterRender(II, JI) {
        const iI = this.bloom;
        if (null === iI || null === II) return;
        const pI = iI.glowtideBloomX - II[0],
          rI = iI.glowtideBloomZ - II[2],
          mI = Math.hypot(pI, rI),
          EI = this.snapshot,
          gI = null !== EI && void 0 !== EI && EI.inRange ? 1 : 0,
          wI = mI <= 12.5 + gI && II[1] - iI.glowtideBloomY <= 10 + gI;
        !wI || null !== EI && void 0 !== EI && EI.inRange || this.inRangeToken++;
        const MI = {
          colour: iI.glowtideBloomColour,
          inRange: wI,
          distance: Math.round(mI),
          inRangeToken: this.inRangeToken
        };
        (null === EI || MI.colour !== EI.colour || MI.inRange !== EI.inRange || !wI && MI.distance !== EI.distance) && (this.snapshot = MI, this.Mx(MI));
        const uI = kI.d.computeShortestRotation(JI, (0, kI.Kb)([pI, 0, rI]));
        null === this.arrow || Math.abs(uI - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${uI}rad)`, this.arrowTurn = uI)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.Mx(null)
      }
    }
    const Cp = "skyblockGlowMeterView";
    class Fp {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Mx = II, this.now = JI, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      jx(II) {
        const JI = this.now(),
          {
            glowMeterFill: iI,
            glowMeterCapacity: pI
          } = II,
          rI = iI >= pI,
          mI = this.snapshot;
        null !== mI && (rI && !mI.full && (this.fullToken++, this.fullAt = JI), mI.full && !rI ? (this.burstToken++, this.burstAt = JI) : iI > mI.fill && (this.gainToken++, this.gainAt = JI)), this.snapshot = {
          fill: iI,
          capacity: pI,
          ratio: Math.min(1, Math.max(0, iI / pI)),
          full: rI,
          rares: II.glowMeterRares,
          ready: rI && this.isPlaying(this.fullAt, JI),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, JI),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, JI),
          gainToken: this.gainToken
        }, this.Mx(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Mx(null)
      }
      isPlaying(II, JI) {
        return JI - II < 2e3
      }
    }
    const Np = "skyblockHushWaitView";
    class Ap {
      constructor(II) {
        this.Mx = II, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      jx(II) {
        let {
          hushWaitMs: JI,
          hushWaitTotalMs: iI,
          hushWaitLines: pI
        } = II;
        if (this.clearTimers(), this.token++, 0 === pI.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (JI <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: pI[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const rI = Math.max(null !== iI && void 0 !== iI ? iI : JI, JI),
          mI = rI - JI,
          EI = II => rI * II / pI.length,
          gI = II => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: rI,
              elapsedMs: mI,
              line: pI[II],
              lineIndex: II
            })
          };
        let wI = 0;
        for (; wI + 1 < pI.length && EI(wI + 1) <= mI;) wI++;
        gI(wI);
        for (let MI = wI + 1; MI < pI.length; MI++) this.later(EI(MI) - mI, (() => {
          gI(MI)
        }));
        this.later(JI, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(II) {
        this.snapshot = II, this.Mx(II)
      }
      later(II, JI) {
        this.timers.push(setTimeout(JI, II))
      }
      clearTimers() {
        for (const II of this.timers) clearTimeout(II);
        this.timers = []
      }
    }
    const Vp = "skyblockTideChartsView",
      bp = 36e5,
      Wp = 864e5;

    function Gp(II, JI, iI) {
      const [pI, rI, mI, EI] = II.tideChartArea, gI = Math.floor(JI), wI = Math.floor(iI);
      return gI >= pI && gI <= mI && wI >= rI && wI <= EI
    }

    function jp(II, JI, iI) {
      const [pI, rI, mI, EI] = II.tideChartWater;
      return function(II, JI, iI, pI, rI, mI) {
        const EI = 4 - dI(Math.floor(rI) - (II - iI), iI);
        return 5 * dI(Math.floor(mI) - (JI - pI), pI) + EI
      }(pI, rI, mI, EI, JI, iI)
    }

    function op(II, JI, iI) {
      const pI = II.tideCharts;
      for (let rI = 0; rI < pI.length; rI++)
        if (Gp(pI[rI], JI, iI)) return pI[rI];
      return null
    }

    function fp(II, JI, iI) {
      const pI = Math.max(0, JI - iI);
      return pI > Wp ? II("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(pI / Wp))
      }) : pI > bp ? II("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(pI / bp))
      }) : II("skyblockGame:tideChartsTurnSoon")
    }
    class sp extends MI {
      constructor(II, JI, iI, pI) {
        let rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(II, iI, pI), this.translate = JI, this.now = rI, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.Le = II => {
          this.picked = II, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      jx(II) {
        const JI = this.message;
        if (null !== JI)
          for (const pI of II.tideCharts) {
            var iI;
            const II = JI.tideCharts.find((II => II.tideChartIsland === pI.tideChartIsland)),
              rI = pI.tideChartLit & ~(null !== (iI = null === II || void 0 === II ? void 0 : II.tideChartLit) && void 0 !== iI ? iI : 0);
            void 0 !== II && 0 !== rI && (this.pulse = {
              island: pI.tideChartIsland,
              cells: rI,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = II, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(II, JI) {
        var iI;
        const pI = null === this.message || Number.isNaN(II) ? null : op(this.message, II, JI),
          rI = null !== (iI = null === pI || void 0 === pI ? void 0 : pI.tideChartIsland) && void 0 !== iI ? iI : null,
          mI = null === pI ? -1 : function(II, JI, iI) {
            const [pI, rI, mI, EI] = II.tideChartWater;
            return function(II, JI, iI, pI, rI, mI, EI) {
              return ((rI - II) / (iI + EI)) ** 2 + ((mI - JI) / (pI + EI)) ** 2 <= 1
            }(pI, rI, mI, EI, JI, iI, 2) ? jp(II, JI, iI) : -1
          }(pI, II, JI);
        return (rI !== this.hereIsland || mI !== this.hereCell) && (this.hereIsland = rI, this.hereCell = mI, null !== rI && (this.lastIsland = rI), !0)
      }
      afterRender(II) {
        if (null === this.message) return;
        this.lastX = null === II ? Number.NaN : II[0], this.lastZ = null === II ? Number.NaN : II[2];
        const JI = this.locate(this.lastX, this.lastZ),
          iI = this.expirePulses();
        (JI || iI || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const II = this.now();
        return !(!this.open || II - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = II, fp(this.translate, this.message.tideChartTurnsInMs, II - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(II, JI) {
        const iI = null === this.message ? null : op(this.message, II, JI);
        if (null === iI) return;
        const pI = jp(iI, II, JI);
        0 === (iI.tideChartPreBlank & 1 << pI) && (this.cast = {
          island: iI.tideChartIsland,
          cell: pI,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const II = this.now();
        let JI = !1;
        return 0 !== this.pulse.cells && II - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, JI = !0), null !== this.cast && II - this.cast.atMs >= 1500 && (this.cast = null, JI = !0), JI
      }
      setTranslator(II) {
        this.translate = II, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(II, JI) {
        var iI;
        return null !== (iI = II.tideCharts.find((II => II.tideChartIsland === JI))) && void 0 !== iI ? iI : null
      }
      describe(II) {
        var JI, iI, pI;
        const rI = II.tideChartIsland,
          mI = [];
        for (let eI = 0; eI < 25; eI++) {
          const JI = 1 << eI;
          0 !== (II.tideChartLit & JI) ? mI.push("lit") : 0 !== (II.tideChartClear & JI) ? mI.push("clear") : 0 !== (II.tideChartPreBlank & JI) ? mI.push("shore") : mI.push("water")
        }
        const EI = function(II) {
            let JI = 0;
            for (let iI = II >>> 0; 0 !== iI; iI &= iI - 1) JI++;
            return JI
          }(II.tideChartLit),
          gI = II.tideChartInkCount,
          wI = this.translate(II.tideChartIslandNameKey),
          MI = this.translate("skyblockGame:tideChartsLit", {
            lit: String(EI),
            ink: String(gI)
          }),
          uI = null === II.tideChartPictureNameKey ? null : this.translate(II.tideChartPictureNameKey),
          xI = this.hereIsland === rI && -1 !== this.hereCell ? this.hereCell : null,
          kI = [`${wI}: ${MI}.`];
        if (null !== uI && kI.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: uI
          })), null !== xI) {
          const II = Math.floor(xI / 5) + 1,
            JI = xI % 5 + 1;
          kI.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(II),
            column: String(JI)
          }))
        }
        return {
          island: rI,
          islandName: wI,
          cells: mI,
          hereCell: xI,
          lit: EI,
          ink: gI,
          litText: MI,
          pictureName: uI,
          gridLabel: kI.join(" "),
          pulseCells: this.pulse.island === rI ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (JI = this.cast) || void 0 === JI ? void 0 : JI.island) === rI ? this.cast.cell : null,
          castToken: null !== (iI = null === (pI = this.cast) || void 0 === pI ? void 0 : pI.token) && void 0 !== iI ? iI : 0
        }
      }
      buildSnapshot() {
        var II, JI, iI;
        const pI = this.message;
        if (null === pI || 0 === pI.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const rI = this.findChart(pI, this.hereIsland),
          mI = null !== (II = null !== (JI = null !== (iI = this.findChart(pI, this.open ? this.picked : null)) && void 0 !== iI ? iI : rI) && void 0 !== JI ? JI : this.findChart(pI, this.lastIsland)) && void 0 !== II ? II : pI.tideCharts[0],
          EI = null === rI ? null : this.describe(rI);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: EI,
          card: mI === rI ? EI : this.describe(mI),
          turnsText: fp(this.translate, pI.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(pI.tideChartBookCount)
          }),
          tabs: pI.tideCharts.map((II => ({
            island: II.tideChartIsland,
            name: this.translate(II.tideChartIslandNameKey),
            selected: II.tideChartIsland === mI.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const tp = "skyblockRegularsView",
      Sp = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      Tp = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function dp(II, JI) {
      return "given" === II ? JI.given : "owed" === II ? JI.owed : JI.goal
    }
    class ap extends MI {
      constructor(II, JI, iI, pI) {
        super(II, iI, pI), this.translate = JI, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = II => II, this.openIsland = II => {
          this.selected = II, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = II => {
          this.selected = II, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      jx(II) {
        this.message = II, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const II = this.openedFromReachLog;
        return this.openedFromReachLog = !1, II
      }
      setTranslator(II, JI, iI) {
        this.translate = II, void 0 !== iI && (this.itemName = iI), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(II, JI, iI) {
        return {
          text: this.translate(dp(II, JI), iI),
          given: "given" === II
        }
      }
      describeRegular(II, JI) {
        const iI = this.translate,
          pI = null !== II.regularKg,
          rI = II.regularMeetings,
          mI = pI ? 0 === rI ? iI("skyblockGame:regularsNotMet") : 1 === rI ? iI("skyblockGame:regularsMeetingsOne") : iI("skyblockGame:regularsMeetings", {
            count: rI
          }) : "";
        return {
          id: II.regularId,
          name: iI(II.regularNameKey),
          line: iI(II.regularLineKey),
          itemName: II.regularFishItem,
          fishName: this.itemName(II.regularFishItem),
          tagged: pI,
          size: null === II.regularKg ? iI("skyblockGame:regularsNotTagged") : iI("skyblockGame:regularsSize", {
            kg: II.regularKg.toFixed(1)
          }),
          meetings: mI,
          chance: iI("skyblockGame:regularsChance", {
            count: II.regularOneInCasts
          }),
          resting: II.regularRestingToday,
          gifts: [{
            text: iI("skyblockGame:regularsGiftFlare"),
            given: rI >= 3
          }, this.describeGift(II.regularTintGift, Sp, {
            tint: iI(II.regularTintNameKey)
          })],
          history: [...II.regularHistory].reverse().map((II => {
            const pI = II.regularMeetingKg.toFixed(1),
              rI = JI - II.regularMeetingDay;
            return rI <= 0 ? iI("skyblockGame:regularsToday", {
              kg: pI
            }) : iI("skyblockGame:regularsDaysAgo", {
              days: rI,
              kg: pI
            })
          }))
        }
      }
      describeIsland(II, JI) {
        return {
          id: II.regularsIslandId,
          name: this.translate(II.regularsIslandNameKey),
          charm: this.describeGift(II.regularsCharmGift, Tp, {
            charm: this.translate(II.regularsCharmNameKey)
          }),
          regulars: II.regularsList.map((II => this.describeRegular(II, JI)))
        }
      }
      buildSnapshot() {
        var II, JI, iI, pI;
        const rI = this.message;
        if (null === rI) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const mI = rI.regularsIslands.map((II => this.describeIsland(II, rI.regularsToday))),
          EI = null !== (II = null !== (JI = null === (iI = mI.find((II => II.id === this.selected))) || void 0 === iI ? void 0 : iI.id) && void 0 !== JI ? JI : null === (pI = mI[0]) || void 0 === pI ? void 0 : pI.id) && void 0 !== II ? II : "";
        return {
          enabled: !0,
          open: this.open,
          selected: EI,
          islands: mI
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const Op = "skyblockHiddenWatersView";
    class Yp {
      constructor(II) {
        this.Mx = II, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      jx(II) {
        this.snapshot = function(II) {
          const [JI, iI] = II.hiddenWatersMapSize, pI = (II, pI) => ({
            left: 1 - II / JI,
            top: pI / iI
          }), rI = new Map;
          for (const [EI, gI] of II.hiddenWatersGlimpses) {
            var mI;
            const II = null !== (mI = rI.get(EI)) && void 0 !== mI ? mI : [];
            II.push(gI), rI.set(EI, II)
          }
          return {
            found: II.hiddenWatersFound,
            total: II.hiddenWatersTotal,
            aspect: iI / JI,
            pins: II.hiddenWatersPins.map((II => {
              let [JI, iI] = II;
              return pI(JI, iI)
            })),
            islands: II.hiddenWatersIslands.map((II => {
              let [rI, mI, EI, gI] = II;
              const {
                left: wI,
                top: MI
              } = pI(EI + 1, mI);
              return {
                left: wI,
                top: MI,
                width: (EI + 1 - rI) / JI,
                height: (gI + 1 - mI) / iI
              }
            })),
            glimpses: rI
          }
        }(II), this.Mx(this.snapshot)
      }
    }
    const Rp = "skyblockDialogueView";
    class Qp extends MI {
      constructor(II, JI, iI, pI, rI) {
        super(II, iI, pI), this.translate = JI, this.requestDialogue = rI, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = II => {
          this.selection = {
            kind: "quest",
            questId: II
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = II => {
          this.selection = {
            kind: "character",
            npcId: II
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      jx(II) {
        this.received = !0, this.scripts = II.questDialogueScripts, this.speakers = new Map(II.questDialogueSpeakers.map((II => [II.dialogueSpeakerId, II]))), this.emit()
      }
      setTranslator(II) {
        this.translate = II, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var II;
        const JI = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...JI,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const iI = this.selection;
        if ("quest" === iI.kind) {
          const II = this.scripts.find((II => II.dialogueQuestId === iI.questId));
          return {
            ...JI,
            characters: [],
            questFocus: iI.questId,
            conversations: II ? [this.conversation(II)] : []
          }
        }
        const pI = [];
        for (let mI = this.scripts.length - 1; mI >= 0; mI--) {
          const II = this.scripts[mI].dialogueLines;
          for (let JI = II.length - 1; JI >= 0; JI--) pI.includes(II[JI].dialogueSpeakerId) || pI.push(II[JI].dialogueSpeakerId)
        }
        const rI = null !== iI.npcId && pI.includes(iI.npcId) ? iI.npcId : null !== (II = pI[0]) && void 0 !== II ? II : null;
        return {
          ...JI,
          characters: pI.map((II => {
            var JI, iI;
            return {
              id: II,
              styling: null !== (JI = null === (iI = this.speakers.get(II)) || void 0 === iI ? void 0 : iI.dialogueSpeakerStyling) && void 0 !== JI ? JI : II,
              selected: II === rI
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((II => II.dialogueLines.some((II => II.dialogueSpeakerId === rI)))).map((II => this.conversation(II))).reverse()
        }
      }
      conversation(II) {
        let JI = null;
        return {
          questId: II.dialogueQuestId,
          questName: this.translate(II.dialogueQuestNameKey),
          completed: II.dialogueQuestCompleted,
          lines: II.dialogueLines.map(((II, iI) => {
            var pI;
            const rI = II.dialogueSpeakerId === JI || null === (pI = this.speakers.get(II.dialogueSpeakerId)) || void 0 === pI ? void 0 : pI.dialogueSpeakerStyling;
            return JI = II.dialogueSpeakerId, {
              key: iI,
              display: {
                line: {
                  translationKey: II.dialogueLineKey,
                  params: this.params(II.dialogueLineParams)
                },
                speakerName: rI,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(II) {
        if (void 0 !== II) return Object.fromEntries(Object.entries(II).map((II => {
          let [JI, iI] = II;
          return [JI, "string" === typeof iI ? iI : this.translate(iI.translationKey)]
        })))
      }
    }
    var Up = iI(756),
      lp = iI(1630),
      vp = iI(114);
    const zp = "skyblockAutographsView";

    function Bp(II) {
      const JI = Up.l[II];
      return {
        label: JI.chatTag.map((II => II.str)).join(""),
        icon: JI.icon,
        colour: JI.mainRGB
      }
    }
    class Ir extends MI {
      constructor(II) {
        let JI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = JI, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      jx(II) {
        this.signatures = II.autographSignatures, II.autographOpen ? this.show() : this.emit()
      }
      setTranslator(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = JI, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var II;
        const JI = null !== (II = this.signatures) && void 0 !== II ? II : [],
          iI = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          pI = [...JI].sort(((II, JI) => Number(null !== JI.autographRank) - Number(null !== II.autographRank) || JI.autographSignedAtMs - II.autographSignedAtMs)).map((II => ({
            key: `${II.autographSignedAtMs}|${II.autographSignerName}`,
            name: (0, lp.e)(II.autographSignerName, !vp.featureFlags.canSeeRealPlayerNames),
            rank: null === II.autographRank ? null : Bp(II.autographRank),
            signedOn: iI.format(II.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: pI,
          total: pI.length,
          rankTotal: pI.filter((II => null !== II.rank)).length
        }
      }
    }
    const Jr = "skyblockHudView",
      ir = () => {},
      pr = {
        getItem: () => null,
        setItem: ir,
        removeItem: ir
      };
    class rr {
      constructor(II) {
        let {
          translate: JI,
          translateWithIcons: iI,
          setMenuOpen: pI = ir,
          dismissMenu: rI = () => {
            pI(!1)
          },
          publishSkills: mI = ir,
          publishQuests: EI = ir,
          publishQuestNotification: gI = ir,
          publishDungeons: wI = ir,
          publishCollections: MI = ir,
          publishMap: uI = ir,
          publishHud: kI = ir,
          publishPortalTransit: eI = ir,
          publishDailyReward: PI = ir,
          publishMailbox: DI = ir,
          publishQuestGraph: LI = ir,
          publishForge: XI = ir,
          publishSmuggler: HI = ir,
          publishKeepersChair: qI = ir,
          publishReachLog: hI = ir,
          publishLampLight: ZI = ir,
          publishMagmaward: yI = ir,
          publishGlowtide: cI = ir,
          publishGlowMeter: nI = ir,
          publishHushWait: CI = ir,
          publishPassage: FI = ir,
          publishTideCharts: NI = ir,
          publishRegulars: AI = ir,
          publishHiddenWaters: VI = ir,
          publishDialogue: bI = ir,
          publishAutographs: WI = ir,
          isLoadingScreenUp: GI = () => !1,
          onDailyRewardCoinLanded: jI = ir,
          onDailyRewardStarted: oI = ir,
          onDailyRewardFinished: fI = ir,
          onDailyRewardItemLanded: sI = ir,
          onMailboxStarted: tI = ir,
          journeyStorage: SI = pr,
          requestTracking: TI = ir,
          requestTravel: dI = ir,
          requestDungeonEnter: aI = ir,
          requestQuestJump: OI = ir,
          requestQuestArrive: YI = ir,
          requestForge: RI = ir,
          requestSmuggle: QI = ir,
          requestKeepersChairAim: UI = ir,
          requestReachLogOpen: lI = ir,
          requestLampLight: vI = ir,
          requestDialogue: zI = ir
        } = II;
        this.navigation = void 0, this.map = void 0, this.compass = new KI, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = II => II, this.close = () => {
          for (const II of this.panels) II.close()
        }, this.setMenuOpen = pI, this.publishHud = kI, this.portalTransit = new ci(eI, SI), this.magmaward = new yp(yI), this.glowtide = new np(cI), this.glowMeter = new Fp(nI), this.hushWait = new Ap(CI), this.dailyReward = new Fi(PI, (() => GI() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (II => {
          this.quests.setNotificationsHeld(II)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), jI, oI, fI, sI);
        const BI = II => {
          this.panels.some((II => II.isOpen())) || (II ? rI() : this.setMenuOpen(!1))
        };
        this.skills = new aJ(mI, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), JI, void 0, void 0, BI), this.quests = new UJ(EI, TI, JI, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, BI, gI), this.dungeons = new zJ(wI, JI, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, BI, aI), this.collections = new Zi(MI, JI, (() => {
          this.beforePanelOpen(this.collections)
        }), BI), this.map = new xI(uI, dI, JI, (() => {
          this.beforePanelOpen(this.map)
        }), BI), this.questGraph = new fi(LI, JI, (() => {
          this.beforePanelOpen(this.questGraph)
        }), BI, OI, YI, SI), this.forge = new ip(XI, JI, (() => {
          this.beforePanelOpen(this.forge)
        }), BI, RI), this.smuggler = new mp(HI, JI, (() => {
          this.beforePanelOpen(this.smuggler)
        }), BI, QI), this.lampLight = new Zp(ZI, JI, vI), this.keepersChair = new ep(qI, JI, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (II => {
          this.lampLight.onChairClosed(), BI(II)
        }), UI), this.reachLog = new qp(hI, JI, (() => {
          this.beforePanelOpen(this.reachLog)
        }), BI, lI), this.passage = new xp(FI, JI, (() => {
          this.beforePanelOpen(this.passage)
        }), BI), this.tideCharts = new sp(NI, JI, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), BI), this.regulars = new ap(AI, JI, (() => {
          this.beforePanelOpen(this.regulars)
        }), (II => {
          this.regulars.takeReturnToReachLog() && !II && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), BI(II)
        })), this.hiddenWaters = new Yp(VI), this.dialogue = new Qp(bI, JI, (() => {
          this.beforePanelOpen(this.dialogue)
        }), BI, zI), this.autographs = new Ir(WI, (() => {
          this.beforePanelOpen(this.autographs)
        }), BI), this.mailbox = new bi(DI, (() => GI() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), tI), this.quests.translateWithIcons = null !== iI && void 0 !== iI ? iI : null, this.skills.onLevelUp = II => {
          this.quests.notify(II)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new TJ(this.map, this.quests, this.compass, JI)
      }
      getHudSnapshot() {
        const II = this.hudSnapshot,
          JI = this.dailyReward.getHeldCoins();
        return null === II || JI <= 0 || !("hudPurseCoins" in II) ? II : {
          ...II,
          hudPurseCoins: Math.max(0, II.hudPurseCoins - JI)
        }
      }
      receiveHud(II) {
        this.hudSnapshot = II, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(II) {
        this.setMenuOpen(!0);
        const JI = II === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = II;
        for (const iI of this.panels) iI === II || JI && iI === this.reachLog || iI.close();
        this.openingPanel = null
      }
      setTranslator(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : JI => this.resolveItemName(JI, II);
        this.quests.translateWithIcons = null !== iI && void 0 !== iI ? iI : null, this.navigation.setTranslator(II, JI), this.lampLight.setTranslator(II, JI), this.mailbox.setItemName(pI);
        for (const rI of this.panels) rI.setTranslator(II, JI, pI)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const II of this.panels) II.dispose()
      }
    }
    var mr = iI(1427),
      Er = iI.n(mr),
      gr = iI(12),
      wr = iI(42458),
      Mr = iI(6446),
      ur = iI(2821),
      xr = iI(2640),
      kr = iI(39130),
      er = iI(1566),
      Pr = iI(2002),
      Dr = iI(1453);

    function Lr(II) {
      let {
        controller: JI,
        minimap: iI,
        children: pI
      } = II;
      const rI = (0, Pr.h)(Jr, JI.getHudSnapshot()),
        [mI, EI] = (0, cI.useState)(JI.skills.getSnapshot().overallLevel);
      (0, Pr.d)(dJ, (II => {
        EI(II.overallLevel)
      }));
      const gI = (0, cI.useRef)(null);
      (0, Pr.d)(Ci, (II => {
        ! function(II, JI) {
          if (null === II || "function" !== typeof II.animate) return;
          const iI = JI ? 1.35 : 1.15;
          II.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${iI})`
          }, {
            transform: "scale(1)"
          }], {
            duration: JI ? 320 : 160,
            easing: "ease-out"
          }), II.classList.toggle("Receiving", !JI), JI && (II.classList.remove("Shine"), II.offsetWidth, II.classList.add("Shine"))
        }(gI.current, II)
      }));
      const {
        t: wI
      } = (0, er.D)(), {
        isTouchScreen: MI
      } = (0, gr.o)(["isTouchScreen"]), [uI, xI] = (0, cI.useState)(null);
      return (0, Mr.p)(uI, ".SkyblockRightHud"), null !== rI || iI ? (0, Dr.jsx)(wr.f, {
        placement: "topRight",
        children: (0, Dr.jsxs)("div", {
          className: Er()("SkyblockRightHud", {
            TouchScreen: MI
          }),
          children: [iI, null !== rI && (0, Dr.jsxs)("div", {
            ref: xI,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in rI ? (0, Dr.jsx)("div", {
              className: "SkyblockHudHelp",
              children: rI.hudHelpText
            }) : (0, Dr.jsxs)(Dr.Fragment, {
              children: [(0, Dr.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, Dr.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, Dr.jsx)("strong", {
                    style: {
                      color: kI.D.cyanUiText
                    },
                    children: wI(rI.hudZoneNameKey)
                  }), null !== mI && (0, Dr.jsx)("span", {
                    style: {
                      color: kI.D.goldUiText
                    },
                    children: wI("skyblockGame:level", {
                      level: (0, kr.e)(mI)
                    })
                  })]
                }), (0, Dr.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: gI,
                  children: [(0, Dr.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, Dr.jsx)(ur.e, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, kr.e)(rI.hudPurseCoins)]
                })]
              }), rI.hudClockText.length > 0 && (0, Dr.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, Dr.jsx)(xr.c, {
                  text: rI.hudClockText
                })
              })]
            }), pI, "hudZoneNameKey" in rI && (0, Dr.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var Xr = iI(67215);

    function Hr(II) {
      let {
        controller: JI
      } = II;
      const {
        t: iI
      } = (0, er.D)();
      return (0, Dr.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: JI.display.mountPlayer,
        title: iI("skyblockGame:mapYouAreHere"),
        children: (0, Dr.jsx)(Xr.c, {
          icon: "player"
        })
      })
    }
    const qr = iI(67415),
      hr = Object.fromEntries(qr.keys().map((II => [II.replace(/^\.\/(.*)\.png$/, "$1"), qr(II)])));

    function Zr(II, JI) {
      var iI;
      return null !== (iI = hr[II]) && void 0 !== iI ? iI : hr[JI]
    }

    function Kr(II) {
      let {
        imageKey: JI,
        fallbackImageKey: iI,
        geometryKey: pI,
        alt: rI,
        className: mI
      } = II;
      const [EI, gI] = (0, cI.useState)((() => function(II, JI) {
        return [{
          id: 0,
          imageKey: II,
          geometryKey: JI,
          phase: "shown"
        }]
      }(JI, pI))), wI = function(II, JI, iI) {
        const pI = II[II.length - 1];
        if (pI.imageKey === JI && pI.geometryKey === iI) return II;
        const rI = {
          id: pI.id + 1,
          imageKey: JI,
          geometryKey: iI,
          phase: "entering"
        };
        return pI.geometryKey === iI ? [{
          ...pI,
          phase: "leaving"
        }, rI] : [rI]
      }(EI, JI, pI);
      return wI !== EI && gI(wI), (0, Dr.jsx)(Dr.Fragment, {
        children: wI.map((II => (0, Dr.jsx)("img", {
          className: Er()("SkyblockMapTerrainImage", mI, {
            Entering: "entering" === II.phase,
            Leaving: "leaving" === II.phase
          }),
          src: Zr(II.imageKey, iI),
          alt: "leaving" === II.phase ? "" : rI,
          onAnimationEnd: () => {
            gI((JI => function(II, JI) {
              return II.flatMap((II => II.id !== JI ? [II] : "leaving" === II.phase ? [] : [{
                ...II,
                phase: "shown"
              }]))
            }(JI, II.id)))
          }
        }, II.id)))
      })
    }
    var yr = iI(7080),
      cr = iI(2008);

    function nr(II) {
      if ("Tab" !== II.key) return;
      const JI = Array.from(II.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        iI = JI.indexOf(document.activeElement);
      var pI;
      if (II.shiftKey && iI <= 0) II.preventDefault(), null === (pI = JI.at(-1)) || void 0 === pI || pI.focus();
      else if (!II.shiftKey && (-1 === iI || iI === JI.length - 1)) {
        var rI;
        II.preventDefault(), null === (rI = JI[0]) || void 0 === rI || rI.focus()
      }
    }

    function Cr() {
      const II = (0, cI.useRef)(null);
      return (0, cI.useCallback)((JI => {
        var iI;
        JI ? (II.current = document.activeElement, JI.focus()) : null === (iI = II.current) || void 0 === iI || iI.focus()
      }), [])
    }

    function Fr(II) {
      let {
        percent: JI,
        label: iI,
        levelUpToken: pI,
        colour: rI
      } = II;
      return (0, Dr.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": iI,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": JI,
        "aria-valuetext": iI,
        children: [(0, Dr.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${JI/100})`
          }
        }), null !== pI && void 0 !== pI && (0, Dr.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": rI
          }
        }, pI)]
      })
    }

    function Nr(II) {
      let {
        mount: JI
      } = II;
      return (0, Dr.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: JI,
        hidden: !0,
        children: (0, Dr.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, Dr.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, Dr.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function Ar(II, JI, iI, pI) {
      (0, cI.useLayoutEffect)((() => {
        const rI = II.current;
        if (!iI || null === JI || void 0 === JI || !JI.local || !rI) return;
        const mI = Array.from(rI.querySelectorAll(".SkyblockMapNode")),
          EI = [...JI.points, ...JI.portals],
          gI = () => {
            const II = rI.clientWidth,
              iI = rI.clientHeight,
              gI = mI.map(((rI, mI) => {
                const gI = EI[mI];
                return {
                  id: gI.id,
                  portal: mI >= JI.points.length,
                  x: gI.position[0] * II / 100,
                  y: gI.position[1] * iI / 100,
                  width: rI.offsetWidth / pI,
                  height: rI.offsetHeight / pI
                }
              })),
              wI = new Map(EI.map(((II, JI) => [II.id, mI[JI]])));
            for (const JI of function(II, JI, iI) {
                const pI = [],
                  rI = [...II].sort(((II, JI) => Number(JI.portal) - Number(II.portal) || II.id.localeCompare(JI.id)));
                for (const mI of rI) {
                  const II = II => Math.max(mI.width / 2, Math.min(JI - mI.width / 2, II)),
                    rI = II => Math.max(mI.height / 2, Math.min(iI - mI.height / 2, II)),
                    EI = [II(mI.x)],
                    gI = [rI(mI.y)];
                  for (const JI of pI) EI.push(II(JI.x - (JI.width + mI.width) / 2 - 4), II(JI.x + (JI.width + mI.width) / 2 + 4)), gI.push(rI(JI.y - (JI.height + mI.height) / 2 - 4), rI(JI.y + (JI.height + mI.height) / 2 + 4));
                  let wI = {
                      ...mI,
                      x: EI[0],
                      y: gI[0]
                    },
                    MI = 1 / 0,
                    uI = 1 / 0;
                  for (const JI of new Set(EI))
                    for (const II of new Set(gI)) {
                      let iI = 0;
                      for (const EI of pI) iI += Math.max(0, (mI.width + EI.width) / 2 + 4 - Math.abs(JI - EI.x)) * Math.max(0, (mI.height + EI.height) / 2 + 4 - Math.abs(II - EI.y));
                      const rI = (JI - mI.x) ** 2 + (II - mI.y) ** 2;
                      (iI < MI || iI === MI && rI < uI) && (wI = {
                        ...mI,
                        x: JI,
                        y: II
                      }, MI = iI, uI = rI)
                    }
                  pI.push(wI)
                }
                return pI
              }(gI, II, iI)) {
              const II = wI.get(JI.id);
              II.style.left = `${JI.x}px`, II.style.top = `${JI.y}px`
            }
          };
        gI();
        const wI = new ResizeObserver(gI);
        wI.observe(rI);
        for (const II of mI) wI.observe(II);
        return () => {
          wI.disconnect()
        }
      }), [II, JI, iI, pI])
    }
    var Vr = iI(67199),
      br = iI(67184);

    function Wr(II) {
      var JI, iI, pI, rI;
      let {
        controller: mI,
        navigation: EI
      } = II;
      const gI = (0, Pr.h)(uI, mI.getSnapshot()),
        {
          t: wI
        } = (0, er.D)(),
        MI = Cr(),
        xI = gI.presentation,
        kI = (0, cI.useRef)(null),
        eI = (0, cI.useRef)(null),
        PI = Boolean(gI.open && (null === xI || void 0 === xI ? void 0 : xI.local) && xI.background),
        DI = (0, Vr.b)(kI, PI, `${gI.open}|${gI.tab}|${null===xI||void 0===xI||null===(JI=xI.background)||void 0===JI?void 0:JI.geometryKey}`, null !== (iI = null === xI || void 0 === xI || null === (pI = xI.background) || void 0 === pI ? void 0 : pI.ratio) && void 0 !== iI ? iI : 2);
      if (Ar(eI, xI, gI.open, DI.view.zoom), !xI || !gI.open) return null;
      const LI = xI.local ? xI.background : null,
        XI = {
          "--map-ratio": String(null !== (rI = null === LI || void 0 === LI ? void 0 : LI.ratio) && void 0 !== rI ? rI : 2),
          backgroundColor: null === LI || void 0 === LI ? void 0 : LI.colour
        },
        HI = {
          "--map-zoom": String(DI.view.zoom),
          transform: `translate(${100*DI.view.x}%, ${100*DI.view.y}%) scale(${DI.view.zoom})`
        };
      return (0, Dr.jsx)(yr.c, {
        show: gI.open,
        close: mI.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Dr.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: MI,
          onKeyDown: nr,
          children: [(0, Dr.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Dr.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, Dr.jsx)("h2", {
                id: "skyblockMapTitle",
                children: wI("skyblockGame:map")
              }), xI.minimap && (0, Dr.jsx)("p", {
                children: xI.minimap.caption
              })]
            }), (0, Dr.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((II => (0, Dr.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": II === gI.tab ? "true" : void 0,
                className: Er()({
                  Selected: II === gI.tab
                }),
                "aria-pressed": II === gI.tab,
                onClick: () => {
                  mI.selectTab(II)
                },
                children: wI("local" === II ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, II)))
            }), (0, Dr.jsx)(cr.l, {
              padIgnore: !0,
              onClick: mI.dismiss
            })]
          }), (0, Dr.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, Dr.jsxs)("div", {
              ref: kI,
              className: Er()("SkyblockMapCanvas", {
                Local: xI.local,
                Overview: !xI.local,
                Zoomed: DI.view.zoom > 1
              }),
              style: XI,
              children: [(0, Dr.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: PI ? HI : void 0,
                children: (0, Dr.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: eI,
                  children: [LI && (0, Dr.jsx)(Kr, {
                    className: "SkyblockMapTerrain",
                    imageKey: LI.imageKey,
                    fallbackImageKey: LI.fallbackImageKey,
                    geometryKey: LI.geometryKey,
                    alt: LI.label
                  }), xI.local && (0, Dr.jsx)(Nr, {
                    mount: EI.display.mountMapSearchArea
                  }), !xI.local && (0, Dr.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: xI.connections.map((II => (0, Dr.jsx)("line", {
                      className: Er()({
                        Explored: II.explored
                      }),
                      x1: II.start[0],
                      y1: II.start[1],
                      x2: II.end[0],
                      y2: II.end[1]
                    }, II.id)))
                  }), xI.points.map((II => {
                    const JI = !xI.local && II.thumbnail ? hr[II.thumbnail] : void 0;
                    return (0, Dr.jsxs)("div", {
                      className: Er()("SkyblockMapNode", {
                        Current: II.current
                      }),
                      style: {
                        left: `${II.position[0]}%`,
                        top: `${II.position[1]}%`
                      },
                      children: [(0, Dr.jsxs)(cr.g, {
                        className: Er()("SkyblockMapPin", {
                          Unknown: !II.visited,
                          Current: II.current
                        }),
                        disabled: gI.pending,
                        onClick: () => {
                          mI.travel(II.travelKind, II.travelId)
                        },
                        children: [JI && (0, Dr.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: JI,
                          alt: ""
                        }), !JI && (0, Dr.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, Dr.jsx)(Xr.c, {
                            icon: II.icon
                          })
                        }), (0, Dr.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: II.name
                        })]
                      }), II.current && (0, Dr.jsx)("span", {
                        className: Er()("SkyblockMapHereBadge", {
                          Above: II.position[1] > 50
                        }),
                        children: wI("skyblockGame:mapYouAreHere")
                      })]
                    }, II.id)
                  })), xI.portals.map((II => (0, Dr.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${II.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${II.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, Dr.jsxs)(cr.g, {
                      className: "SkyblockMapPin",
                      disabled: gI.pending,
                      onClick: () => {
                        mI.travel(II.travelKind, II.travelId)
                      },
                      children: [(0, Dr.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: II.colour
                        },
                        "aria-hidden": "true",
                        children: (0, Dr.jsx)(Xr.c, {
                          icon: II.icon
                        })
                      }), (0, Dr.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: II.name
                      })]
                    })
                  }, II.id))), xI.local && (0, Dr.jsx)(Hr, {
                    controller: EI
                  })]
                })
              }), PI && (0, Dr.jsx)(br.b, {
                zoom: DI,
                zoomInLabel: wI("skyblockGame:mapZoomIn"),
                zoomOutLabel: wI("skyblockGame:mapZoomOut")
              }), (0, Dr.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: gI.feedback
              })]
            })
          }), (0, Dr.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [xI.progress && (0, Dr.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, Dr.jsx)("span", {
                children: xI.progress
              }), (0, Dr.jsx)(Fr, {
                percent: xI.percent,
                label: xI.progress
              })]
            }), xI.noLandmarks && (0, Dr.jsx)("span", {
              children: wI("skyblockGame:mapNoLandmarks")
            }), xI.canTravel && (0, Dr.jsx)("span", {
              className: "SkyblockMapHint",
              children: wI("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function Gr(II) {
      let {
        view: JI,
        controller: iI,
        navigation: pI
      } = II;
      const {
        t: rI
      } = (0, er.D)(), {
        isTouchScreen: mI
      } = (0, gr.o)(["isTouchScreen"]);
      return (0, Dr.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": rI("skyblockGame:mapLocal"),
        children: [mI && (0, Dr.jsx)(cr.g, {
          className: "SkyblockMinimapOpen",
          onClick: iI.showLocal,
          children: rI("skyblockGame:map")
        }), (0, Dr.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: JI.colour
          },
          children: [(0, Dr.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: pI.display.mountTerrain,
            style: {
              width: JI.width,
              height: JI.height
            },
            children: [(0, Dr.jsx)(Kr, {
              imageKey: JI.imageKey,
              fallbackImageKey: JI.fallbackImageKey,
              geometryKey: JI.geometryKey,
              alt: JI.label
            }), (0, Dr.jsx)(Nr, {
              mount: pI.display.mountMinimapSearchArea
            }), JI.markers.map((II => (0, Dr.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${II.position[0]}%`,
                top: `${II.position[1]}%`,
                color: II.colour
              },
              title: II.name,
              children: (0, Dr.jsx)(Xr.c, {
                icon: II.icon
              })
            }, II.id)))]
          }), (0, Dr.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: rI("skyblockGame:mapYouAreHere"),
            children: (0, Dr.jsx)(Xr.c, {
              icon: "player"
            })
          })]
        }), (0, Dr.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: JI.caption
        })]
      })
    }

    function jr(II) {
      let {
        controller: JI
      } = II;
      return (0, Dr.jsxs)("div", {
        className: "SkyblockCompass",
        ref: JI.display.mountCompass,
        children: [(0, Dr.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, Dr.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, Dr.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function or(II) {
      let {
        controller: JI,
        surface: iI
      } = II;
      const {
        t: pI
      } = (0, er.D)(), rI = (0, Pr.h)(dJ, JI.getSnapshot()), mI = Cr();
      return rI.enabled ? (0, Dr.jsxs)(Dr.Fragment, {
        children: ["hud" === iI && (0, Dr.jsx)(wr.f, {
          placement: "statBars",
          children: rI.hud && (0, Dr.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": rI.hud.colour
            },
            children: [(0, Dr.jsx)(Fr, {
              percent: rI.hud.skill.percent,
              label: rI.hud.skill.xp,
              levelUpToken: rI.hud.levelUpToken,
              colour: rI.hud.colour
            }), (0, Dr.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, Dr.jsxs)("span", {
                children: [rI.hud.skill.label, " \xb7 ", rI.hud.skill.level]
              }), (0, Dr.jsx)("span", {
                children: rI.hud.gain
              })]
            })]
          })
        }), "hud" === iI && (0, Dr.jsx)(wr.f, {
          children: rI.hud && (0, Dr.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, Dr.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, Dr.jsx)("strong", {
                children: rI.hud.skill.label
              }), (0, Dr.jsx)("span", {
                children: rI.hud.gain
              })]
            }), (0, Dr.jsx)(Fr, {
              percent: rI.hud.skill.percent,
              label: rI.hud.skill.xp,
              levelUpToken: rI.hud.levelUpToken,
              colour: rI.hud.colour
            }), (0, Dr.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, Dr.jsx)("span", {
                children: rI.hud.skill.level
              }), (0, Dr.jsx)("span", {
                children: rI.hud.skill.xp
              })]
            })]
          })
        }), "menu" === iI && (0, Dr.jsx)(yr.c, {
          show: rI.open,
          close: JI.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, Dr.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: mI,
            onKeyDown: nr,
            children: [(0, Dr.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, Dr.jsxs)("div", {
                children: [(0, Dr.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: pI("skyblockGame:skills")
                }), (0, Dr.jsx)("p", {
                  children: pI("skyblockGame:skillsIntro")
                })]
              }), (0, Dr.jsx)(cr.l, {
                padIgnore: !0,
                onClick: JI.dismiss
              })]
            }), (0, Dr.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, Dr.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: rI.skills.map((II => (0, Dr.jsxs)(cr.g, {
                  className: Er()("SkyblockSkillCard", {
                    Selected: II.selected
                  }),
                  ariaPressed: II.selected,
                  onClick: () => {
                    JI.select(II.id)
                  },
                  children: [(0, Dr.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, Dr.jsx)(ur.e, {
                      itemName: II.icon,
                      amount: 0
                    })
                  }), (0, Dr.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, Dr.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, Dr.jsx)("strong", {
                        children: II.label
                      }), (0, Dr.jsx)("span", {
                        children: II.level
                      })]
                    }), (0, Dr.jsx)(Fr, {
                      percent: II.percent,
                      label: `${II.label}: ${II.xp}`
                    }), (0, Dr.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: II.xp
                    })]
                  })]
                }, II.id)))
              }), rI.detail && (0, Dr.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, Dr.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, Dr.jsx)(ur.e, {
                    itemName: rI.detail.icon,
                    amount: 0
                  })
                }), (0, Dr.jsx)("h3", {
                  children: rI.detail.label
                }), (0, Dr.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: rI.detail.level
                }), (0, Dr.jsx)("p", {
                  children: rI.detail.description
                }), (0, Dr.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, Dr.jsx)("strong", {
                    children: pI("skyblockGame:currentBenefit")
                  }), (0, Dr.jsx)("span", {
                    children: rI.detail.benefit
                  })]
                }), (0, Dr.jsx)(Fr, {
                  percent: rI.detail.percent,
                  label: rI.detail.xp
                }), (0, Dr.jsx)("p", {
                  children: rI.detail.xp
                }), (0, Dr.jsx)("h4", {
                  children: pI("skyblockGame:earnXp")
                }), (0, Dr.jsx)("ul", {
                  children: rI.detail.sources.map((II => (0, Dr.jsx)("li", {
                    children: II
                  }, II)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var fr = iI(1868),
      sr = iI(7909),
      tr = iI(453);

    function Sr(II) {
      let {
        item: JI
      } = II;
      return (0, Dr.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, Dr.jsx)(ur.e, {
          itemName: JI,
          amount: 0
        })
      })
    }

    function Tr(II) {
      let {
        name: JI,
        percent: iI,
        progress: pI
      } = II;
      return (0, Dr.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, Dr.jsx)(Fr, {
          percent: iI,
          label: `${(0,tr.Jb)(JI)}: ${pI}`
        }), (0, Dr.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: pI
        })]
      })
    }

    function dr(II) {
      let {
        subquests: JI,
        showDescriptions: iI = !1
      } = II;
      return (0, Dr.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: JI.map((II => {
          const JI = iI && "completed" === II.status,
            pI = (0, Dr.jsxs)("li", {
              className: Er()("SkyblockQuestStep", II.status, {
                JustFinished: II.justFinished,
                JustUnlocked: II.justUnlocked
              }),
              tabIndex: JI ? 0 : void 0,
              children: [null !== II.iconItem && (0, Dr.jsx)(Sr, {
                item: II.iconItem
              }), null === II.iconItem && (0, Dr.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === II.status ? "\u2713" : "skipped" === II.status ? "\u2212" : "\u25cb"
              }), (0, Dr.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, Dr.jsx)("strong", {
                  children: (0, Dr.jsx)(sr.e, {
                    text: II.name
                  })
                }), iI && !JI && (0, Dr.jsx)("span", {
                  children: (0, Dr.jsx)(sr.e, {
                    text: II.description
                  })
                }), null !== II.barPercent && (0, Dr.jsx)(Tr, {
                  name: II.name,
                  percent: II.barPercent,
                  progress: II.progress
                }), null === II.barPercent && !JI && (0, Dr.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: II.statusLabel
                })]
              })]
            }, II.id);
          return JI ? (0, Dr.jsx)(fr.g, {
            delayShow: 200,
            tooltipInner: (0, Dr.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, Dr.jsx)("span", {
                children: (0, Dr.jsx)(sr.e, {
                  text: II.description
                })
              }), (0, Dr.jsx)("strong", {
                children: II.statusLabel
              })]
            }),
            children: pI
          }, II.id) : pI
        }))
      })
    }

    function ar(II) {
      let {
        quest: JI,
        select: iI
      } = II;
      const {
        t: pI
      } = (0, er.D)(), rI = JI.focusStep;
      return (0, Dr.jsxs)(cr.g, {
        className: Er()("SkyblockQuestCard", {
          Selected: JI.selected,
          Tracked: JI.tracked
        }),
        onClick: () => {
          iI(JI.id)
        },
        children: [(0, Dr.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, Dr.jsx)("strong", {
            children: (0, Dr.jsx)(sr.e, {
              text: JI.name
            })
          }), JI.tracked && (0, Dr.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: pI("skyblockGame:currentQuest")
          })]
        }), rI && (0, Dr.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== rI.iconItem && (0, Dr.jsx)(Sr, {
            item: rI.iconItem
          }), (0, Dr.jsx)(Tr, {
            name: rI.name,
            percent: rI.barPercent,
            progress: rI.progress
          })]
        }), (0, Dr.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: JI.progress
        })]
      })
    }

    function Or(II) {
      let {
        controller: JI,
        surface: iI
      } = II;
      const pI = (0, Pr.h)(RJ, JI.getSnapshot()),
        {
          t: rI
        } = (0, er.D)(),
        mI = Cr();
      return pI.enabled ? (0, Dr.jsxs)(Dr.Fragment, {
        children: ["hud" === iI && (0, Dr.jsx)(Dr.Fragment, {
          children: pI.tracked && (0, Dr.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: YJ,
            children: (0, Dr.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [pI.trackedStepPulse > 0 && (0, Dr.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, pI.trackedStepPulse), (0, Dr.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: rI("skyblockGame:currentQuest")
              }), (0, Dr.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, Dr.jsx)("strong", {
                  children: (0, Dr.jsx)(sr.e, {
                    text: pI.tracked.name
                  })
                }), null !== pI.tracked.clock && (0, Dr.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: pI.tracked.clock
                })]
              }), (0, Dr.jsx)(dr, {
                subquests: pI.tracked.subquests
              })]
            })
          })
        }), "menu" === iI && (0, Dr.jsx)(yr.c, {
          show: pI.open,
          close: JI.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, Dr.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: mI,
            onKeyDown: nr,
            children: [(0, Dr.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, Dr.jsx)("div", {
                children: (0, Dr.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: rI("skyblockGame:quests")
                })
              }), (0, Dr.jsx)(cr.l, {
                padIgnore: !0,
                onClick: JI.dismiss
              })]
            }), (0, Dr.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, Dr.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, Dr.jsx)("h3", {
                  children: rI("skyblockGame:current")
                }), 0 === pI.active.length && (0, Dr.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: rI("skyblockGame:noActiveQuests")
                }), pI.active.map((II => (0, Dr.jsx)(ar, {
                  quest: II,
                  select: JI.select
                }, II.id))), (0, Dr.jsx)("h3", {
                  children: (0, Dr.jsxs)("button", {
                    type: "button",
                    className: Er()("SkyblockQuestSectionToggle", {
                      Expanded: pI.completedExpanded
                    }),
                    "aria-expanded": pI.completedExpanded,
                    onClick: JI.toggleCompleted,
                    children: [(0, Dr.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), rI("skyblockGame:completed"), (0, Dr.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: pI.completed.length
                    })]
                  })
                }), pI.completedExpanded && 0 === pI.completed.length && (0, Dr.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: rI("skyblockGame:noCompletedQuests")
                }), pI.completedExpanded && pI.completed.map((II => (0, Dr.jsx)(ar, {
                  quest: II,
                  select: JI.select
                }, II.id)))]
              }), pI.detail && (0, Dr.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [pI.detail.completed && (0, Dr.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: rI("skyblockGame:completedQuest")
                }), (0, Dr.jsx)("h3", {
                  children: (0, Dr.jsx)(sr.e, {
                    text: pI.detail.name
                  })
                }), (0, Dr.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, Dr.jsx)(sr.e, {
                    text: pI.detail.description
                  })
                }), (0, Dr.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [pI.detail.progress, null !== pI.detail.clock && (0, Dr.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: pI.detail.clock
                  })]
                }), (0, Dr.jsx)(dr, {
                  subquests: pI.detail.subquests,
                  showDescriptions: !0
                }), pI.detail.tracked && (0, Dr.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: pI.detail.trackLabel
                }), !pI.detail.completed && !pI.detail.tracked && (0, Dr.jsx)(cr.p, {
                  onClick: JI.trackSelected,
                  disabled: !pI.detail.canTrack,
                  children: pI.detail.trackLabel
                }), pI.detail.canViewDialogue && (0, Dr.jsx)(cr.g, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: JI.viewDialogue,
                  children: rI("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Yr = iI(1908),
      Rr = iI(5022);

    function Qr(II, JI, iI, pI, rI) {
      const mI = II => "linear" === rI ? II : {
          ci: rI,
          point: II
        },
        EI = {};
      for (const [gI, wI] of pI)
        for (const [JI, iI] of Object.entries(II(gI, wI, mI))) EI[JI] ??= {
          timeline: []
        }, EI[JI].timeline.push(iI);
      return {
        Hi: JI,
        loop: iI,
        Zi: EI
      }
    }
    const Ur = .547,
      lr = .022,
      vr = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      zr = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function Br(II, JI, iI) {
      const {
        drop: pI = 0,
        shift: rI = 0,
        torso: mI = 0,
        nod: EI = 0,
        tilt: gI = 0,
        legs: wI = [0, 0],
        arms: MI = 0,
        spread: uI = 0
      } = JI, xI = Ur * Math.cos(mI) - lr * Math.sin(mI), kI = Ur * Math.sin(mI) + lr * Math.cos(mI), eI = iI([0, -pI, rI]);
      return {
        LowerBody: {
          timeFraction: II,
          position: eI,
          rotation: iI([0, 0, 0])
        },
        UpperBody: {
          timeFraction: II,
          position: eI,
          rotation: iI([mI, 0, gI])
        },
        HeadMesh: {
          timeFraction: II,
          position: iI([0, xI - Ur - pI, kI - lr + rI]),
          rotation: iI([mI + EI, 0, gI])
        },
        LegLeftMesh: {
          timeFraction: II,
          rotation: iI([wI[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: II,
          rotation: iI([wI[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: II,
          rotation: iI([MI, 0, uI])
        },
        ArmRightMesh: {
          timeFraction: II,
          rotation: iI([MI, 0, -uI])
        }
      }
    }

    function Im(II, JI, iI) {
      return Qr(Br, II, JI, iI, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function Jm(II) {
      return "number" === typeof II ? [II, II] : II
    }

    function im(II, JI, iI) {
      const {
        rise: pI = 0,
        shift: rI = 0,
        torso: mI = 0,
        twist: EI = 0,
        tilt: gI = 0,
        nod: wI = 0,
        cock: MI = 0,
        arms: uI = 0,
        spread: xI = 0
      } = JI, [kI, eI] = Jm(uI), [PI, DI] = Jm(xI);
      return {
        TorsoNode: {
          timeFraction: II,
          position: iI([0, pI, rI]),
          rotation: iI([mI, EI, gI])
        },
        HeadMesh: {
          timeFraction: II,
          rotation: iI([wI, 0, MI])
        },
        ArmLeftMesh: {
          timeFraction: II,
          rotation: iI([kI, 0, PI])
        },
        ArmRightMesh: {
          timeFraction: II,
          rotation: iI([eI, 0, -DI])
        }
      }
    }
    const pm = [1.0625, -1, 0];

    function rm(II) {
      return "number" === typeof II ? [II, II] : II
    }

    function mm(II, JI, iI) {
      const {
        drop: pI = 0,
        shift: rI = 0,
        torso: mI = 0,
        tilt: EI = 0,
        nod: gI = 0,
        cock: wI = 0,
        legs: MI = [0, 0],
        arms: uI = 0,
        spread: xI = 0
      } = JI, [kI, eI] = rm(uI), [PI, DI] = rm(xI), LI = -mI, XI = -EI, [HI, qI, hI] = function(II, JI) {
        const [iI, pI, rI] = [-pm[0], pm[1], -pm[2]], mI = iI * Math.cos(JI) - pI * Math.sin(JI), EI = iI * Math.sin(JI) + pI * Math.cos(JI);
        return [mI - iI, -(EI * Math.cos(II) - rI * Math.sin(II) - pI), EI * Math.sin(II) + rI * Math.cos(II) - rI]
      }(LI, XI), ZI = iI([0, -pI, rI]);
      return {
        TorsoNode: {
          timeFraction: II,
          position: iI([HI, qI - pI, hI + rI]),
          rotation: iI([LI, 0, XI])
        },
        HeadMesh: {
          timeFraction: II,
          rotation: iI([-gI, 0, -wI])
        },
        ArmLeftMesh: {
          timeFraction: II,
          rotation: iI([-kI, 0, -PI])
        },
        ArmRightMesh: {
          timeFraction: II,
          rotation: iI([-eI, 0, DI])
        },
        LegLeftMesh: {
          timeFraction: II,
          position: ZI,
          rotation: iI([-MI[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: II,
          position: ZI,
          rotation: iI([-MI[1], 0, 0])
        }
      }
    }
    var Em = iI(42152),
      gm = iI(46136),
      wm = iI(42145);

    function Mm(II, JI, iI) {
      var pI, rI;
      const mI = function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return II + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - II) * iI
        },
        [EI, gI] = null !== (pI = II.legs) && void 0 !== pI ? pI : [0, 0],
        [wI, MI] = null !== (rI = JI.legs) && void 0 !== rI ? rI : [0, 0];
      return {
        drop: mI(II.drop, JI.drop),
        shift: mI(II.shift, JI.shift),
        torso: mI(II.torso, JI.torso),
        nod: mI(II.nod, JI.nod),
        tilt: mI(II.tilt, JI.tilt),
        legs: [mI(EI, wI), mI(gI, MI)],
        arms: mI(II.arms, JI.arms),
        spread: mI(II.spread, JI.spread)
      }
    }
    const um = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      xm = Im(4400, !0, [
        [0, um],
        [.16, {
          ...um,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, um],
        [.44, {
          ...um,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, Mm(um, vr, .7)],
        [.66, Mm(um, vr, .78)],
        [.74, Mm(um, zr, .65)],
        [.86, {
          ...um,
          drop: .14
        }],
        [1, um]
      ], "catmull-rom-spline"),
      km = {
        ...um,
        drop: .14,
        torso: .3,
        spread: .4
      },
      em = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      Pm = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      Dm = {
        caveGolem: xm,
        magmaGolem: Im(3600, !0, [
          [0, km],
          [.12, {
            ...km,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...km,
            tilt: -.08
          }],
          [.4, {
            ...km,
            tilt: .06,
            drop: .11
          }],
          [.52, Mm(km, vr, .9)],
          [.62, Mm(km, zr, .8)],
          [.7, Mm(km, zr, .45)],
          [.78, Mm(km, zr, .85)],
          [.9, {
            ...km,
            drop: .17
          }],
          [1, km]
        ], "catmull-rom-spline"),
        frostWraith: function(II, JI, iI) {
          return Qr(im, II, JI, iI, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, em],
          [.14, {
            ...em,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...em,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...em,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...em,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...em,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...em,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...em,
            rise: .16,
            tilt: -.04
          }],
          [1, em]
        ], "catmull-rom-spline"),
        tikiTerror: function(II, JI, iI) {
          return Qr(mm, II, JI, iI, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, Pm],
          [.16, {
            ...Pm,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, Pm],
          [.44, {
            ...Pm,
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
            ...Pm,
            drop: .1
          }],
          [1, Pm]
        ], "catmull-rom-spline")
      },
      Lm = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      Xm = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      Hm = Object.fromEntries(Object.entries(Dm).map((II => {
        let [JI, iI] = II;
        return [JI, (0, wm.b)((0, Em.h)(iI), JI)]
      })));

    function qm(II) {
      const JI = function(II) {
        var JI;
        const iI = (0, gm.d)(II).poseRig;
        return null !== (JI = Xm[II]) && void 0 !== JI ? JI : void 0 === iI ? null : Lm[iI]
      }(II);
      return null === JI ? null : Hm[JI]
    }

    function hm(II) {
      return {
        "--difficulty-colour": II
      }
    }
    const Zm = (0, cI.lazy)((() => (0, Rr.b)(iI.e(296).then((() => iI(69286))), (II => II.MobPreview))));

    function Km(II) {
      var JI, iI, pI;
      let {
        picker: rI,
        controller: mI
      } = II;
      const {
        t: EI
      } = (0, er.D)(), gI = Cr(), {
        page: wI
      } = rI;
      return (0, Dr.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: gI,
        onKeyDown: II => {
          "ArrowLeft" === II.key ? (II.preventDefault(), II.stopPropagation(), mI.previous()) : "ArrowRight" === II.key ? (II.preventDefault(), II.stopPropagation(), mI.next()) : nr(II)
        },
        style: hm(wI.colour),
        children: [(0, Dr.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, Dr.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: rI.dungeonName
          }), (0, Dr.jsx)(cr.l, {
            padIgnore: !0,
            onClick: mI.dismiss
          })]
        }), (0, Dr.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, Dr.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, Dr.jsx)(cr.g, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !rI.canPrevious,
              onClick: mI.previous,
              children: (0, Dr.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, Dr.jsx)(Yr.d, {
                  name: "angle-up"
                })
              })
            }), (0, Dr.jsxs)("div", {
              className: Er()("SkyblockBossPickerBoss", {
                Locked: !wI.unlocked
              }),
              children: [null !== wI.bossMobType && (0, Dr.jsx)(cI.Suspense, {
                fallback: (0, Dr.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, Dr.jsx)(Zm, {
                  className: "SkyblockBossPickerModel",
                  mobType: wI.bossMobType,
                  variation: wI.bossMobVariation,
                  animation: null !== (JI = qm(wI.bossMobType)) && void 0 !== JI ? JI : void 0
                })
              }), null === wI.bossMobType && (0, Dr.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, Dr.jsx)(cr.g, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !rI.canNext,
              onClick: mI.next,
              children: (0, Dr.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, Dr.jsx)(Yr.d, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, Dr.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, Dr.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [wI.beaten && (0, Dr.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), wI.label]
            }), (0, Dr.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (iI = wI.bossName) && void 0 !== iI ? iI : "???"
            }), (0, Dr.jsxs)("span", {
              className: Er()("SkyblockBossPickerRecord", {
                Locked: null !== wI.lockedHint
              }),
              children: [null !== wI.lockedHintHighlight && (0, Dr.jsxs)(Dr.Fragment, {
                children: [wI.lockedHintHighlight.before, (0, Dr.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: hm(wI.lockedHintHighlight.colour),
                  children: [null !== wI.lockedHintHighlight.icon && (0, Dr.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, Dr.jsx)(ur.e, {
                      itemName: wI.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), wI.lockedHintHighlight.name]
                }), wI.lockedHintHighlight.after]
              }), null === wI.lockedHintHighlight && (null !== (pI = wI.lockedHint) && void 0 !== pI ? pI : wI.summary)]
            })]
          }), (0, Dr.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: rI.pages.map((II => (0, Dr.jsx)("span", {
              className: Er()("SkyblockBossPickerDot", {
                Current: II.current,
                Locked: !II.unlocked
              }),
              style: hm(II.colour)
            }, II.difficulty)))
          }), (0, Dr.jsx)(cr.u, {
            className: "SkyblockBossPickerFight",
            disabled: !wI.unlocked,
            onClick: mI.enter,
            children: EI("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function ym(II) {
      let {
        dungeon: JI,
        select: iI
      } = II;
      return (0, Dr.jsxs)(cr.g, {
        className: Er()("SkyblockDungeonCard", {
          Selected: JI.selected
        }),
        onClick: () => {
          iI(JI.id)
        },
        children: [(0, Dr.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, Dr.jsx)("strong", {
            children: JI.name
          }), (0, Dr.jsx)("span", {
            children: JI.beatenSummary
          })]
        }), (0, Dr.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: JI.difficulties.map((II => (0, Dr.jsxs)("span", {
            className: Er()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: II.beaten
            }),
            style: hm(II.colour),
            title: II.summary,
            children: [II.beaten && (0, Dr.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), II.label]
          }, II.difficulty)))
        })]
      })
    }

    function cm(II) {
      let {
        controller: JI
      } = II;
      const iI = (0, Pr.h)(vJ, JI.getSnapshot()),
        {
          t: pI
        } = (0, er.D)(),
        rI = Cr();
      return iI.enabled ? (0, Dr.jsxs)(yr.c, {
        show: iI.open,
        close: JI.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [iI.picker && (0, Dr.jsx)(Km, {
          picker: iI.picker,
          controller: JI
        }), !iI.picker && (0, Dr.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: rI,
          onKeyDown: nr,
          children: [(0, Dr.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Dr.jsxs)("div", {
              children: [(0, Dr.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: pI("skyblockGame:dungeons")
              }), (0, Dr.jsx)("p", {
                children: pI("skyblockGame:dungeonsIntro")
              })]
            }), (0, Dr.jsx)(cr.l, {
              padIgnore: !0,
              onClick: JI.dismiss
            })]
          }), (0, Dr.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, Dr.jsx)("div", {
              className: "SkyblockDungeonList",
              children: iI.dungeons.map((II => (0, Dr.jsx)(ym, {
                dungeon: II,
                select: JI.select
              }, II.id)))
            }), iI.detail && (0, Dr.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, Dr.jsx)("h3", {
                children: iI.detail.name
              }), (0, Dr.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: iI.detail.difficulties.map((II => (0, Dr.jsxs)("li", {
                  className: Er()("SkyblockDungeonRecord", {
                    Beaten: II.beaten
                  }),
                  children: [(0, Dr.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: hm(II.colour),
                    children: [II.beaten && (0, Dr.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), II.label]
                  }), (0, Dr.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: II.summary
                  })]
                }, II.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function nm(II) {
      let {
        collection: JI,
        select: iI
      } = II;
      return (0, Dr.jsxs)(cr.g, {
        className: Er()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: JI.selected,
          Locked: JI.locked
        }),
        ariaPressed: JI.selected,
        onClick: () => {
          iI(JI.id)
        },
        children: [(0, Dr.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, Dr.jsx)(ur.e, {
            itemName: JI.icon,
            amount: 0
          })
        }), (0, Dr.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, Dr.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, Dr.jsx)("strong", {
              children: JI.name
            }), (0, Dr.jsx)("span", {
              children: JI.tier
            })]
          }), (0, Dr.jsx)(Fr, {
            percent: JI.percent,
            label: `${JI.name}: ${JI.progress}`
          }), (0, Dr.jsx)("span", {
            className: "SkyblockSkillXp",
            children: JI.progress
          })]
        })]
      })
    }

    function Cm(II) {
      let {
        collection: JI
      } = II;
      const {
        t: iI
      } = (0, er.D)();
      return (0, Dr.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, Dr.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, Dr.jsx)(ur.e, {
            itemName: JI.icon,
            amount: 0
          })
        }), (0, Dr.jsx)("h3", {
          children: JI.name
        }), (0, Dr.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: JI.tier
        }), (0, Dr.jsx)("p", {
          children: JI.locked ? iI("skyblockGame:collectionLocked") : JI.count
        }), null !== JI.nextReward && (0, Dr.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, Dr.jsx)("strong", {
            children: iI("skyblockGame:collectionNextReward")
          }), (0, Dr.jsx)("span", {
            children: JI.nextReward
          })]
        }), (0, Dr.jsx)(Fr, {
          percent: JI.percent,
          label: JI.progress
        }), (0, Dr.jsx)("p", {
          children: JI.progress
        })]
      })
    }

    function Fm(II) {
      let {
        controller: JI
      } = II;
      const iI = (0, Pr.h)(qi, JI.getSnapshot()),
        {
          t: pI
        } = (0, er.D)(),
        rI = Cr();
      return iI.enabled ? (0, Dr.jsx)(yr.c, {
        show: iI.open,
        close: JI.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Dr.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: rI,
          onKeyDown: nr,
          children: [(0, Dr.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Dr.jsxs)("div", {
              children: [(0, Dr.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: pI("skyblockGame:collections")
              }), (0, Dr.jsxs)("p", {
                children: [pI("skyblockGame:collectionsIntro"), " ", iI.tiersUnlocked]
              })]
            }), (0, Dr.jsx)(cr.l, {
              padIgnore: !0,
              onClick: JI.dismiss
            })]
          }), (0, Dr.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: iI.categories.map((II => (0, Dr.jsxs)(cr.g, {
              className: Er()("SkyblockCollectionCategory", {
                Selected: II.selected
              }),
              ariaPressed: II.selected,
              padTabSelected: II.selected,
              onClick: () => {
                JI.selectCategory(II.id)
              },
              children: [(0, Dr.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, Dr.jsx)(ur.e, {
                  itemName: II.icon,
                  amount: 0
                })
              }), (0, Dr.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, Dr.jsx)("strong", {
                  children: II.label
                }), (0, Dr.jsx)("span", {
                  children: II.tiers
                })]
              })]
            }, II.id)))
          }), (0, Dr.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, Dr.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: iI.collections.map((II => (0, Dr.jsx)(nm, {
                collection: II,
                select: JI.select
              }, II.id)))
            }), iI.detail && (0, Dr.jsx)(Cm, {
              collection: iI.detail
            })]
          })]
        })
      }) : null
    }
    const Nm = ["completed", "active", "available", "locked"],
      Am = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function Vm(II) {
      let {
        controller: JI
      } = II;
      const iI = (0, Pr.h)(Wi, JI.getSnapshot()),
        {
          t: pI
        } = (0, er.D)(),
        rI = Cr();
      return iI.enabled ? (0, Dr.jsx)(yr.c, {
        show: iI.open,
        close: JI.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Dr.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: rI,
          onKeyDown: nr,
          children: [(0, Dr.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Dr.jsxs)("div", {
              children: [(0, Dr.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: pI("skyblockDevQuests:title")
              }), (0, Dr.jsx)("p", {
                children: pI("skyblockDevQuests:intro")
              })]
            }), (0, Dr.jsx)(cr.l, {
              onClick: JI.dismiss
            })]
          }), (0, Dr.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [Nm.map((II => (0, Dr.jsx)("span", {
              className: Er()("SkyblockQuestGraphLegendState", II),
              children: pI(`skyblockDevQuests:state_${II}`)
            }, II))), Am.map((II => (0, Dr.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, Dr.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, Dr.jsx)("line", {
                  className: Er()("SkyblockQuestGraphEdge", II),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), pI(`skyblockDevQuests:edge_${II}`)]
            }, II)))]
          }), (0, Dr.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, Dr.jsxs)("div", {
              className: Er()("SkyblockQuestGraphCanvas", {
                Planning: iI.planning
              }),
              style: {
                width: iI.width,
                height: iI.height
              },
              children: [(0, Dr.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: iI.width,
                height: iI.height,
                "aria-hidden": "true",
                children: [(0, Dr.jsx)("defs", {
                  children: (0, Dr.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, Dr.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), iI.edges.map((II => (0, Dr.jsx)("path", {
                  className: Er()("SkyblockQuestGraphEdge", II.kind, {
                    InPlan: II.inPlan
                  }),
                  d: II.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, II.key)))]
              }), iI.nodes.map((II => (0, Dr.jsxs)("button", {
                type: "button",
                className: Er()("SkyblockQuestGraphNode", II.state, {
                  InPlan: II.inPlan,
                  Hovered: II.hovered
                }),
                style: {
                  left: II.left,
                  top: II.top,
                  width: 190,
                  height: 52
                },
                title: II.id,
                onMouseEnter: () => {
                  JI.hover(II.id)
                },
                onMouseLeave: () => {
                  JI.hover(null)
                },
                onFocus: () => {
                  JI.hover(II.id)
                },
                onBlur: () => {
                  JI.hover(null)
                },
                onClick: () => {
                  JI.jump(II.id)
                },
                children: [(0, Dr.jsx)("strong", {
                  children: II.name
                }), (0, Dr.jsx)("span", {
                  children: II.detail
                })]
              }, II.id)))]
            })
          })]
        })
      }) : null
    }
    const bm = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      Wm = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${Ri}ms`,
        "--forge-duration": "2150ms"
      },
      Gm = Array.from({
        length: 18
      }, ((II, JI) => ({
        "--ember-left": `${(4+92*(.618034*JI%1)).toFixed(1)}%`,
        "--ember-size": 3 + JI % 3 * 2 + "px",
        "--ember-drift": 14 * (JI % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*JI%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*JI%8).toFixed(2)}s`
      })));

    function jm(II) {
      if (II.style.removeProperty("--part-size"), null === II.parentElement || "wrap" === getComputedStyle(II.parentElement).flexWrap) return;
      const JI = [...II.children],
        iI = getComputedStyle(II),
        pI = parseFloat(iI.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        rI = (II.clientHeight - parseFloat(iI.rowGap) * (JI.length - 1)) / JI.length,
        mI = JI.map((II => {
          const JI = getComputedStyle(II),
            iI = II.querySelector("h3"),
            mI = II.querySelector(".SkyblockForgeParts");
          if (null === iI || null === mI) return pI;
          const EI = rI - parseFloat(JI.paddingTop) - parseFloat(JI.paddingBottom) - iI.offsetHeight - parseFloat(getComputedStyle(iI).marginBottom),
            gI = parseFloat(getComputedStyle(mI).columnGap),
            wI = mI.children.length;
          let MI = 0;
          for (let pI = 1; pI <= wI; pI++) {
            const II = Math.ceil(wI / pI);
            MI = Math.max(MI, Math.min((mI.clientWidth - gI * (pI - 1)) / pI, (EI - gI * (II - 1)) / II))
          }
          return MI
        }));
      II.style.setProperty("--part-size", `${Math.floor(Math.max(pI,Math.min(...mI)))}px`)
    }

    function om(II) {
      var JI, iI, pI, rI, mI;
      let {
        controller: EI
      } = II;
      const gI = (0, Pr.h)(Ip, EI.getSnapshot()),
        {
          t: wI
        } = (0, er.D)(),
        MI = Cr(),
        uI = function() {
          const II = (0, cI.useRef)(null),
            JI = (0, cI.useRef)(null);
          return (0, cI.useLayoutEffect)((() => {
            null !== II.current && jm(II.current)
          })), (0, cI.useCallback)((iI => {
            var pI;
            null === (pI = JI.current) || void 0 === pI || pI.disconnect(), JI.current = null, II.current = iI, null !== iI && (JI.current = new ResizeObserver((() => {
              jm(iI)
            })), JI.current.observe(iI))
          }), [])
        }(),
        xI = function(II) {
          const JI = (0, cI.useRef)(null);
          return (0, cI.useLayoutEffect)((() => {
            const II = JI.current;
            if (null !== II) {
              II.style.removeProperty("font-size");
              for (let JI = 1.7; JI > 1.1 && II.scrollWidth > II.clientWidth; JI -= .1) II.style.fontSize = JI - .1 + "rem"
            }
          }), [II]), (0, cI.useCallback)((II => {
            JI.current = II
          }), [])
        }(null === (JI = gI.preview) || void 0 === JI ? void 0 : JI.name),
        eI = (0, cI.useRef)(null),
        PI = (0, cI.useRef)({}),
        DI = gI.forging,
        LI = null !== (iI = null === DI || void 0 === DI ? void 0 : DI.preview.tier) && void 0 !== iI ? iI : 0,
        XI = null !== (pI = null === DI || void 0 === DI ? void 0 : DI.preview.named) && void 0 !== pI && pI,
        HI = (0, cI.useMemo)((() => {
          return null === DI ? null : {
            flames: (II = LI, JI = XI, Array.from({
              length: 26 + 6 * II + (JI ? 20 : 0)
            }, ((II, JI) => {
              const iI = JI < 6,
                pI = Math.random() * Math.PI * 2,
                rI = iI ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                mI = Math.cos(pI) * rI,
                EI = Math.sin(pI) * rI - 2 - 3 * Math.random(),
                gI = Math.random(),
                [wI, MI, uI] = iI ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : gI < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : gI < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [gI < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": wI,
                "--x0": `${(.15*mI).toFixed(2)}rem`,
                "--y0": `${(.15*EI).toFixed(2)}rem`,
                "--x": `${mI.toFixed(2)}rem`,
                "--y": `${EI.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${MI.toFixed(2)}rem`,
                "--duration": `${Math.round(uI)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: li(LI, XI)
          };
          var II, JI
        }), [null === DI || void 0 === DI ? void 0 : DI.id]);
      if (!gI.enabled) return null;
      const qI = gI.preview,
        hI = gI.arriving,
        ZI = null !== hI && !hI.sameSword,
        KI = null !== qI && (0, Dr.jsx)(ur.e, {
          itemName: qI.baseSword,
          amount: 0,
          enchantmentTier: qI.enchantmentTier
        });
      return (0, Dr.jsx)(yr.c, {
        show: gI.open,
        close: EI.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Dr.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: MI,
          onKeyDown: nr,
          children: [(0, Dr.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: Gm.map(((II, JI) => (0, Dr.jsx)("span", {
              style: II
            }, JI)))
          }), (0, Dr.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Dr.jsxs)("div", {
              children: [(0, Dr.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: wI("skyblockGame:forgeTitle")
              }), (0, Dr.jsx)("p", {
                children: wI("skyblockGame:forgeIntro")
              })]
            }), (0, Dr.jsx)(cr.l, {
              onClick: EI.dismiss
            })]
          }), (0, Dr.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, Dr.jsx)("div", {
              ref: uI,
              className: Er()("SkyblockForgeSlots", {
                Locked: null !== DI
              }),
              children: gI.slots.map((II => (0, Dr.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, Dr.jsx)("h3", {
                  children: II.label
                }), (0, Dr.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: II.parts.map((JI => (0, Dr.jsx)("button", {
                    type: "button",
                    className: Er()("SkyblockForgePart", {
                      Selected: JI.selected,
                      Missing: JI.placeholder
                    }),
                    disabled: JI.placeholder,
                    title: JI.placeholder ? wI("skyblockGame:forgePickParts") : JI.itemName,
                    "aria-pressed": JI.selected,
                    onClick: () => {
                      EI.select(II.kind, JI.material)
                    },
                    children: (0, Dr.jsx)(ur.e, {
                      itemName: JI.itemName,
                      amount: JI.owned
                    })
                  }, JI.material)))
                })]
              }, II.kind)))
            }), (0, Dr.jsxs)("div", {
              className: Er()("SkyblockForgeAnvil", {
                Named: null === qI || void 0 === qI ? void 0 : qI.named
              }),
              style: {
                "--tier": null === qI ? "transparent" : kI.vb[qI.enchantmentTier]
              },
              children: [(0, Dr.jsxs)("div", {
                className: Er()("SkyblockForgeAltar", {
                  Forging: null !== DI
                }),
                style: null === DI ? void 0 : Wm,
                children: [(0, Dr.jsxs)("div", {
                  className: Er()("SkyblockForgeMount", {
                    Arrive: null !== hI
                  }),
                  children: [null === qI && (0, Dr.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, Dr.jsx)(ur.e, {
                      itemName: gI.unformedSword,
                      amount: 0
                    })
                  }), null !== qI && (0, Dr.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== qI && null === DI && (0, Dr.jsx)("div", {
                    ref: eI,
                    className: "SkyblockForgeFloat",
                    children: (0, Dr.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: KI
                    })
                  }), null !== qI && (0, Dr.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: Ui.map(((II, JI) => (0, Dr.jsx)("span", {
                      className: Er()({
                        Rune: "" !== II.rune
                      }),
                      style: II.style,
                      children: II.rune
                    }, JI)))
                  }), null !== DI && null !== HI && (0, Dr.jsxs)(Dr.Fragment, {
                    children: [(0, Dr.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, Dr.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: HI.flames.map(((II, JI) => (0, Dr.jsx)("span", {
                        style: II
                      }, JI)))
                    }), (0, Dr.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: PI.current,
                      children: (0, Dr.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: KI
                      })
                    }), (0, Dr.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, Dr.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (LI >= 4 || XI) && (0, Dr.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, Dr.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: HI.sparks.map(((II, JI) => (0, Dr.jsx)("span", {
                        style: II
                      }, JI)))
                    }), (0, Dr.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, Dr.jsx)("p", {
                  className: Er()("SkyblockForgeStatus", null === (rI = gI.status) || void 0 === rI ? void 0 : rI.tone),
                  children: null === (mI = gI.status) || void 0 === mI ? void 0 : mI.text
                })]
              }), null === qI && (0, Dr.jsx)("p", {
                className: Er()("SkyblockForgeName Waiting", {
                  ArriveText: ZI
                }),
                children: wI(gI.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== qI && (0, Dr.jsx)("h3", {
                ref: xI,
                className: Er()("SkyblockForgeName", {
                  ArriveText: ZI
                }),
                title: qI.name,
                children: qI.name
              }), (null === qI || void 0 === qI ? void 0 : qI.named) && (0, Dr.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: wI("skyblockGame:forgeSecret")
              }), (0, Dr.jsxs)(cr.u, {
                className: "SkyblockForgeButton",
                disabled: !gI.canForge,
                title: null === qI ? void 0 : wI("skyblockGame:forgeCoalOwned", {
                  owned: String(gI.coalOwned)
                }),
                onClick: () => {
                  PI.current = function(II) {
                    const JI = null === II ? "none" : getComputedStyle(II).transform,
                      iI = new DOMMatrixReadOnly("none" === JI ? void 0 : JI);
                    return {
                      "--settle-y": `${iI.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(iI.b,iI.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(eI.current), Bi(), EI.forge(!(0, WJ.b)())
                },
                children: [wI("skyblockGame:forgeButton"), null !== qI && (0, Dr.jsxs)("span", {
                  className: Er()("SkyblockForgeCost", {
                    Short: qI.coalShort
                  }),
                  children: [(0, Dr.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, Dr.jsx)(ur.e, {
                      itemName: si.d,
                      amount: 0
                    })
                  }), qI.coalCost]
                })]
              })]
            }), (0, Dr.jsxs)("div", {
              className: Er()("SkyblockForgeDetails", {
                Named: null === qI || void 0 === qI ? void 0 : qI.named
              }),
              children: [(0, Dr.jsx)("p", {
                className: Er()("SkyblockForgeLore", {
                  ArriveText: ZI
                }),
                title: null === qI || void 0 === qI ? void 0 : qI.lore,
                children: null === qI || void 0 === qI ? void 0 : qI.lore
              }), (0, Dr.jsxs)("dl", {
                className: Er()("SkyblockForgeStats", {
                  ArriveText: ZI
                }),
                children: [null === qI && bm.map((II => (0, Dr.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, Dr.jsx)("dt", {
                    children: wI(II)
                  }), (0, Dr.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, II))), null === qI || void 0 === qI ? void 0 : qI.stats.map((II => (0, Dr.jsxs)("div", {
                  className: Er()("SkyblockForgeStat", {
                    Better: II.better
                  }),
                  children: [(0, Dr.jsx)("dt", {
                    children: II.label
                  }), (0, Dr.jsx)("dd", {
                    children: II.value
                  })]
                }, II.label)))]
              }), (0, Dr.jsx)("ul", {
                className: Er()("SkyblockForgeEffects", {
                  ArriveText: ZI
                }),
                children: null === qI || void 0 === qI ? void 0 : qI.effects.map((II => (0, Dr.jsx)("li", {
                  children: II
                }, II)))
              })]
            })]
          })]
        })
      })
    }
    var fm = iI(67250);

    function sm(II) {
      let {
        itemName: JI,
        amount: iI,
        owned: pI
      } = II;
      return (0, Dr.jsxs)("span", {
        className: Er()("SmugglerPackPrice", {
          Short: iI > pI
        }),
        children: [(0, Dr.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, Dr.jsx)(ur.e, {
            itemName: JI,
            amount: 0
          })
        }), (0, Dr.jsx)("span", {
          children: (0, kr.e)(iI)
        })]
      })
    }

    function tm(II, JI) {
      return JI.justBought ? II.justBought : JI.soldOut ? II.soldOut : II.buy
    }

    function Sm(II) {
      let {
        keys: JI,
        deal: iI,
        pending: pI,
        boughtCount: rI,
        onBuy: mI
      } = II;
      const {
        t: EI
      } = (0, er.D)(), gI = function(II) {
        return II.prices.every((II => {
          let {
            amount: JI,
            owned: iI
          } = II;
          return JI <= iI
        }))
      }(iI);
      return (0, Dr.jsxs)("div", {
        className: Er()("SmugglerPackPocket", {
          Bought: iI.justBought,
          Unaffordable: !gI,
          SoldOut: iI.soldOut && !iI.justBought
        }),
        children: [(0, Dr.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, Dr.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, Dr.jsx)(ur.e, {
            itemName: iI.itemName,
            amount: 0,
            enchantmentTier: iI.enchantmentTier
          }), iI.amount > 1 && (0, Dr.jsx)("span", {
            className: "SmugglerPackAmount",
            children: EI(JI.amount, {
              amount: iI.amount
            })
          })]
        }), (0, Dr.jsx)("h3", {
          children: iI.displayName
        }), (0, Dr.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, Dr.jsx)("div", {
            className: "SmugglerPackPrices",
            children: iI.prices.map((II => (0, Dr.jsx)(sm, {
              ...II
            }, II.itemName)))
          }), (0, Dr.jsx)(cr.g, {
            className: "SmugglerPackBuy",
            disabled: iI.soldOut || !gI || pI,
            onClick: () => {
              mI(iI.slot)
            },
            children: EI(tm(JI, iI))
          })]
        })]
      }, iI.justBought ? rI : 0)
    }

    function Tm(II) {
      let {
        keys: JI,
        open: iI,
        onDismiss: pI,
        wallet: rI,
        deals: mI,
        rotatesAtMs: EI,
        status: gI,
        pending: wI,
        boughtCount: MI,
        onBuy: uI,
        panelRef: xI,
        onKeyDown: kI
      } = II;
      const {
        t: eI
      } = (0, er.D)(), PI = (0, fm.c)(JI, EI, iI);
      return (0, Dr.jsx)(yr.c, {
        show: iI,
        close: pI,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, Dr.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: xI,
          onKeyDown: kI,
          children: [(0, Dr.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, Dr.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, Dr.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, Dr.jsxs)("div", {
              children: [(0, Dr.jsx)("h2", {
                id: "smugglerPackTitle",
                children: eI(JI.title)
              }), (0, Dr.jsx)("p", {
                children: eI(JI.intro)
              })]
            }), (0, Dr.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, Dr.jsx)("div", {
                className: "SmugglerPackWallet",
                children: rI.map((II => {
                  let {
                    itemName: JI,
                    amount: iI
                  } = II;
                  return (0, Dr.jsx)(sm, {
                    itemName: JI,
                    amount: iI,
                    owned: iI
                  }, JI)
                }))
              }), (0, Dr.jsx)(cr.l, {
                onClick: pI
              })]
            })]
          }), (0, Dr.jsx)("div", {
            className: "SmugglerPackPockets",
            children: mI.map((II => (0, Dr.jsx)(Sm, {
              keys: JI,
              deal: II,
              pending: wI,
              boughtCount: MI,
              onBuy: uI
            }, II.slot)))
          }), (0, Dr.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, Dr.jsx)("span", {
              className: "SmugglerPackRotates",
              children: PI
            }), null !== gI && (0, Dr.jsx)("span", {
              className: Er()("SmugglerPackStatus", gI.tone),
              children: gI.text
            })]
          })]
        })
      })
    }
    const dm = "Doom Rivet",
      am = "Doom Crest",
      Om = {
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

    function Ym(II) {
      let {
        controller: JI
      } = II;
      const iI = (0, Pr.h)(pp, JI.getSnapshot()),
        pI = Cr();
      return iI.enabled ? (0, Dr.jsx)(Tm, {
        keys: Om,
        open: iI.open,
        onDismiss: JI.dismiss,
        wallet: [{
          itemName: dm,
          amount: iI.rivetsOwned
        }, {
          itemName: am,
          amount: iI.crestsOwned
        }],
        deals: iI.deals.map((II => ({
          ...II,
          prices: [{
            itemName: dm,
            amount: II.rivets,
            owned: iI.rivetsOwned
          }, {
            itemName: am,
            amount: II.crests,
            owned: iI.crestsOwned
          }].filter((II => {
            let {
              amount: JI
            } = II;
            return JI > 0
          }))
        }))),
        rotatesAtMs: iI.rotatesAtMs,
        status: iI.status,
        pending: iI.pending,
        boughtCount: iI.boughtCount,
        onBuy: JI.buy,
        panelRef: pI,
        onKeyDown: nr
      }) : null
    }

    function Rm(II) {
      let {
        phase: JI,
        className: iI
      } = II;
      return (0, Dr.jsx)("span", {
        className: Er()("SkyblockMoon", `Moon-${JI}`, iI),
        "aria-hidden": "true"
      })
    }

    function Qm(II) {
      let {
        controller: JI
      } = II;
      const iI = (0, Pr.h)(Ep, JI.getSnapshot()),
        {
          t: pI
        } = (0, er.D)();
      return iI.enabled ? (0, Dr.jsx)(wr.f, {
        placement: "statBars",
        children: (0, Dr.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: Er()("SkyblockPassageChip", iI.open && "Open"),
          "aria-label": pI("skyblockGame:passageChipLabel", {
            phase: iI.phaseName
          }),
          title: pI("skyblockGame:passageChipLabel", {
            phase: iI.phaseName
          }),
          onMouseDown: II => {
            II.preventDefault()
          },
          onClick: JI.toggle,
          children: (0, Dr.jsx)(Rm, {
            phase: iI.phase
          }, iI.phase)
        })
      }) : null
    }

    function Um(II) {
      let {
        fish: JI
      } = II;
      return (0, Dr.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, Dr.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, Dr.jsx)(ur.e, {
            itemName: JI.itemName,
            amount: 0
          })
        }), (0, Dr.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, Dr.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: JI.displayName
          }), (0, Dr.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: JI.where
          })]
        })]
      })
    }

    function lm(II) {
      let {
        controller: JI
      } = II;
      const iI = (0, Pr.h)(Ep, JI.getSnapshot()),
        {
          t: pI
        } = (0, er.D)(),
        rI = Cr();
      return iI.enabled ? (0, Dr.jsx)(yr.c, {
        show: iI.open,
        close: JI.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Dr.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: rI,
          onKeyDown: nr,
          children: [(0, Dr.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, Dr.jsx)(Rm, {
              phase: iI.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, Dr.jsxs)("div", {
              children: [(0, Dr.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: pI("skyblockGame:passageTitle")
              }), (0, Dr.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: iI.phaseName
              })]
            }), (0, Dr.jsx)(cr.l, {
              padIgnore: !0,
              onClick: JI.dismiss
            })]
          }), (0, Dr.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: pI("skyblockGame:passageIntro")
          }), (0, Dr.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, Dr.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, Dr.jsx)("h3", {
                children: pI("skyblockGame:passageVisiting")
              }), (0, Dr.jsx)("ul", {
                className: "SkyblockPassageList",
                children: iI.visitors.map((II => (0, Dr.jsx)(Um, {
                  fish: II
                }, II.itemName)))
              })]
            }), (0, Dr.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== iI.resting && (0, Dr.jsxs)(Dr.Fragment, {
                children: [(0, Dr.jsx)("h3", {
                  children: pI("skyblockGame:passageResting")
                }), (0, Dr.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, Dr.jsx)(Um, {
                    fish: iI.resting
                  })
                })]
              }), (0, Dr.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, Dr.jsx)(Rm, {
                  phase: iI.nextPhase
                }), (0, Dr.jsx)("span", {
                  children: iI.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function zm() {
      return (0, Dr.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((II => (0, Dr.jsx)("i", {
          style: {
            "--sparkle-index": II
          }
        }, II)))
      })
    }

    function Bm(II) {
      var JI;
      let {
        charm: iI,
        view: pI,
        controller: rI
      } = II;
      const {
        t: mI
      } = (0, er.D)(), EI = pI.shop, gI = (null === (JI = pI.sparkle) || void 0 === JI ? void 0 : JI.id) === iI.id;
      return (0, Dr.jsxs)("li", {
        className: Er()("SkyblockLampLightCharm", iI.owned && "Owned", iI.socketed && "Socketed"),
        children: [gI && (0, Dr.jsx)(zm, {}, pI.sparkle.count), (0, Dr.jsx)("h4", {
          children: iI.name
        }), (0, Dr.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: iI.effect
        }), (0, Dr.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: iI.lines.map((II => (0, Dr.jsxs)("li", {
            className: Er()("SkyblockLampLightOddsLine", "better" === II.tone ? "Better" : "worse" === II.tone ? "Worse" : "Same"),
            children: [(0, Dr.jsx)("span", {
              className: "Before",
              children: II.before
            }), (0, Dr.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, Dr.jsx)("span", {
              className: "After",
              children: II.after
            })]
          }, II.label)))
        }), (0, Dr.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: iI.owned ? iI.socketed ? (0, Dr.jsxs)(Dr.Fragment, {
            children: [(0, Dr.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: mI("skyblockGame:lampLightSocketed")
            }), (0, Dr.jsx)(cr.V, {
              disabled: !pI.canCommand,
              ariaLabel: mI("skyblockGame:lampLightRemoveLabel", {
                charm: iI.name
              }),
              onClick: () => {
                rI.socket(null)
              },
              children: mI("skyblockGame:lampLightRemove")
            })]
          }) : (0, Dr.jsx)(cr.g, {
            disabled: !pI.canCommand || !EI.heldRod,
            ariaLabel: mI("skyblockGame:lampLightSocketLabel", {
              charm: iI.name
            }),
            onClick: () => {
              rI.socket(iI.id)
            },
            children: mI("skyblockGame:lampLightSocket")
          }) : (0, Dr.jsx)(cr.g, {
            disabled: !pI.canCommand || !iI.affordable,
            ariaLabel: mI("skyblockGame:lampLightBuyLabel", {
              item: iI.name,
              cost: iI.cost
            }),
            onClick: () => {
              rI.buy(iI.id)
            },
            children: iI.cost
          })
        })]
      })
    }

    function IE(II) {
      var JI;
      let {
        tint: iI,
        view: pI,
        controller: rI
      } = II;
      const {
        t: mI
      } = (0, er.D)();
      return (0, Dr.jsxs)("li", {
        className: Er()("SkyblockLampLightTint", iI.wearing && "Wearing"),
        style: {
          "--tint-colour": iI.colour
        },
        children: [(null === (JI = pI.sparkle) || void 0 === JI ? void 0 : JI.id) === iI.id && (0, Dr.jsx)(zm, {}, pI.sparkle.count), (0, Dr.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, Dr.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: iI.name
        }), iI.wearing ? (0, Dr.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: mI("skyblockGame:lampLightWearing")
        }) : (0, Dr.jsx)(cr.g, {
          disabled: !pI.canCommand || !iI.owned && !iI.affordable,
          ariaLabel: iI.owned ? mI("skyblockGame:lampLightWearLabel", {
            tint: iI.name
          }) : mI("skyblockGame:lampLightBuyLabel", {
            item: iI.name,
            cost: iI.cost
          }),
          onClick: () => {
            iI.owned ? rI.wearTint(iI.id) : rI.buy(iI.id)
          },
          children: iI.owned ? mI("skyblockGame:lampLightWear") : iI.cost
        })]
      })
    }

    function JE(II) {
      let {
        controller: JI
      } = II;
      const iI = (0, Pr.h)(hp, JI.getSnapshot()),
        {
          t: pI
        } = (0, er.D)(),
        rI = iI.shop;
      return (0, Dr.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, Dr.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, Dr.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: iI.balance
          }), (0, Dr.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": iI.releasing,
            className: Er()("SkyblockLampLightSwitch", iI.releasing && "On"),
            disabled: iI.releasing ? "ready" !== iI.status : !iI.canCommand,
            onClick: () => {
              JI.setRelease(!iI.releasing)
            },
            children: [(0, Dr.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, Dr.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), pI("skyblockGame:lampLightRelease")]
          }), (0, Dr.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: pI("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== iI.notice && (0, Dr.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: iI.notice
        }), null !== rI && (0, Dr.jsxs)(Dr.Fragment, {
          children: [(0, Dr.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, Dr.jsx)("h3", {
              children: pI("skyblockGame:lampLightCharms")
            }), (0, Dr.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: rI.oddsFor
            }), (0, Dr.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((II => (0, Dr.jsx)("button", {
                type: "button",
                "aria-pressed": iI.situation === II,
                className: Er()("SkyblockLampLightSituation", iI.situation === II && "Selected"),
                onClick: () => {
                  JI.setSituation(II)
                },
                children: pI("open" === II ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, II)))
            })]
          }), !rI.heldRod && (0, Dr.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: pI("skyblockGame:lampLightHoldRod")
          }), (0, Dr.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: rI.charms.map((II => (0, Dr.jsx)(Bm, {
              charm: II,
              view: iI,
              controller: JI
            }, II.id)))
          }), (0, Dr.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, Dr.jsx)("h3", {
              children: pI("skyblockGame:lampLightTints")
            })
          }), (0, Dr.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, Dr.jsxs)("li", {
              className: Er()("SkyblockLampLightTint", "Islands", rI.wearingIslandColours && "Wearing"),
              children: [(0, Dr.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, Dr.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: pI("skyblockGame:lampLightIslandColours")
              }), rI.wearingIslandColours ? (0, Dr.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: pI("skyblockGame:lampLightWearing")
              }) : (0, Dr.jsx)(cr.g, {
                disabled: !iI.canCommand,
                ariaLabel: pI("skyblockGame:lampLightWearLabel", {
                  tint: pI("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  JI.wearTint(null)
                },
                children: pI("skyblockGame:lampLightWear")
              })]
            }), rI.tints.map((II => (0, Dr.jsx)(IE, {
              tint: II,
              view: iI,
              controller: JI
            }, II.id)))]
          })]
        })]
      })
    }

    function iE(II) {
      let {
        controller: JI
      } = II;
      const iI = (0, Pr.h)(hp, JI.getSnapshot()),
        {
          t: pI
        } = (0, er.D)();
      return iI.releasing ? (0, Dr.jsx)(wr.f, {
        children: (0, Dr.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            JI.setRelease(!1)
          },
          children: [(0, Dr.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, Dr.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [pI("skyblockGame:lampLightReleasing"), " \xb7 ", iI.balance]
          }), (0, Dr.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: pI("skyblockGame:lampLightKeepCatches")
          }), null !== iI.gained && (0, Dr.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: iI.gained.text
          }, iI.gained.count)]
        })
      }) : null
    }

    function pE(II) {
      let {
        island: JI,
        view: iI,
        aim: pI
      } = II;
      const {
        t: rI
      } = (0, er.D)(), mI = JI.featuredFish;
      return (0, Dr.jsxs)("li", {
        className: Er()("SkyblockKeepersChairIsland", `Island-${JI.id}`, JI.favoured && "Aimed", !JI.relit && "Dark"),
        children: [(0, Dr.jsx)("h3", {
          children: JI.name
        }), JI.relit && null !== mI ? (0, Dr.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, Dr.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: rI("skyblockGame:keepersChairTideNotice")
          }), (0, Dr.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, Dr.jsx)(ur.e, {
              itemName: mI.itemName,
              amount: 0
            })
          }), (0, Dr.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: mI.displayName
          })]
        }) : (0, Dr.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, Dr.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: rI("skyblockGame:keepersChairDark")
          })
        }), JI.relit && (JI.favoured ? (0, Dr.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: rI("skyblockGame:keepersChairAimed")
        }) : (0, Dr.jsx)(cr.g, {
          className: "SkyblockKeepersChairAim",
          disabled: !iI.canAim,
          ariaLabel: rI("skyblockGame:keepersChairAimLabel", {
            island: JI.name
          }),
          onClick: () => {
            pI(JI.id)
          },
          children: rI("skyblockGame:keepersChairAim")
        }))]
      }, JI.favoured ? iI.aimedCount : 0)
    }

    function rE(II) {
      let {
        controller: JI,
        lampLight: iI
      } = II;
      const pI = (0, Pr.h)(kp, JI.getSnapshot()),
        rI = (0, Pr.h)(hp, iI.getSnapshot()),
        [mI, EI] = (0, cI.useState)("lamp"),
        {
          t: gI
        } = (0, er.D)(),
        wI = Cr();
      if (!pI.enabled) return null;
      const MI = "light" === mI && rI.enabled;
      return (0, Dr.jsx)(yr.c, {
        show: pI.open,
        close: JI.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Dr.jsxs)("section", {
          className: Er()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", MI && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: wI,
          onKeyDown: nr,
          children: [(0, Dr.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, Dr.jsxs)("div", {
              children: [(0, Dr.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: gI("skyblockGame:keepersChairTitle")
              }), (0, Dr.jsx)("p", {
                children: gI(MI ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, Dr.jsx)(cr.l, {
              padIgnore: !0,
              ariaLabel: gI("skyblockGame:keepersChairClose"),
              onClick: JI.dismiss
            })]
          }), rI.enabled && (0, Dr.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((II => (0, Dr.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === II === MI,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === II === MI ? "true" : void 0,
              className: Er()("SkyblockKeepersChairTab", "light" === II === MI && "Selected"),
              onClick: () => {
                EI(II)
              },
              children: [gI("lamp" === II ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === II && (0, Dr.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: rI.balance
              })]
            }, II)))
          }), MI ? (0, Dr.jsx)(JE, {
            controller: iI
          }) : (0, Dr.jsx)(mE, {
            view: pI,
            controller: JI
          })]
        })
      })
    }

    function mE(II) {
      let {
        view: JI,
        controller: iI
      } = II;
      const {
        t: pI
      } = (0, er.D)();
      return (0, Dr.jsxs)(Dr.Fragment, {
        children: [(0, Dr.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: JI.islands.map((II => (0, Dr.jsx)(pE, {
            island: II,
            view: JI,
            aim: iI.aim
          }, II.id)))
        }), null !== JI.almanac && (0, Dr.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, Dr.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: pI("skyblockGame:passageTitle")
          }), (0, Dr.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, Dr.jsx)(Rm, {
              phase: JI.almanac.phase
            }), JI.almanac.phaseName]
          }), (0, Dr.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, Dr.jsx)(Rm, {
              phase: JI.almanac.nextPhase
            }), JI.almanac.next]
          })]
        }), (0, Dr.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, Dr.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: pI("skyblockGame:keepersChairFavour")
          }), JI.aimed && (0, Dr.jsx)(cr.V, {
            className: "SkyblockKeepersChairRest",
            disabled: !JI.canAim,
            onClick: () => {
              iI.aim(null)
            },
            children: pI("skyblockGame:keepersChairRest")
          })]
        }), null !== JI.status && (0, Dr.jsx)("p", {
          className: Er()("SkyblockKeepersChairStatus", "refused" === JI.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: JI.status.text
        })]
      })
    }

    function EE(II) {
      let {
        controller: JI
      } = II;
      const {
        t: iI
      } = (0, er.D)(), pI = (0, Pr.h)(Pp, JI.getSnapshot());
      if (!pI.enabled) return null;
      const rI = pI.freshCount > 0 ? iI("skyblockGame:reachLogOpenNews", {
        count: pI.freshCount
      }) : iI("skyblockGame:reachLogOpen");
      return (0, Dr.jsx)(wr.f, {
        placement: "statBars",
        children: (0, Dr.jsxs)("button", {
          type: "button",
          className: Er()("SkyblockReachLogButton", pI.freshCount > 0 && "HasNews", pI.pending && "Pending"),
          "aria-label": rI,
          title: rI,
          onClick: JI.ask,
          children: [pI.news && (0, Dr.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${pI.newsToken}`), (0, Dr.jsx)("span", {
            className: Er()("SkyblockReachLogIcon", pI.news && "Jump"),
            "aria-hidden": "true",
            children: (0, Dr.jsx)(ur.e, {
              itemName: Lp,
              amount: 0
            })
          }, `icon:${pI.newsToken}`), pI.freshCount > 0 && (0, Dr.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: pI.freshCount
          })]
        })
      })
    }

    function gE(II) {
      let {
        gift: JI
      } = II;
      return (0, Dr.jsx)("li", {
        className: Er()("SkyblockRegularsGift", JI.given && "Given"),
        children: JI.text
      })
    }

    function wE(II) {
      let {
        regular: JI
      } = II;
      const {
        t: iI
      } = (0, er.D)();
      return (0, Dr.jsxs)("li", {
        className: Er()("SkyblockRegularsCard", JI.tagged ? "Tagged" : "Untagged", JI.resting && "Resting"),
        children: [(0, Dr.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, Dr.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: JI.fishName,
            children: (0, Dr.jsx)(ur.e, {
              itemName: JI.itemName,
              amount: 0
            })
          }), (0, Dr.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, Dr.jsx)("h3", {
              children: JI.name
            }), (0, Dr.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: JI.fishName
            })]
          })]
        }), (0, Dr.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: JI.line
        }), (0, Dr.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, Dr.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: JI.size
          }), JI.tagged && (0, Dr.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: JI.resting ? iI("skyblockGame:regularsResting") : JI.meetings
          })]
        }), (0, Dr.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: JI.chance
        }), (0, Dr.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: JI.gifts.map((II => (0, Dr.jsx)(gE, {
            gift: II
          }, II.text)))
        }), JI.history.length > 0 && (0, Dr.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: JI.history.map(((II, JI) => (0, Dr.jsx)("li", {
            children: II
          }, JI)))
        })]
      })
    }

    function ME(II) {
      let {
        controller: JI,
        island: iI
      } = II;
      const {
        t: pI
      } = (0, er.D)(), rI = (0, Pr.h)(tp, JI.getSnapshot()), mI = rI.islands.find((II => II.id === iI));
      if (!rI.enabled || void 0 === mI) return null;
      const EI = pI("skyblockGame:regularsOpen");
      return (0, Dr.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": EI,
        title: EI,
        onClick: () => {
          JI.openIsland(iI)
        },
        children: [(0, Dr.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: pI("skyblockGame:regularsTitle")
        }), mI.regulars.map((II => (0, Dr.jsx)("span", {
          className: Er()("SkyblockRegularsStripIcon", II.tagged && "Tagged"),
          title: II.name,
          children: (0, Dr.jsx)(ur.e, {
            itemName: II.itemName,
            amount: 0
          })
        }, II.id)))]
      })
    }

    function uE(II) {
      var JI;
      let {
        controller: iI
      } = II;
      const pI = (0, Pr.h)(tp, iI.getSnapshot()),
        {
          t: rI
        } = (0, er.D)(),
        mI = Cr();
      if (!pI.enabled) return null;
      const EI = null !== (JI = pI.islands.find((II => II.id === pI.selected))) && void 0 !== JI ? JI : null;
      return (0, Dr.jsx)(yr.c, {
        show: pI.open,
        close: iI.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Dr.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: mI,
          onKeyDown: nr,
          children: [(0, Dr.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, Dr.jsxs)("div", {
              children: [(0, Dr.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: rI("skyblockGame:regularsTitle")
              }), (0, Dr.jsx)("p", {
                children: rI("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, Dr.jsx)(cr.l, {
              padIgnore: !0,
              onClick: iI.dismiss
            })]
          }), (0, Dr.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: pI.islands.map((II => {
              const JI = II.id === pI.selected;
              return (0, Dr.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": JI,
                "data-pad-tab": !0,
                "data-pad-selected": JI ? "true" : void 0,
                className: Er()("SkyblockReachLogTab", `Island-${II.id}`, JI && "Selected", II.charm.given && "GoldPage"),
                onClick: () => {
                  iI.selectIsland(II.id)
                },
                children: (0, Dr.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: II.name
                })
              }, II.id)
            }))
          }), (0, Dr.jsxs)("div", {
            className: Er()("SkyblockRegularsPage", null !== EI && `Island-${EI.id}`),
            role: "tabpanel",
            children: [(0, Dr.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: rI("skyblockGame:regularsHow")
            }), null !== EI && (0, Dr.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: EI.regulars.map((II => (0, Dr.jsx)(wE, {
                regular: II
              }, II.id)))
            })]
          }), null !== EI && (0, Dr.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, Dr.jsx)("span", {
              className: Er()("SkyblockRegularsCharm", EI.charm.given && "Given"),
              children: EI.charm.text
            })
          })]
        })
      })
    }
    const xE = [{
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
      kE = Array.from({
        length: 6
      }, ((II, JI) => ({
        "--x": `${(88*(.618034*JI%1)).toFixed(1)}%`,
        "--y": `${(10+37*JI%70).toFixed(1)}%`,
        "--size": 7 + JI % 3 * 3 + "rem",
        "--drift-x": 3 * (JI % 3 - 1) + "rem",
        "--drift-y": 2 * (JI % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + JI % 4 * 3 + "s",
        "--delay": 2.5 * -JI + "s"
      }))),
      eE = Array.from({
        length: 14
      }, ((II, JI) => ({
        "--left": `${(3+94*((.618034*JI+.3)%1)).toFixed(1)}%`,
        "--size": 4 + JI % 4 * 2 + "px",
        "--sway": JI % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*JI%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*JI%12).toFixed(2)}s`
      }))),
      PE = (0, cI.memo)((function(II) {
        let {
          island: JI
        } = II;
        return (0, Dr.jsxs)("div", {
          className: Er()("SkyblockReachLogDepths", null !== JI && `Island-${JI}`),
          "aria-hidden": "true",
          children: [xE.map(((II, JI) => (0, Dr.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: II
          }, `shaft${JI}`))), kE.map(((II, JI) => (0, Dr.jsx)("span", {
            className: Er()("SkyblockReachLogMote", JI % 2 === 1 && "Violet"),
            style: II
          }, `mote${JI}`))), eE.map(((II, JI) => (0, Dr.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: II
          }, `bubble${JI}`)))]
        })
      })),
      DE = 100;

    function LE(II) {
      let {
        view: JI
      } = II;
      const {
        t: iI
      } = (0, er.D)();
      if (null === JI || 0 === JI.total) return null;
      const pI = DE * JI.aspect,
        rI = iI("skyblockGame:hiddenWatersCount", {
          found: JI.found,
          total: JI.total
        });
      return (0, Dr.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${iI("skyblockGame:hiddenWatersTitle")}: ${rI}`,
        children: [(0, Dr.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${pI}`,
          "aria-hidden": "true",
          children: [JI.islands.map(((II, JI) => (0, Dr.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (II.left + II.width / 2) * DE,
            cy: (II.top + II.height / 2) * pI,
            rx: II.width / 2 * DE,
            ry: II.height / 2 * pI
          }, JI))), JI.pins.map(((II, JI) => (0, Dr.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: II.left * DE,
            cy: II.top * pI,
            r: 13
          }, JI)))]
        }), (0, Dr.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, Dr.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: iI("skyblockGame:hiddenWatersTitle")
          }), (0, Dr.jsx)("span", {
            className: JI.found === JI.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: rI
          })]
        })]
      })
    }

    function XE(II) {
      let {
        view: JI,
        island: iI
      } = II;
      const {
        t: pI
      } = (0, er.D)(), rI = null === JI || void 0 === JI ? void 0 : JI.glimpses.get(iI);
      return void 0 === rI || 0 === rI.length ? null : (0, Dr.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, Dr.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: pI("skyblockGame:hiddenWatersGlimpsed")
        }), (0, Dr.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: rI.map((II => (0, Dr.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, Dr.jsx)(ur.e, {
              itemName: II,
              amount: 0
            })
          }, II)))
        })]
      })
    }
    const HE = ["Bronze", "Silver", "Gold"],
      qE = [{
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
      hE = qE.slice(0, 2);

    function ZE(II) {
      return II ? qE : hE
    }

    function KE(II) {
      let {
        fish: JI,
        letGoShown: iI
      } = II;
      const {
        t: pI
      } = (0, er.D)();
      return (0, Dr.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [HE.map(((II, iI) => {
          const rI = iI < JI.marks;
          return (0, Dr.jsx)("span", {
            className: Er()("SkyblockReachLogPip", II, rI && "Earned", rI && JI.fresh && iI === JI.marks - 1 && "Newest"),
            title: pI(Dp[iI])
          }, II)
        })), (0, Dr.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), ZE(iI).map(((II, iI) => (0, Dr.jsx)("span", {
          className: Er()("SkyblockReachLogRibbon", II.className, !0 === JI.ribbons[iI] && "Earned"),
          title: pI(II.titleKey)
        }, II.className)))]
      })
    }

    function yE(II) {
      let {
        letGoShown: JI,
        haloShown: iI
      } = II;
      const {
        t: pI
      } = (0, er.D)();
      return (0, Dr.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, Dr.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: pI("skyblockGame:reachLogMarks"),
          children: [(0, Dr.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), pI("skyblockGame:reachLogLegendMarks")]
        }), ZE(JI).map((II => (0, Dr.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: pI(II.titleKey),
          children: [(0, Dr.jsx)("span", {
            className: Er()("SkyblockReachLogRibbon", II.className, "Earned")
          }), pI(II.legendKey)]
        }, II.className))), (0, Dr.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: pI("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, Dr.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), pI("skyblockGame:reachLogLegendGlimmer")]
        }), iI && (0, Dr.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: pI("skyblockGame:reachLogHaloTitle"),
          children: [(0, Dr.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), pI("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function cE(II) {
      let {
        returner: JI
      } = II;
      return (0, Dr.jsxs)("div", {
        className: Er()("SkyblockReachLogReturner", JI.back && "Back"),
        children: [(0, Dr.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, Dr.jsx)(ur.e, {
            itemName: JI.itemName,
            amount: 0
          })
        }), (0, Dr.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: JI.line
        })]
      })
    }

    function nE(II) {
      let {
        fish: JI,
        letGoShown: iI
      } = II;
      const {
        t: pI
      } = (0, er.D)();
      return (0, Dr.jsxs)("li", {
        className: Er()("SkyblockReachLogCard", JI.caught ? "Caught" : "Unknown", JI.marks >= 3 && "GoldCard", JI.fresh && "Fresh", JI.visitor && "Visitor"),
        children: [JI.visitor && (0, Dr.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: pI("skyblockGame:reachLogVisitor")
        }), JI.fresh && Array.from({
          length: 4
        }, ((II, JI) => (0, Dr.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, JI))), (0, Dr.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [JI.halo && (0, Dr.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: pI("skyblockGame:reachLogHaloTitle")
          }), (0, Dr.jsx)(ur.e, {
            itemName: JI.itemName,
            amount: 0
          }), JI.glimmer && (0, Dr.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: pI("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, Dr.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: JI.name
        }), (0, Dr.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: JI.chance
        }), (0, Dr.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: JI.best
        }), (0, Dr.jsx)(KE, {
          fish: JI,
          letGoShown: iI
        })]
      })
    }

    function CE(II) {
      let {
        page: JI,
        letGoShown: iI,
        hiddenWaters: pI
      } = II;
      const {
        t: rI
      } = (0, er.D)();
      return JI.awake ? (0, Dr.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: JI.fish.map((II => (0, Dr.jsx)(nE, {
          fish: II,
          letGoShown: iI
        }, II.itemName)))
      }) : (0, Dr.jsxs)(Dr.Fragment, {
        children: [(0, Dr.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: rI("skyblockGame:reachLogAsleep")
        }), (0, Dr.jsx)(XE, {
          view: pI,
          island: JI.id
        })]
      })
    }

    function FE(II) {
      var JI, iI;
      let {
        controller: pI,
        regulars: rI,
        hiddenWaters: mI
      } = II;
      const EI = (0, Pr.h)(Pp, pI.getSnapshot()),
        gI = function(II) {
          return (0, Pr.h)(Op, II.getSnapshot())
        }(mI),
        wI = (0, Pr.h)(tp, rI.getSnapshot()),
        {
          t: MI
        } = (0, er.D)(),
        uI = Cr();
      if (!EI.enabled) return null;
      const xI = null !== (JI = EI.pages.find((II => II.id === EI.selected))) && void 0 !== JI ? JI : null;
      return (0, Dr.jsx)(yr.c, {
        show: EI.open,
        close: pI.dismiss,
        togglePointerLock: !1,
        className: Er()("SkyblockSkillsOverlay", wI.open && "SkyblockReachLogUnderLedger"),
        children: (0, Dr.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: uI,
          onKeyDown: nr,
          children: [(0, Dr.jsx)(PE, {
            island: null !== (iI = null === xI || void 0 === xI ? void 0 : xI.id) && void 0 !== iI ? iI : null
          }), (0, Dr.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, Dr.jsxs)("div", {
              children: [(0, Dr.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: MI("skyblockGame:reachLogTitle")
              }), (0, Dr.jsx)("p", {
                children: MI("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, Dr.jsx)(LE, {
              view: gI
            }), (0, Dr.jsx)(cr.l, {
              padIgnore: !0,
              onClick: pI.dismiss
            })]
          }), (0, Dr.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: EI.pages.map((II => {
              const JI = II.id === EI.selected,
                iI = II.fish.some((II => II.fresh));
              return (0, Dr.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": JI,
                "data-pad-tab": !0,
                "data-pad-selected": JI ? "true" : void 0,
                className: Er()("SkyblockReachLogTab", `Island-${II.id}`, JI && "Selected", !II.awake && "Asleep", II.gold && "GoldPage", iI && "HasNews"),
                onClick: () => {
                  pI.selectPage(II.id)
                },
                children: [(0, Dr.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: II.name
                }), II.awake && (0, Dr.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: MI("skyblockGame:reachLogCaughtCount", {
                    caught: II.caught,
                    total: II.total
                  })
                })]
              }, II.id)
            }))
          }), (0, Dr.jsxs)("div", {
            className: Er()("SkyblockReachLogPage", null !== xI && `Island-${xI.id}`),
            role: "tabpanel",
            children: [null !== xI && (0, Dr.jsx)(CE, {
              page: xI,
              letGoShown: EI.letGoShown,
              hiddenWaters: gI
            }), !0 === (null === xI || void 0 === xI ? void 0 : xI.awake) && null !== xI.returner && (0, Dr.jsx)(cE, {
              returner: xI.returner
            }), !0 === (null === xI || void 0 === xI ? void 0 : xI.awake) && (0, Dr.jsx)(ME, {
              controller: rI,
              island: xI.id
            })]
          }), (0, Dr.jsx)("footer", {
            className: Er()("SkyblockReachLogFooter", null !== xI && `Island-${xI.id}`, !0 === (null === xI || void 0 === xI ? void 0 : xI.gold) && "GoldPage"),
            children: !0 === (null === xI || void 0 === xI ? void 0 : xI.gold) ? (0, Dr.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: MI("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, Dr.jsxs)(Dr.Fragment, {
              children: [(0, Dr.jsx)(yE, {
                letGoShown: EI.letGoShown,
                haloShown: !0 === (null === xI || void 0 === xI ? void 0 : xI.fish.some((II => II.halo)))
              }), (0, Dr.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: MI("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var NE = iI(7900);

    function AE(II) {
      let {
        conversation: JI,
        completedLabel: iI
      } = II;
      return (0, Dr.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, Dr.jsxs)("header", {
          children: [(0, Dr.jsx)("h3", {
            children: JI.questName
          }), JI.completed && (0, Dr.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: iI
          })]
        }), JI.lines.map((II => (0, Dr.jsx)(NE.d, {
          display: II.display
        }, II.key)))]
      })
    }

    function VE(II) {
      let {
        controller: JI
      } = II;
      const {
        t: iI
      } = (0, er.D)(), pI = (0, Pr.h)(Rp, JI.getSnapshot()), rI = Cr();
      if (!pI.enabled) return null;
      const mI = !pI.loading && 0 === pI.conversations.length;
      return (0, Dr.jsx)(yr.c, {
        show: pI.open,
        close: JI.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Dr.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: rI,
          onKeyDown: nr,
          children: [(0, Dr.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Dr.jsxs)("div", {
              children: [(0, Dr.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: iI("skyblockDialogue:title")
              }), (0, Dr.jsx)("p", {
                children: iI("skyblockDialogue:intro")
              })]
            }), (0, Dr.jsx)(cr.l, {
              padIgnore: !0,
              onClick: JI.dismiss
            })]
          }), (0, Dr.jsxs)("div", {
            className: Er()("SkyblockDialogueBody", {
              SingleColumn: null !== pI.questFocus || 0 === pI.characters.length
            }),
            children: [null === pI.questFocus && pI.characters.length > 0 && (0, Dr.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: pI.characters.map((II => (0, Dr.jsx)(cr.g, {
                className: Er()("SkyblockDialogueCharacter", {
                  Selected: II.selected
                }),
                onClick: () => {
                  JI.selectCharacter(II.id)
                },
                children: (0, Dr.jsx)(xr.c, {
                  text: II.styling
                })
              }, II.id)))
            }), (0, Dr.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== pI.questFocus && (0, Dr.jsx)(cr.g, {
                className: "SkyblockDialogueBack",
                onClick: JI.showCharacters,
                children: iI("skyblockDialogue:allCharacters")
              }), pI.loading && (0, Dr.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: iI("skyblockDialogue:loading")
              }), mI && (0, Dr.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: iI(null === pI.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), pI.conversations.map((II => (0, Dr.jsx)(AE, {
                conversation: II,
                completedLabel: pI.completedLabel
              }, II.questId)))]
            })]
          })]
        })
      })
    }

    function bE(II) {
      let {
        controller: JI
      } = II;
      const iI = (0, Pr.h)(zp, JI.getSnapshot()),
        {
          t: pI
        } = (0, er.D)(),
        rI = Cr();
      return iI.enabled ? (0, Dr.jsx)(yr.c, {
        show: iI.open,
        close: JI.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Dr.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: rI,
          onKeyDown: nr,
          children: [(0, Dr.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Dr.jsxs)("div", {
              children: [(0, Dr.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: pI("skyblockGame:autographBook")
              }), (0, Dr.jsx)("p", {
                children: pI("skyblockGame:autographBookIntro")
              })]
            }), (0, Dr.jsx)(cr.l, {
              padIgnore: !0,
              onClick: JI.dismiss
            })]
          }), (0, Dr.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, Dr.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, Dr.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, Dr.jsx)("strong", {
                  children: iI.total
                }), (0, Dr.jsx)("span", {
                  children: pI("skyblockGame:autographTotal")
                })]
              }), (0, Dr.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, Dr.jsx)("strong", {
                  children: iI.rankTotal
                }), (0, Dr.jsx)("span", {
                  children: pI("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === iI.entries.length ? (0, Dr.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: pI("skyblockGame:autographBookEmpty")
            }) : (0, Dr.jsx)("ul", {
              className: "SkyblockAutographList",
              children: iI.entries.map((II => (0, Dr.jsxs)("li", {
                className: Er()("SkyblockAutograph", {
                  Ranked: null !== II.rank
                }),
                style: null === II.rank ? void 0 : {
                  color: II.rank.colour
                },
                children: [null !== II.rank && (0, Dr.jsx)(Yr.d, {
                  className: "SkyblockAutographRankIcon",
                  name: II.rank.icon,
                  kit: (0, Yr.e)(II.rank.icon)
                }), (0, Dr.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, Dr.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: II.name
                  }), (0, Dr.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== II.rank && (0, Dr.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: II.rank.label
                    }), (0, Dr.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: II.signedOn
                    })]
                  })]
                })]
              }, II.key)))
            })]
          })]
        })
      }) : null
    }
    const WE = (0, cI.memo)((function(II) {
        let {
          controller: JI
        } = II;
        return (0, Dr.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: JI.display.mountWaypoint,
          children: [(0, Dr.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, Dr.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, Dr.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, Dr.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, Dr.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, Dr.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      GE = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function jE(II) {
      return "next" === II.phase ? "\u2192" : GE[II.kind]
    }
    const oE = (0, cI.memo)((function(II) {
      let {
        controller: JI,
        display: iI
      } = II;
      const pI = (0, Pr.h)(QJ, JI.getNotificationSnapshot()),
        [rI, mI] = (0, cI.useState)(!1);
      return (0, Pr.d)("qteStateUpdated", (II => {
        mI(II.isActive)
      })), (0, Dr.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (rI ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [pI && (0, Dr.jsxs)("div", {
          className: `SkyblockQuestNotification ${pI.kind} ${pI.phase}`,
          style: {
            "--quest-notification-duration": `${pI.durationMs}ms`,
            ...pI.accent && {
              "--quest-notification-accent": pI.accent
            }
          },
          children: [(0, Dr.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (pI.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, Dr.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: jE(pI)
            }), pI.iconItem && (0, Dr.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, Dr.jsx)(ur.e, {
                itemName: pI.iconItem,
                amount: 0
              })
            })]
          }), (0, Dr.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, Dr.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: pI.title
            }), (0, Dr.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, Dr.jsx)(sr.e, {
                text: pI.name
              })
            }), pI.description && (0, Dr.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, Dr.jsx)(sr.e, {
                text: pI.description
              })
            }), pI.reward && (0, Dr.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, Dr.jsx)(sr.e, {
                text: pI.reward
              })
            })]
          })]
        }, pI.token), (null === pI || void 0 === pI ? void 0 : pI.waypointNameKey) && (0, Dr.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": pI.waypointNameKey,
          "data-notification-token": pI.token,
          ref: iI.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${pI.token}`)]
      })
    }));

    function fE(II) {
      const JI = parseInt(II.replace("#", ""), 16);
      return `${JI>>16&255}, ${JI>>8&255}, ${255&JI}`
    }
    const sE = (0, cI.memo)((function(II) {
      let {
        controller: JI
      } = II;
      const {
        t: iI
      } = (0, er.D)(), pI = (0, Pr.h)(Ki, JI.getSnapshot());
      if (!pI) return null;
      const rI = "arrival" === pI.phase;
      return (0, Dr.jsxs)("div", {
        className: Er()("SkyblockPortalTransit", {
          Departure: !rI,
          Arrival: rI
        }),
        style: {
          "--portal-rgb": fE(pI.colour),
          "--portal-duration": `${pI.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Dr.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, Dr.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            JI.finishArrival(pI.token)
          }
        }), (0, Dr.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, Dr.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !rI && (0, Dr.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: iI("skyblockGame:portalTransitHeading")
          }), (0, Dr.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: iI(pI.zoneNameKey)
          })]
        })]
      }, pI.token)
    }));

    function tE() {
      const II = document.querySelector(".SkyblockHudCoins"),
        JI = null === II || void 0 === II ? void 0 : II.getBoundingClientRect();
      return JI && JI.width > 0 ? {
        x: JI.left + Math.min(JI.width, 24) / 2,
        y: JI.top + JI.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function SE(II) {
      return {
        x: II.left + II.width / 2,
        y: II.top + II.height / 2
      }
    }

    function TE() {
      var II;
      const JI = null === (II = document.querySelector(".HotBar")) || void 0 === II ? void 0 : II.getBoundingClientRect();
      return JI && JI.width > 0 ? SE(JI) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function dE(II) {
      let {
        items: JI,
        origins: iI,
        target: pI
      } = II;
      return (0, Dr.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: JI.map(((II, JI) => {
          const rI = iI[JI];
          return (0, Dr.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${rI.x}px`,
              top: `${rI.y}px`,
              "--item-dx": pI.x - rI.x + "px",
              "--item-dy": pI.y - rI.y + "px",
              "--item-delay": 2e3 + 160 * JI + "ms",
              "--item-flight": "700ms"
            },
            children: (0, Dr.jsx)(ur.e, {
              itemName: II.dailyRewardItemName,
              amount: 0
            })
          }, II.dailyRewardItemName)
        }))
      })
    }

    function aE(II, JI) {
      const iI = -Math.PI / 2 + 1.25 * (II / (JI - 1) * 2 - 1),
        pI = 70 + II % 3 * 22;
      return {
        x: Math.cos(iI) * pI,
        y: Math.sin(iI) * pI * .7
      }
    }

    function OE(II) {
      let {
        origin: JI,
        target: iI,
        count: pI
      } = II;
      const rI = [];
      for (let mI = 0; mI < pI; mI++) {
        const II = aE(mI, pI);
        rI.push((0, Dr.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${JI.x}px`,
            top: `${JI.y}px`,
            "--coin-bx": `${II.x}px`,
            "--coin-by": `${II.y}px`,
            "--coin-dx": iI.x - JI.x + "px",
            "--coin-dy": iI.y - JI.y + "px",
            "--coin-delay": `${Ni(mI,pI)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, Dr.jsx)(ur.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, mI))
      }
      return (0, Dr.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: rI
      })
    }

    function YE(II) {
      let {
        day: JI
      } = II;
      const iI = nI[JI - 1];
      return (0, Dr.jsxs)(Dr.Fragment, {
        children: [(0, Dr.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, Dr.jsx)(ur.e, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, kr.e)(iI.dailyRewardCoins)]
        }), iI.dailyRewardItems.map((II => (0, Dr.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, Dr.jsx)(ur.e, {
            itemName: II.dailyRewardItemName,
            amount: 0
          }), "\xd7", II.dailyRewardItemAmount]
        }, II.dailyRewardItemName)))]
      })
    }

    function RE(II) {
      let {
        day: JI
      } = II;
      const iI = FI(JI);
      return (0, Dr.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: nI.map(((II, pI) => {
          const rI = pI + 1;
          return (0, Dr.jsxs)("li", {
            className: Er()("SkyblockDailyRewardTile", {
              Claimed: rI < JI && rI !== iI,
              Today: rI === JI,
              Tomorrow: rI === iI,
              Jackpot: rI === CI
            }),
            children: [(0, Dr.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: rI
            }), (0, Dr.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, Dr.jsx)(ur.e, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, kr.e)(II.dailyRewardCoins)]
            }), II.dailyRewardItems.map((II => (0, Dr.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, Dr.jsx)(ur.e, {
                itemName: II.dailyRewardItemName,
                amount: 0
              }), "\xd7", II.dailyRewardItemAmount]
            }, II.dailyRewardItemName)))]
          }, rI)
        }))
      })
    }

    function QE(II) {
      let {
        view: JI
      } = II;
      const {
        t: iI
      } = (0, er.D)(), pI = (0, cI.useRef)(null), rI = (0, cI.useRef)(null), [mI, EI] = (0, cI.useState)(null);
      (0, cI.useLayoutEffect)((() => {
        var II;
        const JI = null === (II = pI.current) || void 0 === II ? void 0 : II.getBoundingClientRect();
        if (JI) {
          var iI, mI;
          const II = Array.from(null !== (iI = null === (mI = rI.current) || void 0 === mI ? void 0 : mI.children) && void 0 !== iI ? iI : [], (II => SE(II.getBoundingClientRect())));
          EI({
            origin: SE(JI),
            target: tE(),
            itemOrigins: II,
            itemTarget: TE()
          })
        }
      }), []);
      const gI = FI(JI.day),
        wI = function(II, JI) {
          const [iI, pI] = (0, cI.useState)((() => (0, WJ.b)() ? II : 0));
          return (0, cI.useEffect)((() => {
            if ((0, WJ.b)()) return;
            const iI = performance.now();
            let rI = 0;
            const mI = EI => {
              const gI = Math.min(Math.max((EI - iI) / JI, 0), 1);
              pI(Math.round(II * (1 - (1 - gI) ** 3))), gI < 1 && (rI = requestAnimationFrame(mI))
            };
            return rI = requestAnimationFrame(mI), () => {
              cancelAnimationFrame(rI)
            }
          }), [II, JI]), iI
        }(JI.coins, 450);
      return (0, Dr.jsxs)("div", {
        className: Er()("SkyblockDailyReward", {
          Jackpot: JI.day === CI
        }),
        style: {
          "--daily-duration": `${JI.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Dr.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, Dr.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, Dr.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, Dr.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: iI("skyblockGame:dailyRewardTitle")
            }), (0, Dr.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: iI("skyblockGame:dailyRewardDay", {
                day: String(JI.day)
              })
            })]
          }), (0, Dr.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: pI,
            children: [(0, Dr.jsx)(ur.e, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, Dr.jsxs)("span", {
              children: ["+", (0, kr.e)(wI)]
            })]
          }), JI.items.length > 0 && (0, Dr.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: rI,
            children: JI.items.map((II => (0, Dr.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, Dr.jsx)(ur.e, {
                itemName: II.dailyRewardItemName,
                amount: 0
              }), "\xd7", II.dailyRewardItemAmount]
            }, II.dailyRewardItemName)))
          }), (0, Dr.jsx)(RE, {
            day: JI.day
          }), (0, Dr.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [iI("skyblockGame:dailyRewardComeBack"), (0, Dr.jsx)(YE, {
              day: gI
            })]
          })]
        }), null !== mI && (0, Dr.jsx)(OE, {
          origin: mI.origin,
          target: mI.target,
          count: JI.flyingCoins
        }), null !== mI && mI.itemOrigins.length === JI.items.length && (0, Dr.jsx)(dE, {
          items: JI.items,
          origins: mI.itemOrigins,
          target: mI.itemTarget
        })]
      })
    }
    const UE = (0, cI.memo)((function(II) {
        let {
          controller: JI
        } = II;
        const iI = (0, Pr.h)(ni, JI.getSnapshot());
        return iI ? (0, Dr.jsx)(QE, {
          view: iI
        }, iI.token) : null
      })),
      lE = "Gold Coin";

    function vE(II) {
      return 650 + 220 * II
    }

    function zE(II) {
      return {
        "--letter-delay": `${vE(II)}ms`,
        "--letter-land": `${vE(II)+300}ms`
      }
    }

    function BE(II) {
      let {
        letterCount: JI
      } = II;
      return (0, Dr.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, Dr.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, Dr.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, Dr.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: JI
        }, ((II, JI) => (0, Dr.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: zE(JI),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, JI)))]
      })
    }

    function Ig(II) {
      var JI, iI, pI;
      let {
        letter: rI,
        index: mI
      } = II;
      const {
        t: EI
      } = (0, er.D)(), gI = null !== (JI = null === (iI = rI.items[0]) || void 0 === iI ? void 0 : iI.itemName) && void 0 !== JI ? JI : lE;
      return (0, Dr.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: zE(mI),
        children: [(0, Dr.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, Dr.jsx)(ur.e, {
            itemName: gI,
            amount: 0
          })
        }), (0, Dr.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: EI(rI.reasonKey, null !== (pI = rI.reasonParams) && void 0 !== pI ? pI : void 0)
        }), (0, Dr.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [rI.coins > 0 && (0, Dr.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, Dr.jsx)(ur.e, {
              itemName: lE,
              amount: 0
            }), "+", (0, kr.e)(rI.coins)]
          }), rI.items.map(((II, JI) => (0, Dr.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, Dr.jsx)(ur.e, {
              itemName: II.itemName,
              amount: 0
            }), II.label, " \xd7", II.amount]
          }, JI)))]
        })]
      })
    }

    function Jg(II) {
      let {
        view: JI
      } = II;
      const {
        t: iI
      } = (0, er.D)();
      return (0, Dr.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${JI.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${vE(JI.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, Dr.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, Dr.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, Dr.jsx)(BE, {
              letterCount: JI.letters.length
            }), (0, Dr.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: iI("skyblockGame:mailboxTitle")
            })]
          }), (0, Dr.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: JI.letters.map(((II, JI) => (0, Dr.jsx)(Ig, {
              letter: II,
              index: JI
            }, JI)))
          }), JI.more > 0 && (0, Dr.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: iI("skyblockGame:mailboxMore", {
              count: String(JI.more)
            })
          })]
        })
      })
    }
    const ig = (0, cI.memo)((function(II) {
      let {
        controller: JI
      } = II;
      const iI = (0, Pr.h)(Vi, JI.getSnapshot());
      return iI ? (0, Dr.jsx)(Jg, {
        view: iI
      }, iI.token) : null
    }));

    function pg(II) {
      let {
        controller: JI
      } = II;
      const {
        t: iI
      } = (0, er.D)(), pI = (0, Pr.h)(Kp, JI.getSnapshot());
      if (null === pI) return null;
      const rI = pI.fullSet ? "empty" === pI.fuelState ? {
        text: iI("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: iI("skyblockGame:magmawardHudFullSet", {
          worn: String(pI.wornCount)
        }),
        tone: "partial"
      };
      return (0, Dr.jsx)(wr.f, {
        placement: "statBars",
        children: (0, Dr.jsxs)("div", {
          className: Er()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${pI.fuelState}`, {
            "SkyblockMagmawardHud-partial": !pI.fullSet,
            "SkyblockMagmawardHud-armed": pI.fullSet && "empty" !== pI.fuelState
          }),
          children: [null !== pI.flare && (0, Dr.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${pI.flare}`
          }, `flare:${pI.flareToken}`), (0, Dr.jsx)("div", {
            className: Er()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: pI.setLit
            }),
            children: pI.pieces.map(((II, JI) => (0, Dr.jsx)("div", {
              className: Er()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: II.worn,
                SkyblockMagmawardPieceJustWorn: II.justWorn
              }),
              children: (0, Dr.jsx)(ur.e, {
                itemName: II.itemName,
                amount: 0
              })
            }, `${JI}:${II.wornToken}`)))
          }, `pieces:${pI.setLitToken}`), (0, Dr.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, Dr.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, Dr.jsxs)("div", {
              className: Er()("SkyblockMagmawardFuelCounter", pI.pulse && `SkyblockMagmawardFuelCounter-${pI.pulse}`),
              children: [(0, Dr.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, Dr.jsx)(ur.e, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, Dr.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: pI.fuel
              })]
            }, `counter:${pI.pulseToken}`), "burn" === pI.pulse && (0, Dr.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${pI.pulseToken}`)]
          }), rI && (0, Dr.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${rI.tone} SmallTextBold`,
            children: rI.text
          })]
        })
      })
    }

    function rg(II) {
      let {
        controller: JI
      } = II;
      const {
        t: iI,
        selectedLanguage: pI
      } = (0, er.D)(), rI = (0, Pr.h)(cp, JI.getSnapshot());
      return null === rI ? null : (0, Dr.jsx)(wr.f, {
        placement: "statBars",
        children: (0, Dr.jsxs)("div", {
          className: Er()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: rI.inRange
          }),
          style: {
            "--glowtide-colour": rI.colour
          },
          "aria-label": iI("skyblockGame:glowtideChipLabel"),
          children: [(0, Dr.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), rI.inRange ? (0, Dr.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: iI("skyblockGame:glowtideChipInRange")
          }, `call:${rI.inRangeToken}`) : (0, Dr.jsxs)(Dr.Fragment, {
            children: [(0, Dr.jsx)("div", {
              ref: JI.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, Dr.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: iI("skyblockGame:waypointDistance", {
                distance: ZI(rI.distance, pI.code)
              })
            })]
          })]
        })
      })
    }

    function mg(II) {
      let {
        controller: JI
      } = II;
      const {
        t: iI
      } = (0, er.D)(), pI = (0, Pr.h)(Cp, JI.getSnapshot());
      return null === pI ? null : (0, Dr.jsx)(wr.f, {
        placement: "statBars",
        children: (0, Dr.jsxs)("div", {
          className: Er()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: pI.full
          }),
          "aria-label": iI("skyblockGame:glowMeterLabel", {
            fill: String(pI.fill),
            capacity: String(pI.capacity)
          }),
          children: [pI.burst && (0, Dr.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${pI.burstToken}`), (0, Dr.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, Dr.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${pI.ratio})`
              }
            }), pI.gained && (0, Dr.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${pI.gainToken}`), pI.full && Array.from({
              length: 5
            }, ((II, JI) => (0, Dr.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, JI)))]
          }), pI.full && pI.rares.map((II => (0, Dr.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, Dr.jsx)(ur.e, {
              itemName: II,
              amount: 0
            })
          }, II))), pI.ready && (0, Dr.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, Dr.jsx)("span", {
              children: iI("skyblockGame:glowMeterReady")
            })
          }, `ready:${pI.fullToken}`)]
        })
      })
    }

    function Eg(II) {
      let {
        controller: JI
      } = II;
      const {
        t: iI
      } = (0, er.D)(), pI = (0, Pr.h)(Np, JI.getSnapshot());
      if (null === pI) return null;
      const rI = "waiting" === pI.phase,
        mI = {
          animationDuration: `${pI.waitMs}ms`,
          animationDelay: -pI.elapsedMs + "ms"
        },
        EI = rI ? void 0 : {
          animationDuration: `${pI.waitMs}ms`
        };
      return (0, Dr.jsxs)("div", {
        className: rI ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [rI && (0, Dr.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((II, JI) => (0, Dr.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, JI))), (0, Dr.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: mI
          }), (0, Dr.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, Dr.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, Dr.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: mI
            })]
          }), (0, Dr.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, Dr.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: EI,
          children: iI(pI.line)
        }, pI.lineIndex)]
      }, pI.token)
    }

    function gg(II) {
      let {
        chart: JI,
        showHere: iI,
        className: pI
      } = II;
      return (0, Dr.jsx)("div", {
        className: Er()("SkyblockTideChartGrid", pI, null !== JI.pictureName && "Complete"),
        "aria-hidden": "true",
        children: JI.cells.map(((II, pI) => {
          const rI = 0 !== (JI.pulseCells & 1 << pI),
            mI = JI.castCell === pI;
          return (0, Dr.jsx)("span", {
            className: Er()("SkyblockTideChartCell", `Cell-${II}`, rI && "Pulse", mI && "Cast", iI && JI.hereCell === pI && "Here")
          }, `${pI}:${rI?`p${JI.pulseToken}`:""}:${mI?`c${JI.castToken}`:""}`)
        }))
      })
    }

    function wg(II) {
      let {
        controller: JI
      } = II;
      const iI = (0, Pr.h)(Vp, JI.getSnapshot()),
        {
          t: pI
        } = (0, er.D)(),
        rI = iI.chip;
      if (!iI.enabled || null === rI) return null;
      const mI = pI("skyblockGame:tideChartsChipLabel", {
        island: rI.islandName,
        lit: String(rI.lit),
        ink: String(rI.ink)
      });
      return (0, Dr.jsx)(wr.f, {
        placement: "statBars",
        children: (0, Dr.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: Er()("SkyblockTideChartsChip", iI.open && "Open", null !== rI.pictureName && "Complete"),
          "aria-label": mI,
          title: mI,
          onMouseDown: II => {
            II.preventDefault()
          },
          onClick: JI.toggle,
          children: [(0, Dr.jsx)(gg, {
            chart: rI,
            showHere: !1,
            className: "Mini"
          }), (0, Dr.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [rI.lit, "/", rI.ink]
          })]
        })
      })
    }

    function Mg(II) {
      let {
        controller: JI
      } = II;
      const iI = (0, Pr.h)(Vp, JI.getSnapshot()),
        {
          t: pI
        } = (0, er.D)(),
        rI = Cr(),
        mI = iI.card;
      return iI.enabled && null !== mI ? (0, Dr.jsx)(yr.c, {
        show: iI.open,
        close: JI.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Dr.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: rI,
          onKeyDown: nr,
          children: [(0, Dr.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, Dr.jsxs)("div", {
              children: [(0, Dr.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: pI("skyblockGame:tideChartsTitle")
              }), (0, Dr.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: pI("skyblockGame:tideChartsIntro")
              })]
            }), (0, Dr.jsx)(cr.l, {
              padIgnore: !0,
              ariaLabel: pI("skyblockGame:tideChartsClose"),
              onClick: JI.dismiss
            })]
          }), iI.tabs.length > 1 && (0, Dr.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": pI("skyblockGame:tideChartsIslands"),
            children: iI.tabs.map((II => (0, Dr.jsx)("button", {
              type: "button",
              className: Er()("SkyblockTideChartsTab", II.selected && "Selected"),
              "aria-pressed": II.selected,
              onClick: () => {
                JI.Le(II.island)
              },
              children: II.name
            }, II.island)))
          }), (0, Dr.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, Dr.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": mI.gridLabel,
              children: (0, Dr.jsx)(gg, {
                chart: mI,
                showHere: !0,
                className: "Large"
              })
            }), (0, Dr.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, Dr.jsx)("h3", {
                children: mI.islandName
              }), (0, Dr.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: mI.litText
              }), null === mI.pictureName ? (0, Dr.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: pI("skyblockGame:tideChartsPictureHidden")
              }) : (0, Dr.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: pI("skyblockGame:tideChartsPictureRevealed", {
                  picture: mI.pictureName
                })
              }, mI.pictureName), (0, Dr.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, Dr.jsxs)("li", {
                  children: [(0, Dr.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), pI("skyblockGame:tideChartsLegendLit")]
                }), (0, Dr.jsxs)("li", {
                  children: [(0, Dr.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), pI("skyblockGame:tideChartsLegendClear")]
                }), null !== mI.hereCell && (0, Dr.jsxs)("li", {
                  children: [(0, Dr.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), pI("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, Dr.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, Dr.jsx)("span", {
                  children: iI.turnsText
                }), (0, Dr.jsx)("span", {
                  children: iI.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }
    var ug = iI(1429);

    function xg(II) {
      var JI;
      let {
        controller: iI
      } = II;
      const {
        selectedLanguage: pI
      } = (0, er.D)(), rI = pI.code;
      (0, cI.useEffect)((() => {
        iI.setTranslator(((II, JI) => (0, er.x)(rI, II, JI)), rI, ((II, JI) => (0, er.s)(rI, II, JI)))
      }), [iI, rI]);
      const mI = (0, Pr.h)(uI, iI.map.getSnapshot()),
        EI = null !== (0, ug.j)();
      return (0, Dr.jsxs)(Dr.Fragment, {
        children: [(0, Dr.jsx)(oE, {
          controller: iI.quests,
          display: iI.navigation.display
        }), mI.enabled && !EI && (0, Dr.jsx)(jr, {
          controller: iI.navigation
        }), (0, Dr.jsx)(Lr, {
          controller: iI,
          minimap: mI.enabled && (null === (JI = mI.presentation) || void 0 === JI ? void 0 : JI.minimap) && (0, Dr.jsx)(Gr, {
            view: mI.presentation.minimap,
            navigation: iI.navigation,
            controller: iI.map
          }),
          children: (0, Dr.jsx)(Or, {
            controller: iI.quests,
            surface: "hud"
          })
        }), (0, Dr.jsx)(WE, {
          controller: iI.navigation
        }), (0, Dr.jsx)(sE, {
          controller: iI.portalTransit
        }), (0, Dr.jsx)(UE, {
          controller: iI.dailyReward
        }), (0, Dr.jsx)(ig, {
          controller: iI.mailbox
        }), (0, Dr.jsx)(pg, {
          controller: iI.magmaward
        }), (0, Dr.jsx)(rg, {
          controller: iI.glowtide
        }), (0, Dr.jsx)(Qm, {
          controller: iI.passage
        }), (0, Dr.jsx)(wg, {
          controller: iI.tideCharts
        }), (0, Dr.jsx)(mg, {
          controller: iI.glowMeter
        }), (0, Dr.jsx)(EE, {
          controller: iI.reachLog
        }), (0, Dr.jsx)(Eg, {
          controller: iI.hushWait
        }), (0, Dr.jsx)(iE, {
          controller: iI.lampLight
        }), (0, Dr.jsx)(or, {
          controller: iI.skills,
          surface: "hud"
        })]
      })
    }

    function kg(II) {
      let {
        controller: JI
      } = II;
      return (0, Dr.jsxs)(Dr.Fragment, {
        children: [(0, Dr.jsx)(Wr, {
          controller: JI.map,
          navigation: JI.navigation
        }), (0, Dr.jsx)(or, {
          controller: JI.skills,
          surface: "menu"
        }), (0, Dr.jsx)(Or, {
          controller: JI.quests,
          surface: "menu"
        }), (0, Dr.jsx)(cm, {
          controller: JI.dungeons
        }), (0, Dr.jsx)(Fm, {
          controller: JI.collections
        }), (0, Dr.jsx)(Vm, {
          controller: JI.questGraph
        }), (0, Dr.jsx)(om, {
          controller: JI.forge
        }), (0, Dr.jsx)(Ym, {
          controller: JI.smuggler
        }), (0, Dr.jsx)(rE, {
          controller: JI.keepersChair,
          lampLight: JI.lampLight
        }), (0, Dr.jsx)(FE, {
          controller: JI.reachLog,
          regulars: JI.regulars,
          hiddenWaters: JI.hiddenWaters
        }), (0, Dr.jsx)(uE, {
          controller: JI.regulars
        }), (0, Dr.jsx)(lm, {
          controller: JI.passage
        }), (0, Dr.jsx)(Mg, {
          controller: JI.tideCharts
        }), (0, Dr.jsx)(VE, {
          controller: JI.dialogue
        }), (0, Dr.jsx)(bE, {
          controller: JI.autographs
        })]
      })
    }
    var eg = iI(12961);
    const Pg = ti + Ri;

    function Dg(II, JI) {
      const iI = [{
        sound: "rpgKnifeSlice1",
        beat: ti,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: ti,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: ti,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: ti,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: ti,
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
        Le: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: Pg + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        Le: !0,
        beat: Pg + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: Pg + 60,
        lead: 180,
        volume: .5 + .06 * II,
        rate: .82 + .07 * II
      }];
      return II >= 4 && iI.push({
        sound: "exp_levelup",
        beat: Pg + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), JI && iI.push({
        sound: "trumpetFlare",
        beat: Pg + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), iI.push({
        sound: "harp_pling",
        beat: Si,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), iI
    }
    class Lg {
      constructor(II) {
        this.deps = II, this.pending = new Map, this.localHook = null
      }
      hookWaiting(II, JI) {
        this.pending.delete(II);
        const iI = this.deps.now();
        if (null === JI) {
          var pI;
          if ((null === (pI = this.localHook) || void 0 === pI ? void 0 : pI.hookId) === II) {
            const II = iI >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(II)
          }
          return
        }
        const rI = iI + JI;
        this.settle(II, rI) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(II, {
          untilMs: iI + 1e3,
          biteAtMs: rI
        }))
      }
      getLocalHook() {
        var II, JI;
        return null !== (II = null === (JI = this.localHook) || void 0 === JI ? void 0 : JI.hookId) && void 0 !== II ? II : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const II = this.deps.now();
        for (const [JI, {
            untilMs: iI,
            biteAtMs: pI
          }] of this.pending)(this.settle(JI, pI) || II > iI) && this.pending.delete(JI)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(II, JI) {
        const iI = this.deps.getLineOwner(II);
        if (null === iI) return !1;
        if (!this.deps.isLocalPlayer(iI)) return !0;
        if (this.localHook = {
            hookId: II,
            biteAtMs: JI
          }, !this.deps.isHushWaiting()) {
          const [JI, iI] = this.deps.getHookPosition(II);
          this.deps.onCastLanded(JI, iI)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var Xg = iI(4034);
    const Hg = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      qg = {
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
    class hg {
      constructor(II) {
        this.deps = II, this.tell = null
      }
      receiveTell(II) {
        let {
          biteTellTier: JI
        } = II;
        this.tell = {
          tier: JI,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(II) {
        const JI = this.tell;
        if (this.tell = null, !II) return;
        const iI = null !== JI && this.deps.now() - JI.atMs <= 3e3 ? JI.tier : 0;
        this.deps.vibrate(Hg[iI])
      }
      burstAtHook() {
        const II = this.tell,
          JI = this.deps.getLocalHookPosition();
        null === II || II.burst || null === JI || (II.burst = !0, this.deps.playParticles(function(II, JI) {
          let [iI, pI, rI] = JI;
          const {
            count: mI,
            rise: EI,
            colour: gI
          } = qg[II], [wI, MI, uI] = gI;
          return {
            texture: "glint",
            pos1: [iI - .3, pI, rI - .3],
            pos2: [iI + .3, pI + .2, rI + .3],
            dir1: [-.6, EI, -.6],
            dir2: [.6, 1.4 * EI, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: mI,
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
              minColor: [wI, MI, uI, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [wI, MI, uI, 0],
              maxColor: [wI, MI, uI, 0]
            }],
            blendMode: Xg.f.Add,
            hideDist: 48
          }
        }(II.tier, JI)))
      }
    }
    var Zg = iI(1612),
      Kg = iI(2687),
      yg = iI(32),
      cg = iI(67170),
      ng = iI(955);
    const Cg = ng.g.ue * ng.g.playerEyeToHeightRatio;
    class Fg {
      constructor(II) {
        this.host = II, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      jx(II) {
        this.lava = II, this.nextUpdateAt = 0
      }
      Tx() {
        var II;
        const JI = this.host.now();
        if (JI < this.nextUpdateAt) return;
        this.nextUpdateAt = JI + 250;
        const iI = this.host.playerPosition(),
          pI = iI && this.findNearest([iI[0], iI[1] + Cg, iI[2]]);
        if (!pI || pI.distance >= 40) return void this.stop();
        const rI = .5 * Math.min(1, (40 - pI.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(rI) : this.loop = this.host.play("lavaFlow", rI, pI.position, 40 + Cg, 9, !0), null === (II = this.loop) || void 0 === II || II.setPosition(pI.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var II;
        null === (II = this.loop) || void 0 === II || II.stop(), this.loop = null
      }
      findNearest(II) {
        let JI = -1,
          iI = 1 / 0;
        for (let pI = 0; pI < this.lava.length; pI += 3) {
          const rI = this.lava[pI] - II[0],
            mI = this.lava[pI + 1] - II[1],
            EI = this.lava[pI + 2] - II[2],
            gI = rI * rI + mI * mI + EI * EI;
          gI < iI && (iI = gI, JI = pI)
        }
        return JI < 0 ? null : {
          position: [this.lava[JI], this.lava[JI + 1], this.lava[JI + 2]],
          distance: Math.sqrt(iI)
        }
      }
    }
    var Ng = iI(2816),
      Ag = iI(66787);
    const Vg = {
      "Grey Portal": "Gray"
    };
    for (const tg of kI.Qc) Vg[`${tg} Portal`] = tg;
    const bg = Object.keys(Vg),
      Wg = Object.fromEntries(bg.map((II => [II, (0, kI.R)(kI.D[`${(0,kI.Od)(Vg[II])}Team`])])));
    Object.fromEntries(bg.map((II => [II, kI.D[`${(0,kI.Od)(Vg[II])}UiText`]])));
    class Gg {
      constructor(II, JI) {
        this.presentation = II, this.portal = JI, this.unlocked = void 0
      }
      jx(II) {
        const JI = !1 === this.unlocked && II;
        this.unlocked = II, this.Tx();
        const {
          min: iI,
          max: pI,
          unlockedBlock: rI
        } = this.portal;
        if (JI && this.presentation.hasChunk(...iI)) {
          const [II, JI, mI] = Wg[rI];
          this.presentation.playParticles({
            pos1: [...iI],
            pos2: pI.map((II => II + 1)),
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
              minColor: [II, JI, mI, 1],
              maxColor: [Math.min(255, II + 55), Math.min(255, JI + 55), Math.min(255, mI + 90), 1]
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
      Tx() {
        var II;
        const JI = this.unlocked ? this.portal.unlockedBlock : null !== (II = this.portal.lockedBlock) && void 0 !== II ? II : "Light Gray Portal",
          {
            min: iI,
            max: pI
          } = this.portal;
        for (let rI = iI[0]; rI <= pI[0]; rI++)
          for (let II = iI[1]; II <= pI[1]; II++)
            for (let mI = iI[2]; mI <= pI[2]; mI++) this.presentation.hasChunk(rI, II, mI) && this.presentation.nH(rI, II, mI) !== JI && this.presentation.hk(rI, II, mI, JI)
      }
    }
    var jg = iI(1441),
      og = iI(67234);
    iI(67228);
    const fg = {
        farming_1: {
          raises: II => "NPC" === II.type && "chef" === II.variation,
          rise: .4
        },
        fishing_1: {
          raises: II => "Draugr Warper" === II.type,
          rise: .4
        }
      },
      sg = (II, JI, iI, pI) => {
        let {
          localPlayerId: mI
        } = pI;
        const EI = new rr({
          translate: (II, JI) => (0, er.x)(Zg.i.get().getCurrentLanguageCode(), II, JI),
          translateWithIcons: (II, JI) => (0, er.s)(Zg.i.get().getCurrentLanguageCode(), II, JI),
          setMenuOpen: II => {
            II ? (0, RI.G)() : (0, RI.n)()
          },
          dismissMenu: RI.p,
          publishSkills: II => {
            QI.p.Mx(dJ, II, !0)
          },
          publishQuests: II => {
            QI.p.Mx(RJ, II, !0)
          },
          publishQuestNotification: II => {
            QI.p.Mx(QJ, II, !0)
          },
          publishDungeons: II => {
            QI.p.Mx(vJ, II, !0)
          },
          publishCollections: II => {
            QI.p.Mx(qi, II, !0)
          },
          publishMap: II => {
            QI.p.Mx(uI, II, !0)
          },
          publishHud: II => {
            QI.p.Mx(Jr, II, !0)
          },
          publishPortalTransit: II => {
            QI.p.Mx(Ki, II, !0)
          },
          isLoadingScreenUp: () => gr.d.get("loadingOverlayVisible"),
          publishDailyReward: II => {
            QI.p.Mx(ni, II, !0)
          },
          publishMailbox: II => {
            QI.p.Mx(Vi, II, !0)
          },
          publishQuestGraph: II => {
            QI.p.Mx(Wi, II, !0)
          },
          publishForge: II => {
            QI.p.Mx(Ip, II, !0)
          },
          publishSmuggler: II => {
            QI.p.Mx(pp, II, !0)
          },
          publishKeepersChair: II => {
            QI.p.Mx(kp, II, !0)
          },
          publishReachLog: II => {
            QI.p.Mx(Pp, II, !0)
          },
          publishLampLight: II => {
            QI.p.Mx(hp, II, !0)
          },
          publishMagmaward: II => {
            QI.p.Mx(Kp, II, !0)
          },
          publishGlowtide: II => {
            QI.p.Mx(cp, II, !0)
          },
          publishGlowMeter: II => {
            QI.p.Mx(Cp, II, !0)
          },
          publishHushWait: II => {
            QI.p.Mx(Np, II, !0)
          },
          publishPassage: II => {
            QI.p.Mx(Ep, II, !0)
          },
          publishTideCharts: II => {
            QI.p.Mx(Vp, II, !0)
          },
          publishRegulars: II => {
            QI.p.Mx(tp, II, !0)
          },
          publishHiddenWaters: II => {
            QI.p.Mx(Op, II, !0)
          },
          publishDialogue: II => {
            QI.p.Mx(Rp, II, !0)
          },
          publishAutographs: II => {
            QI.p.Mx(zp, II, !0)
          },
          onDailyRewardStarted: II => {
            VI.playSound(mI, II.day === CI ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (II, JI) => {
            VI.playSound(mI, "exp_collect", .35, 1 + .6 * II / (JI - 1)), QI.p.Mx(Ci, II === JI - 1)
          },
          onDailyRewardItemLanded: II => {
            VI.playSound(mI, "pickUp", .6, 1 + .15 * II)
          },
          onMailboxStarted: () => {
            VI.playSound(mI, "rpgMetalClick", .6, 1), VI.playSound(mI, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            VI.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: yg.k,
          requestTracking: II => {
            VI.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: II
            })
          },
          requestDungeonEnter: (II, JI) => {
            VI.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: II,
              dungeonEnterDifficulty: JI
            })
          },
          requestQuestJump: II => {
            VI.sendMessageToServer(WI, {
              devQuestsAction: "jump",
              devQuestsQuestId: II
            })
          },
          requestQuestArrive: (II, JI) => {
            VI.sendMessageToServer(WI, {
              devQuestsAction: "arrive",
              devQuestsQuestId: II,
              devQuestsCompletes: JI
            })
          },
          requestForge: II => {
            let {
              blade: JI,
              guard: iI,
              handle: pI
            } = II;
            VI.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: JI,
              forgeGuard: iI,
              forgeHandle: pI
            })
          },
          requestDialogue: () => {
            VI.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (II, JI) => {
            VI.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: II,
              smugglerSlot: JI
            })
          },
          requestKeepersChairAim: II => {
            VI.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: II
            })
          },
          requestReachLogOpen: () => {
            VI.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: II => {
            VI.sendMessageToServer("skyblockLampLightCommand", II)
          },
          requestTravel: II => {
            VI.sendMessageToServer("skyblockMapTravel", II)
          }
        });
        let gI, wI, MI, xI, eI, PI, qI, hI, ZI, KI, nI, FI, AI, VI, bI = null;
        const GI = fg[null !== iI && void 0 !== iI ? iI : ""],
          sI = (II, JI) => {
            null !== GI && void 0 !== GI && GI.raises(JI) && VI.setNametagOffset(II, GI.rise)
          },
          TI = new hg({
            getLocalHookPosition: () => {
              const II = dI.getLocalHook();
              return null !== II && VI.checkValid(II) ? VI.wZ(II) : null
            },
            playParticles: II => {
              VI.playParticleEffect(II)
            },
            vibrate: II => {
              UI.e.play("fishBite", II)
            },
            now: () => performance.now()
          }),
          dI = new Lg({
            getLineOwner: II => VI.checkValid(II) ? VI.getLineOwner(II) : null,
            isLocalPlayer: II => VI.isLocalPlayer(II),
            getHookPosition: II => {
              const [JI, , iI] = VI.wZ(II);
              return [JI, iI]
            },
            isHushWaiting: () => {
              var II;
              return "waiting" === (null === (II = EI.hushWait.getSnapshot()) || void 0 === II ? void 0 : II.phase)
            },
            onCastLanded: (II, JI) => {
              EI.tideCharts.castLanded(II, JI)
            },
            onLocalHookSettled: () => {
              TI.onLocalHookSettled()
            },
            onLocalWaitEnded: II => {
              TI.onLocalWaitEnded(II)
            },
            now: () => performance.now()
          }),
          lI = new Fg({
            now: () => performance.now(),
            playerPosition: () => VI.checkValid(mI) ? VI.wZ(mI) : null,
            play: (II, JI, iI, pI, rI, EI) => VI.playSound(mI, II, JI, 1, {
              Up: iI,
              maxHearDist: pI,
              refDistance: rI
            }, EI)
          }),
          vI = new Map;
        let zI;
        return {
          plugins: {
            lavaParticles: (0, YI.c)(mI, (() => !lI.listsLava))
          },
          onCreate: II => {
            VI = II, bI = new Ag.SkyblockEntityFacing(II, GI ? sI : null), EI.portalTransit.resumeArrival(null !== iI && void 0 !== iI ? iI : null), (null !== iI && void 0 !== iI ? iI : rI) === rI && (zI = QI.p.subscribe("appManagerUpdated|menuStack", (II => {
              const JI = (0, jg.A)(II);
              "inventory" === (null === JI || void 0 === JI ? void 0 : JI.menu) && "Workbench" === JI.opt && "cross_to_hub" === EI.quests.getTrackedQuestId() && VI.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [pI, rI] of Object.entries(null !== (JI = jI[null !== iI && void 0 !== iI ? iI : ""]) && void 0 !== JI ? JI : {})) {
              var JI;
              vI.set(pI, new Gg({
                hasChunk: (JI, iI, pI) => II.isBlockInLoadedChunk(JI, iI, pI),
                nH: (JI, iI, pI) => II.blockIdToBlockName(II.getBlockId(JI, iI, pI)),
                hk: (JI, iI, pI, rI) => {
                  II.hk(JI, iI, pI, rI)
                },
                playParticles: JI => {
                  II.playParticleEffect(JI)
                }
              }, rI))
            }
            AI = (0, Ng.g)((II => (0, CJ.f)(II) ? (0, CJ.e)(II) : null)), EI.resolveItemName = (JI, iI) => {
              const pI = II.getItemStat(mI, JI, "displayName");
              return pI && "object" === typeof pI && "translationKey" in pI ? iI(pI.translationKey, (0, er.o)(pI.params, Kg.b.shown)) : "string" === typeof pI ? iI(pI) : JI
            }, EI.quests.notifications.onShown = II => {
              "quest" === II ? VI.playSound(mI, "magicAccent1", 1, 1) : "skillLevel" === II ? VI.playSound(mI, "magicAccent1", 1, .6) : "landmark" === II ? VI.playSound(mI, "trumpetFlare", 1, .6) : "npcNote" === II ? VI.playSound(mI, "magicAccent2", .8, 1.1) : "started" === II ? VI.playSound(mI, (0, eg.f)("bigDrumSwish"), 1, 1) : VI.playSound(mI, (0, eg.f)("rpgHandleSmallLeather"), 1, 1)
            }, EI.forge.onPartSelected = () => {
              VI.playSound(mI, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, EI.forge.onOpened = () => {
              ! function(II) {
                II.preloadSounds(Dg(4, !0).map((II => II.sound)))
              }(II)
            }, EI.forge.onForgeStarted = (JI, iI, pI) => function(II, JI, iI, pI, rI) {
              const mI = [],
                EI = [],
                gI = iI => {
                  const pI = II.playSound(JI, iI.Le ? (0, eg.f)(iI.sound) : iI.sound, iI.volume, iI.rate);
                  pI && (EI.push(pI), void 0 !== iI.cutAfter && mI.push(setTimeout((() => {
                    pI.fade(pI.getVolume(), 0, 300)
                  }), iI.cutAfter)))
                };
              for (const wI of Dg(iI, pI)) rI ? mI.push(setTimeout((() => {
                gI(wI)
              }), Math.max(0, wI.beat - wI.lead / wI.rate))) : wI.beat !== ti && "magicAccent2" !== wI.sound && "trumpetFlare" !== wI.sound || gI(wI);
              return () => {
                for (const II of mI) clearTimeout(II);
                for (const II of EI) II.fade(II.getVolume(), 0, 120)
              }
            }(II, mI, JI, iI, pI), EI.smuggler.onBought = () => {
              (0, cg.b)(VI, mI)
            }, EI.compass.register(new DI(EI.map, !0)), EI.compass.register(new DI(EI.map, !1)), EI.compass.register(new XI(EI.map)), EI.compass.register(new HI((() => EI.quests.getSnapshot().compassTarget)));
            for (const iI of ["enemy", "npc"]) EI.compass.register(new LI(EI.map, iI, (JI => II.checkValid(JI) ? II.wZ(JI) : void 0), (JI => II.isAlive(JI))))
          },
          onAfterRender: (II, JI) => {
            const iI = VI.checkValid(mI) ? VI.wZ(mI) : null;
            EI.navigation.afterRender(iI, performance.now(), JI), EI.glowtide.afterRender(iI, JI.cameraHeading), EI.tideCharts.afterRender(iI), dI.afterRender()
          },
          onClose: () => {
            var II, JI, iI, pI, rI, mI, uI, kI, PI, DI, LI, XI, HI, yI, cI;
            zI && QI.p.unsubscribe(zI), null === (II = AI) || void 0 === II || II(), lI.dispose(), null === (JI = bI) || void 0 === JI || JI.dispose(), dI.dispose(), EI.dispose(), null === (iI = gI) || void 0 === iI || iI(), null === (pI = wI) || void 0 === pI || pI(), null === (rI = MI) || void 0 === rI || rI(), null === (mI = xI) || void 0 === mI || mI(), null === (uI = eI) || void 0 === uI || uI(), null === (kI = qI) || void 0 === kI || kI(), null === (PI = undefined) || void 0 === PI || PI(), null === (DI = hI) || void 0 === DI || DI(), null === (LI = ZI) || void 0 === LI || LI(), null === (XI = KI) || void 0 === XI || XI(), null === (HI = nI) || void 0 === HI || HI(), null === (yI = undefined) || void 0 === yI || yI(), null === (cI = FI) || void 0 === cI || cI()
          },
          onPlayerChangeBlock: (II, JI, pI, rI, gI, wI) => {
            if (II === mI && "Air" === wI) {
              const II = VI.getClientOption(mI, "creative");
              EI.skills.predictBlock([JI, pI, rI], gI, II);
              const wI = function(II, JI) {
                  if ("hub" === JI || "farming_1" === JI || "mining_1" === JI) return !tI.has(II) || "hub" !== JI && "mining_1" !== JI ? Object.hasOwn(fI, II) ? fI[II] : void 0 : oI
                }(gI, iI),
                MI = ("hub" === iI || "mining_1" === iI) && (kI.fd.some((II => II === gI)) || Object.hasOwn(SI, gI) || "mining_1" === iI && "Block of Coal" === gI);
              II || void 0 === wI && !MI || VI.hk(JI, pI, rI, null !== wI && void 0 !== wI ? wI : oI)
            }
          },
          onPlayerAttackEntity: (II, JI) => {
            if (II !== mI || "Player" !== VI.getEntityType(JI)) return;
            const [iI, pI, rI] = VI.wZ(JI);
            VI.burstParticlePreset("critical", [iI, pI + 1, rI], 10)
          },
          onChangeBlockFail: II => {
            for (const {
                TJ: JI
              }
              of II) EI.skills.rejectBlock(JI)
          },
          onReceivedMessageFromServer: (II, JI) => {
            if ("skyblockGatedPortal" === II) {
              var iI;
              const [II, pI] = JI;
              return void(null === (iI = vI.get(II)) || void 0 === iI || iI.jx(pI))
            }
            if ("skyblockDailyReward" === II) return void EI.dailyReward.jx(JI);
            if ("skyblockMailbox" === II) return void EI.mailbox.jx(JI);
            if ("skyblockPortalTransit" === II) return void EI.portalTransit.jx(JI);
            if ("skyblockLava" === II) return void lI.jx(JI);
            if ("skyblockForge" === II) return void EI.forge.jx(JI);
            if ("skyblockMagmaward" === II) return void EI.magmaward.jx(JI);
            if ("skyblockGlowtide" === II) return void EI.glowtide.jx(JI);
            if ("skyblockGlowMeter" === II) return void EI.glowMeter.jx(JI);
            if ("skyblockHushWait" === II) return void EI.hushWait.jx(JI);
            if ("skyblockPassage" === II) {
              const II = JI;
              return EI.passage.jx(II), EI.reachLog.receivePassagePhase(II.passagePhase), KI ??= (0, yI.w)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: EI.passage.show
              }), void EI.keepersChair.receivePassage({
                keepersChairPassagePhase: II.passagePhase,
                keepersChairPassageNextPhase: II.passageNextPhase,
                keepersChairPassageTurnsInMs: II.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === II) {
              const II = JI;
              return EI.tideCharts.jx(II), void(II.tideCharts.length > 0 && (nI ??= (0, yI.w)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: EI.tideCharts.show
              })))
            }
            if (II === aI.z) {
              var pI;
              const {
                hookId: II,
                waiting: iI
              } = JI;
              return void dI.hookWaiting(II, null !== (pI = null === iI || void 0 === iI ? void 0 : iI.remainingMs) && void 0 !== pI ? pI : null)
            }
            if ("skyblockBiteTell" === II) return void TI.receiveTell(JI);
            if ("skyblockSmuggler" === II) return void EI.smuggler.jx(JI);
            if ("skyblockKeepersChair" === II) return EI.keepersChair.jx(JI), void EI.lampLight.setAtChair(EI.keepersChair.isAtChair());
            if ("skyblockLampLight" === II) {
              const II = JI;
              var rI;
              if (EI.lampLight.jx(II), II.lampLightReleasing) ZI ??= (0, yI.w)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  EI.lampLight.setRelease(!1)
                }
              });
              else null === (rI = ZI) || void 0 === rI || rI(), ZI = void 0;
              return
            }
            if ("skyblockRegulars" === II) return void EI.regulars.jx(JI);
            if ("skyblockHiddenWaters" === II) return void EI.hiddenWaters.jx(JI);
            if ("skyblockReachLog" === II) return EI.reachLog.jx(JI), void(hI ??= (0, yI.w)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: Lp
              },
              onClick: EI.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === II) {
              for (const [II, iI, pI, rI] of JI) VI.hk(II, iI, pI, rI);
              return
            }
            if ("skyblockHud" === II) EI.receiveHud(JI);
            else if ("skyblockMap" === II) EI.map.jx(JI);
            else if (II === OI.g) EI.skills.jx(JI);
            else if (II === NI && "dialogue" === JI.kind) EI.dialogue.jx(JI);
            else if (II === NI) EI.quests.jx(JI);
            else if ("skyblockDungeons" === II) EI.dungeons.jx(JI);
            else if ("sbCollections" === II) EI.collections.jx(JI);
            else if ("skyblockQuestGraph" === II) EI.questGraph.jx(JI);
            else {
              if ("skyblockAutographs" !== II) return;
              EI.autographs.jx(JI)
            }
            if (!wI && EI.map.getSnapshot().enabled) {
              const II = (0, yI.w)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: EI.map.show
                }),
                JI = (0, RI.N)(EI.map.show);
              wI = () => {
                II(), JI()
              }
            }!MI && EI.skills.getSnapshot().enabled && (MI = (0, yI.w)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: EI.skills.show
            })), !qI && EI.collections.getSnapshot().enabled && (qI = (0, yI.w)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: EI.collections.show
            })), !xI && EI.quests.getSnapshot().enabled && (xI = (0, yI.w)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: EI.quests.show
            })), !FI && EI.autographs.getSnapshot().enabled && (FI = (0, yI.w)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: EI.autographs.show
            }));
            const mI = EI.dungeons.getSnapshot().enabled;
            var uI;
            (MI || xI || mI) && PI !== mI && (PI = mI, null === (uI = eI) || void 0 === uI || uI(), eI = (0, yI.w)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: og
              },
              disabled: !mI,
              panel: !0,
              onClick: EI.dungeons.show
            }));
            gI || (gI = (0, RI.S)((0, cI.createElement)(xg, {
              controller: EI
            }), {
              content: (0, cI.createElement)(kg, {
                controller: EI
              }),
              onClose: EI.close
            }))
          },
          Tx: () => {
            var II;
            for (const JI of vI.values()) JI.Tx();
            lI.Tx(), null === (II = bI) || void 0 === II || II.Tx(), EI.skills.Tx(), EI.quests.Tx(), EI.dailyReward.Tx(), EI.mailbox.Tx(), EI.map.Tx()
          }
        }
      }
  },
  67386: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI,
      f: () => rI
    });
    var pI = iI(468);
    const rI = (0, pI.Kb)([0, 0, -1]),
      mI = [{
        name: "S",
        bearing: (0, pI.Kb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, pI.Kb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: rI
      }, {
        name: "W",
        bearing: (0, pI.Kb)([1, 0, 0])
      }]
  },
  66927: (II, JI, iI) => {
    function pI(II, JI, iI) {
      const pI = new Set,
        rI = new ResizeObserver(iI),
        mI = () => {
          const JI = new Set(document.querySelectorAll(II));
          let mI = !1;
          for (const II of pI) JI.has(II) || (rI.unobserve(II), pI.delete(II), mI = !0);
          for (const II of JI) pI.has(II) || (rI.observe(II), EI.observe(II, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), pI.add(II));
          mI && iI()
        },
        EI = new MutationObserver((JI => {
          JI.some((II => "attributes" === II.type)) && iI(), JI.some((JI => function(II, JI, iI) {
            if ("childList" !== II.type) return !1;
            for (const pI of II.addedNodes)
              if (pI instanceof Element && (pI.matches(JI) || pI.querySelector(JI))) return !0;
            for (const pI of II.removedNodes)
              if (pI instanceof Element)
                for (const II of iI)
                  if (pI.contains(II)) return !0;
            return !1
          }(JI, II, pI))) && mI()
        }));
      EI.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const gI of JI) rI.observe(gI);
      return window.addEventListener("resize", iI), mI(), iI(), () => {
        rI.disconnect(), EI.disconnect(), window.removeEventListener("resize", iI)
      }
    }
    iI.d(JI, {
      b: () => pI
    })
  },
  67393: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI,
      f: () => mI
    });
    var pI = iI(67386);

    function rI(II, JI, iI) {
      return [100 * (iI.mapMaxX - II) / (iI.mapMaxX - iI.mapMinX), 100 * (JI - iI.mapMinZ) / (iI.mapMaxZ - iI.mapMinZ)]
    }

    function mI(II, JI, iI, mI) {
      const [EI, gI] = rI(II, JI, mI), wI = pI.f - iI;
      return {
        rotation: wI,
        transform: `rotate(${wI}rad) translate(-${EI}%, -${gI}%)`
      }
    }
  },
  12527: (II, JI, iI) => {
    iI.d(JI, {
      b: () => gI,
      e: () => wI
    });
    var pI = iI(12),
      rI = iI(1829),
      mI = iI(114);
    const EI = {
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

    function gI() {
      return (0, mI.isMobile)() && "function" === typeof navigator.vibrate
    }
    const wI = new class {
      constructor(II) {
        this.deps = II, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(II, JI) {
        var iI;
        if (!this.deps.enabled()) return;
        const pI = EI[II],
          rI = null !== JI && void 0 !== JI ? JI : pI.pattern;
        if (null === rI) return void console.warn("No vibration pattern for", II);
        const mI = this.deps.now();
        mI - this.lastAnyAt < 40 && pI.priority < this.playingPriority || mI - (null !== (iI = this.lastAt.get(II)) && void 0 !== iI ? iI : -1 / 0) < pI.minGapMs || mI < this.playingUntil && pI.priority < this.playingPriority || (this.lastAt.set(II, mI), this.lastAnyAt = mI, this.playingUntil = mI + rI.reduce(((II, JI) => II + JI), 0), this.playingPriority = pI.priority, this.deps.vibrate(rI))
      }
    }({
      vibrate: II => {
        navigator.vibrate([...II])
      },
      now: () => performance.now(),
      enabled: () => gI() && pI.d.get("isTouchScreen") && pI.d.get("clientEscMenuOptions").vibration && !(0, rI.f)()
    })
  },
  46136: (II, JI, iI) => {
    iI.d(JI, {
      d: () => PI
    });
    var pI = iI(955),
      rI = iI(45941);
    const mI = 1.2,
      EI = {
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
        wx: .5,
        OpI: !1
      },
      gI = {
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
        wx: .5,
        OpI: !1
      },
      wI = {
        physicsBodyDimensions: {
          width: pI.g.Me,
          height: pI.g.ue
        },
        hitBoxDimensions: {
          width: pI.g.Me + .4,
          height: pI.g.ue + .6
        },
        eyeHeight: pI.g.ue * pI.g.playerEyeToHeightRatio,
        rideHeight: pI.g.ue - .3,
        wx: .5,
        OpI: !1
      },
      MI = {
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
        wx: .5,
        OpI: !1
      },
      uI = {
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
        wx: .5,
        OpI: !1
      },
      xI = {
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
        wx: .5,
        OpI: !1
      },
      kI = {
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
        wx: .5,
        OpI: !1
      },
      eI = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: pI.g.Me,
            height: pI.g.ue
          },
          hitBoxDimensions: {
            width: pI.g.Me + .4,
            height: pI.g.ue + .6
          },
          eyeHeight: pI.g.ue * pI.g.playerEyeToHeightRatio,
          rideHeight: pI.g.ue - .1,
          wx: rI.d.wx,
          OpI: !0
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
        },
        Camel: {
          modelScale: mI,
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
        },
        "Cave Golem": EI,
        "Draugr Zombie": {
          ...wI,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": wI,
        "Frost Golem": EI,
        "Frost Zombie": {
          ...wI,
          defaultPose: "zombie"
        },
        "Frost Skeleton": wI,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: pI.g.Me,
            height: pI.g.ue
          },
          hitBoxDimensions: {
            width: pI.g.Me + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          wx: .5,
          OpI: !1
        },
        Wolf: MI,
        Bear: uI,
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
          wx: .5,
          OpI: !1
        },
        Stag: xI,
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
          wx: .5,
          OpI: !1
        },
        Gorilla: kI,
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
          wx: .5,
          OpI: !1
        },
        "Draugr Huntress": wI,
        "Magma Golem": EI,
        "Spirit Golem": EI,
        "Spirit Wolf": MI,
        "Spirit Bear": uI,
        "Spirit Stag": xI,
        "Spirit Gorilla": kI,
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: pI.g.Me,
            height: pI.g.ue
          },
          hitBoxDimensions: {
            width: pI.g.Me + .4,
            height: pI.g.ue + .6
          },
          eyeHeight: pI.g.ue * pI.g.playerEyeToHeightRatio,
          rideHeight: pI.g.ue - .1,
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: pI.g.Me,
            height: pI.g.ue
          },
          hitBoxDimensions: {
            width: pI.g.Me + .4,
            height: pI.g.ue + .6
          },
          eyeHeight: pI.g.ue * pI.g.playerEyeToHeightRatio,
          rideHeight: pI.g.ue - .1,
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
        },
        Zombie: {
          ...wI,
          defaultPose: "zombie"
        },
        Skeleton: wI,
        Mummy: {
          ...wI,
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
        },
        "Iron Guardian": gI,
        "Gold Guardian": gI,
        "Diamond Guardian": gI,
        "Moonstone Guardian": gI,
        "Iron Goofy Golem": gI,
        "Gold Goofy Golem": gI,
        "Diamond Goofy Golem": gI,
        "Moonstone Goofy Golem": gI,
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
          wx: .5,
          OpI: !1
        }
      };

    function PI(II) {
      return eI[II]
    }
  },
  43125: (II, JI, iI) => {
    iI.d(JI, {
      c: () => pI
    });
    const pI = {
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
  38382: (II, JI, iI) => {
    iI.d(JI, {
      d: () => rI,
      g: () => pI
    });
    const pI = "skyblockSkills",
      rI = "skills_test_gym"
  },
  67418: (II, JI, iI) => {
    II.exports = iI.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  67427: (II, JI, iI) => {
    II.exports = iI.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  67430: (II, JI, iI) => {
    II.exports = iI.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  67439: (II, JI, iI) => {
    II.exports = iI.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  67447: (II, JI, iI) => {
    II.exports = iI.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  67453: (II, JI, iI) => {
    II.exports = iI.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  67461: (II, JI, iI) => {
    II.exports = iI.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  67465: (II, JI, iI) => {
    II.exports = iI.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  67473: (II, JI, iI) => {
    II.exports = iI.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  67480: (II, JI, iI) => {
    II.exports = iI.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  67482: (II, JI, iI) => {
    II.exports = iI.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  67484: (II, JI, iI) => {
    II.exports = iI.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  67489: (II, JI, iI) => {
    II.exports = iI.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  67496: (II, JI, iI) => {
    II.exports = iI.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);