export const id = 34;
export const ids = [34, 72];
export const modules = {
  66508: (ee, Pe, Ne) => {
    var Me = {
      "./combat_1.png": 66510,
      "./dungeon_crumbling_crypt.png": 66517,
      "./dungeon_frozen_hollow.png": 66526,
      "./dungeon_wildwood_grove.png": 66529,
      "./dungeons.png": 66537,
      "./farming_1.png": 66540,
      "./fishing_1.png": 66548,
      "./hub.png": 66550,
      "./island.png": 66554,
      "./mining_1.png": 66563,
      "./mining_1_bridge.png": 66572,
      "./mining_1_gallery.png": 66579,
      "./mining_1_hollow.png": 66582,
      "./mining_1_village.png": 66586
    };

    function qe(ee) {
      var Pe = ye(ee);
      return Ne(Pe)
    }

    function ye(ee) {
      if (!Ne.o(Me, ee)) {
        var Pe = new Error("Cannot find module '" + ee + "'");
        throw Pe.code = "MODULE_NOT_FOUND", Pe
      }
      return Me[ee]
    }
    qe.keys = function() {
      return Object.keys(Me)
    }, qe.resolve = ye, ee.exports = qe, qe.id = 66508
  },
  7889: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => ue,
      e: () => He
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(64),
      Ye = Ne(1535),
      te = Ne(7895),
      le = Ne(2610),
      se = Ne(4262),
      Qe = Ne(7899),
      xe = Ne(1411);
    const Re = new WeakMap;
    let Le = 0;

    function me(ee) {
      let Pe = Re.get(ee);
      return void 0 === Pe && (Pe = Le++, Re.set(ee, Pe)), Pe
    }

    function he(ee) {
      let {
        piece: Pe
      } = ee;
      return "space" === Pe.kind ? (0, xe.jsx)(xe.Fragment, {
        children: Pe.text
      }) : (0, xe.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${Pe.delayMs}ms`
        },
        children: (0, xe.jsx)(te.c, {
          text: "icon" === Pe.kind ? `[[${Pe.icon}]]` : Pe.text
        })
      })
    }

    function ue(ee) {
      let {
        display: Pe
      } = ee;
      const {
        selectedLanguage: Ne
      } = (0, Ye.D)(), Me = (0, ye.useMemo)((() => (0, Qe.d)((0, Qe.h)(Pe).plan.pieces)), [Pe, Ne.code]);
      return (0, xe.jsxs)("div", {
        className: qe()("Dialogue", {
          DialogueAnimateIn: !1 !== Pe.animateIn
        }),
        children: [Pe.speakerName && (0, xe.jsx)(le.b, {
          text: Pe.speakerName,
          className: "DialogueSpeaker"
        }), (0, xe.jsx)("p", {
          className: "DialogueLine",
          children: Me.map(((ee, Pe) => 1 === ee.length && "space" === ee[0].kind ? ee[0].text : (0, xe.jsx)("span", {
            className: "DialogueGlue",
            children: ee.map(((ee, Pe) => (0, xe.jsx)(he, {
              piece: ee
            }, Pe)))
          }, Pe)))
        })]
      })
    }
    const He = (0, ye.memo)((function() {
      const ee = (0, se.j)("dialogue");
      return (0, xe.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: ee && (0, xe.jsx)(ue, {
          display: ee
        }, me(ee))
      })
    }))
  },
  7895: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => te
    });
    var Me = Ne(64),
      qe = Ne(449),
      ye = Ne(2814),
      Ye = Ne(1411);

    function te(ee) {
      let {
        text: Pe
      } = ee;
      const Ne = [];
      let te = "";
      return (0, qe.dc)(Pe).forEach(((ee, Pe) => {
        if ("string" === typeof ee || !(0, ye.e)(ee.icon)) return void(te += "string" === typeof ee ? ee : ee.icon);
        const qe = Math.max(0, te.trimEnd().search(/\S{1,12}$/));
        Ne.push((0, Ye.jsxs)(Me.Fragment, {
          children: [te.slice(0, qe), (0, Ye.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [te.slice(qe), (0, Ye.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": ee.icon,
              children: (0, Ye.jsx)(ye.c, {
                itemName: ee.icon,
                amount: 0
              })
            })]
          })]
        }, Pe)), te = ""
      })), Ne.push(te), (0, Ye.jsx)(Ye.Fragment, {
        children: Ne
      })
    }
  },
  41709: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => qe,
      i: () => ye
    });
    const Me = new WeakMap;

    function qe(ee, Pe) {
      return Me.set(ee, Pe), ee
    }

    function ye(ee) {
      var Pe;
      return null !== (Pe = Me.get(ee)) && void 0 !== Pe ? Pe : null
    }
  },
  66210: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Me
    });
    class Me {
      constructor(ee, Pe, Ne) {
        this.Dx = ee, this.beforeOpen = Pe, this.afterClose = Ne, this.open = !1, this.DL = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.DL && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(ee) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(ee)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.DL = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.DL || (this.snapshot = this.buildSnapshot(), this.Dx(this.snapshot))
      }
    }
  },
  65882: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      SkyblockEntityFacing: () => te,
      needsSkyblockEntityFacing: () => Ye
    });
    var Me = Ne(749),
      qe = Ne(3955),
      ye = Ne(54983);

    function Ye(ee, Pe) {
      if (ee.metaInfo === Me.e || "Iron Guardian" === ee.type || "Gold Guardian" === ee.type) return !0;
      if ("Pig" === ee.type) return "sitting" === ee.pose;
      if ("Person" !== ee.meshKind || void 0 === ee.meshOpts) return !1;
      let Ne = null === Pe || void 0 === Pe ? void 0 : Pe.get(ee.meshOpts);
      if (void 0 === Ne) {
        var ye, Ye;
        const Me = (0, qe.m)(ee);
        Ne = !1, "pig_napoleon" === (null === Me || void 0 === Me || null === (ye = Me.opts.textures) || void 0 === ye ? void 0 : ye.head) ? Ne = !0 : "npc_pig_head" === (null === Me || void 0 === Me || null === (Ye = Me.opts.textures) || void 0 === Ye ? void 0 : Ye.head) && (Ne = "sitting" === Me.opts.pose || "sitting"), Pe && (Pe.size >= 256 && Pe.clear(), Pe.set(ee.meshOpts, Ne))
      }
      return "sitting" === Ne ? "sitting" === ee.pose : Ne
    }(0, ye.g)("skyblock", ((ee, Pe) => {
      Pe.setFacingTolerance(Ye(ee) ? 0 : null)
    }));
    class te {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = ee, this.alsoVisit = Pe, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = ee => {
          var Pe;
          const Ne = this.api.getEntityInfo(ee);
          Ne && (Ye(Ne, this.meshFacingCache) && (this.api.setFacingTolerance(ee, 0), this.nextFacing.add(ee)), null === (Pe = this.alsoVisit) || void 0 === Pe || Pe.call(this, ee, Ne))
        }
      }
      tR() {
        const {
          api: ee
        } = this, Pe = this.nextFacing;
        ee.forEachEntity(this.visit);
        for (const Ne of this.facing) Pe.has(Ne) || ee.setFacingTolerance(Ne, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = Pe
      }
      dispose() {
        for (const ee of this.facing) this.api.setFacingTolerance(ee, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  66503: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => At
    });
    var Me = Ne(46244);
    const qe = "island";
    var ye = Ne(66483);

    function Ye(ee, Pe, Ne) {
      const Me = "local" === Pe,
        Ye = ee.background,
        le = Pe => Ye ? (0, ye.d)(Pe[0] - ee.mapOrigin[0], Pe[2] - ee.mapOrigin[2], Ye.bounds) : [50, 50],
        se = (ee.insideDungeon ? [] : ee.landmarks).map((ee => {
          var Pe, Me;
          return {
            id: ee.id,
            name: Ne(ee.visited && ee.nameKey ? null !== (Pe = ee.mapLabelKey) && void 0 !== Pe ? Pe : ee.nameKey : "skyblockGame:mapUnknown"),
            icon: ee.visited && null !== (Me = ee.icon) && void 0 !== Me ? Me : "unknown",
            visited: ee.visited,
            current: !1,
            position: le(ee.position),
            travelKind: "landmark",
            travelId: ee.id
          }
        })),
        Qe = ee.zones.map((Pe => {
          var Me;
          return {
            id: Pe.id,
            name: Ne(Pe.visited && Pe.nameKey ? Pe.nameKey : "skyblockGame:mapUnknown"),
            icon: Pe.visited && null !== (Me = Pe.icon) && void 0 !== Me ? Me : "unknown",
            visited: Pe.visited,
            current: Pe.id === ee.zoneId,
            position: Pe.position,
            thumbnail: Pe.visited ? Pe.id : void 0,
            travelKind: "zone",
            travelId: Pe.id
          }
        })),
        xe = ee.insideDungeon || !Ye ? [] : ee.portals.map((ee => {
          var Pe;
          return {
            id: ee.id,
            name: Ne(null !== (Pe = ee.nameKey) && void 0 !== Pe ? Pe : "skyblockGame:mapUnknown"),
            icon: ee.visited ? "dungeons" === ee.destination ? "portal_orange" : "portal" : "unknown",
            visited: ee.visited,
            current: !1,
            position: le(ee.position),
            colour: ee.colour,
            travelKind: "zone",
            travelId: ee.destination
          }
        })),
        Re = Me ? se : Qe,
        Le = Re.filter((ee => ee.visited)).length,
        me = Ye ? (Ye.bounds.mapMaxX - Ye.bounds.mapMinX) / (Ye.bounds.mapMaxZ - Ye.bounds.mapMinZ) : 2,
        he = Ye ? JSON.stringify([Ye.bounds, ee.mapOrigin]) : "";
      return {
        local: Me,
        points: Re,
        portals: Me ? xe : [],
        progress: Re.length ? Ne("skyblockGame:mapDiscovered", {
          current: String(Le),
          total: String(Re.length)
        }) : null,
        percent: Re.length ? 100 * Le / Re.length : 0,
        canTravel: [...Re, ...Me ? xe : []].some((ee => ee.visited && !ee.current)),
        noLandmarks: Me && !ee.insideDungeon && 0 === se.length,
        background: Ye ? {
          imageKey: Ye.imageKey,
          fallbackImageKey: ee.zoneId,
          geometryKey: he,
          label: Ne(Ye.labelKey),
          colour: Ye.backgroundColour,
          ratio: me
        } : null,
        connections: te(ee.zones),
        minimap: Ye ? {
          imageKey: Ye.imageKey,
          fallbackImageKey: ee.zoneId,
          geometryKey: he,
          label: Ne(Ye.labelKey),
          colour: Ye.backgroundColour,
          caption: Ne(ee.zoneId === qe ? "skyblockGame:zoneIsland" : Ye.labelKey),
          width: (Ye.bounds.mapMaxX - Ye.bounds.mapMinX) / Ye.minimapSpan * 100 + "%",
          height: (Ye.bounds.mapMaxZ - Ye.bounds.mapMinZ) / Ye.minimapSpan * 100 + "%",
          markers: [...se, ...xe]
        } : null
      }
    }

    function te(ee) {
      const Pe = new Set;
      return ee.flatMap((Ne => Ne.connections.flatMap((Me => {
        const qe = ee.find((ee => ee.id === Me)),
          ye = [Ne.id, Me].sort().join("|");
        return !qe || Pe.has(ye) ? [] : (Pe.add(ye), [{
          id: `${Ne.id}-${Me}`,
          start: Ne.position,
          end: qe.position,
          explored: Ne.visited && qe.visited
        }])
      }))))
    }
    var le = Ne(66210);
    class se extends le.c {}
    const Qe = "skyblockMapView";
    class xe extends se {
      constructor(ee, Pe, Ne) {
        let qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          ye = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Ye = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(ee, qe, ye), this.requestTravel = Pe, this.translate = Ne, this.now = Ye, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = ee => {
          this.tab = ee, this.feedbackKey = "", this.emit()
        }, this.travel = (ee, Pe) => {
          if (!this.map || this.pending || this.DL) return;
          const Ne = ("zone" === ee ? this.map.zones : this.map.landmarks).find((ee => ee.id === Pe));
          if (Ne) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in Ne && !Ne.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (Ne.visited)
              if ("zone" === ee && Pe === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const Ne = ++this.nextRequestId;
                this.pending = {
                  requestId: Ne,
                  expiresAt: this.now() + Me.e
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: ee,
                  mapTravelTargetId: Pe,
                  mapTravelRequestId: Ne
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
      setTranslator(ee) {
        this.translate = ee, this.emit()
      }
      qR(ee) {
        var Pe;
        if (!this.DL)
          if ("entities" !== ee.kind)
            if ("open" !== ee.kind) {
              var Ne, Me;
              if ("snapshot" === ee.kind)(null === (Ne = ee.snapshot) || void 0 === Ne ? void 0 : Ne.zoneId) !== (null === (Me = this.map) || void 0 === Me ? void 0 : Me.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = ee.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === ee.kind) {
                var qe;
                ee.requestId === (null === (qe = this.pending) || void 0 === qe ? void 0 : qe.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (ee.requestId === (null === (Pe = this.pending) || void 0 === Pe ? void 0 : Pe.requestId)) {
                var ye;
                this.pending = null, this.feedbackKey = null !== (ye = ee.errorKey) && void 0 !== ye ? ye : "", null === ee.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = ee.entities
      }
      tR() {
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
          presentation: this.map ? Ye(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var Re = Ne(459);
    const Le = 67.5 * Math.PI / 180;

    function me(ee, Pe) {
      const Ne = Math.abs(ee);
      if (Ne > Le || Pe.trackHalfWidth <= 0) return null;
      const Me = Pe.trackHalfWidth,
        qe = Pe.screenHalfWidth / (Pe.tanHalfFovX * Math.max(.5, Math.cos(Pe.pitch))),
        ye = Math.min(Math.atan(.6 * Me / qe), .75 * Le),
        Ye = qe * Math.tan(ye);
      let te;
      if (Ne <= ye) te = qe * Math.tan(Ne);
      else {
        const ee = Le - ye,
          Pe = Math.max(0, qe * ee / (Math.cos(ye) ** 2 * (Me - Ye)) - 1),
          le = (Ne - ye) / ee;
        te = Ye + (Me - Ye) * (1 + Pe) * le / (1 + Pe * le)
      }
      return 50 + Math.sign(ee) * te * 50 / Me
    }
    class he {
      constructor(ee, Pe) {
        this.map = ee, this.visited = Pe, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = Pe ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const ee = this.map.getSnapshot().map;
        return !ee || ee.insideDungeon ? [] : ee.landmarks.filter((ee => ee.visited === this.visited)).map((ee => {
          var Pe, Ne;
          return {
            id: `landmark:${ee.id}`,
            position: ee.position,
            icon: null !== (Pe = ee.icon) && void 0 !== Pe ? Pe : "unknown",
            nameKey: null !== (Ne = ee.nameKey) && void 0 !== Ne ? Ne : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class ue {
      constructor(ee, Pe, Ne, Me) {
        this.map = ee, this.kind = Pe, this.position = Ne, this.alive = Me, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = Pe, this.range = "enemy" === Pe ? 48 : 64, this.limit = 12
      }
      oV(ee) {
        if ("enemy" !== this.kind || this.alive(ee.Ay)) return this.position(ee.Ay)
      }
      getPoints() {
        const ee = [];
        for (const Me of this.map.getEntities()) {
          if (Me.kind !== this.kind || "enemy" === this.kind && !this.alive(Me.compassEntityId)) continue;
          const qe = this.position(Me.compassEntityId);
          var Pe, Ne;
          if (qe) ee.push({
            id: `${this.kind}:${Me.compassEntityId}`,
            Ay: Me.compassEntityId,
            kind: this.kind,
            icon: null !== (Pe = Me.icon) && void 0 !== Pe ? Pe : Me.npcSkin ? `npc_${Me.npcSkin}` : this.kind,
            displayName: Me.displayName,
            position: qe,
            nameKey: null !== (Ne = Me.nameKey) && void 0 !== Ne ? Ne : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return ee
      }
    }
    class He {
      constructor(ee) {
        this.map = ee, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const ee = this.map.getSnapshot().map;
        return !ee || ee.insideDungeon ? [] : ee.portals.map((ee => {
          var Pe;
          return {
            id: "portal:" + ee.id,
            kind: "portal",
            position: ee.position,
            nameKey: null !== (Pe = ee.nameKey) && void 0 !== Pe ? Pe : "skyblockGame:compassUnvisitedZone",
            icon: ee.visited ? "dungeons" === ee.destination ? "portal_orange" : "portal" : "unknown",
            colour: ee.colour
          }
        }))
      }
    }
    class Xe {
      constructor(ee) {
        this.target = ee, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const ee = this.target();
        return ee ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: ee.position,
          nameKey: ee.nameKey
        }] : []
      }
    }

    function de(ee, Pe, Ne) {
      let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ee.position;
      const qe = Me[0] - Pe[0],
        ye = Me[2] - Pe[2];
      return {
        ...ee,
        position: Me,
        offset: Re.c.computeShortestRotation(Ne, (0, Re.yb)([qe, 0, ye])),
        distance: Math.hypot(qe, Me[1] - Pe[1], ye)
      }
    }
    let Ve;

    function Fe(ee, Pe) {
      var Ne;
      return (null === (Ne = Ve) || void 0 === Ne ? void 0 : Ne.locale) !== Pe && (Ve = {
        locale: Pe,
        near: new Intl.NumberFormat(Pe, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(Pe, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (ee < 10 ? Ve.near : Ve.far).format(ee)
    }
    class Se {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(ee) {
        return this.providers.set(ee.id, ee), this.refreshAt = 0, () => {
          this.providers.get(ee.id) === ee && (this.providers.delete(ee.id), this.refreshAt = 0)
        }
      }
      frame(ee, Pe, Ne) {
        if (Ne >= this.refreshAt) {
          this.refreshAt = Ne + 200, this.candidates = [];
          for (const Pe of this.providers.values()) {
            if (!Pe.enabled) continue;
            const Ne = Pe.getPoints().map((Pe => {
              const Ne = Pe.position;
              return {
                point: Pe,
                distance: Math.hypot(Ne[0] - ee[0], Ne[1] - ee[1], Ne[2] - ee[2])
              }
            })).filter((ee => ee.distance <= Pe.range)).sort(((ee, Pe) => ee.distance - Pe.distance)).slice(0, Pe.limit);
            for (const {
                point: ee
              }
              of Ne) this.candidates.push({
              provider: Pe,
              point: ee
            })
          }
        }
        const Me = [];
        for (const {
            point: qe,
            provider: ye
          }
          of this.candidates) {
          if (!ye.enabled) continue;
          const Ne = ye.oV ? ye.oV(qe) : qe.position;
          if (Ne) {
            const ye = de(qe, ee, Pe, Ne);
            Math.abs(ye.offset) <= Le && Me.push(ye)
          }
        }
        return Me
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var Ze = Ne(4295),
      je = Ne(64);
    const Ke = [{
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
      ze = Ke.length;

    function We(ee) {
      return ee >= ze ? 1 : ee + 1
    }
    const ke = "skyblockQuests",
      De = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      Je = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function ve(ee) {
      let Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const Ne = Math.max(0, Math.floor(ee)),
        Me = Math.floor(Ne % 1e3 / 100),
        qe = Math.floor(Ne / 1e3),
        ye = qe % 60,
        Ye = Math.floor(qe / 60),
        te = Ye % 60,
        le = Math.floor(Ye / 60),
        se = ee => ee < 10 ? `0${ee}` : String(ee),
        Qe = Pe ? `.${Me}` : "";
      return le > 0 ? `${le}:${se(te)}:${se(ye)}${Qe}` : `${te}:${se(ye)}${Qe}`
    }
    const pe = "skyblockDevQuests",
      Ae = "none",
      ne = {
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
      Ue = "Compressed Messy Stone",
      we = {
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
      Ee = ["Stone", "Diorite", "Andesite", "Granite"],
      Te = new Set(Ee),
      oe = (Object.keys(we), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const ge = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function Ge(ee, Pe) {
      const Ne = Math.floor(5 * ee / (2 * Pe + 1));
      return Math.min(4, Math.max(0, Ne))
    }
    var re = Ne(792);
    var Be = Ne(13210);
    var Ce = Ne(65848),
      fe = Ne(4286),
      Ie = Ne(29),
      ie = Ne(12887);
    const Oe = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      ce = 1e3;

    function ae(ee) {
      return Math.max(0, ee)
    }

    function be(ee) {
      return 1 + .01 * ae(ee)
    }

    function eP(ee) {
      return 1 + .005 * ae(ee)
    }

    function PP(ee) {
      return 1 + .005 * ae(ee)
    }

    function NP(ee) {
      return .01 * ae(ee)
    }

    function MP(ee) {
      return 150 / (150 + ae(ee))
    }

    function qP(ee) {
      return 1 + .002 * ae(ee)
    }

    function yP(ee) {
      return Math.round(10 * ee) / 10
    }

    function YP(ee, Pe) {
      switch (ee) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: yP(100 * (eP(Pe) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: yP(100 * (be(Pe) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: yP(100 * (PP(Pe) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: yP(100 * NP(Pe))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: yP(100 * (1 - MP(Pe)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: yP(100 * (qP(Pe) - 1))
          }
      }
    }

    function tP(ee) {
      return "farming" === ee ? 200 : 100
    }

    function lP(ee, Pe) {
      if (!Number.isSafeInteger(ee) || ee < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const Ne = tP(Pe),
        Me = ee => function(ee, Pe) {
          return tP(ee) * Pe * (Pe + 1) / 2
        }(Pe, ee);
      let qe = Math.min(ce, Math.floor((Math.sqrt(8 * ee / Ne + 1) - 1) / 2));
      return qe < ce && Me(qe + 1) <= ee ? qe++ : Me(qe) > ee && qe--, {
        totalXp: ee,
        level: qe,
        xpIntoLevel: ee - Me(qe),
        xpForNextLevel: qe === ce ? null : Ne * (qe + 1)
      }
    }
    const sP = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function QP(ee) {
      return sP.has(ee)
    }
    const xP = new Set(Re.qb);

    function RP(ee) {
      return xP.has(ee)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const LP = {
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
      mP = {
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
      hP = {
        ...mP,
        ...Object.fromEntries(Object.entries(oe).map((ee => {
          let [Pe, Ne] = ee;
          return [Pe, 9 * mP[Ne]]
        })))
      },
      uP = {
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
      HP = {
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
    const XP = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      dP = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function VP(ee) {
      return `rgb(${dP[ee].join(", ")})`
    }

    function FP(ee, Pe, Ne) {
      if (!Ne) return ee(Pe);
      const Me = {};
      for (const [qe, ye] of Object.entries(Ne)) Me[qe] = "string" === typeof ye ? ye : ee(ye.translationKey);
      return ee(Pe, Me)
    }
    class SP {
      constructor(ee, Pe) {
        this.now = ee, this.getJournal = Pe, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(ee) {
        const Pe = ZP(ee);
        if (Pe) this.pending.push(ee);
        else {
          const Pe = this.pending.findIndex(ZP);
          this.pending.splice(-1 === Pe ? this.pending.length : Pe, 0, ee)
        }
        return (null === this.current || null !== this.followUp && !Pe) && (this.advance(), !0)
      }
      setHeld(ee) {
        return this.held = ee, !ee && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      tR() {
        const ee = this.getJournal(),
          Pe = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === Pe ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === Pe || void 0 === Pe ? void 0 : Pe.kind) && ee && ee.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === Pe || void 0 === Pe ? void 0 : Pe.kind)) {
          const ee = this.findFollowUp(this.current);
          if ("step" !== (null === ee || void 0 === ee ? void 0 : ee.kind) || ee.questId !== Pe.questId || ee.step.id !== Pe.step.id) return this.showFollowUp(ee, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(ee, Pe, Ne) {
        var Me, qe, ye, Ye;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, ee, Ne);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, ee);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, ee, Pe);
        const {
          questCompletionKind: te,
          questCompletionNameKey: le
        } = this.current, se = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, Qe = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, xe = "step" === (null === (Me = this.followUp) || void 0 === Me ? void 0 : Me.kind) ? this.followUp : null, Re = "explore" === (null === (qe = this.followUp) || void 0 === qe ? void 0 : qe.kind);
        let Le;
        return Le = Re ? ee("skyblockGame:questExploreTitle") : null !== xe ? "quest" === te ? ee("skyblockGame:questNextQuestTitle", {
          quest: ee(xe.questNameKey)
        }) : ee("skyblockGame:questNextStepTitle") : ee("started" === te ? "skyblockGame:questStartedTitle" : "quest" === te ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? te : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: Le,
          name: Re ? Pe("skyblockGame:questExploreName") : null !== xe ? FP(Pe, xe.step.nameKey, xe.step.nameParams) : FP(Pe, le, se),
          description: Re ? Pe("skyblockGame:questExploreDescription") : null === xe ? null : FP(Pe, xe.step.descriptionKey, xe.step.descriptionParams),
          reward: null === this.followUp && Qe > 0 ? Pe("skyblockGame:questCoinRewardSuffix", {
            amount: Qe.toLocaleString(Ne)
          }) : null,
          iconItem: null !== (ye = null === xe || void 0 === xe ? void 0 : xe.step.questIconItem) && void 0 !== ye ? ye : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== xe && (null === (Ye = this.getJournal()) || void 0 === Ye ? void 0 : Ye.trackedQuestId) === xe.questId ? xe.step.nameKey : null
        }
      }
      getSkillLevelView(ee, Pe, Ne) {
        let {
          skill: Me,
          beforeLevel: qe,
          level: ye
        } = ee;
        const Ye = YP(Me, qe),
          te = YP(Me, ye);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: Pe(`skyblockGame:${Me}`),
          name: Pe("skyblockGame:skillLevelUp", {
            to: ye.toLocaleString(Ne)
          }),
          description: Ye.percent === te.percent ? null : Pe(`${te.translationKey}Change`, {
            before: Ye.percent.toLocaleString(Ne),
            after: te.percent.toLocaleString(Ne)
          }),
          reward: null,
          iconItem: XP[Me],
          accent: VP(Me),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(ee, Pe) {
        let {
          landmarkNameKey: Ne
        } = ee;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: Pe("skyblockGame:landmarkDiscovered"),
          name: Pe(Ne),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(ee, Pe, Ne) {
        let {
          titleKey: Me,
          textKey: qe,
          params: ye = {},
          nameKeys: Ye = {},
          iconItem: te = null
        } = ee;
        const le = {
          ...ye
        };
        for (const [se, Qe] of Object.entries(Ye)) le[se] = Pe(Qe);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: Pe(Me),
          name: Ne(qe, le),
          description: null,
          reward: null,
          iconItem: te,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var ee;
        if (null !== this.followUp) return 5600;
        switch (null === (ee = this.current) || void 0 === ee ? void 0 : ee.questCompletionKind) {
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
      showFollowUp(ee, Pe) {
        null === ee || this.held ? this.advance() : (this.followUp = ee, this.token++, this.shownAt = this.now(), this.expiresAt = null !== Pe && void 0 !== Pe ? Pe : this.shownAt + this.durationMs())
      }
      findFollowUp(ee) {
        var Pe;
        const Ne = this.getJournal();
        if (!Ne || this.hasPendingQuestPopup() || ZP(ee)) return null;
        const Me = "started" === ee.questCompletionKind ? Ne.active.some((Pe => Pe.id === ee.questCompletionQuestId)) : "quest" === ee.questCompletionKind ? Ne.completed.some((Pe => Pe.id === ee.questCompletionQuestId)) : [...Ne.active, ...Ne.completed].some((Pe => Pe.id === ee.questCompletionQuestId && Pe.subquests.some((Pe => Pe.id === ee.questCompletionStepId && "completed" === Pe.status))));
        if (!Me) return null;
        if ("quest" === ee.questCompletionKind && 0 === Ne.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const qe = Ne.active.find((ee => ee.id === Ne.trackedQuestId)),
          ye = null !== (Pe = null === qe || void 0 === qe ? void 0 : qe.subquests.find((ee => "ready" === ee.status))) && void 0 !== Pe ? Pe : null === qe || void 0 === qe ? void 0 : qe.subquests.find((ee => "active" === ee.status));
        return ye ? {
          kind: "step",
          questId: qe.id,
          questNameKey: qe.nameKey,
          step: ye
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((ee => !ZP(ee)))
      }
      advance() {
        var ee;
        this.current = this.held ? null : null !== (ee = this.pending.shift()) && void 0 !== ee ? ee : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function ZP(ee) {
      return jP(ee.questCompletionKind)
    }

    function jP(ee) {
      return "skillLevel" === ee || "landmark" === ee || "npcNote" === ee
    }
    var KP = Ne(66257),
      zP = Ne(66319),
      WP = Ne(66047),
      kP = Ne(3979);
    const DP = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function JP(ee) {
      const Pe = new kP.i(ee);
      return {
        radius: 45,
        squareness: 3,
        wobbles: DP.map((ee => {
          let {
            lobes: Ne,
            amount: Me
          } = ee;
          return {
            lobes: Ne[Math.floor(Pe.next() * Ne.length)],
            amount: Me[0] + Pe.next() * (Me[1] - Me[0]),
            phase: 2 * Pe.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function vP(ee) {
      let {
        radius: Pe,
        squareness: Ne,
        wobbles: Me,
        samples: qe
      } = ee;
      const ye = [];
      for (let Ye = 0; Ye < qe; Ye++) {
        const ee = 2 * Math.PI * Ye / qe,
          te = Math.cos(ee),
          le = Math.sin(ee),
          se = Pe * (Math.abs(te) ** Ne + Math.abs(le) ** Ne) ** (-1 / Ne) * Me.reduce(((Pe, Ne) => {
            let {
              lobes: Me,
              amount: qe,
              phase: ye
            } = Ne;
            return Pe + qe * Math.sin(Me * ee + ye)
          }), 1);
        ye.push(`${(50+se*te).toFixed(2)} ${(50+se*le).toFixed(2)}`)
      }
      return `M${ye.join("L")}Z`
    }
    var pP = Ne(4803);
    const AP = ".InGameHeaderContainer, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class nP {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.DL = !1, this.mountCompass = ee => {
          var Pe;
          if (null === (Pe = this.stopLayout) || void 0 === Pe || Pe.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !ee || this.DL) return;
          const Ne = ee.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: ee,
            track: Ne,
            label: ee.querySelector(".SkyblockCompassLabel")
          }, Ne.replaceChildren();
          for (let qe = 0; qe < 4; qe++) {
            const ee = document.createElement("span");
            ee.className = "SkyblockCompassCardinal", Ne.appendChild(ee), this.cardinals.push(ee)
          }
          const Me = (0, WP.c)(AP, [ee], this.layout);
          this.stopLayout = () => {
            Me(), Ne.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = ee => {
          this.terrain = this.DL ? null : ee, this.render(this.frame)
        }, this.mountMinimapSearchArea = ee => {
          this.mountSearchArea("minimap", ee)
        }, this.mountMapSearchArea = ee => {
          this.mountSearchArea("map", ee)
        }, this.mountPlayer = ee => {
          this.player = this.DL ? null : ee, this.render(this.frame)
        }, this.mountWaypoint = ee => {
          var Pe, Ne;
          if (null === (Pe = this.stopWaypoint) || void 0 === Pe || Pe.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !ee || this.DL) return;
          const Me = ee.querySelector(".SkyblockQuestWaypointMarker");
          Me.replaceChildren((0, zP.c)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: ee,
            marker: Me,
            clip: ee.querySelector(".SkyblockQuestWaypointTextClip"),
            text: ee.querySelector(".SkyblockQuestWaypointText"),
            label: ee.querySelector(".SkyblockQuestWaypointLabel"),
            distance: ee.querySelector(".SkyblockQuestWaypointDistance"),
            hint: ee.querySelector(".SkyblockQuestWaypointHint")
          };
          const qe = () => {
              this.waypointMarkerSize = {
                width: Me.offsetWidth,
                height: Me.offsetHeight
              }, this.waypointInset = {
                x: Me.offsetWidth / 2 + 8,
                top: Me.offsetHeight + 8,
                bottom: 8
              }
            },
            ye = new ResizeObserver((() => {
              qe(), this.render(this.frame)
            }));
          ye.observe(Me, {
            box: "border-box"
          });
          const Ye = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", Ye), null === (Ne = window.visualViewport) || void 0 === Ne || Ne.addEventListener("resize", Ye), this.stopWaypoint = () => {
            var ee;
            ye.disconnect(), window.removeEventListener("resize", Ye), null === (ee = window.visualViewport) || void 0 === ee || ee.removeEventListener("resize", Ye)
          }, Ye(), qe(), this.render(this.frame)
        }, this.mountWaypointOrigin = ee => {
          var Pe;
          if (null === (Pe = this.stopWaypointOrigin) || void 0 === Pe || Pe.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = ee && !this.DL ? Number(ee.dataset.notificationToken) : null, ee && !this.DL && !(0, pP.b)()) {
            const Pe = {
              nameKey: ee.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = Pe;
            const Ne = () => {
                const Ne = ee.getBoundingClientRect();
                Pe.x = (Ne.left + Ne.width / 2) / window.innerWidth * 100, Pe.y = (Ne.top + Ne.height / 2) / window.innerHeight * 100
              },
              Me = new ResizeObserver(Ne);
            Me.observe(ee.parentElement), Me.observe(ee), window.addEventListener("resize", Ne), this.stopWaypointOrigin = () => {
              Me.disconnect(), window.removeEventListener("resize", Ne)
            }, Ne()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const ee = this.compass.root,
            Pe = getComputedStyle(ee),
            Ne = getComputedStyle(document.documentElement),
            Me = parseFloat(Ne.fontSize),
            qe = parseFloat(Pe.getPropertyValue("--compass-icon-size")) * Me,
            ye = "1" === Pe.getPropertyValue("--compass-fit-top").trim(),
            Ye = ye ? 1 : 8,
            te = Array.from(document.querySelectorAll(AP), (ee => {
              var Pe;
              return (null !== (Pe = ee.querySelector(".MiddleTextTop")) && void 0 !== Pe ? Pe : ee).getBoundingClientRect()
            })).filter((ee => ee.width > 0 && ee.height > 0));
          let le = (parseFloat(Ne.getPropertyValue("--notchTop")) || 0) + Ye,
            se = "";
          if (ye) {
            const Pe = window.innerWidth / 2,
              Ne = ee.getBoundingClientRect().height,
              ye = [le, ...te.map((ee => Math.max(le, ee.bottom + Ye)))].sort(((ee, Pe) => ee - Pe));
            for (const ee of ye) {
              let ye = Pe - 8;
              for (const Me of te) Me.bottom + Ye <= ee || Me.top >= ee + Ne + Ye || (ye = Math.min(ye, Me.right <= Pe ? Pe - Me.right - 8 : Me.left - Pe - 8));
              const Qe = 2 * ye - qe;
              if (Qe >= 16 * Me) {
                se = `${Qe}px`, le = ee;
                break
              }
            }
          }
          ee.style.maxWidth !== se && (ee.style.maxWidth = se);
          const Qe = ee.getBoundingClientRect(),
            xe = this.compassSize.trackHalfWidth;
          if (Qe.width > 0) {
            const ee = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: ee.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * qe / ee.width
          }
          if (!se)
            for (const Re of te) Re.right > Qe.left - 8 && Re.left < Qe.right + 8 && (le = Math.max(le, Re.bottom + Ye));
          ee.style.top = `${le}px`, this.compassSize.trackHalfWidth !== xe && this.render(this.frame)
        }
      }
      mountSearchArea(ee, Pe) {
        this.searchAreas[ee] = this.DL ? null : Pe, this.render(this.frame)
      }
      render(ee) {
        if (this.DL) return;
        if (this.frame = ee, this.compass && (UP(this.compass.root, !ee), ee)) {
          const Pe = this.compassSize.trackHalfWidth / 50;
          ee.compass.cardinals.forEach(((ee, Ne) => {
            const Me = this.cardinals[Ne];
            Me.textContent !== ee.name && (Me.textContent = ee.name), UP(Me, ee.hidden), Me.style.translate = ee.left * Pe + "px"
          }));
          const Ne = new Set;
          ee.compass.markers.forEach(((Me, qe) => {
            var ye;
            Ne.add(Me.id);
            let Ye = this.markers.get(Me.id);
            Ye || (Ye = document.createElement("span"), Ye.className = "SkyblockCompassMarker", this.markers.set(Me.id, Ye), this.compass.track.appendChild(Ye)), Ye.dataset.icon !== Me.icon && (Ye.dataset.icon = Me.icon, Ye.replaceChildren((0, zP.c)(Me.icon))), Ye.style.color = null !== (ye = Me.colour) && void 0 !== ye ? ye : "", Ye.style.translate = Me.left * Pe + "px", Ye.style.zIndex = String(ee.compass.markers.length - qe), Ye.title !== Me.name && (Ye.title = Me.name)
          }));
          for (const [ee, Me] of this.markers) Ne.has(ee) || (Me.remove(), this.markers.delete(ee));
          this.compass.label.textContent !== ee.compass.label && (this.compass.label.textContent = ee.compass.label)
        }
        this.terrain && (UP(this.terrain, !(null !== ee && void 0 !== ee && ee.minimap)), null !== ee && void 0 !== ee && ee.minimap && (this.terrain.style.transform = ee.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", ee.minimap.iconRotation)));
        const Pe = null === ee || void 0 === ee ? void 0 : ee.searchArea;
        for (const Ne of [this.searchAreas.minimap, this.searchAreas.map])
          if (Ne && (UP(Ne, !Pe), Pe)) {
            if (this.searchAreaPath.seed !== Pe.shapeSeed && (this.searchAreaPath = {
                seed: Pe.shapeSeed,
                d: vP(JP(Pe.shapeSeed))
              }), Ne.dataset.shapeSeed !== Pe.shapeSeed) {
              Ne.dataset.shapeSeed = Pe.shapeSeed;
              for (const ee of Ne.querySelectorAll("path")) ee.setAttribute("d", this.searchAreaPath.d)
            }
            Ne.style.left = `${Pe.left}%`, Ne.style.top = `${Pe.top}%`, Ne.style.width = `${Pe.width}%`, Ne.style.height = `${Pe.height}%`
          } if (this.player && (UP(this.player, !(null !== ee && void 0 !== ee && ee.player) || ee.player.hidden), null !== ee && void 0 !== ee && ee.player && (this.player.style.left = `${ee.player.left}%`, this.player.style.top = `${ee.player.top}%`, this.player.style.setProperty("--map-player-rotation", ee.player.rotation))), this.waypoint) {
          const {
            root: Pe,
            marker: Ne,
            clip: Me,
            text: qe,
            label: ye,
            distance: Ye,
            hint: te
          } = this.waypoint, le = !(null !== ee && void 0 !== ee && ee.waypoint) || null !== ee.waypoint.popupToken && ee.waypoint.popupToken !== this.waypointOriginToken;
          UP(Pe, le);
          let se = 1;
          const Qe = this.waypointLaunch;
          if (!le && Qe && ee.waypoint.nameKey === Qe.nameKey) {
            const ee = performance.now();
            Qe.startedAt ??= ee, se = Math.min(1, Math.max(0, (ee - Qe.startedAt - 450) / 1e3)), Ne.style.opacity = String(Math.min(1, (ee - Qe.startedAt) / 150)), 1 === se && (this.waypointLaunch = null)
          } else Ne.style.opacity = "", Qe && null !== Qe.startedAt && (this.waypointLaunch = null);
          if (Pe.classList.toggle("Launching", se < 1), null !== ee && void 0 !== ee && ee.waypoint) {
            const Pe = this.waypointInset,
              le = "quest_talk" === ee.waypoint.markerIcon ? function(ee, Pe, Ne) {
                if (!ee.text || null === ee.blockHeight || 0 === ee.nearness) return ee;
                const Me = ee.blockHeight / 100 * Ne.height,
                  qe = -ee.nearness * (wP * Me + Pe.width / 2),
                  ye = ee.nearness * (EP * Me + Pe.height / 2);
                return {
                  ...ee,
                  text: {
                    x: ee.text.x + qe / Ne.width * 100,
                    y: ee.text.y + ye / Ne.height * 100
                  }
                }
              }(ee.waypoint, this.waypointMarkerSize, this.viewport) : ee.waypoint,
              xe = (0, KP.b)(le, Pe, this.viewport),
              Re = se * se * (3 - 2 * se),
              Le = se < 1 ? Qe.x + (xe.x - Qe.x) * Re : xe.x,
              me = se < 1 ? Qe.y + (xe.y - Qe.y) * Re : xe.y;
            Ne.style.translate = `${Le}vw ${me}vh`, Me.style.clipPath = `inset(${Pe.top}px ${Pe.x}px ${Pe.bottom}px)`, UP(qe, se < 1 || !ee.waypoint.text), qe.style.opacity = String(1 - ee.waypoint.nearness), ee.waypoint.text && (qe.style.translate = `${ee.waypoint.text.x}vw ${ee.waypoint.text.y}vh`), ye.textContent !== ee.waypoint.name && (ye.textContent = ee.waypoint.name), this.markerIcon !== ee.waypoint.markerIcon && (this.markerIcon = ee.waypoint.markerIcon, Ne.replaceChildren((0, zP.c)(this.markerIcon))), Ye.textContent !== ee.waypoint.distance && (Ye.textContent = ee.waypoint.distance), UP(te, null === ee.waypoint.hint), null !== ee.waypoint.hint && te.textContent !== ee.waypoint.hint && (te.textContent = ee.waypoint.hint)
          }
        }
      }
      dispose() {
        var ee, Pe;
        this.mountWaypointOrigin(null), this.render(null), null === (ee = this.stopLayout) || void 0 === ee || ee.call(this), this.stopLayout = null, null === (Pe = this.stopWaypoint) || void 0 === Pe || Pe.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.DL = !0
      }
    }

    function UP(ee, Pe) {
      ee.hidden !== Pe && (ee.hidden = Pe)
    }
    const wP = .55,
      EP = .6;
    var TP = Ne(66474);
    const oP = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class gP {
      constructor(ee, Pe, Ne, Me) {
        this.map = ee, this.quests = Pe, this.compass = Ne, this.display = new nP, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.DL = !1, this.snapshot = null, this.texts = new Map, this.translate = Me
      }
      setTranslator(ee, Pe) {
        this.translate = ee, this.locale = Pe, this.metresFormat = new Intl.NumberFormat(Pe), this.texts.clear()
      }
      translateCached(ee, Pe) {
        const Ne = void 0 === Pe ? ee : `${ee} ${Pe}`;
        let Me = this.texts.get(Ne);
        return void 0 === Me && (this.texts.size >= 500 && this.texts.clear(), Me = this.translate(ee, void 0 === Pe ? void 0 : {
          distance: Pe
        }), this.texts.set(Ne, Me)), Me
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(ee, Pe, Ne) {
        if (this.DL) return;
        if (!ee) return this.snapshot = null, void this.display.render(null);
        const Me = this.map.getSnapshot().map,
          qe = Ne.cameraHeading,
          Ye = {
            ...this.display.compassSize,
            tanHalfFovX: Ne.tanHalfFovX,
            pitch: Ne.cameraPitch
          },
          te = [];
        if (Me)
          for (const ye of this.compass.frame(ee, qe, Pe)) {
            const ee = me(ye.offset, Ye);
            null !== ee && te.push({
              ...ye,
              left: ee
            })
          }
        const le = function(ee, Pe) {
            const Ne = [],
              Me = ee => "quest" === ee.kind ? ee.distance - 1 : ee.distance,
              qe = [...ee].sort(((ee, Pe) => Me(ee) - Me(Pe) || ee.id.localeCompare(Pe.id)));
            for (const ye of qe) {
              let ee = !1;
              if ("quest" !== ye.kind)
                for (const Me of Ne)
                  if (Math.abs(Me.left - ye.left) < Pe) {
                    ee = !0;
                    break
                  } ee || Ne.push(ye)
            }
            return Ne
          }(te, this.display.compassSpacing),
          se = function(ee) {
            let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              Ne = null;
            for (const Me of ee) Math.abs(Me.offset) <= Pe && (!Ne || Me.distance < Ne.distance || Me.distance === Ne.distance && Math.abs(Me.offset) < Math.abs(Ne.offset)) && (Ne = Me);
            return Ne
          }(le),
          Qe = ee => {
            var Pe;
            return null !== (Pe = ee.displayName) && void 0 !== Pe ? Pe : this.translateCached(ee.nameKey)
          },
          xe = {
            compass: {
              markers: le.map((ee => ({
                id: ee.id,
                icon: ee.icon,
                colour: ee.colour,
                name: Qe(ee),
                left: ee.left
              }))),
              cardinals: TP.d.map((ee => {
                let {
                  name: Pe,
                  bearing: Ne
                } = ee;
                const Me = me(Re.c.computeShortestRotation(qe, Ne), Ye);
                return {
                  name: Pe,
                  left: null !== Me && void 0 !== Me ? Me : 0,
                  hidden: null === Me
                }
              })),
              label: se ? `${Qe(se)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",Fe(se.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== Me && void 0 !== Me && Me.background) {
          const Pe = ee[0] - Me.mapOrigin[0],
            Ne = ee[2] - Me.mapOrigin[2],
            {
              rotation: Ye,
              transform: te
            } = (0, ye.h)(Pe, Ne, qe, Me.background.bounds);
          xe.minimap = {
            transform: te,
            iconRotation: -Ye + "rad"
          };
          const [le, se] = (0, ye.d)(Pe, Ne, Me.background.bounds);
          xe.player = {
            left: le,
            top: se,
            hidden: le < 0 || se < 0 || le > 100 || se > 100,
            rotation: -Ye + "rad"
          }
        }
        const {
          waypoint: Le
        } = this.quests.getSnapshot();
        if ("search" === (null === Le || void 0 === Le ? void 0 : Le.questMarkerIcon) && null !== Me && void 0 !== Me && Me.background) {
          const {
            bounds: ee
          } = Me.background, [Pe, Ne] = (0, ye.d)(Le.position[0] - Me.mapOrigin[0], Le.position[2] - Me.mapOrigin[2], ee);
          xe.searchArea = {
            left: Pe,
            top: Ne,
            width: 6400 / (ee.mapMaxX - ee.mapMinX),
            height: 6400 / (ee.mapMaxZ - ee.mapMinZ),
            shapeSeed: Le.nameKey
          }
        }
        const he = this.quests.getNotificationSnapshot(),
          ue = "completion" === (null === he || void 0 === he ? void 0 : he.phase) && !jP(he.kind);
        if (Le && !ue) {
          const Pe = Math.hypot(...Le.position.map(((Pe, Ne) => Pe - ee[Ne]))),
            Me = Math.round(Pe),
            qe = "talk" === Le.questMarkerIcon ? Math.min(1, Math.max(0, (10 - Pe) / 5)) : 0,
            ye = Ne.projectWorldPosToViewport(Le.position),
            Ye = ye && Ne.projectWorldPosToViewport([Le.position[0], Le.position[1] - 1, Le.position[2]]);
          xe.waypoint = {
            ...Ne.projectWorldPosToScreenPos(Le.position),
            text: ye,
            nearness: qe * qe * (3 - 2 * qe),
            blockHeight: ye && Ye ? Ye.y - ye.y : null,
            name: this.translateCached(Le.nameKey),
            nameKey: Le.nameKey,
            markerIcon: Le.questMarkerIcon ? oP[Le.questMarkerIcon] : "quest",
            popupToken: (null === he || void 0 === he ? void 0 : he.waypointNameKey) === Le.nameKey ? he.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(Me)),
            hint: "search" === Le.questMarkerIcon && Math.hypot(Le.position[0] - ee[0], Le.position[2] - ee[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = xe, this.display.render(xe)
      }
      dispose() {
        this.DL = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const GP = "skyblockSkillsView";
    class rP extends se {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Ne = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ee => ee,
          Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          qe = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ee => ee;
        super(ee, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = Pe, this.translate = Ne, this.locale = Me, this.itemName = qe, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = ee => {
          this.selected = ee, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(ee, Pe, Ne) {
        this.translate = ee, Pe !== this.locale && (this.numberFormat = new Intl.NumberFormat(Pe)), this.locale = Pe, this.itemName = Ne, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(ee) {
        let Pe = this.skillText.get(ee);
        return Pe || (Pe = {
          label: this.translate(`skyblockGame:${ee}`),
          description: this.translate(`skyblockGame:${ee}Description`)
        }, this.skillText.set(ee, Pe)), Pe
      }
      sources(ee) {
        if ("mining" === ee || "fishing" === ee) return this.buildSources(ee);
        let Pe = this.sourceText.get(ee);
        return Pe || (Pe = this.buildSources(ee), this.sourceText.set(ee, Pe)), Pe
      }
      buildSources(ee) {
        const Pe = this.translate;
        return "exploration" === ee ? [Pe("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), Pe("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === ee ? [Pe("skyblockGame:logSource", {
          xp: this.number(LP["Maple Log"])
        })] : "combat" === ee ? [Pe("skyblockGame:creatureKillSource"), Pe("skyblockGame:noEnvironmentalXp")] : "farming" === ee ? [Pe("skyblockGame:cropSource", {
          xp: this.number(uP["Wheat|FreshlyGrown"])
        }), Pe("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), Pe("skyblockGame:noYoungCropXp")] : Object.entries("mining" === ee ? hP : HP).map((ee => {
          let [Ne, Me] = ee;
          return Pe("skyblockGame:itemXpSource", {
            item: this.itemName(Ne),
            xp: this.number(Me)
          })
        }))
      }
      number(ee) {
        return this.numberFormat.format(ee)
      }
      benefit(ee, Pe) {
        const Ne = YP(ee, Pe);
        return this.translate(Ne.translationKey, {
          bonus: this.number(Ne.percent)
        })
      }
      qR(ee) {
        if (!this.DL) {
          if ("snapshot" === ee.kind) this.progress = ee.progress, this.pending.clear(), this.recent = null;
          else if ("award" === ee.kind && this.progress) {
            const {
              award: Pe
            } = ee;
            this.progress = {
              ...this.progress,
              [Pe.skill]: Pe.after
            };
            for (const [ee, Me] of this.pending) Me.skill === Pe.skill && this.pending.delete(ee);
            const Ne = Pe.after.level > Pe.before.level;
            this.recordGain(Pe.skill, Pe.amount, Ne ? ++this.nextLevelUpToken : null), Ne && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: Pe.skill,
              beforeLevel: Pe.before.level,
              level: Pe.after.level
            })
          } else {
            if ("rejectBlock" === ee.kind) return void this.rejectBlock(ee.position);
            if ("open" === ee.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(ee, Pe, Ne) {
        if (!this.progress || this.DL || Ne) return;
        const Me = function(ee, Pe) {
          const Ne = ee.split("|")[0];
          return "Air" === Pe || Pe === `Barkless ${ee}` ? Object.hasOwn(LP, Ne) ? {
            skill: "foraging",
            amount: LP[Ne]
          } : "Air" !== Pe ? null : Object.hasOwn(hP, ee) ? {
            skill: "mining",
            amount: hP[ee]
          } : QP(ee) ? {
            skill: "farming",
            amount: 10
          } : RP(ee) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(uP, ee) ? {
            skill: "farming",
            amount: uP[ee]
          } : Object.hasOwn(we, ee) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(Pe, "Air");
        if (!Me) return;
        const qe = ee.join(",");
        if (this.pending.has(qe)) return;
        const ye = this.predictedProgress(Me.skill).totalXp + Me.amount;
        Number.isSafeInteger(ye) && (this.pending.set(qe, {
          ...Me,
          expires: this.now() + 2e3
        }), this.recordGain(Me.skill, 0), this.emit())
      }
      rejectBlock(ee) {
        this.pending.delete(ee.join(",")) && this.emit()
      }
      tR() {
        if (this.DL) return;
        let ee = !1;
        for (const [Pe, Ne] of this.pending) Ne.expires <= this.now() && (this.pending.delete(Pe), ee = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, ee = !0), ee && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(ee, Pe) {
        var Ne, Me;
        let qe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const ye = (null === (Ne = this.recent) || void 0 === Ne ? void 0 : Ne.skill) === ee && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          Ye = (null === (Me = this.recent) || void 0 === Me ? void 0 : Me.skill) === ee && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: ee,
          confirmed: ye + Pe,
          expires: this.now() + 3e3,
          levelUpToken: null !== qe && void 0 !== qe ? qe : Ye
        }
      }
      pendingXp(ee) {
        let Pe = 0;
        for (const Ne of this.pending.values()) Ne.skill === ee && (Pe += Ne.amount);
        return Pe
      }
      predictedProgress(ee) {
        const Pe = this.progress[ee],
          Ne = this.pendingXp(ee);
        return Ne ? lP(Pe.totalXp + Ne, ee) : Pe
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var ee, Pe, Ne;
        const Me = this.progress ? Oe.map((ee => {
            const Pe = this.predictedProgress(ee);
            return {
              ...this.text(ee),
              icon: XP[ee],
              benefit: this.benefit(ee, Pe.level),
              sources: this.sources(ee),
              id: ee,
              selected: ee === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(Pe.level)
              }),
              xp: null === Pe.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(Pe.xpIntoLevel),
                target: this.number(Pe.xpForNextLevel)
              }),
              percent: null === Pe.xpForNextLevel ? 100 : Math.min(100, Pe.xpIntoLevel / Pe.xpForNextLevel * 100)
            }
          })) : [],
          qe = Me.find((ee => {
            var Pe;
            return ee.id === (null === (Pe = this.recent) || void 0 === Pe ? void 0 : Pe.skill)
          })),
          ye = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: Me,
          detail: null !== (ee = Me.find((ee => ee.selected))) && void 0 !== ee ? ee : null,
          overallLevel: this.progress ? Oe.reduce(((ee, Pe) => ee + this.predictedProgress(Pe).level), 0) : null,
          hud: qe && ye > 0 ? {
            skill: qe,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(ye)
            }),
            levelUpToken: null !== (Pe = null === (Ne = this.recent) || void 0 === Ne ? void 0 : Ne.levelUpToken) && void 0 !== Pe ? Pe : null,
            colour: VP(qe.id)
          } : null
        }
      }
    }
    const BP = Math.max(1600, 600, 950) + 400,
      CP = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      fP = "skyblockQuestsView",
      IP = "skyblockQuestNotificationView";
    class iP extends se {
      constructor(ee, Pe, Ne) {
        let qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          ye = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          Ye = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          te = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(ee, qe, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = Pe, this.translate = Ne, this.now = ye, this.locale = Ye, this.publishNotification = te, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var ee, Pe;
          this.selected = null !== (ee = null === (Pe = this.authoritative) || void 0 === Pe ? void 0 : Pe.trackedQuestId) && void 0 !== ee ? ee : null, this.show()
        }, this.select = ee => {
          this.selected = ee, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const ee = this.snapshot.detail;
          !this.DL && null !== ee && void 0 !== ee && ee.canTrack && (this.trackReplyDeadline = this.now() + Me.e, this.requestTracking(ee.id), this.emit())
        }, this.viewDialogue = () => {
          const ee = this.snapshot.detail;
          var Pe;
          ee && (null === (Pe = this.onViewDialogue) || void 0 === Pe || Pe.call(this, ee.id))
        }, this.notifications = new SP(ye, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var ee, Pe;
        return null !== (ee = null === (Pe = this.authoritative) || void 0 === Pe ? void 0 : Pe.trackedQuestId) && void 0 !== ee ? ee : null
      }
      notify(ee) {
        !this.DL && this.notifications.enqueue(ee) && this.emitNotification()
      }
      setNotificationsHeld(ee) {
        (this.notifications.setHeld(ee) || ee) && this.emitNotification()
      }
      tR() {
        var ee, Pe;
        if (this.DL) return;
        this.notifications.tR() && this.emitNotification();
        let Ne = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, Ne = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, Ne = !0);
        const Me = OP(this.authoritative);
        null !== Me && void 0 !== Me && null !== (ee = Me.questClock) && void 0 !== ee && ee.running && this.clockText(Me) !== (null === (Pe = this.snapshot.tracked) || void 0 === Pe ? void 0 : Pe.clock) && (Ne = !0), Ne && this.emit()
      }
      setTranslator(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = ee, this.locale = Pe, this.emitNotification(), this.emit()
      }
      qR(ee) {
        if (!this.DL)
          if ("completion" === ee.kind) this.notify(ee.questCompletion);
          else if ("landmark" === ee.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: ee.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === ee.kind) {
          var Pe, Ne, Me;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: ee.npcNoteTitleKey,
            textKey: ee.npcNoteTextKey,
            params: null !== (Pe = ee.npcNoteParams) && void 0 !== Pe ? Pe : {},
            nameKeys: null !== (Ne = ee.npcNoteNameKeys) && void 0 !== Ne ? Ne : {},
            iconItem: null !== (Me = ee.npcNoteIconItem) && void 0 !== Me ? Me : null
          })
        } else if ("open" === ee.kind) this.show();
        else if ("guidance" === ee.kind) this.waypoint = ee.waypoint, this.compassTarget = ee.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === ee.kind) {
          this.authoritative = ee.snapshot, this.notifications.tR() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const Pe = this.trackedStepPulse;
          this.updateTrackedStepPulse(ee.snapshot), this.emit(), this.trackedStepPulse > Pe && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.DL || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var ee;
        return null !== (ee = this.translateWithIcons) && void 0 !== ee ? ee : this.translate
      }
      clockText(ee) {
        const Pe = ee.questClock;
        if (!Pe) return null;
        const Ne = Pe.elapsedMs + (Pe.running ? this.now() - this.receivedAt : 0);
        return void 0 === Pe.countdownFromMs ? ve(Ne, !1) : ve(1e3 * Math.ceil(Math.max(0, Pe.countdownFromMs - Ne) / 1e3), !1)
      }
      updateTrackedStepPulse(ee) {
        var Pe, Ne, Me;
        const qe = OP(ee);
        if (!qe) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const ye = ee => qe.subquests.filter((Pe => ee(Pe.status))).map((ee => ee.id)),
          Ye = ye((ee => "completed" === ee || "skipped" === ee)),
          te = ye((ee => "locked" !== ee)),
          le = (null === (Pe = this.trackedSteps) || void 0 === Pe ? void 0 : Pe.questId) === qe.id && qe.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (le) {
          const ee = Ye.filter((ee => !le.finished.has(ee))),
            Pe = ye((ee => "active" === ee || "ready" === ee)).filter((ee => !le.unlocked.has(ee)));
          ee.length > 0 && this.trackedStepPulse++, (ee.length > 0 || Pe.length > 0) && (this.trackedChange = {
            finished: new Set(ee),
            unlocked: new Set(Pe),
            expiresAt: this.now() + BP
          })
        } else {
          var se;
          this.trackedStepPulse = (null === (se = this.trackedSteps) || void 0 === se ? void 0 : se.questId) === qe.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: qe.id,
          progress: qe.progress,
          finished: new Set([...null !== (Ne = null === le || void 0 === le ? void 0 : le.finished) && void 0 !== Ne ? Ne : [], ...Ye]),
          unlocked: new Set([...null !== (Me = null === le || void 0 === le ? void 0 : le.unlocked) && void 0 !== Me ? Me : [], ...te])
        }
      }
      entry(ee, Pe) {
        var Ne, Me;
        const qe = ee.id === (null === (Ne = this.authoritative) || void 0 === Ne ? void 0 : Ne.trackedQuestId),
          ye = null !== this.trackReplyDeadline,
          Ye = this.questTextTranslator(),
          te = ee.subquests.map((Pe => {
            var Ne, Me, ye, te, le, se;
            const Qe = null !== (Ne = Pe.handInNpcName) && void 0 !== Ne ? Ne : ee.giverName,
              xe = this.translate("skyblockGame:progress", {
                current: Pe.progress.toLocaleString(this.locale),
                target: Pe.target.toLocaleString(this.locale)
              }),
              Re = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: Qe ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [Pe.status],
              Le = "active" === Pe.status || "ready" === Pe.status;
            return {
              id: Pe.id,
              name: FP(Ye, Pe.nameKey, Pe.nameParams),
              description: FP(Ye, Pe.descriptionKey, Pe.descriptionParams),
              progress: xe,
              status: Pe.status,
              statusLabel: Re ? this.translate(Re, {
                npc: Qe
              }) : xe,
              iconItem: Le && null !== (Me = Pe.questIconItem) && void 0 !== Me ? Me : null,
              barPercent: "active" === Pe.status && Pe.showsProgressBar ? Math.min(100, 100 * Pe.progress / Pe.target) : null,
              justFinished: qe && null !== (ye = null === (te = this.trackedChange) || void 0 === te ? void 0 : te.finished.has(Pe.id)) && void 0 !== ye && ye,
              justUnlocked: qe && null !== (le = null === (se = this.trackedChange) || void 0 === se ? void 0 : se.unlocked.has(Pe.id)) && void 0 !== le && le
            }
          }));
        return {
          id: ee.id,
          name: FP(Ye, ee.nameKey, ee.nameParams),
          description: FP(Ye, ee.descriptionKey, ee.descriptionParams),
          progress: Pe ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: ee.progress.toLocaleString(this.locale),
            target: ee.target.toLocaleString(this.locale)
          }),
          completed: Pe,
          tracked: qe,
          selected: ee.id === this.selected,
          canTrack: !Pe && !qe && !ye,
          trackLabel: this.translate(qe ? "skyblockGame:trackingQuest" : ye ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== ee.id,
          subquests: te,
          focusStep: null !== (Me = te.find((ee => null !== ee.barPercent))) && void 0 !== Me ? Me : null,
          clock: this.clockText(ee)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var ee, Pe, Ne, Me, qe, ye, Ye, te, le, se;
        const Qe = [...null !== (ee = null === (Pe = this.authoritative) || void 0 === Pe ? void 0 : Pe.active) && void 0 !== ee ? ee : [], ...null !== (Ne = null === (Me = this.authoritative) || void 0 === Me ? void 0 : Me.completed) && void 0 !== Ne ? Ne : []];
        var xe, Re, Le, me;
        Qe.some((ee => ee.id === this.selected)) || (this.selected = null !== (xe = null !== (Re = null === (Le = this.authoritative) || void 0 === Le ? void 0 : Le.trackedQuestId) && void 0 !== Re ? Re : null === (me = Qe[0]) || void 0 === me ? void 0 : me.id) && void 0 !== xe ? xe : null);
        const he = null !== (qe = null === (ye = this.authoritative) || void 0 === ye ? void 0 : ye.active.map((ee => this.entry(ee, !1)))) && void 0 !== qe ? qe : [];
        he.sort(((ee, Pe) => Number(Pe.tracked) - Number(ee.tracked)));
        const ue = null !== (Ye = null === (te = this.authoritative) || void 0 === te ? void 0 : te.completed.map((ee => this.entry(ee, !0)))) && void 0 !== Ye ? Ye : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: he,
          completed: ue,
          completedExpanded: this.completedExpanded,
          detail: null !== (le = [...he, ...ue].find((ee => ee.selected))) && void 0 !== le ? le : null,
          tracked: null !== (se = he.find((ee => ee.tracked))) && void 0 !== se ? se : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function OP(ee) {
      var Pe;
      return null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.active.find((Pe => Pe.id === ee.trackedQuestId))) && void 0 !== Pe ? Pe : null
    }
    const cP = "skyblockDungeonsView";
    class aP extends se {
      constructor(ee, Pe) {
        let Ne = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          Me = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(ee, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = Pe, this.locale = Ne, this.requestEnter = Me, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = ee => {
          this.selected = ee, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const ee = this.pickerEntry(),
            Pe = null === ee || void 0 === ee ? void 0 : ee.difficulties[this.pageIndex];
          void 0 !== Pe && null !== Pe.unlockedBoss && (this.close(), this.requestEnter(ee.id, Pe.difficulty))
        }
      }
      setTranslator(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = ee, this.locale = Pe, this.emit()
      }
      qR(ee) {
        var Pe, Ne;
        if (!this.DL) return "open" === ee.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== ee.kind ? "snapshot" === ee.kind && (this.authoritative = ee.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (Pe = null === (Ne = this.pickerEntry()) || void 0 === Ne ? void 0 : Ne.difficulties.length) && void 0 !== Pe ? Pe : 1) - 1)), null === ee.snapshot && this.open ? this.close() : this.emit()) : this.choose(ee.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(ee) {
        var Pe;
        const Ne = null === (Pe = this.authoritative) || void 0 === Pe ? void 0 : Pe.dungeons.find((Pe => Pe.id === ee));
        void 0 !== Ne ? this.open && this.pickerDungeonId === ee || (this.pickerDungeonId = ee, this.pageIndex = Math.max(0, Ne.difficulties.findLastIndex((ee => null !== ee.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${ee}`)
      }
      turnTo(ee) {
        var Pe, Ne;
        const Me = null !== (Pe = null === (Ne = this.pickerEntry()) || void 0 === Ne ? void 0 : Ne.difficulties.length) && void 0 !== Pe ? Pe : 0;
        ee < 0 || ee >= Me || ee === this.pageIndex || (this.pageIndex = ee, this.emit())
      }
      pickerEntry() {
        var ee, Pe;
        return null !== (ee = null === (Pe = this.authoritative) || void 0 === Pe ? void 0 : Pe.dungeons.find((ee => ee.id === this.pickerDungeonId))) && void 0 !== ee ? ee : null
      }
      difficulty(ee) {
        const Pe = ee.completions > 0,
          Ne = null === ee.bestMs ? null : ve(ee.bestMs);
        return {
          difficulty: ee.difficulty,
          label: this.translate(De[ee.difficulty]),
          colour: Je[ee.difficulty],
          beaten: Pe,
          bestTime: Ne,
          completions: ee.completions,
          summary: Pe ? [null === Ne ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: Ne
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: ee.completions.toLocaleString(this.locale)
          })].filter((ee => null !== ee)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(ee) {
        const Pe = ee.difficulties.map((ee => this.difficulty(ee))),
          Ne = Pe.filter((ee => ee.beaten)).length;
        return {
          id: ee.id,
          name: this.translate(ee.nameKey),
          selected: ee.id === this.selected,
          beatenSummary: `${Ne} / ${Pe.length}`,
          difficulties: Pe
        }
      }
      picker() {
        const ee = this.pickerEntry();
        if (null === ee || 0 === ee.difficulties.length) return null;
        const Pe = ee.difficulties.map(((Pe, Ne) => {
          var Me, qe, ye, Ye;
          const te = Pe.unlockedBoss,
            le = null === te ? this.lockedHint(ee, Ne) : null;
          return {
            ...this.difficulty(Pe),
            unlocked: null !== te,
            bossName: null === te ? null : this.translate(te.bossNameKey),
            bossMobType: null !== (Me = null === te || void 0 === te ? void 0 : te.bossMobType) && void 0 !== Me ? Me : null,
            bossMobVariation: null !== (qe = null === te || void 0 === te ? void 0 : te.bossMobVariation) && void 0 !== qe ? qe : null,
            lockedHint: null !== (ye = null === le || void 0 === le ? void 0 : le.text) && void 0 !== ye ? ye : null,
            lockedHintHighlight: null !== (Ye = null === le || void 0 === le ? void 0 : le.highlight) && void 0 !== Ye ? Ye : null,
            current: Ne === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(ee.nameKey),
          pages: Pe,
          page: Pe[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < Pe.length - 1
        }
      }
      lockedHint(ee, Pe) {
        var Ne, Me, qe;
        if (0 === Pe && "number" === typeof ee.combatLevelLock) {
          const Pe = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: ee.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: Pe,
            colour: VP("combat"),
            icon: XP.combat
          })
        }
        const ye = null !== (Ne = null === (Me = this.authoritative) || void 0 === Me ? void 0 : Me.dungeons) && void 0 !== Ne ? Ne : [],
          Ye = Pe > 0 ? ee : null !== (qe = ye[ye.indexOf(ee) - 1]) && void 0 !== qe ? qe : null,
          te = Pe > 0 ? ee.difficulties[Pe - 1] : null === Ye || void 0 === Ye ? void 0 : Ye.difficulties[0];
        if (null === Ye || void 0 === te) return null;
        const le = this.translate(Ye.nameKey);
        if (null === te.unlockedBoss) return Ye === ee ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, te.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: le
        }, te.difficulty);
        const se = this.translate(te.unlockedBoss.bossNameKey);
        return Ye === ee ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: se
        }, te.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: se,
            dungeon: le
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(ee, Pe, Ne) {
        return this.hintHighlighting(ee, Pe, "difficulty", {
          name: this.translate(De[Ne]),
          colour: Je[Ne],
          icon: null
        })
      }
      hintHighlighting(ee, Pe, Ne, Me) {
        let {
          name: qe,
          colour: ye,
          icon: Ye
        } = Me;
        const te = this.translate(ee, {
          ...Pe,
          [Ne]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(ee, {
            ...Pe,
            [Ne]: qe
          }),
          highlight: 2 === te.length ? {
            before: te[0],
            name: qe,
            after: te[1],
            colour: ye,
            icon: Ye
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var ee, Pe, Ne;
        const Me = null !== (ee = null === (Pe = this.authoritative) || void 0 === Pe ? void 0 : Pe.dungeons) && void 0 !== ee ? ee : [];
        var qe, ye;
        Me.some((ee => ee.id === this.selected)) || (this.selected = null !== (qe = null === (ye = Me[0]) || void 0 === ye ? void 0 : ye.id) && void 0 !== qe ? qe : null);
        const Ye = Me.map((ee => this.entry(ee)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: Ye,
          detail: null !== (Ne = Ye.find((ee => ee.selected))) && void 0 !== Ne ? Ne : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const bP = ["mining", "farming", "foraging", "fishing", "combat"],
      eN = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      PN = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function NN() {
      for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
      return Pe.map(((ee, Pe) => ({
        amount: ee,
        coins: eN[Pe],
        xp: PN[Pe]
      })))
    }
    const MN = NN(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      qN = NN(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      yN = NN(50, 100, 250, 500, 1e3, 2500, 5e3),
      YN = NN(25, 50, 100, 250, 500, 1e3),
      tN = NN(10, 25, 50, 100, 250, 500, 1e3),
      lN = NN(1, 5, 10, 25, 50);

    function sN(ee, Pe) {
      return {
        id: ee,
        category: "fishing",
        item: Pe,
        drops: [Pe],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tN
      }
    }
    const QN = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: qN
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: yN
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: yN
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
        tiers: qN
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: MN
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: MN
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: MN
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: yN
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: qN
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: qN
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: qN
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: yN
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: yN
      }, sN("wheatfish", "Wheatfish"), sN("darter", "Darter"), sN("sunset_minnow", "Sunset Minnow"), sN("root_flounder", "Root Flounder"), sN("greenfin_loach", "Greenfin Loach"), sN("red_strongfish", "Red Strongfish"), sN("green_strongfish", "Green Strongfish"), sN("boomerang_fish", "Boomerang Fish"), sN("seahorse", "Seahorse"), sN("spined_stickleback", "Spined Stickleback"), sN("moon_strongfish", "Moon Strongfish"), sN("boulder_bass", "Boulder Bass"), sN("grass_snapper", "Grass Snapper"), sN("crystal_wheatfish", "Crystalized Wheatfish", lN), sN("moonstone_pupfish", "Moonstone Pupfish", lN), sN("reedglass_minnow", "Reedglass Minnow"), sN("mangrove_herring", "Mangrove Herring"), sN("mudline_perch", "Mudline Perch"), sN("coastal_mullet", "Coastal Mullet"), sN("reef_sardine", "Reef Sardine"), sN("root_perch", "Root Perch"), sN("driftwood_catfish", "Driftwood Catfish"), sN("aether_minnow", "Aether Minnow"), sN("needlefish", "Tri-Pointed Needlefish"), sN("threadfin_bream", "Threadfin Bream"), sN("mudbelly_tilapia", "Mudbelly Tilapia"), sN("rotslab_eel", "Rotslab Eel"), sN("polarflash_electron", "Polarflash Electron"), sN("mireback_carp", "Mireback Carp"), sN("blackwater_bream", "Blackwater Bream"), sN("stone_grouper", "Stone Grouper"), sN("shadeback_ray", "Shadeback Ray"), sN("glacial_silverfish", "Glacial Silverfish"), sN("hatchetfish", "Hatchetfish"), sN("moonlit_boomerang", "Moonlit Boomerang Fish"), sN("murkborne_ray", "Murkborne Ray"), sN("bamboo_catfish", "Bamboo Catfish"), sN("mossback_arapaima", "Mossback Arapaima"), sN("murk_stingray", "Murk Stingray"), sN("channel_sawfish", "Channel Sawfish"), sN("boned_sturgeon", "Boned Sturgeon"), sN("oarfish", "Oarfish"), sN("snakehead", "Snakehead", lN), sN("eldertide_leviathan", "Eldertide Leviathan", lN), sN("pithead", "Pithead"), sN("electric_eel", "Electric Eel"), sN("shadow_darter", "Shadow Darter"), sN("abyss_carp", "Abyss Carp"), sN("nomai_moray", "Nomai Moray"), sN("silver_dragonfish", "Silver Dragonfish"), sN("giant_moray", "Giant Moray"), sN("coelacanth", "Coelacanth", lN), sN("frost_herring", "Frost Herring"), sN("permafrost_halibut", "Permafrost Halibut"), sN("glacial_lanternfish", "Glacial Lanternfish"), sN("frozen_grenadier", "Frozen Grenadier"), sN("blackfin_icefish", "Blackfin Icefish"), sN("moonfish", "Moonfish"), sN("alpha_strongfish", "Alpha Moon Strongfish"), sN("deep_lanternfish", "Deepwater Lanternfish", lN), sN("pearlescent_moonfish", "Pearlescent Moonfish", lN), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: qN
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
      xN = (new Map(QN.map((ee => [ee.id, ee]))), new Map),
      RN = new Map;
    for (const nt of QN) {
      for (const [ee, Pe] of Object.entries(null !== (LN = nt.blocks) && void 0 !== LN ? LN : {})) {
        var LN;
        xN.set(ee, {
          collection: nt,
          amount: Pe
        })
      }
      for (const ee of null !== (mN = nt.drops) && void 0 !== mN ? mN : []) {
        var mN;
        RN.set(ee, nt)
      }
    }

    function hN(ee, Pe) {
      let Ne = 0;
      for (; Ne < ee.tiers.length && Pe >= ee.tiers[Ne].amount;) Ne++;
      return Ne
    }
    const uN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function HN(ee) {
      return uN[ee - 1]
    }
    const XN = "skyblockCollectionsView";
    class dN extends se {
      constructor(ee, Pe) {
        let Ne = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          Me = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ee => ee;
        super(ee, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = Pe, this.locale = Ne, this.itemName = Me, this.counts = null, this.category = "mining", this.selected = QN[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = ee => {
          this.category = ee, this.selected = this.inCategory(ee)[0].id, this.emit()
        }, this.select = ee => {
          this.selected = ee, this.emit()
        }
      }
      setTranslator(ee, Pe, Ne) {
        this.translate = ee, this.locale = Pe, this.itemName = Ne, this.emit()
      }
      qR(ee) {
        if (!this.DL)
          if ("collOpen" !== ee.kind) {
            (ee.collFull || null === this.counts) && (this.counts = new Map);
            for (const [Pe, Ne] of ee.collCounts) this.counts.set(Pe, Ne);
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
        var ee;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const Pe = this.inCategory(this.category).map((ee => this.collectionView(ee))),
          Ne = QN.reduce(((ee, Pe) => ee + this.tierOf(Pe)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: bP.map((ee => this.categoryView(ee))),
          collections: Pe,
          detail: null !== (ee = Pe.find((ee => ee.selected))) && void 0 !== ee ? ee : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(Ne)
          })
        }
      }
      categoryView(ee) {
        const Pe = this.inCategory(ee),
          Ne = Pe.reduce(((ee, Pe) => ee + this.tierOf(Pe)), 0),
          Me = Pe.reduce(((ee, Pe) => ee + Pe.tiers.length), 0);
        return {
          id: ee,
          label: this.translate(`skyblockGame:${ee}`),
          icon: XP[ee],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(Ne),
            target: this.number(Me)
          }),
          selected: ee === this.category
        }
      }
      collectionView(ee) {
        var Pe, Ne;
        const Me = null !== (Pe = this.counts.get(ee.id)) && void 0 !== Pe ? Pe : 0,
          qe = hN(ee, Me),
          ye = null !== (Ne = ee.tiers[qe]) && void 0 !== Ne ? Ne : null,
          Ye = 0 === qe ? 0 : ee.tiers[qe - 1].amount;
        return {
          id: ee.id,
          name: this.itemName(ee.item),
          icon: ee.item,
          selected: ee.id === this.selected,
          locked: 0 === Me,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(Me)
          }),
          tier: 0 === qe ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(qe),
          percent: null === ye ? 100 : Math.min(100, (Me - Ye) / (ye.amount - Ye) * 100),
          progress: null === ye ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(Me),
            target: this.number(ye.amount)
          }),
          nextReward: null === ye ? null : this.reward(ee, ye.coins, ye.xp)
        }
      }
      reward(ee, Pe, Ne) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(Pe),
          xp: this.number(Ne),
          skill: this.translate(`skyblockGame:${ee.category}`)
        })
      }
      tierLabel(ee) {
        return this.translate("skyblockGame:collectionTier", {
          tier: HN(ee)
        })
      }
      tierOf(ee) {
        var Pe;
        return hN(ee, null !== (Pe = this.counts.get(ee.id)) && void 0 !== Pe ? Pe : 0)
      }
      inCategory(ee) {
        return QN.filter((Pe => Pe.category === ee))
      }
      number(ee) {
        return ee.toLocaleString(this.locale)
      }
    }
    const VN = "skyblockPortalTransitView",
      FN = "skyblockPortalArrival";
    class SN {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.Dx = ee, this.storage = Pe, this.now = Ne, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      qR(ee) {
        const Pe = {
          zoneNameKey: ee.transitZoneNameKey,
          variation: ee.transitZoneVariation,
          colour: ee.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(FN, Pe), this.show("departure", Pe.zoneNameKey, Pe.colour, ee.transitDurationMs, ee.transitDurationMs + 1500, (() => {
          this.storage.removeItem(FN)
        }))
      }
      resumeArrival(ee) {
        const Pe = this.storage.getItem(FN);
        this.storage.removeItem(FN), null === Pe || Pe.variation !== ee || this.now() - Pe.departedAt > 3e4 || this.show("arrival", Pe.zoneNameKey, Pe.colour, 3200, 2e4)
      }
      finishArrival(ee) {
        var Pe;
        "arrival" === (null === (Pe = this.view) || void 0 === Pe ? void 0 : Pe.phase) && this.view.token === ee && (this.clearTimer(), this.view = null, this.Dx(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(ee, Pe, Ne, Me, qe, ye) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: ee,
          zoneNameKey: Pe,
          colour: Ne,
          durationMs: Me
        }, this.Dx(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.Dx(null), null === ye || void 0 === ye || ye()
        }), qe)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const ZN = "skyblockDailyRewardView",
      jN = "skyblockDailyRewardCoin";
    class KN {
      constructor(ee, Pe, Ne, Me) {
        let qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          ye = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          Ye = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          te = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          le = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.Dx = ee, this.isBusy = Pe, this.holdQuestPopups = Ne, this.onHeldCoinsChanged = Me, this.onCoinLanded = qe, this.onStarted = ye, this.onFinished = Ye, this.onItemLanded = te, this.now = le, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var ee, Pe;
        return null !== (ee = null === (Pe = this.playing) || void 0 === Pe ? void 0 : Pe.view) && void 0 !== ee ? ee : null
      }
      getHeldCoins() {
        var ee, Pe;
        let Ne = 0;
        for (const Me of this.held) Ne += Me.coins;
        return Ne - (null !== (ee = null === (Pe = this.playing) || void 0 === Pe ? void 0 : Pe.released) && void 0 !== ee ? ee : 0)
      }
      qR(ee) {
        "dailyRewardClaimed" !== ee.kind ? (this.queue.push(ee), this.tR()) : this.held.push({
          coins: ee.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      tR() {
        const ee = this.now();
        if (null === this.playing) return this.releaseUnshown(ee), void this.startNext(ee);
        const Pe = this.playing,
          Ne = ee - Pe.startedAt,
          Me = Pe.view.flyingCoins,
          qe = function(ee, Pe) {
            let Ne = 0;
            for (; Ne < Pe && WN(Ne, Pe) <= ee;) Ne++;
            return Ne
          }(Ne, Me);
        if (qe !== Pe.landed) {
          for (let ee = qe - Pe.landed > 2 ? qe - 1 : Pe.landed; ee < qe; ee++) this.onCoinLanded(ee, Me);
          Pe.landed = qe, Pe.released = Math.round(Pe.view.coins * qe / Me), this.onHeldCoinsChanged()
        }
        for (; Pe.itemsLanded < Pe.view.items.length && 2e3 + 160 * Pe.itemsLanded + 630 <= Ne;) this.onItemLanded(Pe.itemsLanded), Pe.itemsLanded++;
        Ne >= Pe.view.durationMs && (this.finish(), this.startNext(ee))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.Dx(null)
      }
      startNext(ee) {
        if (0 === this.queue.length || this.isBusy()) return;
        const Pe = this.queue.shift();
        this.token++;
        const Ne = {
          token: this.token,
          day: Pe.dailyRewardDay,
          coins: Pe.dailyRewardCoins,
          items: Pe.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: Pe.dailyRewardDay === ze ? 24 : 14
        };
        this.playing = {
          view: Ne,
          startedAt: ee,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.Dx(Ne), this.onStarted(Ne)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.Dx(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(ee) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const Pe = this.held.length;
        this.held = this.held.filter((Pe => ee - Pe.receivedAt < 6e4)), this.held.length !== Pe && this.onHeldCoinsChanged()
      }
    }

    function zN(ee, Pe) {
      return 450 + 715 * ee / (Pe - 1)
    }

    function WN(ee, Pe) {
      return zN(ee, Pe) + 650
    }
    const kN = "skyblockMailboxView";
    class DN {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.Dx = ee, this.isBusy = Pe, this.onStarted = Ne, this.now = Me, this.waiting = [], this.playing = null, this.token = 0, this.itemName = ee => ee
      }
      getSnapshot() {
        var ee, Pe;
        return null !== (ee = null === (Pe = this.playing) || void 0 === Pe ? void 0 : Pe.view) && void 0 !== ee ? ee : null
      }
      setItemName(ee) {
        this.itemName = ee
      }
      qR(ee) {
        this.waiting.push(...ee.mailLetters), this.tR()
      }
      tR() {
        const ee = this.now();
        null !== this.playing && ee - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.Dx(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(ee)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.Dx(null)
      }
      start(ee) {
        const Pe = this.waiting.slice(0, 3);
        this.token++;
        const Ne = {
          token: this.token,
          letters: Pe.map((ee => this.toView(ee))),
          more: this.waiting.length - Pe.length,
          durationMs: 4500 + 700 * Pe.length
        };
        this.waiting = [], this.playing = {
          view: Ne,
          startedAt: ee
        }, this.Dx(Ne), this.onStarted(Ne)
      }
      toView(ee) {
        return {
          coins: ee.mailCoins,
          items: ee.mailItems.map((ee => {
            var Pe;
            return {
              itemName: ee.mailItemName,
              amount: ee.mailItemAmount,
              label: null !== (Pe = ee.mailItemLabel) && void 0 !== Pe ? Pe : this.itemName(ee.mailItemName)
            }
          })),
          reasonKey: ee.mailReasonKey,
          reasonParams: ee.mailReasonParams
        }
      }
    }
    const JN = "skyblockQuestGraphView",
      vN = "skyblockDevQuestJump";

    function pN(ee) {
      if (0 === ee.length) return "";
      const Pe = [`M ${ee[0].x} ${ee[0].y}`];
      for (let Me = 1; Me < ee.length - 1; Me++) {
        const Ne = ee[Me + 1];
        Pe.push(`Q ${ee[Me].x} ${ee[Me].y} ${(ee[Me].x+Ne.x)/2} ${(ee[Me].y+Ne.y)/2}`)
      }
      const Ne = ee[ee.length - 1];
      return Pe.push(`L ${Ne.x} ${Ne.y}`), Pe.join(" ")
    }

    function AN(ee, Pe) {
      return ee < Pe ? `${ee}|${Pe}` : `${Pe}|${ee}`
    }
    class nN extends se {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          ye = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          Ye = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          te = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(ee, Ne, Me), this.translate = Pe, this.requestJump = qe, this.requestArrive = ye, this.storage = Ye, this.now = te, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = ee => {
          ee !== this.hoveredId && (this.hoveredId = ee, this.emit())
        }, this.jump = ee => {
          this.close(), this.requestJump(ee)
        }
      }
      qR(ee) {
        if (!this.DL)
          if ("graph" !== ee.kind) {
            if ("jumping" === ee.kind) {
              const Pe = {
                questId: ee.graphQuestId,
                variation: ee.graphVariation,
                completes: ee.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(vN, Pe)
            }
          } else {
            const Pe = ++this.graphCount;
            Ne.e(166).then((() => Ne(9528))).then((Ne => {
              let {
                default: Me
              } = Ne;
              this.DL || Pe !== this.graphCount || (this.layout = function(ee, Pe, Ne) {
                var Me, qe;
                const ye = new ee.graphlib.Graph;
                ye.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), ye.setDefaultEdgeLabel((() => ({})));
                const Ye = new Set;
                for (const Qe of Pe) Ye.add(Qe.graphQuestId), ye.setNode(Qe.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const te = Ne.filter((ee => Ye.has(ee.graphFromId) && Ye.has(ee.graphToId) && ee.graphFromId !== ee.graphToId)),
                  le = new Map;
                for (const Qe of [...te].sort(((ee, Pe) => Number("awaits" === ee.graphEdgeKind) - Number("awaits" === Pe.graphEdgeKind)))) {
                  const ee = AN(Qe.graphFromId, Qe.graphToId);
                  le.has(ee) || (le.set(ee, Qe), ye.setEdge(Qe.graphFromId, Qe.graphToId))
                }
                ee.layout(ye);
                const se = ye.graph();
                return {
                  width: Math.ceil(null !== (Me = se.width) && void 0 !== Me ? Me : 0),
                  height: Math.ceil(null !== (qe = se.height) && void 0 !== qe ? qe : 0),
                  nodes: Pe.map((ee => {
                    var Pe, Ne;
                    const Me = ye.node(ee.graphQuestId);
                    return {
                      node: ee,
                      left: (null !== (Pe = Me.x) && void 0 !== Pe ? Pe : 0) - 95,
                      top: (null !== (Ne = Me.y) && void 0 !== Ne ? Ne : 0) - 26
                    }
                  })),
                  edges: te.map((ee => {
                    var Pe;
                    const Ne = le.get(AN(ee.graphFromId, ee.graphToId)),
                      Me = null !== (Pe = ye.edge(Ne.graphFromId, Ne.graphToId).points) && void 0 !== Pe ? Pe : [];
                    return {
                      edge: ee,
                      key: `${ee.graphFromId}|${ee.graphToId}|${ee.graphEdgeKind}`,
                      path: pN(Ne.graphFromId === ee.graphFromId ? Me : [...Me].reverse())
                    }
                  })),
                  plans: new Map(Pe.map((ee => [ee.graphQuestId, new Set([ee.graphQuestId, ...ee.graphPlanIds])])))
                }
              }(Me, ee.graphNodes, ee.graphEdges), this.show())
            })).catch((ee => {
              console.error("The quest graph could not be laid out", ee)
            }))
          }
      }
      resumeJump(ee) {
        const Pe = this.storage.getItem(vN);
        this.storage.removeItem(vN), null === Pe || Pe.variation !== ee || this.now() - Pe.departedAt > 6e4 || this.requestArrive(Pe.questId, Pe.completes)
      }
      setTranslator(ee) {
        this.translate = ee, this.emit()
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
        var ee, Pe;
        return null !== (ee = null === this.hoveredId || null === (Pe = this.layout) || void 0 === Pe ? void 0 : Pe.plans.get(this.hoveredId)) && void 0 !== ee ? ee : new Set
      }
      buildSnapshot() {
        const ee = this.layout;
        if (null === ee) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const Pe = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: ee.width,
          height: ee.height,
          nodes: ee.nodes.map((ee => {
            let {
              node: Ne,
              left: Me,
              top: qe
            } = ee;
            return {
              id: Ne.graphQuestId,
              name: this.translate(Ne.graphNameKey),
              detail: null === Ne.graphGiverName ? Ne.graphZoneId : `${Ne.graphGiverName} \xb7 ${Ne.graphZoneId}`,
              state: Ne.graphState,
              left: Me,
              top: qe,
              inPlan: Pe.has(Ne.graphQuestId),
              hovered: Ne.graphQuestId === this.hoveredId
            }
          })),
          edges: ee.edges.map((ee => {
            let {
              edge: Ne,
              key: Me,
              path: qe
            } = ee;
            return {
              key: Me,
              kind: Ne.graphEdgeKind,
              path: qe,
              inPlan: Pe.has(Ne.graphFromId) && Pe.has(Ne.graphToId)
            }
          })),
          planning: Pe.size > 0
        }
      }
    }
    var UN = Ne(9917);
    const wN = 250,
      EN = 2150,
      TN = -2.8,
      oN = 2.2,
      gN = -27,
      GN = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      rN = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      BN = Math.round(50 + 1e3 * (rN.delay + rN.period / 2)),
      CN = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      fN = Array.from({
        length: 26
      }, ((ee, Pe) => {
        const Ne = 2.39996 * Pe,
          Me = .5 + .618034 * Pe % 1 * .23,
          qe = Pe % 3 !== 2;
        return {
          rune: qe ? CN[7 * Pe % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(Ne)*Me).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(Ne)*Me).toFixed(3)})`,
            "--spin": 40 * (Pe % 5 - 2) + "deg",
            "--size": (qe ? 1 + Pe % 4 * .2 : .3 + Pe % 2 * .15) + "rem",
            "--duration": `${(1.8+7*Pe%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*Pe%3).toFixed(2)}s`
          }
        }
      }));

    function IN(ee, Pe) {
      return Array.from({
        length: 30 + 3 * ee + (Pe ? 10 : 0)
      }, ((ee, Pe) => {
        const Ne = Pe < 4,
          Me = Ne ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          qe = Ne ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          ye = Ne ? 2.2 : .6 + Math.random(),
          Ye = Ne ? .3 : Math.random() < .5 ? .16 : .24,
          te = Ne ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": Me,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${qe.toFixed(2)}rem`,
          "--length": `${ye.toFixed(2)}rem`,
          "--width": `${Ye}rem`,
          "--duration": `${Math.round(te)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function iN(ee) {
      let {
        zeta: Pe,
        period: Ne
      } = ee;
      const Me = 2 * Math.PI / Ne;
      return {
        w: Me,
        decay: Pe * Me / Math.sqrt(1 - Pe * Pe)
      }
    }
    let ON = !1;

    function cN() {
      if (ON) return;
      ON = !0;
      const ee = document.createElement("style");
      ee.textContent = function() {
        const ee = iN(GN),
          Pe = iN(rN),
          Ne = Pe => Math.exp(-ee.decay * Pe) * Math.sin(ee.w * Pe),
          Me = Ne(Math.atan(ee.w / ee.decay) / ee.w),
          qe = .25,
          ye = 2.15,
          Ye = Math.round(215),
          te = [];
        for (let le = 0; le <= Ye; le++) {
          const ee = le / Ye * ye;
          let se = Math.sin(Math.min(ee, qe) / qe * Math.PI / 2) ** 2,
            Qe = 0,
            xe = 1,
            Re = 1 - .2 * se,
            Le = 1;
          if (ee >= qe) {
            const Ye = ee - qe,
              te = Math.max(0, Ye - .05);
            se = Math.exp(-te / .05), Qe = Ne(te + GN.lead * (1 - Math.exp(-te / GN.rush))) / Me;
            const le = te - rN.delay,
              me = le <= 0 ? 0 : 1 - Math.exp(-Pe.decay * le) * (Math.cos(Pe.w * le) + Pe.decay / Pe.w * Math.sin(Pe.w * le)),
              he = Math.max(0, (ee - 1.77) / (ye - 1.77));
            xe = (1 + (rN.to - 1) * me) * (1 + .08 * he), Re = 1.1 + 1.5 * Math.exp(-Ye / .07) + .3 * Math.exp(-(((1e3 * Ye - BN) / 100) ** 2)) + .8 * he, Le = 1 - he ** 1.5
          }
          const me = .15 * se + TN * Qe,
            he = -.1 * se + oN * Qe,
            ue = 3 * se + gN * Qe;
          te.push(`${(le/Ye*100).toFixed(3)}% { opacity: ${Le.toFixed(3)}; transform: translate(${me.toFixed(3)}rem, ${he.toFixed(3)}rem) rotate(${ue.toFixed(2)}deg) scale(${xe.toFixed(3)}); filter: brightness(${Re.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${te.join(" ")} }`
      }(), document.head.append(ee)
    }
    const aN = "skyblockForgeView",
      bN = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class eM extends se {
      constructor(ee, Pe, Ne, qe, ye) {
        super(ee, Ne, qe), this.translate = Pe, this.requestForge = ye, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (ee, Pe) => {
          var Ne, Me;
          null !== this.forging || (null !== (Ne = this.owned[(0, UN.p)(Pe, ee)]) && void 0 !== Ne ? Ne : 0) <= 0 || (this.selected[ee] = this.selected[ee] === Pe ? null : Pe, this.status = null, null === (Me = this.onPartSelected) || void 0 === Me || Me.call(this), this.emit())
        }, this.forge = ee => {
          var Pe, Ne;
          const qe = this.selectedParts();
          if (null === qe || this.awaitingReply || null !== this.forging || !this.open) return;
          const ye = (0, UN.m)(qe);
          if (null === ye || ye.coalCost > this.coal) return;
          const Ye = this.preview(ye),
            te = null !== (Pe = null === (Ne = this.onForgeStarted) || void 0 === Ne ? void 0 : Ne.call(this, Ye.tier, Ye.named, ee)) && void 0 !== Pe ? Pe : () => {};
          if (this.dropArrival(), ee) {
            const ee = {
              id: ++this.forgeId,
              preview: Ye,
              timers: [],
              stopSounds: te,
              landed: !1,
              reply: null
            };
            ee.timers.push(setTimeout((() => {
              ee.landed = !0, null !== ee.reply && (this.apply(ee.reply), ee.reply = null, this.emit())
            }), wN), setTimeout((() => {
              this.finishForge(ee)
            }), EN)), this.forging = ee
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Me.e), this.emit(), this.requestForge(qe)
        }, this.snapshot = this.buildSnapshot()
      }
      qR(ee) {
        var Pe;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ee.forgeMessageKind) return this.dropForge(), this.apply(ee), this.status = null, this.show(), void(null === (Pe = this.onOpened) || void 0 === Pe || Pe.call(this));
        const Ne = this.forging;
        if (null !== Ne && null !== ee.forgeRefusalKey) this.dropForge();
        else if (null !== Ne && !Ne.landed) return void(Ne.reply = ee);
        this.apply(ee), this.emit()
      }
      apply(ee) {
        if (this.owned = ee.forgeOwnedParts, this.coal = ee.forgeCoalOwned, this.keepSelectionOwned("open" === ee.forgeMessageKind), null !== ee.forgeForgedSwordId) {
          var Pe;
          const Ne = (0, UN.m)(ee.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (Pe = null === Ne || void 0 === Ne ? void 0 : Ne.displayName) && void 0 !== Pe ? Pe : ""
            }
          }
        } else null !== ee.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: ee.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(ee) {
        this.translate = ee, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(ee) {
        var Pe;
        this.forging = null;
        const Ne = this.selectedParts(),
          Me = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: ee.id,
          sameSword: null !== Ne && (null === (Pe = (0, UN.m)(Ne)) || void 0 === Pe ? void 0 : Pe.displayName) === ee.preview.name,
          timer: Me
        }, this.emit()
      }
      dropForge() {
        const ee = this.forging;
        if (null !== ee) {
          this.forging = null;
          for (const Pe of ee.timers) clearTimeout(Pe);
          ee.stopSounds(), null !== ee.reply && this.apply(ee.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var ee, Pe, Ne;
        const Me = this.selectedParts(),
          qe = null === Me ? null : (0, UN.m)(Me),
          ye = null !== (ee = null === (Pe = this.forging) || void 0 === Pe ? void 0 : Pe.preview) && void 0 !== ee ? ee : null === qe ? null : this.preview(qe);
        return {
          enabled: this.received,
          open: this.open,
          slots: UN.k.map((ee => ({
            kind: ee,
            label: this.translate(bN[ee]),
            parts: this.partsFor(ee)
          }))),
          coalOwned: this.coal,
          preview: ye,
          unformedSword: UN.g[null !== (Ne = this.selected.Blade) && void 0 !== Ne ? Ne : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((ee => ee > 0)),
          canForge: null !== ye && !ye.coalShort && !this.awaitingReply && null === this.forging,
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
      preview(ee) {
        return {
          name: ee.displayName,
          lore: ee.lore,
          baseSword: ee.baseSword,
          enchantmentTier: ee.enchantmentTier,
          tier: Number(ee.enchantmentTier.slice(-1)),
          named: ee.named,
          stats: this.stats(ee),
          effects: ee.effects,
          coalCost: ee.coalCost,
          coalShort: null === this.forging && ee.coalCost > this.coal
        }
      }
      partsFor(ee) {
        const Pe = [];
        for (const Me of UN.e) {
          var Ne;
          const qe = (0, UN.p)(Me, ee),
            ye = null !== (Ne = this.owned[qe]) && void 0 !== Ne ? Ne : 0;
          ye > 0 && Pe.push({
            material: Me,
            itemName: qe,
            owned: ye,
            selected: this.selected[ee] === Me,
            placeholder: !1
          })
        }
        if (0 === Pe.length) {
          const Ne = UN.e[0];
          Pe.push({
            material: Ne,
            itemName: (0, UN.p)(Ne, ee),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return Pe
      }
      stats(ee) {
        const Pe = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${ee.powerMultiplier.toFixed(2)}`,
          better: ee.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${ee.damageMultiplier.toFixed(2)}`,
          better: ee.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/ee.cooldownMultiplier).toFixed(2)}`,
          better: ee.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${ee.knockbackMultiplier.toFixed(2)}`,
          better: ee.knockbackMultiplier > 1
        }];
        return ee.reachBonus > 0 && Pe.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${ee.reachBonus.toFixed(1)}`,
          better: !0
        }), ee.damageReduction > 0 && Pe.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*ee.damageReduction)}%`,
          better: !0
        }), Pe
      }
      selectedParts() {
        const {
          Blade: ee,
          Guard: Pe,
          Handle: Ne
        } = this.selected;
        return null === ee || null === Pe || null === Ne ? null : {
          blade: ee,
          guard: Pe,
          handle: Ne
        }
      }
      keepSelectionOwned(ee) {
        for (const Ne of UN.k) {
          var Pe;
          const Me = this.selected[Ne];
          if (null !== Me && (null !== (Pe = this.owned[(0, UN.p)(Me, Ne)]) && void 0 !== Pe ? Pe : 0) > 0) continue;
          if (!ee) {
            this.selected[Ne] = null;
            continue
          }
          const qe = [...UN.e].reverse().find((ee => {
            var Pe;
            return (null !== (Pe = this.owned[(0, UN.p)(ee, Ne)]) && void 0 !== Pe ? Pe : 0) > 0
          }));
          this.selected[Ne] = null !== qe && void 0 !== qe ? qe : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const PM = "skyblockSmugglerView",
      NM = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class MM extends se {
      constructor(ee, Pe, Ne, qe, ye) {
        super(ee, Ne, qe), this.translate = Pe, this.requestBuy = ye, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = ee => ee, this.onBought = null, this.buy = ee => {
          const Pe = this.deals[ee];
          void 0 !== Pe && !this.awaitingReply && this.open && !this.soldOut.has(ee) && this.canAfford(Pe) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Me.e), this.emit(), this.requestBuy(this.day, ee))
        }, this.snapshot = this.buildSnapshot()
      }
      qR(ee) {
        if (this.received = !0, this.day = ee.smugglerDay, this.deals = ee.smugglerDeals, this.rivets = ee.smugglerRivetsOwned, this.crests = ee.smugglerCrestsOwned, this.soldOut = new Set(ee.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + ee.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ee.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = ee.smugglerBoughtSlot, null !== ee.smugglerBoughtSlot) {
          var Pe, Ne;
          const Me = this.deals[ee.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === Me ? "" : this.dealName(Me),
              amount: String(null !== (Pe = null === Me || void 0 === Me ? void 0 : Me.smugglerDealAmount) && void 0 !== Pe ? Pe : 0)
            }
          }, this.boughtCount++, null === (Ne = this.onBought) || void 0 === Ne || Ne.call(this)
        } else null !== ee.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: ee.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(ee, Pe, Ne) {
        this.translate = ee, void 0 !== Ne && (this.itemName = Ne), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(ee) {
        if (null !== ee.smugglerDealUniqueName) return ee.smugglerDealUniqueName;
        const Pe = NM[ee.smugglerDealItem];
        return void 0 === Pe ? this.itemName(ee.smugglerDealItem) : this.translate(Pe)
      }
      canAfford(ee) {
        return ee.smugglerDealRivets <= this.rivets && ee.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((ee, Pe) => ({
            slot: Pe,
            itemName: ee.smugglerDealItem,
            displayName: this.dealName(ee),
            enchantmentTier: ee.smugglerDealEnchantmentTier,
            amount: ee.smugglerDealAmount,
            rivets: ee.smugglerDealRivets,
            crests: ee.smugglerDealCrests,
            soldOut: this.soldOut.has(Pe),
            justBought: this.boughtSlot === Pe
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
    const qM = "skyblockPassageView",
      yM = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function YM(ee, Pe) {
      return ee(yM[Pe])
    }

    function tM(ee, Pe, Ne, Me) {
      const qe = Math.ceil((Ne - Me) / 864e5),
        ye = YM(ee, Pe);
      return qe > 1 ? ee("skyblockGame:passageNextDays", {
        phase: ye,
        days: String(qe)
      }) : ee("skyblockGame:passageNextSoon", {
        phase: ye
      })
    }
    class lM extends se {
      constructor(ee, Pe, Ne, Me) {
        let qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(ee, Ne, Me), this.translate = Pe, this.now = qe, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = ee => ee, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      qR(ee) {
        this.message = ee, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(ee, Pe, Ne) {
        this.translate = ee, void 0 !== Ne && (this.itemName = Ne), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(ee) {
        return {
          itemName: ee.passageFish,
          displayName: this.itemName(ee.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(ee.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const ee = this.message;
        return null === ee ? {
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
          phase: ee.passagePhase,
          phaseName: YM(this.translate, ee.passagePhase),
          visitors: ee.passageVisitors.map((ee => this.describe(ee))),
          resting: this.describe(ee.passageResting),
          nextPhase: ee.passageNextPhase,
          next: tM(this.translate, ee.passageNextPhase, ee.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const sM = "skyblockKeepersChairView";
    class QM extends se {
      constructor(ee, Pe, Ne, qe, ye) {
        let Ye = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(ee, Ne, qe), this.translate = Pe, this.requestAim = ye, this.now = Ye, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = ee => ee, this.aim = ee => {
          !this.awaitingReply && this.open && this.atChair && ee !== this.favoured && (null === ee || this.islands.some((Pe => Pe.keepersChairIslandId === ee && Pe.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Me.e), this.emit(), this.requestAim(ee))
        }, this.snapshot = this.buildSnapshot()
      }
      qR(ee) {
        var Pe, Ne;
        this.received = !0;
        const Me = this.favoured,
          qe = this.atChair;
        var ye;
        return this.islands = ee.keepersChairIslands, this.favoured = ee.keepersChairFavoured, this.passage = null !== (Pe = ee.keepersChairPassage) && void 0 !== Pe ? Pe : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (Ne = ee.keepersChairAtChair) || void 0 === Ne || Ne, "place" === ee.keepersChairMessageKind ? (!qe && this.atChair && "refused" === (null === (ye = this.status) || void 0 === ye ? void 0 : ye.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ee.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== ee.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: ee.keepersChairRefusalKey,
          island: null
        } : this.favoured !== Me && (this.status = null === this.favoured ? {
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
      receivePassage(ee) {
        this.received && (this.passage = ee, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(ee, Pe, Ne) {
        this.translate = ee, void 0 !== Ne && (this.itemName = Ne), this.emit()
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
      islandName(ee) {
        const Pe = this.islands.find((Pe => Pe.keepersChairIslandId === ee));
        return void 0 === Pe ? ee : this.translate(Pe.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const ee = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          Pe = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((ee => {
            const Pe = ee.keepersChairFeaturedFish;
            return {
              id: ee.keepersChairIslandId,
              name: this.translate(ee.keepersChairIslandNameKey),
              relit: ee.keepersChairIslandRelit,
              featuredFish: null === Pe ? null : {
                itemName: Pe,
                displayName: this.itemName(Pe)
              },
              favoured: ee.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === ee ? null : {
            tone: ee.tone,
            text: this.translate(ee.key, null === ee.island ? void 0 : {
              island: this.islandName(ee.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === Pe ? null : {
            phase: Pe.keepersChairPassagePhase,
            phaseName: YM(this.translate, Pe.keepersChairPassagePhase),
            nextPhase: Pe.keepersChairPassageNextPhase,
            next: tM(this.translate, Pe.keepersChairPassageNextPhase, Pe.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const xM = "skyblockReachLogView",
      RM = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      LM = "Caught Fish",
      mM = [1, 2, 4];

    function hM(ee, Pe) {
      return ee.map((ee => ({
        ...ee,
        reachLogPageFish: ee.reachLogPageFish.map((ee => ({
          ...ee,
          reachLogFishFresh: Pe(ee)
        })))
      })))
    }
    class uM extends se {
      constructor(ee, Pe, Ne, qe, ye) {
        super(ee, Ne, qe), this.translate = Pe, this.requestOpen = ye, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = ee => ee, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Me.e), this.emit(), this.requestOpen()))
        }, this.selectPage = ee => {
          this.pages.some((Pe => Pe.reachLogIslandId === ee)) && (this.selected = ee, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      qR(ee) {
        if (this.received = !0, "status" === ee.reachLogMessageKind) return !0 === ee.reachLogNews && this.markNews(), this.serverFresh = ee.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const Pe = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== ee.reachLogMessageKind)
          if (this.pageViews = null, this.pages = hM(ee.reachLogPages, (ee => ee.reachLogFishFresh || this.heldFresh.has(ee.reachLogFishItem))), this.letGoShown = ee.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, Pe) this.showPages();
          else {
            for (const ee of this.pages)
              for (const Pe of ee.reachLogPageFish) Pe.reachLogFishFresh && this.heldFresh.add(Pe.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(ee, Pe, Ne) {
        this.translate = ee, this.pageViews = null, void 0 !== Ne && (this.itemName = Ne), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = hM(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var ee, Pe, Ne, Me;
        const qe = this.pages.find((ee => ee.reachLogPageFish.some((ee => ee.reachLogFishFresh))));
        if (void 0 !== qe) return qe.reachLogIslandId;
        if (null !== this.selected && this.pages.some((ee => ee.reachLogIslandId === this.selected))) return this.selected;
        return null !== (ee = null !== (Pe = null === (Ne = this.pages.filter((ee => ee.reachLogIslandAwake)).at(-1)) || void 0 === Ne ? void 0 : Ne.reachLogIslandId) && void 0 !== Pe ? Pe : null === (Me = this.pages[0]) || void 0 === Me ? void 0 : Me.reachLogIslandId) && void 0 !== ee ? ee : null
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
        return this.pages.map((ee => {
          var Pe;
          return {
            id: ee.reachLogIslandId,
            name: this.translate(ee.reachLogIslandNameKey),
            awake: ee.reachLogIslandAwake,
            gold: ee.reachLogPageGold,
            caught: ee.reachLogPageFish.filter((ee => ee.reachLogFishCaught && !ee.reachLogFishVisitor)).length,
            total: ee.reachLogPageFish.filter((ee => !ee.reachLogFishVisitor)).length,
            fish: ee.reachLogPageFish.map((ee => {
              const Pe = ee.reachLogFishBestKg;
              return {
                itemName: ee.reachLogFishItem,
                name: ee.reachLogFishCaught ? this.itemName(ee.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: ee.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / ee.reachLogFishChance))
                }),
                best: ee.reachLogFishCaught ? null === Pe ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: Pe.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: ee.reachLogFishMarks,
                ribbons: mM.map((Pe => 0 !== (ee.reachLogFishRibbons & Pe))),
                glimmer: 0 !== (8 & ee.reachLogFishRibbons),
                halo: 0 !== (32 & ee.reachLogFishRibbons),
                fresh: ee.reachLogFishFresh,
                visitor: ee.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (Pe = ee.reachLogPageReturner) && void 0 !== Pe ? Pe : null)
          }
        }))
      }
      buildReturner(ee) {
        return null === ee ? null : {
          itemName: ee.reachLogReturnerFishItem,
          line: this.translate(ee.reachLogReturnerLineKey, {
            name: this.translate(ee.reachLogReturnerNameKey),
            trinket: this.translate(ee.reachLogReturnerTrinketKey)
          }),
          back: ee.reachLogReturnerBack
        }
      }
      receivePassagePhase(ee) {
        null !== this.passagePhase && this.passagePhase !== ee && (this.pagesCurrent = !1), this.passagePhase = ee
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const HM = "skyblockLampLightView";
    class XM {
      constructor(ee, Pe, Ne) {
        this.Dx = ee, this.translate = Pe, this.requestCommand = Ne, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.DL = !1, this.getSnapshot = () => this.snapshot, this.setRelease = ee => {
          ee ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = ee => {
          this.send("buy", ee)
        }, this.socket = ee => {
          this.send("socket", null !== ee && void 0 !== ee ? ee : Ae)
        }, this.wearTint = ee => {
          this.send("tint", null !== ee && void 0 !== ee ? ee : Ae)
        }, this.setSituation = ee => {
          this.situation = ee, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      qR(ee) {
        if (this.message = ee, null !== ee.lampLightShop && (this.shop = ee.lampLightShop), "open" === ee.lampLightKind && (this.refusalKey = null), "reply" === ee.lampLightKind) {
          var Pe, Ne;
          const ye = ee.lampLightReplyTag,
            Ye = null !== ye && ye === (null === (Pe = this.pendingOff) || void 0 === Pe ? void 0 : Pe.tag);
          var Me, qe;
          if (Ye ? this.settleOff() : null !== ye && ye === (null === (Ne = this.pending) || void 0 === Ne ? void 0 : Ne.tag) && this.settleReply(), this.refusalKey = ee.lampLightRefusalKey, null !== ee.lampLightBought && !Ye) this.sparkle = {
            id: ee.lampLightBought,
            count: (null !== (Me = null === (qe = this.sparkle) || void 0 === qe ? void 0 : qe.count) && void 0 !== Me ? Me : 0) + 1
          }
        }
        ee.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === ee.lampLightKind && (this.lastGained = ee.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(ee) {
        ee !== this.atChair && (this.atChair = ee, ee && (this.refusalKey = null), this.emit())
      }
      setTranslator(ee, Pe) {
        this.translate = ee, this.locale = null !== Pe && void 0 !== Pe ? Pe : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.DL = !0
      }
      send(ee, Pe) {
        var Ne;
        null === this.pending && "ready" === (null === (Ne = this.message) || void 0 === Ne ? void 0 : Ne.lampLightStatus) && this.atChair && (this.pending = this.request(ee, Pe, (() => {
          this.pending = null
        })), this.emit())
      }
      request(ee, Pe, Ne) {
        const qe = ++this.lastTag,
          ye = setTimeout((() => {
            Ne(), this.emit()
          }), Me.e);
        return this.requestCommand({
          lampLightVerb: ee,
          lampLightChoice: Pe,
          lampLightCommandTag: qe
        }), {
          tag: qe,
          timeout: ye
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.DL || (this.snapshot = this.buildSnapshot(), this.Dx(this.snapshot))
      }
      formatLight(ee) {
        return Math.floor(ee).toLocaleString(this.locale)
      }
      formatPercent(ee) {
        const Pe = 100 * ee;
        return Pe >= 10 ? Math.round(Pe).toLocaleString(this.locale) : Pe.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(ee, Pe) {
        if ("bite" === ee) return this.translate("skyblockGame:lampLightBite", {
          seconds: (Pe.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === ee) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(Pe.lampLightRareChance)
        });
        if ("notice" === ee) return null === Pe.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(Pe.lampLightNoticeChance)
        });
        const Ne = "meter" === ee ? Pe.lampLightMeterCatches : Pe.lampLightBloomCatches;
        return null === Ne ? null : this.translate("meter" === ee ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(Ne))
        })
      }
      oddsLines(ee, Pe) {
        const Ne = (ee, Pe) => {
            var Ne;
            return null !== (Ne = {
              bite: Pe.lampLightBiteMs,
              rare: Pe.lampLightRareChance,
              meter: Pe.lampLightMeterCatches,
              bloom: Pe.lampLightBloomCatches,
              notice: Pe.lampLightNoticeChance
            } [ee]) && void 0 !== Ne ? Ne : 0
          },
          Me = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          qe = [];
        for (const ye of ["bite", "rare", "meter", "bloom", "notice"]) {
          const Ye = this.formatOdds(ye, ee),
            te = this.formatOdds(ye, Pe);
          if (null === Ye || null === te || "bite" !== ye && "rare" !== ye && Ye === te) continue;
          const le = Ne(ye, Pe) - Ne(ye, ee),
            se = Me[ye] ? le < 0 : le > 0;
          qe.push({
            label: ye,
            before: Ye,
            after: te,
            tone: Ye === te ? "same" : se ? "better" : "worse"
          })
        }
        return qe
      }
      charmView(ee, Pe, Ne) {
        const Me = ee.lampLightCharmId.charAt(0).toUpperCase() + ee.lampLightCharmId.slice(1),
          qe = "bloom" === this.situation;
        return {
          id: ee.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${Me}`),
          effect: this.translate(`skyblockGame:lampLightCharm${Me}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(ee.lampLightCharmCost)
          }),
          owned: ee.lampLightCharmOwned,
          affordable: Ne >= ee.lampLightCharmCost,
          socketed: Pe.lampLightSocketed === ee.lampLightCharmId,
          lines: this.oddsLines(qe ? Pe.lampLightBareBloom : Pe.lampLightBareOpen, qe ? ee.lampLightCharmBloom : ee.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var ee, Pe, Ne, Me;
        const qe = this.message,
          ye = "ready" === (null === qe || void 0 === qe ? void 0 : qe.lampLightStatus) ? this.shop : null,
          Ye = null !== (ee = null === qe || void 0 === qe ? void 0 : qe.lampLightBalance) && void 0 !== ee ? ee : 0,
          te = this.atChair,
          le = "loading" === (null === qe || void 0 === qe ? void 0 : qe.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === qe || void 0 === qe ? void 0 : qe.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          se = "ready" !== (null === qe || void 0 === qe ? void 0 : qe.lampLightStatus) || te ? null !== (Pe = this.refusalKey) && void 0 !== Pe ? Pe : le : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== qe && "locked" !== qe.lampLightStatus,
          status: null !== (Ne = null === qe || void 0 === qe ? void 0 : qe.lampLightStatus) && void 0 !== Ne ? Ne : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(Ye)
          }),
          releasing: null !== (Me = null === qe || void 0 === qe ? void 0 : qe.lampLightReleasing) && void 0 !== Me && Me,
          gained: null === qe || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === qe || void 0 === qe ? void 0 : qe.lampLightStatus) && te && null === this.pending,
          situation: this.situation,
          shop: null === ye ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: ye.lampLightOddsRod,
              island: this.translate(ye.lampLightIslandNameKey)
            }),
            heldRod: null !== ye.lampLightHeldRod,
            charms: ye.lampLightCharms.map((ee => this.charmView(ee, ye, Ye))),
            tints: ye.lampLightTints.map((ee => {
              const Pe = ee.lampLightTintId,
                [Ne, Me, qe] = ee.lampLightTintColour;
              return {
                id: Pe,
                name: this.translate(`skyblockGame:lampLightTint${Pe.charAt(0).toUpperCase()}${Pe.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(ee.lampLightTintCost)
                }),
                owned: ee.lampLightTintOwned,
                affordable: Ye >= ee.lampLightTintCost,
                wearing: ye.lampLightTint === Pe,
                colour: `rgb(${Ne}, ${Me}, ${qe})`
              }
            })),
            wearingIslandColours: null === ye.lampLightTint
          },
          notice: null === se ? null : this.translate(se),
          sparkle: this.sparkle
        }
      }
    }
    const dM = "skyblockMagmawardView";
    class VM {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Dx = ee, this.now = Pe, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = ge.map((() => 0)), this.wornAt = ge.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      qR(ee) {
        var Pe, Ne;
        const Me = ge.map(((Pe, Ne) => !0 === ee.magmawardPiecesWorn[Ne]));
        if (!Me.includes(!0)) return this.snapshot = null, void this.Dx(null);
        const qe = this.now(),
          ye = this.snapshot;
        null === ye && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const Ye = ee.magmawardFuelCarried,
          te = !Me.includes(!1);
        let le = null !== (Pe = null === ye || void 0 === ye ? void 0 : ye.pulse) && void 0 !== Pe ? Pe : null,
          se = null !== (Ne = null === ye || void 0 === ye ? void 0 : ye.flare) && void 0 !== Ne ? Ne : null;
        ee.magmawardFuelBurned ? (le = "burn", se = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = qe, this.flareAt = qe) : null !== ye && Ye > ye.fuel && (le = "gain", this.pulseToken++, this.pulseAt = qe), te && null !== ye && !ye.fullSet && (se = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = qe, this.setLitAt = qe);
        const Qe = ge.map(((ee, Pe) => (Me[Pe] && null !== ye && !ye.pieces[Pe].worn && (this.wornTokens[Pe]++, this.wornAt[Pe] = qe), {
          itemName: ee,
          worn: Me[Pe],
          wornToken: this.wornTokens[Pe],
          justWorn: Me[Pe] && this.isPlaying(this.wornAt[Pe], qe)
        })));
        this.snapshot = {
          pieces: Qe,
          wornCount: Me.filter(Boolean).length,
          fullSet: te,
          fuel: Ye,
          fuelState: Ye <= 0 ? "empty" : Ye <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, qe) ? le : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, qe) ? se : null,
          flareToken: this.flareToken,
          setLit: te && this.isPlaying(this.setLitAt, qe),
          setLitToken: this.setLitToken
        }, this.Dx(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Dx(null)
      }
      isPlaying(ee, Pe) {
        return Pe - ee < 1200
      }
    }
    const FM = "skyblockGlowtideView";
    class SM {
      constructor(ee) {
        this.Dx = ee, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = ee => {
          this.arrow = ee, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      qR(ee) {
        this.bloom = ee.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.Dx(null))
      }
      afterRender(ee, Pe) {
        const Ne = this.bloom;
        if (null === Ne || null === ee) return;
        const Me = Ne.glowtideBloomX - ee[0],
          qe = Ne.glowtideBloomZ - ee[2],
          ye = Math.hypot(Me, qe),
          Ye = this.snapshot,
          te = null !== Ye && void 0 !== Ye && Ye.inRange ? 1 : 0,
          le = ye <= 12.5 + te && ee[1] - Ne.glowtideBloomY <= 10 + te;
        !le || null !== Ye && void 0 !== Ye && Ye.inRange || this.inRangeToken++;
        const se = {
          colour: Ne.glowtideBloomColour,
          inRange: le,
          distance: Math.round(ye),
          inRangeToken: this.inRangeToken
        };
        (null === Ye || se.colour !== Ye.colour || se.inRange !== Ye.inRange || !le && se.distance !== Ye.distance) && (this.snapshot = se, this.Dx(se));
        const Qe = Re.c.computeShortestRotation(Pe, (0, Re.yb)([Me, 0, qe]));
        null === this.arrow || Math.abs(Qe - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${Qe}rad)`, this.arrowTurn = Qe)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.Dx(null)
      }
    }
    const ZM = "skyblockGlowMeterView";
    class jM {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Dx = ee, this.now = Pe, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      qR(ee) {
        const Pe = this.now(),
          {
            glowMeterFill: Ne,
            glowMeterCapacity: Me
          } = ee,
          qe = Ne >= Me,
          ye = this.snapshot;
        null !== ye && (qe && !ye.full && (this.fullToken++, this.fullAt = Pe), ye.full && !qe ? (this.burstToken++, this.burstAt = Pe) : Ne > ye.fill && (this.gainToken++, this.gainAt = Pe)), this.snapshot = {
          fill: Ne,
          capacity: Me,
          ratio: Math.min(1, Math.max(0, Ne / Me)),
          full: qe,
          rares: ee.glowMeterRares,
          ready: qe && this.isPlaying(this.fullAt, Pe),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, Pe),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, Pe),
          gainToken: this.gainToken
        }, this.Dx(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Dx(null)
      }
      isPlaying(ee, Pe) {
        return Pe - ee < 2e3
      }
    }
    const KM = "skyblockHushWaitView";
    class zM {
      constructor(ee) {
        this.Dx = ee, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      qR(ee) {
        let {
          hushWaitMs: Pe,
          hushWaitTotalMs: Ne,
          hushWaitLines: Me
        } = ee;
        if (this.clearTimers(), this.token++, 0 === Me.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (Pe <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: Me[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const qe = Math.max(null !== Ne && void 0 !== Ne ? Ne : Pe, Pe),
          ye = qe - Pe,
          Ye = ee => qe * ee / Me.length,
          te = ee => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: qe,
              elapsedMs: ye,
              line: Me[ee],
              lineIndex: ee
            })
          };
        let le = 0;
        for (; le + 1 < Me.length && Ye(le + 1) <= ye;) le++;
        te(le);
        for (let se = le + 1; se < Me.length; se++) this.later(Ye(se) - ye, (() => {
          te(se)
        }));
        this.later(Pe, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(ee) {
        this.snapshot = ee, this.Dx(ee)
      }
      later(ee, Pe) {
        this.timers.push(setTimeout(Pe, ee))
      }
      clearTimers() {
        for (const ee of this.timers) clearTimeout(ee);
        this.timers = []
      }
    }
    const WM = "skyblockTideChartsView",
      kM = 36e5,
      DM = 864e5;

    function JM(ee, Pe, Ne) {
      const [Me, qe, ye, Ye] = ee.tideChartArea, te = Math.floor(Pe), le = Math.floor(Ne);
      return te >= Me && te <= ye && le >= qe && le <= Ye
    }

    function vM(ee, Pe, Ne) {
      const [Me, qe, ye, Ye] = ee.tideChartWater;
      return function(ee, Pe, Ne, Me, qe, ye) {
        const Ye = 4 - Ge(Math.floor(qe) - (ee - Ne), Ne);
        return 5 * Ge(Math.floor(ye) - (Pe - Me), Me) + Ye
      }(Me, qe, ye, Ye, Pe, Ne)
    }

    function pM(ee, Pe, Ne) {
      const Me = ee.tideCharts;
      for (let qe = 0; qe < Me.length; qe++)
        if (JM(Me[qe], Pe, Ne)) return Me[qe];
      return null
    }

    function AM(ee, Pe, Ne) {
      const Me = Math.max(0, Pe - Ne);
      return Me > DM ? ee("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(Me / DM))
      }) : Me > kM ? ee("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(Me / kM))
      }) : ee("skyblockGame:tideChartsTurnSoon")
    }
    class nM extends se {
      constructor(ee, Pe, Ne, Me) {
        let qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(ee, Ne, Me), this.translate = Pe, this.now = qe, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.JL = ee => {
          this.picked = ee, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      qR(ee) {
        const Pe = this.message;
        if (null !== Pe)
          for (const Me of ee.tideCharts) {
            var Ne;
            const ee = Pe.tideCharts.find((ee => ee.tideChartIsland === Me.tideChartIsland)),
              qe = Me.tideChartLit & ~(null !== (Ne = null === ee || void 0 === ee ? void 0 : ee.tideChartLit) && void 0 !== Ne ? Ne : 0);
            void 0 !== ee && 0 !== qe && (this.pulse = {
              island: Me.tideChartIsland,
              cells: qe,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = ee, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(ee, Pe) {
        var Ne;
        const Me = null === this.message || Number.isNaN(ee) ? null : pM(this.message, ee, Pe),
          qe = null !== (Ne = null === Me || void 0 === Me ? void 0 : Me.tideChartIsland) && void 0 !== Ne ? Ne : null,
          ye = null === Me ? -1 : function(ee, Pe, Ne) {
            const [Me, qe, ye, Ye] = ee.tideChartWater;
            return function(ee, Pe, Ne, Me, qe, ye, Ye) {
              return ((qe - ee) / (Ne + Ye)) ** 2 + ((ye - Pe) / (Me + Ye)) ** 2 <= 1
            }(Me, qe, ye, Ye, Pe, Ne, 2) ? vM(ee, Pe, Ne) : -1
          }(Me, ee, Pe);
        return (qe !== this.hereIsland || ye !== this.hereCell) && (this.hereIsland = qe, this.hereCell = ye, null !== qe && (this.lastIsland = qe), !0)
      }
      afterRender(ee) {
        if (null === this.message) return;
        this.lastX = null === ee ? Number.NaN : ee[0], this.lastZ = null === ee ? Number.NaN : ee[2];
        const Pe = this.locate(this.lastX, this.lastZ),
          Ne = this.expirePulses();
        (Pe || Ne || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const ee = this.now();
        return !(!this.open || ee - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = ee, AM(this.translate, this.message.tideChartTurnsInMs, ee - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(ee, Pe) {
        const Ne = null === this.message ? null : pM(this.message, ee, Pe);
        if (null === Ne) return;
        const Me = vM(Ne, ee, Pe);
        0 === (Ne.tideChartPreBlank & 1 << Me) && (this.cast = {
          island: Ne.tideChartIsland,
          cell: Me,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const ee = this.now();
        let Pe = !1;
        return 0 !== this.pulse.cells && ee - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, Pe = !0), null !== this.cast && ee - this.cast.atMs >= 1500 && (this.cast = null, Pe = !0), Pe
      }
      setTranslator(ee) {
        this.translate = ee, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(ee, Pe) {
        var Ne;
        return null !== (Ne = ee.tideCharts.find((ee => ee.tideChartIsland === Pe))) && void 0 !== Ne ? Ne : null
      }
      describe(ee) {
        var Pe, Ne, Me;
        const qe = ee.tideChartIsland,
          ye = [];
        for (let Le = 0; Le < 25; Le++) {
          const Pe = 1 << Le;
          0 !== (ee.tideChartLit & Pe) ? ye.push("lit") : 0 !== (ee.tideChartClear & Pe) ? ye.push("clear") : 0 !== (ee.tideChartPreBlank & Pe) ? ye.push("shore") : ye.push("water")
        }
        const Ye = function(ee) {
            let Pe = 0;
            for (let Ne = ee >>> 0; 0 !== Ne; Ne &= Ne - 1) Pe++;
            return Pe
          }(ee.tideChartLit),
          te = ee.tideChartInkCount,
          le = this.translate(ee.tideChartIslandNameKey),
          se = this.translate("skyblockGame:tideChartsLit", {
            lit: String(Ye),
            ink: String(te)
          }),
          Qe = null === ee.tideChartPictureNameKey ? null : this.translate(ee.tideChartPictureNameKey),
          xe = this.hereIsland === qe && -1 !== this.hereCell ? this.hereCell : null,
          Re = [`${le}: ${se}.`];
        if (null !== Qe && Re.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: Qe
          })), null !== xe) {
          const ee = Math.floor(xe / 5) + 1,
            Pe = xe % 5 + 1;
          Re.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(ee),
            column: String(Pe)
          }))
        }
        return {
          island: qe,
          islandName: le,
          cells: ye,
          hereCell: xe,
          lit: Ye,
          ink: te,
          litText: se,
          pictureName: Qe,
          gridLabel: Re.join(" "),
          pulseCells: this.pulse.island === qe ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (Pe = this.cast) || void 0 === Pe ? void 0 : Pe.island) === qe ? this.cast.cell : null,
          castToken: null !== (Ne = null === (Me = this.cast) || void 0 === Me ? void 0 : Me.token) && void 0 !== Ne ? Ne : 0
        }
      }
      buildSnapshot() {
        var ee, Pe, Ne;
        const Me = this.message;
        if (null === Me || 0 === Me.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const qe = this.findChart(Me, this.hereIsland),
          ye = null !== (ee = null !== (Pe = null !== (Ne = this.findChart(Me, this.open ? this.picked : null)) && void 0 !== Ne ? Ne : qe) && void 0 !== Pe ? Pe : this.findChart(Me, this.lastIsland)) && void 0 !== ee ? ee : Me.tideCharts[0],
          Ye = null === qe ? null : this.describe(qe);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: Ye,
          card: ye === qe ? Ye : this.describe(ye),
          turnsText: AM(this.translate, Me.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(Me.tideChartBookCount)
          }),
          tabs: Me.tideCharts.map((ee => ({
            island: ee.tideChartIsland,
            name: this.translate(ee.tideChartIslandNameKey),
            selected: ee.tideChartIsland === ye.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const UM = "skyblockRegularsView",
      wM = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      EM = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function TM(ee, Pe) {
      return "given" === ee ? Pe.given : "owed" === ee ? Pe.owed : Pe.goal
    }
    class oM extends se {
      constructor(ee, Pe, Ne, Me) {
        super(ee, Ne, Me), this.translate = Pe, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = ee => ee, this.openIsland = ee => {
          this.selected = ee, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = ee => {
          this.selected = ee, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      qR(ee) {
        this.message = ee, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const ee = this.openedFromReachLog;
        return this.openedFromReachLog = !1, ee
      }
      setTranslator(ee, Pe, Ne) {
        this.translate = ee, void 0 !== Ne && (this.itemName = Ne), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(ee, Pe, Ne) {
        return {
          text: this.translate(TM(ee, Pe), Ne),
          given: "given" === ee
        }
      }
      describeRegular(ee, Pe) {
        const Ne = this.translate,
          Me = null !== ee.regularKg,
          qe = ee.regularMeetings,
          ye = Me ? 0 === qe ? Ne("skyblockGame:regularsNotMet") : 1 === qe ? Ne("skyblockGame:regularsMeetingsOne") : Ne("skyblockGame:regularsMeetings", {
            count: qe
          }) : "";
        return {
          id: ee.regularId,
          name: Ne(ee.regularNameKey),
          line: Ne(ee.regularLineKey),
          itemName: ee.regularFishItem,
          fishName: this.itemName(ee.regularFishItem),
          tagged: Me,
          size: null === ee.regularKg ? Ne("skyblockGame:regularsNotTagged") : Ne("skyblockGame:regularsSize", {
            kg: ee.regularKg.toFixed(1)
          }),
          meetings: ye,
          chance: Ne("skyblockGame:regularsChance", {
            count: ee.regularOneInCasts
          }),
          resting: ee.regularRestingToday,
          gifts: [{
            text: Ne("skyblockGame:regularsGiftFlare"),
            given: qe >= 3
          }, this.describeGift(ee.regularTintGift, wM, {
            tint: Ne(ee.regularTintNameKey)
          })],
          history: [...ee.regularHistory].reverse().map((ee => {
            const Me = ee.regularMeetingKg.toFixed(1),
              qe = Pe - ee.regularMeetingDay;
            return qe <= 0 ? Ne("skyblockGame:regularsToday", {
              kg: Me
            }) : Ne("skyblockGame:regularsDaysAgo", {
              days: qe,
              kg: Me
            })
          }))
        }
      }
      describeIsland(ee, Pe) {
        return {
          id: ee.regularsIslandId,
          name: this.translate(ee.regularsIslandNameKey),
          charm: this.describeGift(ee.regularsCharmGift, EM, {
            charm: this.translate(ee.regularsCharmNameKey)
          }),
          regulars: ee.regularsList.map((ee => this.describeRegular(ee, Pe)))
        }
      }
      buildSnapshot() {
        var ee, Pe, Ne, Me;
        const qe = this.message;
        if (null === qe) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const ye = qe.regularsIslands.map((ee => this.describeIsland(ee, qe.regularsToday))),
          Ye = null !== (ee = null !== (Pe = null === (Ne = ye.find((ee => ee.id === this.selected))) || void 0 === Ne ? void 0 : Ne.id) && void 0 !== Pe ? Pe : null === (Me = ye[0]) || void 0 === Me ? void 0 : Me.id) && void 0 !== ee ? ee : "";
        return {
          enabled: !0,
          open: this.open,
          selected: Ye,
          islands: ye
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const gM = "skyblockHiddenWatersView";
    class GM {
      constructor(ee) {
        this.Dx = ee, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      qR(ee) {
        this.snapshot = function(ee) {
          const [Pe, Ne] = ee.hiddenWatersMapSize, Me = (ee, Me) => ({
            left: 1 - ee / Pe,
            top: Me / Ne
          }), qe = new Map;
          for (const [Ye, te] of ee.hiddenWatersGlimpses) {
            var ye;
            const ee = null !== (ye = qe.get(Ye)) && void 0 !== ye ? ye : [];
            ee.push(te), qe.set(Ye, ee)
          }
          return {
            found: ee.hiddenWatersFound,
            total: ee.hiddenWatersTotal,
            aspect: Ne / Pe,
            pins: ee.hiddenWatersPins.map((ee => {
              let [Pe, Ne] = ee;
              return Me(Pe, Ne)
            })),
            islands: ee.hiddenWatersIslands.map((ee => {
              let [qe, ye, Ye, te] = ee;
              const {
                left: le,
                top: se
              } = Me(Ye + 1, ye);
              return {
                left: le,
                top: se,
                width: (Ye + 1 - qe) / Pe,
                height: (te + 1 - ye) / Ne
              }
            })),
            glimpses: qe
          }
        }(ee), this.Dx(this.snapshot)
      }
    }
    const rM = "skyblockDialogueView";
    class BM extends se {
      constructor(ee, Pe, Ne, Me, qe) {
        super(ee, Ne, Me), this.translate = Pe, this.requestDialogue = qe, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = ee => {
          this.selection = {
            kind: "quest",
            questId: ee
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = ee => {
          this.selection = {
            kind: "character",
            npcId: ee
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      qR(ee) {
        this.received = !0, this.scripts = ee.questDialogueScripts, this.speakers = new Map(ee.questDialogueSpeakers.map((ee => [ee.dialogueSpeakerId, ee]))), this.emit()
      }
      setTranslator(ee) {
        this.translate = ee, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var ee;
        const Pe = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...Pe,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const Ne = this.selection;
        if ("quest" === Ne.kind) {
          const ee = this.scripts.find((ee => ee.dialogueQuestId === Ne.questId));
          return {
            ...Pe,
            characters: [],
            questFocus: Ne.questId,
            conversations: ee ? [this.conversation(ee)] : []
          }
        }
        const Me = [];
        for (let ye = this.scripts.length - 1; ye >= 0; ye--) {
          const ee = this.scripts[ye].dialogueLines;
          for (let Pe = ee.length - 1; Pe >= 0; Pe--) Me.includes(ee[Pe].dialogueSpeakerId) || Me.push(ee[Pe].dialogueSpeakerId)
        }
        const qe = null !== Ne.npcId && Me.includes(Ne.npcId) ? Ne.npcId : null !== (ee = Me[0]) && void 0 !== ee ? ee : null;
        return {
          ...Pe,
          characters: Me.map((ee => {
            var Pe, Ne;
            return {
              id: ee,
              styling: null !== (Pe = null === (Ne = this.speakers.get(ee)) || void 0 === Ne ? void 0 : Ne.dialogueSpeakerStyling) && void 0 !== Pe ? Pe : ee,
              selected: ee === qe
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((ee => ee.dialogueLines.some((ee => ee.dialogueSpeakerId === qe)))).map((ee => this.conversation(ee))).reverse()
        }
      }
      conversation(ee) {
        let Pe = null;
        return {
          questId: ee.dialogueQuestId,
          questName: this.translate(ee.dialogueQuestNameKey),
          completed: ee.dialogueQuestCompleted,
          lines: ee.dialogueLines.map(((ee, Ne) => {
            var Me;
            const qe = ee.dialogueSpeakerId === Pe || null === (Me = this.speakers.get(ee.dialogueSpeakerId)) || void 0 === Me ? void 0 : Me.dialogueSpeakerStyling;
            return Pe = ee.dialogueSpeakerId, {
              key: Ne,
              display: {
                line: {
                  translationKey: ee.dialogueLineKey,
                  params: this.params(ee.dialogueLineParams)
                },
                speakerName: qe,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(ee) {
        if (void 0 !== ee) return Object.fromEntries(Object.entries(ee).map((ee => {
          let [Pe, Ne] = ee;
          return [Pe, "string" === typeof Ne ? Ne : this.translate(Ne.translationKey)]
        })))
      }
    }
    var CM = Ne(738),
      fM = Ne(1609),
      IM = Ne(99);
    const iM = "skyblockAutographsView";

    function OM(ee) {
      const Pe = CM.g[ee];
      return {
        label: Pe.chatTag.map((ee => ee.str)).join(""),
        icon: Pe.icon,
        colour: Pe.mainRGB
      }
    }
    class cM extends se {
      constructor(ee) {
        let Pe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = Pe, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      qR(ee) {
        this.signatures = ee.autographSignatures, ee.autographOpen ? this.show() : this.emit()
      }
      setTranslator(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = Pe, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var ee;
        const Pe = null !== (ee = this.signatures) && void 0 !== ee ? ee : [],
          Ne = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          Me = [...Pe].sort(((ee, Pe) => Number(null !== Pe.autographRank) - Number(null !== ee.autographRank) || Pe.autographSignedAtMs - ee.autographSignedAtMs)).map((ee => ({
            key: `${ee.autographSignedAtMs}|${ee.autographSignerName}`,
            name: (0, fM.d)(ee.autographSignerName, !IM.featureFlags.canSeeRealPlayerNames),
            rank: null === ee.autographRank ? null : OM(ee.autographRank),
            signedOn: Ne.format(ee.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: Me,
          total: Me.length,
          rankTotal: Me.filter((ee => null !== ee.rank)).length
        }
      }
    }
    const aM = "skyblockHudView",
      bM = () => {},
      eq = {
        getItem: () => null,
        setItem: bM,
        removeItem: bM
      };
    class Pq {
      constructor(ee) {
        let {
          translate: Pe,
          translateWithIcons: Ne,
          setMenuOpen: Me = bM,
          dismissMenu: qe = () => {
            Me(!1)
          },
          publishSkills: ye = bM,
          publishQuests: Ye = bM,
          publishQuestNotification: te = bM,
          publishDungeons: le = bM,
          publishCollections: se = bM,
          publishMap: Qe = bM,
          publishHud: Re = bM,
          publishPortalTransit: Le = bM,
          publishDailyReward: me = bM,
          publishMailbox: he = bM,
          publishQuestGraph: ue = bM,
          publishForge: He = bM,
          publishSmuggler: Xe = bM,
          publishKeepersChair: de = bM,
          publishReachLog: Ve = bM,
          publishLampLight: Fe = bM,
          publishMagmaward: Ze = bM,
          publishGlowtide: je = bM,
          publishGlowMeter: Ke = bM,
          publishHushWait: ze = bM,
          publishPassage: We = bM,
          publishTideCharts: ke = bM,
          publishRegulars: De = bM,
          publishHiddenWaters: Je = bM,
          publishDialogue: ve = bM,
          publishAutographs: pe = bM,
          isLoadingScreenUp: Ae = () => !1,
          onDailyRewardCoinLanded: ne = bM,
          onDailyRewardStarted: Ue = bM,
          onDailyRewardFinished: we = bM,
          onDailyRewardItemLanded: Ee = bM,
          onMailboxStarted: Te = bM,
          journeyStorage: oe = eq,
          requestTracking: ge = bM,
          requestTravel: Ge = bM,
          requestDungeonEnter: re = bM,
          requestQuestJump: Be = bM,
          requestQuestArrive: Ce = bM,
          requestForge: fe = bM,
          requestSmuggle: Ie = bM,
          requestKeepersChairAim: ie = bM,
          requestReachLogOpen: Oe = bM,
          requestLampLight: ce = bM,
          requestDialogue: ae = bM
        } = ee;
        this.navigation = void 0, this.map = void 0, this.compass = new Se, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = ee => ee, this.close = () => {
          for (const ee of this.panels) ee.close()
        }, this.setMenuOpen = Me, this.publishHud = Re, this.portalTransit = new SN(Le, oe), this.magmaward = new VM(Ze), this.glowtide = new SM(je), this.glowMeter = new jM(Ke), this.hushWait = new zM(ze), this.dailyReward = new KN(me, (() => Ae() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (ee => {
          this.quests.setNotificationsHeld(ee)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), ne, Ue, we, Ee);
        const be = ee => {
          this.panels.some((ee => ee.isOpen())) || (ee ? qe() : this.setMenuOpen(!1))
        };
        this.skills = new rP(ye, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), Pe, void 0, void 0, be), this.quests = new iP(Ye, ge, Pe, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, be, te), this.dungeons = new aP(le, Pe, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, be, re), this.collections = new dN(se, Pe, (() => {
          this.beforePanelOpen(this.collections)
        }), be), this.map = new xe(Qe, Ge, Pe, (() => {
          this.beforePanelOpen(this.map)
        }), be), this.questGraph = new nN(ue, Pe, (() => {
          this.beforePanelOpen(this.questGraph)
        }), be, Be, Ce, oe), this.forge = new eM(He, Pe, (() => {
          this.beforePanelOpen(this.forge)
        }), be, fe), this.smuggler = new MM(Xe, Pe, (() => {
          this.beforePanelOpen(this.smuggler)
        }), be, Ie), this.lampLight = new XM(Fe, Pe, ce), this.keepersChair = new QM(de, Pe, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (ee => {
          this.lampLight.onChairClosed(), be(ee)
        }), ie), this.reachLog = new uM(Ve, Pe, (() => {
          this.beforePanelOpen(this.reachLog)
        }), be, Oe), this.passage = new lM(We, Pe, (() => {
          this.beforePanelOpen(this.passage)
        }), be), this.tideCharts = new nM(ke, Pe, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), be), this.regulars = new oM(De, Pe, (() => {
          this.beforePanelOpen(this.regulars)
        }), (ee => {
          this.regulars.takeReturnToReachLog() && !ee && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), be(ee)
        })), this.hiddenWaters = new GM(Je), this.dialogue = new BM(ve, Pe, (() => {
          this.beforePanelOpen(this.dialogue)
        }), be, ae), this.autographs = new cM(pe, (() => {
          this.beforePanelOpen(this.autographs)
        }), be), this.mailbox = new DN(he, (() => Ae() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), Te), this.quests.translateWithIcons = null !== Ne && void 0 !== Ne ? Ne : null, this.skills.onLevelUp = ee => {
          this.quests.notify(ee)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new gP(this.map, this.quests, this.compass, Pe)
      }
      getHudSnapshot() {
        const ee = this.hudSnapshot,
          Pe = this.dailyReward.getHeldCoins();
        return null === ee || Pe <= 0 || !("hudPurseCoins" in ee) ? ee : {
          ...ee,
          hudPurseCoins: Math.max(0, ee.hudPurseCoins - Pe)
        }
      }
      receiveHud(ee) {
        this.hudSnapshot = ee, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(ee) {
        this.setMenuOpen(!0);
        const Pe = ee === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = ee;
        for (const Ne of this.panels) Ne === ee || Pe && Ne === this.reachLog || Ne.close();
        this.openingPanel = null
      }
      setTranslator(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Pe => this.resolveItemName(Pe, ee);
        this.quests.translateWithIcons = null !== Ne && void 0 !== Ne ? Ne : null, this.navigation.setTranslator(ee, Pe), this.lampLight.setTranslator(ee, Pe), this.mailbox.setItemName(Me);
        for (const qe of this.panels) qe.setTranslator(ee, Pe, Me)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const ee of this.panels) ee.dispose()
      }
    }
    var Nq = Ne(1373),
      Mq = Ne.n(Nq),
      qq = Ne(23),
      yq = Ne(41984),
      Yq = Ne(6426),
      tq = Ne(2814),
      lq = Ne(2610),
      sq = Ne(38953),
      Qq = Ne(1535),
      xq = Ne(1966),
      Rq = Ne(1411);

    function Lq(ee) {
      let {
        controller: Pe,
        minimap: Ne,
        children: Me
      } = ee;
      const qe = (0, xq.k)(aM, Pe.getHudSnapshot()),
        [ye, Ye] = (0, je.useState)(Pe.skills.getSnapshot().overallLevel);
      (0, xq.i)(GP, (ee => {
        Ye(ee.overallLevel)
      }));
      const te = (0, je.useRef)(null);
      (0, xq.i)(jN, (ee => {
        ! function(ee, Pe) {
          if (null === ee || "function" !== typeof ee.animate) return;
          const Ne = Pe ? 1.35 : 1.15;
          ee.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${Ne})`
          }, {
            transform: "scale(1)"
          }], {
            duration: Pe ? 320 : 160,
            easing: "ease-out"
          }), ee.classList.toggle("Receiving", !Pe), Pe && (ee.classList.remove("Shine"), ee.offsetWidth, ee.classList.add("Shine"))
        }(te.current, ee)
      }));
      const {
        t: le
      } = (0, Qq.D)(), {
        isTouchScreen: se
      } = (0, qq.m)(["isTouchScreen"]), [Qe, xe] = (0, je.useState)(null);
      return (0, Yq.n)(Qe, ".SkyblockRightHud"), null !== qe || Ne ? (0, Rq.jsx)(yq.f, {
        placement: "topRight",
        children: (0, Rq.jsxs)("div", {
          className: Mq()("SkyblockRightHud", {
            TouchScreen: se
          }),
          children: [Ne, null !== qe && (0, Rq.jsxs)("div", {
            ref: xe,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in qe ? (0, Rq.jsx)("div", {
              className: "SkyblockHudHelp",
              children: qe.hudHelpText
            }) : (0, Rq.jsxs)(Rq.Fragment, {
              children: [(0, Rq.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, Rq.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, Rq.jsx)("strong", {
                    style: {
                      color: Re.x.cyanUiText
                    },
                    children: le(qe.hudZoneNameKey)
                  }), null !== ye && (0, Rq.jsx)("span", {
                    style: {
                      color: Re.x.goldUiText
                    },
                    children: le("skyblockGame:level", {
                      level: (0, sq.e)(ye)
                    })
                  })]
                }), (0, Rq.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: te,
                  children: [(0, Rq.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, Rq.jsx)(tq.c, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, sq.e)(qe.hudPurseCoins)]
                })]
              }), qe.hudClockText.length > 0 && (0, Rq.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, Rq.jsx)(lq.b, {
                  text: qe.hudClockText
                })
              })]
            }), Me, "hudZoneNameKey" in qe && (0, Rq.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var mq = Ne(66312);

    function hq(ee) {
      let {
        controller: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Qq.D)();
      return (0, Rq.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: Pe.display.mountPlayer,
        title: Ne("skyblockGame:mapYouAreHere"),
        children: (0, Rq.jsx)(mq.c, {
          icon: "player"
        })
      })
    }
    const uq = Ne(66508),
      Hq = Object.fromEntries(uq.keys().map((ee => [ee.replace(/^\.\/(.*)\.png$/, "$1"), uq(ee)])));

    function Xq(ee, Pe) {
      var Ne;
      return null !== (Ne = Hq[ee]) && void 0 !== Ne ? Ne : Hq[Pe]
    }

    function dq(ee) {
      let {
        imageKey: Pe,
        fallbackImageKey: Ne,
        geometryKey: Me,
        alt: qe,
        className: ye
      } = ee;
      const [Ye, te] = (0, je.useState)((() => function(ee, Pe) {
        return [{
          id: 0,
          imageKey: ee,
          geometryKey: Pe,
          phase: "shown"
        }]
      }(Pe, Me))), le = function(ee, Pe, Ne) {
        const Me = ee[ee.length - 1];
        if (Me.imageKey === Pe && Me.geometryKey === Ne) return ee;
        const qe = {
          id: Me.id + 1,
          imageKey: Pe,
          geometryKey: Ne,
          phase: "entering"
        };
        return Me.geometryKey === Ne ? [{
          ...Me,
          phase: "leaving"
        }, qe] : [qe]
      }(Ye, Pe, Me);
      return le !== Ye && te(le), (0, Rq.jsx)(Rq.Fragment, {
        children: le.map((ee => (0, Rq.jsx)("img", {
          className: Mq()("SkyblockMapTerrainImage", ye, {
            Entering: "entering" === ee.phase,
            Leaving: "leaving" === ee.phase
          }),
          src: Xq(ee.imageKey, Ne),
          alt: "leaving" === ee.phase ? "" : qe,
          onAnimationEnd: () => {
            te((Pe => function(ee, Pe) {
              return ee.flatMap((ee => ee.id !== Pe ? [ee] : "leaving" === ee.phase ? [] : [{
                ...ee,
                phase: "shown"
              }]))
            }(Pe, ee.id)))
          }
        }, ee.id)))
      })
    }
    var Vq = Ne(7031),
      Fq = Ne(1974);

    function Sq(ee) {
      if ("Tab" !== ee.key) return;
      const Pe = Array.from(ee.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        Ne = Pe.indexOf(document.activeElement);
      var Me;
      if (ee.shiftKey && Ne <= 0) ee.preventDefault(), null === (Me = Pe.at(-1)) || void 0 === Me || Me.focus();
      else if (!ee.shiftKey && (-1 === Ne || Ne === Pe.length - 1)) {
        var qe;
        ee.preventDefault(), null === (qe = Pe[0]) || void 0 === qe || qe.focus()
      }
    }

    function Zq() {
      const ee = (0, je.useRef)(null);
      return (0, je.useCallback)((Pe => {
        var Ne;
        Pe ? (ee.current = document.activeElement, Pe.focus()) : null === (Ne = ee.current) || void 0 === Ne || Ne.focus()
      }), [])
    }

    function jq(ee) {
      let {
        percent: Pe,
        label: Ne,
        levelUpToken: Me,
        colour: qe
      } = ee;
      return (0, Rq.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": Ne,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Pe,
        "aria-valuetext": Ne,
        children: [(0, Rq.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${Pe/100})`
          }
        }), null !== Me && void 0 !== Me && (0, Rq.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": qe
          }
        }, Me)]
      })
    }

    function Kq(ee) {
      let {
        mount: Pe
      } = ee;
      return (0, Rq.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: Pe,
        hidden: !0,
        children: (0, Rq.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, Rq.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, Rq.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function zq(ee, Pe, Ne, Me) {
      (0, je.useLayoutEffect)((() => {
        const qe = ee.current;
        if (!Ne || null === Pe || void 0 === Pe || !Pe.local || !qe) return;
        const ye = Array.from(qe.querySelectorAll(".SkyblockMapNode")),
          Ye = [...Pe.points, ...Pe.portals],
          te = () => {
            const ee = qe.clientWidth,
              Ne = qe.clientHeight,
              te = ye.map(((qe, ye) => {
                const te = Ye[ye];
                return {
                  id: te.id,
                  portal: ye >= Pe.points.length,
                  x: te.position[0] * ee / 100,
                  y: te.position[1] * Ne / 100,
                  width: qe.offsetWidth / Me,
                  height: qe.offsetHeight / Me
                }
              })),
              le = new Map(Ye.map(((ee, Pe) => [ee.id, ye[Pe]])));
            for (const Pe of function(ee, Pe, Ne) {
                const Me = [],
                  qe = [...ee].sort(((ee, Pe) => Number(Pe.portal) - Number(ee.portal) || ee.id.localeCompare(Pe.id)));
                for (const ye of qe) {
                  const ee = ee => Math.max(ye.width / 2, Math.min(Pe - ye.width / 2, ee)),
                    qe = ee => Math.max(ye.height / 2, Math.min(Ne - ye.height / 2, ee)),
                    Ye = [ee(ye.x)],
                    te = [qe(ye.y)];
                  for (const Pe of Me) Ye.push(ee(Pe.x - (Pe.width + ye.width) / 2 - 4), ee(Pe.x + (Pe.width + ye.width) / 2 + 4)), te.push(qe(Pe.y - (Pe.height + ye.height) / 2 - 4), qe(Pe.y + (Pe.height + ye.height) / 2 + 4));
                  let le = {
                      ...ye,
                      x: Ye[0],
                      y: te[0]
                    },
                    se = 1 / 0,
                    Qe = 1 / 0;
                  for (const Pe of new Set(Ye))
                    for (const ee of new Set(te)) {
                      let Ne = 0;
                      for (const Ye of Me) Ne += Math.max(0, (ye.width + Ye.width) / 2 + 4 - Math.abs(Pe - Ye.x)) * Math.max(0, (ye.height + Ye.height) / 2 + 4 - Math.abs(ee - Ye.y));
                      const qe = (Pe - ye.x) ** 2 + (ee - ye.y) ** 2;
                      (Ne < se || Ne === se && qe < Qe) && (le = {
                        ...ye,
                        x: Pe,
                        y: ee
                      }, se = Ne, Qe = qe)
                    }
                  Me.push(le)
                }
                return Me
              }(te, ee, Ne)) {
              const ee = le.get(Pe.id);
              ee.style.left = `${Pe.x}px`, ee.style.top = `${Pe.y}px`
            }
          };
        te();
        const le = new ResizeObserver(te);
        le.observe(qe);
        for (const ee of ye) le.observe(ee);
        return () => {
          le.disconnect()
        }
      }), [ee, Pe, Ne, Me])
    }
    var Wq = Ne(66299),
      kq = Ne(66285);

    function Dq(ee) {
      var Pe, Ne, Me, qe;
      let {
        controller: ye,
        navigation: Ye
      } = ee;
      const te = (0, xq.k)(Qe, ye.getSnapshot()),
        {
          t: le
        } = (0, Qq.D)(),
        se = Zq(),
        xe = te.presentation,
        Re = (0, je.useRef)(null),
        Le = (0, je.useRef)(null),
        me = Boolean(te.open && (null === xe || void 0 === xe ? void 0 : xe.local) && xe.background),
        he = (0, Wq.c)(Re, me, `${te.open}|${te.tab}|${null===xe||void 0===xe||null===(Pe=xe.background)||void 0===Pe?void 0:Pe.geometryKey}`, null !== (Ne = null === xe || void 0 === xe || null === (Me = xe.background) || void 0 === Me ? void 0 : Me.ratio) && void 0 !== Ne ? Ne : 2);
      if (zq(Le, xe, te.open, he.view.zoom), !xe || !te.open) return null;
      const ue = xe.local ? xe.background : null,
        He = {
          "--map-ratio": String(null !== (qe = null === ue || void 0 === ue ? void 0 : ue.ratio) && void 0 !== qe ? qe : 2),
          backgroundColor: null === ue || void 0 === ue ? void 0 : ue.colour
        },
        Xe = {
          "--map-zoom": String(he.view.zoom),
          transform: `translate(${100*he.view.x}%, ${100*he.view.y}%) scale(${he.view.zoom})`
        };
      return (0, Rq.jsx)(Vq.c, {
        show: te.open,
        close: ye.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Rq.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: se,
          onKeyDown: Sq,
          children: [(0, Rq.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Rq.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, Rq.jsx)("h2", {
                id: "skyblockMapTitle",
                children: le("skyblockGame:map")
              }), xe.minimap && (0, Rq.jsx)("p", {
                children: xe.minimap.caption
              })]
            }), (0, Rq.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((ee => (0, Rq.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": ee === te.tab ? "true" : void 0,
                className: Mq()({
                  Selected: ee === te.tab
                }),
                "aria-pressed": ee === te.tab,
                onClick: () => {
                  ye.selectTab(ee)
                },
                children: le("local" === ee ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, ee)))
            }), (0, Rq.jsx)(Fq.l, {
              padIgnore: !0,
              onClick: ye.dismiss
            })]
          }), (0, Rq.jsx)("div", {
            className: "SkyblockMapBody",
            "data-pad-tab-panel": !0,
            children: (0, Rq.jsxs)("div", {
              ref: Re,
              className: Mq()("SkyblockMapCanvas", {
                Local: xe.local,
                Overview: !xe.local,
                Zoomed: he.view.zoom > 1
              }),
              style: He,
              children: [(0, Rq.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: me ? Xe : void 0,
                children: (0, Rq.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: Le,
                  children: [ue && (0, Rq.jsx)(dq, {
                    className: "SkyblockMapTerrain",
                    imageKey: ue.imageKey,
                    fallbackImageKey: ue.fallbackImageKey,
                    geometryKey: ue.geometryKey,
                    alt: ue.label
                  }), xe.local && (0, Rq.jsx)(Kq, {
                    mount: Ye.display.mountMapSearchArea
                  }), !xe.local && (0, Rq.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: xe.connections.map((ee => (0, Rq.jsx)("line", {
                      className: Mq()({
                        Explored: ee.explored
                      }),
                      x1: ee.start[0],
                      y1: ee.start[1],
                      x2: ee.end[0],
                      y2: ee.end[1]
                    }, ee.id)))
                  }), xe.points.map((ee => {
                    const Pe = !xe.local && ee.thumbnail ? Hq[ee.thumbnail] : void 0;
                    return (0, Rq.jsxs)("div", {
                      className: Mq()("SkyblockMapNode", {
                        Current: ee.current
                      }),
                      style: {
                        left: `${ee.position[0]}%`,
                        top: `${ee.position[1]}%`
                      },
                      children: [(0, Rq.jsxs)(Fq.e, {
                        className: Mq()("SkyblockMapPin", {
                          Unknown: !ee.visited,
                          Current: ee.current
                        }),
                        disabled: te.pending,
                        onClick: () => {
                          ye.travel(ee.travelKind, ee.travelId)
                        },
                        children: [Pe && (0, Rq.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: Pe,
                          alt: ""
                        }), !Pe && (0, Rq.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, Rq.jsx)(mq.c, {
                            icon: ee.icon
                          })
                        }), (0, Rq.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: ee.name
                        })]
                      }), ee.current && (0, Rq.jsx)("span", {
                        className: Mq()("SkyblockMapHereBadge", {
                          Above: ee.position[1] > 50
                        }),
                        children: le("skyblockGame:mapYouAreHere")
                      })]
                    }, ee.id)
                  })), xe.portals.map((ee => (0, Rq.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${ee.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${ee.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, Rq.jsxs)(Fq.e, {
                      className: "SkyblockMapPin",
                      disabled: te.pending,
                      onClick: () => {
                        ye.travel(ee.travelKind, ee.travelId)
                      },
                      children: [(0, Rq.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: ee.colour
                        },
                        "aria-hidden": "true",
                        children: (0, Rq.jsx)(mq.c, {
                          icon: ee.icon
                        })
                      }), (0, Rq.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: ee.name
                      })]
                    })
                  }, ee.id))), xe.local && (0, Rq.jsx)(hq, {
                    controller: Ye
                  })]
                })
              }), me && (0, Rq.jsx)(kq.e, {
                zoom: he,
                zoomInLabel: le("skyblockGame:mapZoomIn"),
                zoomOutLabel: le("skyblockGame:mapZoomOut")
              }), (0, Rq.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: te.feedback
              })]
            })
          }), (0, Rq.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [xe.progress && (0, Rq.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, Rq.jsx)("span", {
                children: xe.progress
              }), (0, Rq.jsx)(jq, {
                percent: xe.percent,
                label: xe.progress
              })]
            }), xe.noLandmarks && (0, Rq.jsx)("span", {
              children: le("skyblockGame:mapNoLandmarks")
            }), xe.canTravel && (0, Rq.jsx)("span", {
              className: "SkyblockMapHint",
              children: le("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function Jq(ee) {
      let {
        view: Pe,
        controller: Ne,
        navigation: Me
      } = ee;
      const {
        t: qe
      } = (0, Qq.D)(), {
        isTouchScreen: ye
      } = (0, qq.m)(["isTouchScreen"]);
      return (0, Rq.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": qe("skyblockGame:mapLocal"),
        children: [ye && (0, Rq.jsx)(Fq.e, {
          className: "SkyblockMinimapOpen",
          onClick: Ne.showLocal,
          children: qe("skyblockGame:map")
        }), (0, Rq.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: Pe.colour
          },
          children: [(0, Rq.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: Me.display.mountTerrain,
            style: {
              width: Pe.width,
              height: Pe.height
            },
            children: [(0, Rq.jsx)(dq, {
              imageKey: Pe.imageKey,
              fallbackImageKey: Pe.fallbackImageKey,
              geometryKey: Pe.geometryKey,
              alt: Pe.label
            }), (0, Rq.jsx)(Kq, {
              mount: Me.display.mountMinimapSearchArea
            }), Pe.markers.map((ee => (0, Rq.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${ee.position[0]}%`,
                top: `${ee.position[1]}%`,
                color: ee.colour
              },
              title: ee.name,
              children: (0, Rq.jsx)(mq.c, {
                icon: ee.icon
              })
            }, ee.id)))]
          }), (0, Rq.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: qe("skyblockGame:mapYouAreHere"),
            children: (0, Rq.jsx)(mq.c, {
              icon: "player"
            })
          })]
        }), (0, Rq.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: Pe.caption
        })]
      })
    }

    function vq(ee) {
      let {
        controller: Pe
      } = ee;
      return (0, Rq.jsxs)("div", {
        className: "SkyblockCompass",
        ref: Pe.display.mountCompass,
        children: [(0, Rq.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, Rq.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, Rq.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function pq(ee) {
      let {
        controller: Pe,
        surface: Ne
      } = ee;
      const {
        t: Me
      } = (0, Qq.D)(), qe = (0, xq.k)(GP, Pe.getSnapshot()), ye = Zq();
      return qe.enabled ? (0, Rq.jsxs)(Rq.Fragment, {
        children: ["hud" === Ne && (0, Rq.jsx)(yq.f, {
          placement: "statBars",
          children: qe.hud && (0, Rq.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": qe.hud.colour
            },
            children: [(0, Rq.jsx)(jq, {
              percent: qe.hud.skill.percent,
              label: qe.hud.skill.xp,
              levelUpToken: qe.hud.levelUpToken,
              colour: qe.hud.colour
            }), (0, Rq.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, Rq.jsxs)("span", {
                children: [qe.hud.skill.label, " \xb7 ", qe.hud.skill.level]
              }), (0, Rq.jsx)("span", {
                children: qe.hud.gain
              })]
            })]
          })
        }), "hud" === Ne && (0, Rq.jsx)(yq.f, {
          children: qe.hud && (0, Rq.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, Rq.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, Rq.jsx)("strong", {
                children: qe.hud.skill.label
              }), (0, Rq.jsx)("span", {
                children: qe.hud.gain
              })]
            }), (0, Rq.jsx)(jq, {
              percent: qe.hud.skill.percent,
              label: qe.hud.skill.xp,
              levelUpToken: qe.hud.levelUpToken,
              colour: qe.hud.colour
            }), (0, Rq.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, Rq.jsx)("span", {
                children: qe.hud.skill.level
              }), (0, Rq.jsx)("span", {
                children: qe.hud.skill.xp
              })]
            })]
          })
        }), "menu" === Ne && (0, Rq.jsx)(Vq.c, {
          show: qe.open,
          close: Pe.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, Rq.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: ye,
            onKeyDown: Sq,
            children: [(0, Rq.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, Rq.jsxs)("div", {
                children: [(0, Rq.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: Me("skyblockGame:skills")
                }), (0, Rq.jsx)("p", {
                  children: Me("skyblockGame:skillsIntro")
                })]
              }), (0, Rq.jsx)(Fq.l, {
                padIgnore: !0,
                onClick: Pe.dismiss
              })]
            }), (0, Rq.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, Rq.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: qe.skills.map((ee => (0, Rq.jsxs)(Fq.e, {
                  className: Mq()("SkyblockSkillCard", {
                    Selected: ee.selected
                  }),
                  ariaPressed: ee.selected,
                  onClick: () => {
                    Pe.select(ee.id)
                  },
                  children: [(0, Rq.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, Rq.jsx)(tq.c, {
                      itemName: ee.icon,
                      amount: 0
                    })
                  }), (0, Rq.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, Rq.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, Rq.jsx)("strong", {
                        children: ee.label
                      }), (0, Rq.jsx)("span", {
                        children: ee.level
                      })]
                    }), (0, Rq.jsx)(jq, {
                      percent: ee.percent,
                      label: `${ee.label}: ${ee.xp}`
                    }), (0, Rq.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: ee.xp
                    })]
                  })]
                }, ee.id)))
              }), qe.detail && (0, Rq.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, Rq.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, Rq.jsx)(tq.c, {
                    itemName: qe.detail.icon,
                    amount: 0
                  })
                }), (0, Rq.jsx)("h3", {
                  children: qe.detail.label
                }), (0, Rq.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: qe.detail.level
                }), (0, Rq.jsx)("p", {
                  children: qe.detail.description
                }), (0, Rq.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, Rq.jsx)("strong", {
                    children: Me("skyblockGame:currentBenefit")
                  }), (0, Rq.jsx)("span", {
                    children: qe.detail.benefit
                  })]
                }), (0, Rq.jsx)(jq, {
                  percent: qe.detail.percent,
                  label: qe.detail.xp
                }), (0, Rq.jsx)("p", {
                  children: qe.detail.xp
                }), (0, Rq.jsx)("h4", {
                  children: Me("skyblockGame:earnXp")
                }), (0, Rq.jsx)("ul", {
                  children: qe.detail.sources.map((ee => (0, Rq.jsx)("li", {
                    children: ee
                  }, ee)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Aq = Ne(1847),
      nq = Ne(7895),
      Uq = Ne(449);

    function wq(ee) {
      let {
        item: Pe
      } = ee;
      return (0, Rq.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, Rq.jsx)(tq.c, {
          itemName: Pe,
          amount: 0
        })
      })
    }

    function Eq(ee) {
      let {
        name: Pe,
        percent: Ne,
        progress: Me
      } = ee;
      return (0, Rq.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, Rq.jsx)(jq, {
          percent: Ne,
          label: `${(0,Uq.ob)(Pe)}: ${Me}`
        }), (0, Rq.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: Me
        })]
      })
    }

    function Tq(ee) {
      let {
        subquests: Pe,
        showDescriptions: Ne = !1
      } = ee;
      return (0, Rq.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: Pe.map((ee => {
          const Pe = Ne && "completed" === ee.status,
            Me = (0, Rq.jsxs)("li", {
              className: Mq()("SkyblockQuestStep", ee.status, {
                JustFinished: ee.justFinished,
                JustUnlocked: ee.justUnlocked
              }),
              tabIndex: Pe ? 0 : void 0,
              children: [null !== ee.iconItem && (0, Rq.jsx)(wq, {
                item: ee.iconItem
              }), null === ee.iconItem && (0, Rq.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === ee.status ? "\u2713" : "skipped" === ee.status ? "\u2212" : "\u25cb"
              }), (0, Rq.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, Rq.jsx)("strong", {
                  children: (0, Rq.jsx)(nq.c, {
                    text: ee.name
                  })
                }), Ne && !Pe && (0, Rq.jsx)("span", {
                  children: (0, Rq.jsx)(nq.c, {
                    text: ee.description
                  })
                }), null !== ee.barPercent && (0, Rq.jsx)(Eq, {
                  name: ee.name,
                  percent: ee.barPercent,
                  progress: ee.progress
                }), null === ee.barPercent && !Pe && (0, Rq.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: ee.statusLabel
                })]
              })]
            }, ee.id);
          return Pe ? (0, Rq.jsx)(Aq.i, {
            delayShow: 200,
            tooltipInner: (0, Rq.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, Rq.jsx)("span", {
                children: (0, Rq.jsx)(nq.c, {
                  text: ee.description
                })
              }), (0, Rq.jsx)("strong", {
                children: ee.statusLabel
              })]
            }),
            children: Me
          }, ee.id) : Me
        }))
      })
    }

    function oq(ee) {
      let {
        quest: Pe,
        select: Ne
      } = ee;
      const {
        t: Me
      } = (0, Qq.D)(), qe = Pe.focusStep;
      return (0, Rq.jsxs)(Fq.e, {
        className: Mq()("SkyblockQuestCard", {
          Selected: Pe.selected,
          Tracked: Pe.tracked
        }),
        onClick: () => {
          Ne(Pe.id)
        },
        children: [(0, Rq.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, Rq.jsx)("strong", {
            children: (0, Rq.jsx)(nq.c, {
              text: Pe.name
            })
          }), Pe.tracked && (0, Rq.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: Me("skyblockGame:currentQuest")
          })]
        }), qe && (0, Rq.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== qe.iconItem && (0, Rq.jsx)(wq, {
            item: qe.iconItem
          }), (0, Rq.jsx)(Eq, {
            name: qe.name,
            percent: qe.barPercent,
            progress: qe.progress
          })]
        }), (0, Rq.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: Pe.progress
        })]
      })
    }

    function gq(ee) {
      let {
        controller: Pe,
        surface: Ne
      } = ee;
      const Me = (0, xq.k)(fP, Pe.getSnapshot()),
        {
          t: qe
        } = (0, Qq.D)(),
        ye = Zq();
      return Me.enabled ? (0, Rq.jsxs)(Rq.Fragment, {
        children: ["hud" === Ne && (0, Rq.jsx)(Rq.Fragment, {
          children: Me.tracked && (0, Rq.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: CP,
            children: (0, Rq.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [Me.trackedStepPulse > 0 && (0, Rq.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, Me.trackedStepPulse), (0, Rq.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: qe("skyblockGame:currentQuest")
              }), (0, Rq.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, Rq.jsx)("strong", {
                  children: (0, Rq.jsx)(nq.c, {
                    text: Me.tracked.name
                  })
                }), null !== Me.tracked.clock && (0, Rq.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: Me.tracked.clock
                })]
              }), (0, Rq.jsx)(Tq, {
                subquests: Me.tracked.subquests
              })]
            })
          })
        }), "menu" === Ne && (0, Rq.jsx)(Vq.c, {
          show: Me.open,
          close: Pe.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, Rq.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: ye,
            onKeyDown: Sq,
            children: [(0, Rq.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, Rq.jsx)("div", {
                children: (0, Rq.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: qe("skyblockGame:quests")
                })
              }), (0, Rq.jsx)(Fq.l, {
                padIgnore: !0,
                onClick: Pe.dismiss
              })]
            }), (0, Rq.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, Rq.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, Rq.jsx)("h3", {
                  children: qe("skyblockGame:current")
                }), 0 === Me.active.length && (0, Rq.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: qe("skyblockGame:noActiveQuests")
                }), Me.active.map((ee => (0, Rq.jsx)(oq, {
                  quest: ee,
                  select: Pe.select
                }, ee.id))), (0, Rq.jsx)("h3", {
                  children: (0, Rq.jsxs)("button", {
                    type: "button",
                    className: Mq()("SkyblockQuestSectionToggle", {
                      Expanded: Me.completedExpanded
                    }),
                    "aria-expanded": Me.completedExpanded,
                    onClick: Pe.toggleCompleted,
                    children: [(0, Rq.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), qe("skyblockGame:completed"), (0, Rq.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: Me.completed.length
                    })]
                  })
                }), Me.completedExpanded && 0 === Me.completed.length && (0, Rq.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: qe("skyblockGame:noCompletedQuests")
                }), Me.completedExpanded && Me.completed.map((ee => (0, Rq.jsx)(oq, {
                  quest: ee,
                  select: Pe.select
                }, ee.id)))]
              }), Me.detail && (0, Rq.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [Me.detail.completed && (0, Rq.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: qe("skyblockGame:completedQuest")
                }), (0, Rq.jsx)("h3", {
                  children: (0, Rq.jsx)(nq.c, {
                    text: Me.detail.name
                  })
                }), (0, Rq.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, Rq.jsx)(nq.c, {
                    text: Me.detail.description
                  })
                }), (0, Rq.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [Me.detail.progress, null !== Me.detail.clock && (0, Rq.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: Me.detail.clock
                  })]
                }), (0, Rq.jsx)(Tq, {
                  subquests: Me.detail.subquests,
                  showDescriptions: !0
                }), Me.detail.tracked && (0, Rq.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: Me.detail.trackLabel
                }), !Me.detail.completed && !Me.detail.tracked && (0, Rq.jsx)(Fq.m, {
                  onClick: Pe.trackSelected,
                  disabled: !Me.detail.canTrack,
                  children: Me.detail.trackLabel
                }), Me.detail.canViewDialogue && (0, Rq.jsx)(Fq.e, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: Pe.viewDialogue,
                  children: qe("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Gq = Ne(1874),
      rq = Ne(4915);

    function Bq(ee, Pe, Ne, Me, qe) {
      const ye = ee => "linear" === qe ? ee : {
          iy: qe,
          point: ee
        },
        Ye = {};
      for (const [te, le] of Me)
        for (const [Pe, Ne] of Object.entries(ee(te, le, ye))) Ye[Pe] ??= {
          timeline: []
        }, Ye[Pe].timeline.push(Ne);
      return {
        gy: Pe,
        loop: Ne,
        By: Ye
      }
    }
    const Cq = .547,
      fq = .022,
      Iq = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      iq = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function Oq(ee, Pe, Ne) {
      const {
        drop: Me = 0,
        shift: qe = 0,
        torso: ye = 0,
        nod: Ye = 0,
        tilt: te = 0,
        legs: le = [0, 0],
        arms: se = 0,
        spread: Qe = 0
      } = Pe, xe = Cq * Math.cos(ye) - fq * Math.sin(ye), Re = Cq * Math.sin(ye) + fq * Math.cos(ye), Le = Ne([0, -Me, qe]);
      return {
        LowerBody: {
          timeFraction: ee,
          position: Le,
          rotation: Ne([0, 0, 0])
        },
        UpperBody: {
          timeFraction: ee,
          position: Le,
          rotation: Ne([ye, 0, te])
        },
        HeadMesh: {
          timeFraction: ee,
          position: Ne([0, xe - Cq - Me, Re - fq + qe]),
          rotation: Ne([ye + Ye, 0, te])
        },
        LegLeftMesh: {
          timeFraction: ee,
          rotation: Ne([le[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: ee,
          rotation: Ne([le[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: ee,
          rotation: Ne([se, 0, Qe])
        },
        ArmRightMesh: {
          timeFraction: ee,
          rotation: Ne([se, 0, -Qe])
        }
      }
    }

    function cq(ee, Pe, Ne) {
      return Bq(Oq, ee, Pe, Ne, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function aq(ee) {
      return "number" === typeof ee ? [ee, ee] : ee
    }

    function bq(ee, Pe, Ne) {
      const {
        rise: Me = 0,
        shift: qe = 0,
        torso: ye = 0,
        twist: Ye = 0,
        tilt: te = 0,
        nod: le = 0,
        cock: se = 0,
        arms: Qe = 0,
        spread: xe = 0
      } = Pe, [Re, Le] = aq(Qe), [me, he] = aq(xe);
      return {
        TorsoNode: {
          timeFraction: ee,
          position: Ne([0, Me, qe]),
          rotation: Ne([ye, Ye, te])
        },
        HeadMesh: {
          timeFraction: ee,
          rotation: Ne([le, 0, se])
        },
        ArmLeftMesh: {
          timeFraction: ee,
          rotation: Ne([Re, 0, me])
        },
        ArmRightMesh: {
          timeFraction: ee,
          rotation: Ne([Le, 0, -he])
        }
      }
    }
    const ey = [1.0625, -1, 0];

    function Py(ee) {
      return "number" === typeof ee ? [ee, ee] : ee
    }

    function Ny(ee, Pe, Ne) {
      const {
        drop: Me = 0,
        shift: qe = 0,
        torso: ye = 0,
        tilt: Ye = 0,
        nod: te = 0,
        cock: le = 0,
        legs: se = [0, 0],
        arms: Qe = 0,
        spread: xe = 0
      } = Pe, [Re, Le] = Py(Qe), [me, he] = Py(xe), ue = -ye, He = -Ye, [Xe, de, Ve] = function(ee, Pe) {
        const [Ne, Me, qe] = [-ey[0], ey[1], -ey[2]], ye = Ne * Math.cos(Pe) - Me * Math.sin(Pe), Ye = Ne * Math.sin(Pe) + Me * Math.cos(Pe);
        return [ye - Ne, -(Ye * Math.cos(ee) - qe * Math.sin(ee) - Me), Ye * Math.sin(ee) + qe * Math.cos(ee) - qe]
      }(ue, He), Fe = Ne([0, -Me, qe]);
      return {
        TorsoNode: {
          timeFraction: ee,
          position: Ne([Xe, de - Me, Ve + qe]),
          rotation: Ne([ue, 0, He])
        },
        HeadMesh: {
          timeFraction: ee,
          rotation: Ne([-te, 0, -le])
        },
        ArmLeftMesh: {
          timeFraction: ee,
          rotation: Ne([-Re, 0, -me])
        },
        ArmRightMesh: {
          timeFraction: ee,
          rotation: Ne([-Le, 0, he])
        },
        LegLeftMesh: {
          timeFraction: ee,
          position: Fe,
          rotation: Ne([-se[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: ee,
          position: Fe,
          rotation: Ne([-se[1], 0, 0])
        }
      }
    }
    var My = Ne(41715),
      qy = Ne(45424),
      yy = Ne(41709);

    function Yy(ee, Pe, Ne) {
      var Me, qe;
      const ye = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return ee + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - ee) * Ne
        },
        [Ye, te] = null !== (Me = ee.legs) && void 0 !== Me ? Me : [0, 0],
        [le, se] = null !== (qe = Pe.legs) && void 0 !== qe ? qe : [0, 0];
      return {
        drop: ye(ee.drop, Pe.drop),
        shift: ye(ee.shift, Pe.shift),
        torso: ye(ee.torso, Pe.torso),
        nod: ye(ee.nod, Pe.nod),
        tilt: ye(ee.tilt, Pe.tilt),
        legs: [ye(Ye, le), ye(te, se)],
        arms: ye(ee.arms, Pe.arms),
        spread: ye(ee.spread, Pe.spread)
      }
    }
    const ty = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      ly = cq(4400, !0, [
        [0, ty],
        [.16, {
          ...ty,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, ty],
        [.44, {
          ...ty,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, Yy(ty, Iq, .7)],
        [.66, Yy(ty, Iq, .78)],
        [.74, Yy(ty, iq, .65)],
        [.86, {
          ...ty,
          drop: .14
        }],
        [1, ty]
      ], "catmull-rom-spline"),
      sy = {
        ...ty,
        drop: .14,
        torso: .3,
        spread: .4
      },
      Qy = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      xy = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      Ry = {
        caveGolem: ly,
        magmaGolem: cq(3600, !0, [
          [0, sy],
          [.12, {
            ...sy,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...sy,
            tilt: -.08
          }],
          [.4, {
            ...sy,
            tilt: .06,
            drop: .11
          }],
          [.52, Yy(sy, Iq, .9)],
          [.62, Yy(sy, iq, .8)],
          [.7, Yy(sy, iq, .45)],
          [.78, Yy(sy, iq, .85)],
          [.9, {
            ...sy,
            drop: .17
          }],
          [1, sy]
        ], "catmull-rom-spline"),
        frostWraith: function(ee, Pe, Ne) {
          return Bq(bq, ee, Pe, Ne, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, Qy],
          [.14, {
            ...Qy,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...Qy,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...Qy,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...Qy,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...Qy,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...Qy,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...Qy,
            rise: .16,
            tilt: -.04
          }],
          [1, Qy]
        ], "catmull-rom-spline"),
        tikiTerror: function(ee, Pe, Ne) {
          return Bq(Ny, ee, Pe, Ne, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, xy],
          [.16, {
            ...xy,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, xy],
          [.44, {
            ...xy,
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
            ...xy,
            drop: .1
          }],
          [1, xy]
        ], "catmull-rom-spline")
      },
      Ly = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      my = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      hy = Object.fromEntries(Object.entries(Ry).map((ee => {
        let [Pe, Ne] = ee;
        return [Pe, (0, yy.e)((0, My.d)(Ne), Pe)]
      })));

    function uy(ee) {
      const Pe = function(ee) {
        var Pe;
        const Ne = (0, qy.d)(ee).poseRig;
        return null !== (Pe = my[ee]) && void 0 !== Pe ? Pe : void 0 === Ne ? null : Ly[Ne]
      }(ee);
      return null === Pe ? null : hy[Pe]
    }

    function Hy(ee) {
      return {
        "--difficulty-colour": ee
      }
    }
    const Xy = (0, je.lazy)((() => (0, rq.c)(Ne.e(301).then((() => Ne(68519))), (ee => ee.MobPreview))));

    function dy(ee) {
      var Pe, Ne, Me;
      let {
        picker: qe,
        controller: ye
      } = ee;
      const {
        t: Ye
      } = (0, Qq.D)(), te = Zq(), {
        page: le
      } = qe;
      return (0, Rq.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: te,
        onKeyDown: ee => {
          "ArrowLeft" === ee.key ? (ee.preventDefault(), ee.stopPropagation(), ye.previous()) : "ArrowRight" === ee.key ? (ee.preventDefault(), ee.stopPropagation(), ye.next()) : Sq(ee)
        },
        style: Hy(le.colour),
        children: [(0, Rq.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, Rq.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: qe.dungeonName
          }), (0, Rq.jsx)(Fq.l, {
            padIgnore: !0,
            onClick: ye.dismiss
          })]
        }), (0, Rq.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, Rq.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, Rq.jsx)(Fq.e, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !qe.canPrevious,
              onClick: ye.previous,
              children: (0, Rq.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, Rq.jsx)(Gq.b, {
                  name: "angle-up"
                })
              })
            }), (0, Rq.jsxs)("div", {
              className: Mq()("SkyblockBossPickerBoss", {
                Locked: !le.unlocked
              }),
              children: [null !== le.bossMobType && (0, Rq.jsx)(je.Suspense, {
                fallback: (0, Rq.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, Rq.jsx)(Xy, {
                  className: "SkyblockBossPickerModel",
                  mobType: le.bossMobType,
                  variation: le.bossMobVariation,
                  animation: null !== (Pe = uy(le.bossMobType)) && void 0 !== Pe ? Pe : void 0
                })
              }), null === le.bossMobType && (0, Rq.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, Rq.jsx)(Fq.e, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !qe.canNext,
              onClick: ye.next,
              children: (0, Rq.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, Rq.jsx)(Gq.b, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, Rq.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, Rq.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [le.beaten && (0, Rq.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), le.label]
            }), (0, Rq.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (Ne = le.bossName) && void 0 !== Ne ? Ne : "???"
            }), (0, Rq.jsxs)("span", {
              className: Mq()("SkyblockBossPickerRecord", {
                Locked: null !== le.lockedHint
              }),
              children: [null !== le.lockedHintHighlight && (0, Rq.jsxs)(Rq.Fragment, {
                children: [le.lockedHintHighlight.before, (0, Rq.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: Hy(le.lockedHintHighlight.colour),
                  children: [null !== le.lockedHintHighlight.icon && (0, Rq.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, Rq.jsx)(tq.c, {
                      itemName: le.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), le.lockedHintHighlight.name]
                }), le.lockedHintHighlight.after]
              }), null === le.lockedHintHighlight && (null !== (Me = le.lockedHint) && void 0 !== Me ? Me : le.summary)]
            })]
          }), (0, Rq.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: qe.pages.map((ee => (0, Rq.jsx)("span", {
              className: Mq()("SkyblockBossPickerDot", {
                Current: ee.current,
                Locked: !ee.unlocked
              }),
              style: Hy(ee.colour)
            }, ee.difficulty)))
          }), (0, Rq.jsx)(Fq.r, {
            className: "SkyblockBossPickerFight",
            disabled: !le.unlocked,
            onClick: ye.enter,
            children: Ye("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function Vy(ee) {
      let {
        dungeon: Pe,
        select: Ne
      } = ee;
      return (0, Rq.jsxs)(Fq.e, {
        className: Mq()("SkyblockDungeonCard", {
          Selected: Pe.selected
        }),
        onClick: () => {
          Ne(Pe.id)
        },
        children: [(0, Rq.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, Rq.jsx)("strong", {
            children: Pe.name
          }), (0, Rq.jsx)("span", {
            children: Pe.beatenSummary
          })]
        }), (0, Rq.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: Pe.difficulties.map((ee => (0, Rq.jsxs)("span", {
            className: Mq()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: ee.beaten
            }),
            style: Hy(ee.colour),
            title: ee.summary,
            children: [ee.beaten && (0, Rq.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), ee.label]
          }, ee.difficulty)))
        })]
      })
    }

    function Fy(ee) {
      let {
        controller: Pe
      } = ee;
      const Ne = (0, xq.k)(cP, Pe.getSnapshot()),
        {
          t: Me
        } = (0, Qq.D)(),
        qe = Zq();
      return Ne.enabled ? (0, Rq.jsxs)(Vq.c, {
        show: Ne.open,
        close: Pe.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [Ne.picker && (0, Rq.jsx)(dy, {
          picker: Ne.picker,
          controller: Pe
        }), !Ne.picker && (0, Rq.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: qe,
          onKeyDown: Sq,
          children: [(0, Rq.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Rq.jsxs)("div", {
              children: [(0, Rq.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: Me("skyblockGame:dungeons")
              }), (0, Rq.jsx)("p", {
                children: Me("skyblockGame:dungeonsIntro")
              })]
            }), (0, Rq.jsx)(Fq.l, {
              padIgnore: !0,
              onClick: Pe.dismiss
            })]
          }), (0, Rq.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, Rq.jsx)("div", {
              className: "SkyblockDungeonList",
              children: Ne.dungeons.map((ee => (0, Rq.jsx)(Vy, {
                dungeon: ee,
                select: Pe.select
              }, ee.id)))
            }), Ne.detail && (0, Rq.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, Rq.jsx)("h3", {
                children: Ne.detail.name
              }), (0, Rq.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: Ne.detail.difficulties.map((ee => (0, Rq.jsxs)("li", {
                  className: Mq()("SkyblockDungeonRecord", {
                    Beaten: ee.beaten
                  }),
                  children: [(0, Rq.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: Hy(ee.colour),
                    children: [ee.beaten && (0, Rq.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), ee.label]
                  }), (0, Rq.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: ee.summary
                  })]
                }, ee.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function Sy(ee) {
      let {
        collection: Pe,
        select: Ne
      } = ee;
      return (0, Rq.jsxs)(Fq.e, {
        className: Mq()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: Pe.selected,
          Locked: Pe.locked
        }),
        ariaPressed: Pe.selected,
        onClick: () => {
          Ne(Pe.id)
        },
        children: [(0, Rq.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, Rq.jsx)(tq.c, {
            itemName: Pe.icon,
            amount: 0
          })
        }), (0, Rq.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, Rq.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, Rq.jsx)("strong", {
              children: Pe.name
            }), (0, Rq.jsx)("span", {
              children: Pe.tier
            })]
          }), (0, Rq.jsx)(jq, {
            percent: Pe.percent,
            label: `${Pe.name}: ${Pe.progress}`
          }), (0, Rq.jsx)("span", {
            className: "SkyblockSkillXp",
            children: Pe.progress
          })]
        })]
      })
    }

    function Zy(ee) {
      let {
        collection: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Qq.D)();
      return (0, Rq.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, Rq.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, Rq.jsx)(tq.c, {
            itemName: Pe.icon,
            amount: 0
          })
        }), (0, Rq.jsx)("h3", {
          children: Pe.name
        }), (0, Rq.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: Pe.tier
        }), (0, Rq.jsx)("p", {
          children: Pe.locked ? Ne("skyblockGame:collectionLocked") : Pe.count
        }), null !== Pe.nextReward && (0, Rq.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, Rq.jsx)("strong", {
            children: Ne("skyblockGame:collectionNextReward")
          }), (0, Rq.jsx)("span", {
            children: Pe.nextReward
          })]
        }), (0, Rq.jsx)(jq, {
          percent: Pe.percent,
          label: Pe.progress
        }), (0, Rq.jsx)("p", {
          children: Pe.progress
        })]
      })
    }

    function jy(ee) {
      let {
        controller: Pe
      } = ee;
      const Ne = (0, xq.k)(XN, Pe.getSnapshot()),
        {
          t: Me
        } = (0, Qq.D)(),
        qe = Zq();
      return Ne.enabled ? (0, Rq.jsx)(Vq.c, {
        show: Ne.open,
        close: Pe.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Rq.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: qe,
          onKeyDown: Sq,
          children: [(0, Rq.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Rq.jsxs)("div", {
              children: [(0, Rq.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: Me("skyblockGame:collections")
              }), (0, Rq.jsxs)("p", {
                children: [Me("skyblockGame:collectionsIntro"), " ", Ne.tiersUnlocked]
              })]
            }), (0, Rq.jsx)(Fq.l, {
              padIgnore: !0,
              onClick: Pe.dismiss
            })]
          }), (0, Rq.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: Ne.categories.map((ee => (0, Rq.jsxs)(Fq.e, {
              className: Mq()("SkyblockCollectionCategory", {
                Selected: ee.selected
              }),
              ariaPressed: ee.selected,
              padTabSelected: ee.selected,
              onClick: () => {
                Pe.selectCategory(ee.id)
              },
              children: [(0, Rq.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, Rq.jsx)(tq.c, {
                  itemName: ee.icon,
                  amount: 0
                })
              }), (0, Rq.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, Rq.jsx)("strong", {
                  children: ee.label
                }), (0, Rq.jsx)("span", {
                  children: ee.tiers
                })]
              })]
            }, ee.id)))
          }), (0, Rq.jsxs)("div", {
            className: "SkyblockSkillsBody",
            "data-pad-tab-panel": !0,
            children: [(0, Rq.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: Ne.collections.map((ee => (0, Rq.jsx)(Sy, {
                collection: ee,
                select: Pe.select
              }, ee.id)))
            }), Ne.detail && (0, Rq.jsx)(Zy, {
              collection: Ne.detail
            })]
          })]
        })
      }) : null
    }
    const Ky = ["completed", "active", "available", "locked"],
      zy = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function Wy(ee) {
      let {
        controller: Pe
      } = ee;
      const Ne = (0, xq.k)(JN, Pe.getSnapshot()),
        {
          t: Me
        } = (0, Qq.D)(),
        qe = Zq();
      return Ne.enabled ? (0, Rq.jsx)(Vq.c, {
        show: Ne.open,
        close: Pe.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Rq.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: qe,
          onKeyDown: Sq,
          children: [(0, Rq.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Rq.jsxs)("div", {
              children: [(0, Rq.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: Me("skyblockDevQuests:title")
              }), (0, Rq.jsx)("p", {
                children: Me("skyblockDevQuests:intro")
              })]
            }), (0, Rq.jsx)(Fq.l, {
              onClick: Pe.dismiss
            })]
          }), (0, Rq.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [Ky.map((ee => (0, Rq.jsx)("span", {
              className: Mq()("SkyblockQuestGraphLegendState", ee),
              children: Me(`skyblockDevQuests:state_${ee}`)
            }, ee))), zy.map((ee => (0, Rq.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, Rq.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, Rq.jsx)("line", {
                  className: Mq()("SkyblockQuestGraphEdge", ee),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), Me(`skyblockDevQuests:edge_${ee}`)]
            }, ee)))]
          }), (0, Rq.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, Rq.jsxs)("div", {
              className: Mq()("SkyblockQuestGraphCanvas", {
                Planning: Ne.planning
              }),
              style: {
                width: Ne.width,
                height: Ne.height
              },
              children: [(0, Rq.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: Ne.width,
                height: Ne.height,
                "aria-hidden": "true",
                children: [(0, Rq.jsx)("defs", {
                  children: (0, Rq.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, Rq.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), Ne.edges.map((ee => (0, Rq.jsx)("path", {
                  className: Mq()("SkyblockQuestGraphEdge", ee.kind, {
                    InPlan: ee.inPlan
                  }),
                  d: ee.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, ee.key)))]
              }), Ne.nodes.map((ee => (0, Rq.jsxs)("button", {
                type: "button",
                className: Mq()("SkyblockQuestGraphNode", ee.state, {
                  InPlan: ee.inPlan,
                  Hovered: ee.hovered
                }),
                style: {
                  left: ee.left,
                  top: ee.top,
                  width: 190,
                  height: 52
                },
                title: ee.id,
                onMouseEnter: () => {
                  Pe.hover(ee.id)
                },
                onMouseLeave: () => {
                  Pe.hover(null)
                },
                onFocus: () => {
                  Pe.hover(ee.id)
                },
                onBlur: () => {
                  Pe.hover(null)
                },
                onClick: () => {
                  Pe.jump(ee.id)
                },
                children: [(0, Rq.jsx)("strong", {
                  children: ee.name
                }), (0, Rq.jsx)("span", {
                  children: ee.detail
                })]
              }, ee.id)))]
            })
          })]
        })
      }) : null
    }
    const ky = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      Dy = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${BN}ms`,
        "--forge-duration": "2150ms"
      },
      Jy = Array.from({
        length: 18
      }, ((ee, Pe) => ({
        "--ember-left": `${(4+92*(.618034*Pe%1)).toFixed(1)}%`,
        "--ember-size": 3 + Pe % 3 * 2 + "px",
        "--ember-drift": 14 * (Pe % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*Pe%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*Pe%8).toFixed(2)}s`
      })));

    function vy(ee) {
      if (ee.style.removeProperty("--part-size"), null === ee.parentElement || "wrap" === getComputedStyle(ee.parentElement).flexWrap) return;
      const Pe = [...ee.children],
        Ne = getComputedStyle(ee),
        Me = parseFloat(Ne.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        qe = (ee.clientHeight - parseFloat(Ne.rowGap) * (Pe.length - 1)) / Pe.length,
        ye = Pe.map((ee => {
          const Pe = getComputedStyle(ee),
            Ne = ee.querySelector("h3"),
            ye = ee.querySelector(".SkyblockForgeParts");
          if (null === Ne || null === ye) return Me;
          const Ye = qe - parseFloat(Pe.paddingTop) - parseFloat(Pe.paddingBottom) - Ne.offsetHeight - parseFloat(getComputedStyle(Ne).marginBottom),
            te = parseFloat(getComputedStyle(ye).columnGap),
            le = ye.children.length;
          let se = 0;
          for (let Me = 1; Me <= le; Me++) {
            const ee = Math.ceil(le / Me);
            se = Math.max(se, Math.min((ye.clientWidth - te * (Me - 1)) / Me, (Ye - te * (ee - 1)) / ee))
          }
          return se
        }));
      ee.style.setProperty("--part-size", `${Math.floor(Math.max(Me,Math.min(...ye)))}px`)
    }

    function py(ee) {
      var Pe, Ne, Me, qe, ye;
      let {
        controller: Ye
      } = ee;
      const te = (0, xq.k)(aN, Ye.getSnapshot()),
        {
          t: le
        } = (0, Qq.D)(),
        se = Zq(),
        Qe = function() {
          const ee = (0, je.useRef)(null),
            Pe = (0, je.useRef)(null);
          return (0, je.useLayoutEffect)((() => {
            null !== ee.current && vy(ee.current)
          })), (0, je.useCallback)((Ne => {
            var Me;
            null === (Me = Pe.current) || void 0 === Me || Me.disconnect(), Pe.current = null, ee.current = Ne, null !== Ne && (Pe.current = new ResizeObserver((() => {
              vy(Ne)
            })), Pe.current.observe(Ne))
          }), [])
        }(),
        xe = function(ee) {
          const Pe = (0, je.useRef)(null);
          return (0, je.useLayoutEffect)((() => {
            const ee = Pe.current;
            if (null !== ee) {
              ee.style.removeProperty("font-size");
              for (let Pe = 1.7; Pe > 1.1 && ee.scrollWidth > ee.clientWidth; Pe -= .1) ee.style.fontSize = Pe - .1 + "rem"
            }
          }), [ee]), (0, je.useCallback)((ee => {
            Pe.current = ee
          }), [])
        }(null === (Pe = te.preview) || void 0 === Pe ? void 0 : Pe.name),
        Le = (0, je.useRef)(null),
        me = (0, je.useRef)({}),
        he = te.forging,
        ue = null !== (Ne = null === he || void 0 === he ? void 0 : he.preview.tier) && void 0 !== Ne ? Ne : 0,
        He = null !== (Me = null === he || void 0 === he ? void 0 : he.preview.named) && void 0 !== Me && Me,
        Xe = (0, je.useMemo)((() => {
          return null === he ? null : {
            flames: (ee = ue, Pe = He, Array.from({
              length: 26 + 6 * ee + (Pe ? 20 : 0)
            }, ((ee, Pe) => {
              const Ne = Pe < 6,
                Me = Math.random() * Math.PI * 2,
                qe = Ne ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                ye = Math.cos(Me) * qe,
                Ye = Math.sin(Me) * qe - 2 - 3 * Math.random(),
                te = Math.random(),
                [le, se, Qe] = Ne ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : te < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : te < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [te < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": le,
                "--x0": `${(.15*ye).toFixed(2)}rem`,
                "--y0": `${(.15*Ye).toFixed(2)}rem`,
                "--x": `${ye.toFixed(2)}rem`,
                "--y": `${Ye.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${se.toFixed(2)}rem`,
                "--duration": `${Math.round(Qe)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: IN(ue, He)
          };
          var ee, Pe
        }), [null === he || void 0 === he ? void 0 : he.id]);
      if (!te.enabled) return null;
      const de = te.preview,
        Ve = te.arriving,
        Fe = null !== Ve && !Ve.sameSword,
        Se = null !== de && (0, Rq.jsx)(tq.c, {
          itemName: de.baseSword,
          amount: 0,
          enchantmentTier: de.enchantmentTier
        });
      return (0, Rq.jsx)(Vq.c, {
        show: te.open,
        close: Ye.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Rq.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: se,
          onKeyDown: Sq,
          children: [(0, Rq.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: Jy.map(((ee, Pe) => (0, Rq.jsx)("span", {
              style: ee
            }, Pe)))
          }), (0, Rq.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Rq.jsxs)("div", {
              children: [(0, Rq.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: le("skyblockGame:forgeTitle")
              }), (0, Rq.jsx)("p", {
                children: le("skyblockGame:forgeIntro")
              })]
            }), (0, Rq.jsx)(Fq.l, {
              onClick: Ye.dismiss
            })]
          }), (0, Rq.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, Rq.jsx)("div", {
              ref: Qe,
              className: Mq()("SkyblockForgeSlots", {
                Locked: null !== he
              }),
              children: te.slots.map((ee => (0, Rq.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, Rq.jsx)("h3", {
                  children: ee.label
                }), (0, Rq.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: ee.parts.map((Pe => (0, Rq.jsx)("button", {
                    type: "button",
                    className: Mq()("SkyblockForgePart", {
                      Selected: Pe.selected,
                      Missing: Pe.placeholder
                    }),
                    disabled: Pe.placeholder,
                    title: Pe.placeholder ? le("skyblockGame:forgePickParts") : Pe.itemName,
                    "aria-pressed": Pe.selected,
                    onClick: () => {
                      Ye.select(ee.kind, Pe.material)
                    },
                    children: (0, Rq.jsx)(tq.c, {
                      itemName: Pe.itemName,
                      amount: Pe.owned
                    })
                  }, Pe.material)))
                })]
              }, ee.kind)))
            }), (0, Rq.jsxs)("div", {
              className: Mq()("SkyblockForgeAnvil", {
                Named: null === de || void 0 === de ? void 0 : de.named
              }),
              style: {
                "--tier": null === de ? "transparent" : Re.lb[de.enchantmentTier]
              },
              children: [(0, Rq.jsxs)("div", {
                className: Mq()("SkyblockForgeAltar", {
                  Forging: null !== he
                }),
                style: null === he ? void 0 : Dy,
                children: [(0, Rq.jsxs)("div", {
                  className: Mq()("SkyblockForgeMount", {
                    Arrive: null !== Ve
                  }),
                  children: [null === de && (0, Rq.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, Rq.jsx)(tq.c, {
                      itemName: te.unformedSword,
                      amount: 0
                    })
                  }), null !== de && (0, Rq.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== de && null === he && (0, Rq.jsx)("div", {
                    ref: Le,
                    className: "SkyblockForgeFloat",
                    children: (0, Rq.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: Se
                    })
                  }), null !== de && (0, Rq.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: fN.map(((ee, Pe) => (0, Rq.jsx)("span", {
                      className: Mq()({
                        Rune: "" !== ee.rune
                      }),
                      style: ee.style,
                      children: ee.rune
                    }, Pe)))
                  }), null !== he && null !== Xe && (0, Rq.jsxs)(Rq.Fragment, {
                    children: [(0, Rq.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, Rq.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: Xe.flames.map(((ee, Pe) => (0, Rq.jsx)("span", {
                        style: ee
                      }, Pe)))
                    }), (0, Rq.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: me.current,
                      children: (0, Rq.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: Se
                      })
                    }), (0, Rq.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, Rq.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (ue >= 4 || He) && (0, Rq.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, Rq.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: Xe.sparks.map(((ee, Pe) => (0, Rq.jsx)("span", {
                        style: ee
                      }, Pe)))
                    }), (0, Rq.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, Rq.jsx)("p", {
                  className: Mq()("SkyblockForgeStatus", null === (qe = te.status) || void 0 === qe ? void 0 : qe.tone),
                  children: null === (ye = te.status) || void 0 === ye ? void 0 : ye.text
                })]
              }), null === de && (0, Rq.jsx)("p", {
                className: Mq()("SkyblockForgeName Waiting", {
                  ArriveText: Fe
                }),
                children: le(te.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== de && (0, Rq.jsx)("h3", {
                ref: xe,
                className: Mq()("SkyblockForgeName", {
                  ArriveText: Fe
                }),
                title: de.name,
                children: de.name
              }), (null === de || void 0 === de ? void 0 : de.named) && (0, Rq.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: le("skyblockGame:forgeSecret")
              }), (0, Rq.jsxs)(Fq.r, {
                className: "SkyblockForgeButton",
                disabled: !te.canForge,
                title: null === de ? void 0 : le("skyblockGame:forgeCoalOwned", {
                  owned: String(te.coalOwned)
                }),
                onClick: () => {
                  me.current = function(ee) {
                    const Pe = null === ee ? "none" : getComputedStyle(ee).transform,
                      Ne = new DOMMatrixReadOnly("none" === Pe ? void 0 : Pe);
                    return {
                      "--settle-y": `${Ne.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(Ne.b,Ne.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(Le.current), cN(), Ye.forge(!(0, pP.b)())
                },
                children: [le("skyblockGame:forgeButton"), null !== de && (0, Rq.jsxs)("span", {
                  className: Mq()("SkyblockForgeCost", {
                    Short: de.coalShort
                  }),
                  children: [(0, Rq.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, Rq.jsx)(tq.c, {
                      itemName: UN.c,
                      amount: 0
                    })
                  }), de.coalCost]
                })]
              })]
            }), (0, Rq.jsxs)("div", {
              className: Mq()("SkyblockForgeDetails", {
                Named: null === de || void 0 === de ? void 0 : de.named
              }),
              children: [(0, Rq.jsx)("p", {
                className: Mq()("SkyblockForgeLore", {
                  ArriveText: Fe
                }),
                title: null === de || void 0 === de ? void 0 : de.lore,
                children: null === de || void 0 === de ? void 0 : de.lore
              }), (0, Rq.jsxs)("dl", {
                className: Mq()("SkyblockForgeStats", {
                  ArriveText: Fe
                }),
                children: [null === de && ky.map((ee => (0, Rq.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, Rq.jsx)("dt", {
                    children: le(ee)
                  }), (0, Rq.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, ee))), null === de || void 0 === de ? void 0 : de.stats.map((ee => (0, Rq.jsxs)("div", {
                  className: Mq()("SkyblockForgeStat", {
                    Better: ee.better
                  }),
                  children: [(0, Rq.jsx)("dt", {
                    children: ee.label
                  }), (0, Rq.jsx)("dd", {
                    children: ee.value
                  })]
                }, ee.label)))]
              }), (0, Rq.jsx)("ul", {
                className: Mq()("SkyblockForgeEffects", {
                  ArriveText: Fe
                }),
                children: null === de || void 0 === de ? void 0 : de.effects.map((ee => (0, Rq.jsx)("li", {
                  children: ee
                }, ee)))
              })]
            })]
          })]
        })
      })
    }
    var Ay = Ne(66344);

    function ny(ee) {
      let {
        itemName: Pe,
        amount: Ne,
        owned: Me
      } = ee;
      return (0, Rq.jsxs)("span", {
        className: Mq()("SmugglerPackPrice", {
          Short: Ne > Me
        }),
        children: [(0, Rq.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, Rq.jsx)(tq.c, {
            itemName: Pe,
            amount: 0
          })
        }), (0, Rq.jsx)("span", {
          children: (0, sq.e)(Ne)
        })]
      })
    }

    function Uy(ee, Pe) {
      return Pe.justBought ? ee.justBought : Pe.soldOut ? ee.soldOut : ee.buy
    }

    function wy(ee) {
      let {
        keys: Pe,
        deal: Ne,
        pending: Me,
        boughtCount: qe,
        onBuy: ye
      } = ee;
      const {
        t: Ye
      } = (0, Qq.D)(), te = function(ee) {
        return ee.prices.every((ee => {
          let {
            amount: Pe,
            owned: Ne
          } = ee;
          return Pe <= Ne
        }))
      }(Ne);
      return (0, Rq.jsxs)("div", {
        className: Mq()("SmugglerPackPocket", {
          Bought: Ne.justBought,
          Unaffordable: !te,
          SoldOut: Ne.soldOut && !Ne.justBought
        }),
        children: [(0, Rq.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, Rq.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, Rq.jsx)(tq.c, {
            itemName: Ne.itemName,
            amount: 0,
            enchantmentTier: Ne.enchantmentTier
          }), Ne.amount > 1 && (0, Rq.jsx)("span", {
            className: "SmugglerPackAmount",
            children: Ye(Pe.amount, {
              amount: Ne.amount
            })
          })]
        }), (0, Rq.jsx)("h3", {
          children: Ne.displayName
        }), (0, Rq.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, Rq.jsx)("div", {
            className: "SmugglerPackPrices",
            children: Ne.prices.map((ee => (0, Rq.jsx)(ny, {
              ...ee
            }, ee.itemName)))
          }), (0, Rq.jsx)(Fq.e, {
            className: "SmugglerPackBuy",
            disabled: Ne.soldOut || !te || Me,
            onClick: () => {
              ye(Ne.slot)
            },
            children: Ye(Uy(Pe, Ne))
          })]
        })]
      }, Ne.justBought ? qe : 0)
    }

    function Ey(ee) {
      let {
        keys: Pe,
        open: Ne,
        onDismiss: Me,
        wallet: qe,
        deals: ye,
        rotatesAtMs: Ye,
        status: te,
        pending: le,
        boughtCount: se,
        onBuy: Qe,
        panelRef: xe,
        onKeyDown: Re
      } = ee;
      const {
        t: Le
      } = (0, Qq.D)(), me = (0, Ay.e)(Pe, Ye, Ne);
      return (0, Rq.jsx)(Vq.c, {
        show: Ne,
        close: Me,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, Rq.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: xe,
          onKeyDown: Re,
          children: [(0, Rq.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, Rq.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, Rq.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, Rq.jsxs)("div", {
              children: [(0, Rq.jsx)("h2", {
                id: "smugglerPackTitle",
                children: Le(Pe.title)
              }), (0, Rq.jsx)("p", {
                children: Le(Pe.intro)
              })]
            }), (0, Rq.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, Rq.jsx)("div", {
                className: "SmugglerPackWallet",
                children: qe.map((ee => {
                  let {
                    itemName: Pe,
                    amount: Ne
                  } = ee;
                  return (0, Rq.jsx)(ny, {
                    itemName: Pe,
                    amount: Ne,
                    owned: Ne
                  }, Pe)
                }))
              }), (0, Rq.jsx)(Fq.l, {
                onClick: Me
              })]
            })]
          }), (0, Rq.jsx)("div", {
            className: "SmugglerPackPockets",
            children: ye.map((ee => (0, Rq.jsx)(wy, {
              keys: Pe,
              deal: ee,
              pending: le,
              boughtCount: se,
              onBuy: Qe
            }, ee.slot)))
          }), (0, Rq.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, Rq.jsx)("span", {
              className: "SmugglerPackRotates",
              children: me
            }), null !== te && (0, Rq.jsx)("span", {
              className: Mq()("SmugglerPackStatus", te.tone),
              children: te.text
            })]
          })]
        })
      })
    }
    const Ty = "Doom Rivet",
      oy = "Doom Crest",
      gy = {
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

    function Gy(ee) {
      let {
        controller: Pe
      } = ee;
      const Ne = (0, xq.k)(PM, Pe.getSnapshot()),
        Me = Zq();
      return Ne.enabled ? (0, Rq.jsx)(Ey, {
        keys: gy,
        open: Ne.open,
        onDismiss: Pe.dismiss,
        wallet: [{
          itemName: Ty,
          amount: Ne.rivetsOwned
        }, {
          itemName: oy,
          amount: Ne.crestsOwned
        }],
        deals: Ne.deals.map((ee => ({
          ...ee,
          prices: [{
            itemName: Ty,
            amount: ee.rivets,
            owned: Ne.rivetsOwned
          }, {
            itemName: oy,
            amount: ee.crests,
            owned: Ne.crestsOwned
          }].filter((ee => {
            let {
              amount: Pe
            } = ee;
            return Pe > 0
          }))
        }))),
        rotatesAtMs: Ne.rotatesAtMs,
        status: Ne.status,
        pending: Ne.pending,
        boughtCount: Ne.boughtCount,
        onBuy: Pe.buy,
        panelRef: Me,
        onKeyDown: Sq
      }) : null
    }

    function ry(ee) {
      let {
        phase: Pe,
        className: Ne
      } = ee;
      return (0, Rq.jsx)("span", {
        className: Mq()("SkyblockMoon", `Moon-${Pe}`, Ne),
        "aria-hidden": "true"
      })
    }

    function By(ee) {
      let {
        controller: Pe
      } = ee;
      const Ne = (0, xq.k)(qM, Pe.getSnapshot()),
        {
          t: Me
        } = (0, Qq.D)();
      return Ne.enabled ? (0, Rq.jsx)(yq.f, {
        placement: "statBars",
        children: (0, Rq.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: Mq()("SkyblockPassageChip", Ne.open && "Open"),
          "aria-label": Me("skyblockGame:passageChipLabel", {
            phase: Ne.phaseName
          }),
          title: Me("skyblockGame:passageChipLabel", {
            phase: Ne.phaseName
          }),
          onMouseDown: ee => {
            ee.preventDefault()
          },
          onClick: Pe.toggle,
          children: (0, Rq.jsx)(ry, {
            phase: Ne.phase
          }, Ne.phase)
        })
      }) : null
    }

    function Cy(ee) {
      let {
        fish: Pe
      } = ee;
      return (0, Rq.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, Rq.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, Rq.jsx)(tq.c, {
            itemName: Pe.itemName,
            amount: 0
          })
        }), (0, Rq.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, Rq.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: Pe.displayName
          }), (0, Rq.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: Pe.where
          })]
        })]
      })
    }

    function fy(ee) {
      let {
        controller: Pe
      } = ee;
      const Ne = (0, xq.k)(qM, Pe.getSnapshot()),
        {
          t: Me
        } = (0, Qq.D)(),
        qe = Zq();
      return Ne.enabled ? (0, Rq.jsx)(Vq.c, {
        show: Ne.open,
        close: Pe.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Rq.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: qe,
          onKeyDown: Sq,
          children: [(0, Rq.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, Rq.jsx)(ry, {
              phase: Ne.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, Rq.jsxs)("div", {
              children: [(0, Rq.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: Me("skyblockGame:passageTitle")
              }), (0, Rq.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: Ne.phaseName
              })]
            }), (0, Rq.jsx)(Fq.l, {
              padIgnore: !0,
              onClick: Pe.dismiss
            })]
          }), (0, Rq.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: Me("skyblockGame:passageIntro")
          }), (0, Rq.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, Rq.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, Rq.jsx)("h3", {
                children: Me("skyblockGame:passageVisiting")
              }), (0, Rq.jsx)("ul", {
                className: "SkyblockPassageList",
                children: Ne.visitors.map((ee => (0, Rq.jsx)(Cy, {
                  fish: ee
                }, ee.itemName)))
              })]
            }), (0, Rq.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== Ne.resting && (0, Rq.jsxs)(Rq.Fragment, {
                children: [(0, Rq.jsx)("h3", {
                  children: Me("skyblockGame:passageResting")
                }), (0, Rq.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, Rq.jsx)(Cy, {
                    fish: Ne.resting
                  })
                })]
              }), (0, Rq.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, Rq.jsx)(ry, {
                  phase: Ne.nextPhase
                }), (0, Rq.jsx)("span", {
                  children: Ne.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function Iy() {
      return (0, Rq.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((ee => (0, Rq.jsx)("i", {
          style: {
            "--sparkle-index": ee
          }
        }, ee)))
      })
    }

    function iy(ee) {
      var Pe;
      let {
        charm: Ne,
        view: Me,
        controller: qe
      } = ee;
      const {
        t: ye
      } = (0, Qq.D)(), Ye = Me.shop, te = (null === (Pe = Me.sparkle) || void 0 === Pe ? void 0 : Pe.id) === Ne.id;
      return (0, Rq.jsxs)("li", {
        className: Mq()("SkyblockLampLightCharm", Ne.owned && "Owned", Ne.socketed && "Socketed"),
        children: [te && (0, Rq.jsx)(Iy, {}, Me.sparkle.count), (0, Rq.jsx)("h4", {
          children: Ne.name
        }), (0, Rq.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: Ne.effect
        }), (0, Rq.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: Ne.lines.map((ee => (0, Rq.jsxs)("li", {
            className: Mq()("SkyblockLampLightOddsLine", "better" === ee.tone ? "Better" : "worse" === ee.tone ? "Worse" : "Same"),
            children: [(0, Rq.jsx)("span", {
              className: "Before",
              children: ee.before
            }), (0, Rq.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, Rq.jsx)("span", {
              className: "After",
              children: ee.after
            })]
          }, ee.label)))
        }), (0, Rq.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: Ne.owned ? Ne.socketed ? (0, Rq.jsxs)(Rq.Fragment, {
            children: [(0, Rq.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: ye("skyblockGame:lampLightSocketed")
            }), (0, Rq.jsx)(Fq.Z, {
              disabled: !Me.canCommand,
              ariaLabel: ye("skyblockGame:lampLightRemoveLabel", {
                charm: Ne.name
              }),
              onClick: () => {
                qe.socket(null)
              },
              children: ye("skyblockGame:lampLightRemove")
            })]
          }) : (0, Rq.jsx)(Fq.e, {
            disabled: !Me.canCommand || !Ye.heldRod,
            ariaLabel: ye("skyblockGame:lampLightSocketLabel", {
              charm: Ne.name
            }),
            onClick: () => {
              qe.socket(Ne.id)
            },
            children: ye("skyblockGame:lampLightSocket")
          }) : (0, Rq.jsx)(Fq.e, {
            disabled: !Me.canCommand || !Ne.affordable,
            ariaLabel: ye("skyblockGame:lampLightBuyLabel", {
              item: Ne.name,
              cost: Ne.cost
            }),
            onClick: () => {
              qe.buy(Ne.id)
            },
            children: Ne.cost
          })
        })]
      })
    }

    function Oy(ee) {
      var Pe;
      let {
        tint: Ne,
        view: Me,
        controller: qe
      } = ee;
      const {
        t: ye
      } = (0, Qq.D)();
      return (0, Rq.jsxs)("li", {
        className: Mq()("SkyblockLampLightTint", Ne.wearing && "Wearing"),
        style: {
          "--tint-colour": Ne.colour
        },
        children: [(null === (Pe = Me.sparkle) || void 0 === Pe ? void 0 : Pe.id) === Ne.id && (0, Rq.jsx)(Iy, {}, Me.sparkle.count), (0, Rq.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, Rq.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: Ne.name
        }), Ne.wearing ? (0, Rq.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: ye("skyblockGame:lampLightWearing")
        }) : (0, Rq.jsx)(Fq.e, {
          disabled: !Me.canCommand || !Ne.owned && !Ne.affordable,
          ariaLabel: Ne.owned ? ye("skyblockGame:lampLightWearLabel", {
            tint: Ne.name
          }) : ye("skyblockGame:lampLightBuyLabel", {
            item: Ne.name,
            cost: Ne.cost
          }),
          onClick: () => {
            Ne.owned ? qe.wearTint(Ne.id) : qe.buy(Ne.id)
          },
          children: Ne.owned ? ye("skyblockGame:lampLightWear") : Ne.cost
        })]
      })
    }

    function cy(ee) {
      let {
        controller: Pe
      } = ee;
      const Ne = (0, xq.k)(HM, Pe.getSnapshot()),
        {
          t: Me
        } = (0, Qq.D)(),
        qe = Ne.shop;
      return (0, Rq.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, Rq.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, Rq.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: Ne.balance
          }), (0, Rq.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": Ne.releasing,
            className: Mq()("SkyblockLampLightSwitch", Ne.releasing && "On"),
            disabled: Ne.releasing ? "ready" !== Ne.status : !Ne.canCommand,
            onClick: () => {
              Pe.setRelease(!Ne.releasing)
            },
            children: [(0, Rq.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, Rq.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), Me("skyblockGame:lampLightRelease")]
          }), (0, Rq.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: Me("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== Ne.notice && (0, Rq.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: Ne.notice
        }), null !== qe && (0, Rq.jsxs)(Rq.Fragment, {
          children: [(0, Rq.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, Rq.jsx)("h3", {
              children: Me("skyblockGame:lampLightCharms")
            }), (0, Rq.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: qe.oddsFor
            }), (0, Rq.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((ee => (0, Rq.jsx)("button", {
                type: "button",
                "aria-pressed": Ne.situation === ee,
                className: Mq()("SkyblockLampLightSituation", Ne.situation === ee && "Selected"),
                onClick: () => {
                  Pe.setSituation(ee)
                },
                children: Me("open" === ee ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, ee)))
            })]
          }), !qe.heldRod && (0, Rq.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: Me("skyblockGame:lampLightHoldRod")
          }), (0, Rq.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: qe.charms.map((ee => (0, Rq.jsx)(iy, {
              charm: ee,
              view: Ne,
              controller: Pe
            }, ee.id)))
          }), (0, Rq.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, Rq.jsx)("h3", {
              children: Me("skyblockGame:lampLightTints")
            })
          }), (0, Rq.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, Rq.jsxs)("li", {
              className: Mq()("SkyblockLampLightTint", "Islands", qe.wearingIslandColours && "Wearing"),
              children: [(0, Rq.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, Rq.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: Me("skyblockGame:lampLightIslandColours")
              }), qe.wearingIslandColours ? (0, Rq.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: Me("skyblockGame:lampLightWearing")
              }) : (0, Rq.jsx)(Fq.e, {
                disabled: !Ne.canCommand,
                ariaLabel: Me("skyblockGame:lampLightWearLabel", {
                  tint: Me("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  Pe.wearTint(null)
                },
                children: Me("skyblockGame:lampLightWear")
              })]
            }), qe.tints.map((ee => (0, Rq.jsx)(Oy, {
              tint: ee,
              view: Ne,
              controller: Pe
            }, ee.id)))]
          })]
        })]
      })
    }

    function ay(ee) {
      let {
        controller: Pe
      } = ee;
      const Ne = (0, xq.k)(HM, Pe.getSnapshot()),
        {
          t: Me
        } = (0, Qq.D)();
      return Ne.releasing ? (0, Rq.jsx)(yq.f, {
        children: (0, Rq.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            Pe.setRelease(!1)
          },
          children: [(0, Rq.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, Rq.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [Me("skyblockGame:lampLightReleasing"), " \xb7 ", Ne.balance]
          }), (0, Rq.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: Me("skyblockGame:lampLightKeepCatches")
          }), null !== Ne.gained && (0, Rq.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: Ne.gained.text
          }, Ne.gained.count)]
        })
      }) : null
    }

    function by(ee) {
      let {
        island: Pe,
        view: Ne,
        aim: Me
      } = ee;
      const {
        t: qe
      } = (0, Qq.D)(), ye = Pe.featuredFish;
      return (0, Rq.jsxs)("li", {
        className: Mq()("SkyblockKeepersChairIsland", `Island-${Pe.id}`, Pe.favoured && "Aimed", !Pe.relit && "Dark"),
        children: [(0, Rq.jsx)("h3", {
          children: Pe.name
        }), Pe.relit && null !== ye ? (0, Rq.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, Rq.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: qe("skyblockGame:keepersChairTideNotice")
          }), (0, Rq.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, Rq.jsx)(tq.c, {
              itemName: ye.itemName,
              amount: 0
            })
          }), (0, Rq.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: ye.displayName
          })]
        }) : (0, Rq.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, Rq.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: qe("skyblockGame:keepersChairDark")
          })
        }), Pe.relit && (Pe.favoured ? (0, Rq.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: qe("skyblockGame:keepersChairAimed")
        }) : (0, Rq.jsx)(Fq.e, {
          className: "SkyblockKeepersChairAim",
          disabled: !Ne.canAim,
          ariaLabel: qe("skyblockGame:keepersChairAimLabel", {
            island: Pe.name
          }),
          onClick: () => {
            Me(Pe.id)
          },
          children: qe("skyblockGame:keepersChairAim")
        }))]
      }, Pe.favoured ? Ne.aimedCount : 0)
    }

    function eY(ee) {
      let {
        controller: Pe,
        lampLight: Ne
      } = ee;
      const Me = (0, xq.k)(sM, Pe.getSnapshot()),
        qe = (0, xq.k)(HM, Ne.getSnapshot()),
        [ye, Ye] = (0, je.useState)("lamp"),
        {
          t: te
        } = (0, Qq.D)(),
        le = Zq();
      if (!Me.enabled) return null;
      const se = "light" === ye && qe.enabled;
      return (0, Rq.jsx)(Vq.c, {
        show: Me.open,
        close: Pe.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Rq.jsxs)("section", {
          className: Mq()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", se && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: le,
          onKeyDown: Sq,
          children: [(0, Rq.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, Rq.jsxs)("div", {
              children: [(0, Rq.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: te("skyblockGame:keepersChairTitle")
              }), (0, Rq.jsx)("p", {
                children: te(se ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, Rq.jsx)(Fq.l, {
              padIgnore: !0,
              ariaLabel: te("skyblockGame:keepersChairClose"),
              onClick: Pe.dismiss
            })]
          }), qe.enabled && (0, Rq.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((ee => (0, Rq.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === ee === se,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === ee === se ? "true" : void 0,
              className: Mq()("SkyblockKeepersChairTab", "light" === ee === se && "Selected"),
              onClick: () => {
                Ye(ee)
              },
              children: [te("lamp" === ee ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === ee && (0, Rq.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: qe.balance
              })]
            }, ee)))
          }), (0, Rq.jsx)("div", {
            className: "SkyblockKeepersChairTabPanel",
            "data-pad-tab-panel": !0,
            children: se ? (0, Rq.jsx)(cy, {
              controller: Ne
            }) : (0, Rq.jsx)(PY, {
              view: Me,
              controller: Pe
            })
          })]
        })
      })
    }

    function PY(ee) {
      let {
        view: Pe,
        controller: Ne
      } = ee;
      const {
        t: Me
      } = (0, Qq.D)();
      return (0, Rq.jsxs)(Rq.Fragment, {
        children: [(0, Rq.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: Pe.islands.map((ee => (0, Rq.jsx)(by, {
            island: ee,
            view: Pe,
            aim: Ne.aim
          }, ee.id)))
        }), null !== Pe.almanac && (0, Rq.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, Rq.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: Me("skyblockGame:passageTitle")
          }), (0, Rq.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, Rq.jsx)(ry, {
              phase: Pe.almanac.phase
            }), Pe.almanac.phaseName]
          }), (0, Rq.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, Rq.jsx)(ry, {
              phase: Pe.almanac.nextPhase
            }), Pe.almanac.next]
          })]
        }), (0, Rq.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, Rq.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: Me("skyblockGame:keepersChairFavour")
          }), Pe.aimed && (0, Rq.jsx)(Fq.Z, {
            className: "SkyblockKeepersChairRest",
            disabled: !Pe.canAim,
            onClick: () => {
              Ne.aim(null)
            },
            children: Me("skyblockGame:keepersChairRest")
          })]
        }), null !== Pe.status && (0, Rq.jsx)("p", {
          className: Mq()("SkyblockKeepersChairStatus", "refused" === Pe.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: Pe.status.text
        })]
      })
    }

    function NY(ee) {
      let {
        controller: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Qq.D)(), Me = (0, xq.k)(xM, Pe.getSnapshot());
      if (!Me.enabled) return null;
      const qe = Me.freshCount > 0 ? Ne("skyblockGame:reachLogOpenNews", {
        count: Me.freshCount
      }) : Ne("skyblockGame:reachLogOpen");
      return (0, Rq.jsx)(yq.f, {
        placement: "statBars",
        children: (0, Rq.jsxs)("button", {
          type: "button",
          className: Mq()("SkyblockReachLogButton", Me.freshCount > 0 && "HasNews", Me.pending && "Pending"),
          "aria-label": qe,
          title: qe,
          onClick: Pe.ask,
          children: [Me.news && (0, Rq.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${Me.newsToken}`), (0, Rq.jsx)("span", {
            className: Mq()("SkyblockReachLogIcon", Me.news && "Jump"),
            "aria-hidden": "true",
            children: (0, Rq.jsx)(tq.c, {
              itemName: LM,
              amount: 0
            })
          }, `icon:${Me.newsToken}`), Me.freshCount > 0 && (0, Rq.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: Me.freshCount
          })]
        })
      })
    }

    function MY(ee) {
      let {
        gift: Pe
      } = ee;
      return (0, Rq.jsx)("li", {
        className: Mq()("SkyblockRegularsGift", Pe.given && "Given"),
        children: Pe.text
      })
    }

    function qY(ee) {
      let {
        regular: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Qq.D)();
      return (0, Rq.jsxs)("li", {
        className: Mq()("SkyblockRegularsCard", Pe.tagged ? "Tagged" : "Untagged", Pe.resting && "Resting"),
        children: [(0, Rq.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, Rq.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: Pe.fishName,
            children: (0, Rq.jsx)(tq.c, {
              itemName: Pe.itemName,
              amount: 0
            })
          }), (0, Rq.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, Rq.jsx)("h3", {
              children: Pe.name
            }), (0, Rq.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: Pe.fishName
            })]
          })]
        }), (0, Rq.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: Pe.line
        }), (0, Rq.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, Rq.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: Pe.size
          }), Pe.tagged && (0, Rq.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: Pe.resting ? Ne("skyblockGame:regularsResting") : Pe.meetings
          })]
        }), (0, Rq.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: Pe.chance
        }), (0, Rq.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: Pe.gifts.map((ee => (0, Rq.jsx)(MY, {
            gift: ee
          }, ee.text)))
        }), Pe.history.length > 0 && (0, Rq.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: Pe.history.map(((ee, Pe) => (0, Rq.jsx)("li", {
            children: ee
          }, Pe)))
        })]
      })
    }

    function yY(ee) {
      let {
        controller: Pe,
        island: Ne
      } = ee;
      const {
        t: Me
      } = (0, Qq.D)(), qe = (0, xq.k)(UM, Pe.getSnapshot()), ye = qe.islands.find((ee => ee.id === Ne));
      if (!qe.enabled || void 0 === ye) return null;
      const Ye = Me("skyblockGame:regularsOpen");
      return (0, Rq.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": Ye,
        title: Ye,
        onClick: () => {
          Pe.openIsland(Ne)
        },
        children: [(0, Rq.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: Me("skyblockGame:regularsTitle")
        }), ye.regulars.map((ee => (0, Rq.jsx)("span", {
          className: Mq()("SkyblockRegularsStripIcon", ee.tagged && "Tagged"),
          title: ee.name,
          children: (0, Rq.jsx)(tq.c, {
            itemName: ee.itemName,
            amount: 0
          })
        }, ee.id)))]
      })
    }

    function YY(ee) {
      var Pe;
      let {
        controller: Ne
      } = ee;
      const Me = (0, xq.k)(UM, Ne.getSnapshot()),
        {
          t: qe
        } = (0, Qq.D)(),
        ye = Zq();
      if (!Me.enabled) return null;
      const Ye = null !== (Pe = Me.islands.find((ee => ee.id === Me.selected))) && void 0 !== Pe ? Pe : null;
      return (0, Rq.jsx)(Vq.c, {
        show: Me.open,
        close: Ne.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Rq.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: ye,
          onKeyDown: Sq,
          children: [(0, Rq.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, Rq.jsxs)("div", {
              children: [(0, Rq.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: qe("skyblockGame:regularsTitle")
              }), (0, Rq.jsx)("p", {
                children: qe("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, Rq.jsx)(Fq.l, {
              padIgnore: !0,
              onClick: Ne.dismiss
            })]
          }), (0, Rq.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: Me.islands.map((ee => {
              const Pe = ee.id === Me.selected;
              return (0, Rq.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": Pe,
                "data-pad-tab": !0,
                "data-pad-selected": Pe ? "true" : void 0,
                className: Mq()("SkyblockReachLogTab", `Island-${ee.id}`, Pe && "Selected", ee.charm.given && "GoldPage"),
                onClick: () => {
                  Ne.selectIsland(ee.id)
                },
                children: (0, Rq.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: ee.name
                })
              }, ee.id)
            }))
          }), (0, Rq.jsxs)("div", {
            className: Mq()("SkyblockRegularsPage", null !== Ye && `Island-${Ye.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [(0, Rq.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: qe("skyblockGame:regularsHow")
            }), null !== Ye && (0, Rq.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: Ye.regulars.map((ee => (0, Rq.jsx)(qY, {
                regular: ee
              }, ee.id)))
            })]
          }), null !== Ye && (0, Rq.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, Rq.jsx)("span", {
              className: Mq()("SkyblockRegularsCharm", Ye.charm.given && "Given"),
              children: Ye.charm.text
            })
          })]
        })
      })
    }
    const tY = [{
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
      lY = Array.from({
        length: 6
      }, ((ee, Pe) => ({
        "--x": `${(88*(.618034*Pe%1)).toFixed(1)}%`,
        "--y": `${(10+37*Pe%70).toFixed(1)}%`,
        "--size": 7 + Pe % 3 * 3 + "rem",
        "--drift-x": 3 * (Pe % 3 - 1) + "rem",
        "--drift-y": 2 * (Pe % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + Pe % 4 * 3 + "s",
        "--delay": 2.5 * -Pe + "s"
      }))),
      sY = Array.from({
        length: 14
      }, ((ee, Pe) => ({
        "--left": `${(3+94*((.618034*Pe+.3)%1)).toFixed(1)}%`,
        "--size": 4 + Pe % 4 * 2 + "px",
        "--sway": Pe % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*Pe%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*Pe%12).toFixed(2)}s`
      }))),
      QY = (0, je.memo)((function(ee) {
        let {
          island: Pe
        } = ee;
        return (0, Rq.jsxs)("div", {
          className: Mq()("SkyblockReachLogDepths", null !== Pe && `Island-${Pe}`),
          "aria-hidden": "true",
          children: [tY.map(((ee, Pe) => (0, Rq.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: ee
          }, `shaft${Pe}`))), lY.map(((ee, Pe) => (0, Rq.jsx)("span", {
            className: Mq()("SkyblockReachLogMote", Pe % 2 === 1 && "Violet"),
            style: ee
          }, `mote${Pe}`))), sY.map(((ee, Pe) => (0, Rq.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: ee
          }, `bubble${Pe}`)))]
        })
      })),
      xY = 100;

    function RY(ee) {
      let {
        view: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Qq.D)();
      if (null === Pe || 0 === Pe.total) return null;
      const Me = xY * Pe.aspect,
        qe = Ne("skyblockGame:hiddenWatersCount", {
          found: Pe.found,
          total: Pe.total
        });
      return (0, Rq.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${Ne("skyblockGame:hiddenWatersTitle")}: ${qe}`,
        children: [(0, Rq.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${Me}`,
          "aria-hidden": "true",
          children: [Pe.islands.map(((ee, Pe) => (0, Rq.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (ee.left + ee.width / 2) * xY,
            cy: (ee.top + ee.height / 2) * Me,
            rx: ee.width / 2 * xY,
            ry: ee.height / 2 * Me
          }, Pe))), Pe.pins.map(((ee, Pe) => (0, Rq.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: ee.left * xY,
            cy: ee.top * Me,
            r: 13
          }, Pe)))]
        }), (0, Rq.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, Rq.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: Ne("skyblockGame:hiddenWatersTitle")
          }), (0, Rq.jsx)("span", {
            className: Pe.found === Pe.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: qe
          })]
        })]
      })
    }

    function LY(ee) {
      let {
        view: Pe,
        island: Ne
      } = ee;
      const {
        t: Me
      } = (0, Qq.D)(), qe = null === Pe || void 0 === Pe ? void 0 : Pe.glimpses.get(Ne);
      return void 0 === qe || 0 === qe.length ? null : (0, Rq.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, Rq.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: Me("skyblockGame:hiddenWatersGlimpsed")
        }), (0, Rq.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: qe.map((ee => (0, Rq.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, Rq.jsx)(tq.c, {
              itemName: ee,
              amount: 0
            })
          }, ee)))
        })]
      })
    }
    const mY = ["Bronze", "Silver", "Gold"],
      hY = [{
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
      uY = hY.slice(0, 2);

    function HY(ee) {
      return ee ? hY : uY
    }

    function XY(ee) {
      let {
        fish: Pe,
        letGoShown: Ne
      } = ee;
      const {
        t: Me
      } = (0, Qq.D)();
      return (0, Rq.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [mY.map(((ee, Ne) => {
          const qe = Ne < Pe.marks;
          return (0, Rq.jsx)("span", {
            className: Mq()("SkyblockReachLogPip", ee, qe && "Earned", qe && Pe.fresh && Ne === Pe.marks - 1 && "Newest"),
            title: Me(RM[Ne])
          }, ee)
        })), (0, Rq.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), HY(Ne).map(((ee, Ne) => (0, Rq.jsx)("span", {
          className: Mq()("SkyblockReachLogRibbon", ee.className, !0 === Pe.ribbons[Ne] && "Earned"),
          title: Me(ee.titleKey)
        }, ee.className)))]
      })
    }

    function dY(ee) {
      let {
        letGoShown: Pe,
        haloShown: Ne
      } = ee;
      const {
        t: Me
      } = (0, Qq.D)();
      return (0, Rq.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, Rq.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Me("skyblockGame:reachLogMarks"),
          children: [(0, Rq.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), Me("skyblockGame:reachLogLegendMarks")]
        }), HY(Pe).map((ee => (0, Rq.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Me(ee.titleKey),
          children: [(0, Rq.jsx)("span", {
            className: Mq()("SkyblockReachLogRibbon", ee.className, "Earned")
          }), Me(ee.legendKey)]
        }, ee.className))), (0, Rq.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Me("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, Rq.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), Me("skyblockGame:reachLogLegendGlimmer")]
        }), Ne && (0, Rq.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Me("skyblockGame:reachLogHaloTitle"),
          children: [(0, Rq.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), Me("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function VY(ee) {
      let {
        returner: Pe
      } = ee;
      return (0, Rq.jsxs)("div", {
        className: Mq()("SkyblockReachLogReturner", Pe.back && "Back"),
        children: [(0, Rq.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, Rq.jsx)(tq.c, {
            itemName: Pe.itemName,
            amount: 0
          })
        }), (0, Rq.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: Pe.line
        })]
      })
    }

    function FY(ee) {
      let {
        fish: Pe,
        letGoShown: Ne
      } = ee;
      const {
        t: Me
      } = (0, Qq.D)();
      return (0, Rq.jsxs)("li", {
        className: Mq()("SkyblockReachLogCard", Pe.caught ? "Caught" : "Unknown", Pe.marks >= 3 && "GoldCard", Pe.fresh && "Fresh", Pe.visitor && "Visitor"),
        children: [Pe.visitor && (0, Rq.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: Me("skyblockGame:reachLogVisitor")
        }), Pe.fresh && Array.from({
          length: 4
        }, ((ee, Pe) => (0, Rq.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, Pe))), (0, Rq.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [Pe.halo && (0, Rq.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: Me("skyblockGame:reachLogHaloTitle")
          }), (0, Rq.jsx)(tq.c, {
            itemName: Pe.itemName,
            amount: 0
          }), Pe.glimmer && (0, Rq.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: Me("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, Rq.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: Pe.name
        }), (0, Rq.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: Pe.chance
        }), (0, Rq.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: Pe.best
        }), (0, Rq.jsx)(XY, {
          fish: Pe,
          letGoShown: Ne
        })]
      })
    }

    function SY(ee) {
      let {
        page: Pe,
        letGoShown: Ne,
        hiddenWaters: Me
      } = ee;
      const {
        t: qe
      } = (0, Qq.D)();
      return Pe.awake ? (0, Rq.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: Pe.fish.map((ee => (0, Rq.jsx)(FY, {
          fish: ee,
          letGoShown: Ne
        }, ee.itemName)))
      }) : (0, Rq.jsxs)(Rq.Fragment, {
        children: [(0, Rq.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: qe("skyblockGame:reachLogAsleep")
        }), (0, Rq.jsx)(LY, {
          view: Me,
          island: Pe.id
        })]
      })
    }

    function ZY(ee) {
      var Pe, Ne;
      let {
        controller: Me,
        regulars: qe,
        hiddenWaters: ye
      } = ee;
      const Ye = (0, xq.k)(xM, Me.getSnapshot()),
        te = function(ee) {
          return (0, xq.k)(gM, ee.getSnapshot())
        }(ye),
        le = (0, xq.k)(UM, qe.getSnapshot()),
        {
          t: se
        } = (0, Qq.D)(),
        Qe = Zq();
      if (!Ye.enabled) return null;
      const xe = null !== (Pe = Ye.pages.find((ee => ee.id === Ye.selected))) && void 0 !== Pe ? Pe : null;
      return (0, Rq.jsx)(Vq.c, {
        show: Ye.open,
        close: Me.dismiss,
        togglePointerLock: !1,
        className: Mq()("SkyblockSkillsOverlay", le.open && "SkyblockReachLogUnderLedger"),
        children: (0, Rq.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: Qe,
          onKeyDown: Sq,
          children: [(0, Rq.jsx)(QY, {
            island: null !== (Ne = null === xe || void 0 === xe ? void 0 : xe.id) && void 0 !== Ne ? Ne : null
          }), (0, Rq.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, Rq.jsxs)("div", {
              children: [(0, Rq.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: se("skyblockGame:reachLogTitle")
              }), (0, Rq.jsx)("p", {
                children: se("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, Rq.jsx)(RY, {
              view: te
            }), (0, Rq.jsx)(Fq.l, {
              padIgnore: !0,
              onClick: Me.dismiss
            })]
          }), (0, Rq.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: Ye.pages.map((ee => {
              const Pe = ee.id === Ye.selected,
                Ne = ee.fish.some((ee => ee.fresh));
              return (0, Rq.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": Pe,
                "data-pad-tab": !0,
                "data-pad-selected": Pe ? "true" : void 0,
                className: Mq()("SkyblockReachLogTab", `Island-${ee.id}`, Pe && "Selected", !ee.awake && "Asleep", ee.gold && "GoldPage", Ne && "HasNews"),
                onClick: () => {
                  Me.selectPage(ee.id)
                },
                children: [(0, Rq.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: ee.name
                }), ee.awake && (0, Rq.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: se("skyblockGame:reachLogCaughtCount", {
                    caught: ee.caught,
                    total: ee.total
                  })
                })]
              }, ee.id)
            }))
          }), (0, Rq.jsxs)("div", {
            className: Mq()("SkyblockReachLogPage", null !== xe && `Island-${xe.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [null !== xe && (0, Rq.jsx)(SY, {
              page: xe,
              letGoShown: Ye.letGoShown,
              hiddenWaters: te
            }), !0 === (null === xe || void 0 === xe ? void 0 : xe.awake) && null !== xe.returner && (0, Rq.jsx)(VY, {
              returner: xe.returner
            }), !0 === (null === xe || void 0 === xe ? void 0 : xe.awake) && (0, Rq.jsx)(yY, {
              controller: qe,
              island: xe.id
            })]
          }), (0, Rq.jsx)("footer", {
            className: Mq()("SkyblockReachLogFooter", null !== xe && `Island-${xe.id}`, !0 === (null === xe || void 0 === xe ? void 0 : xe.gold) && "GoldPage"),
            children: !0 === (null === xe || void 0 === xe ? void 0 : xe.gold) ? (0, Rq.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: se("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, Rq.jsxs)(Rq.Fragment, {
              children: [(0, Rq.jsx)(dY, {
                letGoShown: Ye.letGoShown,
                haloShown: !0 === (null === xe || void 0 === xe ? void 0 : xe.fish.some((ee => ee.halo)))
              }), (0, Rq.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: se("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var jY = Ne(7889);

    function KY(ee) {
      let {
        conversation: Pe,
        completedLabel: Ne
      } = ee;
      return (0, Rq.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, Rq.jsxs)("header", {
          children: [(0, Rq.jsx)("h3", {
            children: Pe.questName
          }), Pe.completed && (0, Rq.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: Ne
          })]
        }), Pe.lines.map((ee => (0, Rq.jsx)(jY.b, {
          display: ee.display
        }, ee.key)))]
      })
    }

    function zY(ee) {
      let {
        controller: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Qq.D)(), Me = (0, xq.k)(rM, Pe.getSnapshot()), qe = Zq();
      if (!Me.enabled) return null;
      const ye = !Me.loading && 0 === Me.conversations.length;
      return (0, Rq.jsx)(Vq.c, {
        show: Me.open,
        close: Pe.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Rq.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: qe,
          onKeyDown: Sq,
          children: [(0, Rq.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Rq.jsxs)("div", {
              children: [(0, Rq.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: Ne("skyblockDialogue:title")
              }), (0, Rq.jsx)("p", {
                children: Ne("skyblockDialogue:intro")
              })]
            }), (0, Rq.jsx)(Fq.l, {
              padIgnore: !0,
              onClick: Pe.dismiss
            })]
          }), (0, Rq.jsxs)("div", {
            className: Mq()("SkyblockDialogueBody", {
              SingleColumn: null !== Me.questFocus || 0 === Me.characters.length
            }),
            children: [null === Me.questFocus && Me.characters.length > 0 && (0, Rq.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: Me.characters.map((ee => (0, Rq.jsx)(Fq.e, {
                className: Mq()("SkyblockDialogueCharacter", {
                  Selected: ee.selected
                }),
                onClick: () => {
                  Pe.selectCharacter(ee.id)
                },
                children: (0, Rq.jsx)(lq.b, {
                  text: ee.styling
                })
              }, ee.id)))
            }), (0, Rq.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== Me.questFocus && (0, Rq.jsx)(Fq.e, {
                className: "SkyblockDialogueBack",
                onClick: Pe.showCharacters,
                children: Ne("skyblockDialogue:allCharacters")
              }), Me.loading && (0, Rq.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: Ne("skyblockDialogue:loading")
              }), ye && (0, Rq.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: Ne(null === Me.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), Me.conversations.map((ee => (0, Rq.jsx)(KY, {
                conversation: ee,
                completedLabel: Me.completedLabel
              }, ee.questId)))]
            })]
          })]
        })
      })
    }

    function WY(ee) {
      let {
        controller: Pe
      } = ee;
      const Ne = (0, xq.k)(iM, Pe.getSnapshot()),
        {
          t: Me
        } = (0, Qq.D)(),
        qe = Zq();
      return Ne.enabled ? (0, Rq.jsx)(Vq.c, {
        show: Ne.open,
        close: Pe.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Rq.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: qe,
          onKeyDown: Sq,
          children: [(0, Rq.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Rq.jsxs)("div", {
              children: [(0, Rq.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: Me("skyblockGame:autographBook")
              }), (0, Rq.jsx)("p", {
                children: Me("skyblockGame:autographBookIntro")
              })]
            }), (0, Rq.jsx)(Fq.l, {
              padIgnore: !0,
              onClick: Pe.dismiss
            })]
          }), (0, Rq.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, Rq.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, Rq.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, Rq.jsx)("strong", {
                  children: Ne.total
                }), (0, Rq.jsx)("span", {
                  children: Me("skyblockGame:autographTotal")
                })]
              }), (0, Rq.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, Rq.jsx)("strong", {
                  children: Ne.rankTotal
                }), (0, Rq.jsx)("span", {
                  children: Me("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === Ne.entries.length ? (0, Rq.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: Me("skyblockGame:autographBookEmpty")
            }) : (0, Rq.jsx)("ul", {
              className: "SkyblockAutographList",
              children: Ne.entries.map((ee => (0, Rq.jsxs)("li", {
                className: Mq()("SkyblockAutograph", {
                  Ranked: null !== ee.rank
                }),
                style: null === ee.rank ? void 0 : {
                  color: ee.rank.colour
                },
                children: [null !== ee.rank && (0, Rq.jsx)(Gq.b, {
                  className: "SkyblockAutographRankIcon",
                  name: ee.rank.icon,
                  kit: (0, Gq.c)(ee.rank.icon)
                }), (0, Rq.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, Rq.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: ee.name
                  }), (0, Rq.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== ee.rank && (0, Rq.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: ee.rank.label
                    }), (0, Rq.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: ee.signedOn
                    })]
                  })]
                })]
              }, ee.key)))
            })]
          })]
        })
      }) : null
    }
    const kY = (0, je.memo)((function(ee) {
        let {
          controller: Pe
        } = ee;
        return (0, Rq.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: Pe.display.mountWaypoint,
          children: [(0, Rq.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, Rq.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, Rq.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, Rq.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, Rq.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, Rq.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      DY = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function JY(ee) {
      return "next" === ee.phase ? "\u2192" : DY[ee.kind]
    }
    const vY = (0, je.memo)((function(ee) {
      let {
        controller: Pe,
        display: Ne
      } = ee;
      const Me = (0, xq.k)(IP, Pe.getNotificationSnapshot()),
        [qe, ye] = (0, je.useState)(!1);
      return (0, xq.i)("qteStateUpdated", (ee => {
        ye(ee.isActive)
      })), (0, Rq.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (qe ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [Me && (0, Rq.jsxs)("div", {
          className: `SkyblockQuestNotification ${Me.kind} ${Me.phase}`,
          style: {
            "--quest-notification-duration": `${Me.durationMs}ms`,
            ...Me.accent && {
              "--quest-notification-accent": Me.accent
            }
          },
          children: [(0, Rq.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (Me.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, Rq.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: JY(Me)
            }), Me.iconItem && (0, Rq.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, Rq.jsx)(tq.c, {
                itemName: Me.iconItem,
                amount: 0
              })
            })]
          }), (0, Rq.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, Rq.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: Me.title
            }), (0, Rq.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, Rq.jsx)(nq.c, {
                text: Me.name
              })
            }), Me.description && (0, Rq.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, Rq.jsx)(nq.c, {
                text: Me.description
              })
            }), Me.reward && (0, Rq.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, Rq.jsx)(nq.c, {
                text: Me.reward
              })
            })]
          })]
        }, Me.token), (null === Me || void 0 === Me ? void 0 : Me.waypointNameKey) && (0, Rq.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": Me.waypointNameKey,
          "data-notification-token": Me.token,
          ref: Ne.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${Me.token}`)]
      })
    }));

    function pY(ee) {
      const Pe = parseInt(ee.replace("#", ""), 16);
      return `${Pe>>16&255}, ${Pe>>8&255}, ${255&Pe}`
    }
    const AY = (0, je.memo)((function(ee) {
      let {
        controller: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Qq.D)(), Me = (0, xq.k)(VN, Pe.getSnapshot());
      if (!Me) return null;
      const qe = "arrival" === Me.phase;
      return (0, Rq.jsxs)("div", {
        className: Mq()("SkyblockPortalTransit", {
          Departure: !qe,
          Arrival: qe
        }),
        style: {
          "--portal-rgb": pY(Me.colour),
          "--portal-duration": `${Me.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Rq.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, Rq.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            Pe.finishArrival(Me.token)
          }
        }), (0, Rq.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, Rq.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !qe && (0, Rq.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: Ne("skyblockGame:portalTransitHeading")
          }), (0, Rq.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: Ne(Me.zoneNameKey)
          })]
        })]
      }, Me.token)
    }));

    function nY() {
      const ee = document.querySelector(".SkyblockHudCoins"),
        Pe = null === ee || void 0 === ee ? void 0 : ee.getBoundingClientRect();
      return Pe && Pe.width > 0 ? {
        x: Pe.left + Math.min(Pe.width, 24) / 2,
        y: Pe.top + Pe.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function UY(ee) {
      return {
        x: ee.left + ee.width / 2,
        y: ee.top + ee.height / 2
      }
    }

    function wY() {
      var ee;
      const Pe = null === (ee = document.querySelector(".HotBar")) || void 0 === ee ? void 0 : ee.getBoundingClientRect();
      return Pe && Pe.width > 0 ? UY(Pe) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function EY(ee) {
      let {
        items: Pe,
        origins: Ne,
        target: Me
      } = ee;
      return (0, Rq.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: Pe.map(((ee, Pe) => {
          const qe = Ne[Pe];
          return (0, Rq.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${qe.x}px`,
              top: `${qe.y}px`,
              "--item-dx": Me.x - qe.x + "px",
              "--item-dy": Me.y - qe.y + "px",
              "--item-delay": 2e3 + 160 * Pe + "ms",
              "--item-flight": "700ms"
            },
            children: (0, Rq.jsx)(tq.c, {
              itemName: ee.dailyRewardItemName,
              amount: 0
            })
          }, ee.dailyRewardItemName)
        }))
      })
    }

    function TY(ee, Pe) {
      const Ne = -Math.PI / 2 + 1.25 * (ee / (Pe - 1) * 2 - 1),
        Me = 70 + ee % 3 * 22;
      return {
        x: Math.cos(Ne) * Me,
        y: Math.sin(Ne) * Me * .7
      }
    }

    function oY(ee) {
      let {
        origin: Pe,
        target: Ne,
        count: Me
      } = ee;
      const qe = [];
      for (let ye = 0; ye < Me; ye++) {
        const ee = TY(ye, Me);
        qe.push((0, Rq.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${Pe.x}px`,
            top: `${Pe.y}px`,
            "--coin-bx": `${ee.x}px`,
            "--coin-by": `${ee.y}px`,
            "--coin-dx": Ne.x - Pe.x + "px",
            "--coin-dy": Ne.y - Pe.y + "px",
            "--coin-delay": `${zN(ye,Me)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, Rq.jsx)(tq.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, ye))
      }
      return (0, Rq.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: qe
      })
    }

    function gY(ee) {
      let {
        day: Pe
      } = ee;
      const Ne = Ke[Pe - 1];
      return (0, Rq.jsxs)(Rq.Fragment, {
        children: [(0, Rq.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, Rq.jsx)(tq.c, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, sq.e)(Ne.dailyRewardCoins)]
        }), Ne.dailyRewardItems.map((ee => (0, Rq.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, Rq.jsx)(tq.c, {
            itemName: ee.dailyRewardItemName,
            amount: 0
          }), "\xd7", ee.dailyRewardItemAmount]
        }, ee.dailyRewardItemName)))]
      })
    }

    function GY(ee) {
      let {
        day: Pe
      } = ee;
      const Ne = We(Pe);
      return (0, Rq.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: Ke.map(((ee, Me) => {
          const qe = Me + 1;
          return (0, Rq.jsxs)("li", {
            className: Mq()("SkyblockDailyRewardTile", {
              Claimed: qe < Pe && qe !== Ne,
              Today: qe === Pe,
              Tomorrow: qe === Ne,
              Jackpot: qe === ze
            }),
            children: [(0, Rq.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: qe
            }), (0, Rq.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, Rq.jsx)(tq.c, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, sq.e)(ee.dailyRewardCoins)]
            }), ee.dailyRewardItems.map((ee => (0, Rq.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, Rq.jsx)(tq.c, {
                itemName: ee.dailyRewardItemName,
                amount: 0
              }), "\xd7", ee.dailyRewardItemAmount]
            }, ee.dailyRewardItemName)))]
          }, qe)
        }))
      })
    }

    function rY(ee) {
      let {
        view: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Qq.D)(), Me = (0, je.useRef)(null), qe = (0, je.useRef)(null), [ye, Ye] = (0, je.useState)(null);
      (0, je.useLayoutEffect)((() => {
        var ee;
        const Pe = null === (ee = Me.current) || void 0 === ee ? void 0 : ee.getBoundingClientRect();
        if (Pe) {
          var Ne, ye;
          const ee = Array.from(null !== (Ne = null === (ye = qe.current) || void 0 === ye ? void 0 : ye.children) && void 0 !== Ne ? Ne : [], (ee => UY(ee.getBoundingClientRect())));
          Ye({
            origin: UY(Pe),
            target: nY(),
            itemOrigins: ee,
            itemTarget: wY()
          })
        }
      }), []);
      const te = We(Pe.day),
        le = function(ee, Pe) {
          const [Ne, Me] = (0, je.useState)((() => (0, pP.b)() ? ee : 0));
          return (0, je.useEffect)((() => {
            if ((0, pP.b)()) return;
            const Ne = performance.now();
            let qe = 0;
            const ye = Ye => {
              const te = Math.min(Math.max((Ye - Ne) / Pe, 0), 1);
              Me(Math.round(ee * (1 - (1 - te) ** 3))), te < 1 && (qe = requestAnimationFrame(ye))
            };
            return qe = requestAnimationFrame(ye), () => {
              cancelAnimationFrame(qe)
            }
          }), [ee, Pe]), Ne
        }(Pe.coins, 450);
      return (0, Rq.jsxs)("div", {
        className: Mq()("SkyblockDailyReward", {
          Jackpot: Pe.day === ze
        }),
        style: {
          "--daily-duration": `${Pe.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Rq.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, Rq.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, Rq.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, Rq.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: Ne("skyblockGame:dailyRewardTitle")
            }), (0, Rq.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: Ne("skyblockGame:dailyRewardDay", {
                day: String(Pe.day)
              })
            })]
          }), (0, Rq.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: Me,
            children: [(0, Rq.jsx)(tq.c, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, Rq.jsxs)("span", {
              children: ["+", (0, sq.e)(le)]
            })]
          }), Pe.items.length > 0 && (0, Rq.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: qe,
            children: Pe.items.map((ee => (0, Rq.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, Rq.jsx)(tq.c, {
                itemName: ee.dailyRewardItemName,
                amount: 0
              }), "\xd7", ee.dailyRewardItemAmount]
            }, ee.dailyRewardItemName)))
          }), (0, Rq.jsx)(GY, {
            day: Pe.day
          }), (0, Rq.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [Ne("skyblockGame:dailyRewardComeBack"), (0, Rq.jsx)(gY, {
              day: te
            })]
          })]
        }), null !== ye && (0, Rq.jsx)(oY, {
          origin: ye.origin,
          target: ye.target,
          count: Pe.flyingCoins
        }), null !== ye && ye.itemOrigins.length === Pe.items.length && (0, Rq.jsx)(EY, {
          items: Pe.items,
          origins: ye.itemOrigins,
          target: ye.itemTarget
        })]
      })
    }
    const BY = (0, je.memo)((function(ee) {
        let {
          controller: Pe
        } = ee;
        const Ne = (0, xq.k)(ZN, Pe.getSnapshot());
        return Ne ? (0, Rq.jsx)(rY, {
          view: Ne
        }, Ne.token) : null
      })),
      CY = "Gold Coin";

    function fY(ee) {
      return 650 + 220 * ee
    }

    function IY(ee) {
      return {
        "--letter-delay": `${fY(ee)}ms`,
        "--letter-land": `${fY(ee)+300}ms`
      }
    }

    function iY(ee) {
      let {
        letterCount: Pe
      } = ee;
      return (0, Rq.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, Rq.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, Rq.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, Rq.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: Pe
        }, ((ee, Pe) => (0, Rq.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: IY(Pe),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, Pe)))]
      })
    }

    function OY(ee) {
      var Pe, Ne, Me;
      let {
        letter: qe,
        index: ye
      } = ee;
      const {
        t: Ye
      } = (0, Qq.D)(), te = null !== (Pe = null === (Ne = qe.items[0]) || void 0 === Ne ? void 0 : Ne.itemName) && void 0 !== Pe ? Pe : CY;
      return (0, Rq.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: IY(ye),
        children: [(0, Rq.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, Rq.jsx)(tq.c, {
            itemName: te,
            amount: 0
          })
        }), (0, Rq.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: Ye(qe.reasonKey, null !== (Me = qe.reasonParams) && void 0 !== Me ? Me : void 0)
        }), (0, Rq.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [qe.coins > 0 && (0, Rq.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, Rq.jsx)(tq.c, {
              itemName: CY,
              amount: 0
            }), "+", (0, sq.e)(qe.coins)]
          }), qe.items.map(((ee, Pe) => (0, Rq.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, Rq.jsx)(tq.c, {
              itemName: ee.itemName,
              amount: 0
            }), ee.label, " \xd7", ee.amount]
          }, Pe)))]
        })]
      })
    }

    function cY(ee) {
      let {
        view: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Qq.D)();
      return (0, Rq.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${Pe.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${fY(Pe.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, Rq.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, Rq.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, Rq.jsx)(iY, {
              letterCount: Pe.letters.length
            }), (0, Rq.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: Ne("skyblockGame:mailboxTitle")
            })]
          }), (0, Rq.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: Pe.letters.map(((ee, Pe) => (0, Rq.jsx)(OY, {
              letter: ee,
              index: Pe
            }, Pe)))
          }), Pe.more > 0 && (0, Rq.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: Ne("skyblockGame:mailboxMore", {
              count: String(Pe.more)
            })
          })]
        })
      })
    }
    const aY = (0, je.memo)((function(ee) {
      let {
        controller: Pe
      } = ee;
      const Ne = (0, xq.k)(kN, Pe.getSnapshot());
      return Ne ? (0, Rq.jsx)(cY, {
        view: Ne
      }, Ne.token) : null
    }));

    function bY(ee) {
      let {
        controller: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Qq.D)(), Me = (0, xq.k)(dM, Pe.getSnapshot());
      if (null === Me) return null;
      const qe = Me.fullSet ? "empty" === Me.fuelState ? {
        text: Ne("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: Ne("skyblockGame:magmawardHudFullSet", {
          worn: String(Me.wornCount)
        }),
        tone: "partial"
      };
      return (0, Rq.jsx)(yq.f, {
        placement: "statBars",
        children: (0, Rq.jsxs)("div", {
          className: Mq()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${Me.fuelState}`, {
            "SkyblockMagmawardHud-partial": !Me.fullSet,
            "SkyblockMagmawardHud-armed": Me.fullSet && "empty" !== Me.fuelState
          }),
          children: [null !== Me.flare && (0, Rq.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${Me.flare}`
          }, `flare:${Me.flareToken}`), (0, Rq.jsx)("div", {
            className: Mq()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: Me.setLit
            }),
            children: Me.pieces.map(((ee, Pe) => (0, Rq.jsx)("div", {
              className: Mq()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: ee.worn,
                SkyblockMagmawardPieceJustWorn: ee.justWorn
              }),
              children: (0, Rq.jsx)(tq.c, {
                itemName: ee.itemName,
                amount: 0
              })
            }, `${Pe}:${ee.wornToken}`)))
          }, `pieces:${Me.setLitToken}`), (0, Rq.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, Rq.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, Rq.jsxs)("div", {
              className: Mq()("SkyblockMagmawardFuelCounter", Me.pulse && `SkyblockMagmawardFuelCounter-${Me.pulse}`),
              children: [(0, Rq.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, Rq.jsx)(tq.c, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, Rq.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: Me.fuel
              })]
            }, `counter:${Me.pulseToken}`), "burn" === Me.pulse && (0, Rq.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${Me.pulseToken}`)]
          }), qe && (0, Rq.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${qe.tone} SmallTextBold`,
            children: qe.text
          })]
        })
      })
    }

    function et(ee) {
      let {
        controller: Pe
      } = ee;
      const {
        t: Ne,
        selectedLanguage: Me
      } = (0, Qq.D)(), qe = (0, xq.k)(FM, Pe.getSnapshot());
      return null === qe ? null : (0, Rq.jsx)(yq.f, {
        placement: "statBars",
        children: (0, Rq.jsxs)("div", {
          className: Mq()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: qe.inRange
          }),
          style: {
            "--glowtide-colour": qe.colour
          },
          "aria-label": Ne("skyblockGame:glowtideChipLabel"),
          children: [(0, Rq.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), qe.inRange ? (0, Rq.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: Ne("skyblockGame:glowtideChipInRange")
          }, `call:${qe.inRangeToken}`) : (0, Rq.jsxs)(Rq.Fragment, {
            children: [(0, Rq.jsx)("div", {
              ref: Pe.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, Rq.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: Ne("skyblockGame:waypointDistance", {
                distance: Fe(qe.distance, Me.code)
              })
            })]
          })]
        })
      })
    }

    function Pt(ee) {
      let {
        controller: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Qq.D)(), Me = (0, xq.k)(ZM, Pe.getSnapshot());
      return null === Me ? null : (0, Rq.jsx)(yq.f, {
        placement: "statBars",
        children: (0, Rq.jsxs)("div", {
          className: Mq()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: Me.full
          }),
          "aria-label": Ne("skyblockGame:glowMeterLabel", {
            fill: String(Me.fill),
            capacity: String(Me.capacity)
          }),
          children: [Me.burst && (0, Rq.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${Me.burstToken}`), (0, Rq.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, Rq.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${Me.ratio})`
              }
            }), Me.gained && (0, Rq.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${Me.gainToken}`), Me.full && Array.from({
              length: 5
            }, ((ee, Pe) => (0, Rq.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, Pe)))]
          }), Me.full && Me.rares.map((ee => (0, Rq.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, Rq.jsx)(tq.c, {
              itemName: ee,
              amount: 0
            })
          }, ee))), Me.ready && (0, Rq.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, Rq.jsx)("span", {
              children: Ne("skyblockGame:glowMeterReady")
            })
          }, `ready:${Me.fullToken}`)]
        })
      })
    }

    function Nt(ee) {
      let {
        controller: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Qq.D)(), Me = (0, xq.k)(KM, Pe.getSnapshot());
      if (null === Me) return null;
      const qe = "waiting" === Me.phase,
        ye = {
          animationDuration: `${Me.waitMs}ms`,
          animationDelay: -Me.elapsedMs + "ms"
        },
        Ye = qe ? void 0 : {
          animationDuration: `${Me.waitMs}ms`
        };
      return (0, Rq.jsxs)("div", {
        className: qe ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [qe && (0, Rq.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((ee, Pe) => (0, Rq.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, Pe))), (0, Rq.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: ye
          }), (0, Rq.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, Rq.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, Rq.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: ye
            })]
          }), (0, Rq.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, Rq.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: Ye,
          children: Ne(Me.line)
        }, Me.lineIndex)]
      }, Me.token)
    }

    function Mt(ee) {
      let {
        chart: Pe,
        showHere: Ne,
        className: Me
      } = ee;
      return (0, Rq.jsx)("div", {
        className: Mq()("SkyblockTideChartGrid", Me, null !== Pe.pictureName && "Complete"),
        "aria-hidden": "true",
        children: Pe.cells.map(((ee, Me) => {
          const qe = 0 !== (Pe.pulseCells & 1 << Me),
            ye = Pe.castCell === Me;
          return (0, Rq.jsx)("span", {
            className: Mq()("SkyblockTideChartCell", `Cell-${ee}`, qe && "Pulse", ye && "Cast", Ne && Pe.hereCell === Me && "Here")
          }, `${Me}:${qe?`p${Pe.pulseToken}`:""}:${ye?`c${Pe.castToken}`:""}`)
        }))
      })
    }

    function qt(ee) {
      let {
        controller: Pe
      } = ee;
      const Ne = (0, xq.k)(WM, Pe.getSnapshot()),
        {
          t: Me
        } = (0, Qq.D)(),
        qe = Ne.chip;
      if (!Ne.enabled || null === qe) return null;
      const ye = Me("skyblockGame:tideChartsChipLabel", {
        island: qe.islandName,
        lit: String(qe.lit),
        ink: String(qe.ink)
      });
      return (0, Rq.jsx)(yq.f, {
        placement: "statBars",
        children: (0, Rq.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: Mq()("SkyblockTideChartsChip", Ne.open && "Open", null !== qe.pictureName && "Complete"),
          "aria-label": ye,
          title: ye,
          onMouseDown: ee => {
            ee.preventDefault()
          },
          onClick: Pe.toggle,
          children: [(0, Rq.jsx)(Mt, {
            chart: qe,
            showHere: !1,
            className: "Mini"
          }), (0, Rq.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [qe.lit, "/", qe.ink]
          })]
        })
      })
    }

    function yt(ee) {
      let {
        controller: Pe
      } = ee;
      const Ne = (0, xq.k)(WM, Pe.getSnapshot()),
        {
          t: Me
        } = (0, Qq.D)(),
        qe = Zq(),
        ye = Ne.card;
      return Ne.enabled && null !== ye ? (0, Rq.jsx)(Vq.c, {
        show: Ne.open,
        close: Pe.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Rq.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: qe,
          onKeyDown: Sq,
          children: [(0, Rq.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, Rq.jsxs)("div", {
              children: [(0, Rq.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: Me("skyblockGame:tideChartsTitle")
              }), (0, Rq.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: Me("skyblockGame:tideChartsIntro")
              })]
            }), (0, Rq.jsx)(Fq.l, {
              padIgnore: !0,
              ariaLabel: Me("skyblockGame:tideChartsClose"),
              onClick: Pe.dismiss
            })]
          }), Ne.tabs.length > 1 && (0, Rq.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": Me("skyblockGame:tideChartsIslands"),
            children: Ne.tabs.map((ee => (0, Rq.jsx)("button", {
              type: "button",
              className: Mq()("SkyblockTideChartsTab", ee.selected && "Selected"),
              "aria-pressed": ee.selected,
              onClick: () => {
                Pe.JL(ee.island)
              },
              children: ee.name
            }, ee.island)))
          }), (0, Rq.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, Rq.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": ye.gridLabel,
              children: (0, Rq.jsx)(Mt, {
                chart: ye,
                showHere: !0,
                className: "Large"
              })
            }), (0, Rq.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, Rq.jsx)("h3", {
                children: ye.islandName
              }), (0, Rq.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: ye.litText
              }), null === ye.pictureName ? (0, Rq.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: Me("skyblockGame:tideChartsPictureHidden")
              }) : (0, Rq.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: Me("skyblockGame:tideChartsPictureRevealed", {
                  picture: ye.pictureName
                })
              }, ye.pictureName), (0, Rq.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, Rq.jsxs)("li", {
                  children: [(0, Rq.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), Me("skyblockGame:tideChartsLegendLit")]
                }), (0, Rq.jsxs)("li", {
                  children: [(0, Rq.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), Me("skyblockGame:tideChartsLegendClear")]
                }), null !== ye.hereCell && (0, Rq.jsxs)("li", {
                  children: [(0, Rq.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), Me("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, Rq.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, Rq.jsx)("span", {
                  children: Ne.turnsText
                }), (0, Rq.jsx)("span", {
                  children: Ne.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }
    var Yt = Ne(1381);

    function tt(ee) {
      var Pe;
      let {
        controller: Ne
      } = ee;
      const {
        selectedLanguage: Me
      } = (0, Qq.D)(), qe = Me.code;
      (0, je.useEffect)((() => {
        Ne.setTranslator(((ee, Pe) => (0, Qq.z)(qe, ee, Pe)), qe, ((ee, Pe) => (0, Qq.u)(qe, ee, Pe)))
      }), [Ne, qe]);
      const ye = (0, xq.k)(Qe, Ne.map.getSnapshot()),
        Ye = null !== (0, Yt.v)();
      return (0, Rq.jsxs)(Rq.Fragment, {
        children: [(0, Rq.jsx)(vY, {
          controller: Ne.quests,
          display: Ne.navigation.display
        }), ye.enabled && !Ye && (0, Rq.jsx)(vq, {
          controller: Ne.navigation
        }), (0, Rq.jsx)(Lq, {
          controller: Ne,
          minimap: ye.enabled && (null === (Pe = ye.presentation) || void 0 === Pe ? void 0 : Pe.minimap) && (0, Rq.jsx)(Jq, {
            view: ye.presentation.minimap,
            navigation: Ne.navigation,
            controller: Ne.map
          }),
          children: (0, Rq.jsx)(gq, {
            controller: Ne.quests,
            surface: "hud"
          })
        }), (0, Rq.jsx)(kY, {
          controller: Ne.navigation
        }), (0, Rq.jsx)(AY, {
          controller: Ne.portalTransit
        }), (0, Rq.jsx)(BY, {
          controller: Ne.dailyReward
        }), (0, Rq.jsx)(aY, {
          controller: Ne.mailbox
        }), (0, Rq.jsx)(bY, {
          controller: Ne.magmaward
        }), (0, Rq.jsx)(et, {
          controller: Ne.glowtide
        }), (0, Rq.jsx)(By, {
          controller: Ne.passage
        }), (0, Rq.jsx)(qt, {
          controller: Ne.tideCharts
        }), (0, Rq.jsx)(Pt, {
          controller: Ne.glowMeter
        }), (0, Rq.jsx)(NY, {
          controller: Ne.reachLog
        }), (0, Rq.jsx)(Nt, {
          controller: Ne.hushWait
        }), (0, Rq.jsx)(ay, {
          controller: Ne.lampLight
        }), (0, Rq.jsx)(pq, {
          controller: Ne.skills,
          surface: "hud"
        })]
      })
    }

    function lt(ee) {
      let {
        controller: Pe
      } = ee;
      return (0, Rq.jsxs)(Rq.Fragment, {
        children: [(0, Rq.jsx)(Dq, {
          controller: Pe.map,
          navigation: Pe.navigation
        }), (0, Rq.jsx)(pq, {
          controller: Pe.skills,
          surface: "menu"
        }), (0, Rq.jsx)(gq, {
          controller: Pe.quests,
          surface: "menu"
        }), (0, Rq.jsx)(Fy, {
          controller: Pe.dungeons
        }), (0, Rq.jsx)(jy, {
          controller: Pe.collections
        }), (0, Rq.jsx)(Wy, {
          controller: Pe.questGraph
        }), (0, Rq.jsx)(py, {
          controller: Pe.forge
        }), (0, Rq.jsx)(Gy, {
          controller: Pe.smuggler
        }), (0, Rq.jsx)(eY, {
          controller: Pe.keepersChair,
          lampLight: Pe.lampLight
        }), (0, Rq.jsx)(ZY, {
          controller: Pe.reachLog,
          regulars: Pe.regulars,
          hiddenWaters: Pe.hiddenWaters
        }), (0, Rq.jsx)(YY, {
          controller: Pe.regulars
        }), (0, Rq.jsx)(fy, {
          controller: Pe.passage
        }), (0, Rq.jsx)(yt, {
          controller: Pe.tideCharts
        }), (0, Rq.jsx)(zY, {
          controller: Pe.dialogue
        }), (0, Rq.jsx)(WY, {
          controller: Pe.autographs
        })]
      })
    }
    var st = Ne(13351);
    const Qt = wN + BN;

    function xt(ee, Pe) {
      const Ne = [{
        sound: "rpgKnifeSlice1",
        beat: wN,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: wN,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: wN,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: wN,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: wN,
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
        JL: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: Qt + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        JL: !0,
        beat: Qt + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: Qt + 60,
        lead: 180,
        volume: .5 + .06 * ee,
        rate: .82 + .07 * ee
      }];
      return ee >= 4 && Ne.push({
        sound: "exp_levelup",
        beat: Qt + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), Pe && Ne.push({
        sound: "trumpetFlare",
        beat: Qt + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), Ne.push({
        sound: "harp_pling",
        beat: EN,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), Ne
    }
    class Rt {
      constructor(ee) {
        this.deps = ee, this.pending = new Map, this.localHook = null
      }
      hookWaiting(ee, Pe) {
        this.pending.delete(ee);
        const Ne = this.deps.now();
        if (null === Pe) {
          var Me;
          if ((null === (Me = this.localHook) || void 0 === Me ? void 0 : Me.hookId) === ee) {
            const ee = Ne >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(ee)
          }
          return
        }
        const qe = Ne + Pe;
        this.settle(ee, qe) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(ee, {
          untilMs: Ne + 1e3,
          biteAtMs: qe
        }))
      }
      getLocalHook() {
        var ee, Pe;
        return null !== (ee = null === (Pe = this.localHook) || void 0 === Pe ? void 0 : Pe.hookId) && void 0 !== ee ? ee : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const ee = this.deps.now();
        for (const [Pe, {
            untilMs: Ne,
            biteAtMs: Me
          }] of this.pending)(this.settle(Pe, Me) || ee > Ne) && this.pending.delete(Pe)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(ee, Pe) {
        const Ne = this.deps.getLineOwner(ee);
        if (null === Ne) return !1;
        if (!this.deps.isLocalPlayer(Ne)) return !0;
        if (this.localHook = {
            hookId: ee,
            biteAtMs: Pe
          }, !this.deps.isHushWaiting()) {
          const [Pe, Ne] = this.deps.getHookPosition(ee);
          this.deps.onCastLanded(Pe, Ne)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var Lt = Ne(3955);
    const mt = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      ht = {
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
    class ut {
      constructor(ee) {
        this.deps = ee, this.tell = null
      }
      receiveTell(ee) {
        let {
          biteTellTier: Pe
        } = ee;
        this.tell = {
          tier: Pe,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(ee) {
        const Pe = this.tell;
        if (this.tell = null, !ee) return;
        const Ne = null !== Pe && this.deps.now() - Pe.atMs <= 3e3 ? Pe.tier : 0;
        this.deps.vibrate(mt[Ne])
      }
      burstAtHook() {
        const ee = this.tell,
          Pe = this.deps.getLocalHookPosition();
        null === ee || ee.burst || null === Pe || (ee.burst = !0, this.deps.playParticles(function(ee, Pe) {
          let [Ne, Me, qe] = Pe;
          const {
            count: ye,
            rise: Ye,
            colour: te
          } = ht[ee], [le, se, Qe] = te;
          return {
            texture: "glint",
            pos1: [Ne - .3, Me, qe - .3],
            pos2: [Ne + .3, Me + .2, qe + .3],
            dir1: [-.6, Ye, -.6],
            dir2: [.6, 1.4 * Ye, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: ye,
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
              minColor: [le, se, Qe, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [le, se, Qe, 0],
              maxColor: [le, se, Qe, 0]
            }],
            blendMode: Lt.i.Add,
            hideDist: 48
          }
        }(ee.tier, Pe)))
      }
    }
    var Ht = Ne(1590),
      Xt = Ne(2645),
      dt = Ne(37),
      Vt = Ne(66277),
      Ft = Ne(923);
    const St = Ft.d.jL * Ft.d.playerEyeToHeightRatio;
    class Zt {
      constructor(ee) {
        this.host = ee, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      qR(ee) {
        this.lava = ee, this.nextUpdateAt = 0
      }
      tR() {
        var ee;
        const Pe = this.host.now();
        if (Pe < this.nextUpdateAt) return;
        this.nextUpdateAt = Pe + 250;
        const Ne = this.host.playerPosition(),
          Me = Ne && this.findNearest([Ne[0], Ne[1] + St, Ne[2]]);
        if (!Me || Me.distance >= 40) return void this.stop();
        const qe = .5 * Math.min(1, (40 - Me.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(qe) : this.loop = this.host.play("lavaFlow", qe, Me.position, 40 + St, 9, !0), null === (ee = this.loop) || void 0 === ee || ee.setPosition(Me.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var ee;
        null === (ee = this.loop) || void 0 === ee || ee.stop(), this.loop = null
      }
      findNearest(ee) {
        let Pe = -1,
          Ne = 1 / 0;
        for (let Me = 0; Me < this.lava.length; Me += 3) {
          const qe = this.lava[Me] - ee[0],
            ye = this.lava[Me + 1] - ee[1],
            Ye = this.lava[Me + 2] - ee[2],
            te = qe * qe + ye * ye + Ye * Ye;
          te < Ne && (Ne = te, Pe = Me)
        }
        return Pe < 0 ? null : {
          position: [this.lava[Pe], this.lava[Pe + 1], this.lava[Pe + 2]],
          distance: Math.sqrt(Ne)
        }
      }
    }
    var jt = Ne(2807),
      Kt = Ne(65882);
    const zt = {
      "Grey Portal": "Gray"
    };
    for (const nt of Re.zc) zt[`${nt} Portal`] = nt;
    const Wt = Object.keys(zt),
      kt = Object.fromEntries(Wt.map((ee => [ee, (0, Re.O)(Re.x[`${(0,Re.td)(zt[ee])}Team`])])));
    Object.fromEntries(Wt.map((ee => [ee, Re.x[`${(0,Re.td)(zt[ee])}UiText`]])));
    class Dt {
      constructor(ee, Pe) {
        this.presentation = ee, this.portal = Pe, this.unlocked = void 0
      }
      qR(ee) {
        const Pe = !1 === this.unlocked && ee;
        this.unlocked = ee, this.tR();
        const {
          min: Ne,
          max: Me,
          unlockedBlock: qe
        } = this.portal;
        if (Pe && this.presentation.hasChunk(...Ne)) {
          const [ee, Pe, ye] = kt[qe];
          this.presentation.playParticles({
            pos1: [...Ne],
            pos2: Me.map((ee => ee + 1)),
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
              minColor: [ee, Pe, ye, 1],
              maxColor: [Math.min(255, ee + 55), Math.min(255, Pe + 55), Math.min(255, ye + 90), 1]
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
      tR() {
        var ee;
        const Pe = this.unlocked ? this.portal.unlockedBlock : null !== (ee = this.portal.lockedBlock) && void 0 !== ee ? ee : "Light Gray Portal",
          {
            min: Ne,
            max: Me
          } = this.portal;
        for (let qe = Ne[0]; qe <= Me[0]; qe++)
          for (let ee = Ne[1]; ee <= Me[1]; ee++)
            for (let ye = Ne[2]; ye <= Me[2]; ye++) this.presentation.hasChunk(qe, ee, ye) && this.presentation.lX(qe, ee, ye) !== Pe && this.presentation.KR(qe, ee, ye, Pe)
      }
    }
    var Jt = Ne(1389),
      vt = Ne(66336);
    Ne(66322);
    const pt = {
        farming_1: {
          raises: ee => "NPC" === ee.type && "chef" === ee.variation,
          rise: .4
        },
        fishing_1: {
          raises: ee => "Draugr Warper" === ee.type,
          rise: .4
        }
      },
      At = (ee, Pe, Ne, Me) => {
        let {
          localPlayerId: ye
        } = Me;
        const Ye = new Pq({
          translate: (ee, Pe) => (0, Qq.z)(Ht.h.get().getCurrentLanguageCode(), ee, Pe),
          translateWithIcons: (ee, Pe) => (0, Qq.u)(Ht.h.get().getCurrentLanguageCode(), ee, Pe),
          setMenuOpen: ee => {
            ee ? (0, fe.B)() : (0, fe.n)()
          },
          dismissMenu: fe.o,
          publishSkills: ee => {
            Ie.l.Dx(GP, ee, !0)
          },
          publishQuests: ee => {
            Ie.l.Dx(fP, ee, !0)
          },
          publishQuestNotification: ee => {
            Ie.l.Dx(IP, ee, !0)
          },
          publishDungeons: ee => {
            Ie.l.Dx(cP, ee, !0)
          },
          publishCollections: ee => {
            Ie.l.Dx(XN, ee, !0)
          },
          publishMap: ee => {
            Ie.l.Dx(Qe, ee, !0)
          },
          publishHud: ee => {
            Ie.l.Dx(aM, ee, !0)
          },
          publishPortalTransit: ee => {
            Ie.l.Dx(VN, ee, !0)
          },
          isLoadingScreenUp: () => qq.d.get("loadingOverlayVisible"),
          publishDailyReward: ee => {
            Ie.l.Dx(ZN, ee, !0)
          },
          publishMailbox: ee => {
            Ie.l.Dx(kN, ee, !0)
          },
          publishQuestGraph: ee => {
            Ie.l.Dx(JN, ee, !0)
          },
          publishForge: ee => {
            Ie.l.Dx(aN, ee, !0)
          },
          publishSmuggler: ee => {
            Ie.l.Dx(PM, ee, !0)
          },
          publishKeepersChair: ee => {
            Ie.l.Dx(sM, ee, !0)
          },
          publishReachLog: ee => {
            Ie.l.Dx(xM, ee, !0)
          },
          publishLampLight: ee => {
            Ie.l.Dx(HM, ee, !0)
          },
          publishMagmaward: ee => {
            Ie.l.Dx(dM, ee, !0)
          },
          publishGlowtide: ee => {
            Ie.l.Dx(FM, ee, !0)
          },
          publishGlowMeter: ee => {
            Ie.l.Dx(ZM, ee, !0)
          },
          publishHushWait: ee => {
            Ie.l.Dx(KM, ee, !0)
          },
          publishPassage: ee => {
            Ie.l.Dx(qM, ee, !0)
          },
          publishTideCharts: ee => {
            Ie.l.Dx(WM, ee, !0)
          },
          publishRegulars: ee => {
            Ie.l.Dx(UM, ee, !0)
          },
          publishHiddenWaters: ee => {
            Ie.l.Dx(gM, ee, !0)
          },
          publishDialogue: ee => {
            Ie.l.Dx(rM, ee, !0)
          },
          publishAutographs: ee => {
            Ie.l.Dx(iM, ee, !0)
          },
          onDailyRewardStarted: ee => {
            Je.playSound(ye, ee.day === ze ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (ee, Pe) => {
            Je.playSound(ye, "exp_collect", .35, 1 + .6 * ee / (Pe - 1)), Ie.l.Dx(jN, ee === Pe - 1)
          },
          onDailyRewardItemLanded: ee => {
            Je.playSound(ye, "pickUp", .6, 1 + .15 * ee)
          },
          onMailboxStarted: () => {
            Je.playSound(ye, "rpgMetalClick", .6, 1), Je.playSound(ye, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            Je.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: dt.n,
          requestTracking: ee => {
            Je.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: ee
            })
          },
          requestDungeonEnter: (ee, Pe) => {
            Je.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: ee,
              dungeonEnterDifficulty: Pe
            })
          },
          requestQuestJump: ee => {
            Je.sendMessageToServer(pe, {
              devQuestsAction: "jump",
              devQuestsQuestId: ee
            })
          },
          requestQuestArrive: (ee, Pe) => {
            Je.sendMessageToServer(pe, {
              devQuestsAction: "arrive",
              devQuestsQuestId: ee,
              devQuestsCompletes: Pe
            })
          },
          requestForge: ee => {
            let {
              blade: Pe,
              guard: Ne,
              handle: Me
            } = ee;
            Je.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: Pe,
              forgeGuard: Ne,
              forgeHandle: Me
            })
          },
          requestDialogue: () => {
            Je.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (ee, Pe) => {
            Je.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: ee,
              smugglerSlot: Pe
            })
          },
          requestKeepersChairAim: ee => {
            Je.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: ee
            })
          },
          requestReachLogOpen: () => {
            Je.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: ee => {
            Je.sendMessageToServer("skyblockLampLightCommand", ee)
          },
          requestTravel: ee => {
            Je.sendMessageToServer("skyblockMapTravel", ee)
          }
        });
        let te, le, se, xe, Le, me, de, Ve, Fe, Se, Ke, We, De, Je, ve = null;
        const Ae = pt[null !== Ne && void 0 !== Ne ? Ne : ""],
          Ee = (ee, Pe) => {
            null !== Ae && void 0 !== Ae && Ae.raises(Pe) && Je.setNametagOffset(ee, Ae.rise)
          },
          ge = new ut({
            getLocalHookPosition: () => {
              const ee = Ge.getLocalHook();
              return null !== ee && Je.checkValid(ee) ? Je.oV(ee) : null
            },
            playParticles: ee => {
              Je.playParticleEffect(ee)
            },
            vibrate: ee => {
              ie.e.play("fishBite", ee)
            },
            now: () => performance.now()
          }),
          Ge = new Rt({
            getLineOwner: ee => Je.checkValid(ee) ? Je.getLineOwner(ee) : null,
            isLocalPlayer: ee => Je.isLocalPlayer(ee),
            getHookPosition: ee => {
              const [Pe, , Ne] = Je.oV(ee);
              return [Pe, Ne]
            },
            isHushWaiting: () => {
              var ee;
              return "waiting" === (null === (ee = Ye.hushWait.getSnapshot()) || void 0 === ee ? void 0 : ee.phase)
            },
            onCastLanded: (ee, Pe) => {
              Ye.tideCharts.castLanded(ee, Pe)
            },
            onLocalHookSettled: () => {
              ge.onLocalHookSettled()
            },
            onLocalWaitEnded: ee => {
              ge.onLocalWaitEnded(ee)
            },
            now: () => performance.now()
          }),
          Oe = new Zt({
            now: () => performance.now(),
            playerPosition: () => Je.checkValid(ye) ? Je.oV(ye) : null,
            play: (ee, Pe, Ne, Me, qe, Ye) => Je.playSound(ye, ee, Pe, 1, {
              Ze: Ne,
              maxHearDist: Me,
              refDistance: qe
            }, Ye)
          }),
          ce = new Map;
        let ae;
        return {
          plugins: {
            lavaParticles: (0, Ce.c)(ye, (() => !Oe.listsLava))
          },
          onCreate: ee => {
            Je = ee, ve = new Kt.SkyblockEntityFacing(ee, Ae ? Ee : null), Ye.portalTransit.resumeArrival(null !== Ne && void 0 !== Ne ? Ne : null), (null !== Ne && void 0 !== Ne ? Ne : qe) === qe && (ae = Ie.l.subscribe("appManagerUpdated|menuStack", (ee => {
              const Pe = (0, Jt.I)(ee);
              "inventory" === (null === Pe || void 0 === Pe ? void 0 : Pe.menu) && "Workbench" === Pe.opt && "cross_to_hub" === Ye.quests.getTrackedQuestId() && Je.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [Me, qe] of Object.entries(null !== (Pe = ne[null !== Ne && void 0 !== Ne ? Ne : ""]) && void 0 !== Pe ? Pe : {})) {
              var Pe;
              ce.set(Me, new Dt({
                hasChunk: (Pe, Ne, Me) => ee.isBlockInLoadedChunk(Pe, Ne, Me),
                lX: (Pe, Ne, Me) => ee.blockIdToBlockName(ee.getBlockId(Pe, Ne, Me)),
                KR: (Pe, Ne, Me, qe) => {
                  ee.KR(Pe, Ne, Me, qe)
                },
                playParticles: Pe => {
                  ee.playParticleEffect(Pe)
                }
              }, qe))
            }
            De = (0, jt.g)((ee => (0, zP.g)(ee) ? (0, zP.c)(ee) : null)), Ye.resolveItemName = (Pe, Ne) => {
              const Me = ee.getItemStat(ye, Pe, "displayName");
              return Me && "object" === typeof Me && "translationKey" in Me ? Ne(Me.translationKey, (0, Qq.t)(Me.params, Xt.d.shown)) : "string" === typeof Me ? Ne(Me) : Pe
            }, Ye.quests.notifications.onShown = ee => {
              "quest" === ee ? Je.playSound(ye, "magicAccent1", 1, 1) : "skillLevel" === ee ? Je.playSound(ye, "magicAccent1", 1, .6) : "landmark" === ee ? Je.playSound(ye, "trumpetFlare", 1, .6) : "npcNote" === ee ? Je.playSound(ye, "magicAccent2", .8, 1.1) : "started" === ee ? Je.playSound(ye, (0, st.e)("bigDrumSwish"), 1, 1) : Je.playSound(ye, (0, st.e)("rpgHandleSmallLeather"), 1, 1)
            }, Ye.forge.onPartSelected = () => {
              Je.playSound(ye, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, Ye.forge.onOpened = () => {
              ! function(ee) {
                ee.preloadSounds(xt(4, !0).map((ee => ee.sound)))
              }(ee)
            }, Ye.forge.onForgeStarted = (Pe, Ne, Me) => function(ee, Pe, Ne, Me, qe) {
              const ye = [],
                Ye = [],
                te = Ne => {
                  const Me = ee.playSound(Pe, Ne.JL ? (0, st.e)(Ne.sound) : Ne.sound, Ne.volume, Ne.rate);
                  Me && (Ye.push(Me), void 0 !== Ne.cutAfter && ye.push(setTimeout((() => {
                    Me.fade(Me.getVolume(), 0, 300)
                  }), Ne.cutAfter)))
                };
              for (const le of xt(Ne, Me)) qe ? ye.push(setTimeout((() => {
                te(le)
              }), Math.max(0, le.beat - le.lead / le.rate))) : le.beat !== wN && "magicAccent2" !== le.sound && "trumpetFlare" !== le.sound || te(le);
              return () => {
                for (const ee of ye) clearTimeout(ee);
                for (const ee of Ye) ee.fade(ee.getVolume(), 0, 120)
              }
            }(ee, ye, Pe, Ne, Me), Ye.smuggler.onBought = () => {
              (0, Vt.e)(Je, ye)
            }, Ye.compass.register(new he(Ye.map, !0)), Ye.compass.register(new he(Ye.map, !1)), Ye.compass.register(new He(Ye.map)), Ye.compass.register(new Xe((() => Ye.quests.getSnapshot().compassTarget)));
            for (const Ne of ["enemy", "npc"]) Ye.compass.register(new ue(Ye.map, Ne, (Pe => ee.checkValid(Pe) ? ee.oV(Pe) : void 0), (Pe => ee.isAlive(Pe))))
          },
          onAfterRender: (ee, Pe) => {
            const Ne = Je.checkValid(ye) ? Je.oV(ye) : null;
            Ye.navigation.afterRender(Ne, performance.now(), Pe), Ye.glowtide.afterRender(Ne, Pe.cameraHeading), Ye.tideCharts.afterRender(Ne), Ge.afterRender()
          },
          onClose: () => {
            var ee, Pe, Ne, Me, qe, ye, Qe, Re, me, he, ue, He, Xe, Ze, je;
            ae && Ie.l.unsubscribe(ae), null === (ee = De) || void 0 === ee || ee(), Oe.dispose(), null === (Pe = ve) || void 0 === Pe || Pe.dispose(), Ge.dispose(), Ye.dispose(), null === (Ne = te) || void 0 === Ne || Ne(), null === (Me = le) || void 0 === Me || Me(), null === (qe = se) || void 0 === qe || qe(), null === (ye = xe) || void 0 === ye || ye(), null === (Qe = Le) || void 0 === Qe || Qe(), null === (Re = de) || void 0 === Re || Re(), null === (me = undefined) || void 0 === me || me(), null === (he = Ve) || void 0 === he || he(), null === (ue = Fe) || void 0 === ue || ue(), null === (He = Se) || void 0 === He || He(), null === (Xe = Ke) || void 0 === Xe || Xe(), null === (Ze = undefined) || void 0 === Ze || Ze(), null === (je = We) || void 0 === je || je()
          },
          onPlayerChangeBlock: (ee, Pe, Me, qe, te, le) => {
            if (ee === ye && "Air" === le) {
              const ee = Je.getClientOption(ye, "creative");
              Ye.skills.predictBlock([Pe, Me, qe], te, ee);
              const le = function(ee, Pe) {
                  if ("hub" === Pe || "farming_1" === Pe || "mining_1" === Pe) return !Te.has(ee) || "hub" !== Pe && "mining_1" !== Pe ? Object.hasOwn(we, ee) ? we[ee] : void 0 : Ue
                }(te, Ne),
                se = ("hub" === Ne || "mining_1" === Ne) && (Re.Rc.some((ee => ee === te)) || Object.hasOwn(oe, te) || "mining_1" === Ne && "Block of Coal" === te);
              ee || void 0 === le && !se || Je.KR(Pe, Me, qe, null !== le && void 0 !== le ? le : Ue)
            }
          },
          onPlayerAttackEntity: (ee, Pe) => {
            if (ee !== ye || "Player" !== Je.getEntityType(Pe)) return;
            const [Ne, Me, qe] = Je.oV(Pe);
            Je.burstParticlePreset("critical", [Ne, Me + 1, qe], 10)
          },
          onChangeBlockFail: ee => {
            for (const {
                ne: Pe
              }
              of ee) Ye.skills.rejectBlock(Pe)
          },
          onReceivedMessageFromServer: (ee, Pe) => {
            if ("skyblockGatedPortal" === ee) {
              var Ne;
              const [ee, Me] = Pe;
              return void(null === (Ne = ce.get(ee)) || void 0 === Ne || Ne.qR(Me))
            }
            if ("skyblockDailyReward" === ee) return void Ye.dailyReward.qR(Pe);
            if ("skyblockMailbox" === ee) return void Ye.mailbox.qR(Pe);
            if ("skyblockPortalTransit" === ee) return void Ye.portalTransit.qR(Pe);
            if ("skyblockLava" === ee) return void Oe.qR(Pe);
            if ("skyblockForge" === ee) return void Ye.forge.qR(Pe);
            if ("skyblockMagmaward" === ee) return void Ye.magmaward.qR(Pe);
            if ("skyblockGlowtide" === ee) return void Ye.glowtide.qR(Pe);
            if ("skyblockGlowMeter" === ee) return void Ye.glowMeter.qR(Pe);
            if ("skyblockHushWait" === ee) return void Ye.hushWait.qR(Pe);
            if ("skyblockPassage" === ee) {
              const ee = Pe;
              return Ye.passage.qR(ee), Ye.reachLog.receivePassagePhase(ee.passagePhase), Se ??= (0, Ze.u)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: Ye.passage.show
              }), void Ye.keepersChair.receivePassage({
                keepersChairPassagePhase: ee.passagePhase,
                keepersChairPassageNextPhase: ee.passageNextPhase,
                keepersChairPassageTurnsInMs: ee.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === ee) {
              const ee = Pe;
              return Ye.tideCharts.qR(ee), void(ee.tideCharts.length > 0 && (Ke ??= (0, Ze.u)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: Ye.tideCharts.show
              })))
            }
            if (ee === re.u) {
              var Me;
              const {
                hookId: ee,
                waiting: Ne
              } = Pe;
              return void Ge.hookWaiting(ee, null !== (Me = null === Ne || void 0 === Ne ? void 0 : Ne.remainingMs) && void 0 !== Me ? Me : null)
            }
            if ("skyblockBiteTell" === ee) return void ge.receiveTell(Pe);
            if ("skyblockSmuggler" === ee) return void Ye.smuggler.qR(Pe);
            if ("skyblockKeepersChair" === ee) return Ye.keepersChair.qR(Pe), void Ye.lampLight.setAtChair(Ye.keepersChair.isAtChair());
            if ("skyblockLampLight" === ee) {
              const ee = Pe;
              var qe;
              if (Ye.lampLight.qR(ee), ee.lampLightReleasing) Fe ??= (0, Ze.u)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  Ye.lampLight.setRelease(!1)
                }
              });
              else null === (qe = Fe) || void 0 === qe || qe(), Fe = void 0;
              return
            }
            if ("skyblockRegulars" === ee) return void Ye.regulars.qR(Pe);
            if ("skyblockHiddenWaters" === ee) return void Ye.hiddenWaters.qR(Pe);
            if ("skyblockReachLog" === ee) return Ye.reachLog.qR(Pe), void(Ve ??= (0, Ze.u)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: LM
              },
              onClick: Ye.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === ee) {
              for (const [ee, Ne, Me, qe] of Pe) Je.KR(ee, Ne, Me, qe);
              return
            }
            if ("skyblockHud" === ee) Ye.receiveHud(Pe);
            else if ("skyblockMap" === ee) Ye.map.qR(Pe);
            else if (ee === Be.h) Ye.skills.qR(Pe);
            else if (ee === ke && "dialogue" === Pe.kind) Ye.dialogue.qR(Pe);
            else if (ee === ke) Ye.quests.qR(Pe);
            else if ("skyblockDungeons" === ee) Ye.dungeons.qR(Pe);
            else if ("sbCollections" === ee) Ye.collections.qR(Pe);
            else if ("skyblockQuestGraph" === ee) Ye.questGraph.qR(Pe);
            else {
              if ("skyblockAutographs" !== ee) return;
              Ye.autographs.qR(Pe)
            }
            if (!le && Ye.map.getSnapshot().enabled) {
              const ee = (0, Ze.u)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: Ye.map.show
                }),
                Pe = (0, fe.N)(Ye.map.show);
              le = () => {
                ee(), Pe()
              }
            }!se && Ye.skills.getSnapshot().enabled && (se = (0, Ze.u)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: Ye.skills.show
            })), !de && Ye.collections.getSnapshot().enabled && (de = (0, Ze.u)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: Ye.collections.show
            })), !xe && Ye.quests.getSnapshot().enabled && (xe = (0, Ze.u)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: Ye.quests.show
            })), !We && Ye.autographs.getSnapshot().enabled && (We = (0, Ze.u)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: Ye.autographs.show
            }));
            const ye = Ye.dungeons.getSnapshot().enabled;
            var Qe;
            (se || xe || ye) && me !== ye && (me = ye, null === (Qe = Le) || void 0 === Qe || Qe(), Le = (0, Ze.u)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: vt
              },
              disabled: !ye,
              panel: !0,
              onClick: Ye.dungeons.show
            }));
            te || (te = (0, fe.P)((0, je.createElement)(tt, {
              controller: Ye
            }), {
              content: (0, je.createElement)(lt, {
                controller: Ye
              }),
              onClose: Ye.close
            }))
          },
          tR: () => {
            var ee;
            for (const Pe of ce.values()) Pe.tR();
            Oe.tR(), null === (ee = ve) || void 0 === ee || ee.tR(), Ye.skills.tR(), Ye.quests.tR(), Ye.dailyReward.tR(), Ye.mailbox.tR(), Ye.map.tR()
          }
        }
      }
  },
  66474: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye,
      g: () => qe
    });
    var Me = Ne(459);
    const qe = (0, Me.yb)([0, 0, -1]),
      ye = [{
        name: "S",
        bearing: (0, Me.yb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, Me.yb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: qe
      }, {
        name: "W",
        bearing: (0, Me.yb)([1, 0, 0])
      }]
  },
  66047: (ee, Pe, Ne) => {
    function Me(ee, Pe, Ne) {
      const Me = new Set,
        qe = new ResizeObserver(Ne),
        ye = () => {
          const Pe = new Set(document.querySelectorAll(ee));
          let ye = !1;
          for (const ee of Me) Pe.has(ee) || (qe.unobserve(ee), Me.delete(ee), ye = !0);
          for (const ee of Pe) Me.has(ee) || (qe.observe(ee), Ye.observe(ee, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), Me.add(ee));
          ye && Ne()
        },
        Ye = new MutationObserver((Pe => {
          Pe.some((ee => "attributes" === ee.type)) && Ne(), Pe.some((Pe => function(ee, Pe, Ne) {
            if ("childList" !== ee.type) return !1;
            for (const Me of ee.addedNodes)
              if (Me instanceof Element && (Me.matches(Pe) || Me.querySelector(Pe))) return !0;
            for (const Me of ee.removedNodes)
              if (Me instanceof Element)
                for (const ee of Ne)
                  if (Me.contains(ee)) return !0;
            return !1
          }(Pe, ee, Me))) && ye()
        }));
      Ye.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const te of Pe) qe.observe(te);
      return window.addEventListener("resize", Ne), ye(), Ne(), () => {
        qe.disconnect(), Ye.disconnect(), window.removeEventListener("resize", Ne)
      }
    }
    Ne.d(Pe, {
      c: () => Me
    })
  },
  66483: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => qe,
      h: () => ye
    });
    var Me = Ne(66474);

    function qe(ee, Pe, Ne) {
      return [100 * (Ne.mapMaxX - ee) / (Ne.mapMaxX - Ne.mapMinX), 100 * (Pe - Ne.mapMinZ) / (Ne.mapMaxZ - Ne.mapMinZ)]
    }

    function ye(ee, Pe, Ne, ye) {
      const [Ye, te] = qe(ee, Pe, ye), le = Me.g - Ne;
      return {
        rotation: le,
        transform: `rotate(${le}rad) translate(-${Ye}%, -${te}%)`
      }
    }
  },
  12887: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => te,
      e: () => le
    });
    var Me = Ne(23),
      qe = Ne(1818),
      ye = Ne(99);
    const Ye = {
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

    function te() {
      return (0, ye.isMobile)() && "function" === typeof navigator.vibrate
    }
    const le = new class {
      constructor(ee) {
        this.deps = ee, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ee, Pe) {
        var Ne;
        if (!this.deps.enabled()) return;
        const Me = Ye[ee],
          qe = null !== Pe && void 0 !== Pe ? Pe : Me.pattern;
        if (null === qe) return void console.warn("No vibration pattern for", ee);
        const ye = this.deps.now();
        ye - this.lastAnyAt < 40 && Me.priority < this.playingPriority || ye - (null !== (Ne = this.lastAt.get(ee)) && void 0 !== Ne ? Ne : -1 / 0) < Me.minGapMs || ye < this.playingUntil && Me.priority < this.playingPriority || (this.lastAt.set(ee, ye), this.lastAnyAt = ye, this.playingUntil = ye + qe.reduce(((ee, Pe) => ee + Pe), 0), this.playingPriority = Me.priority, this.deps.vibrate(qe))
      }
    }({
      vibrate: ee => {
        navigator.vibrate([...ee])
      },
      now: () => performance.now(),
      enabled: () => te() && Me.d.get("isTouchScreen") && Me.d.get("clientEscMenuOptions").vibration && !(0, qe.f)()
    })
  },
  45424: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => me
    });
    var Me = Ne(923),
      qe = Ne(45237);
    const ye = 1.2,
      Ye = {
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
        Nx: .5,
        bMe: !1
      },
      te = {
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
        Nx: .5,
        bMe: !1
      },
      le = {
        physicsBodyDimensions: {
          width: Me.d.ZL,
          height: Me.d.jL
        },
        hitBoxDimensions: {
          width: Me.d.ZL + .4,
          height: Me.d.jL + .6
        },
        eyeHeight: Me.d.jL * Me.d.playerEyeToHeightRatio,
        rideHeight: Me.d.jL - .3,
        Nx: .5,
        bMe: !1
      },
      se = {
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
        Nx: .5,
        bMe: !1
      },
      Qe = {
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
        Nx: .5,
        bMe: !1
      },
      xe = {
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
        Nx: .5,
        bMe: !1
      },
      Re = {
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
        Nx: .5,
        bMe: !1
      },
      Le = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: Me.d.ZL,
            height: Me.d.jL
          },
          hitBoxDimensions: {
            width: Me.d.ZL + .4,
            height: Me.d.jL + .6
          },
          eyeHeight: Me.d.jL * Me.d.playerEyeToHeightRatio,
          rideHeight: Me.d.jL - .1,
          Nx: qe.e.Nx,
          bMe: !0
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
        },
        Camel: {
          modelScale: ye,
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
        },
        "Cave Golem": Ye,
        "Draugr Zombie": {
          ...le,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": le,
        "Frost Golem": Ye,
        "Frost Zombie": {
          ...le,
          defaultPose: "zombie"
        },
        "Frost Skeleton": le,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: Me.d.ZL,
            height: Me.d.jL
          },
          hitBoxDimensions: {
            width: Me.d.ZL + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          Nx: .5,
          bMe: !1
        },
        Wolf: se,
        Bear: Qe,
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
          Nx: .5,
          bMe: !1
        },
        Stag: xe,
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
          Nx: .5,
          bMe: !1
        },
        Gorilla: Re,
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
          Nx: .5,
          bMe: !1
        },
        "Draugr Huntress": le,
        "Magma Golem": Ye,
        "Spirit Golem": Ye,
        "Spirit Wolf": se,
        "Spirit Bear": Qe,
        "Spirit Stag": xe,
        "Spirit Gorilla": Re,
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: Me.d.ZL,
            height: Me.d.jL
          },
          hitBoxDimensions: {
            width: Me.d.ZL + .4,
            height: Me.d.jL + .6
          },
          eyeHeight: Me.d.jL * Me.d.playerEyeToHeightRatio,
          rideHeight: Me.d.jL - .1,
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: Me.d.ZL,
            height: Me.d.jL
          },
          hitBoxDimensions: {
            width: Me.d.ZL + .4,
            height: Me.d.jL + .6
          },
          eyeHeight: Me.d.jL * Me.d.playerEyeToHeightRatio,
          rideHeight: Me.d.jL - .1,
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
        },
        Zombie: {
          ...le,
          defaultPose: "zombie"
        },
        Skeleton: le,
        Mummy: {
          ...le,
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
        },
        "Iron Guardian": te,
        "Gold Guardian": te,
        "Diamond Guardian": te,
        "Moonstone Guardian": te,
        "Iron Goofy Golem": te,
        "Gold Goofy Golem": te,
        "Diamond Goofy Golem": te,
        "Moonstone Goofy Golem": te,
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
          Nx: .5,
          bMe: !1
        }
      };

    function me(ee) {
      return Le[ee]
    }
  },
  9924: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Me
    });
    const Me = {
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
  13210: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => qe,
      h: () => Me
    });
    const Me = "skyblockSkills",
      qe = "skills_test_gym"
  },
  66510: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  66517: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  66526: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  66529: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  66537: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  66540: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  66548: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  66550: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  66554: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  66563: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  66572: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  66579: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  66582: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  66586: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);