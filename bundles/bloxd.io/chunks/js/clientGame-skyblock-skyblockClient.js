export const id = 34;
export const ids = [34, 72];
export const modules = {
  8014: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => aU,
      g: () => zU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(70),
      pU = eU(1527),
      KU = eU(8023),
      TU = eU(2648),
      wU = eU(4340),
      qU = eU(8029),
      uU = eU(1435);
    const AU = new WeakMap;
    let lU = 0;

    function JU(UU) {
      let jU = AU.get(UU);
      return void 0 === jU && (jU = lU++, AU.set(UU, jU)), jU
    }

    function WU(UU) {
      let {
        piece: jU
      } = UU;
      return "space" === jU.kind ? (0, uU.jsx)(uU.Fragment, {
        children: jU.text
      }) : (0, uU.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${jU.delayMs}ms`
        },
        children: (0, uU.jsx)(KU.c, {
          text: "icon" === jU.kind ? `[[${jU.icon}]]` : jU.text
        })
      })
    }

    function aU(UU) {
      let {
        display: jU
      } = UU;
      const {
        selectedLanguage: eU
      } = (0, pU.P)(), nU = (0, OU.useMemo)((() => (0, qU.b)((0, qU.f)(jU).plan.pieces)), [jU, eU.code]);
      return (0, uU.jsxs)("div", {
        className: FU()("Dialogue", {
          DialogueAnimateIn: !1 !== jU.animateIn
        }),
        children: [jU.speakerName && (0, uU.jsx)(TU.c, {
          text: jU.speakerName,
          className: "DialogueSpeaker"
        }), (0, uU.jsx)("p", {
          className: "DialogueLine",
          children: nU.map(((UU, jU) => 1 === UU.length && "space" === UU[0].kind ? UU[0].text : (0, uU.jsx)("span", {
            className: "DialogueGlue",
            children: UU.map(((UU, jU) => (0, uU.jsx)(WU, {
              piece: UU
            }, jU)))
          }, jU)))
        })]
      })
    }
    const zU = (0, OU.memo)((function() {
      const UU = (0, wU.h)("dialogue");
      return (0, uU.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: UU && (0, uU.jsx)(aU, {
          display: UU
        }, JU(UU))
      })
    }))
  },
  8023: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => KU
    });
    var nU = eU(70),
      FU = eU(460),
      OU = eU(2841),
      pU = eU(1435);

    function KU(UU) {
      let {
        text: jU
      } = UU;
      const eU = [];
      let KU = "";
      return (0, FU.sc)(jU).forEach(((UU, jU) => {
        if ("string" === typeof UU || !(0, OU.e)(UU.icon)) return void(KU += "string" === typeof UU ? UU : UU.icon);
        const FU = Math.max(0, KU.trimEnd().search(/\S{1,12}$/));
        eU.push((0, pU.jsxs)(nU.Fragment, {
          children: [KU.slice(0, FU), (0, pU.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [KU.slice(FU), (0, pU.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": UU.icon,
              children: (0, pU.jsx)(OU.c, {
                itemName: UU.icon,
                amount: 0
              })
            })]
          })]
        }, jU)), KU = ""
      })), eU.push(KU), (0, pU.jsx)(pU.Fragment, {
        children: eU
      })
    }
  },
  42143: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU,
      g: () => OU
    });
    const nU = new WeakMap;

    function FU(UU, jU) {
      return nU.set(UU, jU), UU
    }

    function OU(UU) {
      var jU;
      return null !== (jU = nU.get(UU)) && void 0 !== jU ? jU : null
    }
  },
  66781: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU
    });
    class nU {
      constructor(UU, jU, eU) {
        this.Au = UU, this.beforeOpen = jU, this.afterClose = eU, this.open = !1, this.ll = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.ll && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(UU) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(UU)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.ll = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.ll || (this.snapshot = this.buildSnapshot(), this.Au(this.snapshot))
      }
    }
  },
  66421: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      SkyblockEntityFacing: () => KU,
      needsSkyblockEntityFacing: () => pU
    });
    var nU = eU(778),
      FU = eU(4005),
      OU = eU(55668);

    function pU(UU, jU) {
      if (UU.metaInfo === nU.e || "Iron Guardian" === UU.type || "Gold Guardian" === UU.type) return !0;
      if ("Pig" === UU.type) return "sitting" === UU.pose;
      if ("Person" !== UU.meshKind || void 0 === UU.meshOpts) return !1;
      let eU = null === jU || void 0 === jU ? void 0 : jU.get(UU.meshOpts);
      if (void 0 === eU) {
        var OU, pU;
        const nU = (0, FU.k)(UU);
        eU = !1, "pig_napoleon" === (null === nU || void 0 === nU || null === (OU = nU.opts.textures) || void 0 === OU ? void 0 : OU.head) ? eU = !0 : "npc_pig_head" === (null === nU || void 0 === nU || null === (pU = nU.opts.textures) || void 0 === pU ? void 0 : pU.head) && (eU = "sitting" === nU.opts.pose || "sitting"), jU && (jU.size >= 256 && jU.clear(), jU.set(UU.meshOpts, eU))
      }
      return "sitting" === eU ? "sitting" === UU.pose : eU
    }(0, OU.i)("skyblock", ((UU, jU) => {
      jU.setFacingTolerance(pU(UU) ? 0 : null)
    }));
    class KU {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = UU, this.alsoVisit = jU, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = UU => {
          var jU;
          const eU = this.api.getEntityInfo(UU);
          eU && (pU(eU, this.meshFacingCache) && (this.api.setFacingTolerance(UU, 0), this.nextFacing.add(UU)), null === (jU = this.alsoVisit) || void 0 === jU || jU.call(this, UU, eU))
        }
      }
      yu() {
        const {
          api: UU
        } = this, jU = this.nextFacing;
        UU.forEachEntity(this.visit);
        for (const eU of this.facing) jU.has(eU) || UU.setFacingTolerance(eU, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = jU
      }
      dispose() {
        for (const UU of this.facing) this.api.setFacingTolerance(UU, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  67103: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => VK
    });
    var nU = eU(46763);
    const FU = "island";
    var OU = eU(67083);

    function pU(UU, jU, eU) {
      const nU = "local" === jU,
        pU = UU.background,
        TU = jU => pU ? (0, OU.c)(jU[0] - UU.mapOrigin[0], jU[2] - UU.mapOrigin[2], pU.bounds) : [50, 50],
        wU = (UU.insideDungeon ? [] : UU.landmarks).map((UU => {
          var jU, nU;
          return {
            id: UU.id,
            name: eU(UU.visited && UU.nameKey ? null !== (jU = UU.mapLabelKey) && void 0 !== jU ? jU : UU.nameKey : "skyblockGame:mapUnknown"),
            icon: UU.visited && null !== (nU = UU.icon) && void 0 !== nU ? nU : "unknown",
            visited: UU.visited,
            current: !1,
            position: TU(UU.position),
            travelKind: "landmark",
            travelId: UU.id
          }
        })),
        qU = UU.zones.map((jU => {
          var nU;
          return {
            id: jU.id,
            name: eU(jU.visited && jU.nameKey ? jU.nameKey : "skyblockGame:mapUnknown"),
            icon: jU.visited && null !== (nU = jU.icon) && void 0 !== nU ? nU : "unknown",
            visited: jU.visited,
            current: jU.id === UU.zoneId,
            position: jU.position,
            thumbnail: jU.visited ? jU.id : void 0,
            travelKind: "zone",
            travelId: jU.id
          }
        })),
        uU = UU.insideDungeon || !pU ? [] : UU.portals.map((UU => {
          var jU;
          return {
            id: UU.id,
            name: eU(null !== (jU = UU.nameKey) && void 0 !== jU ? jU : "skyblockGame:mapUnknown"),
            icon: UU.visited ? "dungeons" === UU.destination ? "portal_orange" : "portal" : "unknown",
            visited: UU.visited,
            current: !1,
            position: TU(UU.position),
            colour: UU.colour,
            travelKind: "zone",
            travelId: UU.destination
          }
        })),
        AU = nU ? wU : qU,
        lU = AU.filter((UU => UU.visited)).length,
        JU = pU ? (pU.bounds.mapMaxX - pU.bounds.mapMinX) / (pU.bounds.mapMaxZ - pU.bounds.mapMinZ) : 2,
        WU = pU ? JSON.stringify([pU.bounds, UU.mapOrigin]) : "";
      return {
        local: nU,
        points: AU,
        portals: nU ? uU : [],
        progress: AU.length ? eU("skyblockGame:mapDiscovered", {
          current: String(lU),
          total: String(AU.length)
        }) : null,
        percent: AU.length ? 100 * lU / AU.length : 0,
        canTravel: [...AU, ...nU ? uU : []].some((UU => UU.visited && !UU.current)),
        noLandmarks: nU && !UU.insideDungeon && 0 === wU.length,
        background: pU ? {
          imageKey: pU.imageKey,
          fallbackImageKey: UU.zoneId,
          geometryKey: WU,
          label: eU(pU.labelKey),
          colour: pU.backgroundColour,
          ratio: JU
        } : null,
        connections: KU(UU.zones),
        minimap: pU ? {
          imageKey: pU.imageKey,
          fallbackImageKey: UU.zoneId,
          geometryKey: WU,
          label: eU(pU.labelKey),
          colour: pU.backgroundColour,
          caption: eU(UU.zoneId === FU ? "skyblockGame:zoneIsland" : pU.labelKey),
          width: (pU.bounds.mapMaxX - pU.bounds.mapMinX) / pU.minimapSpan * 100 + "%",
          height: (pU.bounds.mapMaxZ - pU.bounds.mapMinZ) / pU.minimapSpan * 100 + "%",
          markers: [...wU, ...uU]
        } : null
      }
    }

    function KU(UU) {
      const jU = new Set;
      return UU.flatMap((eU => eU.connections.flatMap((nU => {
        const FU = UU.find((UU => UU.id === nU)),
          OU = [eU.id, nU].sort().join("|");
        return !FU || jU.has(OU) ? [] : (jU.add(OU), [{
          id: `${eU.id}-${nU}`,
          start: eU.position,
          end: FU.position,
          explored: eU.visited && FU.visited
        }])
      }))))
    }
    var TU = eU(66781);
    class wU extends TU.c {}
    const qU = "skyblockMapView";
    class uU extends wU {
      constructor(UU, jU, eU) {
        let FU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          OU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          pU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(UU, FU, OU), this.requestTravel = jU, this.translate = eU, this.now = pU, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = UU => {
          this.tab = UU, this.feedbackKey = "", this.emit()
        }, this.travel = (UU, jU) => {
          if (!this.map || this.pending || this.ll) return;
          const eU = ("zone" === UU ? this.map.zones : this.map.landmarks).find((UU => UU.id === jU));
          if (eU) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in eU && !eU.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (eU.visited)
              if ("zone" === UU && jU === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const eU = ++this.nextRequestId;
                this.pending = {
                  requestId: eU,
                  expiresAt: this.now() + nU.c
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: UU,
                  mapTravelTargetId: jU,
                  mapTravelRequestId: eU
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
      setTranslator(UU) {
        this.translate = UU, this.emit()
      }
      Gu(UU) {
        var jU;
        if (!this.ll)
          if ("entities" !== UU.kind)
            if ("open" !== UU.kind) {
              var eU, nU;
              if ("snapshot" === UU.kind)(null === (eU = UU.snapshot) || void 0 === eU ? void 0 : eU.zoneId) !== (null === (nU = this.map) || void 0 === nU ? void 0 : nU.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = UU.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === UU.kind) {
                var FU;
                UU.requestId === (null === (FU = this.pending) || void 0 === FU ? void 0 : FU.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (UU.requestId === (null === (jU = this.pending) || void 0 === jU ? void 0 : jU.requestId)) {
                var OU;
                this.pending = null, this.feedbackKey = null !== (OU = UU.errorKey) && void 0 !== OU ? OU : "", null === UU.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = UU.entities
      }
      yu() {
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
          presentation: this.map ? pU(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var AU = eU(474);
    const lU = 67.5 * Math.PI / 180;

    function JU(UU, jU) {
      const eU = Math.abs(UU);
      if (eU > lU || jU.trackHalfWidth <= 0) return null;
      const nU = jU.trackHalfWidth,
        FU = jU.screenHalfWidth / (jU.tanHalfFovX * Math.max(.5, Math.cos(jU.pitch))),
        OU = Math.min(Math.atan(.6 * nU / FU), .75 * lU),
        pU = FU * Math.tan(OU);
      let KU;
      if (eU <= OU) KU = FU * Math.tan(eU);
      else {
        const UU = lU - OU,
          jU = Math.max(0, FU * UU / (Math.cos(OU) ** 2 * (nU - pU)) - 1),
          TU = (eU - OU) / UU;
        KU = pU + (nU - pU) * (1 + jU) * TU / (1 + jU * TU)
      }
      return 50 + Math.sign(UU) * KU * 50 / nU
    }
    class WU {
      constructor(UU, jU) {
        this.map = UU, this.visited = jU, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = jU ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const UU = this.map.getSnapshot().map;
        return !UU || UU.insideDungeon ? [] : UU.landmarks.filter((UU => UU.visited === this.visited)).map((UU => {
          var jU, eU;
          return {
            id: `landmark:${UU.id}`,
            position: UU.position,
            icon: null !== (jU = UU.icon) && void 0 !== jU ? jU : "unknown",
            nameKey: null !== (eU = UU.nameKey) && void 0 !== eU ? eU : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class aU {
      constructor(UU, jU, eU, nU) {
        this.map = UU, this.kind = jU, this.position = eU, this.alive = nU, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = jU, this.range = "enemy" === jU ? 48 : 64, this.limit = 12
      }
      jR(UU) {
        if ("enemy" !== this.kind || this.alive(UU.nn)) return this.position(UU.nn)
      }
      getPoints() {
        const UU = [];
        for (const nU of this.map.getEntities()) {
          if (nU.kind !== this.kind || "enemy" === this.kind && !this.alive(nU.compassEntityId)) continue;
          const FU = this.position(nU.compassEntityId);
          var jU, eU;
          if (FU) UU.push({
            id: `${this.kind}:${nU.compassEntityId}`,
            nn: nU.compassEntityId,
            kind: this.kind,
            icon: null !== (jU = nU.icon) && void 0 !== jU ? jU : nU.npcSkin ? `npc_${nU.npcSkin}` : this.kind,
            displayName: nU.displayName,
            position: FU,
            nameKey: null !== (eU = nU.nameKey) && void 0 !== eU ? eU : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return UU
      }
    }
    class zU {
      constructor(UU) {
        this.map = UU, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const UU = this.map.getSnapshot().map;
        return !UU || UU.insideDungeon ? [] : UU.portals.map((UU => {
          var jU;
          return {
            id: "portal:" + UU.id,
            kind: "portal",
            position: UU.position,
            nameKey: null !== (jU = UU.nameKey) && void 0 !== jU ? jU : "skyblockGame:compassUnvisitedZone",
            icon: UU.visited ? "dungeons" === UU.destination ? "portal_orange" : "portal" : "unknown",
            colour: UU.colour
          }
        }))
      }
    }
    class fU {
      constructor(UU) {
        this.target = UU, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const UU = this.target();
        return UU ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: UU.position,
          nameKey: UU.nameKey
        }] : []
      }
    }

    function tU(UU, jU, eU) {
      let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU.position;
      const FU = nU[0] - jU[0],
        OU = nU[2] - jU[2];
      return {
        ...UU,
        position: nU,
        offset: AU.e.computeShortestRotation(eU, (0, AU.Ab)([FU, 0, OU])),
        distance: Math.hypot(FU, nU[1] - jU[1], OU)
      }
    }
    let HU;

    function DU(UU, jU) {
      var eU;
      return (null === (eU = HU) || void 0 === eU ? void 0 : eU.locale) !== jU && (HU = {
        locale: jU,
        near: new Intl.NumberFormat(jU, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(jU, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (UU < 10 ? HU.near : HU.far).format(UU)
    }
    class RU {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(UU) {
        return this.providers.set(UU.id, UU), this.refreshAt = 0, () => {
          this.providers.get(UU.id) === UU && (this.providers.delete(UU.id), this.refreshAt = 0)
        }
      }
      frame(UU, jU, eU) {
        if (eU >= this.refreshAt) {
          this.refreshAt = eU + 200, this.candidates = [];
          for (const jU of this.providers.values()) {
            if (!jU.enabled) continue;
            const eU = jU.getPoints().map((jU => {
              const eU = jU.position;
              return {
                point: jU,
                distance: Math.hypot(eU[0] - UU[0], eU[1] - UU[1], eU[2] - UU[2])
              }
            })).filter((UU => UU.distance <= jU.range)).sort(((UU, jU) => UU.distance - jU.distance)).slice(0, jU.limit);
            for (const {
                point: UU
              }
              of eU) this.candidates.push({
              provider: jU,
              point: UU
            })
          }
        }
        const nU = [];
        for (const {
            point: FU,
            provider: OU
          }
          of this.candidates) {
          if (!OU.enabled) continue;
          const eU = OU.jR ? OU.jR(FU) : FU.position;
          if (eU) {
            const OU = tU(FU, UU, jU, eU);
            Math.abs(OU.offset) <= lU && nU.push(OU)
          }
        }
        return nU
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var LU = eU(4383),
      SU = eU(70);
    const cU = [{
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
      NU = cU.length;

    function XU(UU) {
      return UU >= NU ? 1 : UU + 1
    }
    const oU = "skyblockQuests",
      EU = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      BU = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function ZU(UU) {
      let jU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const eU = Math.max(0, Math.floor(UU)),
        nU = Math.floor(eU % 1e3 / 100),
        FU = Math.floor(eU / 1e3),
        OU = FU % 60,
        pU = Math.floor(FU / 60),
        KU = pU % 60,
        TU = Math.floor(pU / 60),
        wU = UU => UU < 10 ? `0${UU}` : String(UU),
        qU = jU ? `.${nU}` : "";
      return TU > 0 ? `${TU}:${wU(KU)}:${wU(OU)}${qU}` : `${KU}:${wU(OU)}${qU}`
    }
    const rU = "skyblockDevQuests",
      YU = "none",
      IU = {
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
      GU = "Compressed Messy Stone",
      hU = {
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
      VU = ["Stone", "Diorite", "Andesite", "Granite"],
      yU = new Set(VU),
      iU = (Object.keys(hU), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const gU = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function QU(UU, jU) {
      const eU = Math.floor(5 * UU / (2 * jU + 1));
      return Math.min(4, Math.max(0, eU))
    }
    var CU = eU(811);
    var mU = eU(13402);
    var kU = eU(66385),
      sU = eU(4375),
      bU = eU(22),
      MU = eU(13099);
    const xU = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      vU = 1e3;

    function PU(UU) {
      return Math.max(0, UU)
    }

    function dU(UU) {
      return 1 + .01 * PU(UU)
    }

    function Uj(UU) {
      return 1 + .005 * PU(UU)
    }

    function jj(UU) {
      return 1 + .005 * PU(UU)
    }

    function ej(UU) {
      return .01 * PU(UU)
    }

    function nj(UU) {
      return 150 / (150 + PU(UU))
    }

    function Fj(UU) {
      return 1 + .002 * PU(UU)
    }

    function Oj(UU) {
      return Math.round(10 * UU) / 10
    }

    function pj(UU, jU) {
      switch (UU) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: Oj(100 * (Uj(jU) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: Oj(100 * (dU(jU) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: Oj(100 * (jj(jU) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: Oj(100 * ej(jU))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: Oj(100 * (1 - nj(jU)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: Oj(100 * (Fj(jU) - 1))
          }
      }
    }

    function Kj(UU) {
      return "farming" === UU ? 200 : 100
    }

    function Tj(UU, jU) {
      if (!Number.isSafeInteger(UU) || UU < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const eU = Kj(jU),
        nU = UU => function(UU, jU) {
          return Kj(UU) * jU * (jU + 1) / 2
        }(jU, UU);
      let FU = Math.min(vU, Math.floor((Math.sqrt(8 * UU / eU + 1) - 1) / 2));
      return FU < vU && nU(FU + 1) <= UU ? FU++ : nU(FU) > UU && FU--, {
        totalXp: UU,
        level: FU,
        xpIntoLevel: UU - nU(FU),
        xpForNextLevel: FU === vU ? null : eU * (FU + 1)
      }
    }
    const wj = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function qj(UU) {
      return wj.has(UU)
    }
    const uj = new Set(AU.pb);

    function Aj(UU) {
      return uj.has(UU)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const lj = {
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
      Jj = {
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
      Wj = {
        ...Jj,
        ...Object.fromEntries(Object.entries(iU).map((UU => {
          let [jU, eU] = UU;
          return [jU, 9 * Jj[eU]]
        })))
      },
      aj = {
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
      zj = {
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
    const fj = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      tj = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function Hj(UU) {
      return `rgb(${tj[UU].join(", ")})`
    }

    function Dj(UU, jU, eU) {
      if (!eU) return UU(jU);
      const nU = {};
      for (const [FU, OU] of Object.entries(eU)) nU[FU] = "string" === typeof OU ? OU : UU(OU.translationKey);
      return UU(jU, nU)
    }
    class Rj {
      constructor(UU, jU) {
        this.now = UU, this.getJournal = jU, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(UU) {
        const jU = Lj(UU);
        if (jU) this.pending.push(UU);
        else {
          const jU = this.pending.findIndex(Lj);
          this.pending.splice(-1 === jU ? this.pending.length : jU, 0, UU)
        }
        return (null === this.current || null !== this.followUp && !jU) && (this.advance(), !0)
      }
      setHeld(UU) {
        return this.held = UU, !UU && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      yu() {
        const UU = this.getJournal(),
          jU = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === jU ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === jU || void 0 === jU ? void 0 : jU.kind) && UU && UU.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === jU || void 0 === jU ? void 0 : jU.kind)) {
          const UU = this.findFollowUp(this.current);
          if ("step" !== (null === UU || void 0 === UU ? void 0 : UU.kind) || UU.questId !== jU.questId || UU.step.id !== jU.step.id) return this.showFollowUp(UU, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(UU, jU, eU) {
        var nU, FU, OU, pU;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, UU, eU);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, UU);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, UU, jU);
        const {
          questCompletionKind: KU,
          questCompletionNameKey: TU
        } = this.current, wU = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, qU = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, uU = "step" === (null === (nU = this.followUp) || void 0 === nU ? void 0 : nU.kind) ? this.followUp : null, AU = "explore" === (null === (FU = this.followUp) || void 0 === FU ? void 0 : FU.kind);
        let lU;
        return lU = AU ? UU("skyblockGame:questExploreTitle") : null !== uU ? "quest" === KU ? UU("skyblockGame:questNextQuestTitle", {
          quest: UU(uU.questNameKey)
        }) : UU("skyblockGame:questNextStepTitle") : UU("started" === KU ? "skyblockGame:questStartedTitle" : "quest" === KU ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? KU : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: lU,
          name: AU ? jU("skyblockGame:questExploreName") : null !== uU ? Dj(jU, uU.step.nameKey, uU.step.nameParams) : Dj(jU, TU, wU),
          description: AU ? jU("skyblockGame:questExploreDescription") : null === uU ? null : Dj(jU, uU.step.descriptionKey, uU.step.descriptionParams),
          reward: null === this.followUp && qU > 0 ? jU("skyblockGame:questCoinRewardSuffix", {
            amount: qU.toLocaleString(eU)
          }) : null,
          iconItem: null !== (OU = null === uU || void 0 === uU ? void 0 : uU.step.questIconItem) && void 0 !== OU ? OU : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== uU && (null === (pU = this.getJournal()) || void 0 === pU ? void 0 : pU.trackedQuestId) === uU.questId ? uU.step.nameKey : null
        }
      }
      getSkillLevelView(UU, jU, eU) {
        let {
          skill: nU,
          beforeLevel: FU,
          level: OU
        } = UU;
        const pU = pj(nU, FU),
          KU = pj(nU, OU);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: jU(`skyblockGame:${nU}`),
          name: jU("skyblockGame:skillLevelUp", {
            to: OU.toLocaleString(eU)
          }),
          description: pU.percent === KU.percent ? null : jU(`${KU.translationKey}Change`, {
            before: pU.percent.toLocaleString(eU),
            after: KU.percent.toLocaleString(eU)
          }),
          reward: null,
          iconItem: fj[nU],
          accent: Hj(nU),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(UU, jU) {
        let {
          landmarkNameKey: eU
        } = UU;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: jU("skyblockGame:landmarkDiscovered"),
          name: jU(eU),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(UU, jU, eU) {
        let {
          titleKey: nU,
          textKey: FU,
          params: OU = {},
          nameKeys: pU = {},
          iconItem: KU = null
        } = UU;
        const TU = {
          ...OU
        };
        for (const [wU, qU] of Object.entries(pU)) TU[wU] = jU(qU);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: jU(nU),
          name: eU(FU, TU),
          description: null,
          reward: null,
          iconItem: KU,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var UU;
        if (null !== this.followUp) return 5600;
        switch (null === (UU = this.current) || void 0 === UU ? void 0 : UU.questCompletionKind) {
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
      showFollowUp(UU, jU) {
        null === UU || this.held ? this.advance() : (this.followUp = UU, this.token++, this.shownAt = this.now(), this.expiresAt = null !== jU && void 0 !== jU ? jU : this.shownAt + this.durationMs())
      }
      findFollowUp(UU) {
        var jU;
        const eU = this.getJournal();
        if (!eU || this.hasPendingQuestPopup() || Lj(UU)) return null;
        const nU = "started" === UU.questCompletionKind ? eU.active.some((jU => jU.id === UU.questCompletionQuestId)) : "quest" === UU.questCompletionKind ? eU.completed.some((jU => jU.id === UU.questCompletionQuestId)) : [...eU.active, ...eU.completed].some((jU => jU.id === UU.questCompletionQuestId && jU.subquests.some((jU => jU.id === UU.questCompletionStepId && "completed" === jU.status))));
        if (!nU) return null;
        if ("quest" === UU.questCompletionKind && 0 === eU.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const FU = eU.active.find((UU => UU.id === eU.trackedQuestId)),
          OU = null !== (jU = null === FU || void 0 === FU ? void 0 : FU.subquests.find((UU => "ready" === UU.status))) && void 0 !== jU ? jU : null === FU || void 0 === FU ? void 0 : FU.subquests.find((UU => "active" === UU.status));
        return OU ? {
          kind: "step",
          questId: FU.id,
          questNameKey: FU.nameKey,
          step: OU
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((UU => !Lj(UU)))
      }
      advance() {
        var UU;
        this.current = this.held ? null : null !== (UU = this.pending.shift()) && void 0 !== UU ? UU : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function Lj(UU) {
      return Sj(UU.questCompletionKind)
    }

    function Sj(UU) {
      return "skillLevel" === UU || "landmark" === UU || "npcNote" === UU
    }
    var cj = eU(66822),
      Nj = eU(66877),
      Xj = eU(66601),
      oj = eU(4023);
    const Ej = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function Bj(UU) {
      const jU = new oj.g(UU);
      return {
        radius: 45,
        squareness: 3,
        wobbles: Ej.map((UU => {
          let {
            lobes: eU,
            amount: nU
          } = UU;
          return {
            lobes: eU[Math.floor(jU.next() * eU.length)],
            amount: nU[0] + jU.next() * (nU[1] - nU[0]),
            phase: 2 * jU.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function Zj(UU) {
      let {
        radius: jU,
        squareness: eU,
        wobbles: nU,
        samples: FU
      } = UU;
      const OU = [];
      for (let pU = 0; pU < FU; pU++) {
        const UU = 2 * Math.PI * pU / FU,
          KU = Math.cos(UU),
          TU = Math.sin(UU),
          wU = jU * (Math.abs(KU) ** eU + Math.abs(TU) ** eU) ** (-1 / eU) * nU.reduce(((jU, eU) => {
            let {
              lobes: nU,
              amount: FU,
              phase: OU
            } = eU;
            return jU + FU * Math.sin(nU * UU + OU)
          }), 1);
        OU.push(`${(50+wU*KU).toFixed(2)} ${(50+wU*TU).toFixed(2)}`)
      }
      return `M${OU.join("L")}Z`
    }
    var rj = eU(4880);
    const Yj = ".InGameHeaderContainer, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class Ij {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.ll = !1, this.mountCompass = UU => {
          var jU;
          if (null === (jU = this.stopLayout) || void 0 === jU || jU.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !UU || this.ll) return;
          const eU = UU.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: UU,
            track: eU,
            label: UU.querySelector(".SkyblockCompassLabel")
          }, eU.replaceChildren();
          for (let FU = 0; FU < 4; FU++) {
            const UU = document.createElement("span");
            UU.className = "SkyblockCompassCardinal", eU.appendChild(UU), this.cardinals.push(UU)
          }
          const nU = (0, Xj.e)(Yj, [UU], this.layout);
          this.stopLayout = () => {
            nU(), eU.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = UU => {
          this.terrain = this.ll ? null : UU, this.render(this.frame)
        }, this.mountMinimapSearchArea = UU => {
          this.mountSearchArea("minimap", UU)
        }, this.mountMapSearchArea = UU => {
          this.mountSearchArea("map", UU)
        }, this.mountPlayer = UU => {
          this.player = this.ll ? null : UU, this.render(this.frame)
        }, this.mountWaypoint = UU => {
          var jU, eU;
          if (null === (jU = this.stopWaypoint) || void 0 === jU || jU.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !UU || this.ll) return;
          const nU = UU.querySelector(".SkyblockQuestWaypointMarker");
          nU.replaceChildren((0, Nj.e)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: UU,
            marker: nU,
            clip: UU.querySelector(".SkyblockQuestWaypointTextClip"),
            text: UU.querySelector(".SkyblockQuestWaypointText"),
            label: UU.querySelector(".SkyblockQuestWaypointLabel"),
            distance: UU.querySelector(".SkyblockQuestWaypointDistance"),
            hint: UU.querySelector(".SkyblockQuestWaypointHint")
          };
          const FU = () => {
              this.waypointMarkerSize = {
                width: nU.offsetWidth,
                height: nU.offsetHeight
              }, this.waypointInset = {
                x: nU.offsetWidth / 2 + 8,
                top: nU.offsetHeight + 8,
                bottom: 8
              }
            },
            OU = new ResizeObserver((() => {
              FU(), this.render(this.frame)
            }));
          OU.observe(nU, {
            box: "border-box"
          });
          const pU = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", pU), null === (eU = window.visualViewport) || void 0 === eU || eU.addEventListener("resize", pU), this.stopWaypoint = () => {
            var UU;
            OU.disconnect(), window.removeEventListener("resize", pU), null === (UU = window.visualViewport) || void 0 === UU || UU.removeEventListener("resize", pU)
          }, pU(), FU(), this.render(this.frame)
        }, this.mountWaypointOrigin = UU => {
          var jU;
          if (null === (jU = this.stopWaypointOrigin) || void 0 === jU || jU.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = UU && !this.ll ? Number(UU.dataset.notificationToken) : null, UU && !this.ll && !(0, rj.b)()) {
            const jU = {
              nameKey: UU.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = jU;
            const eU = () => {
                const eU = UU.getBoundingClientRect();
                jU.x = (eU.left + eU.width / 2) / window.innerWidth * 100, jU.y = (eU.top + eU.height / 2) / window.innerHeight * 100
              },
              nU = new ResizeObserver(eU);
            nU.observe(UU.parentElement), nU.observe(UU), window.addEventListener("resize", eU), this.stopWaypointOrigin = () => {
              nU.disconnect(), window.removeEventListener("resize", eU)
            }, eU()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const UU = this.compass.root,
            jU = getComputedStyle(UU),
            eU = getComputedStyle(document.documentElement),
            nU = parseFloat(eU.fontSize),
            FU = parseFloat(jU.getPropertyValue("--compass-icon-size")) * nU,
            OU = "1" === jU.getPropertyValue("--compass-fit-top").trim(),
            pU = OU ? 1 : 8,
            KU = Array.from(document.querySelectorAll(Yj), (UU => {
              var jU;
              return (null !== (jU = UU.querySelector(".MiddleTextTop")) && void 0 !== jU ? jU : UU).getBoundingClientRect()
            })).filter((UU => UU.width > 0 && UU.height > 0));
          let TU = (parseFloat(eU.getPropertyValue("--notchTop")) || 0) + pU,
            wU = "";
          if (OU) {
            const jU = window.innerWidth / 2,
              eU = UU.getBoundingClientRect().height,
              OU = [TU, ...KU.map((UU => Math.max(TU, UU.bottom + pU)))].sort(((UU, jU) => UU - jU));
            for (const UU of OU) {
              let OU = jU - 8;
              for (const nU of KU) nU.bottom + pU <= UU || nU.top >= UU + eU + pU || (OU = Math.min(OU, nU.right <= jU ? jU - nU.right - 8 : nU.left - jU - 8));
              const qU = 2 * OU - FU;
              if (qU >= 16 * nU) {
                wU = `${qU}px`, TU = UU;
                break
              }
            }
          }
          UU.style.maxWidth !== wU && (UU.style.maxWidth = wU);
          const qU = UU.getBoundingClientRect(),
            uU = this.compassSize.trackHalfWidth;
          if (qU.width > 0) {
            const UU = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: UU.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * FU / UU.width
          }
          if (!wU)
            for (const AU of KU) AU.right > qU.left - 8 && AU.left < qU.right + 8 && (TU = Math.max(TU, AU.bottom + pU));
          UU.style.top = `${TU}px`, this.compassSize.trackHalfWidth !== uU && this.render(this.frame)
        }
      }
      mountSearchArea(UU, jU) {
        this.searchAreas[UU] = this.ll ? null : jU, this.render(this.frame)
      }
      render(UU) {
        if (this.ll) return;
        if (this.frame = UU, this.compass && (Gj(this.compass.root, !UU), UU)) {
          const jU = this.compassSize.trackHalfWidth / 50;
          UU.compass.cardinals.forEach(((UU, eU) => {
            const nU = this.cardinals[eU];
            nU.textContent !== UU.name && (nU.textContent = UU.name), Gj(nU, UU.hidden), nU.style.translate = UU.left * jU + "px"
          }));
          const eU = new Set;
          UU.compass.markers.forEach(((nU, FU) => {
            var OU;
            eU.add(nU.id);
            let pU = this.markers.get(nU.id);
            pU || (pU = document.createElement("span"), pU.className = "SkyblockCompassMarker", this.markers.set(nU.id, pU), this.compass.track.appendChild(pU)), pU.dataset.icon !== nU.icon && (pU.dataset.icon = nU.icon, pU.replaceChildren((0, Nj.e)(nU.icon))), pU.style.color = null !== (OU = nU.colour) && void 0 !== OU ? OU : "", pU.style.translate = nU.left * jU + "px", pU.style.zIndex = String(UU.compass.markers.length - FU), pU.title !== nU.name && (pU.title = nU.name)
          }));
          for (const [UU, nU] of this.markers) eU.has(UU) || (nU.remove(), this.markers.delete(UU));
          this.compass.label.textContent !== UU.compass.label && (this.compass.label.textContent = UU.compass.label)
        }
        this.terrain && (Gj(this.terrain, !(null !== UU && void 0 !== UU && UU.minimap)), null !== UU && void 0 !== UU && UU.minimap && (this.terrain.style.transform = UU.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", UU.minimap.iconRotation)));
        const jU = null === UU || void 0 === UU ? void 0 : UU.searchArea;
        for (const eU of [this.searchAreas.minimap, this.searchAreas.map])
          if (eU && (Gj(eU, !jU), jU)) {
            if (this.searchAreaPath.seed !== jU.shapeSeed && (this.searchAreaPath = {
                seed: jU.shapeSeed,
                d: Zj(Bj(jU.shapeSeed))
              }), eU.dataset.shapeSeed !== jU.shapeSeed) {
              eU.dataset.shapeSeed = jU.shapeSeed;
              for (const UU of eU.querySelectorAll("path")) UU.setAttribute("d", this.searchAreaPath.d)
            }
            eU.style.left = `${jU.left}%`, eU.style.top = `${jU.top}%`, eU.style.width = `${jU.width}%`, eU.style.height = `${jU.height}%`
          } if (this.player && (Gj(this.player, !(null !== UU && void 0 !== UU && UU.player) || UU.player.hidden), null !== UU && void 0 !== UU && UU.player && (this.player.style.left = `${UU.player.left}%`, this.player.style.top = `${UU.player.top}%`, this.player.style.setProperty("--map-player-rotation", UU.player.rotation))), this.waypoint) {
          const {
            root: jU,
            marker: eU,
            clip: nU,
            text: FU,
            label: OU,
            distance: pU,
            hint: KU
          } = this.waypoint, TU = !(null !== UU && void 0 !== UU && UU.waypoint) || null !== UU.waypoint.popupToken && UU.waypoint.popupToken !== this.waypointOriginToken;
          Gj(jU, TU);
          let wU = 1;
          const qU = this.waypointLaunch;
          if (!TU && qU && UU.waypoint.nameKey === qU.nameKey) {
            const UU = performance.now();
            qU.startedAt ??= UU, wU = Math.min(1, Math.max(0, (UU - qU.startedAt - 450) / 1e3)), eU.style.opacity = String(Math.min(1, (UU - qU.startedAt) / 150)), 1 === wU && (this.waypointLaunch = null)
          } else eU.style.opacity = "", qU && null !== qU.startedAt && (this.waypointLaunch = null);
          if (jU.classList.toggle("Launching", wU < 1), null !== UU && void 0 !== UU && UU.waypoint) {
            const jU = this.waypointInset,
              TU = "quest_talk" === UU.waypoint.markerIcon ? function(UU, jU, eU) {
                if (!UU.text || null === UU.blockHeight || 0 === UU.nearness) return UU;
                const nU = UU.blockHeight / 100 * eU.height,
                  FU = -UU.nearness * (hj * nU + jU.width / 2),
                  OU = UU.nearness * (Vj * nU + jU.height / 2);
                return {
                  ...UU,
                  text: {
                    x: UU.text.x + FU / eU.width * 100,
                    y: UU.text.y + OU / eU.height * 100
                  }
                }
              }(UU.waypoint, this.waypointMarkerSize, this.viewport) : UU.waypoint,
              uU = (0, cj.b)(TU, jU, this.viewport),
              AU = wU * wU * (3 - 2 * wU),
              lU = wU < 1 ? qU.x + (uU.x - qU.x) * AU : uU.x,
              JU = wU < 1 ? qU.y + (uU.y - qU.y) * AU : uU.y;
            eU.style.translate = `${lU}vw ${JU}vh`, nU.style.clipPath = `inset(${jU.top}px ${jU.x}px ${jU.bottom}px)`, Gj(FU, wU < 1 || !UU.waypoint.text), FU.style.opacity = String(1 - UU.waypoint.nearness), UU.waypoint.text && (FU.style.translate = `${UU.waypoint.text.x}vw ${UU.waypoint.text.y}vh`), OU.textContent !== UU.waypoint.name && (OU.textContent = UU.waypoint.name), this.markerIcon !== UU.waypoint.markerIcon && (this.markerIcon = UU.waypoint.markerIcon, eU.replaceChildren((0, Nj.e)(this.markerIcon))), pU.textContent !== UU.waypoint.distance && (pU.textContent = UU.waypoint.distance), Gj(KU, null === UU.waypoint.hint), null !== UU.waypoint.hint && KU.textContent !== UU.waypoint.hint && (KU.textContent = UU.waypoint.hint)
          }
        }
      }
      dispose() {
        var UU, jU;
        this.mountWaypointOrigin(null), this.render(null), null === (UU = this.stopLayout) || void 0 === UU || UU.call(this), this.stopLayout = null, null === (jU = this.stopWaypoint) || void 0 === jU || jU.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.ll = !0
      }
    }

    function Gj(UU, jU) {
      UU.hidden !== jU && (UU.hidden = jU)
    }
    const hj = .55,
      Vj = .6;
    var yj = eU(67076);
    const ij = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class gj {
      constructor(UU, jU, eU, nU) {
        this.map = UU, this.quests = jU, this.compass = eU, this.display = new Ij, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.ll = !1, this.snapshot = null, this.texts = new Map, this.translate = nU
      }
      setTranslator(UU, jU) {
        this.translate = UU, this.locale = jU, this.metresFormat = new Intl.NumberFormat(jU), this.texts.clear()
      }
      translateCached(UU, jU) {
        const eU = void 0 === jU ? UU : `${UU} ${jU}`;
        let nU = this.texts.get(eU);
        return void 0 === nU && (this.texts.size >= 500 && this.texts.clear(), nU = this.translate(UU, void 0 === jU ? void 0 : {
          distance: jU
        }), this.texts.set(eU, nU)), nU
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(UU, jU, eU) {
        if (this.ll) return;
        if (!UU) return this.snapshot = null, void this.display.render(null);
        const nU = this.map.getSnapshot().map,
          FU = eU.cameraHeading,
          pU = {
            ...this.display.compassSize,
            tanHalfFovX: eU.tanHalfFovX,
            pitch: eU.cameraPitch
          },
          KU = [];
        if (nU)
          for (const OU of this.compass.frame(UU, FU, jU)) {
            const UU = JU(OU.offset, pU);
            null !== UU && KU.push({
              ...OU,
              left: UU
            })
          }
        const TU = function(UU, jU) {
            const eU = [],
              nU = UU => "quest" === UU.kind ? UU.distance - 1 : UU.distance,
              FU = [...UU].sort(((UU, jU) => nU(UU) - nU(jU) || UU.id.localeCompare(jU.id)));
            for (const OU of FU) {
              let UU = !1;
              if ("quest" !== OU.kind)
                for (const nU of eU)
                  if (Math.abs(nU.left - OU.left) < jU) {
                    UU = !0;
                    break
                  } UU || eU.push(OU)
            }
            return eU
          }(KU, this.display.compassSpacing),
          wU = function(UU) {
            let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              eU = null;
            for (const nU of UU) Math.abs(nU.offset) <= jU && (!eU || nU.distance < eU.distance || nU.distance === eU.distance && Math.abs(nU.offset) < Math.abs(eU.offset)) && (eU = nU);
            return eU
          }(TU),
          qU = UU => {
            var jU;
            return null !== (jU = UU.displayName) && void 0 !== jU ? jU : this.translateCached(UU.nameKey)
          },
          uU = {
            compass: {
              markers: TU.map((UU => ({
                id: UU.id,
                icon: UU.icon,
                colour: UU.colour,
                name: qU(UU),
                left: UU.left
              }))),
              cardinals: yj.c.map((UU => {
                let {
                  name: jU,
                  bearing: eU
                } = UU;
                const nU = JU(AU.e.computeShortestRotation(FU, eU), pU);
                return {
                  name: jU,
                  left: null !== nU && void 0 !== nU ? nU : 0,
                  hidden: null === nU
                }
              })),
              label: wU ? `${qU(wU)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",DU(wU.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== nU && void 0 !== nU && nU.background) {
          const jU = UU[0] - nU.mapOrigin[0],
            eU = UU[2] - nU.mapOrigin[2],
            {
              rotation: pU,
              transform: KU
            } = (0, OU.g)(jU, eU, FU, nU.background.bounds);
          uU.minimap = {
            transform: KU,
            iconRotation: -pU + "rad"
          };
          const [TU, wU] = (0, OU.c)(jU, eU, nU.background.bounds);
          uU.player = {
            left: TU,
            top: wU,
            hidden: TU < 0 || wU < 0 || TU > 100 || wU > 100,
            rotation: -pU + "rad"
          }
        }
        const {
          waypoint: lU
        } = this.quests.getSnapshot();
        if ("search" === (null === lU || void 0 === lU ? void 0 : lU.questMarkerIcon) && null !== nU && void 0 !== nU && nU.background) {
          const {
            bounds: UU
          } = nU.background, [jU, eU] = (0, OU.c)(lU.position[0] - nU.mapOrigin[0], lU.position[2] - nU.mapOrigin[2], UU);
          uU.searchArea = {
            left: jU,
            top: eU,
            width: 6400 / (UU.mapMaxX - UU.mapMinX),
            height: 6400 / (UU.mapMaxZ - UU.mapMinZ),
            shapeSeed: lU.nameKey
          }
        }
        const WU = this.quests.getNotificationSnapshot(),
          aU = "completion" === (null === WU || void 0 === WU ? void 0 : WU.phase) && !Sj(WU.kind);
        if (lU && !aU) {
          const jU = Math.hypot(...lU.position.map(((jU, eU) => jU - UU[eU]))),
            nU = Math.round(jU),
            FU = "talk" === lU.questMarkerIcon ? Math.min(1, Math.max(0, (10 - jU) / 5)) : 0,
            OU = eU.projectWorldPosToViewport(lU.position),
            pU = OU && eU.projectWorldPosToViewport([lU.position[0], lU.position[1] - 1, lU.position[2]]);
          uU.waypoint = {
            ...eU.projectWorldPosToScreenPos(lU.position),
            text: OU,
            nearness: FU * FU * (3 - 2 * FU),
            blockHeight: OU && pU ? pU.y - OU.y : null,
            name: this.translateCached(lU.nameKey),
            nameKey: lU.nameKey,
            markerIcon: lU.questMarkerIcon ? ij[lU.questMarkerIcon] : "quest",
            popupToken: (null === WU || void 0 === WU ? void 0 : WU.waypointNameKey) === lU.nameKey ? WU.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(nU)),
            hint: "search" === lU.questMarkerIcon && Math.hypot(lU.position[0] - UU[0], lU.position[2] - UU[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = uU, this.display.render(uU)
      }
      dispose() {
        this.ll = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const Qj = "skyblockSkillsView";
    class Cj extends wU {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          eU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU => UU,
          nU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          FU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : UU => UU;
        super(UU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = jU, this.translate = eU, this.locale = nU, this.itemName = FU, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = UU => {
          this.selected = UU, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(UU, jU, eU) {
        this.translate = UU, jU !== this.locale && (this.numberFormat = new Intl.NumberFormat(jU)), this.locale = jU, this.itemName = eU, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(UU) {
        let jU = this.skillText.get(UU);
        return jU || (jU = {
          label: this.translate(`skyblockGame:${UU}`),
          description: this.translate(`skyblockGame:${UU}Description`)
        }, this.skillText.set(UU, jU)), jU
      }
      sources(UU) {
        if ("mining" === UU || "fishing" === UU) return this.buildSources(UU);
        let jU = this.sourceText.get(UU);
        return jU || (jU = this.buildSources(UU), this.sourceText.set(UU, jU)), jU
      }
      buildSources(UU) {
        const jU = this.translate;
        return "exploration" === UU ? [jU("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), jU("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === UU ? [jU("skyblockGame:logSource", {
          xp: this.number(lj["Maple Log"])
        })] : "combat" === UU ? [jU("skyblockGame:creatureKillSource"), jU("skyblockGame:noEnvironmentalXp")] : "farming" === UU ? [jU("skyblockGame:cropSource", {
          xp: this.number(aj["Wheat|FreshlyGrown"])
        }), jU("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), jU("skyblockGame:noYoungCropXp")] : Object.entries("mining" === UU ? Wj : zj).map((UU => {
          let [eU, nU] = UU;
          return jU("skyblockGame:itemXpSource", {
            item: this.itemName(eU),
            xp: this.number(nU)
          })
        }))
      }
      number(UU) {
        return this.numberFormat.format(UU)
      }
      benefit(UU, jU) {
        const eU = pj(UU, jU);
        return this.translate(eU.translationKey, {
          bonus: this.number(eU.percent)
        })
      }
      Gu(UU) {
        if (!this.ll) {
          if ("snapshot" === UU.kind) this.progress = UU.progress, this.pending.clear(), this.recent = null;
          else if ("award" === UU.kind && this.progress) {
            const {
              award: jU
            } = UU;
            this.progress = {
              ...this.progress,
              [jU.skill]: jU.after
            };
            for (const [UU, nU] of this.pending) nU.skill === jU.skill && this.pending.delete(UU);
            const eU = jU.after.level > jU.before.level;
            this.recordGain(jU.skill, jU.amount, eU ? ++this.nextLevelUpToken : null), eU && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: jU.skill,
              beforeLevel: jU.before.level,
              level: jU.after.level
            })
          } else {
            if ("rejectBlock" === UU.kind) return void this.rejectBlock(UU.position);
            if ("open" === UU.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(UU, jU, eU) {
        if (!this.progress || this.ll || eU) return;
        const nU = function(UU, jU) {
          const eU = UU.split("|")[0];
          return "Air" === jU || jU === `Barkless ${UU}` ? Object.hasOwn(lj, eU) ? {
            skill: "foraging",
            amount: lj[eU]
          } : "Air" !== jU ? null : Object.hasOwn(Wj, UU) ? {
            skill: "mining",
            amount: Wj[UU]
          } : qj(UU) ? {
            skill: "farming",
            amount: 10
          } : Aj(UU) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(aj, UU) ? {
            skill: "farming",
            amount: aj[UU]
          } : Object.hasOwn(hU, UU) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(jU, "Air");
        if (!nU) return;
        const FU = UU.join(",");
        if (this.pending.has(FU)) return;
        const OU = this.predictedProgress(nU.skill).totalXp + nU.amount;
        Number.isSafeInteger(OU) && (this.pending.set(FU, {
          ...nU,
          expires: this.now() + 2e3
        }), this.recordGain(nU.skill, 0), this.emit())
      }
      rejectBlock(UU) {
        this.pending.delete(UU.join(",")) && this.emit()
      }
      yu() {
        if (this.ll) return;
        let UU = !1;
        for (const [jU, eU] of this.pending) eU.expires <= this.now() && (this.pending.delete(jU), UU = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, UU = !0), UU && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(UU, jU) {
        var eU, nU;
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const OU = (null === (eU = this.recent) || void 0 === eU ? void 0 : eU.skill) === UU && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          pU = (null === (nU = this.recent) || void 0 === nU ? void 0 : nU.skill) === UU && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: UU,
          confirmed: OU + jU,
          expires: this.now() + 3e3,
          levelUpToken: null !== FU && void 0 !== FU ? FU : pU
        }
      }
      pendingXp(UU) {
        let jU = 0;
        for (const eU of this.pending.values()) eU.skill === UU && (jU += eU.amount);
        return jU
      }
      predictedProgress(UU) {
        const jU = this.progress[UU],
          eU = this.pendingXp(UU);
        return eU ? Tj(jU.totalXp + eU, UU) : jU
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var UU, jU, eU;
        const nU = this.progress ? xU.map((UU => {
            const jU = this.predictedProgress(UU);
            return {
              ...this.text(UU),
              icon: fj[UU],
              benefit: this.benefit(UU, jU.level),
              sources: this.sources(UU),
              id: UU,
              selected: UU === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(jU.level)
              }),
              xp: null === jU.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(jU.xpIntoLevel),
                target: this.number(jU.xpForNextLevel)
              }),
              percent: null === jU.xpForNextLevel ? 100 : Math.min(100, jU.xpIntoLevel / jU.xpForNextLevel * 100)
            }
          })) : [],
          FU = nU.find((UU => {
            var jU;
            return UU.id === (null === (jU = this.recent) || void 0 === jU ? void 0 : jU.skill)
          })),
          OU = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: nU,
          detail: null !== (UU = nU.find((UU => UU.selected))) && void 0 !== UU ? UU : null,
          overallLevel: this.progress ? xU.reduce(((UU, jU) => UU + this.predictedProgress(jU).level), 0) : null,
          hud: FU && OU > 0 ? {
            skill: FU,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(OU)
            }),
            levelUpToken: null !== (jU = null === (eU = this.recent) || void 0 === eU ? void 0 : eU.levelUpToken) && void 0 !== jU ? jU : null,
            colour: Hj(FU.id)
          } : null
        }
      }
    }
    const mj = Math.max(1600, 600, 950) + 400,
      kj = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      sj = "skyblockQuestsView",
      bj = "skyblockQuestNotificationView";
    class Mj extends wU {
      constructor(UU, jU, eU) {
        let FU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          OU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          pU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          KU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(UU, FU, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = jU, this.translate = eU, this.now = OU, this.locale = pU, this.publishNotification = KU, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var UU, jU;
          this.selected = null !== (UU = null === (jU = this.authoritative) || void 0 === jU ? void 0 : jU.trackedQuestId) && void 0 !== UU ? UU : null, this.show()
        }, this.select = UU => {
          this.selected = UU, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const UU = this.snapshot.detail;
          !this.ll && null !== UU && void 0 !== UU && UU.canTrack && (this.trackReplyDeadline = this.now() + nU.c, this.requestTracking(UU.id), this.emit())
        }, this.viewDialogue = () => {
          const UU = this.snapshot.detail;
          var jU;
          UU && (null === (jU = this.onViewDialogue) || void 0 === jU || jU.call(this, UU.id))
        }, this.notifications = new Rj(OU, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var UU, jU;
        return null !== (UU = null === (jU = this.authoritative) || void 0 === jU ? void 0 : jU.trackedQuestId) && void 0 !== UU ? UU : null
      }
      notify(UU) {
        !this.ll && this.notifications.enqueue(UU) && this.emitNotification()
      }
      setNotificationsHeld(UU) {
        (this.notifications.setHeld(UU) || UU) && this.emitNotification()
      }
      yu() {
        var UU, jU;
        if (this.ll) return;
        this.notifications.yu() && this.emitNotification();
        let eU = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, eU = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, eU = !0);
        const nU = xj(this.authoritative);
        null !== nU && void 0 !== nU && null !== (UU = nU.questClock) && void 0 !== UU && UU.running && this.clockText(nU) !== (null === (jU = this.snapshot.tracked) || void 0 === jU ? void 0 : jU.clock) && (eU = !0), eU && this.emit()
      }
      setTranslator(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = UU, this.locale = jU, this.emitNotification(), this.emit()
      }
      Gu(UU) {
        if (!this.ll)
          if ("completion" === UU.kind) this.notify(UU.questCompletion);
          else if ("landmark" === UU.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: UU.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === UU.kind) {
          var jU, eU, nU;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: UU.npcNoteTitleKey,
            textKey: UU.npcNoteTextKey,
            params: null !== (jU = UU.npcNoteParams) && void 0 !== jU ? jU : {},
            nameKeys: null !== (eU = UU.npcNoteNameKeys) && void 0 !== eU ? eU : {},
            iconItem: null !== (nU = UU.npcNoteIconItem) && void 0 !== nU ? nU : null
          })
        } else if ("open" === UU.kind) this.show();
        else if ("guidance" === UU.kind) this.waypoint = UU.waypoint, this.compassTarget = UU.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === UU.kind) {
          this.authoritative = UU.snapshot, this.notifications.yu() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const jU = this.trackedStepPulse;
          this.updateTrackedStepPulse(UU.snapshot), this.emit(), this.trackedStepPulse > jU && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.ll || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var UU;
        return null !== (UU = this.translateWithIcons) && void 0 !== UU ? UU : this.translate
      }
      clockText(UU) {
        const jU = UU.questClock;
        if (!jU) return null;
        const eU = jU.elapsedMs + (jU.running ? this.now() - this.receivedAt : 0);
        return void 0 === jU.countdownFromMs ? ZU(eU, !1) : ZU(1e3 * Math.ceil(Math.max(0, jU.countdownFromMs - eU) / 1e3), !1)
      }
      updateTrackedStepPulse(UU) {
        var jU, eU, nU;
        const FU = xj(UU);
        if (!FU) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const OU = UU => FU.subquests.filter((jU => UU(jU.status))).map((UU => UU.id)),
          pU = OU((UU => "completed" === UU || "skipped" === UU)),
          KU = OU((UU => "locked" !== UU)),
          TU = (null === (jU = this.trackedSteps) || void 0 === jU ? void 0 : jU.questId) === FU.id && FU.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (TU) {
          const UU = pU.filter((UU => !TU.finished.has(UU))),
            jU = OU((UU => "active" === UU || "ready" === UU)).filter((UU => !TU.unlocked.has(UU)));
          UU.length > 0 && this.trackedStepPulse++, (UU.length > 0 || jU.length > 0) && (this.trackedChange = {
            finished: new Set(UU),
            unlocked: new Set(jU),
            expiresAt: this.now() + mj
          })
        } else {
          var wU;
          this.trackedStepPulse = (null === (wU = this.trackedSteps) || void 0 === wU ? void 0 : wU.questId) === FU.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: FU.id,
          progress: FU.progress,
          finished: new Set([...null !== (eU = null === TU || void 0 === TU ? void 0 : TU.finished) && void 0 !== eU ? eU : [], ...pU]),
          unlocked: new Set([...null !== (nU = null === TU || void 0 === TU ? void 0 : TU.unlocked) && void 0 !== nU ? nU : [], ...KU])
        }
      }
      entry(UU, jU) {
        var eU, nU;
        const FU = UU.id === (null === (eU = this.authoritative) || void 0 === eU ? void 0 : eU.trackedQuestId),
          OU = null !== this.trackReplyDeadline,
          pU = this.questTextTranslator(),
          KU = UU.subquests.map((jU => {
            var eU, nU, OU, KU, TU, wU;
            const qU = null !== (eU = jU.handInNpcName) && void 0 !== eU ? eU : UU.giverName,
              uU = this.translate("skyblockGame:progress", {
                current: jU.progress.toLocaleString(this.locale),
                target: jU.target.toLocaleString(this.locale)
              }),
              AU = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: qU ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [jU.status],
              lU = "active" === jU.status || "ready" === jU.status;
            return {
              id: jU.id,
              name: Dj(pU, jU.nameKey, jU.nameParams),
              description: Dj(pU, jU.descriptionKey, jU.descriptionParams),
              progress: uU,
              status: jU.status,
              statusLabel: AU ? this.translate(AU, {
                npc: qU
              }) : uU,
              iconItem: lU && null !== (nU = jU.questIconItem) && void 0 !== nU ? nU : null,
              barPercent: "active" === jU.status && jU.showsProgressBar ? Math.min(100, 100 * jU.progress / jU.target) : null,
              justFinished: FU && null !== (OU = null === (KU = this.trackedChange) || void 0 === KU ? void 0 : KU.finished.has(jU.id)) && void 0 !== OU && OU,
              justUnlocked: FU && null !== (TU = null === (wU = this.trackedChange) || void 0 === wU ? void 0 : wU.unlocked.has(jU.id)) && void 0 !== TU && TU
            }
          }));
        return {
          id: UU.id,
          name: Dj(pU, UU.nameKey, UU.nameParams),
          description: Dj(pU, UU.descriptionKey, UU.descriptionParams),
          progress: jU ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: UU.progress.toLocaleString(this.locale),
            target: UU.target.toLocaleString(this.locale)
          }),
          completed: jU,
          tracked: FU,
          selected: UU.id === this.selected,
          canTrack: !jU && !FU && !OU,
          trackLabel: this.translate(FU ? "skyblockGame:trackingQuest" : OU ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== UU.id,
          subquests: KU,
          focusStep: null !== (nU = KU.find((UU => null !== UU.barPercent))) && void 0 !== nU ? nU : null,
          clock: this.clockText(UU)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var UU, jU, eU, nU, FU, OU, pU, KU, TU, wU;
        const qU = [...null !== (UU = null === (jU = this.authoritative) || void 0 === jU ? void 0 : jU.active) && void 0 !== UU ? UU : [], ...null !== (eU = null === (nU = this.authoritative) || void 0 === nU ? void 0 : nU.completed) && void 0 !== eU ? eU : []];
        var uU, AU, lU, JU;
        qU.some((UU => UU.id === this.selected)) || (this.selected = null !== (uU = null !== (AU = null === (lU = this.authoritative) || void 0 === lU ? void 0 : lU.trackedQuestId) && void 0 !== AU ? AU : null === (JU = qU[0]) || void 0 === JU ? void 0 : JU.id) && void 0 !== uU ? uU : null);
        const WU = null !== (FU = null === (OU = this.authoritative) || void 0 === OU ? void 0 : OU.active.map((UU => this.entry(UU, !1)))) && void 0 !== FU ? FU : [];
        WU.sort(((UU, jU) => Number(jU.tracked) - Number(UU.tracked)));
        const aU = null !== (pU = null === (KU = this.authoritative) || void 0 === KU ? void 0 : KU.completed.map((UU => this.entry(UU, !0)))) && void 0 !== pU ? pU : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: WU,
          completed: aU,
          completedExpanded: this.completedExpanded,
          detail: null !== (TU = [...WU, ...aU].find((UU => UU.selected))) && void 0 !== TU ? TU : null,
          tracked: null !== (wU = WU.find((UU => UU.tracked))) && void 0 !== wU ? wU : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function xj(UU) {
      var jU;
      return null !== (jU = null === UU || void 0 === UU ? void 0 : UU.active.find((jU => jU.id === UU.trackedQuestId))) && void 0 !== jU ? jU : null
    }
    const vj = "skyblockDungeonsView";
    class Pj extends wU {
      constructor(UU, jU) {
        let eU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          nU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(UU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = jU, this.locale = eU, this.requestEnter = nU, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = UU => {
          this.selected = UU, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const UU = this.pickerEntry(),
            jU = null === UU || void 0 === UU ? void 0 : UU.difficulties[this.pageIndex];
          void 0 !== jU && null !== jU.unlockedBoss && (this.close(), this.requestEnter(UU.id, jU.difficulty))
        }
      }
      setTranslator(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = UU, this.locale = jU, this.emit()
      }
      Gu(UU) {
        var jU, eU;
        if (!this.ll) return "open" === UU.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== UU.kind ? "snapshot" === UU.kind && (this.authoritative = UU.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (jU = null === (eU = this.pickerEntry()) || void 0 === eU ? void 0 : eU.difficulties.length) && void 0 !== jU ? jU : 1) - 1)), null === UU.snapshot && this.open ? this.close() : this.emit()) : this.choose(UU.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(UU) {
        var jU;
        const eU = null === (jU = this.authoritative) || void 0 === jU ? void 0 : jU.dungeons.find((jU => jU.id === UU));
        void 0 !== eU ? this.open && this.pickerDungeonId === UU || (this.pickerDungeonId = UU, this.pageIndex = Math.max(0, eU.difficulties.findLastIndex((UU => null !== UU.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${UU}`)
      }
      turnTo(UU) {
        var jU, eU;
        const nU = null !== (jU = null === (eU = this.pickerEntry()) || void 0 === eU ? void 0 : eU.difficulties.length) && void 0 !== jU ? jU : 0;
        UU < 0 || UU >= nU || UU === this.pageIndex || (this.pageIndex = UU, this.emit())
      }
      pickerEntry() {
        var UU, jU;
        return null !== (UU = null === (jU = this.authoritative) || void 0 === jU ? void 0 : jU.dungeons.find((UU => UU.id === this.pickerDungeonId))) && void 0 !== UU ? UU : null
      }
      difficulty(UU) {
        const jU = UU.completions > 0,
          eU = null === UU.bestMs ? null : ZU(UU.bestMs);
        return {
          difficulty: UU.difficulty,
          label: this.translate(EU[UU.difficulty]),
          colour: BU[UU.difficulty],
          beaten: jU,
          bestTime: eU,
          completions: UU.completions,
          summary: jU ? [null === eU ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: eU
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: UU.completions.toLocaleString(this.locale)
          })].filter((UU => null !== UU)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(UU) {
        const jU = UU.difficulties.map((UU => this.difficulty(UU))),
          eU = jU.filter((UU => UU.beaten)).length;
        return {
          id: UU.id,
          name: this.translate(UU.nameKey),
          selected: UU.id === this.selected,
          beatenSummary: `${eU} / ${jU.length}`,
          difficulties: jU
        }
      }
      picker() {
        const UU = this.pickerEntry();
        if (null === UU || 0 === UU.difficulties.length) return null;
        const jU = UU.difficulties.map(((jU, eU) => {
          var nU, FU, OU, pU;
          const KU = jU.unlockedBoss,
            TU = null === KU ? this.lockedHint(UU, eU) : null;
          return {
            ...this.difficulty(jU),
            unlocked: null !== KU,
            bossName: null === KU ? null : this.translate(KU.bossNameKey),
            bossMobType: null !== (nU = null === KU || void 0 === KU ? void 0 : KU.bossMobType) && void 0 !== nU ? nU : null,
            bossMobVariation: null !== (FU = null === KU || void 0 === KU ? void 0 : KU.bossMobVariation) && void 0 !== FU ? FU : null,
            lockedHint: null !== (OU = null === TU || void 0 === TU ? void 0 : TU.text) && void 0 !== OU ? OU : null,
            lockedHintHighlight: null !== (pU = null === TU || void 0 === TU ? void 0 : TU.highlight) && void 0 !== pU ? pU : null,
            current: eU === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(UU.nameKey),
          pages: jU,
          page: jU[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < jU.length - 1
        }
      }
      lockedHint(UU, jU) {
        var eU, nU, FU;
        if (0 === jU && "number" === typeof UU.combatLevelLock) {
          const jU = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: UU.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: jU,
            colour: Hj("combat"),
            icon: fj.combat
          })
        }
        const OU = null !== (eU = null === (nU = this.authoritative) || void 0 === nU ? void 0 : nU.dungeons) && void 0 !== eU ? eU : [],
          pU = jU > 0 ? UU : null !== (FU = OU[OU.indexOf(UU) - 1]) && void 0 !== FU ? FU : null,
          KU = jU > 0 ? UU.difficulties[jU - 1] : null === pU || void 0 === pU ? void 0 : pU.difficulties[0];
        if (null === pU || void 0 === KU) return null;
        const TU = this.translate(pU.nameKey);
        if (null === KU.unlockedBoss) return pU === UU ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, KU.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: TU
        }, KU.difficulty);
        const wU = this.translate(KU.unlockedBoss.bossNameKey);
        return pU === UU ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: wU
        }, KU.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: wU,
            dungeon: TU
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(UU, jU, eU) {
        return this.hintHighlighting(UU, jU, "difficulty", {
          name: this.translate(EU[eU]),
          colour: BU[eU],
          icon: null
        })
      }
      hintHighlighting(UU, jU, eU, nU) {
        let {
          name: FU,
          colour: OU,
          icon: pU
        } = nU;
        const KU = this.translate(UU, {
          ...jU,
          [eU]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(UU, {
            ...jU,
            [eU]: FU
          }),
          highlight: 2 === KU.length ? {
            before: KU[0],
            name: FU,
            after: KU[1],
            colour: OU,
            icon: pU
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var UU, jU, eU;
        const nU = null !== (UU = null === (jU = this.authoritative) || void 0 === jU ? void 0 : jU.dungeons) && void 0 !== UU ? UU : [];
        var FU, OU;
        nU.some((UU => UU.id === this.selected)) || (this.selected = null !== (FU = null === (OU = nU[0]) || void 0 === OU ? void 0 : OU.id) && void 0 !== FU ? FU : null);
        const pU = nU.map((UU => this.entry(UU)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: pU,
          detail: null !== (eU = pU.find((UU => UU.selected))) && void 0 !== eU ? eU : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const dj = ["mining", "farming", "foraging", "fishing", "combat"],
      Ue = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      je = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function ee() {
      for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
      return jU.map(((UU, jU) => ({
        amount: UU,
        coins: Ue[jU],
        xp: je[jU]
      })))
    }
    const ne = ee(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      Fe = ee(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      Oe = ee(50, 100, 250, 500, 1e3, 2500, 5e3),
      pe = ee(25, 50, 100, 250, 500, 1e3),
      Ke = ee(10, 25, 50, 100, 250, 500, 1e3),
      Te = ee(1, 5, 10, 25, 50);

    function we(UU, jU) {
      return {
        id: UU,
        category: "fishing",
        item: jU,
        drops: [jU],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ke
      }
    }
    const qe = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: Fe
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: Oe
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: Oe
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: pe
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: pe
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: Fe
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: ne
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: ne
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: ne
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: Oe
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: Fe
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: Fe
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: Fe
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: Oe
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: Oe
      }, we("wheatfish", "Wheatfish"), we("darter", "Darter"), we("sunset_minnow", "Sunset Minnow"), we("root_flounder", "Root Flounder"), we("greenfin_loach", "Greenfin Loach"), we("red_strongfish", "Red Strongfish"), we("green_strongfish", "Green Strongfish"), we("boomerang_fish", "Boomerang Fish"), we("seahorse", "Seahorse"), we("spined_stickleback", "Spined Stickleback"), we("moon_strongfish", "Moon Strongfish"), we("boulder_bass", "Boulder Bass"), we("grass_snapper", "Grass Snapper"), we("crystal_wheatfish", "Crystalized Wheatfish", Te), we("moonstone_pupfish", "Moonstone Pupfish", Te), we("reedglass_minnow", "Reedglass Minnow"), we("mangrove_herring", "Mangrove Herring"), we("mudline_perch", "Mudline Perch"), we("coastal_mullet", "Coastal Mullet"), we("reef_sardine", "Reef Sardine"), we("root_perch", "Root Perch"), we("driftwood_catfish", "Driftwood Catfish"), we("aether_minnow", "Aether Minnow"), we("needlefish", "Tri-Pointed Needlefish"), we("threadfin_bream", "Threadfin Bream"), we("mudbelly_tilapia", "Mudbelly Tilapia"), we("rotslab_eel", "Rotslab Eel"), we("polarflash_electron", "Polarflash Electron"), we("mireback_carp", "Mireback Carp"), we("blackwater_bream", "Blackwater Bream"), we("stone_grouper", "Stone Grouper"), we("shadeback_ray", "Shadeback Ray"), we("glacial_silverfish", "Glacial Silverfish"), we("hatchetfish", "Hatchetfish"), we("moonlit_boomerang", "Moonlit Boomerang Fish"), we("murkborne_ray", "Murkborne Ray"), we("bamboo_catfish", "Bamboo Catfish"), we("mossback_arapaima", "Mossback Arapaima"), we("murk_stingray", "Murk Stingray"), we("channel_sawfish", "Channel Sawfish"), we("boned_sturgeon", "Boned Sturgeon"), we("oarfish", "Oarfish"), we("snakehead", "Snakehead", Te), we("eldertide_leviathan", "Eldertide Leviathan", Te), we("pithead", "Pithead"), we("electric_eel", "Electric Eel"), we("shadow_darter", "Shadow Darter"), we("abyss_carp", "Abyss Carp"), we("nomai_moray", "Nomai Moray"), we("silver_dragonfish", "Silver Dragonfish"), we("giant_moray", "Giant Moray"), we("coelacanth", "Coelacanth", Te), we("frost_herring", "Frost Herring"), we("permafrost_halibut", "Permafrost Halibut"), we("glacial_lanternfish", "Glacial Lanternfish"), we("frozen_grenadier", "Frozen Grenadier"), we("blackfin_icefish", "Blackfin Icefish"), we("moonfish", "Moonfish"), we("alpha_strongfish", "Alpha Moon Strongfish"), we("deep_lanternfish", "Deepwater Lanternfish", Te), we("pearlescent_moonfish", "Pearlescent Moonfish", Te), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: Fe
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: pe
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: pe
      }],
      ue = (new Map(qe.map((UU => [UU.id, UU]))), new Map),
      Ae = new Map;
    for (const yK of qe) {
      for (const [UU, jU] of Object.entries(null !== (le = yK.blocks) && void 0 !== le ? le : {})) {
        var le;
        ue.set(UU, {
          collection: yK,
          amount: jU
        })
      }
      for (const UU of null !== (Je = yK.drops) && void 0 !== Je ? Je : []) {
        var Je;
        Ae.set(UU, yK)
      }
    }

    function We(UU, jU) {
      let eU = 0;
      for (; eU < UU.tiers.length && jU >= UU.tiers[eU].amount;) eU++;
      return eU
    }
    const ae = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function ze(UU) {
      return ae[UU - 1]
    }
    const fe = "skyblockCollectionsView";
    class te extends wU {
      constructor(UU, jU) {
        let eU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          nU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : UU => UU;
        super(UU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = jU, this.locale = eU, this.itemName = nU, this.counts = null, this.category = "mining", this.selected = qe[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = UU => {
          this.category = UU, this.selected = this.inCategory(UU)[0].id, this.emit()
        }, this.select = UU => {
          this.selected = UU, this.emit()
        }
      }
      setTranslator(UU, jU, eU) {
        this.translate = UU, this.locale = jU, this.itemName = eU, this.emit()
      }
      Gu(UU) {
        if (!this.ll)
          if ("collOpen" !== UU.kind) {
            (UU.collFull || null === this.counts) && (this.counts = new Map);
            for (const [jU, eU] of UU.collCounts) this.counts.set(jU, eU);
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
        var UU;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const jU = this.inCategory(this.category).map((UU => this.collectionView(UU))),
          eU = qe.reduce(((UU, jU) => UU + this.tierOf(jU)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: dj.map((UU => this.categoryView(UU))),
          collections: jU,
          detail: null !== (UU = jU.find((UU => UU.selected))) && void 0 !== UU ? UU : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(eU)
          })
        }
      }
      categoryView(UU) {
        const jU = this.inCategory(UU),
          eU = jU.reduce(((UU, jU) => UU + this.tierOf(jU)), 0),
          nU = jU.reduce(((UU, jU) => UU + jU.tiers.length), 0);
        return {
          id: UU,
          label: this.translate(`skyblockGame:${UU}`),
          icon: fj[UU],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(eU),
            target: this.number(nU)
          }),
          selected: UU === this.category
        }
      }
      collectionView(UU) {
        var jU, eU;
        const nU = null !== (jU = this.counts.get(UU.id)) && void 0 !== jU ? jU : 0,
          FU = We(UU, nU),
          OU = null !== (eU = UU.tiers[FU]) && void 0 !== eU ? eU : null,
          pU = 0 === FU ? 0 : UU.tiers[FU - 1].amount;
        return {
          id: UU.id,
          name: this.itemName(UU.item),
          icon: UU.item,
          selected: UU.id === this.selected,
          locked: 0 === nU,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(nU)
          }),
          tier: 0 === FU ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(FU),
          percent: null === OU ? 100 : Math.min(100, (nU - pU) / (OU.amount - pU) * 100),
          progress: null === OU ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(nU),
            target: this.number(OU.amount)
          }),
          nextReward: null === OU ? null : this.reward(UU, OU.coins, OU.xp)
        }
      }
      reward(UU, jU, eU) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(jU),
          xp: this.number(eU),
          skill: this.translate(`skyblockGame:${UU.category}`)
        })
      }
      tierLabel(UU) {
        return this.translate("skyblockGame:collectionTier", {
          tier: ze(UU)
        })
      }
      tierOf(UU) {
        var jU;
        return We(UU, null !== (jU = this.counts.get(UU.id)) && void 0 !== jU ? jU : 0)
      }
      inCategory(UU) {
        return qe.filter((jU => jU.category === UU))
      }
      number(UU) {
        return UU.toLocaleString(this.locale)
      }
    }
    const He = "skyblockPortalTransitView",
      De = "skyblockPortalArrival";
    class Re {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.Au = UU, this.storage = jU, this.now = eU, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      Gu(UU) {
        const jU = {
          zoneNameKey: UU.transitZoneNameKey,
          variation: UU.transitZoneVariation,
          colour: UU.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(De, jU), this.show("departure", jU.zoneNameKey, jU.colour, UU.transitDurationMs, UU.transitDurationMs + 1500, (() => {
          this.storage.removeItem(De)
        }))
      }
      resumeArrival(UU) {
        const jU = this.storage.getItem(De);
        this.storage.removeItem(De), null === jU || jU.variation !== UU || this.now() - jU.departedAt > 3e4 || this.show("arrival", jU.zoneNameKey, jU.colour, 3200, 2e4)
      }
      finishArrival(UU) {
        var jU;
        "arrival" === (null === (jU = this.view) || void 0 === jU ? void 0 : jU.phase) && this.view.token === UU && (this.clearTimer(), this.view = null, this.Au(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(UU, jU, eU, nU, FU, OU) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: UU,
          zoneNameKey: jU,
          colour: eU,
          durationMs: nU
        }, this.Au(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.Au(null), null === OU || void 0 === OU || OU()
        }), FU)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const Le = "skyblockDailyRewardView",
      Se = "skyblockDailyRewardCoin";
    class ce {
      constructor(UU, jU, eU, nU) {
        let FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          OU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          pU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          KU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          TU = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.Au = UU, this.isBusy = jU, this.holdQuestPopups = eU, this.onHeldCoinsChanged = nU, this.onCoinLanded = FU, this.onStarted = OU, this.onFinished = pU, this.onItemLanded = KU, this.now = TU, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var UU, jU;
        return null !== (UU = null === (jU = this.playing) || void 0 === jU ? void 0 : jU.view) && void 0 !== UU ? UU : null
      }
      getHeldCoins() {
        var UU, jU;
        let eU = 0;
        for (const nU of this.held) eU += nU.coins;
        return eU - (null !== (UU = null === (jU = this.playing) || void 0 === jU ? void 0 : jU.released) && void 0 !== UU ? UU : 0)
      }
      Gu(UU) {
        "dailyRewardClaimed" !== UU.kind ? (this.queue.push(UU), this.yu()) : this.held.push({
          coins: UU.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      yu() {
        const UU = this.now();
        if (null === this.playing) return this.releaseUnshown(UU), void this.startNext(UU);
        const jU = this.playing,
          eU = UU - jU.startedAt,
          nU = jU.view.flyingCoins,
          FU = function(UU, jU) {
            let eU = 0;
            for (; eU < jU && Xe(eU, jU) <= UU;) eU++;
            return eU
          }(eU, nU);
        if (FU !== jU.landed) {
          for (let UU = FU - jU.landed > 2 ? FU - 1 : jU.landed; UU < FU; UU++) this.onCoinLanded(UU, nU);
          jU.landed = FU, jU.released = Math.round(jU.view.coins * FU / nU), this.onHeldCoinsChanged()
        }
        for (; jU.itemsLanded < jU.view.items.length && 2e3 + 160 * jU.itemsLanded + 630 <= eU;) this.onItemLanded(jU.itemsLanded), jU.itemsLanded++;
        eU >= jU.view.durationMs && (this.finish(), this.startNext(UU))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.Au(null)
      }
      startNext(UU) {
        if (0 === this.queue.length || this.isBusy()) return;
        const jU = this.queue.shift();
        this.token++;
        const eU = {
          token: this.token,
          day: jU.dailyRewardDay,
          coins: jU.dailyRewardCoins,
          items: jU.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: jU.dailyRewardDay === NU ? 24 : 14
        };
        this.playing = {
          view: eU,
          startedAt: UU,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.Au(eU), this.onStarted(eU)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.Au(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(UU) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const jU = this.held.length;
        this.held = this.held.filter((jU => UU - jU.receivedAt < 6e4)), this.held.length !== jU && this.onHeldCoinsChanged()
      }
    }

    function Ne(UU, jU) {
      return 450 + 715 * UU / (jU - 1)
    }

    function Xe(UU, jU) {
      return Ne(UU, jU) + 650
    }
    const oe = "skyblockMailboxView";
    class Ee {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.Au = UU, this.isBusy = jU, this.onStarted = eU, this.now = nU, this.waiting = [], this.playing = null, this.token = 0, this.itemName = UU => UU
      }
      getSnapshot() {
        var UU, jU;
        return null !== (UU = null === (jU = this.playing) || void 0 === jU ? void 0 : jU.view) && void 0 !== UU ? UU : null
      }
      setItemName(UU) {
        this.itemName = UU
      }
      Gu(UU) {
        this.waiting.push(...UU.mailLetters), this.yu()
      }
      yu() {
        const UU = this.now();
        null !== this.playing && UU - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.Au(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(UU)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.Au(null)
      }
      start(UU) {
        const jU = this.waiting.slice(0, 3);
        this.token++;
        const eU = {
          token: this.token,
          letters: jU.map((UU => this.toView(UU))),
          more: this.waiting.length - jU.length,
          durationMs: 4500 + 700 * jU.length
        };
        this.waiting = [], this.playing = {
          view: eU,
          startedAt: UU
        }, this.Au(eU), this.onStarted(eU)
      }
      toView(UU) {
        return {
          coins: UU.mailCoins,
          items: UU.mailItems.map((UU => {
            var jU;
            return {
              itemName: UU.mailItemName,
              amount: UU.mailItemAmount,
              label: null !== (jU = UU.mailItemLabel) && void 0 !== jU ? jU : this.itemName(UU.mailItemName)
            }
          })),
          reasonKey: UU.mailReasonKey,
          reasonParams: UU.mailReasonParams
        }
      }
    }
    const Be = "skyblockQuestGraphView",
      Ze = "skyblockDevQuestJump";

    function re(UU) {
      if (0 === UU.length) return "";
      const jU = [`M ${UU[0].x} ${UU[0].y}`];
      for (let nU = 1; nU < UU.length - 1; nU++) {
        const eU = UU[nU + 1];
        jU.push(`Q ${UU[nU].x} ${UU[nU].y} ${(UU[nU].x+eU.x)/2} ${(UU[nU].y+eU.y)/2}`)
      }
      const eU = UU[UU.length - 1];
      return jU.push(`L ${eU.x} ${eU.y}`), jU.join(" ")
    }

    function Ye(UU, jU) {
      return UU < jU ? `${UU}|${jU}` : `${jU}|${UU}`
    }
    class Ie extends wU {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          OU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          pU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          KU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(UU, eU, nU), this.translate = jU, this.requestJump = FU, this.requestArrive = OU, this.storage = pU, this.now = KU, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = UU => {
          UU !== this.hoveredId && (this.hoveredId = UU, this.emit())
        }, this.jump = UU => {
          this.close(), this.requestJump(UU)
        }
      }
      Gu(UU) {
        if (!this.ll)
          if ("graph" !== UU.kind) {
            if ("jumping" === UU.kind) {
              const jU = {
                questId: UU.graphQuestId,
                variation: UU.graphVariation,
                completes: UU.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(Ze, jU)
            }
          } else {
            const jU = ++this.graphCount;
            eU.e(166).then((() => eU(9732))).then((eU => {
              let {
                default: nU
              } = eU;
              this.ll || jU !== this.graphCount || (this.layout = function(UU, jU, eU) {
                var nU, FU;
                const OU = new UU.graphlib.Graph;
                OU.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), OU.setDefaultEdgeLabel((() => ({})));
                const pU = new Set;
                for (const qU of jU) pU.add(qU.graphQuestId), OU.setNode(qU.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const KU = eU.filter((UU => pU.has(UU.graphFromId) && pU.has(UU.graphToId) && UU.graphFromId !== UU.graphToId)),
                  TU = new Map;
                for (const qU of [...KU].sort(((UU, jU) => Number("awaits" === UU.graphEdgeKind) - Number("awaits" === jU.graphEdgeKind)))) {
                  const UU = Ye(qU.graphFromId, qU.graphToId);
                  TU.has(UU) || (TU.set(UU, qU), OU.setEdge(qU.graphFromId, qU.graphToId))
                }
                UU.layout(OU);
                const wU = OU.graph();
                return {
                  width: Math.ceil(null !== (nU = wU.width) && void 0 !== nU ? nU : 0),
                  height: Math.ceil(null !== (FU = wU.height) && void 0 !== FU ? FU : 0),
                  nodes: jU.map((UU => {
                    var jU, eU;
                    const nU = OU.node(UU.graphQuestId);
                    return {
                      node: UU,
                      left: (null !== (jU = nU.x) && void 0 !== jU ? jU : 0) - 95,
                      top: (null !== (eU = nU.y) && void 0 !== eU ? eU : 0) - 26
                    }
                  })),
                  edges: KU.map((UU => {
                    var jU;
                    const eU = TU.get(Ye(UU.graphFromId, UU.graphToId)),
                      nU = null !== (jU = OU.edge(eU.graphFromId, eU.graphToId).points) && void 0 !== jU ? jU : [];
                    return {
                      edge: UU,
                      key: `${UU.graphFromId}|${UU.graphToId}|${UU.graphEdgeKind}`,
                      path: re(eU.graphFromId === UU.graphFromId ? nU : [...nU].reverse())
                    }
                  })),
                  plans: new Map(jU.map((UU => [UU.graphQuestId, new Set([UU.graphQuestId, ...UU.graphPlanIds])])))
                }
              }(nU, UU.graphNodes, UU.graphEdges), this.show())
            })).catch((UU => {
              console.error("The quest graph could not be laid out", UU)
            }))
          }
      }
      resumeJump(UU) {
        const jU = this.storage.getItem(Ze);
        this.storage.removeItem(Ze), null === jU || jU.variation !== UU || this.now() - jU.departedAt > 6e4 || this.requestArrive(jU.questId, jU.completes)
      }
      setTranslator(UU) {
        this.translate = UU, this.emit()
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
        var UU, jU;
        return null !== (UU = null === this.hoveredId || null === (jU = this.layout) || void 0 === jU ? void 0 : jU.plans.get(this.hoveredId)) && void 0 !== UU ? UU : new Set
      }
      buildSnapshot() {
        const UU = this.layout;
        if (null === UU) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const jU = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: UU.width,
          height: UU.height,
          nodes: UU.nodes.map((UU => {
            let {
              node: eU,
              left: nU,
              top: FU
            } = UU;
            return {
              id: eU.graphQuestId,
              name: this.translate(eU.graphNameKey),
              detail: null === eU.graphGiverName ? eU.graphZoneId : `${eU.graphGiverName} \xb7 ${eU.graphZoneId}`,
              state: eU.graphState,
              left: nU,
              top: FU,
              inPlan: jU.has(eU.graphQuestId),
              hovered: eU.graphQuestId === this.hoveredId
            }
          })),
          edges: UU.edges.map((UU => {
            let {
              edge: eU,
              key: nU,
              path: FU
            } = UU;
            return {
              key: nU,
              kind: eU.graphEdgeKind,
              path: FU,
              inPlan: jU.has(eU.graphFromId) && jU.has(eU.graphToId)
            }
          })),
          planning: jU.size > 0
        }
      }
    }
    var Ge = eU(10117);
    const he = 250,
      Ve = 2150,
      ye = -2.8,
      ie = 2.2,
      ge = -27,
      Qe = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      Ce = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      me = Math.round(50 + 1e3 * (Ce.delay + Ce.period / 2)),
      ke = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      se = Array.from({
        length: 26
      }, ((UU, jU) => {
        const eU = 2.39996 * jU,
          nU = .5 + .618034 * jU % 1 * .23,
          FU = jU % 3 !== 2;
        return {
          rune: FU ? ke[7 * jU % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(eU)*nU).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(eU)*nU).toFixed(3)})`,
            "--spin": 40 * (jU % 5 - 2) + "deg",
            "--size": (FU ? 1 + jU % 4 * .2 : .3 + jU % 2 * .15) + "rem",
            "--duration": `${(1.8+7*jU%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*jU%3).toFixed(2)}s`
          }
        }
      }));

    function be(UU, jU) {
      return Array.from({
        length: 30 + 3 * UU + (jU ? 10 : 0)
      }, ((UU, jU) => {
        const eU = jU < 4,
          nU = eU ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          FU = eU ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          OU = eU ? 2.2 : .6 + Math.random(),
          pU = eU ? .3 : Math.random() < .5 ? .16 : .24,
          KU = eU ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": nU,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${FU.toFixed(2)}rem`,
          "--length": `${OU.toFixed(2)}rem`,
          "--width": `${pU}rem`,
          "--duration": `${Math.round(KU)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function Me(UU) {
      let {
        zeta: jU,
        period: eU
      } = UU;
      const nU = 2 * Math.PI / eU;
      return {
        w: nU,
        decay: jU * nU / Math.sqrt(1 - jU * jU)
      }
    }
    let xe = !1;

    function ve() {
      if (xe) return;
      xe = !0;
      const UU = document.createElement("style");
      UU.textContent = function() {
        const UU = Me(Qe),
          jU = Me(Ce),
          eU = jU => Math.exp(-UU.decay * jU) * Math.sin(UU.w * jU),
          nU = eU(Math.atan(UU.w / UU.decay) / UU.w),
          FU = .25,
          OU = 2.15,
          pU = Math.round(215),
          KU = [];
        for (let TU = 0; TU <= pU; TU++) {
          const UU = TU / pU * OU;
          let wU = Math.sin(Math.min(UU, FU) / FU * Math.PI / 2) ** 2,
            qU = 0,
            uU = 1,
            AU = 1 - .2 * wU,
            lU = 1;
          if (UU >= FU) {
            const pU = UU - FU,
              KU = Math.max(0, pU - .05);
            wU = Math.exp(-KU / .05), qU = eU(KU + Qe.lead * (1 - Math.exp(-KU / Qe.rush))) / nU;
            const TU = KU - Ce.delay,
              JU = TU <= 0 ? 0 : 1 - Math.exp(-jU.decay * TU) * (Math.cos(jU.w * TU) + jU.decay / jU.w * Math.sin(jU.w * TU)),
              WU = Math.max(0, (UU - 1.77) / (OU - 1.77));
            uU = (1 + (Ce.to - 1) * JU) * (1 + .08 * WU), AU = 1.1 + 1.5 * Math.exp(-pU / .07) + .3 * Math.exp(-(((1e3 * pU - me) / 100) ** 2)) + .8 * WU, lU = 1 - WU ** 1.5
          }
          const JU = .15 * wU + ye * qU,
            WU = -.1 * wU + ie * qU,
            aU = 3 * wU + ge * qU;
          KU.push(`${(TU/pU*100).toFixed(3)}% { opacity: ${lU.toFixed(3)}; transform: translate(${JU.toFixed(3)}rem, ${WU.toFixed(3)}rem) rotate(${aU.toFixed(2)}deg) scale(${uU.toFixed(3)}); filter: brightness(${AU.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${KU.join(" ")} }`
      }(), document.head.append(UU)
    }
    const Pe = "skyblockForgeView",
      de = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class Un extends wU {
      constructor(UU, jU, eU, FU, OU) {
        super(UU, eU, FU), this.translate = jU, this.requestForge = OU, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (UU, jU) => {
          var eU, nU;
          null !== this.forging || (null !== (eU = this.owned[(0, Ge.r)(jU, UU)]) && void 0 !== eU ? eU : 0) <= 0 || (this.selected[UU] = this.selected[UU] === jU ? null : jU, this.status = null, null === (nU = this.onPartSelected) || void 0 === nU || nU.call(this), this.emit())
        }, this.forge = UU => {
          var jU, eU;
          const FU = this.selectedParts();
          if (null === FU || this.awaitingReply || null !== this.forging || !this.open) return;
          const OU = (0, Ge.o)(FU);
          if (null === OU || OU.coalCost > this.coal) return;
          const pU = this.preview(OU),
            KU = null !== (jU = null === (eU = this.onForgeStarted) || void 0 === eU ? void 0 : eU.call(this, pU.tier, pU.named, UU)) && void 0 !== jU ? jU : () => {};
          if (this.dropArrival(), UU) {
            const UU = {
              id: ++this.forgeId,
              preview: pU,
              timers: [],
              stopSounds: KU,
              landed: !1,
              reply: null
            };
            UU.timers.push(setTimeout((() => {
              UU.landed = !0, null !== UU.reply && (this.apply(UU.reply), UU.reply = null, this.emit())
            }), he), setTimeout((() => {
              this.finishForge(UU)
            }), Ve)), this.forging = UU
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), nU.c), this.emit(), this.requestForge(FU)
        }, this.snapshot = this.buildSnapshot()
      }
      Gu(UU) {
        var jU;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === UU.forgeMessageKind) return this.dropForge(), this.apply(UU), this.status = null, this.show(), void(null === (jU = this.onOpened) || void 0 === jU || jU.call(this));
        const eU = this.forging;
        if (null !== eU && null !== UU.forgeRefusalKey) this.dropForge();
        else if (null !== eU && !eU.landed) return void(eU.reply = UU);
        this.apply(UU), this.emit()
      }
      apply(UU) {
        if (this.owned = UU.forgeOwnedParts, this.coal = UU.forgeCoalOwned, this.keepSelectionOwned("open" === UU.forgeMessageKind), null !== UU.forgeForgedSwordId) {
          var jU;
          const eU = (0, Ge.o)(UU.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (jU = null === eU || void 0 === eU ? void 0 : eU.displayName) && void 0 !== jU ? jU : ""
            }
          }
        } else null !== UU.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: UU.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(UU) {
        this.translate = UU, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(UU) {
        var jU;
        this.forging = null;
        const eU = this.selectedParts(),
          nU = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: UU.id,
          sameSword: null !== eU && (null === (jU = (0, Ge.o)(eU)) || void 0 === jU ? void 0 : jU.displayName) === UU.preview.name,
          timer: nU
        }, this.emit()
      }
      dropForge() {
        const UU = this.forging;
        if (null !== UU) {
          this.forging = null;
          for (const jU of UU.timers) clearTimeout(jU);
          UU.stopSounds(), null !== UU.reply && this.apply(UU.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var UU, jU, eU;
        const nU = this.selectedParts(),
          FU = null === nU ? null : (0, Ge.o)(nU),
          OU = null !== (UU = null === (jU = this.forging) || void 0 === jU ? void 0 : jU.preview) && void 0 !== UU ? UU : null === FU ? null : this.preview(FU);
        return {
          enabled: this.received,
          open: this.open,
          slots: Ge.l.map((UU => ({
            kind: UU,
            label: this.translate(de[UU]),
            parts: this.partsFor(UU)
          }))),
          coalOwned: this.coal,
          preview: OU,
          unformedSword: Ge.h[null !== (eU = this.selected.Blade) && void 0 !== eU ? eU : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((UU => UU > 0)),
          canForge: null !== OU && !OU.coalShort && !this.awaitingReply && null === this.forging,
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
      preview(UU) {
        return {
          name: UU.displayName,
          lore: UU.lore,
          baseSword: UU.baseSword,
          enchantmentTier: UU.enchantmentTier,
          tier: Number(UU.enchantmentTier.slice(-1)),
          named: UU.named,
          stats: this.stats(UU),
          effects: UU.effects,
          coalCost: UU.coalCost,
          coalShort: null === this.forging && UU.coalCost > this.coal
        }
      }
      partsFor(UU) {
        const jU = [];
        for (const nU of Ge.f) {
          var eU;
          const FU = (0, Ge.r)(nU, UU),
            OU = null !== (eU = this.owned[FU]) && void 0 !== eU ? eU : 0;
          OU > 0 && jU.push({
            material: nU,
            itemName: FU,
            owned: OU,
            selected: this.selected[UU] === nU,
            placeholder: !1
          })
        }
        if (0 === jU.length) {
          const eU = Ge.f[0];
          jU.push({
            material: eU,
            itemName: (0, Ge.r)(eU, UU),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return jU
      }
      stats(UU) {
        const jU = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${UU.powerMultiplier.toFixed(2)}`,
          better: UU.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${UU.damageMultiplier.toFixed(2)}`,
          better: UU.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/UU.cooldownMultiplier).toFixed(2)}`,
          better: UU.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${UU.knockbackMultiplier.toFixed(2)}`,
          better: UU.knockbackMultiplier > 1
        }];
        return UU.reachBonus > 0 && jU.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${UU.reachBonus.toFixed(1)}`,
          better: !0
        }), UU.damageReduction > 0 && jU.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*UU.damageReduction)}%`,
          better: !0
        }), jU
      }
      selectedParts() {
        const {
          Blade: UU,
          Guard: jU,
          Handle: eU
        } = this.selected;
        return null === UU || null === jU || null === eU ? null : {
          blade: UU,
          guard: jU,
          handle: eU
        }
      }
      keepSelectionOwned(UU) {
        for (const eU of Ge.l) {
          var jU;
          const nU = this.selected[eU];
          if (null !== nU && (null !== (jU = this.owned[(0, Ge.r)(nU, eU)]) && void 0 !== jU ? jU : 0) > 0) continue;
          if (!UU) {
            this.selected[eU] = null;
            continue
          }
          const FU = [...Ge.f].reverse().find((UU => {
            var jU;
            return (null !== (jU = this.owned[(0, Ge.r)(UU, eU)]) && void 0 !== jU ? jU : 0) > 0
          }));
          this.selected[eU] = null !== FU && void 0 !== FU ? FU : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const jn = "skyblockSmugglerView",
      en = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class nn extends wU {
      constructor(UU, jU, eU, FU, OU) {
        super(UU, eU, FU), this.translate = jU, this.requestBuy = OU, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = UU => UU, this.onBought = null, this.buy = UU => {
          const jU = this.deals[UU];
          void 0 !== jU && !this.awaitingReply && this.open && !this.soldOut.has(UU) && this.canAfford(jU) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), nU.c), this.emit(), this.requestBuy(this.day, UU))
        }, this.snapshot = this.buildSnapshot()
      }
      Gu(UU) {
        if (this.received = !0, this.day = UU.smugglerDay, this.deals = UU.smugglerDeals, this.rivets = UU.smugglerRivetsOwned, this.crests = UU.smugglerCrestsOwned, this.soldOut = new Set(UU.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + UU.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === UU.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = UU.smugglerBoughtSlot, null !== UU.smugglerBoughtSlot) {
          var jU, eU;
          const nU = this.deals[UU.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === nU ? "" : this.dealName(nU),
              amount: String(null !== (jU = null === nU || void 0 === nU ? void 0 : nU.smugglerDealAmount) && void 0 !== jU ? jU : 0)
            }
          }, this.boughtCount++, null === (eU = this.onBought) || void 0 === eU || eU.call(this)
        } else null !== UU.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: UU.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(UU, jU, eU) {
        this.translate = UU, void 0 !== eU && (this.itemName = eU), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(UU) {
        if (null !== UU.smugglerDealUniqueName) return UU.smugglerDealUniqueName;
        const jU = en[UU.smugglerDealItem];
        return void 0 === jU ? this.itemName(UU.smugglerDealItem) : this.translate(jU)
      }
      canAfford(UU) {
        return UU.smugglerDealRivets <= this.rivets && UU.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((UU, jU) => ({
            slot: jU,
            itemName: UU.smugglerDealItem,
            displayName: this.dealName(UU),
            enchantmentTier: UU.smugglerDealEnchantmentTier,
            amount: UU.smugglerDealAmount,
            rivets: UU.smugglerDealRivets,
            crests: UU.smugglerDealCrests,
            soldOut: this.soldOut.has(jU),
            justBought: this.boughtSlot === jU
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
    const Fn = "skyblockPassageView",
      On = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function pn(UU, jU) {
      return UU(On[jU])
    }

    function Kn(UU, jU, eU, nU) {
      const FU = Math.ceil((eU - nU) / 864e5),
        OU = pn(UU, jU);
      return FU > 1 ? UU("skyblockGame:passageNextDays", {
        phase: OU,
        days: String(FU)
      }) : UU("skyblockGame:passageNextSoon", {
        phase: OU
      })
    }
    class Tn extends wU {
      constructor(UU, jU, eU, nU) {
        let FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(UU, eU, nU), this.translate = jU, this.now = FU, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = UU => UU, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      Gu(UU) {
        this.message = UU, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(UU, jU, eU) {
        this.translate = UU, void 0 !== eU && (this.itemName = eU), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(UU) {
        return {
          itemName: UU.passageFish,
          displayName: this.itemName(UU.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(UU.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const UU = this.message;
        return null === UU ? {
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
          phase: UU.passagePhase,
          phaseName: pn(this.translate, UU.passagePhase),
          visitors: UU.passageVisitors.map((UU => this.describe(UU))),
          resting: this.describe(UU.passageResting),
          nextPhase: UU.passageNextPhase,
          next: Kn(this.translate, UU.passageNextPhase, UU.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const wn = "skyblockKeepersChairView";
    class qn extends wU {
      constructor(UU, jU, eU, FU, OU) {
        let pU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(UU, eU, FU), this.translate = jU, this.requestAim = OU, this.now = pU, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = UU => UU, this.aim = UU => {
          !this.awaitingReply && this.open && this.atChair && UU !== this.favoured && (null === UU || this.islands.some((jU => jU.keepersChairIslandId === UU && jU.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), nU.c), this.emit(), this.requestAim(UU))
        }, this.snapshot = this.buildSnapshot()
      }
      Gu(UU) {
        var jU, eU;
        this.received = !0;
        const nU = this.favoured,
          FU = this.atChair;
        var OU;
        return this.islands = UU.keepersChairIslands, this.favoured = UU.keepersChairFavoured, this.passage = null !== (jU = UU.keepersChairPassage) && void 0 !== jU ? jU : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (eU = UU.keepersChairAtChair) || void 0 === eU || eU, "place" === UU.keepersChairMessageKind ? (!FU && this.atChair && "refused" === (null === (OU = this.status) || void 0 === OU ? void 0 : OU.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === UU.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== UU.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: UU.keepersChairRefusalKey,
          island: null
        } : this.favoured !== nU && (this.status = null === this.favoured ? {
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
      receivePassage(UU) {
        this.received && (this.passage = UU, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(UU, jU, eU) {
        this.translate = UU, void 0 !== eU && (this.itemName = eU), this.emit()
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
      islandName(UU) {
        const jU = this.islands.find((jU => jU.keepersChairIslandId === UU));
        return void 0 === jU ? UU : this.translate(jU.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const UU = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          jU = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((UU => {
            const jU = UU.keepersChairFeaturedFish;
            return {
              id: UU.keepersChairIslandId,
              name: this.translate(UU.keepersChairIslandNameKey),
              relit: UU.keepersChairIslandRelit,
              featuredFish: null === jU ? null : {
                itemName: jU,
                displayName: this.itemName(jU)
              },
              favoured: UU.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === UU ? null : {
            tone: UU.tone,
            text: this.translate(UU.key, null === UU.island ? void 0 : {
              island: this.islandName(UU.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === jU ? null : {
            phase: jU.keepersChairPassagePhase,
            phaseName: pn(this.translate, jU.keepersChairPassagePhase),
            nextPhase: jU.keepersChairPassageNextPhase,
            next: Kn(this.translate, jU.keepersChairPassageNextPhase, jU.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const un = "skyblockReachLogView",
      An = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      Jn = "Caught Fish",
      Wn = [1, 2, 4];

    function an(UU, jU) {
      return UU.map((UU => ({
        ...UU,
        reachLogPageFish: UU.reachLogPageFish.map((UU => ({
          ...UU,
          reachLogFishFresh: jU(UU)
        })))
      })))
    }
    class zn extends wU {
      constructor(UU, jU, eU, FU, OU) {
        super(UU, eU, FU), this.translate = jU, this.requestOpen = OU, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = UU => UU, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), nU.c), this.emit(), this.requestOpen()))
        }, this.selectPage = UU => {
          this.pages.some((jU => jU.reachLogIslandId === UU)) && (this.selected = UU, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      Gu(UU) {
        if (this.received = !0, "status" === UU.reachLogMessageKind) return !0 === UU.reachLogNews && this.markNews(), this.serverFresh = UU.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const jU = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== UU.reachLogMessageKind)
          if (this.pageViews = null, this.pages = an(UU.reachLogPages, (UU => UU.reachLogFishFresh || this.heldFresh.has(UU.reachLogFishItem))), this.letGoShown = UU.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, jU) this.showPages();
          else {
            for (const UU of this.pages)
              for (const jU of UU.reachLogPageFish) jU.reachLogFishFresh && this.heldFresh.add(jU.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(UU, jU, eU) {
        this.translate = UU, this.pageViews = null, void 0 !== eU && (this.itemName = eU), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = an(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var UU, jU, eU, nU;
        const FU = this.pages.find((UU => UU.reachLogPageFish.some((UU => UU.reachLogFishFresh))));
        if (void 0 !== FU) return FU.reachLogIslandId;
        if (null !== this.selected && this.pages.some((UU => UU.reachLogIslandId === this.selected))) return this.selected;
        return null !== (UU = null !== (jU = null === (eU = this.pages.filter((UU => UU.reachLogIslandAwake)).at(-1)) || void 0 === eU ? void 0 : eU.reachLogIslandId) && void 0 !== jU ? jU : null === (nU = this.pages[0]) || void 0 === nU ? void 0 : nU.reachLogIslandId) && void 0 !== UU ? UU : null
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
        return this.pages.map((UU => {
          var jU;
          return {
            id: UU.reachLogIslandId,
            name: this.translate(UU.reachLogIslandNameKey),
            awake: UU.reachLogIslandAwake,
            gold: UU.reachLogPageGold,
            caught: UU.reachLogPageFish.filter((UU => UU.reachLogFishCaught && !UU.reachLogFishVisitor)).length,
            total: UU.reachLogPageFish.filter((UU => !UU.reachLogFishVisitor)).length,
            fish: UU.reachLogPageFish.map((UU => {
              const jU = UU.reachLogFishBestKg;
              return {
                itemName: UU.reachLogFishItem,
                name: UU.reachLogFishCaught ? this.itemName(UU.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: UU.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / UU.reachLogFishChance))
                }),
                best: UU.reachLogFishCaught ? null === jU ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: jU.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: UU.reachLogFishMarks,
                ribbons: Wn.map((jU => 0 !== (UU.reachLogFishRibbons & jU))),
                glimmer: 0 !== (8 & UU.reachLogFishRibbons),
                halo: 0 !== (32 & UU.reachLogFishRibbons),
                fresh: UU.reachLogFishFresh,
                visitor: UU.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (jU = UU.reachLogPageReturner) && void 0 !== jU ? jU : null)
          }
        }))
      }
      buildReturner(UU) {
        return null === UU ? null : {
          itemName: UU.reachLogReturnerFishItem,
          line: this.translate(UU.reachLogReturnerLineKey, {
            name: this.translate(UU.reachLogReturnerNameKey),
            trinket: this.translate(UU.reachLogReturnerTrinketKey)
          }),
          back: UU.reachLogReturnerBack
        }
      }
      receivePassagePhase(UU) {
        null !== this.passagePhase && this.passagePhase !== UU && (this.pagesCurrent = !1), this.passagePhase = UU
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const fn = "skyblockLampLightView";
    class tn {
      constructor(UU, jU, eU) {
        this.Au = UU, this.translate = jU, this.requestCommand = eU, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.ll = !1, this.getSnapshot = () => this.snapshot, this.setRelease = UU => {
          UU ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = UU => {
          this.send("buy", UU)
        }, this.socket = UU => {
          this.send("socket", null !== UU && void 0 !== UU ? UU : YU)
        }, this.wearTint = UU => {
          this.send("tint", null !== UU && void 0 !== UU ? UU : YU)
        }, this.setSituation = UU => {
          this.situation = UU, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Gu(UU) {
        if (this.message = UU, null !== UU.lampLightShop && (this.shop = UU.lampLightShop), "open" === UU.lampLightKind && (this.refusalKey = null), "reply" === UU.lampLightKind) {
          var jU, eU;
          const OU = UU.lampLightReplyTag,
            pU = null !== OU && OU === (null === (jU = this.pendingOff) || void 0 === jU ? void 0 : jU.tag);
          var nU, FU;
          if (pU ? this.settleOff() : null !== OU && OU === (null === (eU = this.pending) || void 0 === eU ? void 0 : eU.tag) && this.settleReply(), this.refusalKey = UU.lampLightRefusalKey, null !== UU.lampLightBought && !pU) this.sparkle = {
            id: UU.lampLightBought,
            count: (null !== (nU = null === (FU = this.sparkle) || void 0 === FU ? void 0 : FU.count) && void 0 !== nU ? nU : 0) + 1
          }
        }
        UU.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === UU.lampLightKind && (this.lastGained = UU.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(UU) {
        UU !== this.atChair && (this.atChair = UU, UU && (this.refusalKey = null), this.emit())
      }
      setTranslator(UU, jU) {
        this.translate = UU, this.locale = null !== jU && void 0 !== jU ? jU : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.ll = !0
      }
      send(UU, jU) {
        var eU;
        null === this.pending && "ready" === (null === (eU = this.message) || void 0 === eU ? void 0 : eU.lampLightStatus) && this.atChair && (this.pending = this.request(UU, jU, (() => {
          this.pending = null
        })), this.emit())
      }
      request(UU, jU, eU) {
        const FU = ++this.lastTag,
          OU = setTimeout((() => {
            eU(), this.emit()
          }), nU.c);
        return this.requestCommand({
          lampLightVerb: UU,
          lampLightChoice: jU,
          lampLightCommandTag: FU
        }), {
          tag: FU,
          timeout: OU
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.ll || (this.snapshot = this.buildSnapshot(), this.Au(this.snapshot))
      }
      formatLight(UU) {
        return Math.floor(UU).toLocaleString(this.locale)
      }
      formatPercent(UU) {
        const jU = 100 * UU;
        return jU >= 10 ? Math.round(jU).toLocaleString(this.locale) : jU.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(UU, jU) {
        if ("bite" === UU) return this.translate("skyblockGame:lampLightBite", {
          seconds: (jU.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === UU) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(jU.lampLightRareChance)
        });
        if ("notice" === UU) return null === jU.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(jU.lampLightNoticeChance)
        });
        const eU = "meter" === UU ? jU.lampLightMeterCatches : jU.lampLightBloomCatches;
        return null === eU ? null : this.translate("meter" === UU ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(eU))
        })
      }
      oddsLines(UU, jU) {
        const eU = (UU, jU) => {
            var eU;
            return null !== (eU = {
              bite: jU.lampLightBiteMs,
              rare: jU.lampLightRareChance,
              meter: jU.lampLightMeterCatches,
              bloom: jU.lampLightBloomCatches,
              notice: jU.lampLightNoticeChance
            } [UU]) && void 0 !== eU ? eU : 0
          },
          nU = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          FU = [];
        for (const OU of ["bite", "rare", "meter", "bloom", "notice"]) {
          const pU = this.formatOdds(OU, UU),
            KU = this.formatOdds(OU, jU);
          if (null === pU || null === KU || "bite" !== OU && "rare" !== OU && pU === KU) continue;
          const TU = eU(OU, jU) - eU(OU, UU),
            wU = nU[OU] ? TU < 0 : TU > 0;
          FU.push({
            label: OU,
            before: pU,
            after: KU,
            tone: pU === KU ? "same" : wU ? "better" : "worse"
          })
        }
        return FU
      }
      charmView(UU, jU, eU) {
        const nU = UU.lampLightCharmId.charAt(0).toUpperCase() + UU.lampLightCharmId.slice(1),
          FU = "bloom" === this.situation;
        return {
          id: UU.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${nU}`),
          effect: this.translate(`skyblockGame:lampLightCharm${nU}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(UU.lampLightCharmCost)
          }),
          owned: UU.lampLightCharmOwned,
          affordable: eU >= UU.lampLightCharmCost,
          socketed: jU.lampLightSocketed === UU.lampLightCharmId,
          lines: this.oddsLines(FU ? jU.lampLightBareBloom : jU.lampLightBareOpen, FU ? UU.lampLightCharmBloom : UU.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var UU, jU, eU, nU;
        const FU = this.message,
          OU = "ready" === (null === FU || void 0 === FU ? void 0 : FU.lampLightStatus) ? this.shop : null,
          pU = null !== (UU = null === FU || void 0 === FU ? void 0 : FU.lampLightBalance) && void 0 !== UU ? UU : 0,
          KU = this.atChair,
          TU = "loading" === (null === FU || void 0 === FU ? void 0 : FU.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === FU || void 0 === FU ? void 0 : FU.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          wU = "ready" !== (null === FU || void 0 === FU ? void 0 : FU.lampLightStatus) || KU ? null !== (jU = this.refusalKey) && void 0 !== jU ? jU : TU : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== FU && "locked" !== FU.lampLightStatus,
          status: null !== (eU = null === FU || void 0 === FU ? void 0 : FU.lampLightStatus) && void 0 !== eU ? eU : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(pU)
          }),
          releasing: null !== (nU = null === FU || void 0 === FU ? void 0 : FU.lampLightReleasing) && void 0 !== nU && nU,
          gained: null === FU || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === FU || void 0 === FU ? void 0 : FU.lampLightStatus) && KU && null === this.pending,
          situation: this.situation,
          shop: null === OU ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: OU.lampLightOddsRod,
              island: this.translate(OU.lampLightIslandNameKey)
            }),
            heldRod: null !== OU.lampLightHeldRod,
            charms: OU.lampLightCharms.map((UU => this.charmView(UU, OU, pU))),
            tints: OU.lampLightTints.map((UU => {
              const jU = UU.lampLightTintId,
                [eU, nU, FU] = UU.lampLightTintColour;
              return {
                id: jU,
                name: this.translate(`skyblockGame:lampLightTint${jU.charAt(0).toUpperCase()}${jU.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(UU.lampLightTintCost)
                }),
                owned: UU.lampLightTintOwned,
                affordable: pU >= UU.lampLightTintCost,
                wearing: OU.lampLightTint === jU,
                colour: `rgb(${eU}, ${nU}, ${FU})`
              }
            })),
            wearingIslandColours: null === OU.lampLightTint
          },
          notice: null === wU ? null : this.translate(wU),
          sparkle: this.sparkle
        }
      }
    }
    const Hn = "skyblockMagmawardView";
    class Dn {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Au = UU, this.now = jU, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = gU.map((() => 0)), this.wornAt = gU.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      Gu(UU) {
        var jU, eU;
        const nU = gU.map(((jU, eU) => !0 === UU.magmawardPiecesWorn[eU]));
        if (!nU.includes(!0)) return this.snapshot = null, void this.Au(null);
        const FU = this.now(),
          OU = this.snapshot;
        null === OU && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const pU = UU.magmawardFuelCarried,
          KU = !nU.includes(!1);
        let TU = null !== (jU = null === OU || void 0 === OU ? void 0 : OU.pulse) && void 0 !== jU ? jU : null,
          wU = null !== (eU = null === OU || void 0 === OU ? void 0 : OU.flare) && void 0 !== eU ? eU : null;
        UU.magmawardFuelBurned ? (TU = "burn", wU = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = FU, this.flareAt = FU) : null !== OU && pU > OU.fuel && (TU = "gain", this.pulseToken++, this.pulseAt = FU), KU && null !== OU && !OU.fullSet && (wU = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = FU, this.setLitAt = FU);
        const qU = gU.map(((UU, jU) => (nU[jU] && null !== OU && !OU.pieces[jU].worn && (this.wornTokens[jU]++, this.wornAt[jU] = FU), {
          itemName: UU,
          worn: nU[jU],
          wornToken: this.wornTokens[jU],
          justWorn: nU[jU] && this.isPlaying(this.wornAt[jU], FU)
        })));
        this.snapshot = {
          pieces: qU,
          wornCount: nU.filter(Boolean).length,
          fullSet: KU,
          fuel: pU,
          fuelState: pU <= 0 ? "empty" : pU <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, FU) ? TU : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, FU) ? wU : null,
          flareToken: this.flareToken,
          setLit: KU && this.isPlaying(this.setLitAt, FU),
          setLitToken: this.setLitToken
        }, this.Au(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Au(null)
      }
      isPlaying(UU, jU) {
        return jU - UU < 1200
      }
    }
    const Rn = "skyblockGlowtideView";
    class Ln {
      constructor(UU) {
        this.Au = UU, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = UU => {
          this.arrow = UU, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      Gu(UU) {
        this.bloom = UU.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.Au(null))
      }
      afterRender(UU, jU) {
        const eU = this.bloom;
        if (null === eU || null === UU) return;
        const nU = eU.glowtideBloomX - UU[0],
          FU = eU.glowtideBloomZ - UU[2],
          OU = Math.hypot(nU, FU),
          pU = this.snapshot,
          KU = null !== pU && void 0 !== pU && pU.inRange ? 1 : 0,
          TU = OU <= 12.5 + KU && UU[1] - eU.glowtideBloomY <= 10 + KU;
        !TU || null !== pU && void 0 !== pU && pU.inRange || this.inRangeToken++;
        const wU = {
          colour: eU.glowtideBloomColour,
          inRange: TU,
          distance: Math.round(OU),
          inRangeToken: this.inRangeToken
        };
        (null === pU || wU.colour !== pU.colour || wU.inRange !== pU.inRange || !TU && wU.distance !== pU.distance) && (this.snapshot = wU, this.Au(wU));
        const qU = AU.e.computeShortestRotation(jU, (0, AU.Ab)([nU, 0, FU]));
        null === this.arrow || Math.abs(qU - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${qU}rad)`, this.arrowTurn = qU)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.Au(null)
      }
    }
    const Sn = "skyblockGlowMeterView";
    class cn {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Au = UU, this.now = jU, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      Gu(UU) {
        const jU = this.now(),
          {
            glowMeterFill: eU,
            glowMeterCapacity: nU
          } = UU,
          FU = eU >= nU,
          OU = this.snapshot;
        null !== OU && (FU && !OU.full && (this.fullToken++, this.fullAt = jU), OU.full && !FU ? (this.burstToken++, this.burstAt = jU) : eU > OU.fill && (this.gainToken++, this.gainAt = jU)), this.snapshot = {
          fill: eU,
          capacity: nU,
          ratio: Math.min(1, Math.max(0, eU / nU)),
          full: FU,
          rares: UU.glowMeterRares,
          ready: FU && this.isPlaying(this.fullAt, jU),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, jU),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, jU),
          gainToken: this.gainToken
        }, this.Au(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Au(null)
      }
      isPlaying(UU, jU) {
        return jU - UU < 2e3
      }
    }
    const Nn = "skyblockHushWaitView";
    class Xn {
      constructor(UU) {
        this.Au = UU, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      Gu(UU) {
        let {
          hushWaitMs: jU,
          hushWaitTotalMs: eU,
          hushWaitLines: nU
        } = UU;
        if (this.clearTimers(), this.token++, 0 === nU.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (jU <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: nU[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const FU = Math.max(null !== eU && void 0 !== eU ? eU : jU, jU),
          OU = FU - jU,
          pU = UU => FU * UU / nU.length,
          KU = UU => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: FU,
              elapsedMs: OU,
              line: nU[UU],
              lineIndex: UU
            })
          };
        let TU = 0;
        for (; TU + 1 < nU.length && pU(TU + 1) <= OU;) TU++;
        KU(TU);
        for (let wU = TU + 1; wU < nU.length; wU++) this.later(pU(wU) - OU, (() => {
          KU(wU)
        }));
        this.later(jU, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(UU) {
        this.snapshot = UU, this.Au(UU)
      }
      later(UU, jU) {
        this.timers.push(setTimeout(jU, UU))
      }
      clearTimers() {
        for (const UU of this.timers) clearTimeout(UU);
        this.timers = []
      }
    }
    const En = "skyblockTideChartsView",
      Bn = 36e5,
      Zn = 864e5;

    function rn(UU, jU, eU) {
      const [nU, FU, OU, pU] = UU.tideChartArea, KU = Math.floor(jU), TU = Math.floor(eU);
      return KU >= nU && KU <= OU && TU >= FU && TU <= pU
    }

    function Yn(UU, jU, eU) {
      const [nU, FU, OU, pU] = UU.tideChartWater;
      return function(UU, jU, eU, nU, FU, OU) {
        const pU = 4 - QU(Math.floor(FU) - (UU - eU), eU);
        return 5 * QU(Math.floor(OU) - (jU - nU), nU) + pU
      }(nU, FU, OU, pU, jU, eU)
    }

    function In(UU, jU, eU) {
      const nU = UU.tideCharts;
      for (let FU = 0; FU < nU.length; FU++)
        if (rn(nU[FU], jU, eU)) return nU[FU];
      return null
    }

    function Gn(UU, jU, eU) {
      const nU = Math.max(0, jU - eU);
      return nU > Zn ? UU("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(nU / Zn))
      }) : nU > Bn ? UU("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(nU / Bn))
      }) : UU("skyblockGame:tideChartsTurnSoon")
    }
    class hn extends wU {
      constructor(UU, jU, eU, nU) {
        let FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(UU, eU, nU), this.translate = jU, this.now = FU, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.Jl = UU => {
          this.picked = UU, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Gu(UU) {
        const jU = this.message;
        if (null !== jU)
          for (const nU of UU.tideCharts) {
            var eU;
            const UU = jU.tideCharts.find((UU => UU.tideChartIsland === nU.tideChartIsland)),
              FU = nU.tideChartLit & ~(null !== (eU = null === UU || void 0 === UU ? void 0 : UU.tideChartLit) && void 0 !== eU ? eU : 0);
            void 0 !== UU && 0 !== FU && (this.pulse = {
              island: nU.tideChartIsland,
              cells: FU,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = UU, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(UU, jU) {
        var eU;
        const nU = null === this.message || Number.isNaN(UU) ? null : In(this.message, UU, jU),
          FU = null !== (eU = null === nU || void 0 === nU ? void 0 : nU.tideChartIsland) && void 0 !== eU ? eU : null,
          OU = null === nU ? -1 : function(UU, jU, eU) {
            const [nU, FU, OU, pU] = UU.tideChartWater;
            return function(UU, jU, eU, nU, FU, OU, pU) {
              return ((FU - UU) / (eU + pU)) ** 2 + ((OU - jU) / (nU + pU)) ** 2 <= 1
            }(nU, FU, OU, pU, jU, eU, 2) ? Yn(UU, jU, eU) : -1
          }(nU, UU, jU);
        return (FU !== this.hereIsland || OU !== this.hereCell) && (this.hereIsland = FU, this.hereCell = OU, null !== FU && (this.lastIsland = FU), !0)
      }
      afterRender(UU) {
        if (null === this.message) return;
        this.lastX = null === UU ? Number.NaN : UU[0], this.lastZ = null === UU ? Number.NaN : UU[2];
        const jU = this.locate(this.lastX, this.lastZ),
          eU = this.expirePulses();
        (jU || eU || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const UU = this.now();
        return !(!this.open || UU - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = UU, Gn(this.translate, this.message.tideChartTurnsInMs, UU - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(UU, jU) {
        const eU = null === this.message ? null : In(this.message, UU, jU);
        if (null === eU) return;
        const nU = Yn(eU, UU, jU);
        0 === (eU.tideChartPreBlank & 1 << nU) && (this.cast = {
          island: eU.tideChartIsland,
          cell: nU,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const UU = this.now();
        let jU = !1;
        return 0 !== this.pulse.cells && UU - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, jU = !0), null !== this.cast && UU - this.cast.atMs >= 1500 && (this.cast = null, jU = !0), jU
      }
      setTranslator(UU) {
        this.translate = UU, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(UU, jU) {
        var eU;
        return null !== (eU = UU.tideCharts.find((UU => UU.tideChartIsland === jU))) && void 0 !== eU ? eU : null
      }
      describe(UU) {
        var jU, eU, nU;
        const FU = UU.tideChartIsland,
          OU = [];
        for (let lU = 0; lU < 25; lU++) {
          const jU = 1 << lU;
          0 !== (UU.tideChartLit & jU) ? OU.push("lit") : 0 !== (UU.tideChartClear & jU) ? OU.push("clear") : 0 !== (UU.tideChartPreBlank & jU) ? OU.push("shore") : OU.push("water")
        }
        const pU = function(UU) {
            let jU = 0;
            for (let eU = UU >>> 0; 0 !== eU; eU &= eU - 1) jU++;
            return jU
          }(UU.tideChartLit),
          KU = UU.tideChartInkCount,
          TU = this.translate(UU.tideChartIslandNameKey),
          wU = this.translate("skyblockGame:tideChartsLit", {
            lit: String(pU),
            ink: String(KU)
          }),
          qU = null === UU.tideChartPictureNameKey ? null : this.translate(UU.tideChartPictureNameKey),
          uU = this.hereIsland === FU && -1 !== this.hereCell ? this.hereCell : null,
          AU = [`${TU}: ${wU}.`];
        if (null !== qU && AU.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: qU
          })), null !== uU) {
          const UU = Math.floor(uU / 5) + 1,
            jU = uU % 5 + 1;
          AU.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(UU),
            column: String(jU)
          }))
        }
        return {
          island: FU,
          islandName: TU,
          cells: OU,
          hereCell: uU,
          lit: pU,
          ink: KU,
          litText: wU,
          pictureName: qU,
          gridLabel: AU.join(" "),
          pulseCells: this.pulse.island === FU ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (jU = this.cast) || void 0 === jU ? void 0 : jU.island) === FU ? this.cast.cell : null,
          castToken: null !== (eU = null === (nU = this.cast) || void 0 === nU ? void 0 : nU.token) && void 0 !== eU ? eU : 0
        }
      }
      buildSnapshot() {
        var UU, jU, eU;
        const nU = this.message;
        if (null === nU || 0 === nU.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const FU = this.findChart(nU, this.hereIsland),
          OU = null !== (UU = null !== (jU = null !== (eU = this.findChart(nU, this.open ? this.picked : null)) && void 0 !== eU ? eU : FU) && void 0 !== jU ? jU : this.findChart(nU, this.lastIsland)) && void 0 !== UU ? UU : nU.tideCharts[0],
          pU = null === FU ? null : this.describe(FU);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: pU,
          card: OU === FU ? pU : this.describe(OU),
          turnsText: Gn(this.translate, nU.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(nU.tideChartBookCount)
          }),
          tabs: nU.tideCharts.map((UU => ({
            island: UU.tideChartIsland,
            name: this.translate(UU.tideChartIslandNameKey),
            selected: UU.tideChartIsland === OU.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const Vn = "skyblockRegularsView",
      yn = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      gn = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function Qn(UU, jU) {
      return "given" === UU ? jU.given : "owed" === UU ? jU.owed : jU.goal
    }
    class Cn extends wU {
      constructor(UU, jU, eU, nU) {
        super(UU, eU, nU), this.translate = jU, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = UU => UU, this.openIsland = UU => {
          this.selected = UU, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = UU => {
          this.selected = UU, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Gu(UU) {
        this.message = UU, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const UU = this.openedFromReachLog;
        return this.openedFromReachLog = !1, UU
      }
      setTranslator(UU, jU, eU) {
        this.translate = UU, void 0 !== eU && (this.itemName = eU), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(UU, jU, eU) {
        return {
          text: this.translate(Qn(UU, jU), eU),
          given: "given" === UU
        }
      }
      describeRegular(UU, jU) {
        const eU = this.translate,
          nU = null !== UU.regularKg,
          FU = UU.regularMeetings,
          OU = nU ? 0 === FU ? eU("skyblockGame:regularsNotMet") : 1 === FU ? eU("skyblockGame:regularsMeetingsOne") : eU("skyblockGame:regularsMeetings", {
            count: FU
          }) : "";
        return {
          id: UU.regularId,
          name: eU(UU.regularNameKey),
          line: eU(UU.regularLineKey),
          itemName: UU.regularFishItem,
          fishName: this.itemName(UU.regularFishItem),
          tagged: nU,
          size: null === UU.regularKg ? eU("skyblockGame:regularsNotTagged") : eU("skyblockGame:regularsSize", {
            kg: UU.regularKg.toFixed(1)
          }),
          meetings: OU,
          chance: eU("skyblockGame:regularsChance", {
            count: UU.regularOneInCasts
          }),
          resting: UU.regularRestingToday,
          gifts: [{
            text: eU("skyblockGame:regularsGiftFlare"),
            given: FU >= 3
          }, this.describeGift(UU.regularTintGift, yn, {
            tint: eU(UU.regularTintNameKey)
          })],
          history: [...UU.regularHistory].reverse().map((UU => {
            const nU = UU.regularMeetingKg.toFixed(1),
              FU = jU - UU.regularMeetingDay;
            return FU <= 0 ? eU("skyblockGame:regularsToday", {
              kg: nU
            }) : eU("skyblockGame:regularsDaysAgo", {
              days: FU,
              kg: nU
            })
          }))
        }
      }
      describeIsland(UU, jU) {
        return {
          id: UU.regularsIslandId,
          name: this.translate(UU.regularsIslandNameKey),
          charm: this.describeGift(UU.regularsCharmGift, gn, {
            charm: this.translate(UU.regularsCharmNameKey)
          }),
          regulars: UU.regularsList.map((UU => this.describeRegular(UU, jU)))
        }
      }
      buildSnapshot() {
        var UU, jU, eU, nU;
        const FU = this.message;
        if (null === FU) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const OU = FU.regularsIslands.map((UU => this.describeIsland(UU, FU.regularsToday))),
          pU = null !== (UU = null !== (jU = null === (eU = OU.find((UU => UU.id === this.selected))) || void 0 === eU ? void 0 : eU.id) && void 0 !== jU ? jU : null === (nU = OU[0]) || void 0 === nU ? void 0 : nU.id) && void 0 !== UU ? UU : "";
        return {
          enabled: !0,
          open: this.open,
          selected: pU,
          islands: OU
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const mn = "skyblockHiddenWatersView";
    class kn {
      constructor(UU) {
        this.Au = UU, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      Gu(UU) {
        this.snapshot = function(UU) {
          const [jU, eU] = UU.hiddenWatersMapSize, nU = (UU, nU) => ({
            left: 1 - UU / jU,
            top: nU / eU
          }), FU = new Map;
          for (const [pU, KU] of UU.hiddenWatersGlimpses) {
            var OU;
            const UU = null !== (OU = FU.get(pU)) && void 0 !== OU ? OU : [];
            UU.push(KU), FU.set(pU, UU)
          }
          return {
            found: UU.hiddenWatersFound,
            total: UU.hiddenWatersTotal,
            aspect: eU / jU,
            pins: UU.hiddenWatersPins.map((UU => {
              let [jU, eU] = UU;
              return nU(jU, eU)
            })),
            islands: UU.hiddenWatersIslands.map((UU => {
              let [FU, OU, pU, KU] = UU;
              const {
                left: TU,
                top: wU
              } = nU(pU + 1, OU);
              return {
                left: TU,
                top: wU,
                width: (pU + 1 - FU) / jU,
                height: (KU + 1 - OU) / eU
              }
            })),
            glimpses: FU
          }
        }(UU), this.Au(this.snapshot)
      }
    }
    const sn = "skyblockDialogueView";
    class bn extends wU {
      constructor(UU, jU, eU, nU, FU) {
        super(UU, eU, nU), this.translate = jU, this.requestDialogue = FU, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = UU => {
          this.selection = {
            kind: "quest",
            questId: UU
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = UU => {
          this.selection = {
            kind: "character",
            npcId: UU
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Gu(UU) {
        this.received = !0, this.scripts = UU.questDialogueScripts, this.speakers = new Map(UU.questDialogueSpeakers.map((UU => [UU.dialogueSpeakerId, UU]))), this.emit()
      }
      setTranslator(UU) {
        this.translate = UU, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var UU;
        const jU = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...jU,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const eU = this.selection;
        if ("quest" === eU.kind) {
          const UU = this.scripts.find((UU => UU.dialogueQuestId === eU.questId));
          return {
            ...jU,
            characters: [],
            questFocus: eU.questId,
            conversations: UU ? [this.conversation(UU)] : []
          }
        }
        const nU = [];
        for (let OU = this.scripts.length - 1; OU >= 0; OU--) {
          const UU = this.scripts[OU].dialogueLines;
          for (let jU = UU.length - 1; jU >= 0; jU--) nU.includes(UU[jU].dialogueSpeakerId) || nU.push(UU[jU].dialogueSpeakerId)
        }
        const FU = null !== eU.npcId && nU.includes(eU.npcId) ? eU.npcId : null !== (UU = nU[0]) && void 0 !== UU ? UU : null;
        return {
          ...jU,
          characters: nU.map((UU => {
            var jU, eU;
            return {
              id: UU,
              styling: null !== (jU = null === (eU = this.speakers.get(UU)) || void 0 === eU ? void 0 : eU.dialogueSpeakerStyling) && void 0 !== jU ? jU : UU,
              selected: UU === FU
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((UU => UU.dialogueLines.some((UU => UU.dialogueSpeakerId === FU)))).map((UU => this.conversation(UU))).reverse()
        }
      }
      conversation(UU) {
        let jU = null;
        return {
          questId: UU.dialogueQuestId,
          questName: this.translate(UU.dialogueQuestNameKey),
          completed: UU.dialogueQuestCompleted,
          lines: UU.dialogueLines.map(((UU, eU) => {
            var nU;
            const FU = UU.dialogueSpeakerId === jU || null === (nU = this.speakers.get(UU.dialogueSpeakerId)) || void 0 === nU ? void 0 : nU.dialogueSpeakerStyling;
            return jU = UU.dialogueSpeakerId, {
              key: eU,
              display: {
                line: {
                  translationKey: UU.dialogueLineKey,
                  params: this.params(UU.dialogueLineParams)
                },
                speakerName: FU,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(UU) {
        if (void 0 !== UU) return Object.fromEntries(Object.entries(UU).map((UU => {
          let [jU, eU] = UU;
          return [jU, "string" === typeof eU ? eU : this.translate(eU.translationKey)]
        })))
      }
    }
    var Mn = eU(763),
      xn = eU(1609),
      vn = eU(113);
    const Pn = "skyblockAutographsView";

    function dn(UU) {
      const jU = Mn.k[UU];
      return {
        label: jU.chatTag.map((UU => UU.str)).join(""),
        icon: jU.icon,
        colour: jU.mainRGB
      }
    }
    class UF extends wU {
      constructor(UU) {
        let jU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = jU, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      Gu(UU) {
        this.signatures = UU.autographSignatures, UU.autographOpen ? this.show() : this.emit()
      }
      setTranslator(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = jU, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var UU;
        const jU = null !== (UU = this.signatures) && void 0 !== UU ? UU : [],
          eU = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          nU = [...jU].sort(((UU, jU) => Number(null !== jU.autographRank) - Number(null !== UU.autographRank) || jU.autographSignedAtMs - UU.autographSignedAtMs)).map((UU => ({
            key: `${UU.autographSignedAtMs}|${UU.autographSignerName}`,
            name: (0, xn.d)(UU.autographSignerName, !vn.featureFlags.canSeeRealPlayerNames),
            rank: null === UU.autographRank ? null : dn(UU.autographRank),
            signedOn: eU.format(UU.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: nU,
          total: nU.length,
          rankTotal: nU.filter((UU => null !== UU.rank)).length
        }
      }
    }
    const jF = "skyblockHudView",
      eF = () => {},
      nF = {
        getItem: () => null,
        setItem: eF,
        removeItem: eF
      };
    class FF {
      constructor(UU) {
        let {
          translate: jU,
          translateWithIcons: eU,
          setMenuOpen: nU = eF,
          dismissMenu: FU = () => {
            nU(!1)
          },
          publishSkills: OU = eF,
          publishQuests: pU = eF,
          publishQuestNotification: KU = eF,
          publishDungeons: TU = eF,
          publishCollections: wU = eF,
          publishMap: qU = eF,
          publishHud: AU = eF,
          publishPortalTransit: lU = eF,
          publishDailyReward: JU = eF,
          publishMailbox: WU = eF,
          publishQuestGraph: aU = eF,
          publishForge: zU = eF,
          publishSmuggler: fU = eF,
          publishKeepersChair: tU = eF,
          publishReachLog: HU = eF,
          publishLampLight: DU = eF,
          publishMagmaward: LU = eF,
          publishGlowtide: SU = eF,
          publishGlowMeter: cU = eF,
          publishHushWait: NU = eF,
          publishPassage: XU = eF,
          publishTideCharts: oU = eF,
          publishRegulars: EU = eF,
          publishHiddenWaters: BU = eF,
          publishDialogue: ZU = eF,
          publishAutographs: rU = eF,
          isLoadingScreenUp: YU = () => !1,
          onDailyRewardCoinLanded: IU = eF,
          onDailyRewardStarted: GU = eF,
          onDailyRewardFinished: hU = eF,
          onDailyRewardItemLanded: VU = eF,
          onMailboxStarted: yU = eF,
          journeyStorage: iU = nF,
          requestTracking: gU = eF,
          requestTravel: QU = eF,
          requestDungeonEnter: CU = eF,
          requestQuestJump: mU = eF,
          requestQuestArrive: kU = eF,
          requestForge: sU = eF,
          requestSmuggle: bU = eF,
          requestKeepersChairAim: MU = eF,
          requestReachLogOpen: xU = eF,
          requestLampLight: vU = eF,
          requestDialogue: PU = eF
        } = UU;
        this.navigation = void 0, this.map = void 0, this.compass = new RU, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = UU => UU, this.close = () => {
          for (const UU of this.panels) UU.close()
        }, this.setMenuOpen = nU, this.publishHud = AU, this.portalTransit = new Re(lU, iU), this.magmaward = new Dn(LU), this.glowtide = new Ln(SU), this.glowMeter = new cn(cU), this.hushWait = new Xn(NU), this.dailyReward = new ce(JU, (() => YU() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (UU => {
          this.quests.setNotificationsHeld(UU)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), IU, GU, hU, VU);
        const dU = UU => {
          this.panels.some((UU => UU.isOpen())) || (UU ? FU() : this.setMenuOpen(!1))
        };
        this.skills = new Cj(OU, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), jU, void 0, void 0, dU), this.quests = new Mj(pU, gU, jU, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, dU, KU), this.dungeons = new Pj(TU, jU, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, dU, CU), this.collections = new te(wU, jU, (() => {
          this.beforePanelOpen(this.collections)
        }), dU), this.map = new uU(qU, QU, jU, (() => {
          this.beforePanelOpen(this.map)
        }), dU), this.questGraph = new Ie(aU, jU, (() => {
          this.beforePanelOpen(this.questGraph)
        }), dU, mU, kU, iU), this.forge = new Un(zU, jU, (() => {
          this.beforePanelOpen(this.forge)
        }), dU, sU), this.smuggler = new nn(fU, jU, (() => {
          this.beforePanelOpen(this.smuggler)
        }), dU, bU), this.lampLight = new tn(DU, jU, vU), this.keepersChair = new qn(tU, jU, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (UU => {
          this.lampLight.onChairClosed(), dU(UU)
        }), MU), this.reachLog = new zn(HU, jU, (() => {
          this.beforePanelOpen(this.reachLog)
        }), dU, xU), this.passage = new Tn(XU, jU, (() => {
          this.beforePanelOpen(this.passage)
        }), dU), this.tideCharts = new hn(oU, jU, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), dU), this.regulars = new Cn(EU, jU, (() => {
          this.beforePanelOpen(this.regulars)
        }), (UU => {
          this.regulars.takeReturnToReachLog() && !UU && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), dU(UU)
        })), this.hiddenWaters = new kn(BU), this.dialogue = new bn(ZU, jU, (() => {
          this.beforePanelOpen(this.dialogue)
        }), dU, PU), this.autographs = new UF(rU, (() => {
          this.beforePanelOpen(this.autographs)
        }), dU), this.mailbox = new Ee(WU, (() => YU() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), yU), this.quests.translateWithIcons = null !== eU && void 0 !== eU ? eU : null, this.skills.onLevelUp = UU => {
          this.quests.notify(UU)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new gj(this.map, this.quests, this.compass, jU)
      }
      getHudSnapshot() {
        const UU = this.hudSnapshot,
          jU = this.dailyReward.getHeldCoins();
        return null === UU || jU <= 0 || !("hudPurseCoins" in UU) ? UU : {
          ...UU,
          hudPurseCoins: Math.max(0, UU.hudPurseCoins - jU)
        }
      }
      receiveHud(UU) {
        this.hudSnapshot = UU, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(UU) {
        this.setMenuOpen(!0);
        const jU = UU === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = UU;
        for (const eU of this.panels) eU === UU || jU && eU === this.reachLog || eU.close();
        this.openingPanel = null
      }
      setTranslator(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jU => this.resolveItemName(jU, UU);
        this.quests.translateWithIcons = null !== eU && void 0 !== eU ? eU : null, this.navigation.setTranslator(UU, jU), this.lampLight.setTranslator(UU, jU), this.mailbox.setItemName(nU);
        for (const FU of this.panels) FU.setTranslator(UU, jU, nU)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const UU of this.panels) UU.dispose()
      }
    }
    var OF = eU(1406),
      pF = eU.n(OF),
      KF = eU(15),
      TF = eU(42433),
      wF = eU(6554),
      qF = eU(2841),
      uF = eU(2648),
      AF = eU(39448),
      lF = eU(1527),
      JF = eU(1970),
      WF = eU(1435);

    function aF(UU) {
      let {
        controller: jU,
        minimap: eU,
        children: nU
      } = UU;
      const FU = (0, JF.i)(jF, jU.getHudSnapshot()),
        [OU, pU] = (0, SU.useState)(jU.skills.getSnapshot().overallLevel);
      (0, JF.f)(Qj, (UU => {
        pU(UU.overallLevel)
      }));
      const KU = (0, SU.useRef)(null);
      (0, JF.f)(Se, (UU => {
        ! function(UU, jU) {
          if (null === UU || "function" !== typeof UU.animate) return;
          const eU = jU ? 1.35 : 1.15;
          UU.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${eU})`
          }, {
            transform: "scale(1)"
          }], {
            duration: jU ? 320 : 160,
            easing: "ease-out"
          }), UU.classList.toggle("Receiving", !jU), jU && (UU.classList.remove("Shine"), UU.offsetWidth, UU.classList.add("Shine"))
        }(KU.current, UU)
      }));
      const {
        t: TU
      } = (0, lF.P)(), {
        isTouchScreen: wU
      } = (0, KF.p)(["isTouchScreen"]), [qU, uU] = (0, SU.useState)(null);
      return (0, wF.l)(qU, ".SkyblockRightHud"), null !== FU || eU ? (0, WF.jsx)(TF.g, {
        placement: "topRight",
        children: (0, WF.jsxs)("div", {
          className: pF()("SkyblockRightHud", {
            TouchScreen: wU
          }),
          children: [eU, null !== FU && (0, WF.jsxs)("div", {
            ref: uU,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in FU ? (0, WF.jsx)("div", {
              className: "SkyblockHudHelp",
              children: FU.hudHelpText
            }) : (0, WF.jsxs)(WF.Fragment, {
              children: [(0, WF.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, WF.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, WF.jsx)("strong", {
                    style: {
                      color: AU.B.cyanUiText
                    },
                    children: TU(FU.hudZoneNameKey)
                  }), null !== OU && (0, WF.jsx)("span", {
                    style: {
                      color: AU.B.goldUiText
                    },
                    children: TU("skyblockGame:level", {
                      level: (0, AF.g)(OU)
                    })
                  })]
                }), (0, WF.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: KU,
                  children: [(0, WF.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, WF.jsx)(qF.c, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, AF.g)(FU.hudPurseCoins)]
                })]
              }), FU.hudClockText.length > 0 && (0, WF.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, WF.jsx)(uF.c, {
                  text: FU.hudClockText
                })
              })]
            }), nU, "hudZoneNameKey" in FU && (0, WF.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var zF = eU(66868);

    function fF(UU) {
      let {
        controller: jU
      } = UU;
      const {
        t: eU
      } = (0, lF.P)();
      return (0, WF.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: jU.display.mountPlayer,
        title: eU("skyblockGame:mapYouAreHere"),
        children: (0, WF.jsx)(zF.c, {
          icon: "player"
        })
      })
    }
    const tF = eU(67107),
      HF = Object.fromEntries(tF.keys().map((UU => [UU.replace(/^\.\/(.*)\.png$/, "$1"), tF(UU)])));

    function DF(UU, jU) {
      var eU;
      return null !== (eU = HF[UU]) && void 0 !== eU ? eU : HF[jU]
    }

    function RF(UU) {
      let {
        imageKey: jU,
        fallbackImageKey: eU,
        geometryKey: nU,
        alt: FU,
        className: OU
      } = UU;
      const [pU, KU] = (0, SU.useState)((() => function(UU, jU) {
        return [{
          id: 0,
          imageKey: UU,
          geometryKey: jU,
          phase: "shown"
        }]
      }(jU, nU))), TU = function(UU, jU, eU) {
        const nU = UU[UU.length - 1];
        if (nU.imageKey === jU && nU.geometryKey === eU) return UU;
        const FU = {
          id: nU.id + 1,
          imageKey: jU,
          geometryKey: eU,
          phase: "entering"
        };
        return nU.geometryKey === eU ? [{
          ...nU,
          phase: "leaving"
        }, FU] : [FU]
      }(pU, jU, nU);
      return TU !== pU && KU(TU), (0, WF.jsx)(WF.Fragment, {
        children: TU.map((UU => (0, WF.jsx)("img", {
          className: pF()("SkyblockMapTerrainImage", OU, {
            Entering: "entering" === UU.phase,
            Leaving: "leaving" === UU.phase
          }),
          src: DF(UU.imageKey, eU),
          alt: "leaving" === UU.phase ? "" : FU,
          onAnimationEnd: () => {
            KU((jU => function(UU, jU) {
              return UU.flatMap((UU => UU.id !== jU ? [UU] : "leaving" === UU.phase ? [] : [{
                ...UU,
                phase: "shown"
              }]))
            }(jU, UU.id)))
          }
        }, UU.id)))
      })
    }
    var LF = eU(7146),
      SF = eU(1979);

    function cF(UU) {
      if ("Tab" !== UU.key) return;
      const jU = Array.from(UU.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        eU = jU.indexOf(document.activeElement);
      var nU;
      if (UU.shiftKey && eU <= 0) UU.preventDefault(), null === (nU = jU.at(-1)) || void 0 === nU || nU.focus();
      else if (!UU.shiftKey && (-1 === eU || eU === jU.length - 1)) {
        var FU;
        UU.preventDefault(), null === (FU = jU[0]) || void 0 === FU || FU.focus()
      }
    }

    function NF() {
      const UU = (0, SU.useRef)(null);
      return (0, SU.useCallback)((jU => {
        var eU;
        jU ? (UU.current = document.activeElement, jU.focus()) : null === (eU = UU.current) || void 0 === eU || eU.focus()
      }), [])
    }

    function XF(UU) {
      let {
        percent: jU,
        label: eU,
        levelUpToken: nU,
        colour: FU
      } = UU;
      return (0, WF.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": eU,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": jU,
        "aria-valuetext": eU,
        children: [(0, WF.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${jU/100})`
          }
        }), null !== nU && void 0 !== nU && (0, WF.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": FU
          }
        }, nU)]
      })
    }

    function oF(UU) {
      let {
        mount: jU
      } = UU;
      return (0, WF.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: jU,
        hidden: !0,
        children: (0, WF.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, WF.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, WF.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function EF(UU, jU, eU, nU) {
      (0, SU.useLayoutEffect)((() => {
        const FU = UU.current;
        if (!eU || null === jU || void 0 === jU || !jU.local || !FU) return;
        const OU = Array.from(FU.querySelectorAll(".SkyblockMapNode")),
          pU = [...jU.points, ...jU.portals],
          KU = () => {
            const UU = FU.clientWidth,
              eU = FU.clientHeight,
              KU = OU.map(((FU, OU) => {
                const KU = pU[OU];
                return {
                  id: KU.id,
                  portal: OU >= jU.points.length,
                  x: KU.position[0] * UU / 100,
                  y: KU.position[1] * eU / 100,
                  width: FU.offsetWidth / nU,
                  height: FU.offsetHeight / nU
                }
              })),
              TU = new Map(pU.map(((UU, jU) => [UU.id, OU[jU]])));
            for (const jU of function(UU, jU, eU) {
                const nU = [],
                  FU = [...UU].sort(((UU, jU) => Number(jU.portal) - Number(UU.portal) || UU.id.localeCompare(jU.id)));
                for (const OU of FU) {
                  const UU = UU => Math.max(OU.width / 2, Math.min(jU - OU.width / 2, UU)),
                    FU = UU => Math.max(OU.height / 2, Math.min(eU - OU.height / 2, UU)),
                    pU = [UU(OU.x)],
                    KU = [FU(OU.y)];
                  for (const jU of nU) pU.push(UU(jU.x - (jU.width + OU.width) / 2 - 4), UU(jU.x + (jU.width + OU.width) / 2 + 4)), KU.push(FU(jU.y - (jU.height + OU.height) / 2 - 4), FU(jU.y + (jU.height + OU.height) / 2 + 4));
                  let TU = {
                      ...OU,
                      x: pU[0],
                      y: KU[0]
                    },
                    wU = 1 / 0,
                    qU = 1 / 0;
                  for (const jU of new Set(pU))
                    for (const UU of new Set(KU)) {
                      let eU = 0;
                      for (const pU of nU) eU += Math.max(0, (OU.width + pU.width) / 2 + 4 - Math.abs(jU - pU.x)) * Math.max(0, (OU.height + pU.height) / 2 + 4 - Math.abs(UU - pU.y));
                      const FU = (jU - OU.x) ** 2 + (UU - OU.y) ** 2;
                      (eU < wU || eU === wU && FU < qU) && (TU = {
                        ...OU,
                        x: jU,
                        y: UU
                      }, wU = eU, qU = FU)
                    }
                  nU.push(TU)
                }
                return nU
              }(KU, UU, eU)) {
              const UU = TU.get(jU.id);
              UU.style.left = `${jU.x}px`, UU.style.top = `${jU.y}px`
            }
          };
        KU();
        const TU = new ResizeObserver(KU);
        TU.observe(FU);
        for (const UU of OU) TU.observe(UU);
        return () => {
          TU.disconnect()
        }
      }), [UU, jU, eU, nU])
    }
    var BF = eU(66859),
      ZF = eU(66849);

    function rF(UU) {
      var jU, eU, nU, FU;
      let {
        controller: OU,
        navigation: pU
      } = UU;
      const KU = (0, JF.i)(qU, OU.getSnapshot()),
        {
          t: TU
        } = (0, lF.P)(),
        wU = NF(),
        uU = KU.presentation,
        AU = (0, SU.useRef)(null),
        lU = (0, SU.useRef)(null),
        JU = Boolean(KU.open && (null === uU || void 0 === uU ? void 0 : uU.local) && uU.background),
        WU = (0, BF.c)(AU, JU, `${KU.open}|${KU.tab}|${null===uU||void 0===uU||null===(jU=uU.background)||void 0===jU?void 0:jU.geometryKey}`, null !== (eU = null === uU || void 0 === uU || null === (nU = uU.background) || void 0 === nU ? void 0 : nU.ratio) && void 0 !== eU ? eU : 2);
      if (EF(lU, uU, KU.open, WU.view.zoom), !uU || !KU.open) return null;
      const aU = uU.local ? uU.background : null,
        zU = {
          "--map-ratio": String(null !== (FU = null === aU || void 0 === aU ? void 0 : aU.ratio) && void 0 !== FU ? FU : 2),
          backgroundColor: null === aU || void 0 === aU ? void 0 : aU.colour
        },
        fU = {
          "--map-zoom": String(WU.view.zoom),
          transform: `translate(${100*WU.view.x}%, ${100*WU.view.y}%) scale(${WU.view.zoom})`
        };
      return (0, WF.jsx)(LF.d, {
        show: KU.open,
        close: OU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, WF.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: wU,
          onKeyDown: cF,
          children: [(0, WF.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, WF.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, WF.jsx)("h2", {
                id: "skyblockMapTitle",
                children: TU("skyblockGame:map")
              }), uU.minimap && (0, WF.jsx)("p", {
                children: uU.minimap.caption
              })]
            }), (0, WF.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((UU => (0, WF.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": UU === KU.tab ? "true" : void 0,
                className: pF()({
                  Selected: UU === KU.tab
                }),
                "aria-pressed": UU === KU.tab,
                onClick: () => {
                  OU.selectTab(UU)
                },
                children: TU("local" === UU ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, UU)))
            }), (0, WF.jsx)(SF.l, {
              padIgnore: !0,
              onClick: OU.dismiss
            })]
          }), (0, WF.jsx)("div", {
            className: "SkyblockMapBody",
            "data-pad-tab-panel": !0,
            children: (0, WF.jsxs)("div", {
              ref: AU,
              className: pF()("SkyblockMapCanvas", {
                Local: uU.local,
                Overview: !uU.local,
                Zoomed: WU.view.zoom > 1
              }),
              style: zU,
              children: [(0, WF.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: JU ? fU : void 0,
                children: (0, WF.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: lU,
                  children: [aU && (0, WF.jsx)(RF, {
                    className: "SkyblockMapTerrain",
                    imageKey: aU.imageKey,
                    fallbackImageKey: aU.fallbackImageKey,
                    geometryKey: aU.geometryKey,
                    alt: aU.label
                  }), uU.local && (0, WF.jsx)(oF, {
                    mount: pU.display.mountMapSearchArea
                  }), !uU.local && (0, WF.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: uU.connections.map((UU => (0, WF.jsx)("line", {
                      className: pF()({
                        Explored: UU.explored
                      }),
                      x1: UU.start[0],
                      y1: UU.start[1],
                      x2: UU.end[0],
                      y2: UU.end[1]
                    }, UU.id)))
                  }), uU.points.map((UU => {
                    const jU = !uU.local && UU.thumbnail ? HF[UU.thumbnail] : void 0;
                    return (0, WF.jsxs)("div", {
                      className: pF()("SkyblockMapNode", {
                        Current: UU.current
                      }),
                      style: {
                        left: `${UU.position[0]}%`,
                        top: `${UU.position[1]}%`
                      },
                      children: [(0, WF.jsxs)(SF.f, {
                        className: pF()("SkyblockMapPin", {
                          Unknown: !UU.visited,
                          Current: UU.current
                        }),
                        disabled: KU.pending,
                        onClick: () => {
                          OU.travel(UU.travelKind, UU.travelId)
                        },
                        children: [jU && (0, WF.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: jU,
                          alt: ""
                        }), !jU && (0, WF.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, WF.jsx)(zF.c, {
                            icon: UU.icon
                          })
                        }), (0, WF.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: UU.name
                        })]
                      }), UU.current && (0, WF.jsx)("span", {
                        className: pF()("SkyblockMapHereBadge", {
                          Above: UU.position[1] > 50
                        }),
                        children: TU("skyblockGame:mapYouAreHere")
                      })]
                    }, UU.id)
                  })), uU.portals.map((UU => (0, WF.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${UU.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${UU.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, WF.jsxs)(SF.f, {
                      className: "SkyblockMapPin",
                      disabled: KU.pending,
                      onClick: () => {
                        OU.travel(UU.travelKind, UU.travelId)
                      },
                      children: [(0, WF.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: UU.colour
                        },
                        "aria-hidden": "true",
                        children: (0, WF.jsx)(zF.c, {
                          icon: UU.icon
                        })
                      }), (0, WF.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: UU.name
                      })]
                    })
                  }, UU.id))), uU.local && (0, WF.jsx)(fF, {
                    controller: pU
                  })]
                })
              }), JU && (0, WF.jsx)(ZF.d, {
                zoom: WU,
                zoomInLabel: TU("skyblockGame:mapZoomIn"),
                zoomOutLabel: TU("skyblockGame:mapZoomOut")
              }), (0, WF.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: KU.feedback
              })]
            })
          }), (0, WF.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [uU.progress && (0, WF.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, WF.jsx)("span", {
                children: uU.progress
              }), (0, WF.jsx)(XF, {
                percent: uU.percent,
                label: uU.progress
              })]
            }), uU.noLandmarks && (0, WF.jsx)("span", {
              children: TU("skyblockGame:mapNoLandmarks")
            }), uU.canTravel && (0, WF.jsx)("span", {
              className: "SkyblockMapHint",
              children: TU("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function YF(UU) {
      let {
        view: jU,
        controller: eU,
        navigation: nU
      } = UU;
      const {
        t: FU
      } = (0, lF.P)(), {
        isTouchScreen: OU
      } = (0, KF.p)(["isTouchScreen"]);
      return (0, WF.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": FU("skyblockGame:mapLocal"),
        children: [OU && (0, WF.jsx)(SF.f, {
          className: "SkyblockMinimapOpen",
          onClick: eU.showLocal,
          children: FU("skyblockGame:map")
        }), (0, WF.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: jU.colour
          },
          children: [(0, WF.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: nU.display.mountTerrain,
            style: {
              width: jU.width,
              height: jU.height
            },
            children: [(0, WF.jsx)(RF, {
              imageKey: jU.imageKey,
              fallbackImageKey: jU.fallbackImageKey,
              geometryKey: jU.geometryKey,
              alt: jU.label
            }), (0, WF.jsx)(oF, {
              mount: nU.display.mountMinimapSearchArea
            }), jU.markers.map((UU => (0, WF.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${UU.position[0]}%`,
                top: `${UU.position[1]}%`,
                color: UU.colour
              },
              title: UU.name,
              children: (0, WF.jsx)(zF.c, {
                icon: UU.icon
              })
            }, UU.id)))]
          }), (0, WF.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: FU("skyblockGame:mapYouAreHere"),
            children: (0, WF.jsx)(zF.c, {
              icon: "player"
            })
          })]
        }), (0, WF.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: jU.caption
        })]
      })
    }

    function IF(UU) {
      let {
        controller: jU
      } = UU;
      return (0, WF.jsxs)("div", {
        className: "SkyblockCompass",
        ref: jU.display.mountCompass,
        children: [(0, WF.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, WF.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, WF.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function GF(UU) {
      let {
        controller: jU,
        surface: eU
      } = UU;
      const {
        t: nU
      } = (0, lF.P)(), FU = (0, JF.i)(Qj, jU.getSnapshot()), OU = NF();
      return FU.enabled ? (0, WF.jsxs)(WF.Fragment, {
        children: ["hud" === eU && (0, WF.jsx)(TF.g, {
          placement: "statBars",
          children: FU.hud && (0, WF.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": FU.hud.colour
            },
            children: [(0, WF.jsx)(XF, {
              percent: FU.hud.skill.percent,
              label: FU.hud.skill.xp,
              levelUpToken: FU.hud.levelUpToken,
              colour: FU.hud.colour
            }), (0, WF.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, WF.jsxs)("span", {
                children: [FU.hud.skill.label, " \xb7 ", FU.hud.skill.level]
              }), (0, WF.jsx)("span", {
                children: FU.hud.gain
              })]
            })]
          })
        }), "hud" === eU && (0, WF.jsx)(TF.g, {
          children: FU.hud && (0, WF.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, WF.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, WF.jsx)("strong", {
                children: FU.hud.skill.label
              }), (0, WF.jsx)("span", {
                children: FU.hud.gain
              })]
            }), (0, WF.jsx)(XF, {
              percent: FU.hud.skill.percent,
              label: FU.hud.skill.xp,
              levelUpToken: FU.hud.levelUpToken,
              colour: FU.hud.colour
            }), (0, WF.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, WF.jsx)("span", {
                children: FU.hud.skill.level
              }), (0, WF.jsx)("span", {
                children: FU.hud.skill.xp
              })]
            })]
          })
        }), "menu" === eU && (0, WF.jsx)(LF.d, {
          show: FU.open,
          close: jU.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, WF.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: OU,
            onKeyDown: cF,
            children: [(0, WF.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, WF.jsxs)("div", {
                children: [(0, WF.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: nU("skyblockGame:skills")
                }), (0, WF.jsx)("p", {
                  children: nU("skyblockGame:skillsIntro")
                })]
              }), (0, WF.jsx)(SF.l, {
                padIgnore: !0,
                onClick: jU.dismiss
              })]
            }), (0, WF.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, WF.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: FU.skills.map((UU => (0, WF.jsxs)(SF.f, {
                  className: pF()("SkyblockSkillCard", {
                    Selected: UU.selected
                  }),
                  ariaPressed: UU.selected,
                  onClick: () => {
                    jU.select(UU.id)
                  },
                  children: [(0, WF.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, WF.jsx)(qF.c, {
                      itemName: UU.icon,
                      amount: 0
                    })
                  }), (0, WF.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, WF.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, WF.jsx)("strong", {
                        children: UU.label
                      }), (0, WF.jsx)("span", {
                        children: UU.level
                      })]
                    }), (0, WF.jsx)(XF, {
                      percent: UU.percent,
                      label: `${UU.label}: ${UU.xp}`
                    }), (0, WF.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: UU.xp
                    })]
                  })]
                }, UU.id)))
              }), FU.detail && (0, WF.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, WF.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, WF.jsx)(qF.c, {
                    itemName: FU.detail.icon,
                    amount: 0
                  })
                }), (0, WF.jsx)("h3", {
                  children: FU.detail.label
                }), (0, WF.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: FU.detail.level
                }), (0, WF.jsx)("p", {
                  children: FU.detail.description
                }), (0, WF.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, WF.jsx)("strong", {
                    children: nU("skyblockGame:currentBenefit")
                  }), (0, WF.jsx)("span", {
                    children: FU.detail.benefit
                  })]
                }), (0, WF.jsx)(XF, {
                  percent: FU.detail.percent,
                  label: FU.detail.xp
                }), (0, WF.jsx)("p", {
                  children: FU.detail.xp
                }), (0, WF.jsx)("h4", {
                  children: nU("skyblockGame:earnXp")
                }), (0, WF.jsx)("ul", {
                  children: FU.detail.sources.map((UU => (0, WF.jsx)("li", {
                    children: UU
                  }, UU)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var hF = eU(1863),
      VF = eU(8023),
      yF = eU(460);

    function iF(UU) {
      let {
        item: jU
      } = UU;
      return (0, WF.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, WF.jsx)(qF.c, {
          itemName: jU,
          amount: 0
        })
      })
    }

    function gF(UU) {
      let {
        name: jU,
        percent: eU,
        progress: nU
      } = UU;
      return (0, WF.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, WF.jsx)(XF, {
          percent: eU,
          label: `${(0,yF.zb)(jU)}: ${nU}`
        }), (0, WF.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: nU
        })]
      })
    }

    function QF(UU) {
      let {
        subquests: jU,
        showDescriptions: eU = !1
      } = UU;
      return (0, WF.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: jU.map((UU => {
          const jU = eU && "completed" === UU.status,
            nU = (0, WF.jsxs)("li", {
              className: pF()("SkyblockQuestStep", UU.status, {
                JustFinished: UU.justFinished,
                JustUnlocked: UU.justUnlocked
              }),
              tabIndex: jU ? 0 : void 0,
              children: [null !== UU.iconItem && (0, WF.jsx)(iF, {
                item: UU.iconItem
              }), null === UU.iconItem && (0, WF.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === UU.status ? "\u2713" : "skipped" === UU.status ? "\u2212" : "\u25cb"
              }), (0, WF.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, WF.jsx)("strong", {
                  children: (0, WF.jsx)(VF.c, {
                    text: UU.name
                  })
                }), eU && !jU && (0, WF.jsx)("span", {
                  children: (0, WF.jsx)(VF.c, {
                    text: UU.description
                  })
                }), null !== UU.barPercent && (0, WF.jsx)(gF, {
                  name: UU.name,
                  percent: UU.barPercent,
                  progress: UU.progress
                }), null === UU.barPercent && !jU && (0, WF.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: UU.statusLabel
                })]
              })]
            }, UU.id);
          return jU ? (0, WF.jsx)(hF.f, {
            delayShow: 200,
            tooltipInner: (0, WF.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, WF.jsx)("span", {
                children: (0, WF.jsx)(VF.c, {
                  text: UU.description
                })
              }), (0, WF.jsx)("strong", {
                children: UU.statusLabel
              })]
            }),
            children: nU
          }, UU.id) : nU
        }))
      })
    }

    function CF(UU) {
      let {
        quest: jU,
        select: eU
      } = UU;
      const {
        t: nU
      } = (0, lF.P)(), FU = jU.focusStep;
      return (0, WF.jsxs)(SF.f, {
        className: pF()("SkyblockQuestCard", {
          Selected: jU.selected,
          Tracked: jU.tracked
        }),
        onClick: () => {
          eU(jU.id)
        },
        children: [(0, WF.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, WF.jsx)("strong", {
            children: (0, WF.jsx)(VF.c, {
              text: jU.name
            })
          }), jU.tracked && (0, WF.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: nU("skyblockGame:currentQuest")
          })]
        }), FU && (0, WF.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== FU.iconItem && (0, WF.jsx)(iF, {
            item: FU.iconItem
          }), (0, WF.jsx)(gF, {
            name: FU.name,
            percent: FU.barPercent,
            progress: FU.progress
          })]
        }), (0, WF.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: jU.progress
        })]
      })
    }

    function mF(UU) {
      let {
        controller: jU,
        surface: eU
      } = UU;
      const nU = (0, JF.i)(sj, jU.getSnapshot()),
        {
          t: FU
        } = (0, lF.P)(),
        OU = NF();
      return nU.enabled ? (0, WF.jsxs)(WF.Fragment, {
        children: ["hud" === eU && (0, WF.jsx)(WF.Fragment, {
          children: nU.tracked && (0, WF.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: kj,
            children: (0, WF.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [nU.trackedStepPulse > 0 && (0, WF.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, nU.trackedStepPulse), (0, WF.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: FU("skyblockGame:currentQuest")
              }), (0, WF.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, WF.jsx)("strong", {
                  children: (0, WF.jsx)(VF.c, {
                    text: nU.tracked.name
                  })
                }), null !== nU.tracked.clock && (0, WF.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: nU.tracked.clock
                })]
              }), (0, WF.jsx)(QF, {
                subquests: nU.tracked.subquests
              })]
            })
          })
        }), "menu" === eU && (0, WF.jsx)(LF.d, {
          show: nU.open,
          close: jU.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, WF.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: OU,
            onKeyDown: cF,
            children: [(0, WF.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, WF.jsx)("div", {
                children: (0, WF.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: FU("skyblockGame:quests")
                })
              }), (0, WF.jsx)(SF.l, {
                padIgnore: !0,
                onClick: jU.dismiss
              })]
            }), (0, WF.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, WF.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, WF.jsx)("h3", {
                  children: FU("skyblockGame:current")
                }), 0 === nU.active.length && (0, WF.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: FU("skyblockGame:noActiveQuests")
                }), nU.active.map((UU => (0, WF.jsx)(CF, {
                  quest: UU,
                  select: jU.select
                }, UU.id))), (0, WF.jsx)("h3", {
                  children: (0, WF.jsxs)("button", {
                    type: "button",
                    className: pF()("SkyblockQuestSectionToggle", {
                      Expanded: nU.completedExpanded
                    }),
                    "aria-expanded": nU.completedExpanded,
                    onClick: jU.toggleCompleted,
                    children: [(0, WF.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), FU("skyblockGame:completed"), (0, WF.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: nU.completed.length
                    })]
                  })
                }), nU.completedExpanded && 0 === nU.completed.length && (0, WF.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: FU("skyblockGame:noCompletedQuests")
                }), nU.completedExpanded && nU.completed.map((UU => (0, WF.jsx)(CF, {
                  quest: UU,
                  select: jU.select
                }, UU.id)))]
              }), nU.detail && (0, WF.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [nU.detail.completed && (0, WF.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: FU("skyblockGame:completedQuest")
                }), (0, WF.jsx)("h3", {
                  children: (0, WF.jsx)(VF.c, {
                    text: nU.detail.name
                  })
                }), (0, WF.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, WF.jsx)(VF.c, {
                    text: nU.detail.description
                  })
                }), (0, WF.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [nU.detail.progress, null !== nU.detail.clock && (0, WF.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: nU.detail.clock
                  })]
                }), (0, WF.jsx)(QF, {
                  subquests: nU.detail.subquests,
                  showDescriptions: !0
                }), nU.detail.tracked && (0, WF.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: nU.detail.trackLabel
                }), !nU.detail.completed && !nU.detail.tracked && (0, WF.jsx)(SF.o, {
                  onClick: jU.trackSelected,
                  disabled: !nU.detail.canTrack,
                  children: nU.detail.trackLabel
                }), nU.detail.canViewDialogue && (0, WF.jsx)(SF.f, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: jU.viewDialogue,
                  children: FU("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var kF = eU(1899),
      sF = eU(4995);

    function bF(UU, jU, eU, nU, FU) {
      const OU = UU => "linear" === FU ? UU : {
          tn: FU,
          point: UU
        },
        pU = {};
      for (const [KU, TU] of nU)
        for (const [jU, eU] of Object.entries(UU(KU, TU, OU))) pU[jU] ??= {
          timeline: []
        }, pU[jU].timeline.push(eU);
      return {
        un: jU,
        loop: eU,
        Wn: pU
      }
    }
    const MF = .547,
      xF = .022,
      vF = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      PF = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function dF(UU, jU, eU) {
      const {
        drop: nU = 0,
        shift: FU = 0,
        torso: OU = 0,
        nod: pU = 0,
        tilt: KU = 0,
        legs: TU = [0, 0],
        arms: wU = 0,
        spread: qU = 0
      } = jU, uU = MF * Math.cos(OU) - xF * Math.sin(OU), AU = MF * Math.sin(OU) + xF * Math.cos(OU), lU = eU([0, -nU, FU]);
      return {
        LowerBody: {
          timeFraction: UU,
          position: lU,
          rotation: eU([0, 0, 0])
        },
        UpperBody: {
          timeFraction: UU,
          position: lU,
          rotation: eU([OU, 0, KU])
        },
        HeadMesh: {
          timeFraction: UU,
          position: eU([0, uU - MF - nU, AU - xF + FU]),
          rotation: eU([OU + pU, 0, KU])
        },
        LegLeftMesh: {
          timeFraction: UU,
          rotation: eU([TU[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: UU,
          rotation: eU([TU[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: UU,
          rotation: eU([wU, 0, qU])
        },
        ArmRightMesh: {
          timeFraction: UU,
          rotation: eU([wU, 0, -qU])
        }
      }
    }

    function UO(UU, jU, eU) {
      return bF(dF, UU, jU, eU, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function jO(UU) {
      return "number" === typeof UU ? [UU, UU] : UU
    }

    function eO(UU, jU, eU) {
      const {
        rise: nU = 0,
        shift: FU = 0,
        torso: OU = 0,
        twist: pU = 0,
        tilt: KU = 0,
        nod: TU = 0,
        cock: wU = 0,
        arms: qU = 0,
        spread: uU = 0
      } = jU, [AU, lU] = jO(qU), [JU, WU] = jO(uU);
      return {
        TorsoNode: {
          timeFraction: UU,
          position: eU([0, nU, FU]),
          rotation: eU([OU, pU, KU])
        },
        HeadMesh: {
          timeFraction: UU,
          rotation: eU([TU, 0, wU])
        },
        ArmLeftMesh: {
          timeFraction: UU,
          rotation: eU([AU, 0, JU])
        },
        ArmRightMesh: {
          timeFraction: UU,
          rotation: eU([lU, 0, -WU])
        }
      }
    }
    const nO = [1.0625, -1, 0];

    function FO(UU) {
      return "number" === typeof UU ? [UU, UU] : UU
    }

    function OO(UU, jU, eU) {
      const {
        drop: nU = 0,
        shift: FU = 0,
        torso: OU = 0,
        tilt: pU = 0,
        nod: KU = 0,
        cock: TU = 0,
        legs: wU = [0, 0],
        arms: qU = 0,
        spread: uU = 0
      } = jU, [AU, lU] = FO(qU), [JU, WU] = FO(uU), aU = -OU, zU = -pU, [fU, tU, HU] = function(UU, jU) {
        const [eU, nU, FU] = [-nO[0], nO[1], -nO[2]], OU = eU * Math.cos(jU) - nU * Math.sin(jU), pU = eU * Math.sin(jU) + nU * Math.cos(jU);
        return [OU - eU, -(pU * Math.cos(UU) - FU * Math.sin(UU) - nU), pU * Math.sin(UU) + FU * Math.cos(UU) - FU]
      }(aU, zU), DU = eU([0, -nU, FU]);
      return {
        TorsoNode: {
          timeFraction: UU,
          position: eU([fU, tU - nU, HU + FU]),
          rotation: eU([aU, 0, zU])
        },
        HeadMesh: {
          timeFraction: UU,
          rotation: eU([-KU, 0, -TU])
        },
        ArmLeftMesh: {
          timeFraction: UU,
          rotation: eU([-AU, 0, -JU])
        },
        ArmRightMesh: {
          timeFraction: UU,
          rotation: eU([-lU, 0, WU])
        },
        LegLeftMesh: {
          timeFraction: UU,
          position: DU,
          rotation: eU([-wU[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: UU,
          position: DU,
          rotation: eU([-wU[1], 0, 0])
        }
      }
    }
    var pO = eU(42146),
      KO = eU(45933),
      TO = eU(42143);

    function wO(UU, jU, eU) {
      var nU, FU;
      const OU = function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return UU + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - UU) * eU
        },
        [pU, KU] = null !== (nU = UU.legs) && void 0 !== nU ? nU : [0, 0],
        [TU, wU] = null !== (FU = jU.legs) && void 0 !== FU ? FU : [0, 0];
      return {
        drop: OU(UU.drop, jU.drop),
        shift: OU(UU.shift, jU.shift),
        torso: OU(UU.torso, jU.torso),
        nod: OU(UU.nod, jU.nod),
        tilt: OU(UU.tilt, jU.tilt),
        legs: [OU(pU, TU), OU(KU, wU)],
        arms: OU(UU.arms, jU.arms),
        spread: OU(UU.spread, jU.spread)
      }
    }
    const qO = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      uO = UO(4400, !0, [
        [0, qO],
        [.16, {
          ...qO,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, qO],
        [.44, {
          ...qO,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, wO(qO, vF, .7)],
        [.66, wO(qO, vF, .78)],
        [.74, wO(qO, PF, .65)],
        [.86, {
          ...qO,
          drop: .14
        }],
        [1, qO]
      ], "catmull-rom-spline"),
      AO = {
        ...qO,
        drop: .14,
        torso: .3,
        spread: .4
      },
      lO = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      JO = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      WO = {
        caveGolem: uO,
        magmaGolem: UO(3600, !0, [
          [0, AO],
          [.12, {
            ...AO,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...AO,
            tilt: -.08
          }],
          [.4, {
            ...AO,
            tilt: .06,
            drop: .11
          }],
          [.52, wO(AO, vF, .9)],
          [.62, wO(AO, PF, .8)],
          [.7, wO(AO, PF, .45)],
          [.78, wO(AO, PF, .85)],
          [.9, {
            ...AO,
            drop: .17
          }],
          [1, AO]
        ], "catmull-rom-spline"),
        frostWraith: function(UU, jU, eU) {
          return bF(eO, UU, jU, eU, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, lO],
          [.14, {
            ...lO,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...lO,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...lO,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...lO,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...lO,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...lO,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...lO,
            rise: .16,
            tilt: -.04
          }],
          [1, lO]
        ], "catmull-rom-spline"),
        tikiTerror: function(UU, jU, eU) {
          return bF(OO, UU, jU, eU, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, JO],
          [.16, {
            ...JO,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, JO],
          [.44, {
            ...JO,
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
            ...JO,
            drop: .1
          }],
          [1, JO]
        ], "catmull-rom-spline")
      },
      aO = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      zO = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      fO = Object.fromEntries(Object.entries(WO).map((UU => {
        let [jU, eU] = UU;
        return [jU, (0, TO.c)((0, pO.f)(eU), jU)]
      })));

    function tO(UU) {
      const jU = function(UU) {
        var jU;
        const eU = (0, KO.b)(UU).poseRig;
        return null !== (jU = zO[UU]) && void 0 !== jU ? jU : void 0 === eU ? null : aO[eU]
      }(UU);
      return null === jU ? null : fO[jU]
    }

    function HO(UU) {
      return {
        "--difficulty-colour": UU
      }
    }
    const DO = (0, SU.lazy)((() => (0, sF.d)(eU.e(300).then((() => eU(69091))), (UU => UU.MobPreview))));

    function RO(UU) {
      var jU, eU, nU;
      let {
        picker: FU,
        controller: OU
      } = UU;
      const {
        t: pU
      } = (0, lF.P)(), KU = NF(), {
        page: TU
      } = FU;
      return (0, WF.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: KU,
        onKeyDown: UU => {
          "ArrowLeft" === UU.key ? (UU.preventDefault(), UU.stopPropagation(), OU.previous()) : "ArrowRight" === UU.key ? (UU.preventDefault(), UU.stopPropagation(), OU.next()) : cF(UU)
        },
        style: HO(TU.colour),
        children: [(0, WF.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, WF.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: FU.dungeonName
          }), (0, WF.jsx)(SF.l, {
            padIgnore: !0,
            onClick: OU.dismiss
          })]
        }), (0, WF.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, WF.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, WF.jsx)(SF.f, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !FU.canPrevious,
              onClick: OU.previous,
              children: (0, WF.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, WF.jsx)(kF.c, {
                  name: "angle-up"
                })
              })
            }), (0, WF.jsxs)("div", {
              className: pF()("SkyblockBossPickerBoss", {
                Locked: !TU.unlocked
              }),
              children: [null !== TU.bossMobType && (0, WF.jsx)(SU.Suspense, {
                fallback: (0, WF.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, WF.jsx)(DO, {
                  className: "SkyblockBossPickerModel",
                  mobType: TU.bossMobType,
                  variation: TU.bossMobVariation,
                  animation: null !== (jU = tO(TU.bossMobType)) && void 0 !== jU ? jU : void 0
                })
              }), null === TU.bossMobType && (0, WF.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, WF.jsx)(SF.f, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !FU.canNext,
              onClick: OU.next,
              children: (0, WF.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, WF.jsx)(kF.c, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, WF.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, WF.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [TU.beaten && (0, WF.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), TU.label]
            }), (0, WF.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (eU = TU.bossName) && void 0 !== eU ? eU : "???"
            }), (0, WF.jsxs)("span", {
              className: pF()("SkyblockBossPickerRecord", {
                Locked: null !== TU.lockedHint
              }),
              children: [null !== TU.lockedHintHighlight && (0, WF.jsxs)(WF.Fragment, {
                children: [TU.lockedHintHighlight.before, (0, WF.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: HO(TU.lockedHintHighlight.colour),
                  children: [null !== TU.lockedHintHighlight.icon && (0, WF.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, WF.jsx)(qF.c, {
                      itemName: TU.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), TU.lockedHintHighlight.name]
                }), TU.lockedHintHighlight.after]
              }), null === TU.lockedHintHighlight && (null !== (nU = TU.lockedHint) && void 0 !== nU ? nU : TU.summary)]
            })]
          }), (0, WF.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: FU.pages.map((UU => (0, WF.jsx)("span", {
              className: pF()("SkyblockBossPickerDot", {
                Current: UU.current,
                Locked: !UU.unlocked
              }),
              style: HO(UU.colour)
            }, UU.difficulty)))
          }), (0, WF.jsx)(SF.r, {
            className: "SkyblockBossPickerFight",
            disabled: !TU.unlocked,
            onClick: OU.enter,
            children: pU("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function LO(UU) {
      let {
        dungeon: jU,
        select: eU
      } = UU;
      return (0, WF.jsxs)(SF.f, {
        className: pF()("SkyblockDungeonCard", {
          Selected: jU.selected
        }),
        onClick: () => {
          eU(jU.id)
        },
        children: [(0, WF.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, WF.jsx)("strong", {
            children: jU.name
          }), (0, WF.jsx)("span", {
            children: jU.beatenSummary
          })]
        }), (0, WF.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: jU.difficulties.map((UU => (0, WF.jsxs)("span", {
            className: pF()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: UU.beaten
            }),
            style: HO(UU.colour),
            title: UU.summary,
            children: [UU.beaten && (0, WF.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), UU.label]
          }, UU.difficulty)))
        })]
      })
    }

    function SO(UU) {
      let {
        controller: jU
      } = UU;
      const eU = (0, JF.i)(vj, jU.getSnapshot()),
        {
          t: nU
        } = (0, lF.P)(),
        FU = NF();
      return eU.enabled ? (0, WF.jsxs)(LF.d, {
        show: eU.open,
        close: jU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [eU.picker && (0, WF.jsx)(RO, {
          picker: eU.picker,
          controller: jU
        }), !eU.picker && (0, WF.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: FU,
          onKeyDown: cF,
          children: [(0, WF.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, WF.jsxs)("div", {
              children: [(0, WF.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: nU("skyblockGame:dungeons")
              }), (0, WF.jsx)("p", {
                children: nU("skyblockGame:dungeonsIntro")
              })]
            }), (0, WF.jsx)(SF.l, {
              padIgnore: !0,
              onClick: jU.dismiss
            })]
          }), (0, WF.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, WF.jsx)("div", {
              className: "SkyblockDungeonList",
              children: eU.dungeons.map((UU => (0, WF.jsx)(LO, {
                dungeon: UU,
                select: jU.select
              }, UU.id)))
            }), eU.detail && (0, WF.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, WF.jsx)("h3", {
                children: eU.detail.name
              }), (0, WF.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: eU.detail.difficulties.map((UU => (0, WF.jsxs)("li", {
                  className: pF()("SkyblockDungeonRecord", {
                    Beaten: UU.beaten
                  }),
                  children: [(0, WF.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: HO(UU.colour),
                    children: [UU.beaten && (0, WF.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), UU.label]
                  }), (0, WF.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: UU.summary
                  })]
                }, UU.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function cO(UU) {
      let {
        collection: jU,
        select: eU
      } = UU;
      return (0, WF.jsxs)(SF.f, {
        className: pF()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: jU.selected,
          Locked: jU.locked
        }),
        ariaPressed: jU.selected,
        onClick: () => {
          eU(jU.id)
        },
        children: [(0, WF.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, WF.jsx)(qF.c, {
            itemName: jU.icon,
            amount: 0
          })
        }), (0, WF.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, WF.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, WF.jsx)("strong", {
              children: jU.name
            }), (0, WF.jsx)("span", {
              children: jU.tier
            })]
          }), (0, WF.jsx)(XF, {
            percent: jU.percent,
            label: `${jU.name}: ${jU.progress}`
          }), (0, WF.jsx)("span", {
            className: "SkyblockSkillXp",
            children: jU.progress
          })]
        })]
      })
    }

    function NO(UU) {
      let {
        collection: jU
      } = UU;
      const {
        t: eU
      } = (0, lF.P)();
      return (0, WF.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, WF.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, WF.jsx)(qF.c, {
            itemName: jU.icon,
            amount: 0
          })
        }), (0, WF.jsx)("h3", {
          children: jU.name
        }), (0, WF.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: jU.tier
        }), (0, WF.jsx)("p", {
          children: jU.locked ? eU("skyblockGame:collectionLocked") : jU.count
        }), null !== jU.nextReward && (0, WF.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, WF.jsx)("strong", {
            children: eU("skyblockGame:collectionNextReward")
          }), (0, WF.jsx)("span", {
            children: jU.nextReward
          })]
        }), (0, WF.jsx)(XF, {
          percent: jU.percent,
          label: jU.progress
        }), (0, WF.jsx)("p", {
          children: jU.progress
        })]
      })
    }

    function XO(UU) {
      let {
        controller: jU
      } = UU;
      const eU = (0, JF.i)(fe, jU.getSnapshot()),
        {
          t: nU
        } = (0, lF.P)(),
        FU = NF();
      return eU.enabled ? (0, WF.jsx)(LF.d, {
        show: eU.open,
        close: jU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, WF.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: FU,
          onKeyDown: cF,
          children: [(0, WF.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, WF.jsxs)("div", {
              children: [(0, WF.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: nU("skyblockGame:collections")
              }), (0, WF.jsxs)("p", {
                children: [nU("skyblockGame:collectionsIntro"), " ", eU.tiersUnlocked]
              })]
            }), (0, WF.jsx)(SF.l, {
              padIgnore: !0,
              onClick: jU.dismiss
            })]
          }), (0, WF.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: eU.categories.map((UU => (0, WF.jsxs)(SF.f, {
              className: pF()("SkyblockCollectionCategory", {
                Selected: UU.selected
              }),
              ariaPressed: UU.selected,
              padTabSelected: UU.selected,
              onClick: () => {
                jU.selectCategory(UU.id)
              },
              children: [(0, WF.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, WF.jsx)(qF.c, {
                  itemName: UU.icon,
                  amount: 0
                })
              }), (0, WF.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, WF.jsx)("strong", {
                  children: UU.label
                }), (0, WF.jsx)("span", {
                  children: UU.tiers
                })]
              })]
            }, UU.id)))
          }), (0, WF.jsxs)("div", {
            className: "SkyblockSkillsBody",
            "data-pad-tab-panel": !0,
            children: [(0, WF.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: eU.collections.map((UU => (0, WF.jsx)(cO, {
                collection: UU,
                select: jU.select
              }, UU.id)))
            }), eU.detail && (0, WF.jsx)(NO, {
              collection: eU.detail
            })]
          })]
        })
      }) : null
    }
    const oO = ["completed", "active", "available", "locked"],
      EO = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function BO(UU) {
      let {
        controller: jU
      } = UU;
      const eU = (0, JF.i)(Be, jU.getSnapshot()),
        {
          t: nU
        } = (0, lF.P)(),
        FU = NF();
      return eU.enabled ? (0, WF.jsx)(LF.d, {
        show: eU.open,
        close: jU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, WF.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: FU,
          onKeyDown: cF,
          children: [(0, WF.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, WF.jsxs)("div", {
              children: [(0, WF.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: nU("skyblockDevQuests:title")
              }), (0, WF.jsx)("p", {
                children: nU("skyblockDevQuests:intro")
              })]
            }), (0, WF.jsx)(SF.l, {
              onClick: jU.dismiss
            })]
          }), (0, WF.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [oO.map((UU => (0, WF.jsx)("span", {
              className: pF()("SkyblockQuestGraphLegendState", UU),
              children: nU(`skyblockDevQuests:state_${UU}`)
            }, UU))), EO.map((UU => (0, WF.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, WF.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, WF.jsx)("line", {
                  className: pF()("SkyblockQuestGraphEdge", UU),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), nU(`skyblockDevQuests:edge_${UU}`)]
            }, UU)))]
          }), (0, WF.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, WF.jsxs)("div", {
              className: pF()("SkyblockQuestGraphCanvas", {
                Planning: eU.planning
              }),
              style: {
                width: eU.width,
                height: eU.height
              },
              children: [(0, WF.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: eU.width,
                height: eU.height,
                "aria-hidden": "true",
                children: [(0, WF.jsx)("defs", {
                  children: (0, WF.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, WF.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), eU.edges.map((UU => (0, WF.jsx)("path", {
                  className: pF()("SkyblockQuestGraphEdge", UU.kind, {
                    InPlan: UU.inPlan
                  }),
                  d: UU.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, UU.key)))]
              }), eU.nodes.map((UU => (0, WF.jsxs)("button", {
                type: "button",
                className: pF()("SkyblockQuestGraphNode", UU.state, {
                  InPlan: UU.inPlan,
                  Hovered: UU.hovered
                }),
                style: {
                  left: UU.left,
                  top: UU.top,
                  width: 190,
                  height: 52
                },
                title: UU.id,
                onMouseEnter: () => {
                  jU.hover(UU.id)
                },
                onMouseLeave: () => {
                  jU.hover(null)
                },
                onFocus: () => {
                  jU.hover(UU.id)
                },
                onBlur: () => {
                  jU.hover(null)
                },
                onClick: () => {
                  jU.jump(UU.id)
                },
                children: [(0, WF.jsx)("strong", {
                  children: UU.name
                }), (0, WF.jsx)("span", {
                  children: UU.detail
                })]
              }, UU.id)))]
            })
          })]
        })
      }) : null
    }
    const ZO = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      rO = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${me}ms`,
        "--forge-duration": "2150ms"
      },
      YO = Array.from({
        length: 18
      }, ((UU, jU) => ({
        "--ember-left": `${(4+92*(.618034*jU%1)).toFixed(1)}%`,
        "--ember-size": 3 + jU % 3 * 2 + "px",
        "--ember-drift": 14 * (jU % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*jU%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*jU%8).toFixed(2)}s`
      })));

    function IO(UU) {
      if (UU.style.removeProperty("--part-size"), null === UU.parentElement || "wrap" === getComputedStyle(UU.parentElement).flexWrap) return;
      const jU = [...UU.children],
        eU = getComputedStyle(UU),
        nU = parseFloat(eU.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        FU = (UU.clientHeight - parseFloat(eU.rowGap) * (jU.length - 1)) / jU.length,
        OU = jU.map((UU => {
          const jU = getComputedStyle(UU),
            eU = UU.querySelector("h3"),
            OU = UU.querySelector(".SkyblockForgeParts");
          if (null === eU || null === OU) return nU;
          const pU = FU - parseFloat(jU.paddingTop) - parseFloat(jU.paddingBottom) - eU.offsetHeight - parseFloat(getComputedStyle(eU).marginBottom),
            KU = parseFloat(getComputedStyle(OU).columnGap),
            TU = OU.children.length;
          let wU = 0;
          for (let nU = 1; nU <= TU; nU++) {
            const UU = Math.ceil(TU / nU);
            wU = Math.max(wU, Math.min((OU.clientWidth - KU * (nU - 1)) / nU, (pU - KU * (UU - 1)) / UU))
          }
          return wU
        }));
      UU.style.setProperty("--part-size", `${Math.floor(Math.max(nU,Math.min(...OU)))}px`)
    }

    function GO(UU) {
      var jU, eU, nU, FU, OU;
      let {
        controller: pU
      } = UU;
      const KU = (0, JF.i)(Pe, pU.getSnapshot()),
        {
          t: TU
        } = (0, lF.P)(),
        wU = NF(),
        qU = function() {
          const UU = (0, SU.useRef)(null),
            jU = (0, SU.useRef)(null);
          return (0, SU.useLayoutEffect)((() => {
            null !== UU.current && IO(UU.current)
          })), (0, SU.useCallback)((eU => {
            var nU;
            null === (nU = jU.current) || void 0 === nU || nU.disconnect(), jU.current = null, UU.current = eU, null !== eU && (jU.current = new ResizeObserver((() => {
              IO(eU)
            })), jU.current.observe(eU))
          }), [])
        }(),
        uU = function(UU) {
          const jU = (0, SU.useRef)(null);
          return (0, SU.useLayoutEffect)((() => {
            const UU = jU.current;
            if (null !== UU) {
              UU.style.removeProperty("font-size");
              for (let jU = 1.7; jU > 1.1 && UU.scrollWidth > UU.clientWidth; jU -= .1) UU.style.fontSize = jU - .1 + "rem"
            }
          }), [UU]), (0, SU.useCallback)((UU => {
            jU.current = UU
          }), [])
        }(null === (jU = KU.preview) || void 0 === jU ? void 0 : jU.name),
        lU = (0, SU.useRef)(null),
        JU = (0, SU.useRef)({}),
        WU = KU.forging,
        aU = null !== (eU = null === WU || void 0 === WU ? void 0 : WU.preview.tier) && void 0 !== eU ? eU : 0,
        zU = null !== (nU = null === WU || void 0 === WU ? void 0 : WU.preview.named) && void 0 !== nU && nU,
        fU = (0, SU.useMemo)((() => {
          return null === WU ? null : {
            flames: (UU = aU, jU = zU, Array.from({
              length: 26 + 6 * UU + (jU ? 20 : 0)
            }, ((UU, jU) => {
              const eU = jU < 6,
                nU = Math.random() * Math.PI * 2,
                FU = eU ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                OU = Math.cos(nU) * FU,
                pU = Math.sin(nU) * FU - 2 - 3 * Math.random(),
                KU = Math.random(),
                [TU, wU, qU] = eU ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : KU < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : KU < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [KU < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": TU,
                "--x0": `${(.15*OU).toFixed(2)}rem`,
                "--y0": `${(.15*pU).toFixed(2)}rem`,
                "--x": `${OU.toFixed(2)}rem`,
                "--y": `${pU.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${wU.toFixed(2)}rem`,
                "--duration": `${Math.round(qU)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: be(aU, zU)
          };
          var UU, jU
        }), [null === WU || void 0 === WU ? void 0 : WU.id]);
      if (!KU.enabled) return null;
      const tU = KU.preview,
        HU = KU.arriving,
        DU = null !== HU && !HU.sameSword,
        RU = null !== tU && (0, WF.jsx)(qF.c, {
          itemName: tU.baseSword,
          amount: 0,
          enchantmentTier: tU.enchantmentTier
        });
      return (0, WF.jsx)(LF.d, {
        show: KU.open,
        close: pU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, WF.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: wU,
          onKeyDown: cF,
          children: [(0, WF.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: YO.map(((UU, jU) => (0, WF.jsx)("span", {
              style: UU
            }, jU)))
          }), (0, WF.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, WF.jsxs)("div", {
              children: [(0, WF.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: TU("skyblockGame:forgeTitle")
              }), (0, WF.jsx)("p", {
                children: TU("skyblockGame:forgeIntro")
              })]
            }), (0, WF.jsx)(SF.l, {
              onClick: pU.dismiss
            })]
          }), (0, WF.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, WF.jsx)("div", {
              ref: qU,
              className: pF()("SkyblockForgeSlots", {
                Locked: null !== WU
              }),
              children: KU.slots.map((UU => (0, WF.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, WF.jsx)("h3", {
                  children: UU.label
                }), (0, WF.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: UU.parts.map((jU => (0, WF.jsx)("button", {
                    type: "button",
                    className: pF()("SkyblockForgePart", {
                      Selected: jU.selected,
                      Missing: jU.placeholder
                    }),
                    disabled: jU.placeholder,
                    title: jU.placeholder ? TU("skyblockGame:forgePickParts") : jU.itemName,
                    "aria-pressed": jU.selected,
                    onClick: () => {
                      pU.select(UU.kind, jU.material)
                    },
                    children: (0, WF.jsx)(qF.c, {
                      itemName: jU.itemName,
                      amount: jU.owned
                    })
                  }, jU.material)))
                })]
              }, UU.kind)))
            }), (0, WF.jsxs)("div", {
              className: pF()("SkyblockForgeAnvil", {
                Named: null === tU || void 0 === tU ? void 0 : tU.named
              }),
              style: {
                "--tier": null === tU ? "transparent" : AU.mb[tU.enchantmentTier]
              },
              children: [(0, WF.jsxs)("div", {
                className: pF()("SkyblockForgeAltar", {
                  Forging: null !== WU
                }),
                style: null === WU ? void 0 : rO,
                children: [(0, WF.jsxs)("div", {
                  className: pF()("SkyblockForgeMount", {
                    Arrive: null !== HU
                  }),
                  children: [null === tU && (0, WF.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, WF.jsx)(qF.c, {
                      itemName: KU.unformedSword,
                      amount: 0
                    })
                  }), null !== tU && (0, WF.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== tU && null === WU && (0, WF.jsx)("div", {
                    ref: lU,
                    className: "SkyblockForgeFloat",
                    children: (0, WF.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: RU
                    })
                  }), null !== tU && (0, WF.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: se.map(((UU, jU) => (0, WF.jsx)("span", {
                      className: pF()({
                        Rune: "" !== UU.rune
                      }),
                      style: UU.style,
                      children: UU.rune
                    }, jU)))
                  }), null !== WU && null !== fU && (0, WF.jsxs)(WF.Fragment, {
                    children: [(0, WF.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, WF.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: fU.flames.map(((UU, jU) => (0, WF.jsx)("span", {
                        style: UU
                      }, jU)))
                    }), (0, WF.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: JU.current,
                      children: (0, WF.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: RU
                      })
                    }), (0, WF.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, WF.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (aU >= 4 || zU) && (0, WF.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, WF.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: fU.sparks.map(((UU, jU) => (0, WF.jsx)("span", {
                        style: UU
                      }, jU)))
                    }), (0, WF.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, WF.jsx)("p", {
                  className: pF()("SkyblockForgeStatus", null === (FU = KU.status) || void 0 === FU ? void 0 : FU.tone),
                  children: null === (OU = KU.status) || void 0 === OU ? void 0 : OU.text
                })]
              }), null === tU && (0, WF.jsx)("p", {
                className: pF()("SkyblockForgeName Waiting", {
                  ArriveText: DU
                }),
                children: TU(KU.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== tU && (0, WF.jsx)("h3", {
                ref: uU,
                className: pF()("SkyblockForgeName", {
                  ArriveText: DU
                }),
                title: tU.name,
                children: tU.name
              }), (null === tU || void 0 === tU ? void 0 : tU.named) && (0, WF.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: TU("skyblockGame:forgeSecret")
              }), (0, WF.jsxs)(SF.r, {
                className: "SkyblockForgeButton",
                disabled: !KU.canForge,
                title: null === tU ? void 0 : TU("skyblockGame:forgeCoalOwned", {
                  owned: String(KU.coalOwned)
                }),
                onClick: () => {
                  JU.current = function(UU) {
                    const jU = null === UU ? "none" : getComputedStyle(UU).transform,
                      eU = new DOMMatrixReadOnly("none" === jU ? void 0 : jU);
                    return {
                      "--settle-y": `${eU.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(eU.b,eU.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(lU.current), ve(), pU.forge(!(0, rj.b)())
                },
                children: [TU("skyblockGame:forgeButton"), null !== tU && (0, WF.jsxs)("span", {
                  className: pF()("SkyblockForgeCost", {
                    Short: tU.coalShort
                  }),
                  children: [(0, WF.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, WF.jsx)(qF.c, {
                      itemName: Ge.e,
                      amount: 0
                    })
                  }), tU.coalCost]
                })]
              })]
            }), (0, WF.jsxs)("div", {
              className: pF()("SkyblockForgeDetails", {
                Named: null === tU || void 0 === tU ? void 0 : tU.named
              }),
              children: [(0, WF.jsx)("p", {
                className: pF()("SkyblockForgeLore", {
                  ArriveText: DU
                }),
                title: null === tU || void 0 === tU ? void 0 : tU.lore,
                children: null === tU || void 0 === tU ? void 0 : tU.lore
              }), (0, WF.jsxs)("dl", {
                className: pF()("SkyblockForgeStats", {
                  ArriveText: DU
                }),
                children: [null === tU && ZO.map((UU => (0, WF.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, WF.jsx)("dt", {
                    children: TU(UU)
                  }), (0, WF.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, UU))), null === tU || void 0 === tU ? void 0 : tU.stats.map((UU => (0, WF.jsxs)("div", {
                  className: pF()("SkyblockForgeStat", {
                    Better: UU.better
                  }),
                  children: [(0, WF.jsx)("dt", {
                    children: UU.label
                  }), (0, WF.jsx)("dd", {
                    children: UU.value
                  })]
                }, UU.label)))]
              }), (0, WF.jsx)("ul", {
                className: pF()("SkyblockForgeEffects", {
                  ArriveText: DU
                }),
                children: null === tU || void 0 === tU ? void 0 : tU.effects.map((UU => (0, WF.jsx)("li", {
                  children: UU
                }, UU)))
              })]
            })]
          })]
        })
      })
    }
    var hO = eU(66911);

    function VO(UU) {
      let {
        itemName: jU,
        amount: eU,
        owned: nU
      } = UU;
      return (0, WF.jsxs)("span", {
        className: pF()("SmugglerPackPrice", {
          Short: eU > nU
        }),
        children: [(0, WF.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, WF.jsx)(qF.c, {
            itemName: jU,
            amount: 0
          })
        }), (0, WF.jsx)("span", {
          children: (0, AF.g)(eU)
        })]
      })
    }

    function yO(UU, jU) {
      return jU.justBought ? UU.justBought : jU.soldOut ? UU.soldOut : UU.buy
    }

    function iO(UU) {
      let {
        keys: jU,
        deal: eU,
        pending: nU,
        boughtCount: FU,
        onBuy: OU
      } = UU;
      const {
        t: pU
      } = (0, lF.P)(), KU = function(UU) {
        return UU.prices.every((UU => {
          let {
            amount: jU,
            owned: eU
          } = UU;
          return jU <= eU
        }))
      }(eU);
      return (0, WF.jsxs)("div", {
        className: pF()("SmugglerPackPocket", {
          Bought: eU.justBought,
          Unaffordable: !KU,
          SoldOut: eU.soldOut && !eU.justBought
        }),
        children: [(0, WF.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, WF.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, WF.jsx)(qF.c, {
            itemName: eU.itemName,
            amount: 0,
            enchantmentTier: eU.enchantmentTier
          }), eU.amount > 1 && (0, WF.jsx)("span", {
            className: "SmugglerPackAmount",
            children: pU(jU.amount, {
              amount: eU.amount
            })
          })]
        }), (0, WF.jsx)("h3", {
          children: eU.displayName
        }), (0, WF.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, WF.jsx)("div", {
            className: "SmugglerPackPrices",
            children: eU.prices.map((UU => (0, WF.jsx)(VO, {
              ...UU
            }, UU.itemName)))
          }), (0, WF.jsx)(SF.f, {
            className: "SmugglerPackBuy",
            disabled: eU.soldOut || !KU || nU,
            onClick: () => {
              OU(eU.slot)
            },
            children: pU(yO(jU, eU))
          })]
        })]
      }, eU.justBought ? FU : 0)
    }

    function gO(UU) {
      let {
        keys: jU,
        open: eU,
        onDismiss: nU,
        wallet: FU,
        deals: OU,
        rotatesAtMs: pU,
        status: KU,
        pending: TU,
        boughtCount: wU,
        onBuy: qU,
        panelRef: uU,
        onKeyDown: AU
      } = UU;
      const {
        t: lU
      } = (0, lF.P)(), JU = (0, hO.d)(jU, pU, eU);
      return (0, WF.jsx)(LF.d, {
        show: eU,
        close: nU,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, WF.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: uU,
          onKeyDown: AU,
          children: [(0, WF.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, WF.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, WF.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, WF.jsxs)("div", {
              children: [(0, WF.jsx)("h2", {
                id: "smugglerPackTitle",
                children: lU(jU.title)
              }), (0, WF.jsx)("p", {
                children: lU(jU.intro)
              })]
            }), (0, WF.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, WF.jsx)("div", {
                className: "SmugglerPackWallet",
                children: FU.map((UU => {
                  let {
                    itemName: jU,
                    amount: eU
                  } = UU;
                  return (0, WF.jsx)(VO, {
                    itemName: jU,
                    amount: eU,
                    owned: eU
                  }, jU)
                }))
              }), (0, WF.jsx)(SF.l, {
                onClick: nU
              })]
            })]
          }), (0, WF.jsx)("div", {
            className: "SmugglerPackPockets",
            children: OU.map((UU => (0, WF.jsx)(iO, {
              keys: jU,
              deal: UU,
              pending: TU,
              boughtCount: wU,
              onBuy: qU
            }, UU.slot)))
          }), (0, WF.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, WF.jsx)("span", {
              className: "SmugglerPackRotates",
              children: JU
            }), null !== KU && (0, WF.jsx)("span", {
              className: pF()("SmugglerPackStatus", KU.tone),
              children: KU.text
            })]
          })]
        })
      })
    }
    const QO = "Doom Rivet",
      CO = "Doom Crest",
      mO = {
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

    function kO(UU) {
      let {
        controller: jU
      } = UU;
      const eU = (0, JF.i)(jn, jU.getSnapshot()),
        nU = NF();
      return eU.enabled ? (0, WF.jsx)(gO, {
        keys: mO,
        open: eU.open,
        onDismiss: jU.dismiss,
        wallet: [{
          itemName: QO,
          amount: eU.rivetsOwned
        }, {
          itemName: CO,
          amount: eU.crestsOwned
        }],
        deals: eU.deals.map((UU => ({
          ...UU,
          prices: [{
            itemName: QO,
            amount: UU.rivets,
            owned: eU.rivetsOwned
          }, {
            itemName: CO,
            amount: UU.crests,
            owned: eU.crestsOwned
          }].filter((UU => {
            let {
              amount: jU
            } = UU;
            return jU > 0
          }))
        }))),
        rotatesAtMs: eU.rotatesAtMs,
        status: eU.status,
        pending: eU.pending,
        boughtCount: eU.boughtCount,
        onBuy: jU.buy,
        panelRef: nU,
        onKeyDown: cF
      }) : null
    }

    function sO(UU) {
      let {
        phase: jU,
        className: eU
      } = UU;
      return (0, WF.jsx)("span", {
        className: pF()("SkyblockMoon", `Moon-${jU}`, eU),
        "aria-hidden": "true"
      })
    }

    function bO(UU) {
      let {
        controller: jU
      } = UU;
      const eU = (0, JF.i)(Fn, jU.getSnapshot()),
        {
          t: nU
        } = (0, lF.P)();
      return eU.enabled ? (0, WF.jsx)(TF.g, {
        placement: "statBars",
        children: (0, WF.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: pF()("SkyblockPassageChip", eU.open && "Open"),
          "aria-label": nU("skyblockGame:passageChipLabel", {
            phase: eU.phaseName
          }),
          title: nU("skyblockGame:passageChipLabel", {
            phase: eU.phaseName
          }),
          onMouseDown: UU => {
            UU.preventDefault()
          },
          onClick: jU.toggle,
          children: (0, WF.jsx)(sO, {
            phase: eU.phase
          }, eU.phase)
        })
      }) : null
    }

    function MO(UU) {
      let {
        fish: jU
      } = UU;
      return (0, WF.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, WF.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, WF.jsx)(qF.c, {
            itemName: jU.itemName,
            amount: 0
          })
        }), (0, WF.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, WF.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: jU.displayName
          }), (0, WF.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: jU.where
          })]
        })]
      })
    }

    function xO(UU) {
      let {
        controller: jU
      } = UU;
      const eU = (0, JF.i)(Fn, jU.getSnapshot()),
        {
          t: nU
        } = (0, lF.P)(),
        FU = NF();
      return eU.enabled ? (0, WF.jsx)(LF.d, {
        show: eU.open,
        close: jU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, WF.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: FU,
          onKeyDown: cF,
          children: [(0, WF.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, WF.jsx)(sO, {
              phase: eU.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, WF.jsxs)("div", {
              children: [(0, WF.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: nU("skyblockGame:passageTitle")
              }), (0, WF.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: eU.phaseName
              })]
            }), (0, WF.jsx)(SF.l, {
              padIgnore: !0,
              onClick: jU.dismiss
            })]
          }), (0, WF.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: nU("skyblockGame:passageIntro")
          }), (0, WF.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, WF.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, WF.jsx)("h3", {
                children: nU("skyblockGame:passageVisiting")
              }), (0, WF.jsx)("ul", {
                className: "SkyblockPassageList",
                children: eU.visitors.map((UU => (0, WF.jsx)(MO, {
                  fish: UU
                }, UU.itemName)))
              })]
            }), (0, WF.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== eU.resting && (0, WF.jsxs)(WF.Fragment, {
                children: [(0, WF.jsx)("h3", {
                  children: nU("skyblockGame:passageResting")
                }), (0, WF.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, WF.jsx)(MO, {
                    fish: eU.resting
                  })
                })]
              }), (0, WF.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, WF.jsx)(sO, {
                  phase: eU.nextPhase
                }), (0, WF.jsx)("span", {
                  children: eU.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function vO() {
      return (0, WF.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((UU => (0, WF.jsx)("i", {
          style: {
            "--sparkle-index": UU
          }
        }, UU)))
      })
    }

    function PO(UU) {
      var jU;
      let {
        charm: eU,
        view: nU,
        controller: FU
      } = UU;
      const {
        t: OU
      } = (0, lF.P)(), pU = nU.shop, KU = (null === (jU = nU.sparkle) || void 0 === jU ? void 0 : jU.id) === eU.id;
      return (0, WF.jsxs)("li", {
        className: pF()("SkyblockLampLightCharm", eU.owned && "Owned", eU.socketed && "Socketed"),
        children: [KU && (0, WF.jsx)(vO, {}, nU.sparkle.count), (0, WF.jsx)("h4", {
          children: eU.name
        }), (0, WF.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: eU.effect
        }), (0, WF.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: eU.lines.map((UU => (0, WF.jsxs)("li", {
            className: pF()("SkyblockLampLightOddsLine", "better" === UU.tone ? "Better" : "worse" === UU.tone ? "Worse" : "Same"),
            children: [(0, WF.jsx)("span", {
              className: "Before",
              children: UU.before
            }), (0, WF.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, WF.jsx)("span", {
              className: "After",
              children: UU.after
            })]
          }, UU.label)))
        }), (0, WF.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: eU.owned ? eU.socketed ? (0, WF.jsxs)(WF.Fragment, {
            children: [(0, WF.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: OU("skyblockGame:lampLightSocketed")
            }), (0, WF.jsx)(SF.Z, {
              disabled: !nU.canCommand,
              ariaLabel: OU("skyblockGame:lampLightRemoveLabel", {
                charm: eU.name
              }),
              onClick: () => {
                FU.socket(null)
              },
              children: OU("skyblockGame:lampLightRemove")
            })]
          }) : (0, WF.jsx)(SF.f, {
            disabled: !nU.canCommand || !pU.heldRod,
            ariaLabel: OU("skyblockGame:lampLightSocketLabel", {
              charm: eU.name
            }),
            onClick: () => {
              FU.socket(eU.id)
            },
            children: OU("skyblockGame:lampLightSocket")
          }) : (0, WF.jsx)(SF.f, {
            disabled: !nU.canCommand || !eU.affordable,
            ariaLabel: OU("skyblockGame:lampLightBuyLabel", {
              item: eU.name,
              cost: eU.cost
            }),
            onClick: () => {
              FU.buy(eU.id)
            },
            children: eU.cost
          })
        })]
      })
    }

    function dO(UU) {
      var jU;
      let {
        tint: eU,
        view: nU,
        controller: FU
      } = UU;
      const {
        t: OU
      } = (0, lF.P)();
      return (0, WF.jsxs)("li", {
        className: pF()("SkyblockLampLightTint", eU.wearing && "Wearing"),
        style: {
          "--tint-colour": eU.colour
        },
        children: [(null === (jU = nU.sparkle) || void 0 === jU ? void 0 : jU.id) === eU.id && (0, WF.jsx)(vO, {}, nU.sparkle.count), (0, WF.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, WF.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: eU.name
        }), eU.wearing ? (0, WF.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: OU("skyblockGame:lampLightWearing")
        }) : (0, WF.jsx)(SF.f, {
          disabled: !nU.canCommand || !eU.owned && !eU.affordable,
          ariaLabel: eU.owned ? OU("skyblockGame:lampLightWearLabel", {
            tint: eU.name
          }) : OU("skyblockGame:lampLightBuyLabel", {
            item: eU.name,
            cost: eU.cost
          }),
          onClick: () => {
            eU.owned ? FU.wearTint(eU.id) : FU.buy(eU.id)
          },
          children: eU.owned ? OU("skyblockGame:lampLightWear") : eU.cost
        })]
      })
    }

    function Up(UU) {
      let {
        controller: jU
      } = UU;
      const eU = (0, JF.i)(fn, jU.getSnapshot()),
        {
          t: nU
        } = (0, lF.P)(),
        FU = eU.shop;
      return (0, WF.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, WF.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, WF.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: eU.balance
          }), (0, WF.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": eU.releasing,
            className: pF()("SkyblockLampLightSwitch", eU.releasing && "On"),
            disabled: eU.releasing ? "ready" !== eU.status : !eU.canCommand,
            onClick: () => {
              jU.setRelease(!eU.releasing)
            },
            children: [(0, WF.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, WF.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), nU("skyblockGame:lampLightRelease")]
          }), (0, WF.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: nU("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== eU.notice && (0, WF.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: eU.notice
        }), null !== FU && (0, WF.jsxs)(WF.Fragment, {
          children: [(0, WF.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, WF.jsx)("h3", {
              children: nU("skyblockGame:lampLightCharms")
            }), (0, WF.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: FU.oddsFor
            }), (0, WF.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((UU => (0, WF.jsx)("button", {
                type: "button",
                "aria-pressed": eU.situation === UU,
                className: pF()("SkyblockLampLightSituation", eU.situation === UU && "Selected"),
                onClick: () => {
                  jU.setSituation(UU)
                },
                children: nU("open" === UU ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, UU)))
            })]
          }), !FU.heldRod && (0, WF.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: nU("skyblockGame:lampLightHoldRod")
          }), (0, WF.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: FU.charms.map((UU => (0, WF.jsx)(PO, {
              charm: UU,
              view: eU,
              controller: jU
            }, UU.id)))
          }), (0, WF.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, WF.jsx)("h3", {
              children: nU("skyblockGame:lampLightTints")
            })
          }), (0, WF.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, WF.jsxs)("li", {
              className: pF()("SkyblockLampLightTint", "Islands", FU.wearingIslandColours && "Wearing"),
              children: [(0, WF.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, WF.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: nU("skyblockGame:lampLightIslandColours")
              }), FU.wearingIslandColours ? (0, WF.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: nU("skyblockGame:lampLightWearing")
              }) : (0, WF.jsx)(SF.f, {
                disabled: !eU.canCommand,
                ariaLabel: nU("skyblockGame:lampLightWearLabel", {
                  tint: nU("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  jU.wearTint(null)
                },
                children: nU("skyblockGame:lampLightWear")
              })]
            }), FU.tints.map((UU => (0, WF.jsx)(dO, {
              tint: UU,
              view: eU,
              controller: jU
            }, UU.id)))]
          })]
        })]
      })
    }

    function jp(UU) {
      let {
        controller: jU
      } = UU;
      const eU = (0, JF.i)(fn, jU.getSnapshot()),
        {
          t: nU
        } = (0, lF.P)();
      return eU.releasing ? (0, WF.jsx)(TF.g, {
        children: (0, WF.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            jU.setRelease(!1)
          },
          children: [(0, WF.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, WF.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [nU("skyblockGame:lampLightReleasing"), " \xb7 ", eU.balance]
          }), (0, WF.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: nU("skyblockGame:lampLightKeepCatches")
          }), null !== eU.gained && (0, WF.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: eU.gained.text
          }, eU.gained.count)]
        })
      }) : null
    }

    function ep(UU) {
      let {
        island: jU,
        view: eU,
        aim: nU
      } = UU;
      const {
        t: FU
      } = (0, lF.P)(), OU = jU.featuredFish;
      return (0, WF.jsxs)("li", {
        className: pF()("SkyblockKeepersChairIsland", `Island-${jU.id}`, jU.favoured && "Aimed", !jU.relit && "Dark"),
        children: [(0, WF.jsx)("h3", {
          children: jU.name
        }), jU.relit && null !== OU ? (0, WF.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, WF.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: FU("skyblockGame:keepersChairTideNotice")
          }), (0, WF.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, WF.jsx)(qF.c, {
              itemName: OU.itemName,
              amount: 0
            })
          }), (0, WF.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: OU.displayName
          })]
        }) : (0, WF.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, WF.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: FU("skyblockGame:keepersChairDark")
          })
        }), jU.relit && (jU.favoured ? (0, WF.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: FU("skyblockGame:keepersChairAimed")
        }) : (0, WF.jsx)(SF.f, {
          className: "SkyblockKeepersChairAim",
          disabled: !eU.canAim,
          ariaLabel: FU("skyblockGame:keepersChairAimLabel", {
            island: jU.name
          }),
          onClick: () => {
            nU(jU.id)
          },
          children: FU("skyblockGame:keepersChairAim")
        }))]
      }, jU.favoured ? eU.aimedCount : 0)
    }

    function np(UU) {
      let {
        controller: jU,
        lampLight: eU
      } = UU;
      const nU = (0, JF.i)(wn, jU.getSnapshot()),
        FU = (0, JF.i)(fn, eU.getSnapshot()),
        [OU, pU] = (0, SU.useState)("lamp"),
        {
          t: KU
        } = (0, lF.P)(),
        TU = NF();
      if (!nU.enabled) return null;
      const wU = "light" === OU && FU.enabled;
      return (0, WF.jsx)(LF.d, {
        show: nU.open,
        close: jU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, WF.jsxs)("section", {
          className: pF()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", wU && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: TU,
          onKeyDown: cF,
          children: [(0, WF.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, WF.jsxs)("div", {
              children: [(0, WF.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: KU("skyblockGame:keepersChairTitle")
              }), (0, WF.jsx)("p", {
                children: KU(wU ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, WF.jsx)(SF.l, {
              padIgnore: !0,
              ariaLabel: KU("skyblockGame:keepersChairClose"),
              onClick: jU.dismiss
            })]
          }), FU.enabled && (0, WF.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((UU => (0, WF.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === UU === wU,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === UU === wU ? "true" : void 0,
              className: pF()("SkyblockKeepersChairTab", "light" === UU === wU && "Selected"),
              onClick: () => {
                pU(UU)
              },
              children: [KU("lamp" === UU ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === UU && (0, WF.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: FU.balance
              })]
            }, UU)))
          }), (0, WF.jsx)("div", {
            className: "SkyblockKeepersChairTabPanel",
            "data-pad-tab-panel": !0,
            children: wU ? (0, WF.jsx)(Up, {
              controller: eU
            }) : (0, WF.jsx)(Fp, {
              view: nU,
              controller: jU
            })
          })]
        })
      })
    }

    function Fp(UU) {
      let {
        view: jU,
        controller: eU
      } = UU;
      const {
        t: nU
      } = (0, lF.P)();
      return (0, WF.jsxs)(WF.Fragment, {
        children: [(0, WF.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: jU.islands.map((UU => (0, WF.jsx)(ep, {
            island: UU,
            view: jU,
            aim: eU.aim
          }, UU.id)))
        }), null !== jU.almanac && (0, WF.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, WF.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: nU("skyblockGame:passageTitle")
          }), (0, WF.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, WF.jsx)(sO, {
              phase: jU.almanac.phase
            }), jU.almanac.phaseName]
          }), (0, WF.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, WF.jsx)(sO, {
              phase: jU.almanac.nextPhase
            }), jU.almanac.next]
          })]
        }), (0, WF.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, WF.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: nU("skyblockGame:keepersChairFavour")
          }), jU.aimed && (0, WF.jsx)(SF.Z, {
            className: "SkyblockKeepersChairRest",
            disabled: !jU.canAim,
            onClick: () => {
              eU.aim(null)
            },
            children: nU("skyblockGame:keepersChairRest")
          })]
        }), null !== jU.status && (0, WF.jsx)("p", {
          className: pF()("SkyblockKeepersChairStatus", "refused" === jU.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: jU.status.text
        })]
      })
    }

    function Op(UU) {
      let {
        controller: jU
      } = UU;
      const {
        t: eU
      } = (0, lF.P)(), nU = (0, JF.i)(un, jU.getSnapshot());
      if (!nU.enabled) return null;
      const FU = nU.freshCount > 0 ? eU("skyblockGame:reachLogOpenNews", {
        count: nU.freshCount
      }) : eU("skyblockGame:reachLogOpen");
      return (0, WF.jsx)(TF.g, {
        placement: "statBars",
        children: (0, WF.jsxs)("button", {
          type: "button",
          className: pF()("SkyblockReachLogButton", nU.freshCount > 0 && "HasNews", nU.pending && "Pending"),
          "aria-label": FU,
          title: FU,
          onClick: jU.ask,
          children: [nU.news && (0, WF.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${nU.newsToken}`), (0, WF.jsx)("span", {
            className: pF()("SkyblockReachLogIcon", nU.news && "Jump"),
            "aria-hidden": "true",
            children: (0, WF.jsx)(qF.c, {
              itemName: Jn,
              amount: 0
            })
          }, `icon:${nU.newsToken}`), nU.freshCount > 0 && (0, WF.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: nU.freshCount
          })]
        })
      })
    }

    function pp(UU) {
      let {
        gift: jU
      } = UU;
      return (0, WF.jsx)("li", {
        className: pF()("SkyblockRegularsGift", jU.given && "Given"),
        children: jU.text
      })
    }

    function Kp(UU) {
      let {
        regular: jU
      } = UU;
      const {
        t: eU
      } = (0, lF.P)();
      return (0, WF.jsxs)("li", {
        className: pF()("SkyblockRegularsCard", jU.tagged ? "Tagged" : "Untagged", jU.resting && "Resting"),
        children: [(0, WF.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, WF.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: jU.fishName,
            children: (0, WF.jsx)(qF.c, {
              itemName: jU.itemName,
              amount: 0
            })
          }), (0, WF.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, WF.jsx)("h3", {
              children: jU.name
            }), (0, WF.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: jU.fishName
            })]
          })]
        }), (0, WF.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: jU.line
        }), (0, WF.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, WF.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: jU.size
          }), jU.tagged && (0, WF.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: jU.resting ? eU("skyblockGame:regularsResting") : jU.meetings
          })]
        }), (0, WF.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: jU.chance
        }), (0, WF.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: jU.gifts.map((UU => (0, WF.jsx)(pp, {
            gift: UU
          }, UU.text)))
        }), jU.history.length > 0 && (0, WF.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: jU.history.map(((UU, jU) => (0, WF.jsx)("li", {
            children: UU
          }, jU)))
        })]
      })
    }

    function Tp(UU) {
      let {
        controller: jU,
        island: eU
      } = UU;
      const {
        t: nU
      } = (0, lF.P)(), FU = (0, JF.i)(Vn, jU.getSnapshot()), OU = FU.islands.find((UU => UU.id === eU));
      if (!FU.enabled || void 0 === OU) return null;
      const pU = nU("skyblockGame:regularsOpen");
      return (0, WF.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": pU,
        title: pU,
        onClick: () => {
          jU.openIsland(eU)
        },
        children: [(0, WF.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: nU("skyblockGame:regularsTitle")
        }), OU.regulars.map((UU => (0, WF.jsx)("span", {
          className: pF()("SkyblockRegularsStripIcon", UU.tagged && "Tagged"),
          title: UU.name,
          children: (0, WF.jsx)(qF.c, {
            itemName: UU.itemName,
            amount: 0
          })
        }, UU.id)))]
      })
    }

    function wp(UU) {
      var jU;
      let {
        controller: eU
      } = UU;
      const nU = (0, JF.i)(Vn, eU.getSnapshot()),
        {
          t: FU
        } = (0, lF.P)(),
        OU = NF();
      if (!nU.enabled) return null;
      const pU = null !== (jU = nU.islands.find((UU => UU.id === nU.selected))) && void 0 !== jU ? jU : null;
      return (0, WF.jsx)(LF.d, {
        show: nU.open,
        close: eU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, WF.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: OU,
          onKeyDown: cF,
          children: [(0, WF.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, WF.jsxs)("div", {
              children: [(0, WF.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: FU("skyblockGame:regularsTitle")
              }), (0, WF.jsx)("p", {
                children: FU("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, WF.jsx)(SF.l, {
              padIgnore: !0,
              onClick: eU.dismiss
            })]
          }), (0, WF.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: nU.islands.map((UU => {
              const jU = UU.id === nU.selected;
              return (0, WF.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": jU,
                "data-pad-tab": !0,
                "data-pad-selected": jU ? "true" : void 0,
                className: pF()("SkyblockReachLogTab", `Island-${UU.id}`, jU && "Selected", UU.charm.given && "GoldPage"),
                onClick: () => {
                  eU.selectIsland(UU.id)
                },
                children: (0, WF.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: UU.name
                })
              }, UU.id)
            }))
          }), (0, WF.jsxs)("div", {
            className: pF()("SkyblockRegularsPage", null !== pU && `Island-${pU.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [(0, WF.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: FU("skyblockGame:regularsHow")
            }), null !== pU && (0, WF.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: pU.regulars.map((UU => (0, WF.jsx)(Kp, {
                regular: UU
              }, UU.id)))
            })]
          }), null !== pU && (0, WF.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, WF.jsx)("span", {
              className: pF()("SkyblockRegularsCharm", pU.charm.given && "Given"),
              children: pU.charm.text
            })
          })]
        })
      })
    }
    const qp = [{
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
      Ap = Array.from({
        length: 6
      }, ((UU, jU) => ({
        "--x": `${(88*(.618034*jU%1)).toFixed(1)}%`,
        "--y": `${(10+37*jU%70).toFixed(1)}%`,
        "--size": 7 + jU % 3 * 3 + "rem",
        "--drift-x": 3 * (jU % 3 - 1) + "rem",
        "--drift-y": 2 * (jU % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + jU % 4 * 3 + "s",
        "--delay": 2.5 * -jU + "s"
      }))),
      lp = Array.from({
        length: 14
      }, ((UU, jU) => ({
        "--left": `${(3+94*((.618034*jU+.3)%1)).toFixed(1)}%`,
        "--size": 4 + jU % 4 * 2 + "px",
        "--sway": jU % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*jU%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*jU%12).toFixed(2)}s`
      }))),
      Jp = (0, SU.memo)((function(UU) {
        let {
          island: jU
        } = UU;
        return (0, WF.jsxs)("div", {
          className: pF()("SkyblockReachLogDepths", null !== jU && `Island-${jU}`),
          "aria-hidden": "true",
          children: [qp.map(((UU, jU) => (0, WF.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: UU
          }, `shaft${jU}`))), Ap.map(((UU, jU) => (0, WF.jsx)("span", {
            className: pF()("SkyblockReachLogMote", jU % 2 === 1 && "Violet"),
            style: UU
          }, `mote${jU}`))), lp.map(((UU, jU) => (0, WF.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: UU
          }, `bubble${jU}`)))]
        })
      })),
      Wp = 100;

    function ap(UU) {
      let {
        view: jU
      } = UU;
      const {
        t: eU
      } = (0, lF.P)();
      if (null === jU || 0 === jU.total) return null;
      const nU = Wp * jU.aspect,
        FU = eU("skyblockGame:hiddenWatersCount", {
          found: jU.found,
          total: jU.total
        });
      return (0, WF.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${eU("skyblockGame:hiddenWatersTitle")}: ${FU}`,
        children: [(0, WF.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${nU}`,
          "aria-hidden": "true",
          children: [jU.islands.map(((UU, jU) => (0, WF.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (UU.left + UU.width / 2) * Wp,
            cy: (UU.top + UU.height / 2) * nU,
            rx: UU.width / 2 * Wp,
            ry: UU.height / 2 * nU
          }, jU))), jU.pins.map(((UU, jU) => (0, WF.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: UU.left * Wp,
            cy: UU.top * nU,
            r: 13
          }, jU)))]
        }), (0, WF.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, WF.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: eU("skyblockGame:hiddenWatersTitle")
          }), (0, WF.jsx)("span", {
            className: jU.found === jU.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: FU
          })]
        })]
      })
    }

    function zp(UU) {
      let {
        view: jU,
        island: eU
      } = UU;
      const {
        t: nU
      } = (0, lF.P)(), FU = null === jU || void 0 === jU ? void 0 : jU.glimpses.get(eU);
      return void 0 === FU || 0 === FU.length ? null : (0, WF.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, WF.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: nU("skyblockGame:hiddenWatersGlimpsed")
        }), (0, WF.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: FU.map((UU => (0, WF.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, WF.jsx)(qF.c, {
              itemName: UU,
              amount: 0
            })
          }, UU)))
        })]
      })
    }
    const fp = ["Bronze", "Silver", "Gold"],
      tp = [{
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
      Hp = tp.slice(0, 2);

    function Dp(UU) {
      return UU ? tp : Hp
    }

    function Rp(UU) {
      let {
        fish: jU,
        letGoShown: eU
      } = UU;
      const {
        t: nU
      } = (0, lF.P)();
      return (0, WF.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [fp.map(((UU, eU) => {
          const FU = eU < jU.marks;
          return (0, WF.jsx)("span", {
            className: pF()("SkyblockReachLogPip", UU, FU && "Earned", FU && jU.fresh && eU === jU.marks - 1 && "Newest"),
            title: nU(An[eU])
          }, UU)
        })), (0, WF.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), Dp(eU).map(((UU, eU) => (0, WF.jsx)("span", {
          className: pF()("SkyblockReachLogRibbon", UU.className, !0 === jU.ribbons[eU] && "Earned"),
          title: nU(UU.titleKey)
        }, UU.className)))]
      })
    }

    function Lp(UU) {
      let {
        letGoShown: jU,
        haloShown: eU
      } = UU;
      const {
        t: nU
      } = (0, lF.P)();
      return (0, WF.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, WF.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: nU("skyblockGame:reachLogMarks"),
          children: [(0, WF.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), nU("skyblockGame:reachLogLegendMarks")]
        }), Dp(jU).map((UU => (0, WF.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: nU(UU.titleKey),
          children: [(0, WF.jsx)("span", {
            className: pF()("SkyblockReachLogRibbon", UU.className, "Earned")
          }), nU(UU.legendKey)]
        }, UU.className))), (0, WF.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: nU("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, WF.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), nU("skyblockGame:reachLogLegendGlimmer")]
        }), eU && (0, WF.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: nU("skyblockGame:reachLogHaloTitle"),
          children: [(0, WF.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), nU("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function Sp(UU) {
      let {
        returner: jU
      } = UU;
      return (0, WF.jsxs)("div", {
        className: pF()("SkyblockReachLogReturner", jU.back && "Back"),
        children: [(0, WF.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, WF.jsx)(qF.c, {
            itemName: jU.itemName,
            amount: 0
          })
        }), (0, WF.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: jU.line
        })]
      })
    }

    function cp(UU) {
      let {
        fish: jU,
        letGoShown: eU
      } = UU;
      const {
        t: nU
      } = (0, lF.P)();
      return (0, WF.jsxs)("li", {
        className: pF()("SkyblockReachLogCard", jU.caught ? "Caught" : "Unknown", jU.marks >= 3 && "GoldCard", jU.fresh && "Fresh", jU.visitor && "Visitor"),
        children: [jU.visitor && (0, WF.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: nU("skyblockGame:reachLogVisitor")
        }), jU.fresh && Array.from({
          length: 4
        }, ((UU, jU) => (0, WF.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, jU))), (0, WF.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [jU.halo && (0, WF.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: nU("skyblockGame:reachLogHaloTitle")
          }), (0, WF.jsx)(qF.c, {
            itemName: jU.itemName,
            amount: 0
          }), jU.glimmer && (0, WF.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: nU("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, WF.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: jU.name
        }), (0, WF.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: jU.chance
        }), (0, WF.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: jU.best
        }), (0, WF.jsx)(Rp, {
          fish: jU,
          letGoShown: eU
        })]
      })
    }

    function Np(UU) {
      let {
        page: jU,
        letGoShown: eU,
        hiddenWaters: nU
      } = UU;
      const {
        t: FU
      } = (0, lF.P)();
      return jU.awake ? (0, WF.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: jU.fish.map((UU => (0, WF.jsx)(cp, {
          fish: UU,
          letGoShown: eU
        }, UU.itemName)))
      }) : (0, WF.jsxs)(WF.Fragment, {
        children: [(0, WF.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: FU("skyblockGame:reachLogAsleep")
        }), (0, WF.jsx)(zp, {
          view: nU,
          island: jU.id
        })]
      })
    }

    function Xp(UU) {
      var jU, eU;
      let {
        controller: nU,
        regulars: FU,
        hiddenWaters: OU
      } = UU;
      const pU = (0, JF.i)(un, nU.getSnapshot()),
        KU = function(UU) {
          return (0, JF.i)(mn, UU.getSnapshot())
        }(OU),
        TU = (0, JF.i)(Vn, FU.getSnapshot()),
        {
          t: wU
        } = (0, lF.P)(),
        qU = NF();
      if (!pU.enabled) return null;
      const uU = null !== (jU = pU.pages.find((UU => UU.id === pU.selected))) && void 0 !== jU ? jU : null;
      return (0, WF.jsx)(LF.d, {
        show: pU.open,
        close: nU.dismiss,
        togglePointerLock: !1,
        className: pF()("SkyblockSkillsOverlay", TU.open && "SkyblockReachLogUnderLedger"),
        children: (0, WF.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: qU,
          onKeyDown: cF,
          children: [(0, WF.jsx)(Jp, {
            island: null !== (eU = null === uU || void 0 === uU ? void 0 : uU.id) && void 0 !== eU ? eU : null
          }), (0, WF.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, WF.jsxs)("div", {
              children: [(0, WF.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: wU("skyblockGame:reachLogTitle")
              }), (0, WF.jsx)("p", {
                children: wU("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, WF.jsx)(ap, {
              view: KU
            }), (0, WF.jsx)(SF.l, {
              padIgnore: !0,
              onClick: nU.dismiss
            })]
          }), (0, WF.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: pU.pages.map((UU => {
              const jU = UU.id === pU.selected,
                eU = UU.fish.some((UU => UU.fresh));
              return (0, WF.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": jU,
                "data-pad-tab": !0,
                "data-pad-selected": jU ? "true" : void 0,
                className: pF()("SkyblockReachLogTab", `Island-${UU.id}`, jU && "Selected", !UU.awake && "Asleep", UU.gold && "GoldPage", eU && "HasNews"),
                onClick: () => {
                  nU.selectPage(UU.id)
                },
                children: [(0, WF.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: UU.name
                }), UU.awake && (0, WF.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: wU("skyblockGame:reachLogCaughtCount", {
                    caught: UU.caught,
                    total: UU.total
                  })
                })]
              }, UU.id)
            }))
          }), (0, WF.jsxs)("div", {
            className: pF()("SkyblockReachLogPage", null !== uU && `Island-${uU.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [null !== uU && (0, WF.jsx)(Np, {
              page: uU,
              letGoShown: pU.letGoShown,
              hiddenWaters: KU
            }), !0 === (null === uU || void 0 === uU ? void 0 : uU.awake) && null !== uU.returner && (0, WF.jsx)(Sp, {
              returner: uU.returner
            }), !0 === (null === uU || void 0 === uU ? void 0 : uU.awake) && (0, WF.jsx)(Tp, {
              controller: FU,
              island: uU.id
            })]
          }), (0, WF.jsx)("footer", {
            className: pF()("SkyblockReachLogFooter", null !== uU && `Island-${uU.id}`, !0 === (null === uU || void 0 === uU ? void 0 : uU.gold) && "GoldPage"),
            children: !0 === (null === uU || void 0 === uU ? void 0 : uU.gold) ? (0, WF.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: wU("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, WF.jsxs)(WF.Fragment, {
              children: [(0, WF.jsx)(Lp, {
                letGoShown: pU.letGoShown,
                haloShown: !0 === (null === uU || void 0 === uU ? void 0 : uU.fish.some((UU => UU.halo)))
              }), (0, WF.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: wU("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var op = eU(8014);

    function Ep(UU) {
      let {
        conversation: jU,
        completedLabel: eU
      } = UU;
      return (0, WF.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, WF.jsxs)("header", {
          children: [(0, WF.jsx)("h3", {
            children: jU.questName
          }), jU.completed && (0, WF.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: eU
          })]
        }), jU.lines.map((UU => (0, WF.jsx)(op.c, {
          display: UU.display
        }, UU.key)))]
      })
    }

    function Bp(UU) {
      let {
        controller: jU
      } = UU;
      const {
        t: eU
      } = (0, lF.P)(), nU = (0, JF.i)(sn, jU.getSnapshot()), FU = NF();
      if (!nU.enabled) return null;
      const OU = !nU.loading && 0 === nU.conversations.length;
      return (0, WF.jsx)(LF.d, {
        show: nU.open,
        close: jU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, WF.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: FU,
          onKeyDown: cF,
          children: [(0, WF.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, WF.jsxs)("div", {
              children: [(0, WF.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: eU("skyblockDialogue:title")
              }), (0, WF.jsx)("p", {
                children: eU("skyblockDialogue:intro")
              })]
            }), (0, WF.jsx)(SF.l, {
              padIgnore: !0,
              onClick: jU.dismiss
            })]
          }), (0, WF.jsxs)("div", {
            className: pF()("SkyblockDialogueBody", {
              SingleColumn: null !== nU.questFocus || 0 === nU.characters.length
            }),
            children: [null === nU.questFocus && nU.characters.length > 0 && (0, WF.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: nU.characters.map((UU => (0, WF.jsx)(SF.f, {
                className: pF()("SkyblockDialogueCharacter", {
                  Selected: UU.selected
                }),
                onClick: () => {
                  jU.selectCharacter(UU.id)
                },
                children: (0, WF.jsx)(uF.c, {
                  text: UU.styling
                })
              }, UU.id)))
            }), (0, WF.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== nU.questFocus && (0, WF.jsx)(SF.f, {
                className: "SkyblockDialogueBack",
                onClick: jU.showCharacters,
                children: eU("skyblockDialogue:allCharacters")
              }), nU.loading && (0, WF.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: eU("skyblockDialogue:loading")
              }), OU && (0, WF.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: eU(null === nU.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), nU.conversations.map((UU => (0, WF.jsx)(Ep, {
                conversation: UU,
                completedLabel: nU.completedLabel
              }, UU.questId)))]
            })]
          })]
        })
      })
    }

    function Zp(UU) {
      let {
        controller: jU
      } = UU;
      const eU = (0, JF.i)(Pn, jU.getSnapshot()),
        {
          t: nU
        } = (0, lF.P)(),
        FU = NF();
      return eU.enabled ? (0, WF.jsx)(LF.d, {
        show: eU.open,
        close: jU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, WF.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: FU,
          onKeyDown: cF,
          children: [(0, WF.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, WF.jsxs)("div", {
              children: [(0, WF.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: nU("skyblockGame:autographBook")
              }), (0, WF.jsx)("p", {
                children: nU("skyblockGame:autographBookIntro")
              })]
            }), (0, WF.jsx)(SF.l, {
              padIgnore: !0,
              onClick: jU.dismiss
            })]
          }), (0, WF.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, WF.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, WF.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, WF.jsx)("strong", {
                  children: eU.total
                }), (0, WF.jsx)("span", {
                  children: nU("skyblockGame:autographTotal")
                })]
              }), (0, WF.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, WF.jsx)("strong", {
                  children: eU.rankTotal
                }), (0, WF.jsx)("span", {
                  children: nU("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === eU.entries.length ? (0, WF.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: nU("skyblockGame:autographBookEmpty")
            }) : (0, WF.jsx)("ul", {
              className: "SkyblockAutographList",
              children: eU.entries.map((UU => (0, WF.jsxs)("li", {
                className: pF()("SkyblockAutograph", {
                  Ranked: null !== UU.rank
                }),
                style: null === UU.rank ? void 0 : {
                  color: UU.rank.colour
                },
                children: [null !== UU.rank && (0, WF.jsx)(kF.c, {
                  className: "SkyblockAutographRankIcon",
                  name: UU.rank.icon,
                  kit: (0, kF.e)(UU.rank.icon)
                }), (0, WF.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, WF.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: UU.name
                  }), (0, WF.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== UU.rank && (0, WF.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: UU.rank.label
                    }), (0, WF.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: UU.signedOn
                    })]
                  })]
                })]
              }, UU.key)))
            })]
          })]
        })
      }) : null
    }
    const rp = (0, SU.memo)((function(UU) {
        let {
          controller: jU
        } = UU;
        return (0, WF.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: jU.display.mountWaypoint,
          children: [(0, WF.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, WF.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, WF.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, WF.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, WF.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, WF.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      Yp = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function Ip(UU) {
      return "next" === UU.phase ? "\u2192" : Yp[UU.kind]
    }
    const Gp = (0, SU.memo)((function(UU) {
      let {
        controller: jU,
        display: eU
      } = UU;
      const nU = (0, JF.i)(bj, jU.getNotificationSnapshot()),
        [FU, OU] = (0, SU.useState)(!1);
      return (0, JF.f)("qteStateUpdated", (UU => {
        OU(UU.isActive)
      })), (0, WF.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (FU ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [nU && (0, WF.jsxs)("div", {
          className: `SkyblockQuestNotification ${nU.kind} ${nU.phase}`,
          style: {
            "--quest-notification-duration": `${nU.durationMs}ms`,
            ...nU.accent && {
              "--quest-notification-accent": nU.accent
            }
          },
          children: [(0, WF.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (nU.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, WF.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: Ip(nU)
            }), nU.iconItem && (0, WF.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, WF.jsx)(qF.c, {
                itemName: nU.iconItem,
                amount: 0
              })
            })]
          }), (0, WF.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, WF.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: nU.title
            }), (0, WF.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, WF.jsx)(VF.c, {
                text: nU.name
              })
            }), nU.description && (0, WF.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, WF.jsx)(VF.c, {
                text: nU.description
              })
            }), nU.reward && (0, WF.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, WF.jsx)(VF.c, {
                text: nU.reward
              })
            })]
          })]
        }, nU.token), (null === nU || void 0 === nU ? void 0 : nU.waypointNameKey) && (0, WF.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": nU.waypointNameKey,
          "data-notification-token": nU.token,
          ref: eU.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${nU.token}`)]
      })
    }));

    function hp(UU) {
      const jU = parseInt(UU.replace("#", ""), 16);
      return `${jU>>16&255}, ${jU>>8&255}, ${255&jU}`
    }
    const Vp = (0, SU.memo)((function(UU) {
      let {
        controller: jU
      } = UU;
      const {
        t: eU
      } = (0, lF.P)(), nU = (0, JF.i)(He, jU.getSnapshot());
      if (!nU) return null;
      const FU = "arrival" === nU.phase;
      return (0, WF.jsxs)("div", {
        className: pF()("SkyblockPortalTransit", {
          Departure: !FU,
          Arrival: FU
        }),
        style: {
          "--portal-rgb": hp(nU.colour),
          "--portal-duration": `${nU.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, WF.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, WF.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            jU.finishArrival(nU.token)
          }
        }), (0, WF.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, WF.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !FU && (0, WF.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: eU("skyblockGame:portalTransitHeading")
          }), (0, WF.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: eU(nU.zoneNameKey)
          })]
        })]
      }, nU.token)
    }));

    function yp() {
      const UU = document.querySelector(".SkyblockHudCoins"),
        jU = null === UU || void 0 === UU ? void 0 : UU.getBoundingClientRect();
      return jU && jU.width > 0 ? {
        x: jU.left + Math.min(jU.width, 24) / 2,
        y: jU.top + jU.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function ip(UU) {
      return {
        x: UU.left + UU.width / 2,
        y: UU.top + UU.height / 2
      }
    }

    function gp() {
      var UU;
      const jU = null === (UU = document.querySelector(".HotBar")) || void 0 === UU ? void 0 : UU.getBoundingClientRect();
      return jU && jU.width > 0 ? ip(jU) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function Qp(UU) {
      let {
        items: jU,
        origins: eU,
        target: nU
      } = UU;
      return (0, WF.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: jU.map(((UU, jU) => {
          const FU = eU[jU];
          return (0, WF.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${FU.x}px`,
              top: `${FU.y}px`,
              "--item-dx": nU.x - FU.x + "px",
              "--item-dy": nU.y - FU.y + "px",
              "--item-delay": 2e3 + 160 * jU + "ms",
              "--item-flight": "700ms"
            },
            children: (0, WF.jsx)(qF.c, {
              itemName: UU.dailyRewardItemName,
              amount: 0
            })
          }, UU.dailyRewardItemName)
        }))
      })
    }

    function Cp(UU, jU) {
      const eU = -Math.PI / 2 + 1.25 * (UU / (jU - 1) * 2 - 1),
        nU = 70 + UU % 3 * 22;
      return {
        x: Math.cos(eU) * nU,
        y: Math.sin(eU) * nU * .7
      }
    }

    function mp(UU) {
      let {
        origin: jU,
        target: eU,
        count: nU
      } = UU;
      const FU = [];
      for (let OU = 0; OU < nU; OU++) {
        const UU = Cp(OU, nU);
        FU.push((0, WF.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${jU.x}px`,
            top: `${jU.y}px`,
            "--coin-bx": `${UU.x}px`,
            "--coin-by": `${UU.y}px`,
            "--coin-dx": eU.x - jU.x + "px",
            "--coin-dy": eU.y - jU.y + "px",
            "--coin-delay": `${Ne(OU,nU)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, WF.jsx)(qF.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, OU))
      }
      return (0, WF.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: FU
      })
    }

    function kp(UU) {
      let {
        day: jU
      } = UU;
      const eU = cU[jU - 1];
      return (0, WF.jsxs)(WF.Fragment, {
        children: [(0, WF.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, WF.jsx)(qF.c, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, AF.g)(eU.dailyRewardCoins)]
        }), eU.dailyRewardItems.map((UU => (0, WF.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, WF.jsx)(qF.c, {
            itemName: UU.dailyRewardItemName,
            amount: 0
          }), "\xd7", UU.dailyRewardItemAmount]
        }, UU.dailyRewardItemName)))]
      })
    }

    function sp(UU) {
      let {
        day: jU
      } = UU;
      const eU = XU(jU);
      return (0, WF.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: cU.map(((UU, nU) => {
          const FU = nU + 1;
          return (0, WF.jsxs)("li", {
            className: pF()("SkyblockDailyRewardTile", {
              Claimed: FU < jU && FU !== eU,
              Today: FU === jU,
              Tomorrow: FU === eU,
              Jackpot: FU === NU
            }),
            children: [(0, WF.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: FU
            }), (0, WF.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, WF.jsx)(qF.c, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, AF.g)(UU.dailyRewardCoins)]
            }), UU.dailyRewardItems.map((UU => (0, WF.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, WF.jsx)(qF.c, {
                itemName: UU.dailyRewardItemName,
                amount: 0
              }), "\xd7", UU.dailyRewardItemAmount]
            }, UU.dailyRewardItemName)))]
          }, FU)
        }))
      })
    }

    function bp(UU) {
      let {
        view: jU
      } = UU;
      const {
        t: eU
      } = (0, lF.P)(), nU = (0, SU.useRef)(null), FU = (0, SU.useRef)(null), [OU, pU] = (0, SU.useState)(null);
      (0, SU.useLayoutEffect)((() => {
        var UU;
        const jU = null === (UU = nU.current) || void 0 === UU ? void 0 : UU.getBoundingClientRect();
        if (jU) {
          var eU, OU;
          const UU = Array.from(null !== (eU = null === (OU = FU.current) || void 0 === OU ? void 0 : OU.children) && void 0 !== eU ? eU : [], (UU => ip(UU.getBoundingClientRect())));
          pU({
            origin: ip(jU),
            target: yp(),
            itemOrigins: UU,
            itemTarget: gp()
          })
        }
      }), []);
      const KU = XU(jU.day),
        TU = function(UU, jU) {
          const [eU, nU] = (0, SU.useState)((() => (0, rj.b)() ? UU : 0));
          return (0, SU.useEffect)((() => {
            if ((0, rj.b)()) return;
            const eU = performance.now();
            let FU = 0;
            const OU = pU => {
              const KU = Math.min(Math.max((pU - eU) / jU, 0), 1);
              nU(Math.round(UU * (1 - (1 - KU) ** 3))), KU < 1 && (FU = requestAnimationFrame(OU))
            };
            return FU = requestAnimationFrame(OU), () => {
              cancelAnimationFrame(FU)
            }
          }), [UU, jU]), eU
        }(jU.coins, 450);
      return (0, WF.jsxs)("div", {
        className: pF()("SkyblockDailyReward", {
          Jackpot: jU.day === NU
        }),
        style: {
          "--daily-duration": `${jU.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, WF.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, WF.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, WF.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, WF.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: eU("skyblockGame:dailyRewardTitle")
            }), (0, WF.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: eU("skyblockGame:dailyRewardDay", {
                day: String(jU.day)
              })
            })]
          }), (0, WF.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: nU,
            children: [(0, WF.jsx)(qF.c, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, WF.jsxs)("span", {
              children: ["+", (0, AF.g)(TU)]
            })]
          }), jU.items.length > 0 && (0, WF.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: FU,
            children: jU.items.map((UU => (0, WF.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, WF.jsx)(qF.c, {
                itemName: UU.dailyRewardItemName,
                amount: 0
              }), "\xd7", UU.dailyRewardItemAmount]
            }, UU.dailyRewardItemName)))
          }), (0, WF.jsx)(sp, {
            day: jU.day
          }), (0, WF.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [eU("skyblockGame:dailyRewardComeBack"), (0, WF.jsx)(kp, {
              day: KU
            })]
          })]
        }), null !== OU && (0, WF.jsx)(mp, {
          origin: OU.origin,
          target: OU.target,
          count: jU.flyingCoins
        }), null !== OU && OU.itemOrigins.length === jU.items.length && (0, WF.jsx)(Qp, {
          items: jU.items,
          origins: OU.itemOrigins,
          target: OU.itemTarget
        })]
      })
    }
    const Mp = (0, SU.memo)((function(UU) {
        let {
          controller: jU
        } = UU;
        const eU = (0, JF.i)(Le, jU.getSnapshot());
        return eU ? (0, WF.jsx)(bp, {
          view: eU
        }, eU.token) : null
      })),
      xp = "Gold Coin";

    function vp(UU) {
      return 650 + 220 * UU
    }

    function Pp(UU) {
      return {
        "--letter-delay": `${vp(UU)}ms`,
        "--letter-land": `${vp(UU)+300}ms`
      }
    }

    function dp(UU) {
      let {
        letterCount: jU
      } = UU;
      return (0, WF.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, WF.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, WF.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, WF.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: jU
        }, ((UU, jU) => (0, WF.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: Pp(jU),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, jU)))]
      })
    }

    function UK(UU) {
      var jU, eU, nU;
      let {
        letter: FU,
        index: OU
      } = UU;
      const {
        t: pU
      } = (0, lF.P)(), KU = null !== (jU = null === (eU = FU.items[0]) || void 0 === eU ? void 0 : eU.itemName) && void 0 !== jU ? jU : xp;
      return (0, WF.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: Pp(OU),
        children: [(0, WF.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, WF.jsx)(qF.c, {
            itemName: KU,
            amount: 0
          })
        }), (0, WF.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: pU(FU.reasonKey, null !== (nU = FU.reasonParams) && void 0 !== nU ? nU : void 0)
        }), (0, WF.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [FU.coins > 0 && (0, WF.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, WF.jsx)(qF.c, {
              itemName: xp,
              amount: 0
            }), "+", (0, AF.g)(FU.coins)]
          }), FU.items.map(((UU, jU) => (0, WF.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, WF.jsx)(qF.c, {
              itemName: UU.itemName,
              amount: 0
            }), UU.label, " \xd7", UU.amount]
          }, jU)))]
        })]
      })
    }

    function jK(UU) {
      let {
        view: jU
      } = UU;
      const {
        t: eU
      } = (0, lF.P)();
      return (0, WF.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${jU.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${vp(jU.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, WF.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, WF.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, WF.jsx)(dp, {
              letterCount: jU.letters.length
            }), (0, WF.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: eU("skyblockGame:mailboxTitle")
            })]
          }), (0, WF.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: jU.letters.map(((UU, jU) => (0, WF.jsx)(UK, {
              letter: UU,
              index: jU
            }, jU)))
          }), jU.more > 0 && (0, WF.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: eU("skyblockGame:mailboxMore", {
              count: String(jU.more)
            })
          })]
        })
      })
    }
    const eK = (0, SU.memo)((function(UU) {
      let {
        controller: jU
      } = UU;
      const eU = (0, JF.i)(oe, jU.getSnapshot());
      return eU ? (0, WF.jsx)(jK, {
        view: eU
      }, eU.token) : null
    }));

    function nK(UU) {
      let {
        controller: jU
      } = UU;
      const {
        t: eU
      } = (0, lF.P)(), nU = (0, JF.i)(Hn, jU.getSnapshot());
      if (null === nU) return null;
      const FU = nU.fullSet ? "empty" === nU.fuelState ? {
        text: eU("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: eU("skyblockGame:magmawardHudFullSet", {
          worn: String(nU.wornCount)
        }),
        tone: "partial"
      };
      return (0, WF.jsx)(TF.g, {
        placement: "statBars",
        children: (0, WF.jsxs)("div", {
          className: pF()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${nU.fuelState}`, {
            "SkyblockMagmawardHud-partial": !nU.fullSet,
            "SkyblockMagmawardHud-armed": nU.fullSet && "empty" !== nU.fuelState
          }),
          children: [null !== nU.flare && (0, WF.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${nU.flare}`
          }, `flare:${nU.flareToken}`), (0, WF.jsx)("div", {
            className: pF()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: nU.setLit
            }),
            children: nU.pieces.map(((UU, jU) => (0, WF.jsx)("div", {
              className: pF()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: UU.worn,
                SkyblockMagmawardPieceJustWorn: UU.justWorn
              }),
              children: (0, WF.jsx)(qF.c, {
                itemName: UU.itemName,
                amount: 0
              })
            }, `${jU}:${UU.wornToken}`)))
          }, `pieces:${nU.setLitToken}`), (0, WF.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, WF.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, WF.jsxs)("div", {
              className: pF()("SkyblockMagmawardFuelCounter", nU.pulse && `SkyblockMagmawardFuelCounter-${nU.pulse}`),
              children: [(0, WF.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, WF.jsx)(qF.c, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, WF.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: nU.fuel
              })]
            }, `counter:${nU.pulseToken}`), "burn" === nU.pulse && (0, WF.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${nU.pulseToken}`)]
          }), FU && (0, WF.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${FU.tone} SmallTextBold`,
            children: FU.text
          })]
        })
      })
    }

    function FK(UU) {
      let {
        controller: jU
      } = UU;
      const {
        t: eU,
        selectedLanguage: nU
      } = (0, lF.P)(), FU = (0, JF.i)(Rn, jU.getSnapshot());
      return null === FU ? null : (0, WF.jsx)(TF.g, {
        placement: "statBars",
        children: (0, WF.jsxs)("div", {
          className: pF()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: FU.inRange
          }),
          style: {
            "--glowtide-colour": FU.colour
          },
          "aria-label": eU("skyblockGame:glowtideChipLabel"),
          children: [(0, WF.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), FU.inRange ? (0, WF.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: eU("skyblockGame:glowtideChipInRange")
          }, `call:${FU.inRangeToken}`) : (0, WF.jsxs)(WF.Fragment, {
            children: [(0, WF.jsx)("div", {
              ref: jU.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, WF.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: eU("skyblockGame:waypointDistance", {
                distance: DU(FU.distance, nU.code)
              })
            })]
          })]
        })
      })
    }

    function OK(UU) {
      let {
        controller: jU
      } = UU;
      const {
        t: eU
      } = (0, lF.P)(), nU = (0, JF.i)(Sn, jU.getSnapshot());
      return null === nU ? null : (0, WF.jsx)(TF.g, {
        placement: "statBars",
        children: (0, WF.jsxs)("div", {
          className: pF()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: nU.full
          }),
          "aria-label": eU("skyblockGame:glowMeterLabel", {
            fill: String(nU.fill),
            capacity: String(nU.capacity)
          }),
          children: [nU.burst && (0, WF.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${nU.burstToken}`), (0, WF.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, WF.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${nU.ratio})`
              }
            }), nU.gained && (0, WF.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${nU.gainToken}`), nU.full && Array.from({
              length: 5
            }, ((UU, jU) => (0, WF.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, jU)))]
          }), nU.full && nU.rares.map((UU => (0, WF.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, WF.jsx)(qF.c, {
              itemName: UU,
              amount: 0
            })
          }, UU))), nU.ready && (0, WF.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, WF.jsx)("span", {
              children: eU("skyblockGame:glowMeterReady")
            })
          }, `ready:${nU.fullToken}`)]
        })
      })
    }

    function pK(UU) {
      let {
        controller: jU
      } = UU;
      const {
        t: eU
      } = (0, lF.P)(), nU = (0, JF.i)(Nn, jU.getSnapshot());
      if (null === nU) return null;
      const FU = "waiting" === nU.phase,
        OU = {
          animationDuration: `${nU.waitMs}ms`,
          animationDelay: -nU.elapsedMs + "ms"
        },
        pU = FU ? void 0 : {
          animationDuration: `${nU.waitMs}ms`
        };
      return (0, WF.jsxs)("div", {
        className: FU ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [FU && (0, WF.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((UU, jU) => (0, WF.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, jU))), (0, WF.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: OU
          }), (0, WF.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, WF.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, WF.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: OU
            })]
          }), (0, WF.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, WF.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: pU,
          children: eU(nU.line)
        }, nU.lineIndex)]
      }, nU.token)
    }

    function KK(UU) {
      let {
        chart: jU,
        showHere: eU,
        className: nU
      } = UU;
      return (0, WF.jsx)("div", {
        className: pF()("SkyblockTideChartGrid", nU, null !== jU.pictureName && "Complete"),
        "aria-hidden": "true",
        children: jU.cells.map(((UU, nU) => {
          const FU = 0 !== (jU.pulseCells & 1 << nU),
            OU = jU.castCell === nU;
          return (0, WF.jsx)("span", {
            className: pF()("SkyblockTideChartCell", `Cell-${UU}`, FU && "Pulse", OU && "Cast", eU && jU.hereCell === nU && "Here")
          }, `${nU}:${FU?`p${jU.pulseToken}`:""}:${OU?`c${jU.castToken}`:""}`)
        }))
      })
    }

    function TK(UU) {
      let {
        controller: jU
      } = UU;
      const eU = (0, JF.i)(En, jU.getSnapshot()),
        {
          t: nU
        } = (0, lF.P)(),
        FU = eU.chip;
      if (!eU.enabled || null === FU) return null;
      const OU = nU("skyblockGame:tideChartsChipLabel", {
        island: FU.islandName,
        lit: String(FU.lit),
        ink: String(FU.ink)
      });
      return (0, WF.jsx)(TF.g, {
        placement: "statBars",
        children: (0, WF.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: pF()("SkyblockTideChartsChip", eU.open && "Open", null !== FU.pictureName && "Complete"),
          "aria-label": OU,
          title: OU,
          onMouseDown: UU => {
            UU.preventDefault()
          },
          onClick: jU.toggle,
          children: [(0, WF.jsx)(KK, {
            chart: FU,
            showHere: !1,
            className: "Mini"
          }), (0, WF.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [FU.lit, "/", FU.ink]
          })]
        })
      })
    }

    function wK(UU) {
      let {
        controller: jU
      } = UU;
      const eU = (0, JF.i)(En, jU.getSnapshot()),
        {
          t: nU
        } = (0, lF.P)(),
        FU = NF(),
        OU = eU.card;
      return eU.enabled && null !== OU ? (0, WF.jsx)(LF.d, {
        show: eU.open,
        close: jU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, WF.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: FU,
          onKeyDown: cF,
          children: [(0, WF.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, WF.jsxs)("div", {
              children: [(0, WF.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: nU("skyblockGame:tideChartsTitle")
              }), (0, WF.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: nU("skyblockGame:tideChartsIntro")
              })]
            }), (0, WF.jsx)(SF.l, {
              padIgnore: !0,
              ariaLabel: nU("skyblockGame:tideChartsClose"),
              onClick: jU.dismiss
            })]
          }), eU.tabs.length > 1 && (0, WF.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": nU("skyblockGame:tideChartsIslands"),
            children: eU.tabs.map((UU => (0, WF.jsx)("button", {
              type: "button",
              className: pF()("SkyblockTideChartsTab", UU.selected && "Selected"),
              "aria-pressed": UU.selected,
              onClick: () => {
                jU.Jl(UU.island)
              },
              children: UU.name
            }, UU.island)))
          }), (0, WF.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, WF.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": OU.gridLabel,
              children: (0, WF.jsx)(KK, {
                chart: OU,
                showHere: !0,
                className: "Large"
              })
            }), (0, WF.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, WF.jsx)("h3", {
                children: OU.islandName
              }), (0, WF.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: OU.litText
              }), null === OU.pictureName ? (0, WF.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: nU("skyblockGame:tideChartsPictureHidden")
              }) : (0, WF.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: nU("skyblockGame:tideChartsPictureRevealed", {
                  picture: OU.pictureName
                })
              }, OU.pictureName), (0, WF.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, WF.jsxs)("li", {
                  children: [(0, WF.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), nU("skyblockGame:tideChartsLegendLit")]
                }), (0, WF.jsxs)("li", {
                  children: [(0, WF.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), nU("skyblockGame:tideChartsLegendClear")]
                }), null !== OU.hereCell && (0, WF.jsxs)("li", {
                  children: [(0, WF.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), nU("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, WF.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, WF.jsx)("span", {
                  children: eU.turnsText
                }), (0, WF.jsx)("span", {
                  children: eU.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }
    var qK = eU(1414);

    function uK(UU) {
      var jU;
      let {
        controller: eU
      } = UU;
      const {
        selectedLanguage: nU
      } = (0, lF.P)(), FU = nU.code;
      (0, SU.useEffect)((() => {
        eU.setTranslator(((UU, jU) => (0, lF.H)(FU, UU, jU)), FU, ((UU, jU) => (0, lF.A)(FU, UU, jU)))
      }), [eU, FU]);
      const OU = (0, JF.i)(qU, eU.map.getSnapshot()),
        pU = null !== (0, qK.p)();
      return (0, WF.jsxs)(WF.Fragment, {
        children: [(0, WF.jsx)(Gp, {
          controller: eU.quests,
          display: eU.navigation.display
        }), OU.enabled && !pU && (0, WF.jsx)(IF, {
          controller: eU.navigation
        }), (0, WF.jsx)(aF, {
          controller: eU,
          minimap: OU.enabled && (null === (jU = OU.presentation) || void 0 === jU ? void 0 : jU.minimap) && (0, WF.jsx)(YF, {
            view: OU.presentation.minimap,
            navigation: eU.navigation,
            controller: eU.map
          }),
          children: (0, WF.jsx)(mF, {
            controller: eU.quests,
            surface: "hud"
          })
        }), (0, WF.jsx)(rp, {
          controller: eU.navigation
        }), (0, WF.jsx)(Vp, {
          controller: eU.portalTransit
        }), (0, WF.jsx)(Mp, {
          controller: eU.dailyReward
        }), (0, WF.jsx)(eK, {
          controller: eU.mailbox
        }), (0, WF.jsx)(nK, {
          controller: eU.magmaward
        }), (0, WF.jsx)(FK, {
          controller: eU.glowtide
        }), (0, WF.jsx)(bO, {
          controller: eU.passage
        }), (0, WF.jsx)(TK, {
          controller: eU.tideCharts
        }), (0, WF.jsx)(OK, {
          controller: eU.glowMeter
        }), (0, WF.jsx)(Op, {
          controller: eU.reachLog
        }), (0, WF.jsx)(pK, {
          controller: eU.hushWait
        }), (0, WF.jsx)(jp, {
          controller: eU.lampLight
        }), (0, WF.jsx)(GF, {
          controller: eU.skills,
          surface: "hud"
        })]
      })
    }

    function AK(UU) {
      let {
        controller: jU
      } = UU;
      return (0, WF.jsxs)(WF.Fragment, {
        children: [(0, WF.jsx)(rF, {
          controller: jU.map,
          navigation: jU.navigation
        }), (0, WF.jsx)(GF, {
          controller: jU.skills,
          surface: "menu"
        }), (0, WF.jsx)(mF, {
          controller: jU.quests,
          surface: "menu"
        }), (0, WF.jsx)(SO, {
          controller: jU.dungeons
        }), (0, WF.jsx)(XO, {
          controller: jU.collections
        }), (0, WF.jsx)(BO, {
          controller: jU.questGraph
        }), (0, WF.jsx)(GO, {
          controller: jU.forge
        }), (0, WF.jsx)(kO, {
          controller: jU.smuggler
        }), (0, WF.jsx)(np, {
          controller: jU.keepersChair,
          lampLight: jU.lampLight
        }), (0, WF.jsx)(Xp, {
          controller: jU.reachLog,
          regulars: jU.regulars,
          hiddenWaters: jU.hiddenWaters
        }), (0, WF.jsx)(wp, {
          controller: jU.regulars
        }), (0, WF.jsx)(xO, {
          controller: jU.passage
        }), (0, WF.jsx)(wK, {
          controller: jU.tideCharts
        }), (0, WF.jsx)(Bp, {
          controller: jU.dialogue
        }), (0, WF.jsx)(Zp, {
          controller: jU.autographs
        })]
      })
    }
    var lK = eU(13544);
    const JK = he + me;

    function WK(UU, jU) {
      const eU = [{
        sound: "rpgKnifeSlice1",
        beat: he,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: he,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: he,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: he,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: he,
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
        Jl: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: JK + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        Jl: !0,
        beat: JK + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: JK + 60,
        lead: 180,
        volume: .5 + .06 * UU,
        rate: .82 + .07 * UU
      }];
      return UU >= 4 && eU.push({
        sound: "exp_levelup",
        beat: JK + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), jU && eU.push({
        sound: "trumpetFlare",
        beat: JK + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), eU.push({
        sound: "harp_pling",
        beat: Ve,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), eU
    }
    class aK {
      constructor(UU) {
        this.deps = UU, this.pending = new Map, this.localHook = null
      }
      hookWaiting(UU, jU) {
        this.pending.delete(UU);
        const eU = this.deps.now();
        if (null === jU) {
          var nU;
          if ((null === (nU = this.localHook) || void 0 === nU ? void 0 : nU.hookId) === UU) {
            const UU = eU >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(UU)
          }
          return
        }
        const FU = eU + jU;
        this.settle(UU, FU) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(UU, {
          untilMs: eU + 1e3,
          biteAtMs: FU
        }))
      }
      getLocalHook() {
        var UU, jU;
        return null !== (UU = null === (jU = this.localHook) || void 0 === jU ? void 0 : jU.hookId) && void 0 !== UU ? UU : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const UU = this.deps.now();
        for (const [jU, {
            untilMs: eU,
            biteAtMs: nU
          }] of this.pending)(this.settle(jU, nU) || UU > eU) && this.pending.delete(jU)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(UU, jU) {
        const eU = this.deps.getLineOwner(UU);
        if (null === eU) return !1;
        if (!this.deps.isLocalPlayer(eU)) return !0;
        if (this.localHook = {
            hookId: UU,
            biteAtMs: jU
          }, !this.deps.isHushWaiting()) {
          const [jU, eU] = this.deps.getHookPosition(UU);
          this.deps.onCastLanded(jU, eU)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var zK = eU(4005);
    const fK = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      tK = {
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
    class HK {
      constructor(UU) {
        this.deps = UU, this.tell = null
      }
      receiveTell(UU) {
        let {
          biteTellTier: jU
        } = UU;
        this.tell = {
          tier: jU,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(UU) {
        const jU = this.tell;
        if (this.tell = null, !UU) return;
        const eU = null !== jU && this.deps.now() - jU.atMs <= 3e3 ? jU.tier : 0;
        this.deps.vibrate(fK[eU])
      }
      burstAtHook() {
        const UU = this.tell,
          jU = this.deps.getLocalHookPosition();
        null === UU || UU.burst || null === jU || (UU.burst = !0, this.deps.playParticles(function(UU, jU) {
          let [eU, nU, FU] = jU;
          const {
            count: OU,
            rise: pU,
            colour: KU
          } = tK[UU], [TU, wU, qU] = KU;
          return {
            texture: "glint",
            pos1: [eU - .3, nU, FU - .3],
            pos2: [eU + .3, nU + .2, FU + .3],
            dir1: [-.6, pU, -.6],
            dir2: [.6, 1.4 * pU, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: OU,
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
              minColor: [TU, wU, qU, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [TU, wU, qU, 0],
              maxColor: [TU, wU, qU, 0]
            }],
            blendMode: zK.h.Add,
            hideDist: 48
          }
        }(UU.tier, jU)))
      }
    }
    var DK = eU(1586),
      RK = eU(2698),
      LK = eU(32),
      SK = eU(66839),
      cK = eU(938);
    const NK = cK.g.Tl * cK.g.playerEyeToHeightRatio;
    class XK {
      constructor(UU) {
        this.host = UU, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      Gu(UU) {
        this.lava = UU, this.nextUpdateAt = 0
      }
      yu() {
        var UU;
        const jU = this.host.now();
        if (jU < this.nextUpdateAt) return;
        this.nextUpdateAt = jU + 250;
        const eU = this.host.playerPosition(),
          nU = eU && this.findNearest([eU[0], eU[1] + NK, eU[2]]);
        if (!nU || nU.distance >= 40) return void this.stop();
        const FU = .5 * Math.min(1, (40 - nU.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(FU) : this.loop = this.host.play("lavaFlow", FU, nU.position, 40 + NK, 9, !0), null === (UU = this.loop) || void 0 === UU || UU.setPosition(nU.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var UU;
        null === (UU = this.loop) || void 0 === UU || UU.stop(), this.loop = null
      }
      findNearest(UU) {
        let jU = -1,
          eU = 1 / 0;
        for (let nU = 0; nU < this.lava.length; nU += 3) {
          const FU = this.lava[nU] - UU[0],
            OU = this.lava[nU + 1] - UU[1],
            pU = this.lava[nU + 2] - UU[2],
            KU = FU * FU + OU * OU + pU * pU;
          KU < eU && (eU = KU, jU = nU)
        }
        return jU < 0 ? null : {
          position: [this.lava[jU], this.lava[jU + 1], this.lava[jU + 2]],
          distance: Math.sqrt(eU)
        }
      }
    }
    var oK = eU(2839),
      EK = eU(66421);
    const BK = {
      "Grey Portal": "Gray"
    };
    for (const yK of AU.Jc) BK[`${yK} Portal`] = yK;
    const ZK = Object.keys(BK),
      rK = Object.fromEntries(ZK.map((UU => [UU, (0, AU.S)(AU.B[`${(0,AU.Fd)(BK[UU])}Team`])])));
    Object.fromEntries(ZK.map((UU => [UU, AU.B[`${(0,AU.Fd)(BK[UU])}UiText`]])));
    class YK {
      constructor(UU, jU) {
        this.presentation = UU, this.portal = jU, this.unlocked = void 0
      }
      Gu(UU) {
        const jU = !1 === this.unlocked && UU;
        this.unlocked = UU, this.yu();
        const {
          min: eU,
          max: nU,
          unlockedBlock: FU
        } = this.portal;
        if (jU && this.presentation.hasChunk(...eU)) {
          const [UU, jU, OU] = rK[FU];
          this.presentation.playParticles({
            pos1: [...eU],
            pos2: nU.map((UU => UU + 1)),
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
              minColor: [UU, jU, OU, 1],
              maxColor: [Math.min(255, UU + 55), Math.min(255, jU + 55), Math.min(255, OU + 90), 1]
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
      yu() {
        var UU;
        const jU = this.unlocked ? this.portal.unlockedBlock : null !== (UU = this.portal.lockedBlock) && void 0 !== UU ? UU : "Light Gray Portal",
          {
            min: eU,
            max: nU
          } = this.portal;
        for (let FU = eU[0]; FU <= nU[0]; FU++)
          for (let UU = eU[1]; UU <= nU[1]; UU++)
            for (let OU = eU[2]; OU <= nU[2]; OU++) this.presentation.hasChunk(FU, UU, OU) && this.presentation.IH(FU, UU, OU) !== jU && this.presentation.qA(FU, UU, OU, jU)
      }
    }
    var IK = eU(1424),
      GK = eU(66896);
    eU(66883);
    const hK = {
        farming_1: {
          raises: UU => "NPC" === UU.type && "chef" === UU.variation,
          rise: .4
        },
        fishing_1: {
          raises: UU => "Draugr Warper" === UU.type,
          rise: .4
        }
      },
      VK = (UU, jU, eU, nU) => {
        let {
          localPlayerId: OU
        } = nU;
        const pU = new FF({
          translate: (UU, jU) => (0, lF.H)(DK.h.get().getCurrentLanguageCode(), UU, jU),
          translateWithIcons: (UU, jU) => (0, lF.A)(DK.h.get().getCurrentLanguageCode(), UU, jU),
          setMenuOpen: UU => {
            UU ? (0, sU.A)() : (0, sU.m)()
          },
          dismissMenu: sU.n,
          publishSkills: UU => {
            bU.m.Au(Qj, UU, !0)
          },
          publishQuests: UU => {
            bU.m.Au(sj, UU, !0)
          },
          publishQuestNotification: UU => {
            bU.m.Au(bj, UU, !0)
          },
          publishDungeons: UU => {
            bU.m.Au(vj, UU, !0)
          },
          publishCollections: UU => {
            bU.m.Au(fe, UU, !0)
          },
          publishMap: UU => {
            bU.m.Au(qU, UU, !0)
          },
          publishHud: UU => {
            bU.m.Au(jF, UU, !0)
          },
          publishPortalTransit: UU => {
            bU.m.Au(He, UU, !0)
          },
          isLoadingScreenUp: () => KF.e.get("loadingOverlayVisible"),
          publishDailyReward: UU => {
            bU.m.Au(Le, UU, !0)
          },
          publishMailbox: UU => {
            bU.m.Au(oe, UU, !0)
          },
          publishQuestGraph: UU => {
            bU.m.Au(Be, UU, !0)
          },
          publishForge: UU => {
            bU.m.Au(Pe, UU, !0)
          },
          publishSmuggler: UU => {
            bU.m.Au(jn, UU, !0)
          },
          publishKeepersChair: UU => {
            bU.m.Au(wn, UU, !0)
          },
          publishReachLog: UU => {
            bU.m.Au(un, UU, !0)
          },
          publishLampLight: UU => {
            bU.m.Au(fn, UU, !0)
          },
          publishMagmaward: UU => {
            bU.m.Au(Hn, UU, !0)
          },
          publishGlowtide: UU => {
            bU.m.Au(Rn, UU, !0)
          },
          publishGlowMeter: UU => {
            bU.m.Au(Sn, UU, !0)
          },
          publishHushWait: UU => {
            bU.m.Au(Nn, UU, !0)
          },
          publishPassage: UU => {
            bU.m.Au(Fn, UU, !0)
          },
          publishTideCharts: UU => {
            bU.m.Au(En, UU, !0)
          },
          publishRegulars: UU => {
            bU.m.Au(Vn, UU, !0)
          },
          publishHiddenWaters: UU => {
            bU.m.Au(mn, UU, !0)
          },
          publishDialogue: UU => {
            bU.m.Au(sn, UU, !0)
          },
          publishAutographs: UU => {
            bU.m.Au(Pn, UU, !0)
          },
          onDailyRewardStarted: UU => {
            BU.playSound(OU, UU.day === NU ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (UU, jU) => {
            BU.playSound(OU, "exp_collect", .35, 1 + .6 * UU / (jU - 1)), bU.m.Au(Se, UU === jU - 1)
          },
          onDailyRewardItemLanded: UU => {
            BU.playSound(OU, "pickUp", .6, 1 + .15 * UU)
          },
          onMailboxStarted: () => {
            BU.playSound(OU, "rpgMetalClick", .6, 1), BU.playSound(OU, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            BU.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: LK.h,
          requestTracking: UU => {
            BU.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: UU
            })
          },
          requestDungeonEnter: (UU, jU) => {
            BU.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: UU,
              dungeonEnterDifficulty: jU
            })
          },
          requestQuestJump: UU => {
            BU.sendMessageToServer(rU, {
              devQuestsAction: "jump",
              devQuestsQuestId: UU
            })
          },
          requestQuestArrive: (UU, jU) => {
            BU.sendMessageToServer(rU, {
              devQuestsAction: "arrive",
              devQuestsQuestId: UU,
              devQuestsCompletes: jU
            })
          },
          requestForge: UU => {
            let {
              blade: jU,
              guard: eU,
              handle: nU
            } = UU;
            BU.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: jU,
              forgeGuard: eU,
              forgeHandle: nU
            })
          },
          requestDialogue: () => {
            BU.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (UU, jU) => {
            BU.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: UU,
              smugglerSlot: jU
            })
          },
          requestKeepersChairAim: UU => {
            BU.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: UU
            })
          },
          requestReachLogOpen: () => {
            BU.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: UU => {
            BU.sendMessageToServer("skyblockLampLightCommand", UU)
          },
          requestTravel: UU => {
            BU.sendMessageToServer("skyblockMapTravel", UU)
          }
        });
        let KU, TU, wU, uU, lU, JU, tU, HU, DU, RU, cU, XU, EU, BU, ZU = null;
        const YU = hK[null !== eU && void 0 !== eU ? eU : ""],
          VU = (UU, jU) => {
            null !== YU && void 0 !== YU && YU.raises(jU) && BU.setNametagOffset(UU, YU.rise)
          },
          gU = new HK({
            getLocalHookPosition: () => {
              const UU = QU.getLocalHook();
              return null !== UU && BU.checkValid(UU) ? BU.jR(UU) : null
            },
            playParticles: UU => {
              BU.playParticleEffect(UU)
            },
            vibrate: UU => {
              MU.h.play("fishBite", UU)
            },
            now: () => performance.now()
          }),
          QU = new aK({
            getLineOwner: UU => BU.checkValid(UU) ? BU.getLineOwner(UU) : null,
            isLocalPlayer: UU => BU.isLocalPlayer(UU),
            getHookPosition: UU => {
              const [jU, , eU] = BU.jR(UU);
              return [jU, eU]
            },
            isHushWaiting: () => {
              var UU;
              return "waiting" === (null === (UU = pU.hushWait.getSnapshot()) || void 0 === UU ? void 0 : UU.phase)
            },
            onCastLanded: (UU, jU) => {
              pU.tideCharts.castLanded(UU, jU)
            },
            onLocalHookSettled: () => {
              gU.onLocalHookSettled()
            },
            onLocalWaitEnded: UU => {
              gU.onLocalWaitEnded(UU)
            },
            now: () => performance.now()
          }),
          xU = new XK({
            now: () => performance.now(),
            playerPosition: () => BU.checkValid(OU) ? BU.jR(OU) : null,
            play: (UU, jU, eU, nU, FU, pU) => BU.playSound(OU, UU, jU, 1, {
              ij: eU,
              maxHearDist: nU,
              refDistance: FU
            }, pU)
          }),
          vU = new Map;
        let PU;
        return {
          plugins: {
            lavaParticles: (0, kU.d)(OU, (() => !xU.listsLava))
          },
          onCreate: UU => {
            BU = UU, ZU = new EK.SkyblockEntityFacing(UU, YU ? VU : null), pU.portalTransit.resumeArrival(null !== eU && void 0 !== eU ? eU : null), (null !== eU && void 0 !== eU ? eU : FU) === FU && (PU = bU.m.subscribe("appManagerUpdated|menuStack", (UU => {
              const jU = (0, IK.w)(UU);
              "inventory" === (null === jU || void 0 === jU ? void 0 : jU.menu) && "Workbench" === jU.opt && "cross_to_hub" === pU.quests.getTrackedQuestId() && BU.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [nU, FU] of Object.entries(null !== (jU = IU[null !== eU && void 0 !== eU ? eU : ""]) && void 0 !== jU ? jU : {})) {
              var jU;
              vU.set(nU, new YK({
                hasChunk: (jU, eU, nU) => UU.isBlockInLoadedChunk(jU, eU, nU),
                IH: (jU, eU, nU) => UU.blockIdToBlockName(UU.getBlockId(jU, eU, nU)),
                qA: (jU, eU, nU, FU) => {
                  UU.qA(jU, eU, nU, FU)
                },
                playParticles: jU => {
                  UU.playParticleEffect(jU)
                }
              }, FU))
            }
            EU = (0, oK.g)((UU => (0, Nj.i)(UU) ? (0, Nj.e)(UU) : null)), pU.resolveItemName = (jU, eU) => {
              const nU = UU.getItemStat(OU, jU, "displayName");
              return nU && "object" === typeof nU && "translationKey" in nU ? eU(nU.translationKey, (0, lF.x)(nU.params, RK.e.shown)) : "string" === typeof nU ? eU(nU) : jU
            }, pU.quests.notifications.onShown = UU => {
              "quest" === UU ? BU.playSound(OU, "magicAccent1", 1, 1) : "skillLevel" === UU ? BU.playSound(OU, "magicAccent1", 1, .6) : "landmark" === UU ? BU.playSound(OU, "trumpetFlare", 1, .6) : "npcNote" === UU ? BU.playSound(OU, "magicAccent2", .8, 1.1) : "started" === UU ? BU.playSound(OU, (0, lK.f)("bigDrumSwish"), 1, 1) : BU.playSound(OU, (0, lK.f)("rpgHandleSmallLeather"), 1, 1)
            }, pU.forge.onPartSelected = () => {
              BU.playSound(OU, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, pU.forge.onOpened = () => {
              ! function(UU) {
                UU.preloadSounds(WK(4, !0).map((UU => UU.sound)))
              }(UU)
            }, pU.forge.onForgeStarted = (jU, eU, nU) => function(UU, jU, eU, nU, FU) {
              const OU = [],
                pU = [],
                KU = eU => {
                  const nU = UU.playSound(jU, eU.Jl ? (0, lK.f)(eU.sound) : eU.sound, eU.volume, eU.rate);
                  nU && (pU.push(nU), void 0 !== eU.cutAfter && OU.push(setTimeout((() => {
                    nU.fade(nU.getVolume(), 0, 300)
                  }), eU.cutAfter)))
                };
              for (const TU of WK(eU, nU)) FU ? OU.push(setTimeout((() => {
                KU(TU)
              }), Math.max(0, TU.beat - TU.lead / TU.rate))) : TU.beat !== he && "magicAccent2" !== TU.sound && "trumpetFlare" !== TU.sound || KU(TU);
              return () => {
                for (const UU of OU) clearTimeout(UU);
                for (const UU of pU) UU.fade(UU.getVolume(), 0, 120)
              }
            }(UU, OU, jU, eU, nU), pU.smuggler.onBought = () => {
              (0, SK.d)(BU, OU)
            }, pU.compass.register(new WU(pU.map, !0)), pU.compass.register(new WU(pU.map, !1)), pU.compass.register(new zU(pU.map)), pU.compass.register(new fU((() => pU.quests.getSnapshot().compassTarget)));
            for (const eU of ["enemy", "npc"]) pU.compass.register(new aU(pU.map, eU, (jU => UU.checkValid(jU) ? UU.jR(jU) : void 0), (jU => UU.isAlive(jU))))
          },
          onAfterRender: (UU, jU) => {
            const eU = BU.checkValid(OU) ? BU.jR(OU) : null;
            pU.navigation.afterRender(eU, performance.now(), jU), pU.glowtide.afterRender(eU, jU.cameraHeading), pU.tideCharts.afterRender(eU), QU.afterRender()
          },
          onClose: () => {
            var UU, jU, eU, nU, FU, OU, qU, AU, JU, WU, aU, zU, fU, LU, SU;
            PU && bU.m.unsubscribe(PU), null === (UU = EU) || void 0 === UU || UU(), xU.dispose(), null === (jU = ZU) || void 0 === jU || jU.dispose(), QU.dispose(), pU.dispose(), null === (eU = KU) || void 0 === eU || eU(), null === (nU = TU) || void 0 === nU || nU(), null === (FU = wU) || void 0 === FU || FU(), null === (OU = uU) || void 0 === OU || OU(), null === (qU = lU) || void 0 === qU || qU(), null === (AU = tU) || void 0 === AU || AU(), null === (JU = undefined) || void 0 === JU || JU(), null === (WU = HU) || void 0 === WU || WU(), null === (aU = DU) || void 0 === aU || aU(), null === (zU = RU) || void 0 === zU || zU(), null === (fU = cU) || void 0 === fU || fU(), null === (LU = undefined) || void 0 === LU || LU(), null === (SU = XU) || void 0 === SU || SU()
          },
          onPlayerChangeBlock: (UU, jU, nU, FU, KU, TU) => {
            if (UU === OU && "Air" === TU) {
              const UU = BU.getClientOption(OU, "creative");
              pU.skills.predictBlock([jU, nU, FU], KU, UU);
              const TU = function(UU, jU) {
                  if ("hub" === jU || "farming_1" === jU || "mining_1" === jU) return !yU.has(UU) || "hub" !== jU && "mining_1" !== jU ? Object.hasOwn(hU, UU) ? hU[UU] : void 0 : GU
                }(KU, eU),
                wU = ("hub" === eU || "mining_1" === eU) && (AU._c.some((UU => UU === KU)) || Object.hasOwn(iU, KU) || "mining_1" === eU && "Block of Coal" === KU);
              UU || void 0 === TU && !wU || BU.qA(jU, nU, FU, null !== TU && void 0 !== TU ? TU : GU)
            }
          },
          onPlayerAttackEntity: (UU, jU) => {
            if (UU !== OU || "Player" !== BU.getEntityType(jU)) return;
            const [eU, nU, FU] = BU.jR(jU);
            BU.burstParticlePreset("critical", [eU, nU + 1, FU], 10)
          },
          onChangeBlockFail: UU => {
            for (const {
                LU: jU
              }
              of UU) pU.skills.rejectBlock(jU)
          },
          onReceivedMessageFromServer: (UU, jU) => {
            if ("skyblockGatedPortal" === UU) {
              var eU;
              const [UU, nU] = jU;
              return void(null === (eU = vU.get(UU)) || void 0 === eU || eU.Gu(nU))
            }
            if ("skyblockDailyReward" === UU) return void pU.dailyReward.Gu(jU);
            if ("skyblockMailbox" === UU) return void pU.mailbox.Gu(jU);
            if ("skyblockPortalTransit" === UU) return void pU.portalTransit.Gu(jU);
            if ("skyblockLava" === UU) return void xU.Gu(jU);
            if ("skyblockForge" === UU) return void pU.forge.Gu(jU);
            if ("skyblockMagmaward" === UU) return void pU.magmaward.Gu(jU);
            if ("skyblockGlowtide" === UU) return void pU.glowtide.Gu(jU);
            if ("skyblockGlowMeter" === UU) return void pU.glowMeter.Gu(jU);
            if ("skyblockHushWait" === UU) return void pU.hushWait.Gu(jU);
            if ("skyblockPassage" === UU) {
              const UU = jU;
              return pU.passage.Gu(UU), pU.reachLog.receivePassagePhase(UU.passagePhase), RU ??= (0, LU.s)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: pU.passage.show
              }), void pU.keepersChair.receivePassage({
                keepersChairPassagePhase: UU.passagePhase,
                keepersChairPassageNextPhase: UU.passageNextPhase,
                keepersChairPassageTurnsInMs: UU.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === UU) {
              const UU = jU;
              return pU.tideCharts.Gu(UU), void(UU.tideCharts.length > 0 && (cU ??= (0, LU.s)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: pU.tideCharts.show
              })))
            }
            if (UU === CU.u) {
              var nU;
              const {
                hookId: UU,
                waiting: eU
              } = jU;
              return void QU.hookWaiting(UU, null !== (nU = null === eU || void 0 === eU ? void 0 : eU.remainingMs) && void 0 !== nU ? nU : null)
            }
            if ("skyblockBiteTell" === UU) return void gU.receiveTell(jU);
            if ("skyblockSmuggler" === UU) return void pU.smuggler.Gu(jU);
            if ("skyblockKeepersChair" === UU) return pU.keepersChair.Gu(jU), void pU.lampLight.setAtChair(pU.keepersChair.isAtChair());
            if ("skyblockLampLight" === UU) {
              const UU = jU;
              var FU;
              if (pU.lampLight.Gu(UU), UU.lampLightReleasing) DU ??= (0, LU.s)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  pU.lampLight.setRelease(!1)
                }
              });
              else null === (FU = DU) || void 0 === FU || FU(), DU = void 0;
              return
            }
            if ("skyblockRegulars" === UU) return void pU.regulars.Gu(jU);
            if ("skyblockHiddenWaters" === UU) return void pU.hiddenWaters.Gu(jU);
            if ("skyblockReachLog" === UU) return pU.reachLog.Gu(jU), void(HU ??= (0, LU.s)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: Jn
              },
              onClick: pU.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === UU) {
              for (const [UU, eU, nU, FU] of jU) BU.qA(UU, eU, nU, FU);
              return
            }
            if ("skyblockHud" === UU) pU.receiveHud(jU);
            else if ("skyblockMap" === UU) pU.map.Gu(jU);
            else if (UU === mU.e) pU.skills.Gu(jU);
            else if (UU === oU && "dialogue" === jU.kind) pU.dialogue.Gu(jU);
            else if (UU === oU) pU.quests.Gu(jU);
            else if ("skyblockDungeons" === UU) pU.dungeons.Gu(jU);
            else if ("sbCollections" === UU) pU.collections.Gu(jU);
            else if ("skyblockQuestGraph" === UU) pU.questGraph.Gu(jU);
            else {
              if ("skyblockAutographs" !== UU) return;
              pU.autographs.Gu(jU)
            }
            if (!TU && pU.map.getSnapshot().enabled) {
              const UU = (0, LU.s)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: pU.map.show
                }),
                jU = (0, sU.I)(pU.map.show);
              TU = () => {
                UU(), jU()
              }
            }!wU && pU.skills.getSnapshot().enabled && (wU = (0, LU.s)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: pU.skills.show
            })), !tU && pU.collections.getSnapshot().enabled && (tU = (0, LU.s)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: pU.collections.show
            })), !uU && pU.quests.getSnapshot().enabled && (uU = (0, LU.s)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: pU.quests.show
            })), !XU && pU.autographs.getSnapshot().enabled && (XU = (0, LU.s)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: pU.autographs.show
            }));
            const OU = pU.dungeons.getSnapshot().enabled;
            var qU;
            (wU || uU || OU) && JU !== OU && (JU = OU, null === (qU = lU) || void 0 === qU || qU(), lU = (0, LU.s)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: GK
              },
              disabled: !OU,
              panel: !0,
              onClick: pU.dungeons.show
            }));
            KU || (KU = (0, sU.K)((0, SU.createElement)(uK, {
              controller: pU
            }), {
              content: (0, SU.createElement)(AK, {
                controller: pU
              }),
              onClose: pU.close
            }))
          },
          yu: () => {
            var UU;
            for (const jU of vU.values()) jU.yu();
            xU.yu(), null === (UU = ZU) || void 0 === UU || UU.yu(), pU.skills.yu(), pU.quests.yu(), pU.dailyReward.yu(), pU.mailbox.yu(), pU.map.yu()
          }
        }
      }
  },
  67076: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => OU,
      e: () => FU
    });
    var nU = eU(474);
    const FU = (0, nU.Ab)([0, 0, -1]),
      OU = [{
        name: "S",
        bearing: (0, nU.Ab)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, nU.Ab)([-1, 0, 0])
      }, {
        name: "N",
        bearing: FU
      }, {
        name: "W",
        bearing: (0, nU.Ab)([1, 0, 0])
      }]
  },
  66601: (UU, jU, eU) => {
    function nU(UU, jU, eU) {
      const nU = new Set,
        FU = new ResizeObserver(eU),
        OU = () => {
          const jU = new Set(document.querySelectorAll(UU));
          let OU = !1;
          for (const UU of nU) jU.has(UU) || (FU.unobserve(UU), nU.delete(UU), OU = !0);
          for (const UU of jU) nU.has(UU) || (FU.observe(UU), pU.observe(UU, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), nU.add(UU));
          OU && eU()
        },
        pU = new MutationObserver((jU => {
          jU.some((UU => "attributes" === UU.type)) && eU(), jU.some((jU => function(UU, jU, eU) {
            if ("childList" !== UU.type) return !1;
            for (const nU of UU.addedNodes)
              if (nU instanceof Element && (nU.matches(jU) || nU.querySelector(jU))) return !0;
            for (const nU of UU.removedNodes)
              if (nU instanceof Element)
                for (const UU of eU)
                  if (nU.contains(UU)) return !0;
            return !1
          }(jU, UU, nU))) && OU()
        }));
      pU.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const KU of jU) FU.observe(KU);
      return window.addEventListener("resize", eU), OU(), eU(), () => {
        FU.disconnect(), pU.disconnect(), window.removeEventListener("resize", eU)
      }
    }
    eU.d(jU, {
      e: () => nU
    })
  },
  67083: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU,
      g: () => OU
    });
    var nU = eU(67076);

    function FU(UU, jU, eU) {
      return [100 * (eU.mapMaxX - UU) / (eU.mapMaxX - eU.mapMinX), 100 * (jU - eU.mapMinZ) / (eU.mapMaxZ - eU.mapMinZ)]
    }

    function OU(UU, jU, eU, OU) {
      const [pU, KU] = FU(UU, jU, OU), TU = nU.e - eU;
      return {
        rotation: TU,
        transform: `rotate(${TU}rad) translate(-${pU}%, -${KU}%)`
      }
    }
  },
  13099: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU,
      h: () => TU
    });
    var nU = eU(15),
      FU = eU(1827),
      OU = eU(113);
    const pU = {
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

    function KU() {
      return (0, OU.isMobile)() && "function" === typeof navigator.vibrate
    }
    const TU = new class {
      constructor(UU) {
        this.deps = UU, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(UU, jU) {
        var eU;
        if (!this.deps.enabled()) return;
        const nU = pU[UU],
          FU = null !== jU && void 0 !== jU ? jU : nU.pattern;
        if (null === FU) return void console.warn("No vibration pattern for", UU);
        const OU = this.deps.now();
        OU - this.lastAnyAt < 40 && nU.priority < this.playingPriority || OU - (null !== (eU = this.lastAt.get(UU)) && void 0 !== eU ? eU : -1 / 0) < nU.minGapMs || OU < this.playingUntil && nU.priority < this.playingPriority || (this.lastAt.set(UU, OU), this.lastAnyAt = OU, this.playingUntil = OU + FU.reduce(((UU, jU) => UU + jU), 0), this.playingPriority = nU.priority, this.deps.vibrate(FU))
      }
    }({
      vibrate: UU => {
        navigator.vibrate([...UU])
      },
      now: () => performance.now(),
      enabled: () => KU() && nU.e.get("isTouchScreen") && nU.e.get("clientEscMenuOptions").vibration && !(0, FU.f)()
    })
  },
  45933: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => JU
    });
    var nU = eU(938),
      FU = eU(45725);
    const OU = 1.2,
      pU = {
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
        lq: .5,
        GnU: !1
      },
      KU = {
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
        lq: .5,
        GnU: !1
      },
      TU = {
        physicsBodyDimensions: {
          width: nU.g.Kl,
          height: nU.g.Tl
        },
        hitBoxDimensions: {
          width: nU.g.Kl + .4,
          height: nU.g.Tl + .6
        },
        eyeHeight: nU.g.Tl * nU.g.playerEyeToHeightRatio,
        rideHeight: nU.g.Tl - .3,
        lq: .5,
        GnU: !1
      },
      wU = {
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
        lq: .5,
        GnU: !1
      },
      qU = {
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
        lq: .5,
        GnU: !1
      },
      uU = {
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
        lq: .5,
        GnU: !1
      },
      AU = {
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
        lq: .5,
        GnU: !1
      },
      lU = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: nU.g.Kl,
            height: nU.g.Tl
          },
          hitBoxDimensions: {
            width: nU.g.Kl + .4,
            height: nU.g.Tl + .6
          },
          eyeHeight: nU.g.Tl * nU.g.playerEyeToHeightRatio,
          rideHeight: nU.g.Tl - .1,
          lq: FU.e.lq,
          GnU: !0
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
          lq: .5,
          GnU: !1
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
          lq: .5,
          GnU: !1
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
          lq: .5,
          GnU: !1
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
          lq: .5,
          GnU: !1
        },
        Camel: {
          modelScale: OU,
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
          lq: .5,
          GnU: !1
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
          lq: .5,
          GnU: !1
        },
        "Cave Golem": pU,
        "Draugr Zombie": {
          ...TU,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": TU,
        "Frost Golem": pU,
        "Frost Zombie": {
          ...TU,
          defaultPose: "zombie"
        },
        "Frost Skeleton": TU,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: nU.g.Kl,
            height: nU.g.Tl
          },
          hitBoxDimensions: {
            width: nU.g.Kl + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          lq: .5,
          GnU: !1
        },
        Wolf: wU,
        Bear: qU,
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
          lq: .5,
          GnU: !1
        },
        Stag: uU,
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
          lq: .5,
          GnU: !1
        },
        Gorilla: AU,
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
          lq: .5,
          GnU: !1
        },
        "Draugr Huntress": TU,
        "Magma Golem": pU,
        "Spirit Golem": pU,
        "Spirit Wolf": wU,
        "Spirit Bear": qU,
        "Spirit Stag": uU,
        "Spirit Gorilla": AU,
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
          lq: .5,
          GnU: !1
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
          lq: .5,
          GnU: !1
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
          lq: .5,
          GnU: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: nU.g.Kl,
            height: nU.g.Tl
          },
          hitBoxDimensions: {
            width: nU.g.Kl + .4,
            height: nU.g.Tl + .6
          },
          eyeHeight: nU.g.Tl * nU.g.playerEyeToHeightRatio,
          rideHeight: nU.g.Tl - .1,
          lq: .5,
          GnU: !1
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
          lq: .5,
          GnU: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: nU.g.Kl,
            height: nU.g.Tl
          },
          hitBoxDimensions: {
            width: nU.g.Kl + .4,
            height: nU.g.Tl + .6
          },
          eyeHeight: nU.g.Tl * nU.g.playerEyeToHeightRatio,
          rideHeight: nU.g.Tl - .1,
          lq: .5,
          GnU: !1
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
          lq: .5,
          GnU: !1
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
          lq: .5,
          GnU: !1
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
          lq: .5,
          GnU: !1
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
          lq: .5,
          GnU: !1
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
          lq: .5,
          GnU: !1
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
          lq: .5,
          GnU: !1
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
          lq: .5,
          GnU: !1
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
          lq: .5,
          GnU: !1
        },
        Zombie: {
          ...TU,
          defaultPose: "zombie"
        },
        Skeleton: TU,
        Mummy: {
          ...TU,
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
          lq: .5,
          GnU: !1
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
          lq: .5,
          GnU: !1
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
          lq: .5,
          GnU: !1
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
          lq: .5,
          GnU: !1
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
          lq: .5,
          GnU: !1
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
          lq: .5,
          GnU: !1
        },
        "Iron Guardian": KU,
        "Gold Guardian": KU,
        "Diamond Guardian": KU,
        "Moonstone Guardian": KU,
        "Iron Goofy Golem": KU,
        "Gold Goofy Golem": KU,
        "Diamond Goofy Golem": KU,
        "Moonstone Goofy Golem": KU,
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
          lq: .5,
          GnU: !1
        }
      };

    function JU(UU) {
      return lU[UU]
    }
  },
  10123: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => nU
    });
    const nU = {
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
  13402: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => FU,
      e: () => nU
    });
    const nU = "skyblockSkills",
      FU = "skills_test_gym"
  },
  67107: (UU, jU, eU) => {
    var nU = {
      "./combat_1.png": 67114,
      "./dungeon_crumbling_crypt.png": 67121,
      "./dungeon_frozen_hollow.png": 67127,
      "./dungeon_wildwood_grove.png": 67130,
      "./dungeons.png": 67135,
      "./farming_1.png": 67141,
      "./fishing_1.png": 67147,
      "./hub.png": 67150,
      "./island.png": 67159,
      "./mining_1.png": 67165,
      "./mining_1_bridge.png": 67172,
      "./mining_1_gallery.png": 67175,
      "./mining_1_hollow.png": 67184,
      "./mining_1_village.png": 67187
    };

    function FU(UU) {
      var jU = OU(UU);
      return eU(jU)
    }

    function OU(UU) {
      if (!eU.o(nU, UU)) {
        var jU = new Error("Cannot find module '" + UU + "'");
        throw jU.code = "MODULE_NOT_FOUND", jU
      }
      return nU[UU]
    }
    FU.keys = function() {
      return Object.keys(nU)
    }, FU.resolve = OU, UU.exports = FU, FU.id = 67107
  },
  67114: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  67121: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  67127: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  67130: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  67135: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  67141: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  67147: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  67150: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  67159: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  67165: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  67172: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  67175: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  67184: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  67187: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);