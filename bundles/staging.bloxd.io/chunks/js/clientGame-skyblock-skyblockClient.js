export const id = 34;
export const ids = [34, 72];
export const modules = {
  7824: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Zw,
      g: () => gw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(76),
      jw = Uw(1527),
      pw = Uw(7832),
      ow = Uw(2581),
      Lw = Uw(4325),
      Kw = Uw(7836),
      tw = Uw(1428);
    const ew = new WeakMap;
    let Qw = 0;

    function hw(ww) {
      let Pw = ew.get(ww);
      return void 0 === Pw && (Pw = Qw++, ew.set(ww, Pw)), Pw
    }

    function Ew(ww) {
      let {
        piece: Pw
      } = ww;
      return "space" === Pw.kind ? (0, tw.jsx)(tw.Fragment, {
        children: Pw.text
      }) : (0, tw.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${Pw.delayMs}ms`
        },
        children: (0, tw.jsx)(pw.d, {
          text: "icon" === Pw.kind ? `[[${Pw.icon}]]` : Pw.text
        })
      })
    }

    function Zw(ww) {
      let {
        display: Pw
      } = ww;
      const {
        selectedLanguage: Uw
      } = (0, jw.F)(), Fw = (0, uw.useMemo)((() => (0, Kw.b)((0, Kw.f)(Pw).plan.pieces)), [Pw, Uw.code]);
      return (0, tw.jsxs)("div", {
        className: Dw()("Dialogue", {
          DialogueAnimateIn: !1 !== Pw.animateIn
        }),
        children: [Pw.speakerName && (0, tw.jsx)(ow.d, {
          text: Pw.speakerName,
          className: "DialogueSpeaker"
        }), (0, tw.jsx)("p", {
          className: "DialogueLine",
          children: Fw.map(((ww, Pw) => 1 === ww.length && "space" === ww[0].kind ? ww[0].text : (0, tw.jsx)("span", {
            className: "DialogueGlue",
            children: ww.map(((ww, Pw) => (0, tw.jsx)(Ew, {
              piece: ww
            }, Pw)))
          }, Pw)))
        })]
      })
    }
    const gw = (0, uw.memo)((function() {
      const ww = (0, Lw.n)("dialogue");
      return (0, tw.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: ww && (0, tw.jsx)(Zw, {
          display: ww
        }, hw(ww))
      })
    }))
  },
  7832: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => pw
    });
    var Fw = Uw(76),
      Dw = Uw(459),
      uw = Uw(2780),
      jw = Uw(1428);

    function pw(ww) {
      let {
        text: Pw
      } = ww;
      const Uw = [];
      let pw = "";
      return (0, Dw.xc)(Pw).forEach(((ww, Pw) => {
        if ("string" === typeof ww || !(0, uw.i)(ww.icon)) return void(pw += "string" === typeof ww ? ww : ww.icon);
        const Dw = Math.max(0, pw.trimEnd().search(/\S{1,12}$/));
        Uw.push((0, jw.jsxs)(Fw.Fragment, {
          children: [pw.slice(0, Dw), (0, jw.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [pw.slice(Dw), (0, jw.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": ww.icon,
              children: (0, jw.jsx)(uw.e, {
                itemName: ww.icon,
                amount: 0
              })
            })]
          })]
        }, Pw)), pw = ""
      })), Uw.push(pw), (0, jw.jsx)(jw.Fragment, {
        children: Uw
      })
    }
  },
  41695: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Dw,
      d: () => uw
    });
    const Fw = new WeakMap;

    function Dw(ww, Pw) {
      return Fw.set(ww, Pw), ww
    }

    function uw(ww) {
      var Pw;
      return null !== (Pw = Fw.get(ww)) && void 0 !== Pw ? Pw : null
    }
  },
  66595: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Fw
    });
    class Fw {
      constructor(ww, Pw, Uw) {
        this.Kt = ww, this.beforeOpen = Pw, this.afterClose = Uw, this.open = !1, this.oQ = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.oQ && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(ww) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(ww)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.oQ = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.oQ || (this.snapshot = this.buildSnapshot(), this.Kt(this.snapshot))
      }
    }
  },
  66263: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      SkyblockEntityFacing: () => pw,
      needsSkyblockEntityFacing: () => jw
    });
    var Fw = Uw(789),
      Dw = Uw(4014),
      uw = Uw(55275);

    function jw(ww, Pw) {
      if (ww.metaInfo === Fw.e || "Iron Guardian" === ww.type || "Gold Guardian" === ww.type) return !0;
      if ("Pig" === ww.type) return "sitting" === ww.pose;
      if ("Person" !== ww.meshKind || void 0 === ww.meshOpts) return !1;
      let Uw = null === Pw || void 0 === Pw ? void 0 : Pw.get(ww.meshOpts);
      if (void 0 === Uw) {
        var uw, jw;
        const Fw = (0, Dw.h)(ww);
        Uw = !1, "pig_napoleon" === (null === Fw || void 0 === Fw || null === (uw = Fw.opts.textures) || void 0 === uw ? void 0 : uw.head) ? Uw = !0 : "npc_pig_head" === (null === Fw || void 0 === Fw || null === (jw = Fw.opts.textures) || void 0 === jw ? void 0 : jw.head) && (Uw = "sitting" === Fw.opts.pose || "sitting"), Pw && (Pw.size >= 256 && Pw.clear(), Pw.set(ww.meshOpts, Uw))
      }
      return "sitting" === Uw ? "sitting" === ww.pose : Uw
    }(0, uw.f)("skyblock", ((ww, Pw) => {
      Pw.setFacingTolerance(jw(ww) ? 0 : null)
    }));
    class pw {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = ww, this.alsoVisit = Pw, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = ww => {
          var Pw;
          const Uw = this.api.getEntityInfo(ww);
          Uw && (jw(Uw, this.meshFacingCache) && (this.api.setFacingTolerance(ww, 0), this.nextFacing.add(ww)), null === (Pw = this.alsoVisit) || void 0 === Pw || Pw.call(this, ww, Uw))
        }
      }
      yt() {
        const {
          api: ww
        } = this, Pw = this.nextFacing;
        ww.forEachEntity(this.visit);
        for (const Uw of this.facing) Pw.has(Uw) || ww.setFacingTolerance(Uw, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = Pw
      }
      dispose() {
        for (const ww of this.facing) this.api.setFacingTolerance(ww, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  66887: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => kp
    });
    var Fw = Uw(46428);
    const Dw = "island";
    var uw = Uw(66870);

    function jw(ww, Pw, Uw) {
      const Fw = "local" === Pw,
        jw = ww.background,
        ow = Pw => jw ? (0, uw.c)(Pw[0] - ww.mapOrigin[0], Pw[2] - ww.mapOrigin[2], jw.bounds) : [50, 50],
        Lw = (ww.insideDungeon ? [] : ww.landmarks).map((ww => {
          var Pw, Fw;
          return {
            id: ww.id,
            name: Uw(ww.visited && ww.nameKey ? null !== (Pw = ww.mapLabelKey) && void 0 !== Pw ? Pw : ww.nameKey : "skyblockGame:mapUnknown"),
            icon: ww.visited && null !== (Fw = ww.icon) && void 0 !== Fw ? Fw : "unknown",
            visited: ww.visited,
            current: !1,
            position: ow(ww.position),
            travelKind: "landmark",
            travelId: ww.id
          }
        })),
        Kw = ww.zones.map((Pw => {
          var Fw;
          return {
            id: Pw.id,
            name: Uw(Pw.visited && Pw.nameKey ? Pw.nameKey : "skyblockGame:mapUnknown"),
            icon: Pw.visited && null !== (Fw = Pw.icon) && void 0 !== Fw ? Fw : "unknown",
            visited: Pw.visited,
            current: Pw.id === ww.zoneId,
            position: Pw.position,
            thumbnail: Pw.visited ? Pw.id : void 0,
            travelKind: "zone",
            travelId: Pw.id
          }
        })),
        tw = ww.insideDungeon || !jw ? [] : ww.portals.map((ww => {
          var Pw;
          return {
            id: ww.id,
            name: Uw(null !== (Pw = ww.nameKey) && void 0 !== Pw ? Pw : "skyblockGame:mapUnknown"),
            icon: ww.visited ? "dungeons" === ww.destination ? "portal_orange" : "portal" : "unknown",
            visited: ww.visited,
            current: !1,
            position: ow(ww.position),
            colour: ww.colour,
            travelKind: "zone",
            travelId: ww.destination
          }
        })),
        ew = Fw ? Lw : Kw,
        Qw = ew.filter((ww => ww.visited)).length,
        hw = jw ? (jw.bounds.mapMaxX - jw.bounds.mapMinX) / (jw.bounds.mapMaxZ - jw.bounds.mapMinZ) : 2,
        Ew = jw ? JSON.stringify([jw.bounds, ww.mapOrigin]) : "";
      return {
        local: Fw,
        points: ew,
        portals: Fw ? tw : [],
        progress: ew.length ? Uw("skyblockGame:mapDiscovered", {
          current: String(Qw),
          total: String(ew.length)
        }) : null,
        percent: ew.length ? 100 * Qw / ew.length : 0,
        canTravel: [...ew, ...Fw ? tw : []].some((ww => ww.visited && !ww.current)),
        noLandmarks: Fw && !ww.insideDungeon && 0 === Lw.length,
        background: jw ? {
          imageKey: jw.imageKey,
          fallbackImageKey: ww.zoneId,
          geometryKey: Ew,
          label: Uw(jw.labelKey),
          colour: jw.backgroundColour,
          ratio: hw
        } : null,
        connections: pw(ww.zones),
        minimap: jw ? {
          imageKey: jw.imageKey,
          fallbackImageKey: ww.zoneId,
          geometryKey: Ew,
          label: Uw(jw.labelKey),
          colour: jw.backgroundColour,
          caption: Uw(ww.zoneId === Dw ? "skyblockGame:zoneIsland" : jw.labelKey),
          width: (jw.bounds.mapMaxX - jw.bounds.mapMinX) / jw.minimapSpan * 100 + "%",
          height: (jw.bounds.mapMaxZ - jw.bounds.mapMinZ) / jw.minimapSpan * 100 + "%",
          markers: [...Lw, ...tw]
        } : null
      }
    }

    function pw(ww) {
      const Pw = new Set;
      return ww.flatMap((Uw => Uw.connections.flatMap((Fw => {
        const Dw = ww.find((ww => ww.id === Fw)),
          uw = [Uw.id, Fw].sort().join("|");
        return !Dw || Pw.has(uw) ? [] : (Pw.add(uw), [{
          id: `${Uw.id}-${Fw}`,
          start: Uw.position,
          end: Dw.position,
          explored: Uw.visited && Dw.visited
        }])
      }))))
    }
    var ow = Uw(66595);
    class Lw extends ow.e {}
    const Kw = "skyblockMapView";
    class tw extends Lw {
      constructor(ww, Pw, Uw) {
        let Dw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          uw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          jw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(ww, Dw, uw), this.requestTravel = Pw, this.translate = Uw, this.now = jw, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = ww => {
          this.tab = ww, this.feedbackKey = "", this.emit()
        }, this.travel = (ww, Pw) => {
          if (!this.map || this.pending || this.oQ) return;
          const Uw = ("zone" === ww ? this.map.zones : this.map.landmarks).find((ww => ww.id === Pw));
          if (Uw) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in Uw && !Uw.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (Uw.visited)
              if ("zone" === ww && Pw === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const Uw = ++this.nextRequestId;
                this.pending = {
                  requestId: Uw,
                  expiresAt: this.now() + Fw.b
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: ww,
                  mapTravelTargetId: Pw,
                  mapTravelRequestId: Uw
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
      setTranslator(ww) {
        this.translate = ww, this.emit()
      }
      Gt(ww) {
        var Pw;
        if (!this.oQ)
          if ("entities" !== ww.kind)
            if ("open" !== ww.kind) {
              var Uw, Fw;
              if ("snapshot" === ww.kind)(null === (Uw = ww.snapshot) || void 0 === Uw ? void 0 : Uw.zoneId) !== (null === (Fw = this.map) || void 0 === Fw ? void 0 : Fw.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = ww.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === ww.kind) {
                var Dw;
                ww.requestId === (null === (Dw = this.pending) || void 0 === Dw ? void 0 : Dw.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (ww.requestId === (null === (Pw = this.pending) || void 0 === Pw ? void 0 : Pw.requestId)) {
                var uw;
                this.pending = null, this.feedbackKey = null !== (uw = ww.errorKey) && void 0 !== uw ? uw : "", null === ww.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = ww.entities
      }
      yt() {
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
          presentation: this.map ? jw(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var ew = Uw(472);
    const Qw = 67.5 * Math.PI / 180;

    function hw(ww, Pw) {
      const Uw = Math.abs(ww);
      if (Uw > Qw || Pw.trackHalfWidth <= 0) return null;
      const Fw = Pw.trackHalfWidth,
        Dw = Pw.screenHalfWidth / (Pw.tanHalfFovX * Math.max(.5, Math.cos(Pw.pitch))),
        uw = Math.min(Math.atan(.6 * Fw / Dw), .75 * Qw),
        jw = Dw * Math.tan(uw);
      let pw;
      if (Uw <= uw) pw = Dw * Math.tan(Uw);
      else {
        const ww = Qw - uw,
          Pw = Math.max(0, Dw * ww / (Math.cos(uw) ** 2 * (Fw - jw)) - 1),
          ow = (Uw - uw) / ww;
        pw = jw + (Fw - jw) * (1 + Pw) * ow / (1 + Pw * ow)
      }
      return 50 + Math.sign(ww) * pw * 50 / Fw
    }
    class Ew {
      constructor(ww, Pw) {
        this.map = ww, this.visited = Pw, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = Pw ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const ww = this.map.getSnapshot().map;
        return !ww || ww.insideDungeon ? [] : ww.landmarks.filter((ww => ww.visited === this.visited)).map((ww => {
          var Pw, Uw;
          return {
            id: `landmark:${ww.id}`,
            position: ww.position,
            icon: null !== (Pw = ww.icon) && void 0 !== Pw ? Pw : "unknown",
            nameKey: null !== (Uw = ww.nameKey) && void 0 !== Uw ? Uw : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class Zw {
      constructor(ww, Pw, Uw, Fw) {
        this.map = ww, this.kind = Pw, this.position = Uw, this.alive = Fw, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = Pw, this.range = "enemy" === Pw ? 48 : 64, this.limit = 12
      }
      pH(ww) {
        if ("enemy" !== this.kind || this.alive(ww.QU)) return this.position(ww.QU)
      }
      getPoints() {
        const ww = [];
        for (const Fw of this.map.getEntities()) {
          if (Fw.kind !== this.kind || "enemy" === this.kind && !this.alive(Fw.compassEntityId)) continue;
          const Dw = this.position(Fw.compassEntityId);
          var Pw, Uw;
          if (Dw) ww.push({
            id: `${this.kind}:${Fw.compassEntityId}`,
            QU: Fw.compassEntityId,
            kind: this.kind,
            icon: null !== (Pw = Fw.icon) && void 0 !== Pw ? Pw : Fw.npcSkin ? `npc_${Fw.npcSkin}` : this.kind,
            displayName: Fw.displayName,
            position: Dw,
            nameKey: null !== (Uw = Fw.nameKey) && void 0 !== Uw ? Uw : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return ww
      }
    }
    class gw {
      constructor(ww) {
        this.map = ww, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const ww = this.map.getSnapshot().map;
        return !ww || ww.insideDungeon ? [] : ww.portals.map((ww => {
          var Pw;
          return {
            id: "portal:" + ww.id,
            kind: "portal",
            position: ww.position,
            nameKey: null !== (Pw = ww.nameKey) && void 0 !== Pw ? Pw : "skyblockGame:compassUnvisitedZone",
            icon: ww.visited ? "dungeons" === ww.destination ? "portal_orange" : "portal" : "unknown",
            colour: ww.colour
          }
        }))
      }
    }
    class Ww {
      constructor(ww) {
        this.target = ww, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const ww = this.target();
        return ww ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: ww.position,
          nameKey: ww.nameKey
        }] : []
      }
    }

    function nw(ww, Pw, Uw) {
      let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ww.position;
      const Dw = Fw[0] - Pw[0],
        uw = Fw[2] - Pw[2];
      return {
        ...ww,
        position: Fw,
        offset: ew.c.computeShortestRotation(Uw, (0, ew.Jb)([Dw, 0, uw])),
        distance: Math.hypot(Dw, Fw[1] - Pw[1], uw)
      }
    }
    let sw;

    function aw(ww, Pw) {
      var Uw;
      return (null === (Uw = sw) || void 0 === Uw ? void 0 : Uw.locale) !== Pw && (sw = {
        locale: Pw,
        near: new Intl.NumberFormat(Pw, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(Pw, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (ww < 10 ? sw.near : sw.far).format(ww)
    }
    class Aw {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(ww) {
        return this.providers.set(ww.id, ww), this.refreshAt = 0, () => {
          this.providers.get(ww.id) === ww && (this.providers.delete(ww.id), this.refreshAt = 0)
        }
      }
      frame(ww, Pw, Uw) {
        if (Uw >= this.refreshAt) {
          this.refreshAt = Uw + 200, this.candidates = [];
          for (const Pw of this.providers.values()) {
            if (!Pw.enabled) continue;
            const Uw = Pw.getPoints().map((Pw => {
              const Uw = Pw.position;
              return {
                point: Pw,
                distance: Math.hypot(Uw[0] - ww[0], Uw[1] - ww[1], Uw[2] - ww[2])
              }
            })).filter((ww => ww.distance <= Pw.range)).sort(((ww, Pw) => ww.distance - Pw.distance)).slice(0, Pw.limit);
            for (const {
                point: ww
              }
              of Uw) this.candidates.push({
              provider: Pw,
              point: ww
            })
          }
        }
        const Fw = [];
        for (const {
            point: Dw,
            provider: uw
          }
          of this.candidates) {
          if (!uw.enabled) continue;
          const Uw = uw.pH ? uw.pH(Dw) : Dw.position;
          if (Uw) {
            const uw = nw(Dw, ww, Pw, Uw);
            Math.abs(uw.offset) <= Qw && Fw.push(uw)
          }
        }
        return Fw
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var lw = Uw(4355),
      dw = Uw(76);
    const Hw = [{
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
      qw = Hw.length;

    function Mw(ww) {
      return ww >= qw ? 1 : ww + 1
    }
    const mw = "skyblockQuests",
      fw = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      Bw = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function zw(ww) {
      let Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const Uw = Math.max(0, Math.floor(ww)),
        Fw = Math.floor(Uw % 1e3 / 100),
        Dw = Math.floor(Uw / 1e3),
        uw = Dw % 60,
        jw = Math.floor(Dw / 60),
        pw = jw % 60,
        ow = Math.floor(jw / 60),
        Lw = ww => ww < 10 ? `0${ww}` : String(ww),
        Kw = Pw ? `.${Fw}` : "";
      return ow > 0 ? `${ow}:${Lw(pw)}:${Lw(uw)}${Kw}` : `${pw}:${Lw(uw)}${Kw}`
    }
    const Yw = "skyblockDevQuests",
      Sw = "none",
      iw = {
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
      kw = "Compressed Messy Stone",
      xw = {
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
      Gw = ["Stone", "Diorite", "Andesite", "Granite"],
      vw = new Set(Gw),
      Cw = (Object.keys(xw), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const yw = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function Rw(ww, Pw) {
      const Uw = Math.floor(5 * ww / (2 * Pw + 1));
      return Math.min(4, Math.max(0, Uw))
    }
    var Ow = Uw(824);
    var Tw = Uw(38056);
    var Jw = Uw(66221),
      Vw = Uw(4349),
      rw = Uw(25),
      Iw = Uw(12322);
    const Xw = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      Nw = 1e3;

    function bw(ww) {
      return Math.max(0, ww)
    }

    function wP(ww) {
      return 1 + .01 * bw(ww)
    }

    function PP(ww) {
      return 1 + .005 * bw(ww)
    }

    function UP(ww) {
      return 1 + .005 * bw(ww)
    }

    function FP(ww) {
      return .01 * bw(ww)
    }

    function DP(ww) {
      return 150 / (150 + bw(ww))
    }

    function uP(ww) {
      return 1 + .002 * bw(ww)
    }

    function jP(ww) {
      return Math.round(10 * ww) / 10
    }

    function pP(ww, Pw) {
      switch (ww) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: jP(100 * (PP(Pw) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: jP(100 * (wP(Pw) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: jP(100 * (UP(Pw) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: jP(100 * FP(Pw))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: jP(100 * (1 - DP(Pw)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: jP(100 * (uP(Pw) - 1))
          }
      }
    }

    function oP(ww) {
      return "farming" === ww ? 200 : 100
    }

    function LP(ww, Pw) {
      if (!Number.isSafeInteger(ww) || ww < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const Uw = oP(Pw),
        Fw = ww => function(ww, Pw) {
          return oP(ww) * Pw * (Pw + 1) / 2
        }(Pw, ww);
      let Dw = Math.min(Nw, Math.floor((Math.sqrt(8 * ww / Uw + 1) - 1) / 2));
      return Dw < Nw && Fw(Dw + 1) <= ww ? Dw++ : Fw(Dw) > ww && Dw--, {
        totalXp: ww,
        level: Dw,
        xpIntoLevel: ww - Fw(Dw),
        xpForNextLevel: Dw === Nw ? null : Uw * (Dw + 1)
      }
    }
    const KP = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function tP(ww) {
      return KP.has(ww)
    }
    const eP = new Set(ew.yb);

    function QP(ww) {
      return eP.has(ww)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const hP = {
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
      EP = {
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
      ZP = {
        ...EP,
        ...Object.fromEntries(Object.entries(Cw).map((ww => {
          let [Pw, Uw] = ww;
          return [Pw, 9 * EP[Uw]]
        })))
      },
      gP = {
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
      WP = {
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
    const nP = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      sP = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function aP(ww) {
      return `rgb(${sP[ww].join(", ")})`
    }

    function AP(ww, Pw, Uw) {
      if (!Uw) return ww(Pw);
      const Fw = {};
      for (const [Dw, uw] of Object.entries(Uw)) Fw[Dw] = "string" === typeof uw ? uw : ww(uw.translationKey);
      return ww(Pw, Fw)
    }
    class lP {
      constructor(ww, Pw) {
        this.now = ww, this.getJournal = Pw, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(ww) {
        const Pw = dP(ww);
        if (Pw) this.pending.push(ww);
        else {
          const Pw = this.pending.findIndex(dP);
          this.pending.splice(-1 === Pw ? this.pending.length : Pw, 0, ww)
        }
        return (null === this.current || null !== this.followUp && !Pw) && (this.advance(), !0)
      }
      setHeld(ww) {
        return this.held = ww, !ww && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      yt() {
        const ww = this.getJournal(),
          Pw = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === Pw ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === Pw || void 0 === Pw ? void 0 : Pw.kind) && ww && ww.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === Pw || void 0 === Pw ? void 0 : Pw.kind)) {
          const ww = this.findFollowUp(this.current);
          if ("step" !== (null === ww || void 0 === ww ? void 0 : ww.kind) || ww.questId !== Pw.questId || ww.step.id !== Pw.step.id) return this.showFollowUp(ww, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(ww, Pw, Uw) {
        var Fw, Dw, uw, jw;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, ww, Uw);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, ww);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, ww, Pw);
        const {
          questCompletionKind: pw,
          questCompletionNameKey: ow
        } = this.current, Lw = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, Kw = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, tw = "step" === (null === (Fw = this.followUp) || void 0 === Fw ? void 0 : Fw.kind) ? this.followUp : null, ew = "explore" === (null === (Dw = this.followUp) || void 0 === Dw ? void 0 : Dw.kind);
        let Qw;
        return Qw = ew ? ww("skyblockGame:questExploreTitle") : null !== tw ? "quest" === pw ? ww("skyblockGame:questNextQuestTitle", {
          quest: ww(tw.questNameKey)
        }) : ww("skyblockGame:questNextStepTitle") : ww("started" === pw ? "skyblockGame:questStartedTitle" : "quest" === pw ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? pw : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: Qw,
          name: ew ? Pw("skyblockGame:questExploreName") : null !== tw ? AP(Pw, tw.step.nameKey, tw.step.nameParams) : AP(Pw, ow, Lw),
          description: ew ? Pw("skyblockGame:questExploreDescription") : null === tw ? null : AP(Pw, tw.step.descriptionKey, tw.step.descriptionParams),
          reward: null === this.followUp && Kw > 0 ? Pw("skyblockGame:questCoinRewardSuffix", {
            amount: Kw.toLocaleString(Uw)
          }) : null,
          iconItem: null !== (uw = null === tw || void 0 === tw ? void 0 : tw.step.questIconItem) && void 0 !== uw ? uw : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== tw && (null === (jw = this.getJournal()) || void 0 === jw ? void 0 : jw.trackedQuestId) === tw.questId ? tw.step.nameKey : null
        }
      }
      getSkillLevelView(ww, Pw, Uw) {
        let {
          skill: Fw,
          beforeLevel: Dw,
          level: uw
        } = ww;
        const jw = pP(Fw, Dw),
          pw = pP(Fw, uw);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: Pw(`skyblockGame:${Fw}`),
          name: Pw("skyblockGame:skillLevelUp", {
            to: uw.toLocaleString(Uw)
          }),
          description: jw.percent === pw.percent ? null : Pw(`${pw.translationKey}Change`, {
            before: jw.percent.toLocaleString(Uw),
            after: pw.percent.toLocaleString(Uw)
          }),
          reward: null,
          iconItem: nP[Fw],
          accent: aP(Fw),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(ww, Pw) {
        let {
          landmarkNameKey: Uw
        } = ww;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: Pw("skyblockGame:landmarkDiscovered"),
          name: Pw(Uw),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(ww, Pw, Uw) {
        let {
          titleKey: Fw,
          textKey: Dw,
          params: uw = {},
          nameKeys: jw = {},
          iconItem: pw = null
        } = ww;
        const ow = {
          ...uw
        };
        for (const [Lw, Kw] of Object.entries(jw)) ow[Lw] = Pw(Kw);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: Pw(Fw),
          name: Uw(Dw, ow),
          description: null,
          reward: null,
          iconItem: pw,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var ww;
        if (null !== this.followUp) return 5600;
        switch (null === (ww = this.current) || void 0 === ww ? void 0 : ww.questCompletionKind) {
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
      showFollowUp(ww, Pw) {
        null === ww || this.held ? this.advance() : (this.followUp = ww, this.token++, this.shownAt = this.now(), this.expiresAt = null !== Pw && void 0 !== Pw ? Pw : this.shownAt + this.durationMs())
      }
      findFollowUp(ww) {
        var Pw;
        const Uw = this.getJournal();
        if (!Uw || this.hasPendingQuestPopup() || dP(ww)) return null;
        const Fw = "started" === ww.questCompletionKind ? Uw.active.some((Pw => Pw.id === ww.questCompletionQuestId)) : "quest" === ww.questCompletionKind ? Uw.completed.some((Pw => Pw.id === ww.questCompletionQuestId)) : [...Uw.active, ...Uw.completed].some((Pw => Pw.id === ww.questCompletionQuestId && Pw.subquests.some((Pw => Pw.id === ww.questCompletionStepId && "completed" === Pw.status))));
        if (!Fw) return null;
        if ("quest" === ww.questCompletionKind && 0 === Uw.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const Dw = Uw.active.find((ww => ww.id === Uw.trackedQuestId)),
          uw = null !== (Pw = null === Dw || void 0 === Dw ? void 0 : Dw.subquests.find((ww => "ready" === ww.status))) && void 0 !== Pw ? Pw : null === Dw || void 0 === Dw ? void 0 : Dw.subquests.find((ww => "active" === ww.status));
        return uw ? {
          kind: "step",
          questId: Dw.id,
          questNameKey: Dw.nameKey,
          step: uw
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((ww => !dP(ww)))
      }
      advance() {
        var ww;
        this.current = this.held ? null : null !== (ww = this.pending.shift()) && void 0 !== ww ? ww : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function dP(ww) {
      return HP(ww.questCompletionKind)
    }

    function HP(ww) {
      return "skillLevel" === ww || "landmark" === ww || "npcNote" === ww
    }
    var qP = Uw(66640),
      MP = Uw(66711),
      mP = Uw(66426),
      fP = Uw(4040);
    const BP = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function zP(ww) {
      const Pw = new fP.j(ww);
      return {
        radius: 45,
        squareness: 3,
        wobbles: BP.map((ww => {
          let {
            lobes: Uw,
            amount: Fw
          } = ww;
          return {
            lobes: Uw[Math.floor(Pw.next() * Uw.length)],
            amount: Fw[0] + Pw.next() * (Fw[1] - Fw[0]),
            phase: 2 * Pw.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function YP(ww) {
      let {
        radius: Pw,
        squareness: Uw,
        wobbles: Fw,
        samples: Dw
      } = ww;
      const uw = [];
      for (let jw = 0; jw < Dw; jw++) {
        const ww = 2 * Math.PI * jw / Dw,
          pw = Math.cos(ww),
          ow = Math.sin(ww),
          Lw = Pw * (Math.abs(pw) ** Uw + Math.abs(ow) ** Uw) ** (-1 / Uw) * Fw.reduce(((Pw, Uw) => {
            let {
              lobes: Fw,
              amount: Dw,
              phase: uw
            } = Uw;
            return Pw + Dw * Math.sin(Fw * ww + uw)
          }), 1);
        uw.push(`${(50+Lw*pw).toFixed(2)} ${(50+Lw*ow).toFixed(2)}`)
      }
      return `M${uw.join("L")}Z`
    }
    var SP = Uw(4822);
    const iP = ".InGameHeaderContainer, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class kP {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.oQ = !1, this.mountCompass = ww => {
          var Pw;
          if (null === (Pw = this.stopLayout) || void 0 === Pw || Pw.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !ww || this.oQ) return;
          const Uw = ww.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: ww,
            track: Uw,
            label: ww.querySelector(".SkyblockCompassLabel")
          }, Uw.replaceChildren();
          for (let Dw = 0; Dw < 4; Dw++) {
            const ww = document.createElement("span");
            ww.className = "SkyblockCompassCardinal", Uw.appendChild(ww), this.cardinals.push(ww)
          }
          const Fw = (0, mP.c)(iP, [ww], this.layout);
          this.stopLayout = () => {
            Fw(), Uw.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = ww => {
          this.terrain = this.oQ ? null : ww, this.render(this.frame)
        }, this.mountMinimapSearchArea = ww => {
          this.mountSearchArea("minimap", ww)
        }, this.mountMapSearchArea = ww => {
          this.mountSearchArea("map", ww)
        }, this.mountPlayer = ww => {
          this.player = this.oQ ? null : ww, this.render(this.frame)
        }, this.mountWaypoint = ww => {
          var Pw, Uw;
          if (null === (Pw = this.stopWaypoint) || void 0 === Pw || Pw.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !ww || this.oQ) return;
          const Fw = ww.querySelector(".SkyblockQuestWaypointMarker");
          Fw.replaceChildren((0, MP.c)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: ww,
            marker: Fw,
            clip: ww.querySelector(".SkyblockQuestWaypointTextClip"),
            text: ww.querySelector(".SkyblockQuestWaypointText"),
            label: ww.querySelector(".SkyblockQuestWaypointLabel"),
            distance: ww.querySelector(".SkyblockQuestWaypointDistance"),
            hint: ww.querySelector(".SkyblockQuestWaypointHint")
          };
          const Dw = () => {
              this.waypointMarkerSize = {
                width: Fw.offsetWidth,
                height: Fw.offsetHeight
              }, this.waypointInset = {
                x: Fw.offsetWidth / 2 + 8,
                top: Fw.offsetHeight + 8,
                bottom: 8
              }
            },
            uw = new ResizeObserver((() => {
              Dw(), this.render(this.frame)
            }));
          uw.observe(Fw, {
            box: "border-box"
          });
          const jw = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", jw), null === (Uw = window.visualViewport) || void 0 === Uw || Uw.addEventListener("resize", jw), this.stopWaypoint = () => {
            var ww;
            uw.disconnect(), window.removeEventListener("resize", jw), null === (ww = window.visualViewport) || void 0 === ww || ww.removeEventListener("resize", jw)
          }, jw(), Dw(), this.render(this.frame)
        }, this.mountWaypointOrigin = ww => {
          var Pw;
          if (null === (Pw = this.stopWaypointOrigin) || void 0 === Pw || Pw.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = ww && !this.oQ ? Number(ww.dataset.notificationToken) : null, ww && !this.oQ && !(0, SP.d)()) {
            const Pw = {
              nameKey: ww.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = Pw;
            const Uw = () => {
                const Uw = ww.getBoundingClientRect();
                Pw.x = (Uw.left + Uw.width / 2) / window.innerWidth * 100, Pw.y = (Uw.top + Uw.height / 2) / window.innerHeight * 100
              },
              Fw = new ResizeObserver(Uw);
            Fw.observe(ww.parentElement), Fw.observe(ww), window.addEventListener("resize", Uw), this.stopWaypointOrigin = () => {
              Fw.disconnect(), window.removeEventListener("resize", Uw)
            }, Uw()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const ww = this.compass.root,
            Pw = getComputedStyle(ww),
            Uw = getComputedStyle(document.documentElement),
            Fw = parseFloat(Uw.fontSize),
            Dw = parseFloat(Pw.getPropertyValue("--compass-icon-size")) * Fw,
            uw = "1" === Pw.getPropertyValue("--compass-fit-top").trim(),
            jw = uw ? 1 : 8,
            pw = Array.from(document.querySelectorAll(iP), (ww => {
              var Pw;
              return (null !== (Pw = ww.querySelector(".MiddleTextTop")) && void 0 !== Pw ? Pw : ww).getBoundingClientRect()
            })).filter((ww => ww.width > 0 && ww.height > 0));
          let ow = (parseFloat(Uw.getPropertyValue("--notchTop")) || 0) + jw,
            Lw = "";
          if (uw) {
            const Pw = window.innerWidth / 2,
              Uw = ww.getBoundingClientRect().height,
              uw = [ow, ...pw.map((ww => Math.max(ow, ww.bottom + jw)))].sort(((ww, Pw) => ww - Pw));
            for (const ww of uw) {
              let uw = Pw - 8;
              for (const Fw of pw) Fw.bottom + jw <= ww || Fw.top >= ww + Uw + jw || (uw = Math.min(uw, Fw.right <= Pw ? Pw - Fw.right - 8 : Fw.left - Pw - 8));
              const Kw = 2 * uw - Dw;
              if (Kw >= 16 * Fw) {
                Lw = `${Kw}px`, ow = ww;
                break
              }
            }
          }
          ww.style.maxWidth !== Lw && (ww.style.maxWidth = Lw);
          const Kw = ww.getBoundingClientRect(),
            tw = this.compassSize.trackHalfWidth;
          if (Kw.width > 0) {
            const ww = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: ww.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * Dw / ww.width
          }
          if (!Lw)
            for (const ew of pw) ew.right > Kw.left - 8 && ew.left < Kw.right + 8 && (ow = Math.max(ow, ew.bottom + jw));
          ww.style.top = `${ow}px`, this.compassSize.trackHalfWidth !== tw && this.render(this.frame)
        }
      }
      mountSearchArea(ww, Pw) {
        this.searchAreas[ww] = this.oQ ? null : Pw, this.render(this.frame)
      }
      render(ww) {
        if (this.oQ) return;
        if (this.frame = ww, this.compass && (xP(this.compass.root, !ww), ww)) {
          const Pw = this.compassSize.trackHalfWidth / 50;
          ww.compass.cardinals.forEach(((ww, Uw) => {
            const Fw = this.cardinals[Uw];
            Fw.textContent !== ww.name && (Fw.textContent = ww.name), xP(Fw, ww.hidden), Fw.style.translate = ww.left * Pw + "px"
          }));
          const Uw = new Set;
          ww.compass.markers.forEach(((Fw, Dw) => {
            var uw;
            Uw.add(Fw.id);
            let jw = this.markers.get(Fw.id);
            jw || (jw = document.createElement("span"), jw.className = "SkyblockCompassMarker", this.markers.set(Fw.id, jw), this.compass.track.appendChild(jw)), jw.dataset.icon !== Fw.icon && (jw.dataset.icon = Fw.icon, jw.replaceChildren((0, MP.c)(Fw.icon))), jw.style.color = null !== (uw = Fw.colour) && void 0 !== uw ? uw : "", jw.style.translate = Fw.left * Pw + "px", jw.style.zIndex = String(ww.compass.markers.length - Dw), jw.title !== Fw.name && (jw.title = Fw.name)
          }));
          for (const [ww, Fw] of this.markers) Uw.has(ww) || (Fw.remove(), this.markers.delete(ww));
          this.compass.label.textContent !== ww.compass.label && (this.compass.label.textContent = ww.compass.label)
        }
        this.terrain && (xP(this.terrain, !(null !== ww && void 0 !== ww && ww.minimap)), null !== ww && void 0 !== ww && ww.minimap && (this.terrain.style.transform = ww.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", ww.minimap.iconRotation)));
        const Pw = null === ww || void 0 === ww ? void 0 : ww.searchArea;
        for (const Uw of [this.searchAreas.minimap, this.searchAreas.map])
          if (Uw && (xP(Uw, !Pw), Pw)) {
            if (this.searchAreaPath.seed !== Pw.shapeSeed && (this.searchAreaPath = {
                seed: Pw.shapeSeed,
                d: YP(zP(Pw.shapeSeed))
              }), Uw.dataset.shapeSeed !== Pw.shapeSeed) {
              Uw.dataset.shapeSeed = Pw.shapeSeed;
              for (const ww of Uw.querySelectorAll("path")) ww.setAttribute("d", this.searchAreaPath.d)
            }
            Uw.style.left = `${Pw.left}%`, Uw.style.top = `${Pw.top}%`, Uw.style.width = `${Pw.width}%`, Uw.style.height = `${Pw.height}%`
          } if (this.player && (xP(this.player, !(null !== ww && void 0 !== ww && ww.player) || ww.player.hidden), null !== ww && void 0 !== ww && ww.player && (this.player.style.left = `${ww.player.left}%`, this.player.style.top = `${ww.player.top}%`, this.player.style.setProperty("--map-player-rotation", ww.player.rotation))), this.waypoint) {
          const {
            root: Pw,
            marker: Uw,
            clip: Fw,
            text: Dw,
            label: uw,
            distance: jw,
            hint: pw
          } = this.waypoint, ow = !(null !== ww && void 0 !== ww && ww.waypoint) || null !== ww.waypoint.popupToken && ww.waypoint.popupToken !== this.waypointOriginToken;
          xP(Pw, ow);
          let Lw = 1;
          const Kw = this.waypointLaunch;
          if (!ow && Kw && ww.waypoint.nameKey === Kw.nameKey) {
            const ww = performance.now();
            Kw.startedAt ??= ww, Lw = Math.min(1, Math.max(0, (ww - Kw.startedAt - 450) / 1e3)), Uw.style.opacity = String(Math.min(1, (ww - Kw.startedAt) / 150)), 1 === Lw && (this.waypointLaunch = null)
          } else Uw.style.opacity = "", Kw && null !== Kw.startedAt && (this.waypointLaunch = null);
          if (Pw.classList.toggle("Launching", Lw < 1), null !== ww && void 0 !== ww && ww.waypoint) {
            const Pw = this.waypointInset,
              ow = "quest_talk" === ww.waypoint.markerIcon ? function(ww, Pw, Uw) {
                if (!ww.text || null === ww.blockHeight || 0 === ww.nearness) return ww;
                const Fw = ww.blockHeight / 100 * Uw.height,
                  Dw = -ww.nearness * (GP * Fw + Pw.width / 2),
                  uw = ww.nearness * (vP * Fw + Pw.height / 2);
                return {
                  ...ww,
                  text: {
                    x: ww.text.x + Dw / Uw.width * 100,
                    y: ww.text.y + uw / Uw.height * 100
                  }
                }
              }(ww.waypoint, this.waypointMarkerSize, this.viewport) : ww.waypoint,
              tw = (0, qP.b)(ow, Pw, this.viewport),
              ew = Lw * Lw * (3 - 2 * Lw),
              Qw = Lw < 1 ? Kw.x + (tw.x - Kw.x) * ew : tw.x,
              hw = Lw < 1 ? Kw.y + (tw.y - Kw.y) * ew : tw.y;
            Uw.style.translate = `${Qw}vw ${hw}vh`, Fw.style.clipPath = `inset(${Pw.top}px ${Pw.x}px ${Pw.bottom}px)`, xP(Dw, Lw < 1 || !ww.waypoint.text), Dw.style.opacity = String(1 - ww.waypoint.nearness), ww.waypoint.text && (Dw.style.translate = `${ww.waypoint.text.x}vw ${ww.waypoint.text.y}vh`), uw.textContent !== ww.waypoint.name && (uw.textContent = ww.waypoint.name), this.markerIcon !== ww.waypoint.markerIcon && (this.markerIcon = ww.waypoint.markerIcon, Uw.replaceChildren((0, MP.c)(this.markerIcon))), jw.textContent !== ww.waypoint.distance && (jw.textContent = ww.waypoint.distance), xP(pw, null === ww.waypoint.hint), null !== ww.waypoint.hint && pw.textContent !== ww.waypoint.hint && (pw.textContent = ww.waypoint.hint)
          }
        }
      }
      dispose() {
        var ww, Pw;
        this.mountWaypointOrigin(null), this.render(null), null === (ww = this.stopLayout) || void 0 === ww || ww.call(this), this.stopLayout = null, null === (Pw = this.stopWaypoint) || void 0 === Pw || Pw.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.oQ = !0
      }
    }

    function xP(ww, Pw) {
      ww.hidden !== Pw && (ww.hidden = Pw)
    }
    const GP = .55,
      vP = .6;
    var CP = Uw(66863);
    const yP = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class RP {
      constructor(ww, Pw, Uw, Fw) {
        this.map = ww, this.quests = Pw, this.compass = Uw, this.display = new kP, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.oQ = !1, this.snapshot = null, this.texts = new Map, this.translate = Fw
      }
      setTranslator(ww, Pw) {
        this.translate = ww, this.locale = Pw, this.metresFormat = new Intl.NumberFormat(Pw), this.texts.clear()
      }
      translateCached(ww, Pw) {
        const Uw = void 0 === Pw ? ww : `${ww} ${Pw}`;
        let Fw = this.texts.get(Uw);
        return void 0 === Fw && (this.texts.size >= 500 && this.texts.clear(), Fw = this.translate(ww, void 0 === Pw ? void 0 : {
          distance: Pw
        }), this.texts.set(Uw, Fw)), Fw
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(ww, Pw, Uw) {
        if (this.oQ) return;
        if (!ww) return this.snapshot = null, void this.display.render(null);
        const Fw = this.map.getSnapshot().map,
          Dw = Uw.cameraHeading,
          jw = {
            ...this.display.compassSize,
            tanHalfFovX: Uw.tanHalfFovX,
            pitch: Uw.cameraPitch
          },
          pw = [];
        if (Fw)
          for (const uw of this.compass.frame(ww, Dw, Pw)) {
            const ww = hw(uw.offset, jw);
            null !== ww && pw.push({
              ...uw,
              left: ww
            })
          }
        const ow = function(ww, Pw) {
            const Uw = [],
              Fw = ww => "quest" === ww.kind ? ww.distance - 1 : ww.distance,
              Dw = [...ww].sort(((ww, Pw) => Fw(ww) - Fw(Pw) || ww.id.localeCompare(Pw.id)));
            for (const uw of Dw) {
              let ww = !1;
              if ("quest" !== uw.kind)
                for (const Fw of Uw)
                  if (Math.abs(Fw.left - uw.left) < Pw) {
                    ww = !0;
                    break
                  } ww || Uw.push(uw)
            }
            return Uw
          }(pw, this.display.compassSpacing),
          Lw = function(ww) {
            let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              Uw = null;
            for (const Fw of ww) Math.abs(Fw.offset) <= Pw && (!Uw || Fw.distance < Uw.distance || Fw.distance === Uw.distance && Math.abs(Fw.offset) < Math.abs(Uw.offset)) && (Uw = Fw);
            return Uw
          }(ow),
          Kw = ww => {
            var Pw;
            return null !== (Pw = ww.displayName) && void 0 !== Pw ? Pw : this.translateCached(ww.nameKey)
          },
          tw = {
            compass: {
              markers: ow.map((ww => ({
                id: ww.id,
                icon: ww.icon,
                colour: ww.colour,
                name: Kw(ww),
                left: ww.left
              }))),
              cardinals: CP.d.map((ww => {
                let {
                  name: Pw,
                  bearing: Uw
                } = ww;
                const Fw = hw(ew.c.computeShortestRotation(Dw, Uw), jw);
                return {
                  name: Pw,
                  left: null !== Fw && void 0 !== Fw ? Fw : 0,
                  hidden: null === Fw
                }
              })),
              label: Lw ? `${Kw(Lw)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",aw(Lw.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== Fw && void 0 !== Fw && Fw.background) {
          const Pw = ww[0] - Fw.mapOrigin[0],
            Uw = ww[2] - Fw.mapOrigin[2],
            {
              rotation: jw,
              transform: pw
            } = (0, uw.e)(Pw, Uw, Dw, Fw.background.bounds);
          tw.minimap = {
            transform: pw,
            iconRotation: -jw + "rad"
          };
          const [ow, Lw] = (0, uw.c)(Pw, Uw, Fw.background.bounds);
          tw.player = {
            left: ow,
            top: Lw,
            hidden: ow < 0 || Lw < 0 || ow > 100 || Lw > 100,
            rotation: -jw + "rad"
          }
        }
        const {
          waypoint: Qw
        } = this.quests.getSnapshot();
        if ("search" === (null === Qw || void 0 === Qw ? void 0 : Qw.questMarkerIcon) && null !== Fw && void 0 !== Fw && Fw.background) {
          const {
            bounds: ww
          } = Fw.background, [Pw, Uw] = (0, uw.c)(Qw.position[0] - Fw.mapOrigin[0], Qw.position[2] - Fw.mapOrigin[2], ww);
          tw.searchArea = {
            left: Pw,
            top: Uw,
            width: 6400 / (ww.mapMaxX - ww.mapMinX),
            height: 6400 / (ww.mapMaxZ - ww.mapMinZ),
            shapeSeed: Qw.nameKey
          }
        }
        const Ew = this.quests.getNotificationSnapshot(),
          Zw = "completion" === (null === Ew || void 0 === Ew ? void 0 : Ew.phase) && !HP(Ew.kind);
        if (Qw && !Zw) {
          const Pw = Math.hypot(...Qw.position.map(((Pw, Uw) => Pw - ww[Uw]))),
            Fw = Math.round(Pw),
            Dw = "talk" === Qw.questMarkerIcon ? Math.min(1, Math.max(0, (10 - Pw) / 5)) : 0,
            uw = Uw.projectWorldPosToViewport(Qw.position),
            jw = uw && Uw.projectWorldPosToViewport([Qw.position[0], Qw.position[1] - 1, Qw.position[2]]);
          tw.waypoint = {
            ...Uw.projectWorldPosToScreenPos(Qw.position),
            text: uw,
            nearness: Dw * Dw * (3 - 2 * Dw),
            blockHeight: uw && jw ? jw.y - uw.y : null,
            name: this.translateCached(Qw.nameKey),
            nameKey: Qw.nameKey,
            markerIcon: Qw.questMarkerIcon ? yP[Qw.questMarkerIcon] : "quest",
            popupToken: (null === Ew || void 0 === Ew ? void 0 : Ew.waypointNameKey) === Qw.nameKey ? Ew.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(Fw)),
            hint: "search" === Qw.questMarkerIcon && Math.hypot(Qw.position[0] - ww[0], Qw.position[2] - ww[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = tw, this.display.render(tw)
      }
      dispose() {
        this.oQ = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const OP = "skyblockSkillsView";
    class cP extends Lw {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Uw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ww => ww,
          Fw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          Dw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ww => ww;
        super(ww, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = Pw, this.translate = Uw, this.locale = Fw, this.itemName = Dw, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = ww => {
          this.selected = ww, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(ww, Pw, Uw) {
        this.translate = ww, Pw !== this.locale && (this.numberFormat = new Intl.NumberFormat(Pw)), this.locale = Pw, this.itemName = Uw, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(ww) {
        let Pw = this.skillText.get(ww);
        return Pw || (Pw = {
          label: this.translate(`skyblockGame:${ww}`),
          description: this.translate(`skyblockGame:${ww}Description`)
        }, this.skillText.set(ww, Pw)), Pw
      }
      sources(ww) {
        if ("mining" === ww || "fishing" === ww) return this.buildSources(ww);
        let Pw = this.sourceText.get(ww);
        return Pw || (Pw = this.buildSources(ww), this.sourceText.set(ww, Pw)), Pw
      }
      buildSources(ww) {
        const Pw = this.translate;
        return "exploration" === ww ? [Pw("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), Pw("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === ww ? [Pw("skyblockGame:logSource", {
          xp: this.number(hP["Maple Log"])
        })] : "combat" === ww ? [Pw("skyblockGame:creatureKillSource"), Pw("skyblockGame:noEnvironmentalXp")] : "farming" === ww ? [Pw("skyblockGame:cropSource", {
          xp: this.number(gP["Wheat|FreshlyGrown"])
        }), Pw("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), Pw("skyblockGame:noYoungCropXp")] : Object.entries("mining" === ww ? ZP : WP).map((ww => {
          let [Uw, Fw] = ww;
          return Pw("skyblockGame:itemXpSource", {
            item: this.itemName(Uw),
            xp: this.number(Fw)
          })
        }))
      }
      number(ww) {
        return this.numberFormat.format(ww)
      }
      benefit(ww, Pw) {
        const Uw = pP(ww, Pw);
        return this.translate(Uw.translationKey, {
          bonus: this.number(Uw.percent)
        })
      }
      Gt(ww) {
        if (!this.oQ) {
          if ("snapshot" === ww.kind) this.progress = ww.progress, this.pending.clear(), this.recent = null;
          else if ("award" === ww.kind && this.progress) {
            const {
              award: Pw
            } = ww;
            this.progress = {
              ...this.progress,
              [Pw.skill]: Pw.after
            };
            for (const [ww, Fw] of this.pending) Fw.skill === Pw.skill && this.pending.delete(ww);
            const Uw = Pw.after.level > Pw.before.level;
            this.recordGain(Pw.skill, Pw.amount, Uw ? ++this.nextLevelUpToken : null), Uw && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: Pw.skill,
              beforeLevel: Pw.before.level,
              level: Pw.after.level
            })
          } else {
            if ("rejectBlock" === ww.kind) return void this.rejectBlock(ww.position);
            if ("open" === ww.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(ww, Pw, Uw) {
        if (!this.progress || this.oQ || Uw) return;
        const Fw = function(ww, Pw) {
          const Uw = ww.split("|")[0];
          return "Air" === Pw || Pw === `Barkless ${ww}` ? Object.hasOwn(hP, Uw) ? {
            skill: "foraging",
            amount: hP[Uw]
          } : "Air" !== Pw ? null : Object.hasOwn(ZP, ww) ? {
            skill: "mining",
            amount: ZP[ww]
          } : tP(ww) ? {
            skill: "farming",
            amount: 10
          } : QP(ww) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(gP, ww) ? {
            skill: "farming",
            amount: gP[ww]
          } : Object.hasOwn(xw, ww) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(Pw, "Air");
        if (!Fw) return;
        const Dw = ww.join(",");
        if (this.pending.has(Dw)) return;
        const uw = this.predictedProgress(Fw.skill).totalXp + Fw.amount;
        Number.isSafeInteger(uw) && (this.pending.set(Dw, {
          ...Fw,
          expires: this.now() + 2e3
        }), this.recordGain(Fw.skill, 0), this.emit())
      }
      rejectBlock(ww) {
        this.pending.delete(ww.join(",")) && this.emit()
      }
      yt() {
        if (this.oQ) return;
        let ww = !1;
        for (const [Pw, Uw] of this.pending) Uw.expires <= this.now() && (this.pending.delete(Pw), ww = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, ww = !0), ww && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(ww, Pw) {
        var Uw, Fw;
        let Dw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const uw = (null === (Uw = this.recent) || void 0 === Uw ? void 0 : Uw.skill) === ww && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          jw = (null === (Fw = this.recent) || void 0 === Fw ? void 0 : Fw.skill) === ww && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: ww,
          confirmed: uw + Pw,
          expires: this.now() + 3e3,
          levelUpToken: null !== Dw && void 0 !== Dw ? Dw : jw
        }
      }
      pendingXp(ww) {
        let Pw = 0;
        for (const Uw of this.pending.values()) Uw.skill === ww && (Pw += Uw.amount);
        return Pw
      }
      predictedProgress(ww) {
        const Pw = this.progress[ww],
          Uw = this.pendingXp(ww);
        return Uw ? LP(Pw.totalXp + Uw, ww) : Pw
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var ww, Pw, Uw;
        const Fw = this.progress ? Xw.map((ww => {
            const Pw = this.predictedProgress(ww);
            return {
              ...this.text(ww),
              icon: nP[ww],
              benefit: this.benefit(ww, Pw.level),
              sources: this.sources(ww),
              id: ww,
              selected: ww === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(Pw.level)
              }),
              xp: null === Pw.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(Pw.xpIntoLevel),
                target: this.number(Pw.xpForNextLevel)
              }),
              percent: null === Pw.xpForNextLevel ? 100 : Math.min(100, Pw.xpIntoLevel / Pw.xpForNextLevel * 100)
            }
          })) : [],
          Dw = Fw.find((ww => {
            var Pw;
            return ww.id === (null === (Pw = this.recent) || void 0 === Pw ? void 0 : Pw.skill)
          })),
          uw = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: Fw,
          detail: null !== (ww = Fw.find((ww => ww.selected))) && void 0 !== ww ? ww : null,
          overallLevel: this.progress ? Xw.reduce(((ww, Pw) => ww + this.predictedProgress(Pw).level), 0) : null,
          hud: Dw && uw > 0 ? {
            skill: Dw,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(uw)
            }),
            levelUpToken: null !== (Pw = null === (Uw = this.recent) || void 0 === Uw ? void 0 : Uw.levelUpToken) && void 0 !== Pw ? Pw : null,
            colour: aP(Dw.id)
          } : null
        }
      }
    }
    const TP = Math.max(1600, 600, 950) + 400,
      JP = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      VP = "skyblockQuestsView",
      rP = "skyblockQuestNotificationView";
    class IP extends Lw {
      constructor(ww, Pw, Uw) {
        let Dw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          uw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          jw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          pw = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(ww, Dw, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = Pw, this.translate = Uw, this.now = uw, this.locale = jw, this.publishNotification = pw, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var ww, Pw;
          this.selected = null !== (ww = null === (Pw = this.authoritative) || void 0 === Pw ? void 0 : Pw.trackedQuestId) && void 0 !== ww ? ww : null, this.show()
        }, this.select = ww => {
          this.selected = ww, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const ww = this.snapshot.detail;
          !this.oQ && null !== ww && void 0 !== ww && ww.canTrack && (this.trackReplyDeadline = this.now() + Fw.b, this.requestTracking(ww.id), this.emit())
        }, this.viewDialogue = () => {
          const ww = this.snapshot.detail;
          var Pw;
          ww && (null === (Pw = this.onViewDialogue) || void 0 === Pw || Pw.call(this, ww.id))
        }, this.notifications = new lP(uw, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var ww, Pw;
        return null !== (ww = null === (Pw = this.authoritative) || void 0 === Pw ? void 0 : Pw.trackedQuestId) && void 0 !== ww ? ww : null
      }
      notify(ww) {
        !this.oQ && this.notifications.enqueue(ww) && this.emitNotification()
      }
      setNotificationsHeld(ww) {
        (this.notifications.setHeld(ww) || ww) && this.emitNotification()
      }
      yt() {
        var ww, Pw;
        if (this.oQ) return;
        this.notifications.yt() && this.emitNotification();
        let Uw = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, Uw = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, Uw = !0);
        const Fw = XP(this.authoritative);
        null !== Fw && void 0 !== Fw && null !== (ww = Fw.questClock) && void 0 !== ww && ww.running && this.clockText(Fw) !== (null === (Pw = this.snapshot.tracked) || void 0 === Pw ? void 0 : Pw.clock) && (Uw = !0), Uw && this.emit()
      }
      setTranslator(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = ww, this.locale = Pw, this.emitNotification(), this.emit()
      }
      Gt(ww) {
        if (!this.oQ)
          if ("completion" === ww.kind) this.notify(ww.questCompletion);
          else if ("landmark" === ww.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: ww.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === ww.kind) {
          var Pw, Uw, Fw;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: ww.npcNoteTitleKey,
            textKey: ww.npcNoteTextKey,
            params: null !== (Pw = ww.npcNoteParams) && void 0 !== Pw ? Pw : {},
            nameKeys: null !== (Uw = ww.npcNoteNameKeys) && void 0 !== Uw ? Uw : {},
            iconItem: null !== (Fw = ww.npcNoteIconItem) && void 0 !== Fw ? Fw : null
          })
        } else if ("open" === ww.kind) this.show();
        else if ("guidance" === ww.kind) this.waypoint = ww.waypoint, this.compassTarget = ww.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === ww.kind) {
          this.authoritative = ww.snapshot, this.notifications.yt() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const Pw = this.trackedStepPulse;
          this.updateTrackedStepPulse(ww.snapshot), this.emit(), this.trackedStepPulse > Pw && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.oQ || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var ww;
        return null !== (ww = this.translateWithIcons) && void 0 !== ww ? ww : this.translate
      }
      clockText(ww) {
        const Pw = ww.questClock;
        if (!Pw) return null;
        const Uw = Pw.elapsedMs + (Pw.running ? this.now() - this.receivedAt : 0);
        return void 0 === Pw.countdownFromMs ? zw(Uw, !1) : zw(1e3 * Math.ceil(Math.max(0, Pw.countdownFromMs - Uw) / 1e3), !1)
      }
      updateTrackedStepPulse(ww) {
        var Pw, Uw, Fw;
        const Dw = XP(ww);
        if (!Dw) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const uw = ww => Dw.subquests.filter((Pw => ww(Pw.status))).map((ww => ww.id)),
          jw = uw((ww => "completed" === ww || "skipped" === ww)),
          pw = uw((ww => "locked" !== ww)),
          ow = (null === (Pw = this.trackedSteps) || void 0 === Pw ? void 0 : Pw.questId) === Dw.id && Dw.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (ow) {
          const ww = jw.filter((ww => !ow.finished.has(ww))),
            Pw = uw((ww => "active" === ww || "ready" === ww)).filter((ww => !ow.unlocked.has(ww)));
          ww.length > 0 && this.trackedStepPulse++, (ww.length > 0 || Pw.length > 0) && (this.trackedChange = {
            finished: new Set(ww),
            unlocked: new Set(Pw),
            expiresAt: this.now() + TP
          })
        } else {
          var Lw;
          this.trackedStepPulse = (null === (Lw = this.trackedSteps) || void 0 === Lw ? void 0 : Lw.questId) === Dw.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: Dw.id,
          progress: Dw.progress,
          finished: new Set([...null !== (Uw = null === ow || void 0 === ow ? void 0 : ow.finished) && void 0 !== Uw ? Uw : [], ...jw]),
          unlocked: new Set([...null !== (Fw = null === ow || void 0 === ow ? void 0 : ow.unlocked) && void 0 !== Fw ? Fw : [], ...pw])
        }
      }
      entry(ww, Pw) {
        var Uw, Fw;
        const Dw = ww.id === (null === (Uw = this.authoritative) || void 0 === Uw ? void 0 : Uw.trackedQuestId),
          uw = null !== this.trackReplyDeadline,
          jw = this.questTextTranslator(),
          pw = ww.subquests.map((Pw => {
            var Uw, Fw, uw, pw, ow, Lw;
            const Kw = null !== (Uw = Pw.handInNpcName) && void 0 !== Uw ? Uw : ww.giverName,
              tw = this.translate("skyblockGame:progress", {
                current: Pw.progress.toLocaleString(this.locale),
                target: Pw.target.toLocaleString(this.locale)
              }),
              ew = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: Kw ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [Pw.status],
              Qw = "active" === Pw.status || "ready" === Pw.status;
            return {
              id: Pw.id,
              name: AP(jw, Pw.nameKey, Pw.nameParams),
              description: AP(jw, Pw.descriptionKey, Pw.descriptionParams),
              progress: tw,
              status: Pw.status,
              statusLabel: ew ? this.translate(ew, {
                npc: Kw
              }) : tw,
              iconItem: Qw && null !== (Fw = Pw.questIconItem) && void 0 !== Fw ? Fw : null,
              barPercent: "active" === Pw.status && Pw.showsProgressBar ? Math.min(100, 100 * Pw.progress / Pw.target) : null,
              justFinished: Dw && null !== (uw = null === (pw = this.trackedChange) || void 0 === pw ? void 0 : pw.finished.has(Pw.id)) && void 0 !== uw && uw,
              justUnlocked: Dw && null !== (ow = null === (Lw = this.trackedChange) || void 0 === Lw ? void 0 : Lw.unlocked.has(Pw.id)) && void 0 !== ow && ow
            }
          }));
        return {
          id: ww.id,
          name: AP(jw, ww.nameKey, ww.nameParams),
          description: AP(jw, ww.descriptionKey, ww.descriptionParams),
          progress: Pw ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: ww.progress.toLocaleString(this.locale),
            target: ww.target.toLocaleString(this.locale)
          }),
          completed: Pw,
          tracked: Dw,
          selected: ww.id === this.selected,
          canTrack: !Pw && !Dw && !uw,
          trackLabel: this.translate(Dw ? "skyblockGame:trackingQuest" : uw ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== ww.id,
          subquests: pw,
          focusStep: null !== (Fw = pw.find((ww => null !== ww.barPercent))) && void 0 !== Fw ? Fw : null,
          clock: this.clockText(ww)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow, Lw;
        const Kw = [...null !== (ww = null === (Pw = this.authoritative) || void 0 === Pw ? void 0 : Pw.active) && void 0 !== ww ? ww : [], ...null !== (Uw = null === (Fw = this.authoritative) || void 0 === Fw ? void 0 : Fw.completed) && void 0 !== Uw ? Uw : []];
        var tw, ew, Qw, hw;
        Kw.some((ww => ww.id === this.selected)) || (this.selected = null !== (tw = null !== (ew = null === (Qw = this.authoritative) || void 0 === Qw ? void 0 : Qw.trackedQuestId) && void 0 !== ew ? ew : null === (hw = Kw[0]) || void 0 === hw ? void 0 : hw.id) && void 0 !== tw ? tw : null);
        const Ew = null !== (Dw = null === (uw = this.authoritative) || void 0 === uw ? void 0 : uw.active.map((ww => this.entry(ww, !1)))) && void 0 !== Dw ? Dw : [];
        Ew.sort(((ww, Pw) => Number(Pw.tracked) - Number(ww.tracked)));
        const Zw = null !== (jw = null === (pw = this.authoritative) || void 0 === pw ? void 0 : pw.completed.map((ww => this.entry(ww, !0)))) && void 0 !== jw ? jw : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: Ew,
          completed: Zw,
          completedExpanded: this.completedExpanded,
          detail: null !== (ow = [...Ew, ...Zw].find((ww => ww.selected))) && void 0 !== ow ? ow : null,
          tracked: null !== (Lw = Ew.find((ww => ww.tracked))) && void 0 !== Lw ? Lw : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function XP(ww) {
      var Pw;
      return null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.active.find((Pw => Pw.id === ww.trackedQuestId))) && void 0 !== Pw ? Pw : null
    }
    const NP = "skyblockDungeonsView";
    class bP extends Lw {
      constructor(ww, Pw) {
        let Uw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          Fw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(ww, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = Pw, this.locale = Uw, this.requestEnter = Fw, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = ww => {
          this.selected = ww, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const ww = this.pickerEntry(),
            Pw = null === ww || void 0 === ww ? void 0 : ww.difficulties[this.pageIndex];
          void 0 !== Pw && null !== Pw.unlockedBoss && (this.close(), this.requestEnter(ww.id, Pw.difficulty))
        }
      }
      setTranslator(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = ww, this.locale = Pw, this.emit()
      }
      Gt(ww) {
        var Pw, Uw;
        if (!this.oQ) return "open" === ww.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== ww.kind ? "snapshot" === ww.kind && (this.authoritative = ww.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (Pw = null === (Uw = this.pickerEntry()) || void 0 === Uw ? void 0 : Uw.difficulties.length) && void 0 !== Pw ? Pw : 1) - 1)), null === ww.snapshot && this.open ? this.close() : this.emit()) : this.choose(ww.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(ww) {
        var Pw;
        const Uw = null === (Pw = this.authoritative) || void 0 === Pw ? void 0 : Pw.dungeons.find((Pw => Pw.id === ww));
        void 0 !== Uw ? this.open && this.pickerDungeonId === ww || (this.pickerDungeonId = ww, this.pageIndex = Math.max(0, Uw.difficulties.findLastIndex((ww => null !== ww.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${ww}`)
      }
      turnTo(ww) {
        var Pw, Uw;
        const Fw = null !== (Pw = null === (Uw = this.pickerEntry()) || void 0 === Uw ? void 0 : Uw.difficulties.length) && void 0 !== Pw ? Pw : 0;
        ww < 0 || ww >= Fw || ww === this.pageIndex || (this.pageIndex = ww, this.emit())
      }
      pickerEntry() {
        var ww, Pw;
        return null !== (ww = null === (Pw = this.authoritative) || void 0 === Pw ? void 0 : Pw.dungeons.find((ww => ww.id === this.pickerDungeonId))) && void 0 !== ww ? ww : null
      }
      difficulty(ww) {
        const Pw = ww.completions > 0,
          Uw = null === ww.bestMs ? null : zw(ww.bestMs);
        return {
          difficulty: ww.difficulty,
          label: this.translate(fw[ww.difficulty]),
          colour: Bw[ww.difficulty],
          beaten: Pw,
          bestTime: Uw,
          completions: ww.completions,
          summary: Pw ? [null === Uw ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: Uw
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: ww.completions.toLocaleString(this.locale)
          })].filter((ww => null !== ww)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(ww) {
        const Pw = ww.difficulties.map((ww => this.difficulty(ww))),
          Uw = Pw.filter((ww => ww.beaten)).length;
        return {
          id: ww.id,
          name: this.translate(ww.nameKey),
          selected: ww.id === this.selected,
          beatenSummary: `${Uw} / ${Pw.length}`,
          difficulties: Pw
        }
      }
      picker() {
        const ww = this.pickerEntry();
        if (null === ww || 0 === ww.difficulties.length) return null;
        const Pw = ww.difficulties.map(((Pw, Uw) => {
          var Fw, Dw, uw, jw;
          const pw = Pw.unlockedBoss,
            ow = null === pw ? this.lockedHint(ww, Uw) : null;
          return {
            ...this.difficulty(Pw),
            unlocked: null !== pw,
            bossName: null === pw ? null : this.translate(pw.bossNameKey),
            bossMobType: null !== (Fw = null === pw || void 0 === pw ? void 0 : pw.bossMobType) && void 0 !== Fw ? Fw : null,
            bossMobVariation: null !== (Dw = null === pw || void 0 === pw ? void 0 : pw.bossMobVariation) && void 0 !== Dw ? Dw : null,
            lockedHint: null !== (uw = null === ow || void 0 === ow ? void 0 : ow.text) && void 0 !== uw ? uw : null,
            lockedHintHighlight: null !== (jw = null === ow || void 0 === ow ? void 0 : ow.highlight) && void 0 !== jw ? jw : null,
            current: Uw === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(ww.nameKey),
          pages: Pw,
          page: Pw[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < Pw.length - 1
        }
      }
      lockedHint(ww, Pw) {
        var Uw, Fw, Dw;
        if (0 === Pw && "number" === typeof ww.combatLevelLock) {
          const Pw = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: ww.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: Pw,
            colour: aP("combat"),
            icon: nP.combat
          })
        }
        const uw = null !== (Uw = null === (Fw = this.authoritative) || void 0 === Fw ? void 0 : Fw.dungeons) && void 0 !== Uw ? Uw : [],
          jw = Pw > 0 ? ww : null !== (Dw = uw[uw.indexOf(ww) - 1]) && void 0 !== Dw ? Dw : null,
          pw = Pw > 0 ? ww.difficulties[Pw - 1] : null === jw || void 0 === jw ? void 0 : jw.difficulties[0];
        if (null === jw || void 0 === pw) return null;
        const ow = this.translate(jw.nameKey);
        if (null === pw.unlockedBoss) return jw === ww ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, pw.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: ow
        }, pw.difficulty);
        const Lw = this.translate(pw.unlockedBoss.bossNameKey);
        return jw === ww ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: Lw
        }, pw.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: Lw,
            dungeon: ow
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(ww, Pw, Uw) {
        return this.hintHighlighting(ww, Pw, "difficulty", {
          name: this.translate(fw[Uw]),
          colour: Bw[Uw],
          icon: null
        })
      }
      hintHighlighting(ww, Pw, Uw, Fw) {
        let {
          name: Dw,
          colour: uw,
          icon: jw
        } = Fw;
        const pw = this.translate(ww, {
          ...Pw,
          [Uw]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(ww, {
            ...Pw,
            [Uw]: Dw
          }),
          highlight: 2 === pw.length ? {
            before: pw[0],
            name: Dw,
            after: pw[1],
            colour: uw,
            icon: jw
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var ww, Pw, Uw;
        const Fw = null !== (ww = null === (Pw = this.authoritative) || void 0 === Pw ? void 0 : Pw.dungeons) && void 0 !== ww ? ww : [];
        var Dw, uw;
        Fw.some((ww => ww.id === this.selected)) || (this.selected = null !== (Dw = null === (uw = Fw[0]) || void 0 === uw ? void 0 : uw.id) && void 0 !== Dw ? Dw : null);
        const jw = Fw.map((ww => this.entry(ww)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: jw,
          detail: null !== (Uw = jw.find((ww => ww.selected))) && void 0 !== Uw ? Uw : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const wU = ["mining", "farming", "foraging", "fishing", "combat"],
      PU = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      UU = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function FU() {
      for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
      return Pw.map(((ww, Pw) => ({
        amount: ww,
        coins: PU[Pw],
        xp: UU[Pw]
      })))
    }
    const DU = FU(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      uU = FU(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      jU = FU(50, 100, 250, 500, 1e3, 2500, 5e3),
      pU = FU(25, 50, 100, 250, 500, 1e3),
      oU = FU(10, 25, 50, 100, 250, 500, 1e3),
      LU = FU(1, 5, 10, 25, 50);

    function KU(ww, Pw) {
      return {
        id: ww,
        category: "fishing",
        item: Pw,
        drops: [Pw],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oU
      }
    }
    const tU = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: uU
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: jU
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: jU
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: pU
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: pU
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: uU
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: DU
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: DU
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: DU
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: jU
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: uU
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: uU
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: uU
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: jU
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: jU
      }, KU("wheatfish", "Wheatfish"), KU("darter", "Darter"), KU("sunset_minnow", "Sunset Minnow"), KU("root_flounder", "Root Flounder"), KU("greenfin_loach", "Greenfin Loach"), KU("red_strongfish", "Red Strongfish"), KU("green_strongfish", "Green Strongfish"), KU("boomerang_fish", "Boomerang Fish"), KU("seahorse", "Seahorse"), KU("spined_stickleback", "Spined Stickleback"), KU("moon_strongfish", "Moon Strongfish"), KU("boulder_bass", "Boulder Bass"), KU("grass_snapper", "Grass Snapper"), KU("crystal_wheatfish", "Crystalized Wheatfish", LU), KU("moonstone_pupfish", "Moonstone Pupfish", LU), KU("reedglass_minnow", "Reedglass Minnow"), KU("mangrove_herring", "Mangrove Herring"), KU("mudline_perch", "Mudline Perch"), KU("coastal_mullet", "Coastal Mullet"), KU("reef_sardine", "Reef Sardine"), KU("root_perch", "Root Perch"), KU("driftwood_catfish", "Driftwood Catfish"), KU("aether_minnow", "Aether Minnow"), KU("needlefish", "Tri-Pointed Needlefish"), KU("threadfin_bream", "Threadfin Bream"), KU("mudbelly_tilapia", "Mudbelly Tilapia"), KU("rotslab_eel", "Rotslab Eel"), KU("polarflash_electron", "Polarflash Electron"), KU("mireback_carp", "Mireback Carp"), KU("blackwater_bream", "Blackwater Bream"), KU("stone_grouper", "Stone Grouper"), KU("shadeback_ray", "Shadeback Ray"), KU("glacial_silverfish", "Glacial Silverfish"), KU("hatchetfish", "Hatchetfish"), KU("moonlit_boomerang", "Moonlit Boomerang Fish"), KU("murkborne_ray", "Murkborne Ray"), KU("bamboo_catfish", "Bamboo Catfish"), KU("mossback_arapaima", "Mossback Arapaima"), KU("murk_stingray", "Murk Stingray"), KU("channel_sawfish", "Channel Sawfish"), KU("boned_sturgeon", "Boned Sturgeon"), KU("oarfish", "Oarfish"), KU("snakehead", "Snakehead", LU), KU("eldertide_leviathan", "Eldertide Leviathan", LU), KU("pithead", "Pithead"), KU("electric_eel", "Electric Eel"), KU("shadow_darter", "Shadow Darter"), KU("abyss_carp", "Abyss Carp"), KU("nomai_moray", "Nomai Moray"), KU("silver_dragonfish", "Silver Dragonfish"), KU("giant_moray", "Giant Moray"), KU("coelacanth", "Coelacanth", LU), KU("frost_herring", "Frost Herring"), KU("permafrost_halibut", "Permafrost Halibut"), KU("glacial_lanternfish", "Glacial Lanternfish"), KU("frozen_grenadier", "Frozen Grenadier"), KU("blackfin_icefish", "Blackfin Icefish"), KU("moonfish", "Moonfish"), KU("alpha_strongfish", "Alpha Moon Strongfish"), KU("deep_lanternfish", "Deepwater Lanternfish", LU), KU("pearlescent_moonfish", "Pearlescent Moonfish", LU), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: uU
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: pU
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: pU
      }],
      eU = (new Map(tU.map((ww => [ww.id, ww]))), new Map),
      QU = new Map;
    for (const xp of tU) {
      for (const [ww, Pw] of Object.entries(null !== (hU = xp.blocks) && void 0 !== hU ? hU : {})) {
        var hU;
        eU.set(ww, {
          collection: xp,
          amount: Pw
        })
      }
      for (const ww of null !== (EU = xp.drops) && void 0 !== EU ? EU : []) {
        var EU;
        QU.set(ww, xp)
      }
    }

    function ZU(ww, Pw) {
      let Uw = 0;
      for (; Uw < ww.tiers.length && Pw >= ww.tiers[Uw].amount;) Uw++;
      return Uw
    }
    const gU = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function WU(ww) {
      return gU[ww - 1]
    }
    const nU = "skyblockCollectionsView";
    class sU extends Lw {
      constructor(ww, Pw) {
        let Uw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          Fw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ww => ww;
        super(ww, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = Pw, this.locale = Uw, this.itemName = Fw, this.counts = null, this.category = "mining", this.selected = tU[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = ww => {
          this.category = ww, this.selected = this.inCategory(ww)[0].id, this.emit()
        }, this.select = ww => {
          this.selected = ww, this.emit()
        }
      }
      setTranslator(ww, Pw, Uw) {
        this.translate = ww, this.locale = Pw, this.itemName = Uw, this.emit()
      }
      Gt(ww) {
        if (!this.oQ)
          if ("collOpen" !== ww.kind) {
            (ww.collFull || null === this.counts) && (this.counts = new Map);
            for (const [Pw, Uw] of ww.collCounts) this.counts.set(Pw, Uw);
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
        var ww;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const Pw = this.inCategory(this.category).map((ww => this.collectionView(ww))),
          Uw = tU.reduce(((ww, Pw) => ww + this.tierOf(Pw)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: wU.map((ww => this.categoryView(ww))),
          collections: Pw,
          detail: null !== (ww = Pw.find((ww => ww.selected))) && void 0 !== ww ? ww : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(Uw)
          })
        }
      }
      categoryView(ww) {
        const Pw = this.inCategory(ww),
          Uw = Pw.reduce(((ww, Pw) => ww + this.tierOf(Pw)), 0),
          Fw = Pw.reduce(((ww, Pw) => ww + Pw.tiers.length), 0);
        return {
          id: ww,
          label: this.translate(`skyblockGame:${ww}`),
          icon: nP[ww],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(Uw),
            target: this.number(Fw)
          }),
          selected: ww === this.category
        }
      }
      collectionView(ww) {
        var Pw, Uw;
        const Fw = null !== (Pw = this.counts.get(ww.id)) && void 0 !== Pw ? Pw : 0,
          Dw = ZU(ww, Fw),
          uw = null !== (Uw = ww.tiers[Dw]) && void 0 !== Uw ? Uw : null,
          jw = 0 === Dw ? 0 : ww.tiers[Dw - 1].amount;
        return {
          id: ww.id,
          name: this.itemName(ww.item),
          icon: ww.item,
          selected: ww.id === this.selected,
          locked: 0 === Fw,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(Fw)
          }),
          tier: 0 === Dw ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(Dw),
          percent: null === uw ? 100 : Math.min(100, (Fw - jw) / (uw.amount - jw) * 100),
          progress: null === uw ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(Fw),
            target: this.number(uw.amount)
          }),
          nextReward: null === uw ? null : this.reward(ww, uw.coins, uw.xp)
        }
      }
      reward(ww, Pw, Uw) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(Pw),
          xp: this.number(Uw),
          skill: this.translate(`skyblockGame:${ww.category}`)
        })
      }
      tierLabel(ww) {
        return this.translate("skyblockGame:collectionTier", {
          tier: WU(ww)
        })
      }
      tierOf(ww) {
        var Pw;
        return ZU(ww, null !== (Pw = this.counts.get(ww.id)) && void 0 !== Pw ? Pw : 0)
      }
      inCategory(ww) {
        return tU.filter((Pw => Pw.category === ww))
      }
      number(ww) {
        return ww.toLocaleString(this.locale)
      }
    }
    const aU = "skyblockPortalTransitView",
      AU = "skyblockPortalArrival";
    class lU {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.Kt = ww, this.storage = Pw, this.now = Uw, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      Gt(ww) {
        const Pw = {
          zoneNameKey: ww.transitZoneNameKey,
          variation: ww.transitZoneVariation,
          colour: ww.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(AU, Pw), this.show("departure", Pw.zoneNameKey, Pw.colour, ww.transitDurationMs, ww.transitDurationMs + 1500, (() => {
          this.storage.removeItem(AU)
        }))
      }
      resumeArrival(ww) {
        const Pw = this.storage.getItem(AU);
        this.storage.removeItem(AU), null === Pw || Pw.variation !== ww || this.now() - Pw.departedAt > 3e4 || this.show("arrival", Pw.zoneNameKey, Pw.colour, 3200, 2e4)
      }
      finishArrival(ww) {
        var Pw;
        "arrival" === (null === (Pw = this.view) || void 0 === Pw ? void 0 : Pw.phase) && this.view.token === ww && (this.clearTimer(), this.view = null, this.Kt(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(ww, Pw, Uw, Fw, Dw, uw) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: ww,
          zoneNameKey: Pw,
          colour: Uw,
          durationMs: Fw
        }, this.Kt(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.Kt(null), null === uw || void 0 === uw || uw()
        }), Dw)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const dU = "skyblockDailyRewardView",
      HU = "skyblockDailyRewardCoin";
    class qU {
      constructor(ww, Pw, Uw, Fw) {
        let Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          uw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          jw = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          pw = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          ow = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.Kt = ww, this.isBusy = Pw, this.holdQuestPopups = Uw, this.onHeldCoinsChanged = Fw, this.onCoinLanded = Dw, this.onStarted = uw, this.onFinished = jw, this.onItemLanded = pw, this.now = ow, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var ww, Pw;
        return null !== (ww = null === (Pw = this.playing) || void 0 === Pw ? void 0 : Pw.view) && void 0 !== ww ? ww : null
      }
      getHeldCoins() {
        var ww, Pw;
        let Uw = 0;
        for (const Fw of this.held) Uw += Fw.coins;
        return Uw - (null !== (ww = null === (Pw = this.playing) || void 0 === Pw ? void 0 : Pw.released) && void 0 !== ww ? ww : 0)
      }
      Gt(ww) {
        "dailyRewardClaimed" !== ww.kind ? (this.queue.push(ww), this.yt()) : this.held.push({
          coins: ww.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      yt() {
        const ww = this.now();
        if (null === this.playing) return this.releaseUnshown(ww), void this.startNext(ww);
        const Pw = this.playing,
          Uw = ww - Pw.startedAt,
          Fw = Pw.view.flyingCoins,
          Dw = function(ww, Pw) {
            let Uw = 0;
            for (; Uw < Pw && mU(Uw, Pw) <= ww;) Uw++;
            return Uw
          }(Uw, Fw);
        if (Dw !== Pw.landed) {
          for (let ww = Dw - Pw.landed > 2 ? Dw - 1 : Pw.landed; ww < Dw; ww++) this.onCoinLanded(ww, Fw);
          Pw.landed = Dw, Pw.released = Math.round(Pw.view.coins * Dw / Fw), this.onHeldCoinsChanged()
        }
        for (; Pw.itemsLanded < Pw.view.items.length && 2e3 + 160 * Pw.itemsLanded + 630 <= Uw;) this.onItemLanded(Pw.itemsLanded), Pw.itemsLanded++;
        Uw >= Pw.view.durationMs && (this.finish(), this.startNext(ww))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.Kt(null)
      }
      startNext(ww) {
        if (0 === this.queue.length || this.isBusy()) return;
        const Pw = this.queue.shift();
        this.token++;
        const Uw = {
          token: this.token,
          day: Pw.dailyRewardDay,
          coins: Pw.dailyRewardCoins,
          items: Pw.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: Pw.dailyRewardDay === qw ? 24 : 14
        };
        this.playing = {
          view: Uw,
          startedAt: ww,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.Kt(Uw), this.onStarted(Uw)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.Kt(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(ww) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const Pw = this.held.length;
        this.held = this.held.filter((Pw => ww - Pw.receivedAt < 6e4)), this.held.length !== Pw && this.onHeldCoinsChanged()
      }
    }

    function MU(ww, Pw) {
      return 450 + 715 * ww / (Pw - 1)
    }

    function mU(ww, Pw) {
      return MU(ww, Pw) + 650
    }
    const fU = "skyblockMailboxView";
    class BU {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.Kt = ww, this.isBusy = Pw, this.onStarted = Uw, this.now = Fw, this.waiting = [], this.playing = null, this.token = 0, this.itemName = ww => ww
      }
      getSnapshot() {
        var ww, Pw;
        return null !== (ww = null === (Pw = this.playing) || void 0 === Pw ? void 0 : Pw.view) && void 0 !== ww ? ww : null
      }
      setItemName(ww) {
        this.itemName = ww
      }
      Gt(ww) {
        this.waiting.push(...ww.mailLetters), this.yt()
      }
      yt() {
        const ww = this.now();
        null !== this.playing && ww - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.Kt(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(ww)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.Kt(null)
      }
      start(ww) {
        const Pw = this.waiting.slice(0, 3);
        this.token++;
        const Uw = {
          token: this.token,
          letters: Pw.map((ww => this.toView(ww))),
          more: this.waiting.length - Pw.length,
          durationMs: 4500 + 700 * Pw.length
        };
        this.waiting = [], this.playing = {
          view: Uw,
          startedAt: ww
        }, this.Kt(Uw), this.onStarted(Uw)
      }
      toView(ww) {
        return {
          coins: ww.mailCoins,
          items: ww.mailItems.map((ww => {
            var Pw;
            return {
              itemName: ww.mailItemName,
              amount: ww.mailItemAmount,
              label: null !== (Pw = ww.mailItemLabel) && void 0 !== Pw ? Pw : this.itemName(ww.mailItemName)
            }
          })),
          reasonKey: ww.mailReasonKey,
          reasonParams: ww.mailReasonParams
        }
      }
    }
    const zU = "skyblockQuestGraphView",
      YU = "skyblockDevQuestJump";

    function SU(ww) {
      if (0 === ww.length) return "";
      const Pw = [`M ${ww[0].x} ${ww[0].y}`];
      for (let Fw = 1; Fw < ww.length - 1; Fw++) {
        const Uw = ww[Fw + 1];
        Pw.push(`Q ${ww[Fw].x} ${ww[Fw].y} ${(ww[Fw].x+Uw.x)/2} ${(ww[Fw].y+Uw.y)/2}`)
      }
      const Uw = ww[ww.length - 1];
      return Pw.push(`L ${Uw.x} ${Uw.y}`), Pw.join(" ")
    }

    function iU(ww, Pw) {
      return ww < Pw ? `${ww}|${Pw}` : `${Pw}|${ww}`
    }
    class kU extends Lw {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          uw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          jw = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          pw = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(ww, Uw, Fw), this.translate = Pw, this.requestJump = Dw, this.requestArrive = uw, this.storage = jw, this.now = pw, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = ww => {
          ww !== this.hoveredId && (this.hoveredId = ww, this.emit())
        }, this.jump = ww => {
          this.close(), this.requestJump(ww)
        }
      }
      Gt(ww) {
        if (!this.oQ)
          if ("graph" !== ww.kind) {
            if ("jumping" === ww.kind) {
              const Pw = {
                questId: ww.graphQuestId,
                variation: ww.graphVariation,
                completes: ww.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(YU, Pw)
            }
          } else {
            const Pw = ++this.graphCount;
            Uw.e(164).then((() => Uw(9335))).then((Uw => {
              let {
                default: Fw
              } = Uw;
              this.oQ || Pw !== this.graphCount || (this.layout = function(ww, Pw, Uw) {
                var Fw, Dw;
                const uw = new ww.graphlib.Graph;
                uw.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), uw.setDefaultEdgeLabel((() => ({})));
                const jw = new Set;
                for (const Kw of Pw) jw.add(Kw.graphQuestId), uw.setNode(Kw.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const pw = Uw.filter((ww => jw.has(ww.graphFromId) && jw.has(ww.graphToId) && ww.graphFromId !== ww.graphToId)),
                  ow = new Map;
                for (const Kw of [...pw].sort(((ww, Pw) => Number("awaits" === ww.graphEdgeKind) - Number("awaits" === Pw.graphEdgeKind)))) {
                  const ww = iU(Kw.graphFromId, Kw.graphToId);
                  ow.has(ww) || (ow.set(ww, Kw), uw.setEdge(Kw.graphFromId, Kw.graphToId))
                }
                ww.layout(uw);
                const Lw = uw.graph();
                return {
                  width: Math.ceil(null !== (Fw = Lw.width) && void 0 !== Fw ? Fw : 0),
                  height: Math.ceil(null !== (Dw = Lw.height) && void 0 !== Dw ? Dw : 0),
                  nodes: Pw.map((ww => {
                    var Pw, Uw;
                    const Fw = uw.node(ww.graphQuestId);
                    return {
                      node: ww,
                      left: (null !== (Pw = Fw.x) && void 0 !== Pw ? Pw : 0) - 95,
                      top: (null !== (Uw = Fw.y) && void 0 !== Uw ? Uw : 0) - 26
                    }
                  })),
                  edges: pw.map((ww => {
                    var Pw;
                    const Uw = ow.get(iU(ww.graphFromId, ww.graphToId)),
                      Fw = null !== (Pw = uw.edge(Uw.graphFromId, Uw.graphToId).points) && void 0 !== Pw ? Pw : [];
                    return {
                      edge: ww,
                      key: `${ww.graphFromId}|${ww.graphToId}|${ww.graphEdgeKind}`,
                      path: SU(Uw.graphFromId === ww.graphFromId ? Fw : [...Fw].reverse())
                    }
                  })),
                  plans: new Map(Pw.map((ww => [ww.graphQuestId, new Set([ww.graphQuestId, ...ww.graphPlanIds])])))
                }
              }(Fw, ww.graphNodes, ww.graphEdges), this.show())
            })).catch((ww => {
              console.error("The quest graph could not be laid out", ww)
            }))
          }
      }
      resumeJump(ww) {
        const Pw = this.storage.getItem(YU);
        this.storage.removeItem(YU), null === Pw || Pw.variation !== ww || this.now() - Pw.departedAt > 6e4 || this.requestArrive(Pw.questId, Pw.completes)
      }
      setTranslator(ww) {
        this.translate = ww, this.emit()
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
        var ww, Pw;
        return null !== (ww = null === this.hoveredId || null === (Pw = this.layout) || void 0 === Pw ? void 0 : Pw.plans.get(this.hoveredId)) && void 0 !== ww ? ww : new Set
      }
      buildSnapshot() {
        const ww = this.layout;
        if (null === ww) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const Pw = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: ww.width,
          height: ww.height,
          nodes: ww.nodes.map((ww => {
            let {
              node: Uw,
              left: Fw,
              top: Dw
            } = ww;
            return {
              id: Uw.graphQuestId,
              name: this.translate(Uw.graphNameKey),
              detail: null === Uw.graphGiverName ? Uw.graphZoneId : `${Uw.graphGiverName} \xb7 ${Uw.graphZoneId}`,
              state: Uw.graphState,
              left: Fw,
              top: Dw,
              inPlan: Pw.has(Uw.graphQuestId),
              hovered: Uw.graphQuestId === this.hoveredId
            }
          })),
          edges: ww.edges.map((ww => {
            let {
              edge: Uw,
              key: Fw,
              path: Dw
            } = ww;
            return {
              key: Fw,
              kind: Uw.graphEdgeKind,
              path: Dw,
              inPlan: Pw.has(Uw.graphFromId) && Pw.has(Uw.graphToId)
            }
          })),
          planning: Pw.size > 0
        }
      }
    }
    var xU = Uw(42613);
    const GU = 250,
      vU = 2150,
      CU = -2.8,
      yU = 2.2,
      RU = -27,
      OU = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      cU = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      TU = Math.round(50 + 1e3 * (cU.delay + cU.period / 2)),
      JU = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      VU = Array.from({
        length: 26
      }, ((ww, Pw) => {
        const Uw = 2.39996 * Pw,
          Fw = .5 + .618034 * Pw % 1 * .23,
          Dw = Pw % 3 !== 2;
        return {
          rune: Dw ? JU[7 * Pw % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(Uw)*Fw).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(Uw)*Fw).toFixed(3)})`,
            "--spin": 40 * (Pw % 5 - 2) + "deg",
            "--size": (Dw ? 1 + Pw % 4 * .2 : .3 + Pw % 2 * .15) + "rem",
            "--duration": `${(1.8+7*Pw%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*Pw%3).toFixed(2)}s`
          }
        }
      }));

    function rU(ww, Pw) {
      return Array.from({
        length: 30 + 3 * ww + (Pw ? 10 : 0)
      }, ((ww, Pw) => {
        const Uw = Pw < 4,
          Fw = Uw ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          Dw = Uw ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          uw = Uw ? 2.2 : .6 + Math.random(),
          jw = Uw ? .3 : Math.random() < .5 ? .16 : .24,
          pw = Uw ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": Fw,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${Dw.toFixed(2)}rem`,
          "--length": `${uw.toFixed(2)}rem`,
          "--width": `${jw}rem`,
          "--duration": `${Math.round(pw)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function IU(ww) {
      let {
        zeta: Pw,
        period: Uw
      } = ww;
      const Fw = 2 * Math.PI / Uw;
      return {
        w: Fw,
        decay: Pw * Fw / Math.sqrt(1 - Pw * Pw)
      }
    }
    let XU = !1;

    function NU() {
      if (XU) return;
      XU = !0;
      const ww = document.createElement("style");
      ww.textContent = function() {
        const ww = IU(OU),
          Pw = IU(cU),
          Uw = Pw => Math.exp(-ww.decay * Pw) * Math.sin(ww.w * Pw),
          Fw = Uw(Math.atan(ww.w / ww.decay) / ww.w),
          Dw = .25,
          uw = 2.15,
          jw = Math.round(215),
          pw = [];
        for (let ow = 0; ow <= jw; ow++) {
          const ww = ow / jw * uw;
          let Lw = Math.sin(Math.min(ww, Dw) / Dw * Math.PI / 2) ** 2,
            Kw = 0,
            tw = 1,
            ew = 1 - .2 * Lw,
            Qw = 1;
          if (ww >= Dw) {
            const jw = ww - Dw,
              pw = Math.max(0, jw - .05);
            Lw = Math.exp(-pw / .05), Kw = Uw(pw + OU.lead * (1 - Math.exp(-pw / OU.rush))) / Fw;
            const ow = pw - cU.delay,
              hw = ow <= 0 ? 0 : 1 - Math.exp(-Pw.decay * ow) * (Math.cos(Pw.w * ow) + Pw.decay / Pw.w * Math.sin(Pw.w * ow)),
              Ew = Math.max(0, (ww - 1.77) / (uw - 1.77));
            tw = (1 + (cU.to - 1) * hw) * (1 + .08 * Ew), ew = 1.1 + 1.5 * Math.exp(-jw / .07) + .3 * Math.exp(-(((1e3 * jw - TU) / 100) ** 2)) + .8 * Ew, Qw = 1 - Ew ** 1.5
          }
          const hw = .15 * Lw + CU * Kw,
            Ew = -.1 * Lw + yU * Kw,
            Zw = 3 * Lw + RU * Kw;
          pw.push(`${(ow/jw*100).toFixed(3)}% { opacity: ${Qw.toFixed(3)}; transform: translate(${hw.toFixed(3)}rem, ${Ew.toFixed(3)}rem) rotate(${Zw.toFixed(2)}deg) scale(${tw.toFixed(3)}); filter: brightness(${ew.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${pw.join(" ")} }`
      }(), document.head.append(ww)
    }
    const bU = "skyblockForgeView",
      wF = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class PF extends Lw {
      constructor(ww, Pw, Uw, Dw, uw) {
        super(ww, Uw, Dw), this.translate = Pw, this.requestForge = uw, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (ww, Pw) => {
          var Uw, Fw;
          null !== this.forging || (null !== (Uw = this.owned[(0, xU.m)(Pw, ww)]) && void 0 !== Uw ? Uw : 0) <= 0 || (this.selected[ww] = this.selected[ww] === Pw ? null : Pw, this.status = null, null === (Fw = this.onPartSelected) || void 0 === Fw || Fw.call(this), this.emit())
        }, this.forge = ww => {
          var Pw, Uw;
          const Dw = this.selectedParts();
          if (null === Dw || this.awaitingReply || null !== this.forging || !this.open) return;
          const uw = (0, xU.j)(Dw);
          if (null === uw || uw.coalCost > this.coal) return;
          const jw = this.preview(uw),
            pw = null !== (Pw = null === (Uw = this.onForgeStarted) || void 0 === Uw ? void 0 : Uw.call(this, jw.tier, jw.named, ww)) && void 0 !== Pw ? Pw : () => {};
          if (this.dropArrival(), ww) {
            const ww = {
              id: ++this.forgeId,
              preview: jw,
              timers: [],
              stopSounds: pw,
              landed: !1,
              reply: null
            };
            ww.timers.push(setTimeout((() => {
              ww.landed = !0, null !== ww.reply && (this.apply(ww.reply), ww.reply = null, this.emit())
            }), GU), setTimeout((() => {
              this.finishForge(ww)
            }), vU)), this.forging = ww
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Fw.b), this.emit(), this.requestForge(Dw)
        }, this.snapshot = this.buildSnapshot()
      }
      Gt(ww) {
        var Pw;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ww.forgeMessageKind) return this.dropForge(), this.apply(ww), this.status = null, this.show(), void(null === (Pw = this.onOpened) || void 0 === Pw || Pw.call(this));
        const Uw = this.forging;
        if (null !== Uw && null !== ww.forgeRefusalKey) this.dropForge();
        else if (null !== Uw && !Uw.landed) return void(Uw.reply = ww);
        this.apply(ww), this.emit()
      }
      apply(ww) {
        if (this.owned = ww.forgeOwnedParts, this.coal = ww.forgeCoalOwned, this.keepSelectionOwned("open" === ww.forgeMessageKind), null !== ww.forgeForgedSwordId) {
          var Pw;
          const Uw = (0, xU.j)(ww.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (Pw = null === Uw || void 0 === Uw ? void 0 : Uw.displayName) && void 0 !== Pw ? Pw : ""
            }
          }
        } else null !== ww.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: ww.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(ww) {
        this.translate = ww, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(ww) {
        var Pw;
        this.forging = null;
        const Uw = this.selectedParts(),
          Fw = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: ww.id,
          sameSword: null !== Uw && (null === (Pw = (0, xU.j)(Uw)) || void 0 === Pw ? void 0 : Pw.displayName) === ww.preview.name,
          timer: Fw
        }, this.emit()
      }
      dropForge() {
        const ww = this.forging;
        if (null !== ww) {
          this.forging = null;
          for (const Pw of ww.timers) clearTimeout(Pw);
          ww.stopSounds(), null !== ww.reply && this.apply(ww.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var ww, Pw, Uw;
        const Fw = this.selectedParts(),
          Dw = null === Fw ? null : (0, xU.j)(Fw),
          uw = null !== (ww = null === (Pw = this.forging) || void 0 === Pw ? void 0 : Pw.preview) && void 0 !== ww ? ww : null === Dw ? null : this.preview(Dw);
        return {
          enabled: this.received,
          open: this.open,
          slots: xU.i.map((ww => ({
            kind: ww,
            label: this.translate(wF[ww]),
            parts: this.partsFor(ww)
          }))),
          coalOwned: this.coal,
          preview: uw,
          unformedSword: xU.e[null !== (Uw = this.selected.Blade) && void 0 !== Uw ? Uw : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((ww => ww > 0)),
          canForge: null !== uw && !uw.coalShort && !this.awaitingReply && null === this.forging,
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
      preview(ww) {
        return {
          name: ww.displayName,
          lore: ww.lore,
          baseSword: ww.baseSword,
          enchantmentTier: ww.enchantmentTier,
          tier: Number(ww.enchantmentTier.slice(-1)),
          named: ww.named,
          stats: this.stats(ww),
          effects: ww.effects,
          coalCost: ww.coalCost,
          coalShort: null === this.forging && ww.coalCost > this.coal
        }
      }
      partsFor(ww) {
        const Pw = [];
        for (const Fw of xU.d) {
          var Uw;
          const Dw = (0, xU.m)(Fw, ww),
            uw = null !== (Uw = this.owned[Dw]) && void 0 !== Uw ? Uw : 0;
          uw > 0 && Pw.push({
            material: Fw,
            itemName: Dw,
            owned: uw,
            selected: this.selected[ww] === Fw,
            placeholder: !1
          })
        }
        if (0 === Pw.length) {
          const Uw = xU.d[0];
          Pw.push({
            material: Uw,
            itemName: (0, xU.m)(Uw, ww),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return Pw
      }
      stats(ww) {
        const Pw = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${ww.powerMultiplier.toFixed(2)}`,
          better: ww.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${ww.damageMultiplier.toFixed(2)}`,
          better: ww.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/ww.cooldownMultiplier).toFixed(2)}`,
          better: ww.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${ww.knockbackMultiplier.toFixed(2)}`,
          better: ww.knockbackMultiplier > 1
        }];
        return ww.reachBonus > 0 && Pw.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${ww.reachBonus.toFixed(1)}`,
          better: !0
        }), ww.damageReduction > 0 && Pw.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*ww.damageReduction)}%`,
          better: !0
        }), Pw
      }
      selectedParts() {
        const {
          Blade: ww,
          Guard: Pw,
          Handle: Uw
        } = this.selected;
        return null === ww || null === Pw || null === Uw ? null : {
          blade: ww,
          guard: Pw,
          handle: Uw
        }
      }
      keepSelectionOwned(ww) {
        for (const Uw of xU.i) {
          var Pw;
          const Fw = this.selected[Uw];
          if (null !== Fw && (null !== (Pw = this.owned[(0, xU.m)(Fw, Uw)]) && void 0 !== Pw ? Pw : 0) > 0) continue;
          if (!ww) {
            this.selected[Uw] = null;
            continue
          }
          const Dw = [...xU.d].reverse().find((ww => {
            var Pw;
            return (null !== (Pw = this.owned[(0, xU.m)(ww, Uw)]) && void 0 !== Pw ? Pw : 0) > 0
          }));
          this.selected[Uw] = null !== Dw && void 0 !== Dw ? Dw : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const UF = "skyblockSmugglerView",
      FF = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class DF extends Lw {
      constructor(ww, Pw, Uw, Dw, uw) {
        super(ww, Uw, Dw), this.translate = Pw, this.requestBuy = uw, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = ww => ww, this.onBought = null, this.buy = ww => {
          const Pw = this.deals[ww];
          void 0 !== Pw && !this.awaitingReply && this.open && !this.soldOut.has(ww) && this.canAfford(Pw) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Fw.b), this.emit(), this.requestBuy(this.day, ww))
        }, this.snapshot = this.buildSnapshot()
      }
      Gt(ww) {
        if (this.received = !0, this.day = ww.smugglerDay, this.deals = ww.smugglerDeals, this.rivets = ww.smugglerRivetsOwned, this.crests = ww.smugglerCrestsOwned, this.soldOut = new Set(ww.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + ww.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ww.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = ww.smugglerBoughtSlot, null !== ww.smugglerBoughtSlot) {
          var Pw, Uw;
          const Fw = this.deals[ww.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === Fw ? "" : this.dealName(Fw),
              amount: String(null !== (Pw = null === Fw || void 0 === Fw ? void 0 : Fw.smugglerDealAmount) && void 0 !== Pw ? Pw : 0)
            }
          }, this.boughtCount++, null === (Uw = this.onBought) || void 0 === Uw || Uw.call(this)
        } else null !== ww.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: ww.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(ww, Pw, Uw) {
        this.translate = ww, void 0 !== Uw && (this.itemName = Uw), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(ww) {
        if (null !== ww.smugglerDealUniqueName) return ww.smugglerDealUniqueName;
        const Pw = FF[ww.smugglerDealItem];
        return void 0 === Pw ? this.itemName(ww.smugglerDealItem) : this.translate(Pw)
      }
      canAfford(ww) {
        return ww.smugglerDealRivets <= this.rivets && ww.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((ww, Pw) => ({
            slot: Pw,
            itemName: ww.smugglerDealItem,
            displayName: this.dealName(ww),
            enchantmentTier: ww.smugglerDealEnchantmentTier,
            amount: ww.smugglerDealAmount,
            rivets: ww.smugglerDealRivets,
            crests: ww.smugglerDealCrests,
            soldOut: this.soldOut.has(Pw),
            justBought: this.boughtSlot === Pw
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
    const uF = "skyblockPassageView",
      jF = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function pF(ww, Pw) {
      return ww(jF[Pw])
    }

    function oF(ww, Pw, Uw, Fw) {
      const Dw = Math.ceil((Uw - Fw) / 864e5),
        uw = pF(ww, Pw);
      return Dw > 1 ? ww("skyblockGame:passageNextDays", {
        phase: uw,
        days: String(Dw)
      }) : ww("skyblockGame:passageNextSoon", {
        phase: uw
      })
    }
    class LF extends Lw {
      constructor(ww, Pw, Uw, Fw) {
        let Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(ww, Uw, Fw), this.translate = Pw, this.now = Dw, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = ww => ww, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      Gt(ww) {
        this.message = ww, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(ww, Pw, Uw) {
        this.translate = ww, void 0 !== Uw && (this.itemName = Uw), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(ww) {
        return {
          itemName: ww.passageFish,
          displayName: this.itemName(ww.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(ww.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const ww = this.message;
        return null === ww ? {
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
          phase: ww.passagePhase,
          phaseName: pF(this.translate, ww.passagePhase),
          visitors: ww.passageVisitors.map((ww => this.describe(ww))),
          resting: this.describe(ww.passageResting),
          nextPhase: ww.passageNextPhase,
          next: oF(this.translate, ww.passageNextPhase, ww.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const KF = "skyblockKeepersChairView";
    class tF extends Lw {
      constructor(ww, Pw, Uw, Dw, uw) {
        let jw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(ww, Uw, Dw), this.translate = Pw, this.requestAim = uw, this.now = jw, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = ww => ww, this.aim = ww => {
          !this.awaitingReply && this.open && this.atChair && ww !== this.favoured && (null === ww || this.islands.some((Pw => Pw.keepersChairIslandId === ww && Pw.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Fw.b), this.emit(), this.requestAim(ww))
        }, this.snapshot = this.buildSnapshot()
      }
      Gt(ww) {
        var Pw, Uw;
        this.received = !0;
        const Fw = this.favoured,
          Dw = this.atChair;
        var uw;
        return this.islands = ww.keepersChairIslands, this.favoured = ww.keepersChairFavoured, this.passage = null !== (Pw = ww.keepersChairPassage) && void 0 !== Pw ? Pw : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (Uw = ww.keepersChairAtChair) || void 0 === Uw || Uw, "place" === ww.keepersChairMessageKind ? (!Dw && this.atChair && "refused" === (null === (uw = this.status) || void 0 === uw ? void 0 : uw.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ww.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== ww.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: ww.keepersChairRefusalKey,
          island: null
        } : this.favoured !== Fw && (this.status = null === this.favoured ? {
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
      receivePassage(ww) {
        this.received && (this.passage = ww, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(ww, Pw, Uw) {
        this.translate = ww, void 0 !== Uw && (this.itemName = Uw), this.emit()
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
      islandName(ww) {
        const Pw = this.islands.find((Pw => Pw.keepersChairIslandId === ww));
        return void 0 === Pw ? ww : this.translate(Pw.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const ww = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          Pw = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((ww => {
            const Pw = ww.keepersChairFeaturedFish;
            return {
              id: ww.keepersChairIslandId,
              name: this.translate(ww.keepersChairIslandNameKey),
              relit: ww.keepersChairIslandRelit,
              featuredFish: null === Pw ? null : {
                itemName: Pw,
                displayName: this.itemName(Pw)
              },
              favoured: ww.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === ww ? null : {
            tone: ww.tone,
            text: this.translate(ww.key, null === ww.island ? void 0 : {
              island: this.islandName(ww.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === Pw ? null : {
            phase: Pw.keepersChairPassagePhase,
            phaseName: pF(this.translate, Pw.keepersChairPassagePhase),
            nextPhase: Pw.keepersChairPassageNextPhase,
            next: oF(this.translate, Pw.keepersChairPassageNextPhase, Pw.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const eF = "skyblockReachLogView",
      QF = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      hF = "Caught Fish",
      EF = [1, 2, 4];

    function ZF(ww, Pw) {
      return ww.map((ww => ({
        ...ww,
        reachLogPageFish: ww.reachLogPageFish.map((ww => ({
          ...ww,
          reachLogFishFresh: Pw(ww)
        })))
      })))
    }
    class gF extends Lw {
      constructor(ww, Pw, Uw, Dw, uw) {
        super(ww, Uw, Dw), this.translate = Pw, this.requestOpen = uw, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = ww => ww, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Fw.b), this.emit(), this.requestOpen()))
        }, this.selectPage = ww => {
          this.pages.some((Pw => Pw.reachLogIslandId === ww)) && (this.selected = ww, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      Gt(ww) {
        if (this.received = !0, "status" === ww.reachLogMessageKind) return !0 === ww.reachLogNews && this.markNews(), this.serverFresh = ww.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const Pw = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== ww.reachLogMessageKind)
          if (this.pageViews = null, this.pages = ZF(ww.reachLogPages, (ww => ww.reachLogFishFresh || this.heldFresh.has(ww.reachLogFishItem))), this.letGoShown = ww.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, Pw) this.showPages();
          else {
            for (const ww of this.pages)
              for (const Pw of ww.reachLogPageFish) Pw.reachLogFishFresh && this.heldFresh.add(Pw.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(ww, Pw, Uw) {
        this.translate = ww, this.pageViews = null, void 0 !== Uw && (this.itemName = Uw), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = ZF(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var ww, Pw, Uw, Fw;
        const Dw = this.pages.find((ww => ww.reachLogPageFish.some((ww => ww.reachLogFishFresh))));
        if (void 0 !== Dw) return Dw.reachLogIslandId;
        if (null !== this.selected && this.pages.some((ww => ww.reachLogIslandId === this.selected))) return this.selected;
        return null !== (ww = null !== (Pw = null === (Uw = this.pages.filter((ww => ww.reachLogIslandAwake)).at(-1)) || void 0 === Uw ? void 0 : Uw.reachLogIslandId) && void 0 !== Pw ? Pw : null === (Fw = this.pages[0]) || void 0 === Fw ? void 0 : Fw.reachLogIslandId) && void 0 !== ww ? ww : null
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
        return this.pages.map((ww => {
          var Pw;
          return {
            id: ww.reachLogIslandId,
            name: this.translate(ww.reachLogIslandNameKey),
            awake: ww.reachLogIslandAwake,
            gold: ww.reachLogPageGold,
            caught: ww.reachLogPageFish.filter((ww => ww.reachLogFishCaught && !ww.reachLogFishVisitor)).length,
            total: ww.reachLogPageFish.filter((ww => !ww.reachLogFishVisitor)).length,
            fish: ww.reachLogPageFish.map((ww => {
              const Pw = ww.reachLogFishBestKg;
              return {
                itemName: ww.reachLogFishItem,
                name: ww.reachLogFishCaught ? this.itemName(ww.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: ww.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / ww.reachLogFishChance))
                }),
                best: ww.reachLogFishCaught ? null === Pw ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: Pw.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: ww.reachLogFishMarks,
                ribbons: EF.map((Pw => 0 !== (ww.reachLogFishRibbons & Pw))),
                glimmer: 0 !== (8 & ww.reachLogFishRibbons),
                halo: 0 !== (32 & ww.reachLogFishRibbons),
                fresh: ww.reachLogFishFresh,
                visitor: ww.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (Pw = ww.reachLogPageReturner) && void 0 !== Pw ? Pw : null)
          }
        }))
      }
      buildReturner(ww) {
        return null === ww ? null : {
          itemName: ww.reachLogReturnerFishItem,
          line: this.translate(ww.reachLogReturnerLineKey, {
            name: this.translate(ww.reachLogReturnerNameKey),
            trinket: this.translate(ww.reachLogReturnerTrinketKey)
          }),
          back: ww.reachLogReturnerBack
        }
      }
      receivePassagePhase(ww) {
        null !== this.passagePhase && this.passagePhase !== ww && (this.pagesCurrent = !1), this.passagePhase = ww
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const WF = "skyblockLampLightView";
    class nF {
      constructor(ww, Pw, Uw) {
        this.Kt = ww, this.translate = Pw, this.requestCommand = Uw, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.oQ = !1, this.getSnapshot = () => this.snapshot, this.setRelease = ww => {
          ww ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = ww => {
          this.send("buy", ww)
        }, this.socket = ww => {
          this.send("socket", null !== ww && void 0 !== ww ? ww : Sw)
        }, this.wearTint = ww => {
          this.send("tint", null !== ww && void 0 !== ww ? ww : Sw)
        }, this.setSituation = ww => {
          this.situation = ww, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Gt(ww) {
        if (this.message = ww, null !== ww.lampLightShop && (this.shop = ww.lampLightShop), "open" === ww.lampLightKind && (this.refusalKey = null), "reply" === ww.lampLightKind) {
          var Pw, Uw;
          const uw = ww.lampLightReplyTag,
            jw = null !== uw && uw === (null === (Pw = this.pendingOff) || void 0 === Pw ? void 0 : Pw.tag);
          var Fw, Dw;
          if (jw ? this.settleOff() : null !== uw && uw === (null === (Uw = this.pending) || void 0 === Uw ? void 0 : Uw.tag) && this.settleReply(), this.refusalKey = ww.lampLightRefusalKey, null !== ww.lampLightBought && !jw) this.sparkle = {
            id: ww.lampLightBought,
            count: (null !== (Fw = null === (Dw = this.sparkle) || void 0 === Dw ? void 0 : Dw.count) && void 0 !== Fw ? Fw : 0) + 1
          }
        }
        ww.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === ww.lampLightKind && (this.lastGained = ww.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(ww) {
        ww !== this.atChair && (this.atChair = ww, ww && (this.refusalKey = null), this.emit())
      }
      setTranslator(ww, Pw) {
        this.translate = ww, this.locale = null !== Pw && void 0 !== Pw ? Pw : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.oQ = !0
      }
      send(ww, Pw) {
        var Uw;
        null === this.pending && "ready" === (null === (Uw = this.message) || void 0 === Uw ? void 0 : Uw.lampLightStatus) && this.atChair && (this.pending = this.request(ww, Pw, (() => {
          this.pending = null
        })), this.emit())
      }
      request(ww, Pw, Uw) {
        const Dw = ++this.lastTag,
          uw = setTimeout((() => {
            Uw(), this.emit()
          }), Fw.b);
        return this.requestCommand({
          lampLightVerb: ww,
          lampLightChoice: Pw,
          lampLightCommandTag: Dw
        }), {
          tag: Dw,
          timeout: uw
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.oQ || (this.snapshot = this.buildSnapshot(), this.Kt(this.snapshot))
      }
      formatLight(ww) {
        return Math.floor(ww).toLocaleString(this.locale)
      }
      formatPercent(ww) {
        const Pw = 100 * ww;
        return Pw >= 10 ? Math.round(Pw).toLocaleString(this.locale) : Pw.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(ww, Pw) {
        if ("bite" === ww) return this.translate("skyblockGame:lampLightBite", {
          seconds: (Pw.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === ww) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(Pw.lampLightRareChance)
        });
        if ("notice" === ww) return null === Pw.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(Pw.lampLightNoticeChance)
        });
        const Uw = "meter" === ww ? Pw.lampLightMeterCatches : Pw.lampLightBloomCatches;
        return null === Uw ? null : this.translate("meter" === ww ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(Uw))
        })
      }
      oddsLines(ww, Pw) {
        const Uw = (ww, Pw) => {
            var Uw;
            return null !== (Uw = {
              bite: Pw.lampLightBiteMs,
              rare: Pw.lampLightRareChance,
              meter: Pw.lampLightMeterCatches,
              bloom: Pw.lampLightBloomCatches,
              notice: Pw.lampLightNoticeChance
            } [ww]) && void 0 !== Uw ? Uw : 0
          },
          Fw = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          Dw = [];
        for (const uw of ["bite", "rare", "meter", "bloom", "notice"]) {
          const jw = this.formatOdds(uw, ww),
            pw = this.formatOdds(uw, Pw);
          if (null === jw || null === pw || "bite" !== uw && "rare" !== uw && jw === pw) continue;
          const ow = Uw(uw, Pw) - Uw(uw, ww),
            Lw = Fw[uw] ? ow < 0 : ow > 0;
          Dw.push({
            label: uw,
            before: jw,
            after: pw,
            tone: jw === pw ? "same" : Lw ? "better" : "worse"
          })
        }
        return Dw
      }
      charmView(ww, Pw, Uw) {
        const Fw = ww.lampLightCharmId.charAt(0).toUpperCase() + ww.lampLightCharmId.slice(1),
          Dw = "bloom" === this.situation;
        return {
          id: ww.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${Fw}`),
          effect: this.translate(`skyblockGame:lampLightCharm${Fw}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(ww.lampLightCharmCost)
          }),
          owned: ww.lampLightCharmOwned,
          affordable: Uw >= ww.lampLightCharmCost,
          socketed: Pw.lampLightSocketed === ww.lampLightCharmId,
          lines: this.oddsLines(Dw ? Pw.lampLightBareBloom : Pw.lampLightBareOpen, Dw ? ww.lampLightCharmBloom : ww.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var ww, Pw, Uw, Fw;
        const Dw = this.message,
          uw = "ready" === (null === Dw || void 0 === Dw ? void 0 : Dw.lampLightStatus) ? this.shop : null,
          jw = null !== (ww = null === Dw || void 0 === Dw ? void 0 : Dw.lampLightBalance) && void 0 !== ww ? ww : 0,
          pw = this.atChair,
          ow = "loading" === (null === Dw || void 0 === Dw ? void 0 : Dw.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === Dw || void 0 === Dw ? void 0 : Dw.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          Lw = "ready" !== (null === Dw || void 0 === Dw ? void 0 : Dw.lampLightStatus) || pw ? null !== (Pw = this.refusalKey) && void 0 !== Pw ? Pw : ow : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== Dw && "locked" !== Dw.lampLightStatus,
          status: null !== (Uw = null === Dw || void 0 === Dw ? void 0 : Dw.lampLightStatus) && void 0 !== Uw ? Uw : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(jw)
          }),
          releasing: null !== (Fw = null === Dw || void 0 === Dw ? void 0 : Dw.lampLightReleasing) && void 0 !== Fw && Fw,
          gained: null === Dw || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === Dw || void 0 === Dw ? void 0 : Dw.lampLightStatus) && pw && null === this.pending,
          situation: this.situation,
          shop: null === uw ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: uw.lampLightOddsRod,
              island: this.translate(uw.lampLightIslandNameKey)
            }),
            heldRod: null !== uw.lampLightHeldRod,
            charms: uw.lampLightCharms.map((ww => this.charmView(ww, uw, jw))),
            tints: uw.lampLightTints.map((ww => {
              const Pw = ww.lampLightTintId,
                [Uw, Fw, Dw] = ww.lampLightTintColour;
              return {
                id: Pw,
                name: this.translate(`skyblockGame:lampLightTint${Pw.charAt(0).toUpperCase()}${Pw.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(ww.lampLightTintCost)
                }),
                owned: ww.lampLightTintOwned,
                affordable: jw >= ww.lampLightTintCost,
                wearing: uw.lampLightTint === Pw,
                colour: `rgb(${Uw}, ${Fw}, ${Dw})`
              }
            })),
            wearingIslandColours: null === uw.lampLightTint
          },
          notice: null === Lw ? null : this.translate(Lw),
          sparkle: this.sparkle
        }
      }
    }
    const sF = "skyblockMagmawardView";
    class aF {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Kt = ww, this.now = Pw, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = yw.map((() => 0)), this.wornAt = yw.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      Gt(ww) {
        var Pw, Uw;
        const Fw = yw.map(((Pw, Uw) => !0 === ww.magmawardPiecesWorn[Uw]));
        if (!Fw.includes(!0)) return this.snapshot = null, void this.Kt(null);
        const Dw = this.now(),
          uw = this.snapshot;
        null === uw && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const jw = ww.magmawardFuelCarried,
          pw = !Fw.includes(!1);
        let ow = null !== (Pw = null === uw || void 0 === uw ? void 0 : uw.pulse) && void 0 !== Pw ? Pw : null,
          Lw = null !== (Uw = null === uw || void 0 === uw ? void 0 : uw.flare) && void 0 !== Uw ? Uw : null;
        ww.magmawardFuelBurned ? (ow = "burn", Lw = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = Dw, this.flareAt = Dw) : null !== uw && jw > uw.fuel && (ow = "gain", this.pulseToken++, this.pulseAt = Dw), pw && null !== uw && !uw.fullSet && (Lw = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = Dw, this.setLitAt = Dw);
        const Kw = yw.map(((ww, Pw) => (Fw[Pw] && null !== uw && !uw.pieces[Pw].worn && (this.wornTokens[Pw]++, this.wornAt[Pw] = Dw), {
          itemName: ww,
          worn: Fw[Pw],
          wornToken: this.wornTokens[Pw],
          justWorn: Fw[Pw] && this.isPlaying(this.wornAt[Pw], Dw)
        })));
        this.snapshot = {
          pieces: Kw,
          wornCount: Fw.filter(Boolean).length,
          fullSet: pw,
          fuel: jw,
          fuelState: jw <= 0 ? "empty" : jw <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, Dw) ? ow : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, Dw) ? Lw : null,
          flareToken: this.flareToken,
          setLit: pw && this.isPlaying(this.setLitAt, Dw),
          setLitToken: this.setLitToken
        }, this.Kt(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Kt(null)
      }
      isPlaying(ww, Pw) {
        return Pw - ww < 1200
      }
    }
    const AF = "skyblockGlowtideView";
    class lF {
      constructor(ww) {
        this.Kt = ww, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = ww => {
          this.arrow = ww, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      Gt(ww) {
        this.bloom = ww.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.Kt(null))
      }
      afterRender(ww, Pw) {
        const Uw = this.bloom;
        if (null === Uw || null === ww) return;
        const Fw = Uw.glowtideBloomX - ww[0],
          Dw = Uw.glowtideBloomZ - ww[2],
          uw = Math.hypot(Fw, Dw),
          jw = this.snapshot,
          pw = null !== jw && void 0 !== jw && jw.inRange ? 1 : 0,
          ow = uw <= 12.5 + pw && ww[1] - Uw.glowtideBloomY <= 10 + pw;
        !ow || null !== jw && void 0 !== jw && jw.inRange || this.inRangeToken++;
        const Lw = {
          colour: Uw.glowtideBloomColour,
          inRange: ow,
          distance: Math.round(uw),
          inRangeToken: this.inRangeToken
        };
        (null === jw || Lw.colour !== jw.colour || Lw.inRange !== jw.inRange || !ow && Lw.distance !== jw.distance) && (this.snapshot = Lw, this.Kt(Lw));
        const Kw = ew.c.computeShortestRotation(Pw, (0, ew.Jb)([Fw, 0, Dw]));
        null === this.arrow || Math.abs(Kw - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${Kw}rad)`, this.arrowTurn = Kw)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.Kt(null)
      }
    }
    const dF = "skyblockGlowMeterView";
    class HF {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Kt = ww, this.now = Pw, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      Gt(ww) {
        const Pw = this.now(),
          {
            glowMeterFill: Uw,
            glowMeterCapacity: Fw
          } = ww,
          Dw = Uw >= Fw,
          uw = this.snapshot;
        null !== uw && (Dw && !uw.full && (this.fullToken++, this.fullAt = Pw), uw.full && !Dw ? (this.burstToken++, this.burstAt = Pw) : Uw > uw.fill && (this.gainToken++, this.gainAt = Pw)), this.snapshot = {
          fill: Uw,
          capacity: Fw,
          ratio: Math.min(1, Math.max(0, Uw / Fw)),
          full: Dw,
          rares: ww.glowMeterRares,
          ready: Dw && this.isPlaying(this.fullAt, Pw),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, Pw),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, Pw),
          gainToken: this.gainToken
        }, this.Kt(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Kt(null)
      }
      isPlaying(ww, Pw) {
        return Pw - ww < 2e3
      }
    }
    const qF = "skyblockHushWaitView";
    class MF {
      constructor(ww) {
        this.Kt = ww, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      Gt(ww) {
        let {
          hushWaitMs: Pw,
          hushWaitTotalMs: Uw,
          hushWaitLines: Fw
        } = ww;
        if (this.clearTimers(), this.token++, 0 === Fw.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (Pw <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: Fw[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const Dw = Math.max(null !== Uw && void 0 !== Uw ? Uw : Pw, Pw),
          uw = Dw - Pw,
          jw = ww => Dw * ww / Fw.length,
          pw = ww => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: Dw,
              elapsedMs: uw,
              line: Fw[ww],
              lineIndex: ww
            })
          };
        let ow = 0;
        for (; ow + 1 < Fw.length && jw(ow + 1) <= uw;) ow++;
        pw(ow);
        for (let Lw = ow + 1; Lw < Fw.length; Lw++) this.later(jw(Lw) - uw, (() => {
          pw(Lw)
        }));
        this.later(Pw, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(ww) {
        this.snapshot = ww, this.Kt(ww)
      }
      later(ww, Pw) {
        this.timers.push(setTimeout(Pw, ww))
      }
      clearTimers() {
        for (const ww of this.timers) clearTimeout(ww);
        this.timers = []
      }
    }
    const mF = "skyblockTideChartsView",
      fF = 36e5,
      BF = 864e5;

    function zF(ww, Pw, Uw) {
      const [Fw, Dw, uw, jw] = ww.tideChartArea, pw = Math.floor(Pw), ow = Math.floor(Uw);
      return pw >= Fw && pw <= uw && ow >= Dw && ow <= jw
    }

    function YF(ww, Pw, Uw) {
      const [Fw, Dw, uw, jw] = ww.tideChartWater;
      return function(ww, Pw, Uw, Fw, Dw, uw) {
        const jw = 4 - Rw(Math.floor(Dw) - (ww - Uw), Uw);
        return 5 * Rw(Math.floor(uw) - (Pw - Fw), Fw) + jw
      }(Fw, Dw, uw, jw, Pw, Uw)
    }

    function SF(ww, Pw, Uw) {
      const Fw = ww.tideCharts;
      for (let Dw = 0; Dw < Fw.length; Dw++)
        if (zF(Fw[Dw], Pw, Uw)) return Fw[Dw];
      return null
    }

    function iF(ww, Pw, Uw) {
      const Fw = Math.max(0, Pw - Uw);
      return Fw > BF ? ww("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(Fw / BF))
      }) : Fw > fF ? ww("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(Fw / fF))
      }) : ww("skyblockGame:tideChartsTurnSoon")
    }
    class kF extends Lw {
      constructor(ww, Pw, Uw, Fw) {
        let Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(ww, Uw, Fw), this.translate = Pw, this.now = Dw, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.LQ = ww => {
          this.picked = ww, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Gt(ww) {
        const Pw = this.message;
        if (null !== Pw)
          for (const Fw of ww.tideCharts) {
            var Uw;
            const ww = Pw.tideCharts.find((ww => ww.tideChartIsland === Fw.tideChartIsland)),
              Dw = Fw.tideChartLit & ~(null !== (Uw = null === ww || void 0 === ww ? void 0 : ww.tideChartLit) && void 0 !== Uw ? Uw : 0);
            void 0 !== ww && 0 !== Dw && (this.pulse = {
              island: Fw.tideChartIsland,
              cells: Dw,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = ww, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(ww, Pw) {
        var Uw;
        const Fw = null === this.message || Number.isNaN(ww) ? null : SF(this.message, ww, Pw),
          Dw = null !== (Uw = null === Fw || void 0 === Fw ? void 0 : Fw.tideChartIsland) && void 0 !== Uw ? Uw : null,
          uw = null === Fw ? -1 : function(ww, Pw, Uw) {
            const [Fw, Dw, uw, jw] = ww.tideChartWater;
            return function(ww, Pw, Uw, Fw, Dw, uw, jw) {
              return ((Dw - ww) / (Uw + jw)) ** 2 + ((uw - Pw) / (Fw + jw)) ** 2 <= 1
            }(Fw, Dw, uw, jw, Pw, Uw, 2) ? YF(ww, Pw, Uw) : -1
          }(Fw, ww, Pw);
        return (Dw !== this.hereIsland || uw !== this.hereCell) && (this.hereIsland = Dw, this.hereCell = uw, null !== Dw && (this.lastIsland = Dw), !0)
      }
      afterRender(ww) {
        if (null === this.message) return;
        this.lastX = null === ww ? Number.NaN : ww[0], this.lastZ = null === ww ? Number.NaN : ww[2];
        const Pw = this.locate(this.lastX, this.lastZ),
          Uw = this.expirePulses();
        (Pw || Uw || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const ww = this.now();
        return !(!this.open || ww - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = ww, iF(this.translate, this.message.tideChartTurnsInMs, ww - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(ww, Pw) {
        const Uw = null === this.message ? null : SF(this.message, ww, Pw);
        if (null === Uw) return;
        const Fw = YF(Uw, ww, Pw);
        0 === (Uw.tideChartPreBlank & 1 << Fw) && (this.cast = {
          island: Uw.tideChartIsland,
          cell: Fw,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const ww = this.now();
        let Pw = !1;
        return 0 !== this.pulse.cells && ww - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, Pw = !0), null !== this.cast && ww - this.cast.atMs >= 1500 && (this.cast = null, Pw = !0), Pw
      }
      setTranslator(ww) {
        this.translate = ww, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(ww, Pw) {
        var Uw;
        return null !== (Uw = ww.tideCharts.find((ww => ww.tideChartIsland === Pw))) && void 0 !== Uw ? Uw : null
      }
      describe(ww) {
        var Pw, Uw, Fw;
        const Dw = ww.tideChartIsland,
          uw = [];
        for (let Qw = 0; Qw < 25; Qw++) {
          const Pw = 1 << Qw;
          0 !== (ww.tideChartLit & Pw) ? uw.push("lit") : 0 !== (ww.tideChartClear & Pw) ? uw.push("clear") : 0 !== (ww.tideChartPreBlank & Pw) ? uw.push("shore") : uw.push("water")
        }
        const jw = function(ww) {
            let Pw = 0;
            for (let Uw = ww >>> 0; 0 !== Uw; Uw &= Uw - 1) Pw++;
            return Pw
          }(ww.tideChartLit),
          pw = ww.tideChartInkCount,
          ow = this.translate(ww.tideChartIslandNameKey),
          Lw = this.translate("skyblockGame:tideChartsLit", {
            lit: String(jw),
            ink: String(pw)
          }),
          Kw = null === ww.tideChartPictureNameKey ? null : this.translate(ww.tideChartPictureNameKey),
          tw = this.hereIsland === Dw && -1 !== this.hereCell ? this.hereCell : null,
          ew = [`${ow}: ${Lw}.`];
        if (null !== Kw && ew.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: Kw
          })), null !== tw) {
          const ww = Math.floor(tw / 5) + 1,
            Pw = tw % 5 + 1;
          ew.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(ww),
            column: String(Pw)
          }))
        }
        return {
          island: Dw,
          islandName: ow,
          cells: uw,
          hereCell: tw,
          lit: jw,
          ink: pw,
          litText: Lw,
          pictureName: Kw,
          gridLabel: ew.join(" "),
          pulseCells: this.pulse.island === Dw ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (Pw = this.cast) || void 0 === Pw ? void 0 : Pw.island) === Dw ? this.cast.cell : null,
          castToken: null !== (Uw = null === (Fw = this.cast) || void 0 === Fw ? void 0 : Fw.token) && void 0 !== Uw ? Uw : 0
        }
      }
      buildSnapshot() {
        var ww, Pw, Uw;
        const Fw = this.message;
        if (null === Fw || 0 === Fw.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const Dw = this.findChart(Fw, this.hereIsland),
          uw = null !== (ww = null !== (Pw = null !== (Uw = this.findChart(Fw, this.open ? this.picked : null)) && void 0 !== Uw ? Uw : Dw) && void 0 !== Pw ? Pw : this.findChart(Fw, this.lastIsland)) && void 0 !== ww ? ww : Fw.tideCharts[0],
          jw = null === Dw ? null : this.describe(Dw);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: jw,
          card: uw === Dw ? jw : this.describe(uw),
          turnsText: iF(this.translate, Fw.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(Fw.tideChartBookCount)
          }),
          tabs: Fw.tideCharts.map((ww => ({
            island: ww.tideChartIsland,
            name: this.translate(ww.tideChartIslandNameKey),
            selected: ww.tideChartIsland === uw.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const xF = "skyblockRegularsView",
      GF = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      vF = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function CF(ww, Pw) {
      return "given" === ww ? Pw.given : "owed" === ww ? Pw.owed : Pw.goal
    }
    class yF extends Lw {
      constructor(ww, Pw, Uw, Fw) {
        super(ww, Uw, Fw), this.translate = Pw, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = ww => ww, this.openIsland = ww => {
          this.selected = ww, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = ww => {
          this.selected = ww, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Gt(ww) {
        this.message = ww, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const ww = this.openedFromReachLog;
        return this.openedFromReachLog = !1, ww
      }
      setTranslator(ww, Pw, Uw) {
        this.translate = ww, void 0 !== Uw && (this.itemName = Uw), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(ww, Pw, Uw) {
        return {
          text: this.translate(CF(ww, Pw), Uw),
          given: "given" === ww
        }
      }
      describeRegular(ww, Pw) {
        const Uw = this.translate,
          Fw = null !== ww.regularKg,
          Dw = ww.regularMeetings,
          uw = Fw ? 0 === Dw ? Uw("skyblockGame:regularsNotMet") : 1 === Dw ? Uw("skyblockGame:regularsMeetingsOne") : Uw("skyblockGame:regularsMeetings", {
            count: Dw
          }) : "";
        return {
          id: ww.regularId,
          name: Uw(ww.regularNameKey),
          line: Uw(ww.regularLineKey),
          itemName: ww.regularFishItem,
          fishName: this.itemName(ww.regularFishItem),
          tagged: Fw,
          size: null === ww.regularKg ? Uw("skyblockGame:regularsNotTagged") : Uw("skyblockGame:regularsSize", {
            kg: ww.regularKg.toFixed(1)
          }),
          meetings: uw,
          chance: Uw("skyblockGame:regularsChance", {
            count: ww.regularOneInCasts
          }),
          resting: ww.regularRestingToday,
          gifts: [{
            text: Uw("skyblockGame:regularsGiftFlare"),
            given: Dw >= 3
          }, this.describeGift(ww.regularTintGift, GF, {
            tint: Uw(ww.regularTintNameKey)
          })],
          history: [...ww.regularHistory].reverse().map((ww => {
            const Fw = ww.regularMeetingKg.toFixed(1),
              Dw = Pw - ww.regularMeetingDay;
            return Dw <= 0 ? Uw("skyblockGame:regularsToday", {
              kg: Fw
            }) : Uw("skyblockGame:regularsDaysAgo", {
              days: Dw,
              kg: Fw
            })
          }))
        }
      }
      describeIsland(ww, Pw) {
        return {
          id: ww.regularsIslandId,
          name: this.translate(ww.regularsIslandNameKey),
          charm: this.describeGift(ww.regularsCharmGift, vF, {
            charm: this.translate(ww.regularsCharmNameKey)
          }),
          regulars: ww.regularsList.map((ww => this.describeRegular(ww, Pw)))
        }
      }
      buildSnapshot() {
        var ww, Pw, Uw, Fw;
        const Dw = this.message;
        if (null === Dw) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const uw = Dw.regularsIslands.map((ww => this.describeIsland(ww, Dw.regularsToday))),
          jw = null !== (ww = null !== (Pw = null === (Uw = uw.find((ww => ww.id === this.selected))) || void 0 === Uw ? void 0 : Uw.id) && void 0 !== Pw ? Pw : null === (Fw = uw[0]) || void 0 === Fw ? void 0 : Fw.id) && void 0 !== ww ? ww : "";
        return {
          enabled: !0,
          open: this.open,
          selected: jw,
          islands: uw
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const RF = "skyblockHiddenWatersView";
    class OF {
      constructor(ww) {
        this.Kt = ww, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      Gt(ww) {
        this.snapshot = function(ww) {
          const [Pw, Uw] = ww.hiddenWatersMapSize, Fw = (ww, Fw) => ({
            left: 1 - ww / Pw,
            top: Fw / Uw
          }), Dw = new Map;
          for (const [jw, pw] of ww.hiddenWatersGlimpses) {
            var uw;
            const ww = null !== (uw = Dw.get(jw)) && void 0 !== uw ? uw : [];
            ww.push(pw), Dw.set(jw, ww)
          }
          return {
            found: ww.hiddenWatersFound,
            total: ww.hiddenWatersTotal,
            aspect: Uw / Pw,
            pins: ww.hiddenWatersPins.map((ww => {
              let [Pw, Uw] = ww;
              return Fw(Pw, Uw)
            })),
            islands: ww.hiddenWatersIslands.map((ww => {
              let [Dw, uw, jw, pw] = ww;
              const {
                left: ow,
                top: Lw
              } = Fw(jw + 1, uw);
              return {
                left: ow,
                top: Lw,
                width: (jw + 1 - Dw) / Pw,
                height: (pw + 1 - uw) / Uw
              }
            })),
            glimpses: Dw
          }
        }(ww), this.Kt(this.snapshot)
      }
    }
    const cF = "skyblockDialogueView";
    class TF extends Lw {
      constructor(ww, Pw, Uw, Fw, Dw) {
        super(ww, Uw, Fw), this.translate = Pw, this.requestDialogue = Dw, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = ww => {
          this.selection = {
            kind: "quest",
            questId: ww
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = ww => {
          this.selection = {
            kind: "character",
            npcId: ww
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Gt(ww) {
        this.received = !0, this.scripts = ww.questDialogueScripts, this.speakers = new Map(ww.questDialogueSpeakers.map((ww => [ww.dialogueSpeakerId, ww]))), this.emit()
      }
      setTranslator(ww) {
        this.translate = ww, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var ww;
        const Pw = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...Pw,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const Uw = this.selection;
        if ("quest" === Uw.kind) {
          const ww = this.scripts.find((ww => ww.dialogueQuestId === Uw.questId));
          return {
            ...Pw,
            characters: [],
            questFocus: Uw.questId,
            conversations: ww ? [this.conversation(ww)] : []
          }
        }
        const Fw = [];
        for (let uw = this.scripts.length - 1; uw >= 0; uw--) {
          const ww = this.scripts[uw].dialogueLines;
          for (let Pw = ww.length - 1; Pw >= 0; Pw--) Fw.includes(ww[Pw].dialogueSpeakerId) || Fw.push(ww[Pw].dialogueSpeakerId)
        }
        const Dw = null !== Uw.npcId && Fw.includes(Uw.npcId) ? Uw.npcId : null !== (ww = Fw[0]) && void 0 !== ww ? ww : null;
        return {
          ...Pw,
          characters: Fw.map((ww => {
            var Pw, Uw;
            return {
              id: ww,
              styling: null !== (Pw = null === (Uw = this.speakers.get(ww)) || void 0 === Uw ? void 0 : Uw.dialogueSpeakerStyling) && void 0 !== Pw ? Pw : ww,
              selected: ww === Dw
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((ww => ww.dialogueLines.some((ww => ww.dialogueSpeakerId === Dw)))).map((ww => this.conversation(ww))).reverse()
        }
      }
      conversation(ww) {
        let Pw = null;
        return {
          questId: ww.dialogueQuestId,
          questName: this.translate(ww.dialogueQuestNameKey),
          completed: ww.dialogueQuestCompleted,
          lines: ww.dialogueLines.map(((ww, Uw) => {
            var Fw;
            const Dw = ww.dialogueSpeakerId === Pw || null === (Fw = this.speakers.get(ww.dialogueSpeakerId)) || void 0 === Fw ? void 0 : Fw.dialogueSpeakerStyling;
            return Pw = ww.dialogueSpeakerId, {
              key: Uw,
              display: {
                line: {
                  translationKey: ww.dialogueLineKey,
                  params: this.params(ww.dialogueLineParams)
                },
                speakerName: Dw,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(ww) {
        if (void 0 !== ww) return Object.fromEntries(Object.entries(ww).map((ww => {
          let [Pw, Uw] = ww;
          return [Pw, "string" === typeof Uw ? Uw : this.translate(Uw.translationKey)]
        })))
      }
    }
    var JF = Uw(769),
      VF = Uw(1591),
      rF = Uw(127);
    const IF = "skyblockAutographsView";

    function XF(ww) {
      const Pw = JF.h[ww];
      return {
        label: Pw.chatTag.map((ww => ww.str)).join(""),
        icon: Pw.icon,
        colour: Pw.mainRGB
      }
    }
    class NF extends Lw {
      constructor(ww) {
        let Pw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(ww, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = Pw, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      Gt(ww) {
        this.signatures = ww.autographSignatures, ww.autographOpen ? this.show() : this.emit()
      }
      setTranslator(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = Pw, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var ww;
        const Pw = null !== (ww = this.signatures) && void 0 !== ww ? ww : [],
          Uw = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          Fw = [...Pw].sort(((ww, Pw) => Number(null !== Pw.autographRank) - Number(null !== ww.autographRank) || Pw.autographSignedAtMs - ww.autographSignedAtMs)).map((ww => ({
            key: `${ww.autographSignedAtMs}|${ww.autographSignerName}`,
            name: (0, VF.d)(ww.autographSignerName, !rF.featureFlags.canSeeRealPlayerNames),
            rank: null === ww.autographRank ? null : XF(ww.autographRank),
            signedOn: Uw.format(ww.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: Fw,
          total: Fw.length,
          rankTotal: Fw.filter((ww => null !== ww.rank)).length
        }
      }
    }
    const bF = "skyblockHudView",
      wD = () => {},
      PD = {
        getItem: () => null,
        setItem: wD,
        removeItem: wD
      };
    class UD {
      constructor(ww) {
        let {
          translate: Pw,
          translateWithIcons: Uw,
          setMenuOpen: Fw = wD,
          dismissMenu: Dw = () => {
            Fw(!1)
          },
          publishSkills: uw = wD,
          publishQuests: jw = wD,
          publishQuestNotification: pw = wD,
          publishDungeons: ow = wD,
          publishCollections: Lw = wD,
          publishMap: Kw = wD,
          publishHud: ew = wD,
          publishPortalTransit: Qw = wD,
          publishDailyReward: hw = wD,
          publishMailbox: Ew = wD,
          publishQuestGraph: Zw = wD,
          publishForge: gw = wD,
          publishSmuggler: Ww = wD,
          publishKeepersChair: nw = wD,
          publishReachLog: sw = wD,
          publishLampLight: aw = wD,
          publishMagmaward: lw = wD,
          publishGlowtide: dw = wD,
          publishGlowMeter: Hw = wD,
          publishHushWait: qw = wD,
          publishPassage: Mw = wD,
          publishTideCharts: mw = wD,
          publishRegulars: fw = wD,
          publishHiddenWaters: Bw = wD,
          publishDialogue: zw = wD,
          publishAutographs: Yw = wD,
          isLoadingScreenUp: Sw = () => !1,
          onDailyRewardCoinLanded: iw = wD,
          onDailyRewardStarted: kw = wD,
          onDailyRewardFinished: xw = wD,
          onDailyRewardItemLanded: Gw = wD,
          onMailboxStarted: vw = wD,
          journeyStorage: Cw = PD,
          requestTracking: yw = wD,
          requestTravel: Rw = wD,
          requestDungeonEnter: Ow = wD,
          requestQuestJump: Tw = wD,
          requestQuestArrive: Jw = wD,
          requestForge: Vw = wD,
          requestSmuggle: rw = wD,
          requestKeepersChairAim: Iw = wD,
          requestReachLogOpen: Xw = wD,
          requestLampLight: Nw = wD,
          requestDialogue: bw = wD
        } = ww;
        this.navigation = void 0, this.map = void 0, this.compass = new Aw, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = ww => ww, this.close = () => {
          for (const ww of this.panels) ww.close()
        }, this.setMenuOpen = Fw, this.publishHud = ew, this.portalTransit = new lU(Qw, Cw), this.magmaward = new aF(lw), this.glowtide = new lF(dw), this.glowMeter = new HF(Hw), this.hushWait = new MF(qw), this.dailyReward = new qU(hw, (() => Sw() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (ww => {
          this.quests.setNotificationsHeld(ww)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), iw, kw, xw, Gw);
        const wP = ww => {
          this.panels.some((ww => ww.isOpen())) || (ww ? Dw() : this.setMenuOpen(!1))
        };
        this.skills = new cP(uw, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), Pw, void 0, void 0, wP), this.quests = new IP(jw, yw, Pw, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, wP, pw), this.dungeons = new bP(ow, Pw, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, wP, Ow), this.collections = new sU(Lw, Pw, (() => {
          this.beforePanelOpen(this.collections)
        }), wP), this.map = new tw(Kw, Rw, Pw, (() => {
          this.beforePanelOpen(this.map)
        }), wP), this.questGraph = new kU(Zw, Pw, (() => {
          this.beforePanelOpen(this.questGraph)
        }), wP, Tw, Jw, Cw), this.forge = new PF(gw, Pw, (() => {
          this.beforePanelOpen(this.forge)
        }), wP, Vw), this.smuggler = new DF(Ww, Pw, (() => {
          this.beforePanelOpen(this.smuggler)
        }), wP, rw), this.lampLight = new nF(aw, Pw, Nw), this.keepersChair = new tF(nw, Pw, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (ww => {
          this.lampLight.onChairClosed(), wP(ww)
        }), Iw), this.reachLog = new gF(sw, Pw, (() => {
          this.beforePanelOpen(this.reachLog)
        }), wP, Xw), this.passage = new LF(Mw, Pw, (() => {
          this.beforePanelOpen(this.passage)
        }), wP), this.tideCharts = new kF(mw, Pw, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), wP), this.regulars = new yF(fw, Pw, (() => {
          this.beforePanelOpen(this.regulars)
        }), (ww => {
          this.regulars.takeReturnToReachLog() && !ww && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), wP(ww)
        })), this.hiddenWaters = new OF(Bw), this.dialogue = new TF(zw, Pw, (() => {
          this.beforePanelOpen(this.dialogue)
        }), wP, bw), this.autographs = new NF(Yw, (() => {
          this.beforePanelOpen(this.autographs)
        }), wP), this.mailbox = new BU(Ew, (() => Sw() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), vw), this.quests.translateWithIcons = null !== Uw && void 0 !== Uw ? Uw : null, this.skills.onLevelUp = ww => {
          this.quests.notify(ww)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new RP(this.map, this.quests, this.compass, Pw)
      }
      getHudSnapshot() {
        const ww = this.hudSnapshot,
          Pw = this.dailyReward.getHeldCoins();
        return null === ww || Pw <= 0 || !("hudPurseCoins" in ww) ? ww : {
          ...ww,
          hudPurseCoins: Math.max(0, ww.hudPurseCoins - Pw)
        }
      }
      receiveHud(ww) {
        this.hudSnapshot = ww, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(ww) {
        this.setMenuOpen(!0);
        const Pw = ww === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = ww;
        for (const Uw of this.panels) Uw === ww || Pw && Uw === this.reachLog || Uw.close();
        this.openingPanel = null
      }
      setTranslator(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Pw => this.resolveItemName(Pw, ww);
        this.quests.translateWithIcons = null !== Uw && void 0 !== Uw ? Uw : null, this.navigation.setTranslator(ww, Pw), this.lampLight.setTranslator(ww, Pw), this.mailbox.setItemName(Fw);
        for (const Dw of this.panels) Dw.setTranslator(ww, Pw, Fw)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const ww of this.panels) ww.dispose()
      }
    }
    var FD = Uw(1390),
      DD = Uw.n(FD),
      uD = Uw(18),
      jD = Uw(41992),
      pD = Uw(6312),
      oD = Uw(2780),
      LD = Uw(2581),
      KD = Uw(38754),
      tD = Uw(1527),
      eD = Uw(1938),
      QD = Uw(1428);

    function hD(ww) {
      let {
        controller: Pw,
        minimap: Uw,
        children: Fw
      } = ww;
      const Dw = (0, eD.m)(bF, Pw.getHudSnapshot()),
        [uw, jw] = (0, dw.useState)(Pw.skills.getSnapshot().overallLevel);
      (0, eD.i)(OP, (ww => {
        jw(ww.overallLevel)
      }));
      const pw = (0, dw.useRef)(null);
      (0, eD.i)(HU, (ww => {
        ! function(ww, Pw) {
          if (null === ww || "function" !== typeof ww.animate) return;
          const Uw = Pw ? 1.35 : 1.15;
          ww.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${Uw})`
          }, {
            transform: "scale(1)"
          }], {
            duration: Pw ? 320 : 160,
            easing: "ease-out"
          }), ww.classList.toggle("Receiving", !Pw), Pw && (ww.classList.remove("Shine"), ww.offsetWidth, ww.classList.add("Shine"))
        }(pw.current, ww)
      }));
      const {
        t: ow
      } = (0, tD.F)(), {
        isTouchScreen: Lw
      } = (0, uD.p)(["isTouchScreen"]), [Kw, tw] = (0, dw.useState)(null);
      return (0, pD.p)(Kw, ".SkyblockRightHud"), null !== Dw || Uw ? (0, QD.jsx)(jD.f, {
        placement: "topRight",
        children: (0, QD.jsxs)("div", {
          className: DD()("SkyblockRightHud", {
            TouchScreen: Lw
          }),
          children: [Uw, null !== Dw && (0, QD.jsxs)("div", {
            ref: tw,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in Dw ? (0, QD.jsx)("div", {
              className: "SkyblockHudHelp",
              children: Dw.hudHelpText
            }) : (0, QD.jsxs)(QD.Fragment, {
              children: [(0, QD.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, QD.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, QD.jsx)("strong", {
                    style: {
                      color: ew.z.cyanUiText
                    },
                    children: ow(Dw.hudZoneNameKey)
                  }), null !== uw && (0, QD.jsx)("span", {
                    style: {
                      color: ew.z.goldUiText
                    },
                    children: ow("skyblockGame:level", {
                      level: (0, KD.h)(uw)
                    })
                  })]
                }), (0, QD.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: pw,
                  children: [(0, QD.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, QD.jsx)(oD.e, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, KD.h)(Dw.hudPurseCoins)]
                })]
              }), Dw.hudClockText.length > 0 && (0, QD.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, QD.jsx)(LD.d, {
                  text: Dw.hudClockText
                })
              })]
            }), Fw, "hudZoneNameKey" in Dw && (0, QD.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var ED = Uw(66703);

    function ZD(ww) {
      let {
        controller: Pw
      } = ww;
      const {
        t: Uw
      } = (0, tD.F)();
      return (0, QD.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: Pw.display.mountPlayer,
        title: Uw("skyblockGame:mapYouAreHere"),
        children: (0, QD.jsx)(ED.b, {
          icon: "player"
        })
      })
    }
    const gD = Uw(66895),
      WD = Object.fromEntries(gD.keys().map((ww => [ww.replace(/^\.\/(.*)\.png$/, "$1"), gD(ww)])));

    function nD(ww, Pw) {
      var Uw;
      return null !== (Uw = WD[ww]) && void 0 !== Uw ? Uw : WD[Pw]
    }

    function sD(ww) {
      let {
        imageKey: Pw,
        fallbackImageKey: Uw,
        geometryKey: Fw,
        alt: Dw,
        className: uw
      } = ww;
      const [jw, pw] = (0, dw.useState)((() => function(ww, Pw) {
        return [{
          id: 0,
          imageKey: ww,
          geometryKey: Pw,
          phase: "shown"
        }]
      }(Pw, Fw))), ow = function(ww, Pw, Uw) {
        const Fw = ww[ww.length - 1];
        if (Fw.imageKey === Pw && Fw.geometryKey === Uw) return ww;
        const Dw = {
          id: Fw.id + 1,
          imageKey: Pw,
          geometryKey: Uw,
          phase: "entering"
        };
        return Fw.geometryKey === Uw ? [{
          ...Fw,
          phase: "leaving"
        }, Dw] : [Dw]
      }(jw, Pw, Fw);
      return ow !== jw && pw(ow), (0, QD.jsx)(QD.Fragment, {
        children: ow.map((ww => (0, QD.jsx)("img", {
          className: DD()("SkyblockMapTerrainImage", uw, {
            Entering: "entering" === ww.phase,
            Leaving: "leaving" === ww.phase
          }),
          src: nD(ww.imageKey, Uw),
          alt: "leaving" === ww.phase ? "" : Dw,
          onAnimationEnd: () => {
            pw((Pw => function(ww, Pw) {
              return ww.flatMap((ww => ww.id !== Pw ? [ww] : "leaving" === ww.phase ? [] : [{
                ...ww,
                phase: "shown"
              }]))
            }(Pw, ww.id)))
          }
        }, ww.id)))
      })
    }
    var aD = Uw(6985),
      AD = Uw(1943);

    function lD(ww) {
      if ("Tab" !== ww.key) return;
      const Pw = Array.from(ww.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        Uw = Pw.indexOf(document.activeElement);
      var Fw;
      if (ww.shiftKey && Uw <= 0) ww.preventDefault(), null === (Fw = Pw.at(-1)) || void 0 === Fw || Fw.focus();
      else if (!ww.shiftKey && (-1 === Uw || Uw === Pw.length - 1)) {
        var Dw;
        ww.preventDefault(), null === (Dw = Pw[0]) || void 0 === Dw || Dw.focus()
      }
    }

    function dD() {
      const ww = (0, dw.useRef)(null);
      return (0, dw.useCallback)((Pw => {
        var Uw;
        Pw ? (ww.current = document.activeElement, Pw.focus()) : null === (Uw = ww.current) || void 0 === Uw || Uw.focus()
      }), [])
    }

    function HD(ww) {
      let {
        percent: Pw,
        label: Uw,
        levelUpToken: Fw,
        colour: Dw
      } = ww;
      return (0, QD.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": Uw,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Pw,
        "aria-valuetext": Uw,
        children: [(0, QD.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${Pw/100})`
          }
        }), null !== Fw && void 0 !== Fw && (0, QD.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": Dw
          }
        }, Fw)]
      })
    }

    function qD(ww) {
      let {
        mount: Pw
      } = ww;
      return (0, QD.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: Pw,
        hidden: !0,
        children: (0, QD.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, QD.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, QD.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function MD(ww, Pw, Uw, Fw) {
      (0, dw.useLayoutEffect)((() => {
        const Dw = ww.current;
        if (!Uw || null === Pw || void 0 === Pw || !Pw.local || !Dw) return;
        const uw = Array.from(Dw.querySelectorAll(".SkyblockMapNode")),
          jw = [...Pw.points, ...Pw.portals],
          pw = () => {
            const ww = Dw.clientWidth,
              Uw = Dw.clientHeight,
              pw = uw.map(((Dw, uw) => {
                const pw = jw[uw];
                return {
                  id: pw.id,
                  portal: uw >= Pw.points.length,
                  x: pw.position[0] * ww / 100,
                  y: pw.position[1] * Uw / 100,
                  width: Dw.offsetWidth / Fw,
                  height: Dw.offsetHeight / Fw
                }
              })),
              ow = new Map(jw.map(((ww, Pw) => [ww.id, uw[Pw]])));
            for (const Pw of function(ww, Pw, Uw) {
                const Fw = [],
                  Dw = [...ww].sort(((ww, Pw) => Number(Pw.portal) - Number(ww.portal) || ww.id.localeCompare(Pw.id)));
                for (const uw of Dw) {
                  const ww = ww => Math.max(uw.width / 2, Math.min(Pw - uw.width / 2, ww)),
                    Dw = ww => Math.max(uw.height / 2, Math.min(Uw - uw.height / 2, ww)),
                    jw = [ww(uw.x)],
                    pw = [Dw(uw.y)];
                  for (const Pw of Fw) jw.push(ww(Pw.x - (Pw.width + uw.width) / 2 - 4), ww(Pw.x + (Pw.width + uw.width) / 2 + 4)), pw.push(Dw(Pw.y - (Pw.height + uw.height) / 2 - 4), Dw(Pw.y + (Pw.height + uw.height) / 2 + 4));
                  let ow = {
                      ...uw,
                      x: jw[0],
                      y: pw[0]
                    },
                    Lw = 1 / 0,
                    Kw = 1 / 0;
                  for (const Pw of new Set(jw))
                    for (const ww of new Set(pw)) {
                      let Uw = 0;
                      for (const jw of Fw) Uw += Math.max(0, (uw.width + jw.width) / 2 + 4 - Math.abs(Pw - jw.x)) * Math.max(0, (uw.height + jw.height) / 2 + 4 - Math.abs(ww - jw.y));
                      const Dw = (Pw - uw.x) ** 2 + (ww - uw.y) ** 2;
                      (Uw < Lw || Uw === Lw && Dw < Kw) && (ow = {
                        ...uw,
                        x: Pw,
                        y: ww
                      }, Lw = Uw, Kw = Dw)
                    }
                  Fw.push(ow)
                }
                return Fw
              }(pw, ww, Uw)) {
              const ww = ow.get(Pw.id);
              ww.style.left = `${Pw.x}px`, ww.style.top = `${Pw.y}px`
            }
          };
        pw();
        const ow = new ResizeObserver(pw);
        ow.observe(Dw);
        for (const ww of uw) ow.observe(ww);
        return () => {
          ow.disconnect()
        }
      }), [ww, Pw, Uw, Fw])
    }
    var mD = Uw(66691),
      fD = Uw(66674);

    function BD(ww) {
      var Pw, Uw, Fw, Dw;
      let {
        controller: uw,
        navigation: jw
      } = ww;
      const pw = (0, eD.m)(Kw, uw.getSnapshot()),
        {
          t: ow
        } = (0, tD.F)(),
        Lw = dD(),
        tw = pw.presentation,
        ew = (0, dw.useRef)(null),
        Qw = (0, dw.useRef)(null),
        hw = Boolean(pw.open && (null === tw || void 0 === tw ? void 0 : tw.local) && tw.background),
        Ew = (0, mD.d)(ew, hw, `${pw.open}|${pw.tab}|${null===tw||void 0===tw||null===(Pw=tw.background)||void 0===Pw?void 0:Pw.geometryKey}`, null !== (Uw = null === tw || void 0 === tw || null === (Fw = tw.background) || void 0 === Fw ? void 0 : Fw.ratio) && void 0 !== Uw ? Uw : 2);
      if (MD(Qw, tw, pw.open, Ew.view.zoom), !tw || !pw.open) return null;
      const Zw = tw.local ? tw.background : null,
        gw = {
          "--map-ratio": String(null !== (Dw = null === Zw || void 0 === Zw ? void 0 : Zw.ratio) && void 0 !== Dw ? Dw : 2),
          backgroundColor: null === Zw || void 0 === Zw ? void 0 : Zw.colour
        },
        Ww = {
          "--map-zoom": String(Ew.view.zoom),
          transform: `translate(${100*Ew.view.x}%, ${100*Ew.view.y}%) scale(${Ew.view.zoom})`
        };
      return (0, QD.jsx)(aD.e, {
        show: pw.open,
        close: uw.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, QD.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: Lw,
          onKeyDown: lD,
          children: [(0, QD.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, QD.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, QD.jsx)("h2", {
                id: "skyblockMapTitle",
                children: ow("skyblockGame:map")
              }), tw.minimap && (0, QD.jsx)("p", {
                children: tw.minimap.caption
              })]
            }), (0, QD.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((ww => (0, QD.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": ww === pw.tab ? "true" : void 0,
                className: DD()({
                  Selected: ww === pw.tab
                }),
                "aria-pressed": ww === pw.tab,
                onClick: () => {
                  uw.selectTab(ww)
                },
                children: ow("local" === ww ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, ww)))
            }), (0, QD.jsx)(AD.l, {
              padIgnore: !0,
              onClick: uw.dismiss
            })]
          }), (0, QD.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, QD.jsxs)("div", {
              ref: ew,
              className: DD()("SkyblockMapCanvas", {
                Local: tw.local,
                Overview: !tw.local,
                Zoomed: Ew.view.zoom > 1
              }),
              style: gw,
              children: [(0, QD.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: hw ? Ww : void 0,
                children: (0, QD.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: Qw,
                  children: [Zw && (0, QD.jsx)(sD, {
                    className: "SkyblockMapTerrain",
                    imageKey: Zw.imageKey,
                    fallbackImageKey: Zw.fallbackImageKey,
                    geometryKey: Zw.geometryKey,
                    alt: Zw.label
                  }), tw.local && (0, QD.jsx)(qD, {
                    mount: jw.display.mountMapSearchArea
                  }), !tw.local && (0, QD.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: tw.connections.map((ww => (0, QD.jsx)("line", {
                      className: DD()({
                        Explored: ww.explored
                      }),
                      x1: ww.start[0],
                      y1: ww.start[1],
                      x2: ww.end[0],
                      y2: ww.end[1]
                    }, ww.id)))
                  }), tw.points.map((ww => {
                    const Pw = !tw.local && ww.thumbnail ? WD[ww.thumbnail] : void 0;
                    return (0, QD.jsxs)("div", {
                      className: DD()("SkyblockMapNode", {
                        Current: ww.current
                      }),
                      style: {
                        left: `${ww.position[0]}%`,
                        top: `${ww.position[1]}%`
                      },
                      children: [(0, QD.jsxs)(AD.g, {
                        className: DD()("SkyblockMapPin", {
                          Unknown: !ww.visited,
                          Current: ww.current
                        }),
                        disabled: pw.pending,
                        onClick: () => {
                          uw.travel(ww.travelKind, ww.travelId)
                        },
                        children: [Pw && (0, QD.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: Pw,
                          alt: ""
                        }), !Pw && (0, QD.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, QD.jsx)(ED.b, {
                            icon: ww.icon
                          })
                        }), (0, QD.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: ww.name
                        })]
                      }), ww.current && (0, QD.jsx)("span", {
                        className: DD()("SkyblockMapHereBadge", {
                          Above: ww.position[1] > 50
                        }),
                        children: ow("skyblockGame:mapYouAreHere")
                      })]
                    }, ww.id)
                  })), tw.portals.map((ww => (0, QD.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${ww.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${ww.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, QD.jsxs)(AD.g, {
                      className: "SkyblockMapPin",
                      disabled: pw.pending,
                      onClick: () => {
                        uw.travel(ww.travelKind, ww.travelId)
                      },
                      children: [(0, QD.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: ww.colour
                        },
                        "aria-hidden": "true",
                        children: (0, QD.jsx)(ED.b, {
                          icon: ww.icon
                        })
                      }), (0, QD.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: ww.name
                      })]
                    })
                  }, ww.id))), tw.local && (0, QD.jsx)(ZD, {
                    controller: jw
                  })]
                })
              }), hw && (0, QD.jsx)(fD.c, {
                zoom: Ew,
                zoomInLabel: ow("skyblockGame:mapZoomIn"),
                zoomOutLabel: ow("skyblockGame:mapZoomOut")
              }), (0, QD.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: pw.feedback
              })]
            })
          }), (0, QD.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [tw.progress && (0, QD.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, QD.jsx)("span", {
                children: tw.progress
              }), (0, QD.jsx)(HD, {
                percent: tw.percent,
                label: tw.progress
              })]
            }), tw.noLandmarks && (0, QD.jsx)("span", {
              children: ow("skyblockGame:mapNoLandmarks")
            }), tw.canTravel && (0, QD.jsx)("span", {
              className: "SkyblockMapHint",
              children: ow("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function zD(ww) {
      let {
        view: Pw,
        controller: Uw,
        navigation: Fw
      } = ww;
      const {
        t: Dw
      } = (0, tD.F)(), {
        isTouchScreen: uw
      } = (0, uD.p)(["isTouchScreen"]);
      return (0, QD.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": Dw("skyblockGame:mapLocal"),
        children: [uw && (0, QD.jsx)(AD.g, {
          className: "SkyblockMinimapOpen",
          onClick: Uw.showLocal,
          children: Dw("skyblockGame:map")
        }), (0, QD.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: Pw.colour
          },
          children: [(0, QD.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: Fw.display.mountTerrain,
            style: {
              width: Pw.width,
              height: Pw.height
            },
            children: [(0, QD.jsx)(sD, {
              imageKey: Pw.imageKey,
              fallbackImageKey: Pw.fallbackImageKey,
              geometryKey: Pw.geometryKey,
              alt: Pw.label
            }), (0, QD.jsx)(qD, {
              mount: Fw.display.mountMinimapSearchArea
            }), Pw.markers.map((ww => (0, QD.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${ww.position[0]}%`,
                top: `${ww.position[1]}%`,
                color: ww.colour
              },
              title: ww.name,
              children: (0, QD.jsx)(ED.b, {
                icon: ww.icon
              })
            }, ww.id)))]
          }), (0, QD.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: Dw("skyblockGame:mapYouAreHere"),
            children: (0, QD.jsx)(ED.b, {
              icon: "player"
            })
          })]
        }), (0, QD.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: Pw.caption
        })]
      })
    }

    function YD(ww) {
      let {
        controller: Pw
      } = ww;
      return (0, QD.jsxs)("div", {
        className: "SkyblockCompass",
        ref: Pw.display.mountCompass,
        children: [(0, QD.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, QD.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, QD.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function SD(ww) {
      let {
        controller: Pw,
        surface: Uw
      } = ww;
      const {
        t: Fw
      } = (0, tD.F)(), Dw = (0, eD.m)(OP, Pw.getSnapshot()), uw = dD();
      return Dw.enabled ? (0, QD.jsxs)(QD.Fragment, {
        children: ["hud" === Uw && (0, QD.jsx)(jD.f, {
          placement: "statBars",
          children: Dw.hud && (0, QD.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": Dw.hud.colour
            },
            children: [(0, QD.jsx)(HD, {
              percent: Dw.hud.skill.percent,
              label: Dw.hud.skill.xp,
              levelUpToken: Dw.hud.levelUpToken,
              colour: Dw.hud.colour
            }), (0, QD.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, QD.jsxs)("span", {
                children: [Dw.hud.skill.label, " \xb7 ", Dw.hud.skill.level]
              }), (0, QD.jsx)("span", {
                children: Dw.hud.gain
              })]
            })]
          })
        }), "hud" === Uw && (0, QD.jsx)(jD.f, {
          children: Dw.hud && (0, QD.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, QD.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, QD.jsx)("strong", {
                children: Dw.hud.skill.label
              }), (0, QD.jsx)("span", {
                children: Dw.hud.gain
              })]
            }), (0, QD.jsx)(HD, {
              percent: Dw.hud.skill.percent,
              label: Dw.hud.skill.xp,
              levelUpToken: Dw.hud.levelUpToken,
              colour: Dw.hud.colour
            }), (0, QD.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, QD.jsx)("span", {
                children: Dw.hud.skill.level
              }), (0, QD.jsx)("span", {
                children: Dw.hud.skill.xp
              })]
            })]
          })
        }), "menu" === Uw && (0, QD.jsx)(aD.e, {
          show: Dw.open,
          close: Pw.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, QD.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: uw,
            onKeyDown: lD,
            children: [(0, QD.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, QD.jsxs)("div", {
                children: [(0, QD.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: Fw("skyblockGame:skills")
                }), (0, QD.jsx)("p", {
                  children: Fw("skyblockGame:skillsIntro")
                })]
              }), (0, QD.jsx)(AD.l, {
                padIgnore: !0,
                onClick: Pw.dismiss
              })]
            }), (0, QD.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, QD.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: Dw.skills.map((ww => (0, QD.jsxs)(AD.g, {
                  className: DD()("SkyblockSkillCard", {
                    Selected: ww.selected
                  }),
                  ariaPressed: ww.selected,
                  onClick: () => {
                    Pw.select(ww.id)
                  },
                  children: [(0, QD.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, QD.jsx)(oD.e, {
                      itemName: ww.icon,
                      amount: 0
                    })
                  }), (0, QD.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, QD.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, QD.jsx)("strong", {
                        children: ww.label
                      }), (0, QD.jsx)("span", {
                        children: ww.level
                      })]
                    }), (0, QD.jsx)(HD, {
                      percent: ww.percent,
                      label: `${ww.label}: ${ww.xp}`
                    }), (0, QD.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: ww.xp
                    })]
                  })]
                }, ww.id)))
              }), Dw.detail && (0, QD.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, QD.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, QD.jsx)(oD.e, {
                    itemName: Dw.detail.icon,
                    amount: 0
                  })
                }), (0, QD.jsx)("h3", {
                  children: Dw.detail.label
                }), (0, QD.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: Dw.detail.level
                }), (0, QD.jsx)("p", {
                  children: Dw.detail.description
                }), (0, QD.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, QD.jsx)("strong", {
                    children: Fw("skyblockGame:currentBenefit")
                  }), (0, QD.jsx)("span", {
                    children: Dw.detail.benefit
                  })]
                }), (0, QD.jsx)(HD, {
                  percent: Dw.detail.percent,
                  label: Dw.detail.xp
                }), (0, QD.jsx)("p", {
                  children: Dw.detail.xp
                }), (0, QD.jsx)("h4", {
                  children: Fw("skyblockGame:earnXp")
                }), (0, QD.jsx)("ul", {
                  children: Dw.detail.sources.map((ww => (0, QD.jsx)("li", {
                    children: ww
                  }, ww)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var iD = Uw(1825),
      kD = Uw(7832),
      xD = Uw(459);

    function GD(ww) {
      let {
        item: Pw
      } = ww;
      return (0, QD.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, QD.jsx)(oD.e, {
          itemName: Pw,
          amount: 0
        })
      })
    }

    function vD(ww) {
      let {
        name: Pw,
        percent: Uw,
        progress: Fw
      } = ww;
      return (0, QD.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, QD.jsx)(HD, {
          percent: Uw,
          label: `${(0,xD.Db)(Pw)}: ${Fw}`
        }), (0, QD.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: Fw
        })]
      })
    }

    function CD(ww) {
      let {
        subquests: Pw,
        showDescriptions: Uw = !1
      } = ww;
      return (0, QD.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: Pw.map((ww => {
          const Pw = Uw && "completed" === ww.status,
            Fw = (0, QD.jsxs)("li", {
              className: DD()("SkyblockQuestStep", ww.status, {
                JustFinished: ww.justFinished,
                JustUnlocked: ww.justUnlocked
              }),
              tabIndex: Pw ? 0 : void 0,
              children: [null !== ww.iconItem && (0, QD.jsx)(GD, {
                item: ww.iconItem
              }), null === ww.iconItem && (0, QD.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === ww.status ? "\u2713" : "skipped" === ww.status ? "\u2212" : "\u25cb"
              }), (0, QD.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, QD.jsx)("strong", {
                  children: (0, QD.jsx)(kD.d, {
                    text: ww.name
                  })
                }), Uw && !Pw && (0, QD.jsx)("span", {
                  children: (0, QD.jsx)(kD.d, {
                    text: ww.description
                  })
                }), null !== ww.barPercent && (0, QD.jsx)(vD, {
                  name: ww.name,
                  percent: ww.barPercent,
                  progress: ww.progress
                }), null === ww.barPercent && !Pw && (0, QD.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: ww.statusLabel
                })]
              })]
            }, ww.id);
          return Pw ? (0, QD.jsx)(iD.f, {
            delayShow: 200,
            tooltipInner: (0, QD.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, QD.jsx)("span", {
                children: (0, QD.jsx)(kD.d, {
                  text: ww.description
                })
              }), (0, QD.jsx)("strong", {
                children: ww.statusLabel
              })]
            }),
            children: Fw
          }, ww.id) : Fw
        }))
      })
    }

    function yD(ww) {
      let {
        quest: Pw,
        select: Uw
      } = ww;
      const {
        t: Fw
      } = (0, tD.F)(), Dw = Pw.focusStep;
      return (0, QD.jsxs)(AD.g, {
        className: DD()("SkyblockQuestCard", {
          Selected: Pw.selected,
          Tracked: Pw.tracked
        }),
        onClick: () => {
          Uw(Pw.id)
        },
        children: [(0, QD.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, QD.jsx)("strong", {
            children: (0, QD.jsx)(kD.d, {
              text: Pw.name
            })
          }), Pw.tracked && (0, QD.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: Fw("skyblockGame:currentQuest")
          })]
        }), Dw && (0, QD.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== Dw.iconItem && (0, QD.jsx)(GD, {
            item: Dw.iconItem
          }), (0, QD.jsx)(vD, {
            name: Dw.name,
            percent: Dw.barPercent,
            progress: Dw.progress
          })]
        }), (0, QD.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: Pw.progress
        })]
      })
    }

    function RD(ww) {
      let {
        controller: Pw,
        surface: Uw
      } = ww;
      const Fw = (0, eD.m)(VP, Pw.getSnapshot()),
        {
          t: Dw
        } = (0, tD.F)(),
        uw = dD();
      return Fw.enabled ? (0, QD.jsxs)(QD.Fragment, {
        children: ["hud" === Uw && (0, QD.jsx)(QD.Fragment, {
          children: Fw.tracked && (0, QD.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: JP,
            children: (0, QD.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [Fw.trackedStepPulse > 0 && (0, QD.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, Fw.trackedStepPulse), (0, QD.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: Dw("skyblockGame:currentQuest")
              }), (0, QD.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, QD.jsx)("strong", {
                  children: (0, QD.jsx)(kD.d, {
                    text: Fw.tracked.name
                  })
                }), null !== Fw.tracked.clock && (0, QD.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: Fw.tracked.clock
                })]
              }), (0, QD.jsx)(CD, {
                subquests: Fw.tracked.subquests
              })]
            })
          })
        }), "menu" === Uw && (0, QD.jsx)(aD.e, {
          show: Fw.open,
          close: Pw.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, QD.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: uw,
            onKeyDown: lD,
            children: [(0, QD.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, QD.jsx)("div", {
                children: (0, QD.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: Dw("skyblockGame:quests")
                })
              }), (0, QD.jsx)(AD.l, {
                padIgnore: !0,
                onClick: Pw.dismiss
              })]
            }), (0, QD.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, QD.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, QD.jsx)("h3", {
                  children: Dw("skyblockGame:current")
                }), 0 === Fw.active.length && (0, QD.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: Dw("skyblockGame:noActiveQuests")
                }), Fw.active.map((ww => (0, QD.jsx)(yD, {
                  quest: ww,
                  select: Pw.select
                }, ww.id))), (0, QD.jsx)("h3", {
                  children: (0, QD.jsxs)("button", {
                    type: "button",
                    className: DD()("SkyblockQuestSectionToggle", {
                      Expanded: Fw.completedExpanded
                    }),
                    "aria-expanded": Fw.completedExpanded,
                    onClick: Pw.toggleCompleted,
                    children: [(0, QD.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), Dw("skyblockGame:completed"), (0, QD.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: Fw.completed.length
                    })]
                  })
                }), Fw.completedExpanded && 0 === Fw.completed.length && (0, QD.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: Dw("skyblockGame:noCompletedQuests")
                }), Fw.completedExpanded && Fw.completed.map((ww => (0, QD.jsx)(yD, {
                  quest: ww,
                  select: Pw.select
                }, ww.id)))]
              }), Fw.detail && (0, QD.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [Fw.detail.completed && (0, QD.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: Dw("skyblockGame:completedQuest")
                }), (0, QD.jsx)("h3", {
                  children: (0, QD.jsx)(kD.d, {
                    text: Fw.detail.name
                  })
                }), (0, QD.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, QD.jsx)(kD.d, {
                    text: Fw.detail.description
                  })
                }), (0, QD.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [Fw.detail.progress, null !== Fw.detail.clock && (0, QD.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: Fw.detail.clock
                  })]
                }), (0, QD.jsx)(CD, {
                  subquests: Fw.detail.subquests,
                  showDescriptions: !0
                }), Fw.detail.tracked && (0, QD.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: Fw.detail.trackLabel
                }), !Fw.detail.completed && !Fw.detail.tracked && (0, QD.jsx)(AD.n, {
                  onClick: Pw.trackSelected,
                  disabled: !Fw.detail.canTrack,
                  children: Fw.detail.trackLabel
                }), Fw.detail.canViewDialogue && (0, QD.jsx)(AD.g, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: Pw.viewDialogue,
                  children: Dw("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var OD = Uw(1853),
      cD = Uw(4933);

    function TD(ww, Pw, Uw, Fw, Dw) {
      const uw = ww => "linear" === Dw ? ww : {
          HU: Dw,
          point: ww
        },
        jw = {};
      for (const [pw, ow] of Fw)
        for (const [Pw, Uw] of Object.entries(ww(pw, ow, uw))) jw[Pw] ??= {
          timeline: []
        }, jw[Pw].timeline.push(Uw);
      return {
        sU: Pw,
        loop: Uw,
        AU: jw
      }
    }
    const JD = .547,
      VD = .022,
      rD = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      ID = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function XD(ww, Pw, Uw) {
      const {
        drop: Fw = 0,
        shift: Dw = 0,
        torso: uw = 0,
        nod: jw = 0,
        tilt: pw = 0,
        legs: ow = [0, 0],
        arms: Lw = 0,
        spread: Kw = 0
      } = Pw, tw = JD * Math.cos(uw) - VD * Math.sin(uw), ew = JD * Math.sin(uw) + VD * Math.cos(uw), Qw = Uw([0, -Fw, Dw]);
      return {
        LowerBody: {
          timeFraction: ww,
          position: Qw,
          rotation: Uw([0, 0, 0])
        },
        UpperBody: {
          timeFraction: ww,
          position: Qw,
          rotation: Uw([uw, 0, pw])
        },
        HeadMesh: {
          timeFraction: ww,
          position: Uw([0, tw - JD - Fw, ew - VD + Dw]),
          rotation: Uw([uw + jw, 0, pw])
        },
        LegLeftMesh: {
          timeFraction: ww,
          rotation: Uw([ow[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: ww,
          rotation: Uw([ow[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: ww,
          rotation: Uw([Lw, 0, Kw])
        },
        ArmRightMesh: {
          timeFraction: ww,
          rotation: Uw([Lw, 0, -Kw])
        }
      }
    }

    function ND(ww, Pw, Uw) {
      return TD(XD, ww, Pw, Uw, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function bD(ww) {
      return "number" === typeof ww ? [ww, ww] : ww
    }

    function wu(ww, Pw, Uw) {
      const {
        rise: Fw = 0,
        shift: Dw = 0,
        torso: uw = 0,
        twist: jw = 0,
        tilt: pw = 0,
        nod: ow = 0,
        cock: Lw = 0,
        arms: Kw = 0,
        spread: tw = 0
      } = Pw, [ew, Qw] = bD(Kw), [hw, Ew] = bD(tw);
      return {
        TorsoNode: {
          timeFraction: ww,
          position: Uw([0, Fw, Dw]),
          rotation: Uw([uw, jw, pw])
        },
        HeadMesh: {
          timeFraction: ww,
          rotation: Uw([ow, 0, Lw])
        },
        ArmLeftMesh: {
          timeFraction: ww,
          rotation: Uw([ew, 0, hw])
        },
        ArmRightMesh: {
          timeFraction: ww,
          rotation: Uw([Qw, 0, -Ew])
        }
      }
    }
    const Pu = [1.0625, -1, 0];

    function Uu(ww) {
      return "number" === typeof ww ? [ww, ww] : ww
    }

    function Fu(ww, Pw, Uw) {
      const {
        drop: Fw = 0,
        shift: Dw = 0,
        torso: uw = 0,
        tilt: jw = 0,
        nod: pw = 0,
        cock: ow = 0,
        legs: Lw = [0, 0],
        arms: Kw = 0,
        spread: tw = 0
      } = Pw, [ew, Qw] = Uu(Kw), [hw, Ew] = Uu(tw), Zw = -uw, gw = -jw, [Ww, nw, sw] = function(ww, Pw) {
        const [Uw, Fw, Dw] = [-Pu[0], Pu[1], -Pu[2]], uw = Uw * Math.cos(Pw) - Fw * Math.sin(Pw), jw = Uw * Math.sin(Pw) + Fw * Math.cos(Pw);
        return [uw - Uw, -(jw * Math.cos(ww) - Dw * Math.sin(ww) - Fw), jw * Math.sin(ww) + Dw * Math.cos(ww) - Dw]
      }(Zw, gw), aw = Uw([0, -Fw, Dw]);
      return {
        TorsoNode: {
          timeFraction: ww,
          position: Uw([Ww, nw - Fw, sw + Dw]),
          rotation: Uw([Zw, 0, gw])
        },
        HeadMesh: {
          timeFraction: ww,
          rotation: Uw([-pw, 0, -ow])
        },
        ArmLeftMesh: {
          timeFraction: ww,
          rotation: Uw([-ew, 0, -hw])
        },
        ArmRightMesh: {
          timeFraction: ww,
          rotation: Uw([-Qw, 0, Ew])
        },
        LegLeftMesh: {
          timeFraction: ww,
          position: aw,
          rotation: Uw([-Lw[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: ww,
          position: aw,
          rotation: Uw([-Lw[1], 0, 0])
        }
      }
    }
    var Du = Uw(41699),
      uu = Uw(45566),
      ju = Uw(41695);

    function pu(ww, Pw, Uw) {
      var Fw, Dw;
      const uw = function() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return ww + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - ww) * Uw
        },
        [jw, pw] = null !== (Fw = ww.legs) && void 0 !== Fw ? Fw : [0, 0],
        [ow, Lw] = null !== (Dw = Pw.legs) && void 0 !== Dw ? Dw : [0, 0];
      return {
        drop: uw(ww.drop, Pw.drop),
        shift: uw(ww.shift, Pw.shift),
        torso: uw(ww.torso, Pw.torso),
        nod: uw(ww.nod, Pw.nod),
        tilt: uw(ww.tilt, Pw.tilt),
        legs: [uw(jw, ow), uw(pw, Lw)],
        arms: uw(ww.arms, Pw.arms),
        spread: uw(ww.spread, Pw.spread)
      }
    }
    const ou = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      Lu = ND(4400, !0, [
        [0, ou],
        [.16, {
          ...ou,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, ou],
        [.44, {
          ...ou,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, pu(ou, rD, .7)],
        [.66, pu(ou, rD, .78)],
        [.74, pu(ou, ID, .65)],
        [.86, {
          ...ou,
          drop: .14
        }],
        [1, ou]
      ], "catmull-rom-spline"),
      Ku = {
        ...ou,
        drop: .14,
        torso: .3,
        spread: .4
      },
      tu = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      eu = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      Qu = {
        caveGolem: Lu,
        magmaGolem: ND(3600, !0, [
          [0, Ku],
          [.12, {
            ...Ku,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...Ku,
            tilt: -.08
          }],
          [.4, {
            ...Ku,
            tilt: .06,
            drop: .11
          }],
          [.52, pu(Ku, rD, .9)],
          [.62, pu(Ku, ID, .8)],
          [.7, pu(Ku, ID, .45)],
          [.78, pu(Ku, ID, .85)],
          [.9, {
            ...Ku,
            drop: .17
          }],
          [1, Ku]
        ], "catmull-rom-spline"),
        frostWraith: function(ww, Pw, Uw) {
          return TD(wu, ww, Pw, Uw, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, tu],
          [.14, {
            ...tu,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...tu,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...tu,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...tu,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...tu,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...tu,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...tu,
            rise: .16,
            tilt: -.04
          }],
          [1, tu]
        ], "catmull-rom-spline"),
        tikiTerror: function(ww, Pw, Uw) {
          return TD(Fu, ww, Pw, Uw, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, eu],
          [.16, {
            ...eu,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, eu],
          [.44, {
            ...eu,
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
            ...eu,
            drop: .1
          }],
          [1, eu]
        ], "catmull-rom-spline")
      },
      hu = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      Eu = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      Zu = Object.fromEntries(Object.entries(Qu).map((ww => {
        let [Pw, Uw] = ww;
        return [Pw, (0, ju.b)((0, Du.g)(Uw), Pw)]
      })));

    function gu(ww) {
      const Pw = function(ww) {
        var Pw;
        const Uw = (0, uu.d)(ww).poseRig;
        return null !== (Pw = Eu[ww]) && void 0 !== Pw ? Pw : void 0 === Uw ? null : hu[Uw]
      }(ww);
      return null === Pw ? null : Zu[Pw]
    }

    function Wu(ww) {
      return {
        "--difficulty-colour": ww
      }
    }
    const nu = (0, dw.lazy)((() => (0, cD.d)(Uw.e(296).then((() => Uw(68867))), (ww => ww.MobPreview))));

    function su(ww) {
      var Pw, Uw, Fw;
      let {
        picker: Dw,
        controller: uw
      } = ww;
      const {
        t: jw
      } = (0, tD.F)(), pw = dD(), {
        page: ow
      } = Dw;
      return (0, QD.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: pw,
        onKeyDown: ww => {
          "ArrowLeft" === ww.key ? (ww.preventDefault(), ww.stopPropagation(), uw.previous()) : "ArrowRight" === ww.key ? (ww.preventDefault(), ww.stopPropagation(), uw.next()) : lD(ww)
        },
        style: Wu(ow.colour),
        children: [(0, QD.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, QD.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: Dw.dungeonName
          }), (0, QD.jsx)(AD.l, {
            padIgnore: !0,
            onClick: uw.dismiss
          })]
        }), (0, QD.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, QD.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, QD.jsx)(AD.g, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !Dw.canPrevious,
              onClick: uw.previous,
              children: (0, QD.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, QD.jsx)(OD.b, {
                  name: "angle-up"
                })
              })
            }), (0, QD.jsxs)("div", {
              className: DD()("SkyblockBossPickerBoss", {
                Locked: !ow.unlocked
              }),
              children: [null !== ow.bossMobType && (0, QD.jsx)(dw.Suspense, {
                fallback: (0, QD.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, QD.jsx)(nu, {
                  className: "SkyblockBossPickerModel",
                  mobType: ow.bossMobType,
                  variation: ow.bossMobVariation,
                  animation: null !== (Pw = gu(ow.bossMobType)) && void 0 !== Pw ? Pw : void 0
                })
              }), null === ow.bossMobType && (0, QD.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, QD.jsx)(AD.g, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !Dw.canNext,
              onClick: uw.next,
              children: (0, QD.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, QD.jsx)(OD.b, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, QD.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, QD.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [ow.beaten && (0, QD.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), ow.label]
            }), (0, QD.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (Uw = ow.bossName) && void 0 !== Uw ? Uw : "???"
            }), (0, QD.jsxs)("span", {
              className: DD()("SkyblockBossPickerRecord", {
                Locked: null !== ow.lockedHint
              }),
              children: [null !== ow.lockedHintHighlight && (0, QD.jsxs)(QD.Fragment, {
                children: [ow.lockedHintHighlight.before, (0, QD.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: Wu(ow.lockedHintHighlight.colour),
                  children: [null !== ow.lockedHintHighlight.icon && (0, QD.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, QD.jsx)(oD.e, {
                      itemName: ow.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), ow.lockedHintHighlight.name]
                }), ow.lockedHintHighlight.after]
              }), null === ow.lockedHintHighlight && (null !== (Fw = ow.lockedHint) && void 0 !== Fw ? Fw : ow.summary)]
            })]
          }), (0, QD.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: Dw.pages.map((ww => (0, QD.jsx)("span", {
              className: DD()("SkyblockBossPickerDot", {
                Current: ww.current,
                Locked: !ww.unlocked
              }),
              style: Wu(ww.colour)
            }, ww.difficulty)))
          }), (0, QD.jsx)(AD.r, {
            className: "SkyblockBossPickerFight",
            disabled: !ow.unlocked,
            onClick: uw.enter,
            children: jw("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function au(ww) {
      let {
        dungeon: Pw,
        select: Uw
      } = ww;
      return (0, QD.jsxs)(AD.g, {
        className: DD()("SkyblockDungeonCard", {
          Selected: Pw.selected
        }),
        onClick: () => {
          Uw(Pw.id)
        },
        children: [(0, QD.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, QD.jsx)("strong", {
            children: Pw.name
          }), (0, QD.jsx)("span", {
            children: Pw.beatenSummary
          })]
        }), (0, QD.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: Pw.difficulties.map((ww => (0, QD.jsxs)("span", {
            className: DD()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: ww.beaten
            }),
            style: Wu(ww.colour),
            title: ww.summary,
            children: [ww.beaten && (0, QD.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), ww.label]
          }, ww.difficulty)))
        })]
      })
    }

    function Au(ww) {
      let {
        controller: Pw
      } = ww;
      const Uw = (0, eD.m)(NP, Pw.getSnapshot()),
        {
          t: Fw
        } = (0, tD.F)(),
        Dw = dD();
      return Uw.enabled ? (0, QD.jsxs)(aD.e, {
        show: Uw.open,
        close: Pw.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [Uw.picker && (0, QD.jsx)(su, {
          picker: Uw.picker,
          controller: Pw
        }), !Uw.picker && (0, QD.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: Dw,
          onKeyDown: lD,
          children: [(0, QD.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, QD.jsxs)("div", {
              children: [(0, QD.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: Fw("skyblockGame:dungeons")
              }), (0, QD.jsx)("p", {
                children: Fw("skyblockGame:dungeonsIntro")
              })]
            }), (0, QD.jsx)(AD.l, {
              padIgnore: !0,
              onClick: Pw.dismiss
            })]
          }), (0, QD.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, QD.jsx)("div", {
              className: "SkyblockDungeonList",
              children: Uw.dungeons.map((ww => (0, QD.jsx)(au, {
                dungeon: ww,
                select: Pw.select
              }, ww.id)))
            }), Uw.detail && (0, QD.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, QD.jsx)("h3", {
                children: Uw.detail.name
              }), (0, QD.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: Uw.detail.difficulties.map((ww => (0, QD.jsxs)("li", {
                  className: DD()("SkyblockDungeonRecord", {
                    Beaten: ww.beaten
                  }),
                  children: [(0, QD.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: Wu(ww.colour),
                    children: [ww.beaten && (0, QD.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), ww.label]
                  }), (0, QD.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: ww.summary
                  })]
                }, ww.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function lu(ww) {
      let {
        collection: Pw,
        select: Uw
      } = ww;
      return (0, QD.jsxs)(AD.g, {
        className: DD()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: Pw.selected,
          Locked: Pw.locked
        }),
        ariaPressed: Pw.selected,
        onClick: () => {
          Uw(Pw.id)
        },
        children: [(0, QD.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, QD.jsx)(oD.e, {
            itemName: Pw.icon,
            amount: 0
          })
        }), (0, QD.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, QD.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, QD.jsx)("strong", {
              children: Pw.name
            }), (0, QD.jsx)("span", {
              children: Pw.tier
            })]
          }), (0, QD.jsx)(HD, {
            percent: Pw.percent,
            label: `${Pw.name}: ${Pw.progress}`
          }), (0, QD.jsx)("span", {
            className: "SkyblockSkillXp",
            children: Pw.progress
          })]
        })]
      })
    }

    function du(ww) {
      let {
        collection: Pw
      } = ww;
      const {
        t: Uw
      } = (0, tD.F)();
      return (0, QD.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, QD.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, QD.jsx)(oD.e, {
            itemName: Pw.icon,
            amount: 0
          })
        }), (0, QD.jsx)("h3", {
          children: Pw.name
        }), (0, QD.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: Pw.tier
        }), (0, QD.jsx)("p", {
          children: Pw.locked ? Uw("skyblockGame:collectionLocked") : Pw.count
        }), null !== Pw.nextReward && (0, QD.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, QD.jsx)("strong", {
            children: Uw("skyblockGame:collectionNextReward")
          }), (0, QD.jsx)("span", {
            children: Pw.nextReward
          })]
        }), (0, QD.jsx)(HD, {
          percent: Pw.percent,
          label: Pw.progress
        }), (0, QD.jsx)("p", {
          children: Pw.progress
        })]
      })
    }

    function Hu(ww) {
      let {
        controller: Pw
      } = ww;
      const Uw = (0, eD.m)(nU, Pw.getSnapshot()),
        {
          t: Fw
        } = (0, tD.F)(),
        Dw = dD();
      return Uw.enabled ? (0, QD.jsx)(aD.e, {
        show: Uw.open,
        close: Pw.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, QD.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: Dw,
          onKeyDown: lD,
          children: [(0, QD.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, QD.jsxs)("div", {
              children: [(0, QD.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: Fw("skyblockGame:collections")
              }), (0, QD.jsxs)("p", {
                children: [Fw("skyblockGame:collectionsIntro"), " ", Uw.tiersUnlocked]
              })]
            }), (0, QD.jsx)(AD.l, {
              padIgnore: !0,
              onClick: Pw.dismiss
            })]
          }), (0, QD.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: Uw.categories.map((ww => (0, QD.jsxs)(AD.g, {
              className: DD()("SkyblockCollectionCategory", {
                Selected: ww.selected
              }),
              ariaPressed: ww.selected,
              padTabSelected: ww.selected,
              onClick: () => {
                Pw.selectCategory(ww.id)
              },
              children: [(0, QD.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, QD.jsx)(oD.e, {
                  itemName: ww.icon,
                  amount: 0
                })
              }), (0, QD.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, QD.jsx)("strong", {
                  children: ww.label
                }), (0, QD.jsx)("span", {
                  children: ww.tiers
                })]
              })]
            }, ww.id)))
          }), (0, QD.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, QD.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: Uw.collections.map((ww => (0, QD.jsx)(lu, {
                collection: ww,
                select: Pw.select
              }, ww.id)))
            }), Uw.detail && (0, QD.jsx)(du, {
              collection: Uw.detail
            })]
          })]
        })
      }) : null
    }
    const qu = ["completed", "active", "available", "locked"],
      Mu = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function mu(ww) {
      let {
        controller: Pw
      } = ww;
      const Uw = (0, eD.m)(zU, Pw.getSnapshot()),
        {
          t: Fw
        } = (0, tD.F)(),
        Dw = dD();
      return Uw.enabled ? (0, QD.jsx)(aD.e, {
        show: Uw.open,
        close: Pw.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, QD.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: Dw,
          onKeyDown: lD,
          children: [(0, QD.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, QD.jsxs)("div", {
              children: [(0, QD.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: Fw("skyblockDevQuests:title")
              }), (0, QD.jsx)("p", {
                children: Fw("skyblockDevQuests:intro")
              })]
            }), (0, QD.jsx)(AD.l, {
              onClick: Pw.dismiss
            })]
          }), (0, QD.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [qu.map((ww => (0, QD.jsx)("span", {
              className: DD()("SkyblockQuestGraphLegendState", ww),
              children: Fw(`skyblockDevQuests:state_${ww}`)
            }, ww))), Mu.map((ww => (0, QD.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, QD.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, QD.jsx)("line", {
                  className: DD()("SkyblockQuestGraphEdge", ww),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), Fw(`skyblockDevQuests:edge_${ww}`)]
            }, ww)))]
          }), (0, QD.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, QD.jsxs)("div", {
              className: DD()("SkyblockQuestGraphCanvas", {
                Planning: Uw.planning
              }),
              style: {
                width: Uw.width,
                height: Uw.height
              },
              children: [(0, QD.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: Uw.width,
                height: Uw.height,
                "aria-hidden": "true",
                children: [(0, QD.jsx)("defs", {
                  children: (0, QD.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, QD.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), Uw.edges.map((ww => (0, QD.jsx)("path", {
                  className: DD()("SkyblockQuestGraphEdge", ww.kind, {
                    InPlan: ww.inPlan
                  }),
                  d: ww.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, ww.key)))]
              }), Uw.nodes.map((ww => (0, QD.jsxs)("button", {
                type: "button",
                className: DD()("SkyblockQuestGraphNode", ww.state, {
                  InPlan: ww.inPlan,
                  Hovered: ww.hovered
                }),
                style: {
                  left: ww.left,
                  top: ww.top,
                  width: 190,
                  height: 52
                },
                title: ww.id,
                onMouseEnter: () => {
                  Pw.hover(ww.id)
                },
                onMouseLeave: () => {
                  Pw.hover(null)
                },
                onFocus: () => {
                  Pw.hover(ww.id)
                },
                onBlur: () => {
                  Pw.hover(null)
                },
                onClick: () => {
                  Pw.jump(ww.id)
                },
                children: [(0, QD.jsx)("strong", {
                  children: ww.name
                }), (0, QD.jsx)("span", {
                  children: ww.detail
                })]
              }, ww.id)))]
            })
          })]
        })
      }) : null
    }
    const fu = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      Bu = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${TU}ms`,
        "--forge-duration": "2150ms"
      },
      zu = Array.from({
        length: 18
      }, ((ww, Pw) => ({
        "--ember-left": `${(4+92*(.618034*Pw%1)).toFixed(1)}%`,
        "--ember-size": 3 + Pw % 3 * 2 + "px",
        "--ember-drift": 14 * (Pw % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*Pw%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*Pw%8).toFixed(2)}s`
      })));

    function Yu(ww) {
      if (ww.style.removeProperty("--part-size"), null === ww.parentElement || "wrap" === getComputedStyle(ww.parentElement).flexWrap) return;
      const Pw = [...ww.children],
        Uw = getComputedStyle(ww),
        Fw = parseFloat(Uw.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        Dw = (ww.clientHeight - parseFloat(Uw.rowGap) * (Pw.length - 1)) / Pw.length,
        uw = Pw.map((ww => {
          const Pw = getComputedStyle(ww),
            Uw = ww.querySelector("h3"),
            uw = ww.querySelector(".SkyblockForgeParts");
          if (null === Uw || null === uw) return Fw;
          const jw = Dw - parseFloat(Pw.paddingTop) - parseFloat(Pw.paddingBottom) - Uw.offsetHeight - parseFloat(getComputedStyle(Uw).marginBottom),
            pw = parseFloat(getComputedStyle(uw).columnGap),
            ow = uw.children.length;
          let Lw = 0;
          for (let Fw = 1; Fw <= ow; Fw++) {
            const ww = Math.ceil(ow / Fw);
            Lw = Math.max(Lw, Math.min((uw.clientWidth - pw * (Fw - 1)) / Fw, (jw - pw * (ww - 1)) / ww))
          }
          return Lw
        }));
      ww.style.setProperty("--part-size", `${Math.floor(Math.max(Fw,Math.min(...uw)))}px`)
    }

    function Su(ww) {
      var Pw, Uw, Fw, Dw, uw;
      let {
        controller: jw
      } = ww;
      const pw = (0, eD.m)(bU, jw.getSnapshot()),
        {
          t: ow
        } = (0, tD.F)(),
        Lw = dD(),
        Kw = function() {
          const ww = (0, dw.useRef)(null),
            Pw = (0, dw.useRef)(null);
          return (0, dw.useLayoutEffect)((() => {
            null !== ww.current && Yu(ww.current)
          })), (0, dw.useCallback)((Uw => {
            var Fw;
            null === (Fw = Pw.current) || void 0 === Fw || Fw.disconnect(), Pw.current = null, ww.current = Uw, null !== Uw && (Pw.current = new ResizeObserver((() => {
              Yu(Uw)
            })), Pw.current.observe(Uw))
          }), [])
        }(),
        tw = function(ww) {
          const Pw = (0, dw.useRef)(null);
          return (0, dw.useLayoutEffect)((() => {
            const ww = Pw.current;
            if (null !== ww) {
              ww.style.removeProperty("font-size");
              for (let Pw = 1.7; Pw > 1.1 && ww.scrollWidth > ww.clientWidth; Pw -= .1) ww.style.fontSize = Pw - .1 + "rem"
            }
          }), [ww]), (0, dw.useCallback)((ww => {
            Pw.current = ww
          }), [])
        }(null === (Pw = pw.preview) || void 0 === Pw ? void 0 : Pw.name),
        Qw = (0, dw.useRef)(null),
        hw = (0, dw.useRef)({}),
        Ew = pw.forging,
        Zw = null !== (Uw = null === Ew || void 0 === Ew ? void 0 : Ew.preview.tier) && void 0 !== Uw ? Uw : 0,
        gw = null !== (Fw = null === Ew || void 0 === Ew ? void 0 : Ew.preview.named) && void 0 !== Fw && Fw,
        Ww = (0, dw.useMemo)((() => {
          return null === Ew ? null : {
            flames: (ww = Zw, Pw = gw, Array.from({
              length: 26 + 6 * ww + (Pw ? 20 : 0)
            }, ((ww, Pw) => {
              const Uw = Pw < 6,
                Fw = Math.random() * Math.PI * 2,
                Dw = Uw ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                uw = Math.cos(Fw) * Dw,
                jw = Math.sin(Fw) * Dw - 2 - 3 * Math.random(),
                pw = Math.random(),
                [ow, Lw, Kw] = Uw ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : pw < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : pw < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [pw < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": ow,
                "--x0": `${(.15*uw).toFixed(2)}rem`,
                "--y0": `${(.15*jw).toFixed(2)}rem`,
                "--x": `${uw.toFixed(2)}rem`,
                "--y": `${jw.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${Lw.toFixed(2)}rem`,
                "--duration": `${Math.round(Kw)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: rU(Zw, gw)
          };
          var ww, Pw
        }), [null === Ew || void 0 === Ew ? void 0 : Ew.id]);
      if (!pw.enabled) return null;
      const nw = pw.preview,
        sw = pw.arriving,
        aw = null !== sw && !sw.sameSword,
        Aw = null !== nw && (0, QD.jsx)(oD.e, {
          itemName: nw.baseSword,
          amount: 0,
          enchantmentTier: nw.enchantmentTier
        });
      return (0, QD.jsx)(aD.e, {
        show: pw.open,
        close: jw.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, QD.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: Lw,
          onKeyDown: lD,
          children: [(0, QD.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: zu.map(((ww, Pw) => (0, QD.jsx)("span", {
              style: ww
            }, Pw)))
          }), (0, QD.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, QD.jsxs)("div", {
              children: [(0, QD.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: ow("skyblockGame:forgeTitle")
              }), (0, QD.jsx)("p", {
                children: ow("skyblockGame:forgeIntro")
              })]
            }), (0, QD.jsx)(AD.l, {
              onClick: jw.dismiss
            })]
          }), (0, QD.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, QD.jsx)("div", {
              ref: Kw,
              className: DD()("SkyblockForgeSlots", {
                Locked: null !== Ew
              }),
              children: pw.slots.map((ww => (0, QD.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, QD.jsx)("h3", {
                  children: ww.label
                }), (0, QD.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: ww.parts.map((Pw => (0, QD.jsx)("button", {
                    type: "button",
                    className: DD()("SkyblockForgePart", {
                      Selected: Pw.selected,
                      Missing: Pw.placeholder
                    }),
                    disabled: Pw.placeholder,
                    title: Pw.placeholder ? ow("skyblockGame:forgePickParts") : Pw.itemName,
                    "aria-pressed": Pw.selected,
                    onClick: () => {
                      jw.select(ww.kind, Pw.material)
                    },
                    children: (0, QD.jsx)(oD.e, {
                      itemName: Pw.itemName,
                      amount: Pw.owned
                    })
                  }, Pw.material)))
                })]
              }, ww.kind)))
            }), (0, QD.jsxs)("div", {
              className: DD()("SkyblockForgeAnvil", {
                Named: null === nw || void 0 === nw ? void 0 : nw.named
              }),
              style: {
                "--tier": null === nw ? "transparent" : ew.tb[nw.enchantmentTier]
              },
              children: [(0, QD.jsxs)("div", {
                className: DD()("SkyblockForgeAltar", {
                  Forging: null !== Ew
                }),
                style: null === Ew ? void 0 : Bu,
                children: [(0, QD.jsxs)("div", {
                  className: DD()("SkyblockForgeMount", {
                    Arrive: null !== sw
                  }),
                  children: [null === nw && (0, QD.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, QD.jsx)(oD.e, {
                      itemName: pw.unformedSword,
                      amount: 0
                    })
                  }), null !== nw && (0, QD.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== nw && null === Ew && (0, QD.jsx)("div", {
                    ref: Qw,
                    className: "SkyblockForgeFloat",
                    children: (0, QD.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: Aw
                    })
                  }), null !== nw && (0, QD.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: VU.map(((ww, Pw) => (0, QD.jsx)("span", {
                      className: DD()({
                        Rune: "" !== ww.rune
                      }),
                      style: ww.style,
                      children: ww.rune
                    }, Pw)))
                  }), null !== Ew && null !== Ww && (0, QD.jsxs)(QD.Fragment, {
                    children: [(0, QD.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, QD.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: Ww.flames.map(((ww, Pw) => (0, QD.jsx)("span", {
                        style: ww
                      }, Pw)))
                    }), (0, QD.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: hw.current,
                      children: (0, QD.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: Aw
                      })
                    }), (0, QD.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, QD.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (Zw >= 4 || gw) && (0, QD.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, QD.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: Ww.sparks.map(((ww, Pw) => (0, QD.jsx)("span", {
                        style: ww
                      }, Pw)))
                    }), (0, QD.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, QD.jsx)("p", {
                  className: DD()("SkyblockForgeStatus", null === (Dw = pw.status) || void 0 === Dw ? void 0 : Dw.tone),
                  children: null === (uw = pw.status) || void 0 === uw ? void 0 : uw.text
                })]
              }), null === nw && (0, QD.jsx)("p", {
                className: DD()("SkyblockForgeName Waiting", {
                  ArriveText: aw
                }),
                children: ow(pw.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== nw && (0, QD.jsx)("h3", {
                ref: tw,
                className: DD()("SkyblockForgeName", {
                  ArriveText: aw
                }),
                title: nw.name,
                children: nw.name
              }), (null === nw || void 0 === nw ? void 0 : nw.named) && (0, QD.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: ow("skyblockGame:forgeSecret")
              }), (0, QD.jsxs)(AD.r, {
                className: "SkyblockForgeButton",
                disabled: !pw.canForge,
                title: null === nw ? void 0 : ow("skyblockGame:forgeCoalOwned", {
                  owned: String(pw.coalOwned)
                }),
                onClick: () => {
                  hw.current = function(ww) {
                    const Pw = null === ww ? "none" : getComputedStyle(ww).transform,
                      Uw = new DOMMatrixReadOnly("none" === Pw ? void 0 : Pw);
                    return {
                      "--settle-y": `${Uw.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(Uw.b,Uw.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(Qw.current), NU(), jw.forge(!(0, SP.d)())
                },
                children: [ow("skyblockGame:forgeButton"), null !== nw && (0, QD.jsxs)("span", {
                  className: DD()("SkyblockForgeCost", {
                    Short: nw.coalShort
                  }),
                  children: [(0, QD.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, QD.jsx)(oD.e, {
                      itemName: xU.c,
                      amount: 0
                    })
                  }), nw.coalCost]
                })]
              })]
            }), (0, QD.jsxs)("div", {
              className: DD()("SkyblockForgeDetails", {
                Named: null === nw || void 0 === nw ? void 0 : nw.named
              }),
              children: [(0, QD.jsx)("p", {
                className: DD()("SkyblockForgeLore", {
                  ArriveText: aw
                }),
                title: null === nw || void 0 === nw ? void 0 : nw.lore,
                children: null === nw || void 0 === nw ? void 0 : nw.lore
              }), (0, QD.jsxs)("dl", {
                className: DD()("SkyblockForgeStats", {
                  ArriveText: aw
                }),
                children: [null === nw && fu.map((ww => (0, QD.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, QD.jsx)("dt", {
                    children: ow(ww)
                  }), (0, QD.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, ww))), null === nw || void 0 === nw ? void 0 : nw.stats.map((ww => (0, QD.jsxs)("div", {
                  className: DD()("SkyblockForgeStat", {
                    Better: ww.better
                  }),
                  children: [(0, QD.jsx)("dt", {
                    children: ww.label
                  }), (0, QD.jsx)("dd", {
                    children: ww.value
                  })]
                }, ww.label)))]
              }), (0, QD.jsx)("ul", {
                className: DD()("SkyblockForgeEffects", {
                  ArriveText: aw
                }),
                children: null === nw || void 0 === nw ? void 0 : nw.effects.map((ww => (0, QD.jsx)("li", {
                  children: ww
                }, ww)))
              })]
            })]
          })]
        })
      })
    }
    var iu = Uw(66746);

    function ku(ww) {
      let {
        itemName: Pw,
        amount: Uw,
        owned: Fw
      } = ww;
      return (0, QD.jsxs)("span", {
        className: DD()("SmugglerPackPrice", {
          Short: Uw > Fw
        }),
        children: [(0, QD.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, QD.jsx)(oD.e, {
            itemName: Pw,
            amount: 0
          })
        }), (0, QD.jsx)("span", {
          children: (0, KD.h)(Uw)
        })]
      })
    }

    function xu(ww, Pw) {
      return Pw.justBought ? ww.justBought : Pw.soldOut ? ww.soldOut : ww.buy
    }

    function Gu(ww) {
      let {
        keys: Pw,
        deal: Uw,
        pending: Fw,
        boughtCount: Dw,
        onBuy: uw
      } = ww;
      const {
        t: jw
      } = (0, tD.F)(), pw = function(ww) {
        return ww.prices.every((ww => {
          let {
            amount: Pw,
            owned: Uw
          } = ww;
          return Pw <= Uw
        }))
      }(Uw);
      return (0, QD.jsxs)("div", {
        className: DD()("SmugglerPackPocket", {
          Bought: Uw.justBought,
          Unaffordable: !pw,
          SoldOut: Uw.soldOut && !Uw.justBought
        }),
        children: [(0, QD.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, QD.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, QD.jsx)(oD.e, {
            itemName: Uw.itemName,
            amount: 0,
            enchantmentTier: Uw.enchantmentTier
          }), Uw.amount > 1 && (0, QD.jsx)("span", {
            className: "SmugglerPackAmount",
            children: jw(Pw.amount, {
              amount: Uw.amount
            })
          })]
        }), (0, QD.jsx)("h3", {
          children: Uw.displayName
        }), (0, QD.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, QD.jsx)("div", {
            className: "SmugglerPackPrices",
            children: Uw.prices.map((ww => (0, QD.jsx)(ku, {
              ...ww
            }, ww.itemName)))
          }), (0, QD.jsx)(AD.g, {
            className: "SmugglerPackBuy",
            disabled: Uw.soldOut || !pw || Fw,
            onClick: () => {
              uw(Uw.slot)
            },
            children: jw(xu(Pw, Uw))
          })]
        })]
      }, Uw.justBought ? Dw : 0)
    }

    function vu(ww) {
      let {
        keys: Pw,
        open: Uw,
        onDismiss: Fw,
        wallet: Dw,
        deals: uw,
        rotatesAtMs: jw,
        status: pw,
        pending: ow,
        boughtCount: Lw,
        onBuy: Kw,
        panelRef: tw,
        onKeyDown: ew
      } = ww;
      const {
        t: Qw
      } = (0, tD.F)(), hw = (0, iu.e)(Pw, jw, Uw);
      return (0, QD.jsx)(aD.e, {
        show: Uw,
        close: Fw,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, QD.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: tw,
          onKeyDown: ew,
          children: [(0, QD.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, QD.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, QD.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, QD.jsxs)("div", {
              children: [(0, QD.jsx)("h2", {
                id: "smugglerPackTitle",
                children: Qw(Pw.title)
              }), (0, QD.jsx)("p", {
                children: Qw(Pw.intro)
              })]
            }), (0, QD.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, QD.jsx)("div", {
                className: "SmugglerPackWallet",
                children: Dw.map((ww => {
                  let {
                    itemName: Pw,
                    amount: Uw
                  } = ww;
                  return (0, QD.jsx)(ku, {
                    itemName: Pw,
                    amount: Uw,
                    owned: Uw
                  }, Pw)
                }))
              }), (0, QD.jsx)(AD.l, {
                onClick: Fw
              })]
            })]
          }), (0, QD.jsx)("div", {
            className: "SmugglerPackPockets",
            children: uw.map((ww => (0, QD.jsx)(Gu, {
              keys: Pw,
              deal: ww,
              pending: ow,
              boughtCount: Lw,
              onBuy: Kw
            }, ww.slot)))
          }), (0, QD.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, QD.jsx)("span", {
              className: "SmugglerPackRotates",
              children: hw
            }), null !== pw && (0, QD.jsx)("span", {
              className: DD()("SmugglerPackStatus", pw.tone),
              children: pw.text
            })]
          })]
        })
      })
    }
    const Cu = "Doom Rivet",
      yu = "Doom Crest",
      Ru = {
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

    function Ou(ww) {
      let {
        controller: Pw
      } = ww;
      const Uw = (0, eD.m)(UF, Pw.getSnapshot()),
        Fw = dD();
      return Uw.enabled ? (0, QD.jsx)(vu, {
        keys: Ru,
        open: Uw.open,
        onDismiss: Pw.dismiss,
        wallet: [{
          itemName: Cu,
          amount: Uw.rivetsOwned
        }, {
          itemName: yu,
          amount: Uw.crestsOwned
        }],
        deals: Uw.deals.map((ww => ({
          ...ww,
          prices: [{
            itemName: Cu,
            amount: ww.rivets,
            owned: Uw.rivetsOwned
          }, {
            itemName: yu,
            amount: ww.crests,
            owned: Uw.crestsOwned
          }].filter((ww => {
            let {
              amount: Pw
            } = ww;
            return Pw > 0
          }))
        }))),
        rotatesAtMs: Uw.rotatesAtMs,
        status: Uw.status,
        pending: Uw.pending,
        boughtCount: Uw.boughtCount,
        onBuy: Pw.buy,
        panelRef: Fw,
        onKeyDown: lD
      }) : null
    }

    function cu(ww) {
      let {
        phase: Pw,
        className: Uw
      } = ww;
      return (0, QD.jsx)("span", {
        className: DD()("SkyblockMoon", `Moon-${Pw}`, Uw),
        "aria-hidden": "true"
      })
    }

    function Tu(ww) {
      let {
        controller: Pw
      } = ww;
      const Uw = (0, eD.m)(uF, Pw.getSnapshot()),
        {
          t: Fw
        } = (0, tD.F)();
      return Uw.enabled ? (0, QD.jsx)(jD.f, {
        placement: "statBars",
        children: (0, QD.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: DD()("SkyblockPassageChip", Uw.open && "Open"),
          "aria-label": Fw("skyblockGame:passageChipLabel", {
            phase: Uw.phaseName
          }),
          title: Fw("skyblockGame:passageChipLabel", {
            phase: Uw.phaseName
          }),
          onMouseDown: ww => {
            ww.preventDefault()
          },
          onClick: Pw.toggle,
          children: (0, QD.jsx)(cu, {
            phase: Uw.phase
          }, Uw.phase)
        })
      }) : null
    }

    function Ju(ww) {
      let {
        fish: Pw
      } = ww;
      return (0, QD.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, QD.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, QD.jsx)(oD.e, {
            itemName: Pw.itemName,
            amount: 0
          })
        }), (0, QD.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, QD.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: Pw.displayName
          }), (0, QD.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: Pw.where
          })]
        })]
      })
    }

    function Vu(ww) {
      let {
        controller: Pw
      } = ww;
      const Uw = (0, eD.m)(uF, Pw.getSnapshot()),
        {
          t: Fw
        } = (0, tD.F)(),
        Dw = dD();
      return Uw.enabled ? (0, QD.jsx)(aD.e, {
        show: Uw.open,
        close: Pw.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, QD.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: Dw,
          onKeyDown: lD,
          children: [(0, QD.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, QD.jsx)(cu, {
              phase: Uw.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, QD.jsxs)("div", {
              children: [(0, QD.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: Fw("skyblockGame:passageTitle")
              }), (0, QD.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: Uw.phaseName
              })]
            }), (0, QD.jsx)(AD.l, {
              padIgnore: !0,
              onClick: Pw.dismiss
            })]
          }), (0, QD.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: Fw("skyblockGame:passageIntro")
          }), (0, QD.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, QD.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, QD.jsx)("h3", {
                children: Fw("skyblockGame:passageVisiting")
              }), (0, QD.jsx)("ul", {
                className: "SkyblockPassageList",
                children: Uw.visitors.map((ww => (0, QD.jsx)(Ju, {
                  fish: ww
                }, ww.itemName)))
              })]
            }), (0, QD.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== Uw.resting && (0, QD.jsxs)(QD.Fragment, {
                children: [(0, QD.jsx)("h3", {
                  children: Fw("skyblockGame:passageResting")
                }), (0, QD.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, QD.jsx)(Ju, {
                    fish: Uw.resting
                  })
                })]
              }), (0, QD.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, QD.jsx)(cu, {
                  phase: Uw.nextPhase
                }), (0, QD.jsx)("span", {
                  children: Uw.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function ru() {
      return (0, QD.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((ww => (0, QD.jsx)("i", {
          style: {
            "--sparkle-index": ww
          }
        }, ww)))
      })
    }

    function Iu(ww) {
      var Pw;
      let {
        charm: Uw,
        view: Fw,
        controller: Dw
      } = ww;
      const {
        t: uw
      } = (0, tD.F)(), jw = Fw.shop, pw = (null === (Pw = Fw.sparkle) || void 0 === Pw ? void 0 : Pw.id) === Uw.id;
      return (0, QD.jsxs)("li", {
        className: DD()("SkyblockLampLightCharm", Uw.owned && "Owned", Uw.socketed && "Socketed"),
        children: [pw && (0, QD.jsx)(ru, {}, Fw.sparkle.count), (0, QD.jsx)("h4", {
          children: Uw.name
        }), (0, QD.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: Uw.effect
        }), (0, QD.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: Uw.lines.map((ww => (0, QD.jsxs)("li", {
            className: DD()("SkyblockLampLightOddsLine", "better" === ww.tone ? "Better" : "worse" === ww.tone ? "Worse" : "Same"),
            children: [(0, QD.jsx)("span", {
              className: "Before",
              children: ww.before
            }), (0, QD.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, QD.jsx)("span", {
              className: "After",
              children: ww.after
            })]
          }, ww.label)))
        }), (0, QD.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: Uw.owned ? Uw.socketed ? (0, QD.jsxs)(QD.Fragment, {
            children: [(0, QD.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: uw("skyblockGame:lampLightSocketed")
            }), (0, QD.jsx)(AD.W, {
              disabled: !Fw.canCommand,
              ariaLabel: uw("skyblockGame:lampLightRemoveLabel", {
                charm: Uw.name
              }),
              onClick: () => {
                Dw.socket(null)
              },
              children: uw("skyblockGame:lampLightRemove")
            })]
          }) : (0, QD.jsx)(AD.g, {
            disabled: !Fw.canCommand || !jw.heldRod,
            ariaLabel: uw("skyblockGame:lampLightSocketLabel", {
              charm: Uw.name
            }),
            onClick: () => {
              Dw.socket(Uw.id)
            },
            children: uw("skyblockGame:lampLightSocket")
          }) : (0, QD.jsx)(AD.g, {
            disabled: !Fw.canCommand || !Uw.affordable,
            ariaLabel: uw("skyblockGame:lampLightBuyLabel", {
              item: Uw.name,
              cost: Uw.cost
            }),
            onClick: () => {
              Dw.buy(Uw.id)
            },
            children: Uw.cost
          })
        })]
      })
    }

    function Xu(ww) {
      var Pw;
      let {
        tint: Uw,
        view: Fw,
        controller: Dw
      } = ww;
      const {
        t: uw
      } = (0, tD.F)();
      return (0, QD.jsxs)("li", {
        className: DD()("SkyblockLampLightTint", Uw.wearing && "Wearing"),
        style: {
          "--tint-colour": Uw.colour
        },
        children: [(null === (Pw = Fw.sparkle) || void 0 === Pw ? void 0 : Pw.id) === Uw.id && (0, QD.jsx)(ru, {}, Fw.sparkle.count), (0, QD.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, QD.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: Uw.name
        }), Uw.wearing ? (0, QD.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: uw("skyblockGame:lampLightWearing")
        }) : (0, QD.jsx)(AD.g, {
          disabled: !Fw.canCommand || !Uw.owned && !Uw.affordable,
          ariaLabel: Uw.owned ? uw("skyblockGame:lampLightWearLabel", {
            tint: Uw.name
          }) : uw("skyblockGame:lampLightBuyLabel", {
            item: Uw.name,
            cost: Uw.cost
          }),
          onClick: () => {
            Uw.owned ? Dw.wearTint(Uw.id) : Dw.buy(Uw.id)
          },
          children: Uw.owned ? uw("skyblockGame:lampLightWear") : Uw.cost
        })]
      })
    }

    function Nu(ww) {
      let {
        controller: Pw
      } = ww;
      const Uw = (0, eD.m)(WF, Pw.getSnapshot()),
        {
          t: Fw
        } = (0, tD.F)(),
        Dw = Uw.shop;
      return (0, QD.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, QD.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, QD.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: Uw.balance
          }), (0, QD.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": Uw.releasing,
            className: DD()("SkyblockLampLightSwitch", Uw.releasing && "On"),
            disabled: Uw.releasing ? "ready" !== Uw.status : !Uw.canCommand,
            onClick: () => {
              Pw.setRelease(!Uw.releasing)
            },
            children: [(0, QD.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, QD.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), Fw("skyblockGame:lampLightRelease")]
          }), (0, QD.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: Fw("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== Uw.notice && (0, QD.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: Uw.notice
        }), null !== Dw && (0, QD.jsxs)(QD.Fragment, {
          children: [(0, QD.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, QD.jsx)("h3", {
              children: Fw("skyblockGame:lampLightCharms")
            }), (0, QD.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: Dw.oddsFor
            }), (0, QD.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((ww => (0, QD.jsx)("button", {
                type: "button",
                "aria-pressed": Uw.situation === ww,
                className: DD()("SkyblockLampLightSituation", Uw.situation === ww && "Selected"),
                onClick: () => {
                  Pw.setSituation(ww)
                },
                children: Fw("open" === ww ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, ww)))
            })]
          }), !Dw.heldRod && (0, QD.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: Fw("skyblockGame:lampLightHoldRod")
          }), (0, QD.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: Dw.charms.map((ww => (0, QD.jsx)(Iu, {
              charm: ww,
              view: Uw,
              controller: Pw
            }, ww.id)))
          }), (0, QD.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, QD.jsx)("h3", {
              children: Fw("skyblockGame:lampLightTints")
            })
          }), (0, QD.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, QD.jsxs)("li", {
              className: DD()("SkyblockLampLightTint", "Islands", Dw.wearingIslandColours && "Wearing"),
              children: [(0, QD.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, QD.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: Fw("skyblockGame:lampLightIslandColours")
              }), Dw.wearingIslandColours ? (0, QD.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: Fw("skyblockGame:lampLightWearing")
              }) : (0, QD.jsx)(AD.g, {
                disabled: !Uw.canCommand,
                ariaLabel: Fw("skyblockGame:lampLightWearLabel", {
                  tint: Fw("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  Pw.wearTint(null)
                },
                children: Fw("skyblockGame:lampLightWear")
              })]
            }), Dw.tints.map((ww => (0, QD.jsx)(Xu, {
              tint: ww,
              view: Uw,
              controller: Pw
            }, ww.id)))]
          })]
        })]
      })
    }

    function bu(ww) {
      let {
        controller: Pw
      } = ww;
      const Uw = (0, eD.m)(WF, Pw.getSnapshot()),
        {
          t: Fw
        } = (0, tD.F)();
      return Uw.releasing ? (0, QD.jsx)(jD.f, {
        children: (0, QD.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            Pw.setRelease(!1)
          },
          children: [(0, QD.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, QD.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [Fw("skyblockGame:lampLightReleasing"), " \xb7 ", Uw.balance]
          }), (0, QD.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: Fw("skyblockGame:lampLightKeepCatches")
          }), null !== Uw.gained && (0, QD.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: Uw.gained.text
          }, Uw.gained.count)]
        })
      }) : null
    }

    function wj(ww) {
      let {
        island: Pw,
        view: Uw,
        aim: Fw
      } = ww;
      const {
        t: Dw
      } = (0, tD.F)(), uw = Pw.featuredFish;
      return (0, QD.jsxs)("li", {
        className: DD()("SkyblockKeepersChairIsland", `Island-${Pw.id}`, Pw.favoured && "Aimed", !Pw.relit && "Dark"),
        children: [(0, QD.jsx)("h3", {
          children: Pw.name
        }), Pw.relit && null !== uw ? (0, QD.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, QD.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: Dw("skyblockGame:keepersChairTideNotice")
          }), (0, QD.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, QD.jsx)(oD.e, {
              itemName: uw.itemName,
              amount: 0
            })
          }), (0, QD.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: uw.displayName
          })]
        }) : (0, QD.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, QD.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: Dw("skyblockGame:keepersChairDark")
          })
        }), Pw.relit && (Pw.favoured ? (0, QD.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: Dw("skyblockGame:keepersChairAimed")
        }) : (0, QD.jsx)(AD.g, {
          className: "SkyblockKeepersChairAim",
          disabled: !Uw.canAim,
          ariaLabel: Dw("skyblockGame:keepersChairAimLabel", {
            island: Pw.name
          }),
          onClick: () => {
            Fw(Pw.id)
          },
          children: Dw("skyblockGame:keepersChairAim")
        }))]
      }, Pw.favoured ? Uw.aimedCount : 0)
    }

    function Pj(ww) {
      let {
        controller: Pw,
        lampLight: Uw
      } = ww;
      const Fw = (0, eD.m)(KF, Pw.getSnapshot()),
        Dw = (0, eD.m)(WF, Uw.getSnapshot()),
        [uw, jw] = (0, dw.useState)("lamp"),
        {
          t: pw
        } = (0, tD.F)(),
        ow = dD();
      if (!Fw.enabled) return null;
      const Lw = "light" === uw && Dw.enabled;
      return (0, QD.jsx)(aD.e, {
        show: Fw.open,
        close: Pw.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, QD.jsxs)("section", {
          className: DD()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", Lw && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: ow,
          onKeyDown: lD,
          children: [(0, QD.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, QD.jsxs)("div", {
              children: [(0, QD.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: pw("skyblockGame:keepersChairTitle")
              }), (0, QD.jsx)("p", {
                children: pw(Lw ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, QD.jsx)(AD.l, {
              padIgnore: !0,
              ariaLabel: pw("skyblockGame:keepersChairClose"),
              onClick: Pw.dismiss
            })]
          }), Dw.enabled && (0, QD.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((ww => (0, QD.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === ww === Lw,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === ww === Lw ? "true" : void 0,
              className: DD()("SkyblockKeepersChairTab", "light" === ww === Lw && "Selected"),
              onClick: () => {
                jw(ww)
              },
              children: [pw("lamp" === ww ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === ww && (0, QD.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: Dw.balance
              })]
            }, ww)))
          }), Lw ? (0, QD.jsx)(Nu, {
            controller: Uw
          }) : (0, QD.jsx)(Uj, {
            view: Fw,
            controller: Pw
          })]
        })
      })
    }

    function Uj(ww) {
      let {
        view: Pw,
        controller: Uw
      } = ww;
      const {
        t: Fw
      } = (0, tD.F)();
      return (0, QD.jsxs)(QD.Fragment, {
        children: [(0, QD.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: Pw.islands.map((ww => (0, QD.jsx)(wj, {
            island: ww,
            view: Pw,
            aim: Uw.aim
          }, ww.id)))
        }), null !== Pw.almanac && (0, QD.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, QD.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: Fw("skyblockGame:passageTitle")
          }), (0, QD.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, QD.jsx)(cu, {
              phase: Pw.almanac.phase
            }), Pw.almanac.phaseName]
          }), (0, QD.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, QD.jsx)(cu, {
              phase: Pw.almanac.nextPhase
            }), Pw.almanac.next]
          })]
        }), (0, QD.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, QD.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: Fw("skyblockGame:keepersChairFavour")
          }), Pw.aimed && (0, QD.jsx)(AD.W, {
            className: "SkyblockKeepersChairRest",
            disabled: !Pw.canAim,
            onClick: () => {
              Uw.aim(null)
            },
            children: Fw("skyblockGame:keepersChairRest")
          })]
        }), null !== Pw.status && (0, QD.jsx)("p", {
          className: DD()("SkyblockKeepersChairStatus", "refused" === Pw.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: Pw.status.text
        })]
      })
    }

    function Fj(ww) {
      let {
        controller: Pw
      } = ww;
      const {
        t: Uw
      } = (0, tD.F)(), Fw = (0, eD.m)(eF, Pw.getSnapshot());
      if (!Fw.enabled) return null;
      const Dw = Fw.freshCount > 0 ? Uw("skyblockGame:reachLogOpenNews", {
        count: Fw.freshCount
      }) : Uw("skyblockGame:reachLogOpen");
      return (0, QD.jsx)(jD.f, {
        placement: "statBars",
        children: (0, QD.jsxs)("button", {
          type: "button",
          className: DD()("SkyblockReachLogButton", Fw.freshCount > 0 && "HasNews", Fw.pending && "Pending"),
          "aria-label": Dw,
          title: Dw,
          onClick: Pw.ask,
          children: [Fw.news && (0, QD.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${Fw.newsToken}`), (0, QD.jsx)("span", {
            className: DD()("SkyblockReachLogIcon", Fw.news && "Jump"),
            "aria-hidden": "true",
            children: (0, QD.jsx)(oD.e, {
              itemName: hF,
              amount: 0
            })
          }, `icon:${Fw.newsToken}`), Fw.freshCount > 0 && (0, QD.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: Fw.freshCount
          })]
        })
      })
    }

    function Dj(ww) {
      let {
        gift: Pw
      } = ww;
      return (0, QD.jsx)("li", {
        className: DD()("SkyblockRegularsGift", Pw.given && "Given"),
        children: Pw.text
      })
    }

    function uj(ww) {
      let {
        regular: Pw
      } = ww;
      const {
        t: Uw
      } = (0, tD.F)();
      return (0, QD.jsxs)("li", {
        className: DD()("SkyblockRegularsCard", Pw.tagged ? "Tagged" : "Untagged", Pw.resting && "Resting"),
        children: [(0, QD.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, QD.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: Pw.fishName,
            children: (0, QD.jsx)(oD.e, {
              itemName: Pw.itemName,
              amount: 0
            })
          }), (0, QD.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, QD.jsx)("h3", {
              children: Pw.name
            }), (0, QD.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: Pw.fishName
            })]
          })]
        }), (0, QD.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: Pw.line
        }), (0, QD.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, QD.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: Pw.size
          }), Pw.tagged && (0, QD.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: Pw.resting ? Uw("skyblockGame:regularsResting") : Pw.meetings
          })]
        }), (0, QD.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: Pw.chance
        }), (0, QD.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: Pw.gifts.map((ww => (0, QD.jsx)(Dj, {
            gift: ww
          }, ww.text)))
        }), Pw.history.length > 0 && (0, QD.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: Pw.history.map(((ww, Pw) => (0, QD.jsx)("li", {
            children: ww
          }, Pw)))
        })]
      })
    }

    function jj(ww) {
      let {
        controller: Pw,
        island: Uw
      } = ww;
      const {
        t: Fw
      } = (0, tD.F)(), Dw = (0, eD.m)(xF, Pw.getSnapshot()), uw = Dw.islands.find((ww => ww.id === Uw));
      if (!Dw.enabled || void 0 === uw) return null;
      const jw = Fw("skyblockGame:regularsOpen");
      return (0, QD.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": jw,
        title: jw,
        onClick: () => {
          Pw.openIsland(Uw)
        },
        children: [(0, QD.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: Fw("skyblockGame:regularsTitle")
        }), uw.regulars.map((ww => (0, QD.jsx)("span", {
          className: DD()("SkyblockRegularsStripIcon", ww.tagged && "Tagged"),
          title: ww.name,
          children: (0, QD.jsx)(oD.e, {
            itemName: ww.itemName,
            amount: 0
          })
        }, ww.id)))]
      })
    }

    function pj(ww) {
      var Pw;
      let {
        controller: Uw
      } = ww;
      const Fw = (0, eD.m)(xF, Uw.getSnapshot()),
        {
          t: Dw
        } = (0, tD.F)(),
        uw = dD();
      if (!Fw.enabled) return null;
      const jw = null !== (Pw = Fw.islands.find((ww => ww.id === Fw.selected))) && void 0 !== Pw ? Pw : null;
      return (0, QD.jsx)(aD.e, {
        show: Fw.open,
        close: Uw.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, QD.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: uw,
          onKeyDown: lD,
          children: [(0, QD.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, QD.jsxs)("div", {
              children: [(0, QD.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: Dw("skyblockGame:regularsTitle")
              }), (0, QD.jsx)("p", {
                children: Dw("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, QD.jsx)(AD.l, {
              padIgnore: !0,
              onClick: Uw.dismiss
            })]
          }), (0, QD.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: Fw.islands.map((ww => {
              const Pw = ww.id === Fw.selected;
              return (0, QD.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": Pw,
                "data-pad-tab": !0,
                "data-pad-selected": Pw ? "true" : void 0,
                className: DD()("SkyblockReachLogTab", `Island-${ww.id}`, Pw && "Selected", ww.charm.given && "GoldPage"),
                onClick: () => {
                  Uw.selectIsland(ww.id)
                },
                children: (0, QD.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: ww.name
                })
              }, ww.id)
            }))
          }), (0, QD.jsxs)("div", {
            className: DD()("SkyblockRegularsPage", null !== jw && `Island-${jw.id}`),
            role: "tabpanel",
            children: [(0, QD.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: Dw("skyblockGame:regularsHow")
            }), null !== jw && (0, QD.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: jw.regulars.map((ww => (0, QD.jsx)(uj, {
                regular: ww
              }, ww.id)))
            })]
          }), null !== jw && (0, QD.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, QD.jsx)("span", {
              className: DD()("SkyblockRegularsCharm", jw.charm.given && "Given"),
              children: jw.charm.text
            })
          })]
        })
      })
    }
    const oj = [{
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
      Lj = Array.from({
        length: 6
      }, ((ww, Pw) => ({
        "--x": `${(88*(.618034*Pw%1)).toFixed(1)}%`,
        "--y": `${(10+37*Pw%70).toFixed(1)}%`,
        "--size": 7 + Pw % 3 * 3 + "rem",
        "--drift-x": 3 * (Pw % 3 - 1) + "rem",
        "--drift-y": 2 * (Pw % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + Pw % 4 * 3 + "s",
        "--delay": 2.5 * -Pw + "s"
      }))),
      Kj = Array.from({
        length: 14
      }, ((ww, Pw) => ({
        "--left": `${(3+94*((.618034*Pw+.3)%1)).toFixed(1)}%`,
        "--size": 4 + Pw % 4 * 2 + "px",
        "--sway": Pw % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*Pw%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*Pw%12).toFixed(2)}s`
      }))),
      tj = (0, dw.memo)((function(ww) {
        let {
          island: Pw
        } = ww;
        return (0, QD.jsxs)("div", {
          className: DD()("SkyblockReachLogDepths", null !== Pw && `Island-${Pw}`),
          "aria-hidden": "true",
          children: [oj.map(((ww, Pw) => (0, QD.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: ww
          }, `shaft${Pw}`))), Lj.map(((ww, Pw) => (0, QD.jsx)("span", {
            className: DD()("SkyblockReachLogMote", Pw % 2 === 1 && "Violet"),
            style: ww
          }, `mote${Pw}`))), Kj.map(((ww, Pw) => (0, QD.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: ww
          }, `bubble${Pw}`)))]
        })
      })),
      ej = 100;

    function Qj(ww) {
      let {
        view: Pw
      } = ww;
      const {
        t: Uw
      } = (0, tD.F)();
      if (null === Pw || 0 === Pw.total) return null;
      const Fw = ej * Pw.aspect,
        Dw = Uw("skyblockGame:hiddenWatersCount", {
          found: Pw.found,
          total: Pw.total
        });
      return (0, QD.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${Uw("skyblockGame:hiddenWatersTitle")}: ${Dw}`,
        children: [(0, QD.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${Fw}`,
          "aria-hidden": "true",
          children: [Pw.islands.map(((ww, Pw) => (0, QD.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (ww.left + ww.width / 2) * ej,
            cy: (ww.top + ww.height / 2) * Fw,
            rx: ww.width / 2 * ej,
            ry: ww.height / 2 * Fw
          }, Pw))), Pw.pins.map(((ww, Pw) => (0, QD.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: ww.left * ej,
            cy: ww.top * Fw,
            r: 13
          }, Pw)))]
        }), (0, QD.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, QD.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: Uw("skyblockGame:hiddenWatersTitle")
          }), (0, QD.jsx)("span", {
            className: Pw.found === Pw.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: Dw
          })]
        })]
      })
    }

    function hj(ww) {
      let {
        view: Pw,
        island: Uw
      } = ww;
      const {
        t: Fw
      } = (0, tD.F)(), Dw = null === Pw || void 0 === Pw ? void 0 : Pw.glimpses.get(Uw);
      return void 0 === Dw || 0 === Dw.length ? null : (0, QD.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, QD.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: Fw("skyblockGame:hiddenWatersGlimpsed")
        }), (0, QD.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: Dw.map((ww => (0, QD.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, QD.jsx)(oD.e, {
              itemName: ww,
              amount: 0
            })
          }, ww)))
        })]
      })
    }
    const Ej = ["Bronze", "Silver", "Gold"],
      Zj = [{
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
      gj = Zj.slice(0, 2);

    function Wj(ww) {
      return ww ? Zj : gj
    }

    function nj(ww) {
      let {
        fish: Pw,
        letGoShown: Uw
      } = ww;
      const {
        t: Fw
      } = (0, tD.F)();
      return (0, QD.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [Ej.map(((ww, Uw) => {
          const Dw = Uw < Pw.marks;
          return (0, QD.jsx)("span", {
            className: DD()("SkyblockReachLogPip", ww, Dw && "Earned", Dw && Pw.fresh && Uw === Pw.marks - 1 && "Newest"),
            title: Fw(QF[Uw])
          }, ww)
        })), (0, QD.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), Wj(Uw).map(((ww, Uw) => (0, QD.jsx)("span", {
          className: DD()("SkyblockReachLogRibbon", ww.className, !0 === Pw.ribbons[Uw] && "Earned"),
          title: Fw(ww.titleKey)
        }, ww.className)))]
      })
    }

    function sj(ww) {
      let {
        letGoShown: Pw,
        haloShown: Uw
      } = ww;
      const {
        t: Fw
      } = (0, tD.F)();
      return (0, QD.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, QD.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Fw("skyblockGame:reachLogMarks"),
          children: [(0, QD.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), Fw("skyblockGame:reachLogLegendMarks")]
        }), Wj(Pw).map((ww => (0, QD.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Fw(ww.titleKey),
          children: [(0, QD.jsx)("span", {
            className: DD()("SkyblockReachLogRibbon", ww.className, "Earned")
          }), Fw(ww.legendKey)]
        }, ww.className))), (0, QD.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Fw("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, QD.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), Fw("skyblockGame:reachLogLegendGlimmer")]
        }), Uw && (0, QD.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Fw("skyblockGame:reachLogHaloTitle"),
          children: [(0, QD.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), Fw("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function aj(ww) {
      let {
        returner: Pw
      } = ww;
      return (0, QD.jsxs)("div", {
        className: DD()("SkyblockReachLogReturner", Pw.back && "Back"),
        children: [(0, QD.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, QD.jsx)(oD.e, {
            itemName: Pw.itemName,
            amount: 0
          })
        }), (0, QD.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: Pw.line
        })]
      })
    }

    function Aj(ww) {
      let {
        fish: Pw,
        letGoShown: Uw
      } = ww;
      const {
        t: Fw
      } = (0, tD.F)();
      return (0, QD.jsxs)("li", {
        className: DD()("SkyblockReachLogCard", Pw.caught ? "Caught" : "Unknown", Pw.marks >= 3 && "GoldCard", Pw.fresh && "Fresh", Pw.visitor && "Visitor"),
        children: [Pw.visitor && (0, QD.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: Fw("skyblockGame:reachLogVisitor")
        }), Pw.fresh && Array.from({
          length: 4
        }, ((ww, Pw) => (0, QD.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, Pw))), (0, QD.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [Pw.halo && (0, QD.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: Fw("skyblockGame:reachLogHaloTitle")
          }), (0, QD.jsx)(oD.e, {
            itemName: Pw.itemName,
            amount: 0
          }), Pw.glimmer && (0, QD.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: Fw("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, QD.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: Pw.name
        }), (0, QD.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: Pw.chance
        }), (0, QD.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: Pw.best
        }), (0, QD.jsx)(nj, {
          fish: Pw,
          letGoShown: Uw
        })]
      })
    }

    function lj(ww) {
      let {
        page: Pw,
        letGoShown: Uw,
        hiddenWaters: Fw
      } = ww;
      const {
        t: Dw
      } = (0, tD.F)();
      return Pw.awake ? (0, QD.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: Pw.fish.map((ww => (0, QD.jsx)(Aj, {
          fish: ww,
          letGoShown: Uw
        }, ww.itemName)))
      }) : (0, QD.jsxs)(QD.Fragment, {
        children: [(0, QD.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: Dw("skyblockGame:reachLogAsleep")
        }), (0, QD.jsx)(hj, {
          view: Fw,
          island: Pw.id
        })]
      })
    }

    function dj(ww) {
      var Pw, Uw;
      let {
        controller: Fw,
        regulars: Dw,
        hiddenWaters: uw
      } = ww;
      const jw = (0, eD.m)(eF, Fw.getSnapshot()),
        pw = function(ww) {
          return (0, eD.m)(RF, ww.getSnapshot())
        }(uw),
        ow = (0, eD.m)(xF, Dw.getSnapshot()),
        {
          t: Lw
        } = (0, tD.F)(),
        Kw = dD();
      if (!jw.enabled) return null;
      const tw = null !== (Pw = jw.pages.find((ww => ww.id === jw.selected))) && void 0 !== Pw ? Pw : null;
      return (0, QD.jsx)(aD.e, {
        show: jw.open,
        close: Fw.dismiss,
        togglePointerLock: !1,
        className: DD()("SkyblockSkillsOverlay", ow.open && "SkyblockReachLogUnderLedger"),
        children: (0, QD.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: Kw,
          onKeyDown: lD,
          children: [(0, QD.jsx)(tj, {
            island: null !== (Uw = null === tw || void 0 === tw ? void 0 : tw.id) && void 0 !== Uw ? Uw : null
          }), (0, QD.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, QD.jsxs)("div", {
              children: [(0, QD.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: Lw("skyblockGame:reachLogTitle")
              }), (0, QD.jsx)("p", {
                children: Lw("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, QD.jsx)(Qj, {
              view: pw
            }), (0, QD.jsx)(AD.l, {
              padIgnore: !0,
              onClick: Fw.dismiss
            })]
          }), (0, QD.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: jw.pages.map((ww => {
              const Pw = ww.id === jw.selected,
                Uw = ww.fish.some((ww => ww.fresh));
              return (0, QD.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": Pw,
                "data-pad-tab": !0,
                "data-pad-selected": Pw ? "true" : void 0,
                className: DD()("SkyblockReachLogTab", `Island-${ww.id}`, Pw && "Selected", !ww.awake && "Asleep", ww.gold && "GoldPage", Uw && "HasNews"),
                onClick: () => {
                  Fw.selectPage(ww.id)
                },
                children: [(0, QD.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: ww.name
                }), ww.awake && (0, QD.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: Lw("skyblockGame:reachLogCaughtCount", {
                    caught: ww.caught,
                    total: ww.total
                  })
                })]
              }, ww.id)
            }))
          }), (0, QD.jsxs)("div", {
            className: DD()("SkyblockReachLogPage", null !== tw && `Island-${tw.id}`),
            role: "tabpanel",
            children: [null !== tw && (0, QD.jsx)(lj, {
              page: tw,
              letGoShown: jw.letGoShown,
              hiddenWaters: pw
            }), !0 === (null === tw || void 0 === tw ? void 0 : tw.awake) && null !== tw.returner && (0, QD.jsx)(aj, {
              returner: tw.returner
            }), !0 === (null === tw || void 0 === tw ? void 0 : tw.awake) && (0, QD.jsx)(jj, {
              controller: Dw,
              island: tw.id
            })]
          }), (0, QD.jsx)("footer", {
            className: DD()("SkyblockReachLogFooter", null !== tw && `Island-${tw.id}`, !0 === (null === tw || void 0 === tw ? void 0 : tw.gold) && "GoldPage"),
            children: !0 === (null === tw || void 0 === tw ? void 0 : tw.gold) ? (0, QD.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: Lw("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, QD.jsxs)(QD.Fragment, {
              children: [(0, QD.jsx)(sj, {
                letGoShown: jw.letGoShown,
                haloShown: !0 === (null === tw || void 0 === tw ? void 0 : tw.fish.some((ww => ww.halo)))
              }), (0, QD.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: Lw("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var Hj = Uw(7824);

    function qj(ww) {
      let {
        conversation: Pw,
        completedLabel: Uw
      } = ww;
      return (0, QD.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, QD.jsxs)("header", {
          children: [(0, QD.jsx)("h3", {
            children: Pw.questName
          }), Pw.completed && (0, QD.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: Uw
          })]
        }), Pw.lines.map((ww => (0, QD.jsx)(Hj.e, {
          display: ww.display
        }, ww.key)))]
      })
    }

    function Mj(ww) {
      let {
        controller: Pw
      } = ww;
      const {
        t: Uw
      } = (0, tD.F)(), Fw = (0, eD.m)(cF, Pw.getSnapshot()), Dw = dD();
      if (!Fw.enabled) return null;
      const uw = !Fw.loading && 0 === Fw.conversations.length;
      return (0, QD.jsx)(aD.e, {
        show: Fw.open,
        close: Pw.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, QD.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: Dw,
          onKeyDown: lD,
          children: [(0, QD.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, QD.jsxs)("div", {
              children: [(0, QD.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: Uw("skyblockDialogue:title")
              }), (0, QD.jsx)("p", {
                children: Uw("skyblockDialogue:intro")
              })]
            }), (0, QD.jsx)(AD.l, {
              padIgnore: !0,
              onClick: Pw.dismiss
            })]
          }), (0, QD.jsxs)("div", {
            className: DD()("SkyblockDialogueBody", {
              SingleColumn: null !== Fw.questFocus || 0 === Fw.characters.length
            }),
            children: [null === Fw.questFocus && Fw.characters.length > 0 && (0, QD.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: Fw.characters.map((ww => (0, QD.jsx)(AD.g, {
                className: DD()("SkyblockDialogueCharacter", {
                  Selected: ww.selected
                }),
                onClick: () => {
                  Pw.selectCharacter(ww.id)
                },
                children: (0, QD.jsx)(LD.d, {
                  text: ww.styling
                })
              }, ww.id)))
            }), (0, QD.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== Fw.questFocus && (0, QD.jsx)(AD.g, {
                className: "SkyblockDialogueBack",
                onClick: Pw.showCharacters,
                children: Uw("skyblockDialogue:allCharacters")
              }), Fw.loading && (0, QD.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: Uw("skyblockDialogue:loading")
              }), uw && (0, QD.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: Uw(null === Fw.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), Fw.conversations.map((ww => (0, QD.jsx)(qj, {
                conversation: ww,
                completedLabel: Fw.completedLabel
              }, ww.questId)))]
            })]
          })]
        })
      })
    }

    function mj(ww) {
      let {
        controller: Pw
      } = ww;
      const Uw = (0, eD.m)(IF, Pw.getSnapshot()),
        {
          t: Fw
        } = (0, tD.F)(),
        Dw = dD();
      return Uw.enabled ? (0, QD.jsx)(aD.e, {
        show: Uw.open,
        close: Pw.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, QD.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: Dw,
          onKeyDown: lD,
          children: [(0, QD.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, QD.jsxs)("div", {
              children: [(0, QD.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: Fw("skyblockGame:autographBook")
              }), (0, QD.jsx)("p", {
                children: Fw("skyblockGame:autographBookIntro")
              })]
            }), (0, QD.jsx)(AD.l, {
              padIgnore: !0,
              onClick: Pw.dismiss
            })]
          }), (0, QD.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, QD.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, QD.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, QD.jsx)("strong", {
                  children: Uw.total
                }), (0, QD.jsx)("span", {
                  children: Fw("skyblockGame:autographTotal")
                })]
              }), (0, QD.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, QD.jsx)("strong", {
                  children: Uw.rankTotal
                }), (0, QD.jsx)("span", {
                  children: Fw("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === Uw.entries.length ? (0, QD.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: Fw("skyblockGame:autographBookEmpty")
            }) : (0, QD.jsx)("ul", {
              className: "SkyblockAutographList",
              children: Uw.entries.map((ww => (0, QD.jsxs)("li", {
                className: DD()("SkyblockAutograph", {
                  Ranked: null !== ww.rank
                }),
                style: null === ww.rank ? void 0 : {
                  color: ww.rank.colour
                },
                children: [null !== ww.rank && (0, QD.jsx)(OD.b, {
                  className: "SkyblockAutographRankIcon",
                  name: ww.rank.icon,
                  kit: (0, OD.e)(ww.rank.icon)
                }), (0, QD.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, QD.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: ww.name
                  }), (0, QD.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== ww.rank && (0, QD.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: ww.rank.label
                    }), (0, QD.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: ww.signedOn
                    })]
                  })]
                })]
              }, ww.key)))
            })]
          })]
        })
      }) : null
    }
    const fj = (0, dw.memo)((function(ww) {
        let {
          controller: Pw
        } = ww;
        return (0, QD.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: Pw.display.mountWaypoint,
          children: [(0, QD.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, QD.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, QD.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, QD.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, QD.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, QD.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      Bj = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function zj(ww) {
      return "next" === ww.phase ? "\u2192" : Bj[ww.kind]
    }
    const Yj = (0, dw.memo)((function(ww) {
      let {
        controller: Pw,
        display: Uw
      } = ww;
      const Fw = (0, eD.m)(rP, Pw.getNotificationSnapshot()),
        [Dw, uw] = (0, dw.useState)(!1);
      return (0, eD.i)("qteStateUpdated", (ww => {
        uw(ww.isActive)
      })), (0, QD.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (Dw ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [Fw && (0, QD.jsxs)("div", {
          className: `SkyblockQuestNotification ${Fw.kind} ${Fw.phase}`,
          style: {
            "--quest-notification-duration": `${Fw.durationMs}ms`,
            ...Fw.accent && {
              "--quest-notification-accent": Fw.accent
            }
          },
          children: [(0, QD.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (Fw.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, QD.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: zj(Fw)
            }), Fw.iconItem && (0, QD.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, QD.jsx)(oD.e, {
                itemName: Fw.iconItem,
                amount: 0
              })
            })]
          }), (0, QD.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, QD.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: Fw.title
            }), (0, QD.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, QD.jsx)(kD.d, {
                text: Fw.name
              })
            }), Fw.description && (0, QD.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, QD.jsx)(kD.d, {
                text: Fw.description
              })
            }), Fw.reward && (0, QD.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, QD.jsx)(kD.d, {
                text: Fw.reward
              })
            })]
          })]
        }, Fw.token), (null === Fw || void 0 === Fw ? void 0 : Fw.waypointNameKey) && (0, QD.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": Fw.waypointNameKey,
          "data-notification-token": Fw.token,
          ref: Uw.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${Fw.token}`)]
      })
    }));

    function Sj(ww) {
      const Pw = parseInt(ww.replace("#", ""), 16);
      return `${Pw>>16&255}, ${Pw>>8&255}, ${255&Pw}`
    }
    const ij = (0, dw.memo)((function(ww) {
      let {
        controller: Pw
      } = ww;
      const {
        t: Uw
      } = (0, tD.F)(), Fw = (0, eD.m)(aU, Pw.getSnapshot());
      if (!Fw) return null;
      const Dw = "arrival" === Fw.phase;
      return (0, QD.jsxs)("div", {
        className: DD()("SkyblockPortalTransit", {
          Departure: !Dw,
          Arrival: Dw
        }),
        style: {
          "--portal-rgb": Sj(Fw.colour),
          "--portal-duration": `${Fw.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, QD.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, QD.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            Pw.finishArrival(Fw.token)
          }
        }), (0, QD.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, QD.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !Dw && (0, QD.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: Uw("skyblockGame:portalTransitHeading")
          }), (0, QD.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: Uw(Fw.zoneNameKey)
          })]
        })]
      }, Fw.token)
    }));

    function kj() {
      const ww = document.querySelector(".SkyblockHudCoins"),
        Pw = null === ww || void 0 === ww ? void 0 : ww.getBoundingClientRect();
      return Pw && Pw.width > 0 ? {
        x: Pw.left + Math.min(Pw.width, 24) / 2,
        y: Pw.top + Pw.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function xj(ww) {
      return {
        x: ww.left + ww.width / 2,
        y: ww.top + ww.height / 2
      }
    }

    function Gj() {
      var ww;
      const Pw = null === (ww = document.querySelector(".HotBar")) || void 0 === ww ? void 0 : ww.getBoundingClientRect();
      return Pw && Pw.width > 0 ? xj(Pw) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function vj(ww) {
      let {
        items: Pw,
        origins: Uw,
        target: Fw
      } = ww;
      return (0, QD.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: Pw.map(((ww, Pw) => {
          const Dw = Uw[Pw];
          return (0, QD.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${Dw.x}px`,
              top: `${Dw.y}px`,
              "--item-dx": Fw.x - Dw.x + "px",
              "--item-dy": Fw.y - Dw.y + "px",
              "--item-delay": 2e3 + 160 * Pw + "ms",
              "--item-flight": "700ms"
            },
            children: (0, QD.jsx)(oD.e, {
              itemName: ww.dailyRewardItemName,
              amount: 0
            })
          }, ww.dailyRewardItemName)
        }))
      })
    }

    function Cj(ww, Pw) {
      const Uw = -Math.PI / 2 + 1.25 * (ww / (Pw - 1) * 2 - 1),
        Fw = 70 + ww % 3 * 22;
      return {
        x: Math.cos(Uw) * Fw,
        y: Math.sin(Uw) * Fw * .7
      }
    }

    function yj(ww) {
      let {
        origin: Pw,
        target: Uw,
        count: Fw
      } = ww;
      const Dw = [];
      for (let uw = 0; uw < Fw; uw++) {
        const ww = Cj(uw, Fw);
        Dw.push((0, QD.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${Pw.x}px`,
            top: `${Pw.y}px`,
            "--coin-bx": `${ww.x}px`,
            "--coin-by": `${ww.y}px`,
            "--coin-dx": Uw.x - Pw.x + "px",
            "--coin-dy": Uw.y - Pw.y + "px",
            "--coin-delay": `${MU(uw,Fw)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, QD.jsx)(oD.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, uw))
      }
      return (0, QD.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: Dw
      })
    }

    function Rj(ww) {
      let {
        day: Pw
      } = ww;
      const Uw = Hw[Pw - 1];
      return (0, QD.jsxs)(QD.Fragment, {
        children: [(0, QD.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, QD.jsx)(oD.e, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, KD.h)(Uw.dailyRewardCoins)]
        }), Uw.dailyRewardItems.map((ww => (0, QD.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, QD.jsx)(oD.e, {
            itemName: ww.dailyRewardItemName,
            amount: 0
          }), "\xd7", ww.dailyRewardItemAmount]
        }, ww.dailyRewardItemName)))]
      })
    }

    function Oj(ww) {
      let {
        day: Pw
      } = ww;
      const Uw = Mw(Pw);
      return (0, QD.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: Hw.map(((ww, Fw) => {
          const Dw = Fw + 1;
          return (0, QD.jsxs)("li", {
            className: DD()("SkyblockDailyRewardTile", {
              Claimed: Dw < Pw && Dw !== Uw,
              Today: Dw === Pw,
              Tomorrow: Dw === Uw,
              Jackpot: Dw === qw
            }),
            children: [(0, QD.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: Dw
            }), (0, QD.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, QD.jsx)(oD.e, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, KD.h)(ww.dailyRewardCoins)]
            }), ww.dailyRewardItems.map((ww => (0, QD.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, QD.jsx)(oD.e, {
                itemName: ww.dailyRewardItemName,
                amount: 0
              }), "\xd7", ww.dailyRewardItemAmount]
            }, ww.dailyRewardItemName)))]
          }, Dw)
        }))
      })
    }

    function cj(ww) {
      let {
        view: Pw
      } = ww;
      const {
        t: Uw
      } = (0, tD.F)(), Fw = (0, dw.useRef)(null), Dw = (0, dw.useRef)(null), [uw, jw] = (0, dw.useState)(null);
      (0, dw.useLayoutEffect)((() => {
        var ww;
        const Pw = null === (ww = Fw.current) || void 0 === ww ? void 0 : ww.getBoundingClientRect();
        if (Pw) {
          var Uw, uw;
          const ww = Array.from(null !== (Uw = null === (uw = Dw.current) || void 0 === uw ? void 0 : uw.children) && void 0 !== Uw ? Uw : [], (ww => xj(ww.getBoundingClientRect())));
          jw({
            origin: xj(Pw),
            target: kj(),
            itemOrigins: ww,
            itemTarget: Gj()
          })
        }
      }), []);
      const pw = Mw(Pw.day),
        ow = function(ww, Pw) {
          const [Uw, Fw] = (0, dw.useState)((() => (0, SP.d)() ? ww : 0));
          return (0, dw.useEffect)((() => {
            if ((0, SP.d)()) return;
            const Uw = performance.now();
            let Dw = 0;
            const uw = jw => {
              const pw = Math.min(Math.max((jw - Uw) / Pw, 0), 1);
              Fw(Math.round(ww * (1 - (1 - pw) ** 3))), pw < 1 && (Dw = requestAnimationFrame(uw))
            };
            return Dw = requestAnimationFrame(uw), () => {
              cancelAnimationFrame(Dw)
            }
          }), [ww, Pw]), Uw
        }(Pw.coins, 450);
      return (0, QD.jsxs)("div", {
        className: DD()("SkyblockDailyReward", {
          Jackpot: Pw.day === qw
        }),
        style: {
          "--daily-duration": `${Pw.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, QD.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, QD.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, QD.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, QD.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: Uw("skyblockGame:dailyRewardTitle")
            }), (0, QD.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: Uw("skyblockGame:dailyRewardDay", {
                day: String(Pw.day)
              })
            })]
          }), (0, QD.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: Fw,
            children: [(0, QD.jsx)(oD.e, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, QD.jsxs)("span", {
              children: ["+", (0, KD.h)(ow)]
            })]
          }), Pw.items.length > 0 && (0, QD.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: Dw,
            children: Pw.items.map((ww => (0, QD.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, QD.jsx)(oD.e, {
                itemName: ww.dailyRewardItemName,
                amount: 0
              }), "\xd7", ww.dailyRewardItemAmount]
            }, ww.dailyRewardItemName)))
          }), (0, QD.jsx)(Oj, {
            day: Pw.day
          }), (0, QD.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [Uw("skyblockGame:dailyRewardComeBack"), (0, QD.jsx)(Rj, {
              day: pw
            })]
          })]
        }), null !== uw && (0, QD.jsx)(yj, {
          origin: uw.origin,
          target: uw.target,
          count: Pw.flyingCoins
        }), null !== uw && uw.itemOrigins.length === Pw.items.length && (0, QD.jsx)(vj, {
          items: Pw.items,
          origins: uw.itemOrigins,
          target: uw.itemTarget
        })]
      })
    }
    const Tj = (0, dw.memo)((function(ww) {
        let {
          controller: Pw
        } = ww;
        const Uw = (0, eD.m)(dU, Pw.getSnapshot());
        return Uw ? (0, QD.jsx)(cj, {
          view: Uw
        }, Uw.token) : null
      })),
      Jj = "Gold Coin";

    function Vj(ww) {
      return 650 + 220 * ww
    }

    function rj(ww) {
      return {
        "--letter-delay": `${Vj(ww)}ms`,
        "--letter-land": `${Vj(ww)+300}ms`
      }
    }

    function Ij(ww) {
      let {
        letterCount: Pw
      } = ww;
      return (0, QD.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, QD.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, QD.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, QD.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: Pw
        }, ((ww, Pw) => (0, QD.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: rj(Pw),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, Pw)))]
      })
    }

    function Xj(ww) {
      var Pw, Uw, Fw;
      let {
        letter: Dw,
        index: uw
      } = ww;
      const {
        t: jw
      } = (0, tD.F)(), pw = null !== (Pw = null === (Uw = Dw.items[0]) || void 0 === Uw ? void 0 : Uw.itemName) && void 0 !== Pw ? Pw : Jj;
      return (0, QD.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: rj(uw),
        children: [(0, QD.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, QD.jsx)(oD.e, {
            itemName: pw,
            amount: 0
          })
        }), (0, QD.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: jw(Dw.reasonKey, null !== (Fw = Dw.reasonParams) && void 0 !== Fw ? Fw : void 0)
        }), (0, QD.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [Dw.coins > 0 && (0, QD.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, QD.jsx)(oD.e, {
              itemName: Jj,
              amount: 0
            }), "+", (0, KD.h)(Dw.coins)]
          }), Dw.items.map(((ww, Pw) => (0, QD.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, QD.jsx)(oD.e, {
              itemName: ww.itemName,
              amount: 0
            }), ww.label, " \xd7", ww.amount]
          }, Pw)))]
        })]
      })
    }

    function Nj(ww) {
      let {
        view: Pw
      } = ww;
      const {
        t: Uw
      } = (0, tD.F)();
      return (0, QD.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${Pw.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${Vj(Pw.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, QD.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, QD.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, QD.jsx)(Ij, {
              letterCount: Pw.letters.length
            }), (0, QD.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: Uw("skyblockGame:mailboxTitle")
            })]
          }), (0, QD.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: Pw.letters.map(((ww, Pw) => (0, QD.jsx)(Xj, {
              letter: ww,
              index: Pw
            }, Pw)))
          }), Pw.more > 0 && (0, QD.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: Uw("skyblockGame:mailboxMore", {
              count: String(Pw.more)
            })
          })]
        })
      })
    }
    const bj = (0, dw.memo)((function(ww) {
      let {
        controller: Pw
      } = ww;
      const Uw = (0, eD.m)(fU, Pw.getSnapshot());
      return Uw ? (0, QD.jsx)(Nj, {
        view: Uw
      }, Uw.token) : null
    }));

    function wp(ww) {
      let {
        controller: Pw
      } = ww;
      const {
        t: Uw
      } = (0, tD.F)(), Fw = (0, eD.m)(sF, Pw.getSnapshot());
      if (null === Fw) return null;
      const Dw = Fw.fullSet ? "empty" === Fw.fuelState ? {
        text: Uw("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: Uw("skyblockGame:magmawardHudFullSet", {
          worn: String(Fw.wornCount)
        }),
        tone: "partial"
      };
      return (0, QD.jsx)(jD.f, {
        placement: "statBars",
        children: (0, QD.jsxs)("div", {
          className: DD()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${Fw.fuelState}`, {
            "SkyblockMagmawardHud-partial": !Fw.fullSet,
            "SkyblockMagmawardHud-armed": Fw.fullSet && "empty" !== Fw.fuelState
          }),
          children: [null !== Fw.flare && (0, QD.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${Fw.flare}`
          }, `flare:${Fw.flareToken}`), (0, QD.jsx)("div", {
            className: DD()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: Fw.setLit
            }),
            children: Fw.pieces.map(((ww, Pw) => (0, QD.jsx)("div", {
              className: DD()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: ww.worn,
                SkyblockMagmawardPieceJustWorn: ww.justWorn
              }),
              children: (0, QD.jsx)(oD.e, {
                itemName: ww.itemName,
                amount: 0
              })
            }, `${Pw}:${ww.wornToken}`)))
          }, `pieces:${Fw.setLitToken}`), (0, QD.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, QD.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, QD.jsxs)("div", {
              className: DD()("SkyblockMagmawardFuelCounter", Fw.pulse && `SkyblockMagmawardFuelCounter-${Fw.pulse}`),
              children: [(0, QD.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, QD.jsx)(oD.e, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, QD.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: Fw.fuel
              })]
            }, `counter:${Fw.pulseToken}`), "burn" === Fw.pulse && (0, QD.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${Fw.pulseToken}`)]
          }), Dw && (0, QD.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${Dw.tone} SmallTextBold`,
            children: Dw.text
          })]
        })
      })
    }

    function Pp(ww) {
      let {
        controller: Pw
      } = ww;
      const {
        t: Uw,
        selectedLanguage: Fw
      } = (0, tD.F)(), Dw = (0, eD.m)(AF, Pw.getSnapshot());
      return null === Dw ? null : (0, QD.jsx)(jD.f, {
        placement: "statBars",
        children: (0, QD.jsxs)("div", {
          className: DD()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: Dw.inRange
          }),
          style: {
            "--glowtide-colour": Dw.colour
          },
          "aria-label": Uw("skyblockGame:glowtideChipLabel"),
          children: [(0, QD.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), Dw.inRange ? (0, QD.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: Uw("skyblockGame:glowtideChipInRange")
          }, `call:${Dw.inRangeToken}`) : (0, QD.jsxs)(QD.Fragment, {
            children: [(0, QD.jsx)("div", {
              ref: Pw.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, QD.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: Uw("skyblockGame:waypointDistance", {
                distance: aw(Dw.distance, Fw.code)
              })
            })]
          })]
        })
      })
    }

    function Up(ww) {
      let {
        controller: Pw
      } = ww;
      const {
        t: Uw
      } = (0, tD.F)(), Fw = (0, eD.m)(dF, Pw.getSnapshot());
      return null === Fw ? null : (0, QD.jsx)(jD.f, {
        placement: "statBars",
        children: (0, QD.jsxs)("div", {
          className: DD()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: Fw.full
          }),
          "aria-label": Uw("skyblockGame:glowMeterLabel", {
            fill: String(Fw.fill),
            capacity: String(Fw.capacity)
          }),
          children: [Fw.burst && (0, QD.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${Fw.burstToken}`), (0, QD.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, QD.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${Fw.ratio})`
              }
            }), Fw.gained && (0, QD.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${Fw.gainToken}`), Fw.full && Array.from({
              length: 5
            }, ((ww, Pw) => (0, QD.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, Pw)))]
          }), Fw.full && Fw.rares.map((ww => (0, QD.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, QD.jsx)(oD.e, {
              itemName: ww,
              amount: 0
            })
          }, ww))), Fw.ready && (0, QD.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, QD.jsx)("span", {
              children: Uw("skyblockGame:glowMeterReady")
            })
          }, `ready:${Fw.fullToken}`)]
        })
      })
    }

    function Fp(ww) {
      let {
        controller: Pw
      } = ww;
      const {
        t: Uw
      } = (0, tD.F)(), Fw = (0, eD.m)(qF, Pw.getSnapshot());
      if (null === Fw) return null;
      const Dw = "waiting" === Fw.phase,
        uw = {
          animationDuration: `${Fw.waitMs}ms`,
          animationDelay: -Fw.elapsedMs + "ms"
        },
        jw = Dw ? void 0 : {
          animationDuration: `${Fw.waitMs}ms`
        };
      return (0, QD.jsxs)("div", {
        className: Dw ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [Dw && (0, QD.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((ww, Pw) => (0, QD.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, Pw))), (0, QD.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: uw
          }), (0, QD.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, QD.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, QD.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: uw
            })]
          }), (0, QD.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, QD.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: jw,
          children: Uw(Fw.line)
        }, Fw.lineIndex)]
      }, Fw.token)
    }

    function Dp(ww) {
      let {
        chart: Pw,
        showHere: Uw,
        className: Fw
      } = ww;
      return (0, QD.jsx)("div", {
        className: DD()("SkyblockTideChartGrid", Fw, null !== Pw.pictureName && "Complete"),
        "aria-hidden": "true",
        children: Pw.cells.map(((ww, Fw) => {
          const Dw = 0 !== (Pw.pulseCells & 1 << Fw),
            uw = Pw.castCell === Fw;
          return (0, QD.jsx)("span", {
            className: DD()("SkyblockTideChartCell", `Cell-${ww}`, Dw && "Pulse", uw && "Cast", Uw && Pw.hereCell === Fw && "Here")
          }, `${Fw}:${Dw?`p${Pw.pulseToken}`:""}:${uw?`c${Pw.castToken}`:""}`)
        }))
      })
    }

    function jp(ww) {
      let {
        controller: Pw
      } = ww;
      const Uw = (0, eD.m)(mF, Pw.getSnapshot()),
        {
          t: Fw
        } = (0, tD.F)(),
        Dw = Uw.chip;
      if (!Uw.enabled || null === Dw) return null;
      const uw = Fw("skyblockGame:tideChartsChipLabel", {
        island: Dw.islandName,
        lit: String(Dw.lit),
        ink: String(Dw.ink)
      });
      return (0, QD.jsx)(jD.f, {
        placement: "statBars",
        children: (0, QD.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: DD()("SkyblockTideChartsChip", Uw.open && "Open", null !== Dw.pictureName && "Complete"),
          "aria-label": uw,
          title: uw,
          onMouseDown: ww => {
            ww.preventDefault()
          },
          onClick: Pw.toggle,
          children: [(0, QD.jsx)(Dp, {
            chart: Dw,
            showHere: !1,
            className: "Mini"
          }), (0, QD.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [Dw.lit, "/", Dw.ink]
          })]
        })
      })
    }

    function pp(ww) {
      let {
        controller: Pw
      } = ww;
      const Uw = (0, eD.m)(mF, Pw.getSnapshot()),
        {
          t: Fw
        } = (0, tD.F)(),
        Dw = dD(),
        uw = Uw.card;
      return Uw.enabled && null !== uw ? (0, QD.jsx)(aD.e, {
        show: Uw.open,
        close: Pw.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, QD.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: Dw,
          onKeyDown: lD,
          children: [(0, QD.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, QD.jsxs)("div", {
              children: [(0, QD.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: Fw("skyblockGame:tideChartsTitle")
              }), (0, QD.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: Fw("skyblockGame:tideChartsIntro")
              })]
            }), (0, QD.jsx)(AD.l, {
              padIgnore: !0,
              ariaLabel: Fw("skyblockGame:tideChartsClose"),
              onClick: Pw.dismiss
            })]
          }), Uw.tabs.length > 1 && (0, QD.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": Fw("skyblockGame:tideChartsIslands"),
            children: Uw.tabs.map((ww => (0, QD.jsx)("button", {
              type: "button",
              className: DD()("SkyblockTideChartsTab", ww.selected && "Selected"),
              "aria-pressed": ww.selected,
              onClick: () => {
                Pw.LQ(ww.island)
              },
              children: ww.name
            }, ww.island)))
          }), (0, QD.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, QD.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": uw.gridLabel,
              children: (0, QD.jsx)(Dp, {
                chart: uw,
                showHere: !0,
                className: "Large"
              })
            }), (0, QD.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, QD.jsx)("h3", {
                children: uw.islandName
              }), (0, QD.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: uw.litText
              }), null === uw.pictureName ? (0, QD.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: Fw("skyblockGame:tideChartsPictureHidden")
              }) : (0, QD.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: Fw("skyblockGame:tideChartsPictureRevealed", {
                  picture: uw.pictureName
                })
              }, uw.pictureName), (0, QD.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, QD.jsxs)("li", {
                  children: [(0, QD.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), Fw("skyblockGame:tideChartsLegendLit")]
                }), (0, QD.jsxs)("li", {
                  children: [(0, QD.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), Fw("skyblockGame:tideChartsLegendClear")]
                }), null !== uw.hereCell && (0, QD.jsxs)("li", {
                  children: [(0, QD.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), Fw("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, QD.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, QD.jsx)("span", {
                  children: Uw.turnsText
                }), (0, QD.jsx)("span", {
                  children: Uw.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }
    var op = Uw(1392);

    function Lp(ww) {
      var Pw;
      let {
        controller: Uw
      } = ww;
      const {
        selectedLanguage: Fw
      } = (0, tD.F)(), Dw = Fw.code;
      (0, dw.useEffect)((() => {
        Uw.setTranslator(((ww, Pw) => (0, tD.A)(Dw, ww, Pw)), Dw, ((ww, Pw) => (0, tD.v)(Dw, ww, Pw)))
      }), [Uw, Dw]);
      const uw = (0, eD.m)(Kw, Uw.map.getSnapshot()),
        jw = null !== (0, op.p)();
      return (0, QD.jsxs)(QD.Fragment, {
        children: [(0, QD.jsx)(Yj, {
          controller: Uw.quests,
          display: Uw.navigation.display
        }), uw.enabled && !jw && (0, QD.jsx)(YD, {
          controller: Uw.navigation
        }), (0, QD.jsx)(hD, {
          controller: Uw,
          minimap: uw.enabled && (null === (Pw = uw.presentation) || void 0 === Pw ? void 0 : Pw.minimap) && (0, QD.jsx)(zD, {
            view: uw.presentation.minimap,
            navigation: Uw.navigation,
            controller: Uw.map
          }),
          children: (0, QD.jsx)(RD, {
            controller: Uw.quests,
            surface: "hud"
          })
        }), (0, QD.jsx)(fj, {
          controller: Uw.navigation
        }), (0, QD.jsx)(ij, {
          controller: Uw.portalTransit
        }), (0, QD.jsx)(Tj, {
          controller: Uw.dailyReward
        }), (0, QD.jsx)(bj, {
          controller: Uw.mailbox
        }), (0, QD.jsx)(wp, {
          controller: Uw.magmaward
        }), (0, QD.jsx)(Pp, {
          controller: Uw.glowtide
        }), (0, QD.jsx)(Tu, {
          controller: Uw.passage
        }), (0, QD.jsx)(jp, {
          controller: Uw.tideCharts
        }), (0, QD.jsx)(Up, {
          controller: Uw.glowMeter
        }), (0, QD.jsx)(Fj, {
          controller: Uw.reachLog
        }), (0, QD.jsx)(Fp, {
          controller: Uw.hushWait
        }), (0, QD.jsx)(bu, {
          controller: Uw.lampLight
        }), (0, QD.jsx)(SD, {
          controller: Uw.skills,
          surface: "hud"
        })]
      })
    }

    function Kp(ww) {
      let {
        controller: Pw
      } = ww;
      return (0, QD.jsxs)(QD.Fragment, {
        children: [(0, QD.jsx)(BD, {
          controller: Pw.map,
          navigation: Pw.navigation
        }), (0, QD.jsx)(SD, {
          controller: Pw.skills,
          surface: "menu"
        }), (0, QD.jsx)(RD, {
          controller: Pw.quests,
          surface: "menu"
        }), (0, QD.jsx)(Au, {
          controller: Pw.dungeons
        }), (0, QD.jsx)(Hu, {
          controller: Pw.collections
        }), (0, QD.jsx)(mu, {
          controller: Pw.questGraph
        }), (0, QD.jsx)(Su, {
          controller: Pw.forge
        }), (0, QD.jsx)(Ou, {
          controller: Pw.smuggler
        }), (0, QD.jsx)(Pj, {
          controller: Pw.keepersChair,
          lampLight: Pw.lampLight
        }), (0, QD.jsx)(dj, {
          controller: Pw.reachLog,
          regulars: Pw.regulars,
          hiddenWaters: Pw.hiddenWaters
        }), (0, QD.jsx)(pj, {
          controller: Pw.regulars
        }), (0, QD.jsx)(Vu, {
          controller: Pw.passage
        }), (0, QD.jsx)(pp, {
          controller: Pw.tideCharts
        }), (0, QD.jsx)(Mj, {
          controller: Pw.dialogue
        }), (0, QD.jsx)(mj, {
          controller: Pw.autographs
        })]
      })
    }
    var tp = Uw(12782);
    const ep = GU + TU;

    function Qp(ww, Pw) {
      const Uw = [{
        sound: "rpgKnifeSlice1",
        beat: GU,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: GU,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: GU,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: GU,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: GU,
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
        LQ: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: ep + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        LQ: !0,
        beat: ep + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: ep + 60,
        lead: 180,
        volume: .5 + .06 * ww,
        rate: .82 + .07 * ww
      }];
      return ww >= 4 && Uw.push({
        sound: "exp_levelup",
        beat: ep + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), Pw && Uw.push({
        sound: "trumpetFlare",
        beat: ep + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), Uw.push({
        sound: "harp_pling",
        beat: vU,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), Uw
    }
    class hp {
      constructor(ww) {
        this.deps = ww, this.pending = new Map, this.localHook = null
      }
      hookWaiting(ww, Pw) {
        this.pending.delete(ww);
        const Uw = this.deps.now();
        if (null === Pw) {
          var Fw;
          if ((null === (Fw = this.localHook) || void 0 === Fw ? void 0 : Fw.hookId) === ww) {
            const ww = Uw >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(ww)
          }
          return
        }
        const Dw = Uw + Pw;
        this.settle(ww, Dw) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(ww, {
          untilMs: Uw + 1e3,
          biteAtMs: Dw
        }))
      }
      getLocalHook() {
        var ww, Pw;
        return null !== (ww = null === (Pw = this.localHook) || void 0 === Pw ? void 0 : Pw.hookId) && void 0 !== ww ? ww : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const ww = this.deps.now();
        for (const [Pw, {
            untilMs: Uw,
            biteAtMs: Fw
          }] of this.pending)(this.settle(Pw, Fw) || ww > Uw) && this.pending.delete(Pw)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(ww, Pw) {
        const Uw = this.deps.getLineOwner(ww);
        if (null === Uw) return !1;
        if (!this.deps.isLocalPlayer(Uw)) return !0;
        if (this.localHook = {
            hookId: ww,
            biteAtMs: Pw
          }, !this.deps.isHushWaiting()) {
          const [Pw, Uw] = this.deps.getHookPosition(ww);
          this.deps.onCastLanded(Pw, Uw)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var Ep = Uw(4014);
    const Zp = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      gp = {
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
    class Wp {
      constructor(ww) {
        this.deps = ww, this.tell = null
      }
      receiveTell(ww) {
        let {
          biteTellTier: Pw
        } = ww;
        this.tell = {
          tier: Pw,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(ww) {
        const Pw = this.tell;
        if (this.tell = null, !ww) return;
        const Uw = null !== Pw && this.deps.now() - Pw.atMs <= 3e3 ? Pw.tier : 0;
        this.deps.vibrate(Zp[Uw])
      }
      burstAtHook() {
        const ww = this.tell,
          Pw = this.deps.getLocalHookPosition();
        null === ww || ww.burst || null === Pw || (ww.burst = !0, this.deps.playParticles(function(ww, Pw) {
          let [Uw, Fw, Dw] = Pw;
          const {
            count: uw,
            rise: jw,
            colour: pw
          } = gp[ww], [ow, Lw, Kw] = pw;
          return {
            texture: "glint",
            pos1: [Uw - .3, Fw, Dw - .3],
            pos2: [Uw + .3, Fw + .2, Dw + .3],
            dir1: [-.6, jw, -.6],
            dir2: [.6, 1.4 * jw, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: uw,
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
              minColor: [ow, Lw, Kw, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [ow, Lw, Kw, 0],
              maxColor: [ow, Lw, Kw, 0]
            }],
            blendMode: Ep.g.Add,
            hideDist: 48
          }
        }(ww.tier, Pw)))
      }
    }
    var np = Uw(1577),
      sp = Uw(2634),
      ap = Uw(36),
      Ap = Uw(66659),
      lp = Uw(958);
    const dp = lp.h.FQ * lp.h.playerEyeToHeightRatio;
    class Hp {
      constructor(ww) {
        this.host = ww, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      Gt(ww) {
        this.lava = ww, this.nextUpdateAt = 0
      }
      yt() {
        var ww;
        const Pw = this.host.now();
        if (Pw < this.nextUpdateAt) return;
        this.nextUpdateAt = Pw + 250;
        const Uw = this.host.playerPosition(),
          Fw = Uw && this.findNearest([Uw[0], Uw[1] + dp, Uw[2]]);
        if (!Fw || Fw.distance >= 40) return void this.stop();
        const Dw = .5 * Math.min(1, (40 - Fw.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(Dw) : this.loop = this.host.play("lavaFlow", Dw, Fw.position, 40 + dp, 9, !0), null === (ww = this.loop) || void 0 === ww || ww.setPosition(Fw.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var ww;
        null === (ww = this.loop) || void 0 === ww || ww.stop(), this.loop = null
      }
      findNearest(ww) {
        let Pw = -1,
          Uw = 1 / 0;
        for (let Fw = 0; Fw < this.lava.length; Fw += 3) {
          const Dw = this.lava[Fw] - ww[0],
            uw = this.lava[Fw + 1] - ww[1],
            jw = this.lava[Fw + 2] - ww[2],
            pw = Dw * Dw + uw * uw + jw * jw;
          pw < Uw && (Uw = pw, Pw = Fw)
        }
        return Pw < 0 ? null : {
          position: [this.lava[Pw], this.lava[Pw + 1], this.lava[Pw + 2]],
          distance: Math.sqrt(Uw)
        }
      }
    }
    var qp = Uw(2776),
      Mp = Uw(66263);
    const mp = {
      "Grey Portal": "Gray"
    };
    for (const xp of ew.Mc) mp[`${xp} Portal`] = xp;
    const fp = Object.keys(mp),
      Bp = Object.fromEntries(fp.map((ww => [ww, (0, ew.P)(ew.z[`${(0,ew.Jd)(mp[ww])}Team`])])));
    Object.fromEntries(fp.map((ww => [ww, ew.z[`${(0,ew.Jd)(mp[ww])}UiText`]])));
    class zp {
      constructor(ww, Pw) {
        this.presentation = ww, this.portal = Pw, this.unlocked = void 0
      }
      Gt(ww) {
        const Pw = !1 === this.unlocked && ww;
        this.unlocked = ww, this.yt();
        const {
          min: Uw,
          max: Fw,
          unlockedBlock: Dw
        } = this.portal;
        if (Pw && this.presentation.hasChunk(...Uw)) {
          const [ww, Pw, uw] = Bp[Dw];
          this.presentation.playParticles({
            pos1: [...Uw],
            pos2: Fw.map((ww => ww + 1)),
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
              minColor: [ww, Pw, uw, 1],
              maxColor: [Math.min(255, ww + 55), Math.min(255, Pw + 55), Math.min(255, uw + 90), 1]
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
      yt() {
        var ww;
        const Pw = this.unlocked ? this.portal.unlockedBlock : null !== (ww = this.portal.lockedBlock) && void 0 !== ww ? ww : "Light Gray Portal",
          {
            min: Uw,
            max: Fw
          } = this.portal;
        for (let Dw = Uw[0]; Dw <= Fw[0]; Dw++)
          for (let ww = Uw[1]; ww <= Fw[1]; ww++)
            for (let uw = Uw[2]; uw <= Fw[2]; uw++) this.presentation.hasChunk(Dw, ww, uw) && this.presentation.eW(Dw, ww, uw) !== Pw && this.presentation.Qe(Dw, ww, uw, Pw)
      }
    }
    var Yp = Uw(1409),
      Sp = Uw(66729);
    Uw(66713);
    const ip = {
        farming_1: {
          raises: ww => "NPC" === ww.type && "chef" === ww.variation,
          rise: .4
        },
        fishing_1: {
          raises: ww => "Draugr Warper" === ww.type,
          rise: .4
        }
      },
      kp = (ww, Pw, Uw, Fw) => {
        let {
          localPlayerId: uw
        } = Fw;
        const jw = new UD({
          translate: (ww, Pw) => (0, tD.A)(np.i.get().getCurrentLanguageCode(), ww, Pw),
          translateWithIcons: (ww, Pw) => (0, tD.v)(np.i.get().getCurrentLanguageCode(), ww, Pw),
          setMenuOpen: ww => {
            ww ? (0, Vw.K)() : (0, Vw.o)()
          },
          dismissMenu: Vw.s,
          publishSkills: ww => {
            rw.l.Kt(OP, ww, !0)
          },
          publishQuests: ww => {
            rw.l.Kt(VP, ww, !0)
          },
          publishQuestNotification: ww => {
            rw.l.Kt(rP, ww, !0)
          },
          publishDungeons: ww => {
            rw.l.Kt(NP, ww, !0)
          },
          publishCollections: ww => {
            rw.l.Kt(nU, ww, !0)
          },
          publishMap: ww => {
            rw.l.Kt(Kw, ww, !0)
          },
          publishHud: ww => {
            rw.l.Kt(bF, ww, !0)
          },
          publishPortalTransit: ww => {
            rw.l.Kt(aU, ww, !0)
          },
          isLoadingScreenUp: () => uD.d.get("loadingOverlayVisible"),
          publishDailyReward: ww => {
            rw.l.Kt(dU, ww, !0)
          },
          publishMailbox: ww => {
            rw.l.Kt(fU, ww, !0)
          },
          publishQuestGraph: ww => {
            rw.l.Kt(zU, ww, !0)
          },
          publishForge: ww => {
            rw.l.Kt(bU, ww, !0)
          },
          publishSmuggler: ww => {
            rw.l.Kt(UF, ww, !0)
          },
          publishKeepersChair: ww => {
            rw.l.Kt(KF, ww, !0)
          },
          publishReachLog: ww => {
            rw.l.Kt(eF, ww, !0)
          },
          publishLampLight: ww => {
            rw.l.Kt(WF, ww, !0)
          },
          publishMagmaward: ww => {
            rw.l.Kt(sF, ww, !0)
          },
          publishGlowtide: ww => {
            rw.l.Kt(AF, ww, !0)
          },
          publishGlowMeter: ww => {
            rw.l.Kt(dF, ww, !0)
          },
          publishHushWait: ww => {
            rw.l.Kt(qF, ww, !0)
          },
          publishPassage: ww => {
            rw.l.Kt(uF, ww, !0)
          },
          publishTideCharts: ww => {
            rw.l.Kt(mF, ww, !0)
          },
          publishRegulars: ww => {
            rw.l.Kt(xF, ww, !0)
          },
          publishHiddenWaters: ww => {
            rw.l.Kt(RF, ww, !0)
          },
          publishDialogue: ww => {
            rw.l.Kt(cF, ww, !0)
          },
          publishAutographs: ww => {
            rw.l.Kt(IF, ww, !0)
          },
          onDailyRewardStarted: ww => {
            Bw.playSound(uw, ww.day === qw ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (ww, Pw) => {
            Bw.playSound(uw, "exp_collect", .35, 1 + .6 * ww / (Pw - 1)), rw.l.Kt(HU, ww === Pw - 1)
          },
          onDailyRewardItemLanded: ww => {
            Bw.playSound(uw, "pickUp", .6, 1 + .15 * ww)
          },
          onMailboxStarted: () => {
            Bw.playSound(uw, "rpgMetalClick", .6, 1), Bw.playSound(uw, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            Bw.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: ap.k,
          requestTracking: ww => {
            Bw.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: ww
            })
          },
          requestDungeonEnter: (ww, Pw) => {
            Bw.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: ww,
              dungeonEnterDifficulty: Pw
            })
          },
          requestQuestJump: ww => {
            Bw.sendMessageToServer(Yw, {
              devQuestsAction: "jump",
              devQuestsQuestId: ww
            })
          },
          requestQuestArrive: (ww, Pw) => {
            Bw.sendMessageToServer(Yw, {
              devQuestsAction: "arrive",
              devQuestsQuestId: ww,
              devQuestsCompletes: Pw
            })
          },
          requestForge: ww => {
            let {
              blade: Pw,
              guard: Uw,
              handle: Fw
            } = ww;
            Bw.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: Pw,
              forgeGuard: Uw,
              forgeHandle: Fw
            })
          },
          requestDialogue: () => {
            Bw.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (ww, Pw) => {
            Bw.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: ww,
              smugglerSlot: Pw
            })
          },
          requestKeepersChairAim: ww => {
            Bw.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: ww
            })
          },
          requestReachLogOpen: () => {
            Bw.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: ww => {
            Bw.sendMessageToServer("skyblockLampLightCommand", ww)
          },
          requestTravel: ww => {
            Bw.sendMessageToServer("skyblockMapTravel", ww)
          }
        });
        let pw, ow, Lw, tw, Qw, hw, nw, sw, aw, Aw, Hw, Mw, fw, Bw, zw = null;
        const Sw = ip[null !== Uw && void 0 !== Uw ? Uw : ""],
          Gw = (ww, Pw) => {
            null !== Sw && void 0 !== Sw && Sw.raises(Pw) && Bw.setNametagOffset(ww, Sw.rise)
          },
          yw = new Wp({
            getLocalHookPosition: () => {
              const ww = Rw.getLocalHook();
              return null !== ww && Bw.checkValid(ww) ? Bw.pH(ww) : null
            },
            playParticles: ww => {
              Bw.playParticleEffect(ww)
            },
            vibrate: ww => {
              Iw.h.play("fishBite", ww)
            },
            now: () => performance.now()
          }),
          Rw = new hp({
            getLineOwner: ww => Bw.checkValid(ww) ? Bw.getLineOwner(ww) : null,
            isLocalPlayer: ww => Bw.isLocalPlayer(ww),
            getHookPosition: ww => {
              const [Pw, , Uw] = Bw.pH(ww);
              return [Pw, Uw]
            },
            isHushWaiting: () => {
              var ww;
              return "waiting" === (null === (ww = jw.hushWait.getSnapshot()) || void 0 === ww ? void 0 : ww.phase)
            },
            onCastLanded: (ww, Pw) => {
              jw.tideCharts.castLanded(ww, Pw)
            },
            onLocalHookSettled: () => {
              yw.onLocalHookSettled()
            },
            onLocalWaitEnded: ww => {
              yw.onLocalWaitEnded(ww)
            },
            now: () => performance.now()
          }),
          Xw = new Hp({
            now: () => performance.now(),
            playerPosition: () => Bw.checkValid(uw) ? Bw.pH(uw) : null,
            play: (ww, Pw, Uw, Fw, Dw, jw) => Bw.playSound(uw, ww, Pw, 1, {
              TF: Uw,
              maxHearDist: Fw,
              refDistance: Dw
            }, jw)
          }),
          Nw = new Map;
        let bw;
        return {
          plugins: {
            lavaParticles: (0, Jw.c)(uw, (() => !Xw.listsLava))
          },
          onCreate: ww => {
            Bw = ww, zw = new Mp.SkyblockEntityFacing(ww, Sw ? Gw : null), jw.portalTransit.resumeArrival(null !== Uw && void 0 !== Uw ? Uw : null), (null !== Uw && void 0 !== Uw ? Uw : Dw) === Dw && (bw = rw.l.subscribe("appManagerUpdated|menuStack", (ww => {
              const Pw = (0, Yp.x)(ww);
              "inventory" === (null === Pw || void 0 === Pw ? void 0 : Pw.menu) && "Workbench" === Pw.opt && "cross_to_hub" === jw.quests.getTrackedQuestId() && Bw.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [Fw, Dw] of Object.entries(null !== (Pw = iw[null !== Uw && void 0 !== Uw ? Uw : ""]) && void 0 !== Pw ? Pw : {})) {
              var Pw;
              Nw.set(Fw, new zp({
                hasChunk: (Pw, Uw, Fw) => ww.isBlockInLoadedChunk(Pw, Uw, Fw),
                eW: (Pw, Uw, Fw) => ww.blockIdToBlockName(ww.getBlockId(Pw, Uw, Fw)),
                Qe: (Pw, Uw, Fw, Dw) => {
                  ww.Qe(Pw, Uw, Fw, Dw)
                },
                playParticles: Pw => {
                  ww.playParticleEffect(Pw)
                }
              }, Dw))
            }
            fw = (0, qp.e)((ww => (0, MP.e)(ww) ? (0, MP.c)(ww) : null)), jw.resolveItemName = (Pw, Uw) => {
              const Fw = ww.getItemStat(uw, Pw, "displayName");
              return Fw && "object" === typeof Fw && "translationKey" in Fw ? Uw(Fw.translationKey, (0, tD.u)(Fw.params, sp.b.shown)) : "string" === typeof Fw ? Uw(Fw) : Pw
            }, jw.quests.notifications.onShown = ww => {
              "quest" === ww ? Bw.playSound(uw, "magicAccent1", 1, 1) : "skillLevel" === ww ? Bw.playSound(uw, "magicAccent1", 1, .6) : "landmark" === ww ? Bw.playSound(uw, "trumpetFlare", 1, .6) : "npcNote" === ww ? Bw.playSound(uw, "magicAccent2", .8, 1.1) : "started" === ww ? Bw.playSound(uw, (0, tp.e)("bigDrumSwish"), 1, 1) : Bw.playSound(uw, (0, tp.e)("rpgHandleSmallLeather"), 1, 1)
            }, jw.forge.onPartSelected = () => {
              Bw.playSound(uw, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, jw.forge.onOpened = () => {
              ! function(ww) {
                ww.preloadSounds(Qp(4, !0).map((ww => ww.sound)))
              }(ww)
            }, jw.forge.onForgeStarted = (Pw, Uw, Fw) => function(ww, Pw, Uw, Fw, Dw) {
              const uw = [],
                jw = [],
                pw = Uw => {
                  const Fw = ww.playSound(Pw, Uw.LQ ? (0, tp.e)(Uw.sound) : Uw.sound, Uw.volume, Uw.rate);
                  Fw && (jw.push(Fw), void 0 !== Uw.cutAfter && uw.push(setTimeout((() => {
                    Fw.fade(Fw.getVolume(), 0, 300)
                  }), Uw.cutAfter)))
                };
              for (const ow of Qp(Uw, Fw)) Dw ? uw.push(setTimeout((() => {
                pw(ow)
              }), Math.max(0, ow.beat - ow.lead / ow.rate))) : ow.beat !== GU && "magicAccent2" !== ow.sound && "trumpetFlare" !== ow.sound || pw(ow);
              return () => {
                for (const ww of uw) clearTimeout(ww);
                for (const ww of jw) ww.fade(ww.getVolume(), 0, 120)
              }
            }(ww, uw, Pw, Uw, Fw), jw.smuggler.onBought = () => {
              (0, Ap.c)(Bw, uw)
            }, jw.compass.register(new Ew(jw.map, !0)), jw.compass.register(new Ew(jw.map, !1)), jw.compass.register(new gw(jw.map)), jw.compass.register(new Ww((() => jw.quests.getSnapshot().compassTarget)));
            for (const Uw of ["enemy", "npc"]) jw.compass.register(new Zw(jw.map, Uw, (Pw => ww.checkValid(Pw) ? ww.pH(Pw) : void 0), (Pw => ww.isAlive(Pw))))
          },
          onAfterRender: (ww, Pw) => {
            const Uw = Bw.checkValid(uw) ? Bw.pH(uw) : null;
            jw.navigation.afterRender(Uw, performance.now(), Pw), jw.glowtide.afterRender(Uw, Pw.cameraHeading), jw.tideCharts.afterRender(Uw), Rw.afterRender()
          },
          onClose: () => {
            var ww, Pw, Uw, Fw, Dw, uw, Kw, ew, hw, Ew, Zw, gw, Ww, lw, dw;
            bw && rw.l.unsubscribe(bw), null === (ww = fw) || void 0 === ww || ww(), Xw.dispose(), null === (Pw = zw) || void 0 === Pw || Pw.dispose(), Rw.dispose(), jw.dispose(), null === (Uw = pw) || void 0 === Uw || Uw(), null === (Fw = ow) || void 0 === Fw || Fw(), null === (Dw = Lw) || void 0 === Dw || Dw(), null === (uw = tw) || void 0 === uw || uw(), null === (Kw = Qw) || void 0 === Kw || Kw(), null === (ew = nw) || void 0 === ew || ew(), null === (hw = undefined) || void 0 === hw || hw(), null === (Ew = sw) || void 0 === Ew || Ew(), null === (Zw = aw) || void 0 === Zw || Zw(), null === (gw = Aw) || void 0 === gw || gw(), null === (Ww = Hw) || void 0 === Ww || Ww(), null === (lw = undefined) || void 0 === lw || lw(), null === (dw = Mw) || void 0 === dw || dw()
          },
          onPlayerChangeBlock: (ww, Pw, Fw, Dw, pw, ow) => {
            if (ww === uw && "Air" === ow) {
              const ww = Bw.getClientOption(uw, "creative");
              jw.skills.predictBlock([Pw, Fw, Dw], pw, ww);
              const ow = function(ww, Pw) {
                  if ("hub" === Pw || "farming_1" === Pw || "mining_1" === Pw) return !vw.has(ww) || "hub" !== Pw && "mining_1" !== Pw ? Object.hasOwn(xw, ww) ? xw[ww] : void 0 : kw
                }(pw, Uw),
                Lw = ("hub" === Uw || "mining_1" === Uw) && (ew.bd.some((ww => ww === pw)) || Object.hasOwn(Cw, pw) || "mining_1" === Uw && "Block of Coal" === pw);
              ww || void 0 === ow && !Lw || Bw.Qe(Pw, Fw, Dw, null !== ow && void 0 !== ow ? ow : kw)
            }
          },
          onPlayerAttackEntity: (ww, Pw) => {
            if (ww !== uw || "Player" !== Bw.getEntityType(Pw)) return;
            const [Uw, Fw, Dw] = Bw.pH(Pw);
            Bw.burstParticlePreset("critical", [Uw, Fw + 1, Dw], 10)
          },
          onChangeBlockFail: ww => {
            for (const {
                OP: Pw
              }
              of ww) jw.skills.rejectBlock(Pw)
          },
          onReceivedMessageFromServer: (ww, Pw) => {
            if ("skyblockGatedPortal" === ww) {
              var Uw;
              const [ww, Fw] = Pw;
              return void(null === (Uw = Nw.get(ww)) || void 0 === Uw || Uw.Gt(Fw))
            }
            if ("skyblockDailyReward" === ww) return void jw.dailyReward.Gt(Pw);
            if ("skyblockMailbox" === ww) return void jw.mailbox.Gt(Pw);
            if ("skyblockPortalTransit" === ww) return void jw.portalTransit.Gt(Pw);
            if ("skyblockLava" === ww) return void Xw.Gt(Pw);
            if ("skyblockForge" === ww) return void jw.forge.Gt(Pw);
            if ("skyblockMagmaward" === ww) return void jw.magmaward.Gt(Pw);
            if ("skyblockGlowtide" === ww) return void jw.glowtide.Gt(Pw);
            if ("skyblockGlowMeter" === ww) return void jw.glowMeter.Gt(Pw);
            if ("skyblockHushWait" === ww) return void jw.hushWait.Gt(Pw);
            if ("skyblockPassage" === ww) {
              const ww = Pw;
              return jw.passage.Gt(ww), jw.reachLog.receivePassagePhase(ww.passagePhase), Aw ??= (0, lw.t)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: jw.passage.show
              }), void jw.keepersChair.receivePassage({
                keepersChairPassagePhase: ww.passagePhase,
                keepersChairPassageNextPhase: ww.passageNextPhase,
                keepersChairPassageTurnsInMs: ww.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === ww) {
              const ww = Pw;
              return jw.tideCharts.Gt(ww), void(ww.tideCharts.length > 0 && (Hw ??= (0, lw.t)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: jw.tideCharts.show
              })))
            }
            if (ww === Ow.s) {
              var Fw;
              const {
                hookId: ww,
                waiting: Uw
              } = Pw;
              return void Rw.hookWaiting(ww, null !== (Fw = null === Uw || void 0 === Uw ? void 0 : Uw.remainingMs) && void 0 !== Fw ? Fw : null)
            }
            if ("skyblockBiteTell" === ww) return void yw.receiveTell(Pw);
            if ("skyblockSmuggler" === ww) return void jw.smuggler.Gt(Pw);
            if ("skyblockKeepersChair" === ww) return jw.keepersChair.Gt(Pw), void jw.lampLight.setAtChair(jw.keepersChair.isAtChair());
            if ("skyblockLampLight" === ww) {
              const ww = Pw;
              var Dw;
              if (jw.lampLight.Gt(ww), ww.lampLightReleasing) aw ??= (0, lw.t)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  jw.lampLight.setRelease(!1)
                }
              });
              else null === (Dw = aw) || void 0 === Dw || Dw(), aw = void 0;
              return
            }
            if ("skyblockRegulars" === ww) return void jw.regulars.Gt(Pw);
            if ("skyblockHiddenWaters" === ww) return void jw.hiddenWaters.Gt(Pw);
            if ("skyblockReachLog" === ww) return jw.reachLog.Gt(Pw), void(sw ??= (0, lw.t)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: hF
              },
              onClick: jw.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === ww) {
              for (const [ww, Uw, Fw, Dw] of Pw) Bw.Qe(ww, Uw, Fw, Dw);
              return
            }
            if ("skyblockHud" === ww) jw.receiveHud(Pw);
            else if ("skyblockMap" === ww) jw.map.Gt(Pw);
            else if (ww === Tw.d) jw.skills.Gt(Pw);
            else if (ww === mw && "dialogue" === Pw.kind) jw.dialogue.Gt(Pw);
            else if (ww === mw) jw.quests.Gt(Pw);
            else if ("skyblockDungeons" === ww) jw.dungeons.Gt(Pw);
            else if ("sbCollections" === ww) jw.collections.Gt(Pw);
            else if ("skyblockQuestGraph" === ww) jw.questGraph.Gt(Pw);
            else {
              if ("skyblockAutographs" !== ww) return;
              jw.autographs.Gt(Pw)
            }
            if (!ow && jw.map.getSnapshot().enabled) {
              const ww = (0, lw.t)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: jw.map.show
                }),
                Pw = (0, Vw.R)(jw.map.show);
              ow = () => {
                ww(), Pw()
              }
            }!Lw && jw.skills.getSnapshot().enabled && (Lw = (0, lw.t)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: jw.skills.show
            })), !nw && jw.collections.getSnapshot().enabled && (nw = (0, lw.t)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: jw.collections.show
            })), !tw && jw.quests.getSnapshot().enabled && (tw = (0, lw.t)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: jw.quests.show
            })), !Mw && jw.autographs.getSnapshot().enabled && (Mw = (0, lw.t)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: jw.autographs.show
            }));
            const uw = jw.dungeons.getSnapshot().enabled;
            var Kw;
            (Lw || tw || uw) && hw !== uw && (hw = uw, null === (Kw = Qw) || void 0 === Kw || Kw(), Qw = (0, lw.t)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: Sp
              },
              disabled: !uw,
              panel: !0,
              onClick: jw.dungeons.show
            }));
            pw || (pw = (0, Vw.W)((0, dw.createElement)(Lp, {
              controller: jw
            }), {
              content: (0, dw.createElement)(Kp, {
                controller: jw
              }),
              onClose: jw.close
            }))
          },
          yt: () => {
            var ww;
            for (const Pw of Nw.values()) Pw.yt();
            Xw.yt(), null === (ww = zw) || void 0 === ww || ww.yt(), jw.skills.yt(), jw.quests.yt(), jw.dailyReward.yt(), jw.mailbox.yt(), jw.map.yt()
          }
        }
      }
  },
  66863: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw,
      f: () => Dw
    });
    var Fw = Uw(472);
    const Dw = (0, Fw.Jb)([0, 0, -1]),
      uw = [{
        name: "S",
        bearing: (0, Fw.Jb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, Fw.Jb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: Dw
      }, {
        name: "W",
        bearing: (0, Fw.Jb)([1, 0, 0])
      }]
  },
  66426: (ww, Pw, Uw) => {
    function Fw(ww, Pw, Uw) {
      const Fw = new Set,
        Dw = new ResizeObserver(Uw),
        uw = () => {
          const Pw = new Set(document.querySelectorAll(ww));
          let uw = !1;
          for (const ww of Fw) Pw.has(ww) || (Dw.unobserve(ww), Fw.delete(ww), uw = !0);
          for (const ww of Pw) Fw.has(ww) || (Dw.observe(ww), jw.observe(ww, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), Fw.add(ww));
          uw && Uw()
        },
        jw = new MutationObserver((Pw => {
          Pw.some((ww => "attributes" === ww.type)) && Uw(), Pw.some((Pw => function(ww, Pw, Uw) {
            if ("childList" !== ww.type) return !1;
            for (const Fw of ww.addedNodes)
              if (Fw instanceof Element && (Fw.matches(Pw) || Fw.querySelector(Pw))) return !0;
            for (const Fw of ww.removedNodes)
              if (Fw instanceof Element)
                for (const ww of Uw)
                  if (Fw.contains(ww)) return !0;
            return !1
          }(Pw, ww, Fw))) && uw()
        }));
      jw.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const pw of Pw) Dw.observe(pw);
      return window.addEventListener("resize", Uw), uw(), Uw(), () => {
        Dw.disconnect(), jw.disconnect(), window.removeEventListener("resize", Uw)
      }
    }
    Uw.d(Pw, {
      c: () => Fw
    })
  },
  66870: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Dw,
      e: () => uw
    });
    var Fw = Uw(66863);

    function Dw(ww, Pw, Uw) {
      return [100 * (Uw.mapMaxX - ww) / (Uw.mapMaxX - Uw.mapMinX), 100 * (Pw - Uw.mapMinZ) / (Uw.mapMaxZ - Uw.mapMinZ)]
    }

    function uw(ww, Pw, Uw, uw) {
      const [jw, pw] = Dw(ww, Pw, uw), ow = Fw.f - Uw;
      return {
        rotation: ow,
        transform: `rotate(${ow}rad) translate(-${jw}%, -${pw}%)`
      }
    }
  },
  12322: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => pw,
      h: () => ow
    });
    var Fw = Uw(18),
      Dw = Uw(1784),
      uw = Uw(127);
    const jw = {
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

    function pw() {
      return (0, uw.isMobile)() && "function" === typeof navigator.vibrate
    }
    const ow = new class {
      constructor(ww) {
        this.deps = ww, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ww, Pw) {
        var Uw;
        if (!this.deps.enabled()) return;
        const Fw = jw[ww],
          Dw = null !== Pw && void 0 !== Pw ? Pw : Fw.pattern;
        if (null === Dw) return void console.warn("No vibration pattern for", ww);
        const uw = this.deps.now();
        uw - this.lastAnyAt < 40 && Fw.priority < this.playingPriority || uw - (null !== (Uw = this.lastAt.get(ww)) && void 0 !== Uw ? Uw : -1 / 0) < Fw.minGapMs || uw < this.playingUntil && Fw.priority < this.playingPriority || (this.lastAt.set(ww, uw), this.lastAnyAt = uw, this.playingUntil = uw + Dw.reduce(((ww, Pw) => ww + Pw), 0), this.playingPriority = Fw.priority, this.deps.vibrate(Dw))
      }
    }({
      vibrate: ww => {
        navigator.vibrate([...ww])
      },
      now: () => performance.now(),
      enabled: () => pw() && Fw.d.get("isTouchScreen") && Fw.d.get("clientEscMenuOptions").vibration && !(0, Dw.g)()
    })
  },
  45566: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => hw
    });
    var Fw = Uw(958),
      Dw = Uw(45352);
    const uw = 1.2,
      jw = {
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
        Lt: .5,
        iFw: !1
      },
      pw = {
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
        Lt: .5,
        iFw: !1
      },
      ow = {
        physicsBodyDimensions: {
          width: Fw.h.UQ,
          height: Fw.h.FQ
        },
        hitBoxDimensions: {
          width: Fw.h.UQ + .4,
          height: Fw.h.FQ + .6
        },
        eyeHeight: Fw.h.FQ * Fw.h.playerEyeToHeightRatio,
        rideHeight: Fw.h.FQ - .3,
        Lt: .5,
        iFw: !1
      },
      Lw = {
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
        Lt: .5,
        iFw: !1
      },
      Kw = {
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
        Lt: .5,
        iFw: !1
      },
      tw = {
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
        Lt: .5,
        iFw: !1
      },
      ew = {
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
        Lt: .5,
        iFw: !1
      },
      Qw = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: Fw.h.UQ,
            height: Fw.h.FQ
          },
          hitBoxDimensions: {
            width: Fw.h.UQ + .4,
            height: Fw.h.FQ + .6
          },
          eyeHeight: Fw.h.FQ * Fw.h.playerEyeToHeightRatio,
          rideHeight: Fw.h.FQ - .1,
          Lt: Dw.e.Lt,
          iFw: !0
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
        },
        Camel: {
          modelScale: uw,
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
        },
        "Cave Golem": jw,
        "Draugr Zombie": {
          ...ow,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": ow,
        "Frost Golem": jw,
        "Frost Zombie": {
          ...ow,
          defaultPose: "zombie"
        },
        "Frost Skeleton": ow,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: Fw.h.UQ,
            height: Fw.h.FQ
          },
          hitBoxDimensions: {
            width: Fw.h.UQ + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          Lt: .5,
          iFw: !1
        },
        Wolf: Lw,
        Bear: Kw,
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
          Lt: .5,
          iFw: !1
        },
        Stag: tw,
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
          Lt: .5,
          iFw: !1
        },
        Gorilla: ew,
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
          Lt: .5,
          iFw: !1
        },
        "Draugr Huntress": ow,
        "Magma Golem": jw,
        "Spirit Golem": jw,
        "Spirit Wolf": Lw,
        "Spirit Bear": Kw,
        "Spirit Stag": tw,
        "Spirit Gorilla": ew,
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: Fw.h.UQ,
            height: Fw.h.FQ
          },
          hitBoxDimensions: {
            width: Fw.h.UQ + .4,
            height: Fw.h.FQ + .6
          },
          eyeHeight: Fw.h.FQ * Fw.h.playerEyeToHeightRatio,
          rideHeight: Fw.h.FQ - .1,
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: Fw.h.UQ,
            height: Fw.h.FQ
          },
          hitBoxDimensions: {
            width: Fw.h.UQ + .4,
            height: Fw.h.FQ + .6
          },
          eyeHeight: Fw.h.FQ * Fw.h.playerEyeToHeightRatio,
          rideHeight: Fw.h.FQ - .1,
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
        },
        Zombie: {
          ...ow,
          defaultPose: "zombie"
        },
        Skeleton: ow,
        Mummy: {
          ...ow,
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
        },
        "Iron Guardian": pw,
        "Gold Guardian": pw,
        "Diamond Guardian": pw,
        "Moonstone Guardian": pw,
        "Iron Goofy Golem": pw,
        "Gold Goofy Golem": pw,
        "Diamond Goofy Golem": pw,
        "Moonstone Goofy Golem": pw,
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
          Lt: .5,
          iFw: !1
        }
      };

    function hw(ww) {
      return Qw[ww]
    }
  },
  42622: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw
    });
    const Fw = {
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
  38056: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Dw,
      d: () => Fw
    });
    const Fw = "skyblockSkills",
      Dw = "skills_test_gym"
  },
  66895: (ww, Pw, Uw) => {
    var Fw = {
      "./combat_1.png": 66903,
      "./dungeon_crumbling_crypt.png": 66909,
      "./dungeon_frozen_hollow.png": 66917,
      "./dungeon_wildwood_grove.png": 66923,
      "./dungeons.png": 66929,
      "./farming_1.png": 66938,
      "./fishing_1.png": 66941,
      "./hub.png": 66950,
      "./island.png": 66956,
      "./mining_1.png": 66958,
      "./mining_1_bridge.png": 66967,
      "./mining_1_gallery.png": 66970,
      "./mining_1_hollow.png": 66979,
      "./mining_1_village.png": 66986
    };

    function Dw(ww) {
      var Pw = uw(ww);
      return Uw(Pw)
    }

    function uw(ww) {
      if (!Uw.o(Fw, ww)) {
        var Pw = new Error("Cannot find module '" + ww + "'");
        throw Pw.code = "MODULE_NOT_FOUND", Pw
      }
      return Fw[ww]
    }
    Dw.keys = function() {
      return Object.keys(Fw)
    }, Dw.resolve = uw, ww.exports = Dw, Dw.id = 66895
  },
  66903: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  66909: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  66917: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  66923: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  66929: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  66938: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  66941: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  66950: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  66956: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  66958: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  66967: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  66970: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  66979: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  66986: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);